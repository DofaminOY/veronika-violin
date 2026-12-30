# Test report — VERONIKA VIOLIN 0.3.0
Date: 2026-12-30. Tested with Node 24 in an isolated Linux workspace (Node 22.12+ target).
- **PASS** npm workspace lockfile consistency (npm ci dry run).
- **PASS** TypeScript client/backend, 5 unit tests, Vite client build, SSR bundle, backend build.
- **PASS** Full HTTP production smoke: all localized SSR routes, private admin, login, draft, media optimization, preview, publication, booking, 2FA and logout.
- **PASS** Development HTTP smoke: frontend on separate Vite port, backend proxy, CSRF, invalid origin rejected, authenticated draft.
- **PASS** Headless Chromium in dev and production: gallery on desktop, keyboard navigation/zoom/close/focus, touch swipe and pinch at 390px/768px; responsive framing persisted and applied at 1440/768/390px.
- **PASS** Layout recheck after mobile navigation fix: document width equals 390/768/1440 viewport at localized home, gallery, contact and Studio login.
- **PASS** Browser-launch hook called fake Chrome executable once with correct URL, only after backend and Vite ready. Actual Windows Chrome launch must be confirmed on user PC.
- **PASS** Optional development SSR produced page HTML and initial-state.
- Prisma CLI migration engine returned a blank schema-engine error in this restricted workspace (same constraint existed in earlier versions). The exact existing SQL migration was applied to fresh isolated SQLite databases for integration tests; schema and migration files have not changed. User's working database is unaffected.
- Docker daemon is unavailable in this environment. Dockerfile workspace changes reviewed but not built here; GitHub workflow includes Docker build and Prisma migration.
- AWS and real SMTP not contacted. All tests used fake data, no production data, secrets, or real media.
