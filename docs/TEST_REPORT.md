# Перевірка v0.1

Виконано в ізольованому середовищі на тестовій SQLite БД.

- TypeScript: type-check успішний; Vite client + SSR та компіляція backend — успішно.
- Unit tests: 4/4 (маршрути/локалізація, схема контенту, поля заявки/дата, пароль/TOTP).
- HTTP smoke: DE/EN/RU public SSR pages, закриті admin endpoints, login with password, private WebP upload, draft save, isolated preview, production legal gate, publishing, public media, booking create/confirm/delete, TOTP setup and re-login, logout — пройдено.
- Chromium: desktop 1440 × 1000, mobile 390 × 844, English language switch and Russian mobile menu, admin login, Studio dashboard and media library navigation — пройдено. Скриншоти реального запущеного додатку (тестова owner email, без фотографій артистки).
- Prisma CLI migrate deploy у цьому sandbox завершився загальним Schema engine error; для HTTP/browser тестів створено тимчасову базу через наданий SQL migration, після чого штатний Prisma Client працював. У CI прописана окрема перевірка штатного Prisma migrate deploy. На реальному комп'ютері/Docker повторити її перед запуском. Docker engine в цій сесії відсутній, тому Docker build/compose та GitHub Actions не були фактично запущені.
- Amazon S3 / SES, AWS EC2, HTTPS, реальний email, реальна артистична медіатека та legal texts: не підключені, чекають окремого налаштування.
- Повний security audit, E2E по всіх Studio діях, перевірка відео/аудіо у різних браузерах, Lighthouse і load tests на EC2 залишено на наступний етап.

Це працездатний каркас / MVP, не публічний production deployment.

# Перевірка v0.2 — responsive media

- TypeScript, unit tests (5/5), client і SSR build: пройдено.
- Chromium desktop 1440 × 900: відкриття фото з галереї та Hero, попереднє/наступне фото, клавіатурна навігація, кнопки zoom, Esc і повернення фокусу: пройдено.
- Chromium mobile 390 × 844 і tablet 768 × 1024: справжні емульовані touch events через Chrome DevTools Protocol (один палець swipe, два пальці pinch) — пройдено. Підтверджено зміну фото та активність zoom-out після масштабування.
- Studio: введення незалежних параметрів Mobile і Tablet, збереження в SQLite JSON, публікація, перевірка фактичних CSS object-fit / object-position на трьох viewport — пройдено.
- Старі документи без framing успішно проходять нову схему; координати поза 0–100 відхиляються; окрема міграція не потрібна.
- Скриншоти 05–08 — діагностичні тестові кольорові фото-файли, не фотографії Вероніки. Не входять до медіатеки в архіві.
- Реальні пристрої Android та iOS (Safari) ще потребують ручного QA. Віддалені S3/SES та Docker не перетестовані.

- Development server without Node watch: HTTP health and SSR gallery route — passed.
