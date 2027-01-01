// Run only against an isolated test database. Creates test bookings and media.
import assert from "node:assert/strict";
import sharp from "sharp";
import { totp } from "../dist/node/shared/auth.js";
const base = process.env.APP_ORIGIN || "http://localhost:3000";
let cookie = "",
  csrf = "";
async function request(path, method = "GET", body, auth = false) {
  const headers = {};
  if (method !== "GET") headers.origin = base;
  if (auth) {
    headers.cookie = cookie;
    headers["x-csrf-token"] = csrf;
  }
  if (body && !(body instanceof FormData)) {
    headers["content-type"] = "application/json";
    body = JSON.stringify(body);
  }
  return fetch(base + path, { method, headers, body, redirect: "manual" });
}
for (let n = 0; n < 45; n++) {
  try {
    if ((await request("/health")).ok) break;
  } catch {}
  if (n === 44) throw Error("Server did not start");
  await new Promise((r) => setTimeout(r, 1000));
}
for (const lang of ["de", "en", "ru"]) {
  for (const path of [
    "",
    "/about",
    "/services",
    "/gallery/photos",
    "/gallery/videos",
    "/contact",
    "/repertoire",
    "/faq",
    "/impressum",
    "/privacy",
  ]) {
    const r = await request("/" + lang + path);
    assert.equal(r.status, 200);
    const h = await r.text();
    assert.ok(h.includes('<html lang="' + lang + '">'));
    assert.ok(h.includes('id="initial-state"'));
    assert.ok(h.includes("<h1") || h.includes("<h2"));
  }
}
assert.equal((await request("/api/admin/draft")).status, 401);
const login = await request("/api/admin/login", "POST", {
  email: process.env.ADMIN_EMAIL,
  password: process.env.ADMIN_PASSWORD,
});
assert.equal(login.status, 200);
csrf = (await login.json()).csrf;
cookie = login.headers.getSetCookie().at(-1).split(";")[0];
assert.ok(cookie && csrf);
const d = await (
  await request("/api/admin/draft", "GET", undefined, true)
).json();
assert.equal(
  (await request("/api/admin/publish", "POST", {}, true)).status,
  400,
);
const image = await sharp({
  create: { width: 160, height: 90, channels: 3, background: "#c7a66a" },
})
  .png()
  .toBuffer();
const form = new FormData();
form.append(
  "file",
  new Blob([image], { type: "image/png" }),
  "test-placeholder.png",
);
const upload = await request("/api/admin/media", "POST", form, true);
assert.equal(upload.status, 201);
const media = await upload.json();
assert.equal(media.kind, "image");
assert.equal((await request("/media/" + media.id)).status, 404);
assert.ok(
  (await request("/media/" + media.id, "GET", undefined, true)).headers
    .get("content-type")
    .startsWith("image/webp"),
);
const privateImage = await sharp({
  create: { width: 160, height: 90, channels: 3, background: "#445566" },
})
  .png()
  .toBuffer();
const privateForm = new FormData();
privateForm.append(
  "file",
  new Blob([privateImage], { type: "image/png" }),
  "private-fixture.png",
);
const hiddenUpload = await request(
  "/api/admin/media",
  "POST",
  privateForm,
  true,
);
assert.equal(hiddenUpload.status, 201);
const hidden = await hiddenUpload.json();
hidden.galleryHidden = true;
d.media.push(media, hidden);
d.slots.hero = media.id;
d.copy.de.heroTitle = "SMOKE TEST DRAFT";
d.blockedDates = ["2099-12-31"];
d.reviews = [
  {
    id: crypto.randomUUID(),
    author: "PRIVATE_REVIEW_SENTINEL",
    quote: { de: "Private QA", en: "Private QA", ru: "Private QA" },
    approved: false,
  },
];
assert.equal((await request("/api/admin/draft", "PUT", d, true)).status, 200);
assert.ok(
  (await (await request("/de")).text()).indexOf("SMOKE TEST DRAFT") === -1,
);
assert.ok(
  (
    await (await request("/preview/de", "GET", undefined, true)).text()
  ).includes("SMOKE TEST DRAFT"),
);
// Only isolated smoke data: exercise production publication guard and visibility.
for (const lang of ["de", "en", "ru"]) {
  d.copy[lang].legalBody = "ISOLATED TEST ONLY";
  d.copy[lang].privacyBody = "ISOLATED TEST ONLY";
}
d.legalReviewed = true;
assert.equal((await request("/api/admin/draft", "PUT", d, true)).status, 200);
assert.equal(
  (await request("/api/admin/publish", "POST", {}, true)).status,
  200,
);
assert.ok((await (await request("/de")).text()).includes("SMOKE TEST DRAFT"));
assert.equal((await request("/media/" + media.id)).status, 200);
const projection = await (await request("/api/public")).json();
assert.deepEqual(projection.blockedDates, []);
assert.deepEqual(projection.reviews, []);
assert.ok(!projection.media.some((x) => x.id === hidden.id));
assert.equal((await request("/media/" + hidden.id)).status, 404);
assert.equal(
  (await request("/media/" + hidden.id, "GET", undefined, true)).status,
  200,
);
const publicHTML = await (await request("/de")).text();
assert.ok(
  !publicHTML.includes("PRIVATE_REVIEW_SENTINEL") &&
    !publicHTML.includes("2099-12-31") &&
    !publicHTML.includes(hidden.id),
);
assert.equal(
  (await request("/api/admin/media/" + hidden.id, "DELETE", undefined, true))
    .status,
  400,
);
const blocked = await request("/api/booking", "POST", {
  name: "Smoke Test",
  email: "smoke@example.test",
  phone: "",
  type: "weddings",
  date: "2099-12-31",
  location: "Bremen",
  message: "test",
  language: "de",
  consent: true,
  website: "",
});
assert.equal(blocked.status, 409);
const broken = await fetch(base + "/api/booking", {
  method: "POST",
  headers: { origin: base, "content-type": "application/json" },
  body: "{",
});
assert.equal(broken.status, 400);

