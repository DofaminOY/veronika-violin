# Veronika Violin v0.4.0 — Security hardening

## Safe update of v0.3.0 (Windows PowerShell)

1. Stop all development servers (Ctrl+C). Verify `git status --short` is empty and `git log -1 --oneline` shows v0.3.0.
2. Make a private backup of the complete `data` directory and `.env` outside the repository, with the server stopped. Do not commit any backup. SQLite WAL files can contain recent data. Preserve your existing `.env` as-is.
3. Extract the update ZIP to a temporary directory, **not** to a second project directory. From `G:\IT\VERONIKA_VIOLIN_Fullstack_v0.1\veronika-violin` run `git apply --check --index "<absolute patch path>"`. Only on success run `git apply --index "<absolute patch path>"`.
4. Run `npm.cmd ci`, `npm.cmd run db:generate`, `npm.cmd run db:deploy`, `npm.cmd run check`, `npm.cmd run build`, `npm.cmd audit`. Stop and investigate any error. Then `npm.cmd run dev`.
5. Open http://localhost:5173/admin, log in with the SAME credentials. Existing sessions are deliberately invalidated by the migration. Enable 2FA under Sicherheit & Einstellungen, scan the QR with an authenticator app, enter a fresh code and save all 10 recovery codes privately. A used TOTP cannot be used again; wait for a fresh code before signing in. If you already enabled TOTP on v0.3, the same authenticator secret is retained; create new recovery codes from the Security page with the current password and a fresh TOTP.
6. Test the public site, Studio and media; then commit/push and delete the downloaded update archive and temporary extraction directory. Do not delete the live `data`, `.env` or encryption key.

## Changes

- Asynchronous versioned scrypt with N=32768, r=8, p=3; legacy hashes remain valid and upgrade automatically after successful authentication. No user password is changed by the update.
- Persistent account/IP login throttling (10 per account / 30 per IP per 15-minute fixed bucket, plus existing broad IP limiter). A temporary rate limit is not a permanent ban; attempts include MFA and successful login requests.
- AES-256-GCM encrypted TOTP secrets, tied to admin ID; pending enrollment expires after 10 minutes. Atomic TOTP replay rejection. Ten random 128-bit recovery codes, stored as keyed digests, consumed once. Regeneration needs password and a fresh TOTP.
- Server-side session expiration after 30 minutes idle / 12 hours total; session activity writes throttled to once/minute. Existing sessions invalidated by the migration. Revoke other sessions and review security events (retained for 90 days). Logs intentionally contain no raw IP, credential, email or OTP. Audit events are security-related, not a complete CMS revision history.
- Production HTTPS origin and Secure cookie required; `__Host-` cookie prefix, HttpOnly, SameSite Strict; mandatory enrolled TOTP in production. No public registration/password reset routes. Existing origin and CSRF checks retained. No bypass or default password in production.
- Upgrade React Router, Sharp, file-type and Nodemailer. Pin patched transitive dependencies of Prisma 6.19 without changing the ORM/database engine (effect 3.22.6 and deepmerge-ts 8.0.3). This override is temporary until the next tested Prisma major upgrade; ensure future migration and generate tests continue to pass. Disable Redux DevTools to avoid exposing credentials in actions; QR/recovery codes kept out of RTK Query cache. SMTP requires TLS and disallows file/URL access.
- Dependabot configuration and CI dependency audit gate; production SSR, MFA, HTTP security smoke tests.

## Backup and production

By default a 32-byte `data/security.key` is generated on first startup; the same key is required to decrypt TOTP and verify recovery codes. Do not delete, regenerate or commit it. Protect its filesystem access and retain a secure separate backup (with the database backup). If `SECURITY_KEY` is provided, it must be exactly 64 hex characters and remain unchanged; do not switch an existing deployment to a different key. Startup fails safely if an encrypted TOTP exists and its key is missing or incorrect. If you lose the key, restore from backup. No reset bypass is added.

Production requires `NODE_ENV=production`, `APP_ORIGIN=https://your-domain`, `PUBLIC_URL=https://your-domain`, `COOKIE_SECURE=true` and a trusted TLS reverse proxy. Enroll the owner using the local-only development server BEFORE transferring the database/key to production. For a fresh production installation, provision and enroll in an isolated trusted local environment, then transfer database and key securely. Do not expose an HTTP development server publicly. AWS/HTTPS deployment, secret rotation and independent penetration testing are separate steps. Production password should be new because the development credential was shown during setup. Neither this patch nor its install commands change it.

Enable GitHub account 2FA, Dependabot alerts and secret scanning/push protection (where available) in GitHub settings. These account/repository switches cannot be enabled by application code. Keep the existing public repository free of customer data, `.env`, keys and uploaded personal media.
