import { existsSync, mkdirSync, readFileSync, closeSync, openSync } from "fs";
import { dirname, isAbsolute, join, resolve } from "path";

function readDatabaseUrl() {
  const envPath = resolve(".env");
  if (!existsSync(envPath)) return "file:./dev.db";
  const env = readFileSync(envPath, "utf8");
  const line = env
    .split(/\r?\n/)
    .find((item) => item.trim().startsWith("DATABASE_URL="));
  if (!line) return "file:./dev.db";
  return line
    .slice("DATABASE_URL=".length)
    .trim()
    .replace(/^['"]|['"]$/g, "");
}

function sqlitePathFromUrl(databaseUrl) {
  if (!databaseUrl.startsWith("file:")) return null;
  const rawPath = databaseUrl.slice("file:".length);
  if (!rawPath || rawPath.includes("?")) return null;
  if (isAbsolute(rawPath)) return rawPath;
  return join(resolve("prisma"), rawPath);
}

const dbPath = sqlitePathFromUrl(readDatabaseUrl());

if (dbPath && !existsSync(dbPath)) {
  mkdirSync(dirname(dbPath), { recursive: true });
  closeSync(openSync(dbPath, "a"));
}
