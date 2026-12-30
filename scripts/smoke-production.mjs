// Run only with an isolated test DB and unique data directory. TLS is terminated by the reverse proxy in production.
import assert from "node:assert/strict";
import { db } from "../dist/node/server/src/db.js";
import {
  encryptSecret,
  recoverySet,
} from "../dist/node/server/src/security.js";
import { newTotpSecret, totp } from "../dist/node/shared/auth.js";
const base = "http://127.0.0.1:" + (process.env.PORT || 3000);
const origin = process.env.APP_ORIGIN;
const data = {
  email: process.env.ADMIN_EMAIL,
  password: process.env.ADMIN_PASSWORD,
};
let cookie = "",
  csrf = "";
async function call(
  route,
  method = "GET",
  body,
  authenticated = false,
  withCsrf = true,
) {
  const headers = {};
  if (method !== "GET") headers.origin = origin;
  if (authenticated) {
    headers.cookie = cookie;
    if (withCsrf) headers["x-csrf-token"] = csrf;
  }
  if (body) {
    headers["content-type"] = "application/json";
    body = JSON.stringify(body);
  }
  return fetch(base + route, { method, headers, body, redirect: "manual" });
}
try {
  for (let n = 0; n < 45; n++) {
    try {
      if ((await call("/health")).ok) break;
    } catch {}
    if (n === 44) throw Error("Server did not start");
    await new Promise((r) => setTimeout(r, 1000));
  }
  assert.equal((await call("/de")).status, 200);
  assert.equal((await call("/api/admin/draft")).status, 401);
  assert.equal((await call("/api/admin/login", "POST", data)).status, 403);
  const owner = await db.admin.findUniqueOrThrow({
    where: { email: data.email },
  });
  const secret = newTotpSecret(),
    { codes, rows } = recoverySet(owner.id);
  await db.admin.update({
    where: { id: owner.id },
    data: { totpSecret: encryptSecret(secret, owner.id) },
  });
  await db.recoveryCode.createMany({ data: rows });
  const login = await call("/api/admin/login", "POST", {
    ...data,
    code: totp(secret),
  });
  assert.equal(login.status, 200);
  const header = login.headers.getSetCookie().at(-1);
  assert.match(header, /__Host-vv_session=/);
  assert.match(header, /HttpOnly/i);
  assert.match(header, /Secure/i);
  assert.match(header, /SameSite=Strict/i);
  cookie = header.split(";")[0];
  csrf = (await login.json()).csrf;
  assert.equal(
    (await call("/api/admin/draft", "GET", undefined, true)).status,
    200,
  );
  assert.equal(
    (await call("/api/admin/publish", "POST", {}, true, false)).status,
    403,
  );
  assert.equal(
    (await call("/api/admin/publish", "POST", {}, true)).status,
    400,
  );
  await db.session.updateMany({
    where: { adminId: owner.id },
    data: { lastSeenAt: new Date(Date.now() - 31 * 60_000) },
  });
  assert.equal(
    (await call("/api/admin/session", "GET", undefined, true)).status,
    401,
  );
  assert.equal(
    (await call("/api/admin/login", "POST", { ...data, code: codes[0] }))
      .status,
    200,
  );
  for (let i = 0; i < 8; i++) {
    const r = await call("/api/admin/login", "POST", {
      ...data,
      password: "incorrect",
    });
    if (r.status === 429) break;
  }
  assert.equal(
    (await call("/api/admin/login", "POST", { ...data, password: "incorrect" }))
      .status,
    429,
  );
  console.log(
    "PASS: production SSR, mandatory MFA, secure cookie, CSRF, idle timeout, persistent account throttle",
  );
} finally {
  await db.$disconnect();
}
