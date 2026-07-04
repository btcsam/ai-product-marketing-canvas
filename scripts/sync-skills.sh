#!/usr/bin/env bash
# 把仓库里的 skill 库同步给本机的 Codex CLI 和 Claude Code。
# 用法：在仓库根目录运行  bash scripts/sync-skills.sh
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$REPO_ROOT/.codex/skills"

if [ ! -d "$SRC" ]; then
  echo "未找到 $SRC，先 git pull 拿到最新 skill 库。" >&2
  exit 1
fi

# 1) 同步到 Codex CLI 全局目录（所有项目可用）
mkdir -p "$HOME/.codex/skills"
for dir in "$SRC"/*/; do
  name="$(basename "$dir")"
  rm -rf "$HOME/.codex/skills/$name"
  cp -R "$dir" "$HOME/.codex/skills/$name"
  echo "codex  <- $name"
done

# 2) 同步到本仓库的 Claude Code skill 目录（SKILL.md 标准通用）
mkdir -p "$REPO_ROOT/.claude/skills"
for dir in "$SRC"/*/; do
  name="$(basename "$dir")"
  rm -rf "$REPO_ROOT/.claude/skills/$name"
  cp -R "$dir" "$REPO_ROOT/.claude/skills/$name"
  echo "claude <- $name"
done

echo "完成。Codex 全局 skills: ~/.codex/skills ；Claude Code 项目 skills: .claude/skills"
