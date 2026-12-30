// Isolated development database only. Exercise the same-origin Vite API proxy.
import assert from "node:assert/strict";
const frontend = "http://localhost:" + (process.env.CLIENT_PORT || 5173);
const backend = "http://127.0.0.1:" + (process.env.PORT || 3000);
for (let i = 0; i < 60; i++) {
  try {
    const [client, server] = await Promise.all([
      fetch(frontend + "/health"),
      fetch(backend + "/health"),
    ]);
    if (client.ok && server.ok) break;
  } catch {
    /* waiting for Vite and Express */
  }
  if (i === 59) throw Error("Development servers did not start");
  await new Promise((resolve) => setTimeout(resolve, 1000));
}
for (const path of ["/de", "/en", "/ru", "/admin"]) {
  const page = await fetch(frontend + path);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /\/src\/entry-client\.tsx/);
}
const doc = await (await fetch(frontend + "/api/public")).json();
assert.ok(
  doc.copy.de.heroTitle && doc.copy.en.heroTitle && doc.copy.ru.heroTitle,
);
assert.equal((await fetch(frontend + "/api/admin/draft")).status, 401);
const login = (origin) =>
  fetch(frontend + "/api/admin/login", {
    method: "POST",
    headers: { "content-type": "application/json", origin },
    body: JSON.stringify({
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
    }),
  });
assert.equal((await login("http://untrusted.invalid")).status, 403);
const session = await login(frontend);
assert.equal(session.status, 200);
const { csrf } = await session.json();
const cookie = session.headers.getSetCookie().at(-1).split(";")[0];
assert.ok(csrf && cookie);
assert.equal(
  (await fetch(frontend + "/api/admin/draft", { headers: { cookie } })).status,
  200,
);
assert.equal(
  (
    await fetch(frontend + "/api/admin/logout", {
      method: "POST",
      headers: { cookie, origin: frontend, "x-csrf-token": csrf },
    })
  ).status,
  200,
);
console.log(
  "PASS: standalone frontend, API proxy, three languages, admin session, origin and CSRF",
);
