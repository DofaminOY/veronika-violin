import "dotenv/config";
import path from "node:path";
import fs from "node:fs";
export const root = process.cwd();
export const production = process.env.NODE_ENV === "production";
export const dataDir = path.resolve(process.env.DATA_DIR || "data");
fs.mkdirSync(dataDir, { recursive: true });
fs.mkdirSync(path.join(dataDir, "uploads"), { recursive: true });
fs.mkdirSync(path.join(dataDir, "tmp"), { recursive: true });
if (!process.env.DATABASE_URL)
  process.env.DATABASE_URL = "file:" + path.join(dataDir, "app.db");
export const appOrigin = (
  process.env.APP_ORIGIN || "http://localhost:" + (process.env.PORT || 3000)
).replace(/\/$/, "");
export const clientOrigin =
  "http://localhost:" + (process.env.CLIENT_PORT || 5173);
export const publicUrl = (process.env.PUBLIC_URL || appOrigin).replace(
  /\/$/,
  "",
);
export const secureCookie =
  process.env.COOKIE_SECURE === "true" ||
  (production && process.env.COOKIE_SECURE !== "false");
if (production && (!appOrigin.startsWith("https://") || !secureCookie)) {
  throw Error(
    "Production requires HTTPS APP_ORIGIN and COOKIE_SECURE=true. Use development for local HTTP.",
  );
}
export const maxUpload = 100 * 1024 * 1024;
