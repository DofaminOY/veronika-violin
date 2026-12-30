# Security validation v0.4.0 — 2026-12-30

Tested in the isolated Linux workspace with Node 24, Prisma 6.19 and temporary SQLite databases, no owner credentials.

- `npm run build`: passed (TypeScript, Vite client and SSR, server). Existing client bundle warning around 500 kB, not a build failure.
- `npm test`: 5/5 passed, including scrypt and RFC TOTP vector.
- Prisma migration: fresh database and a database initially migrated with the v0.3 schema. Existing fixture owner password, TOTP secret and media preserved; old sessions invalidated intentionally.
- HTTP smoke: DE/EN/RU SSR pages, draft and publication isolation, booking, private media, image optimization, MFA activation, TOTP replay rejection, single-use recovery code, protected audit endpoint and logout passed.
- Production HTTP integration behind simulated trusted TLS termination: mandatory MFA, secure cookie flags, origin/CSRF, signed-in API, idle timeout, account throttling and SSR passed. Actual TLS termination, AWS and real SMTP not tested.
- `npm audit`: zero reported vulnerabilities after upgrades and targeted Prisma transitive overrides (registry snapshot, not an absolute security certification).
- Account password was not changed; existing hash upgrades only during authenticated login. No personal data in test fixtures.

No independent penetration test, live AWS infrastructure test, or physical Windows/device test was performed. Re-run checks on the target machine and rotate the development password before production deployment.
