// Optional local browser regression: npm install --prefix .local-tests --no-save playwright
// Build first; never connects to the actual website, database, S3, or SMTP.
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { once } from "node:events";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { randomUUID } from "node:crypto";
import sharp from "sharp";
import { publicRoutes } from "../dist/node/shared/routes.js";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const output = resolve(root, ".local-tests", "browser-" + randomUUID());
await mkdir(output, { recursive: true });
const { chromium } = await import(
  pathToFileURL(resolve(root, ".local-tests/node_modules/playwright/index.mjs")).href
);
const listener = createServer().listen(0, "127.0.0.1");
await once(listener, "listening");
const port = listener.address().port;
await new Promise((resolve) => listener.close(resolve));
const base = "http://127.0.0.1:" + port;
const env = {
  ...process.env,
  PORT: String(port), APP_ORIGIN: base, PUBLIC_URL: base,
  NODE_ENV: "development", COOKIE_SECURE: "false",
  DATA_DIR: output, DATABASE_URL: "file:" + resolve(output, "app.db").replaceAll("\\", "/"),
  ADMIN_EMAIL: "qa@example.test", ADMIN_PASSWORD: "Isolated-QA-" + randomUUID(),
  REQUIRE_LEGAL_FOR_PUBLISH: "true", VV_SSR_DEV: "1", VV_NO_OPEN: "1",
  SMTP_HOST: "", SMTP_USER: "", SMTP_PASS: "", MAIL_FROM: "", BOOKING_EMAIL: "",
  S3_BUCKET: "", SECURITY_KEY: "", TRUST_PROXY: "0",
};
const args = (file, ...rest) => spawn(process.execPath, [file, ...rest], {
  cwd: root, env, stdio: "inherit",
});
const migration = args("node_modules/prisma/build/index.js", "migrate", "deploy");
assert.equal((await once(migration, "exit"))[0], 0);
const child = args("dist/node/server/src/index.js");
const result = { viewports: [320, 390, 768, 1024, 1280, 1440, 1920], checks: 0, issues: [], errors: [] };
let browser;
async function auditPage(page, route) {
  for (const width of result.viewports) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const overflow = await page.evaluate(() => {
      const r = document.documentElement;
      return Math.max(0, r.scrollWidth - r.clientWidth);
    });
    result.checks++;
    if (overflow > 1) result.issues.push({ route, width, overflow });
  }
}
function observe(page) {
  page.on("pageerror", error => result.errors.push({ url: page.url(), message: String(error) }));
}
try {
  for (let i = 0; i < 50; i++) {
    if (await fetch(base + "/health").then(r => r.ok).catch(() => false)) break;
    if (i === 49 || child.exitCode !== null) throw Error("Isolated API did not start");
    await new Promise(resolve => setTimeout(resolve, 300));
  }
  browser = await chromium.launch({ channel: process.env.QA_BROWSER || "chrome", headless: true });
  const admin = await browser.newContext({ reducedMotion: "reduce" });
  const pub = await browser.newContext({ reducedMotion: "reduce" });
  const auth = await admin.request.post(base + "/api/admin/login", {
    headers: { Origin: base }, data: { email: env.ADMIN_EMAIL, password: env.ADMIN_PASSWORD },
  });
  assert.equal(auth.status(), 200);
  const headers = { Origin: base, "X-CSRF-Token": (await auth.json()).csrf };
  const draft = await (await admin.request.get(base + "/api/admin/draft")).json();
  const langs = ["de", "en", "ru"];
  for (let i = 0; i < 4; i++) {
    const buffer = await sharp({ create: { width: 1800 + i * 120, height: 1200, channels: 3, background: { r: 45 + i * 40, g: 100, b: 150 } } }).png().toBuffer();
    const res = await admin.request.post(base + "/api/admin/media", {
      headers, multipart: { file: { name: "test-" + i + ".png", mimeType: "image/png", buffer } },
    });
    assert.equal(res.status(), 201);
    const media = await res.json();
    media.title = Object.fromEntries(langs.map(l => [l, "QA " + i]));
    if (i === 3) media.galleryHidden = true;
    draft.media.push(media);
  }
  draft.slots.hero = draft.media[0].id;
  draft.slots.about = draft.media[1].id;
  for (const l of langs) {
    draft.copy[l].legalBody = "QA only";
    draft.copy[l].privacyBody = "QA only";
  }
  draft.legalReviewed = true;
  assert.equal((await admin.request.put(base + "/api/admin/draft", { headers, data: draft })).status(), 200);
  assert.equal((await admin.request.post(base + "/api/admin/publish", { headers, data: {} })).status(), 200);
  assert.equal((await pub.request.get(base + "/media/" + draft.media[3].id)).status(), 404);
  const page = await pub.newPage();
  observe(page);
  for (const route of publicRoutes) {
    assert.equal((await page.goto(base + route, { waitUntil: "networkidle" })).status(), 200);
    await page.locator("main").waitFor();
    await auditPage(page, route);
  }
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base + "/de/gallery/photos", { waitUntil: "networkidle" });
    const opener = page.locator('button[aria-haspopup="dialog"]').first();
    await opener.click();
    await page.locator(".yarl__container").waitFor();
    await page.getByRole("button", { name: "Vergrößern", exact: true }).click();
    await page.keyboard.press("Escape");
    await page.locator(".yarl__container").waitFor({ state: "detached" });
    assert.ok(await opener.evaluate(el => document.activeElement === el));
  }
  const studio = await admin.newPage();
  observe(studio);
  for (const [lang, label] of [["ru", "Русский"], ["en", "English"], ["de", "Deutsch"]]) {
    await studio.setViewportSize({ width: 1440, height: 900 });
    await studio.goto(base + "/admin", { waitUntil: "networkidle" });
    await studio.getByRole("button", { name: label, exact: true }).click();
    for (const segment of ["", "media", "content", "repertoire", "reviews", "bookings", "calendar", "seo", "preview", "settings"]) {
      const route = "/admin" + (segment ? "/" + segment : "");
      await studio.goto(base + route, { waitUntil: "networkidle" });
      await studio.locator("main").waitFor();
      await auditPage(studio, route + " (" + lang + ")");
    }
  }
  await page.goto(base + "/admin", { waitUntil: "networkidle" });
  await page.locator('input[name="password"]').waitFor();
  await auditPage(page, "/admin login");
} catch (error) {
  result.errors.push({ message: String(error), stack: error.stack });
} finally {
  await browser?.close();
  child.kill();
  await writeFile(resolve(output, "result.json"), JSON.stringify(result, null, 2));
}
console.log("Browser report:", resolve(output, "result.json"), "Checks:", result.checks);
assert.equal(result.errors.length + result.issues.length, 0, JSON.stringify(result, null, 2));
