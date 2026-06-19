#!/usr/bin/env bash
set -euo pipefail

export PATH="/usr/local/bin:/usr/local/node22/bin:$PATH"

APP_DIR="/www/wwwroot/ai-product-marketing-canvas"
REPO_URL="https://github.com/btcsam/ai-product-marketing-canvas.git"
HOST_NAME="${HOST_NAME:-}"

if [ -z "$HOST_NAME" ]; then
  PUBLIC_IP=$(curl -fsSL --max-time 10 https://api.ipify.org || true)
  if [ -n "$PUBLIC_IP" ]; then
    HOST_NAME="ai-canvas.${PUBLIC_IP}.nip.io"
  else
    HOST_NAME="_"
  fi
fi

echo "== 1. Install base tools =="
if command -v dnf >/dev/null 2>&1; then
  dnf install -y git curl tar xz gzip
elif command -v yum >/dev/null 2>&1; then
  yum install -y git curl tar xz gzip
else
  echo "No dnf/yum package manager found" >&2
  exit 1
fi

echo "== 2. Install Node 22 if needed =="
NEED_NODE=1
if command -v /usr/local/bin/node >/dev/null 2>&1; then
  MAJOR=$(/usr/local/bin/node -p 'Number(process.versions.node.split(".")[0])')
  if [ "$MAJOR" -ge 20 ]; then
    NEED_NODE=0
  fi
fi

if [ "$NEED_NODE" -eq 1 ]; then
  ARCH=$(uname -m)
  case "$ARCH" in
    x86_64) NODE_ARCH="linux-x64" ;;
    aarch64|arm64) NODE_ARCH="linux-arm64" ;;
    *)
      echo "Unsupported architecture: $ARCH" >&2
      exit 1
      ;;
  esac

  NODE_VERSION=$(curl -fsSL https://nodejs.org/dist/index.tab | awk '/^v22\./ {print $1; exit}')
  echo "Installing Node $NODE_VERSION for $NODE_ARCH"
  cd /usr/local/src
  curl -fsSLO "https://nodejs.org/dist/${NODE_VERSION}/node-${NODE_VERSION}-${NODE_ARCH}.tar.xz"
  tar -xf "node-${NODE_VERSION}-${NODE_ARCH}.tar.xz"
  ln -sfn "/usr/local/src/node-${NODE_VERSION}-${NODE_ARCH}" /usr/local/node22
  ln -sfn /usr/local/node22/bin/node /usr/local/bin/node
  ln -sfn /usr/local/node22/bin/npm /usr/local/bin/npm
  ln -sfn /usr/local/node22/bin/npx /usr/local/bin/npx
fi

hash -r
node -v
npm -v

echo "== 3. Install pnpm and pm2 =="
npm install -g pnpm@10 pm2
ln -sfn /usr/local/node22/bin/pnpm /usr/local/bin/pnpm || true
ln -sfn /usr/local/node22/bin/pm2 /usr/local/bin/pm2 || true
pnpm -v
pm2 -v

echo "== 4. Fetch app code =="
mkdir -p /www/wwwroot
if [ -d "$APP_DIR/.git" ]; then
  cd "$APP_DIR"
  git fetch origin main
  git reset --hard origin/main
else
  git clone "$REPO_URL" "$APP_DIR"
  cd "$APP_DIR"
fi

echo "== 5. Create runtime env without API key first =="
if [ ! -f .env ]; then
  cat > .env <<'ENV'
DATABASE_URL="file:./prod.db"
OPENAI_API_KEY=""
OPENAI_BASE_URL="https://apihub.agnes-ai.com"
OPENAI_MODEL="gpt-5.5-mini"
AI_PROVIDER_NAME="agnes"
ENV
fi
chmod 600 .env

echo "== 6. Install dependencies and build =="
pnpm install --frozen-lockfile
pnpm prisma generate
pnpm prisma db push
pnpm build

echo "== 7. Start app with PM2 =="
pm2 delete ai-product-marketing-canvas >/dev/null 2>&1 || true
pm2 kill >/dev/null 2>&1 || true
pm2 start npm --name ai-product-marketing-canvas -- start -- -p 3000
pm2 save

echo "== 8. Configure nginx reverse proxy =="
cat > /www/server/panel/vhost/nginx/ai-product-marketing-canvas.conf <<NGINX
server {
    listen 80;
    server_name ${HOST_NAME};

    client_max_body_size 20m;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }
}
NGINX
nginx -t
nginx -s reload

echo "== 9. Smoke test =="
curl -fsSI http://127.0.0.1:3000 | head -5 || true
curl -fsSI "http://${HOST_NAME}" | head -5 || true

echo "DEPLOY_DONE http://${HOST_NAME}"