const date = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
const booking = await request("/api/booking", "POST", {
  name: "Smoke Test",
  email: "smoke@example.test",
  phone: "",
  type: "weddings",
  date,
  location: "Bremen",
  message: "test",
  language: "de",
  consent: true,
  website: "",
});
assert.equal(booking.status, 201, await booking.clone().text());
const { id } = await booking.json();
assert.ok(
  (
    await (await request("/api/admin/bookings", "GET", undefined, true)).json()
  ).some((x) => x.id === id),
);
const second = await request("/api/booking", "POST", {
  name: "Second Test",
  email: "smoke@example.test",
  phone: "",
  type: "weddings",
  date,
  location: "Bremen",
  message: "test",
  language: "de",
  consent: true,
  website: "",
});
assert.equal(second.status, 201);
const { id: secondId } = await second.json();
const confirmations = await Promise.all(
  [id, secondId].map((x) =>
    request("/api/admin/bookings/" + x, "PATCH", { status: "confirmed" }, true),
  ),
);
assert.deepEqual(confirmations.map((r) => r.status).sort(), [200, 409]);
assert.equal(
  (await request("/api/admin/bookings/" + secondId, "DELETE", undefined, true))
    .status,
  200,
);

assert.equal(
  (await request("/api/admin/bookings/" + id, "DELETE", undefined, true))
    .status,
  200,
);
const setup = await request(
  "/api/admin/security/setup",
  "POST",
  { password: process.env.ADMIN_PASSWORD },
  true,
);
assert.equal(setup.status, 200);
const { secret } = await setup.json();
const enrolledCode = totp(secret);
const enabled = await request(
  "/api/admin/security/enable",
  "POST",
  { code: enrolledCode },
  true,
);
assert.equal(enabled.status, 200);
const { codes } = await enabled.json();
assert.equal(codes.length, 10);
assert.equal(
  (await request("/api/admin/session", "GET", undefined, true)).status,
  401,
);
const credentials = {
  email: process.env.ADMIN_EMAIL,
  password: process.env.ADMIN_PASSWORD,
};
const noCode = await request("/api/admin/login", "POST", credentials);
assert.equal(noCode.status, 401);
assert.equal((await noCode.json()).error, "TOTP_REQUIRED");
const replay = await request("/api/admin/login", "POST", {
  ...credentials,
  code: enrolledCode,
});
assert.equal(replay.status, 401);
const reLogin = await request("/api/admin/login", "POST", {
  ...credentials,
  code: codes[0],
});
assert.equal(reLogin.status, 200);
csrf = (await reLogin.json()).csrf;
cookie = reLogin.headers.getSetCookie().at(-1).split(";")[0];
assert.equal(
  (
    await request("/api/admin/login", "POST", {
      ...credentials,
      code: codes[0],
    })
  ).status,
  401,
);
const events = await (
  await request("/api/admin/security/events", "GET", undefined, true)
).json();
assert.equal(events.recoveryRemaining, 9);
assert.ok(events.events.some((x) => x.type === "MFA_ENABLED"));
assert.equal(
  (await request("/api/admin/logout", "POST", {}, true)).status,
  200,
);
assert.equal(
  (await request("/api/admin/session", "GET", undefined, true)).status,
  401,
);
console.log(
  "PASS: localized pages, private admin, login, draft, media optimization, preview, publication, booking, 2FA, replay rejection, recovery code and logout",
);
