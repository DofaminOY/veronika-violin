# VERONIKA VIOLIN — v0.3.0

## Що змінилося

- React/Vite frontend у `client/`, Express/TypeScript backend у `server/src/`, кожен з власним `package.json`, скриптами і TypeScript-конфігом.
- npm workspaces: одна команда встановлення, єдиний lockfile, спільні залежності без дублювання. Принцип окремих client/server із Ichgram, але наявна SQLite/Prisma архітектура та production SSR збережені.
- Сторінки, домашні секції, компоненти медіа, обробка бронювання, Studio і Redux розділені. Studio MediaManager має окремі MediaGrid, MediaDetails, MediaSlots і FramingEditor. Оформлення: CSS Modules біля компонентів; глобальні CSS лише для токенів, загальних класів, базових і responsive правил, спільних станів.
- Dev: автоматичний перезапуск backend і Vite React Fast Refresh; Chrome відкривається після запуску API та Vite. Якщо Chrome недоступний, спроба відкрити браузер за замовчуванням.
- Dev frontend: localhost:5173, backend: localhost:3000. REST API, медіа, сесії та CSRF йдуть через Vite proxy; в production origin-перевірку не послаблено.
- VS Code: два окремі термінали через Tasks: Run Task → VERONIKA: Start client + server.
- Production: один Express-процес, SSR, SQLite і локальне/опційне S3-сховище. Порт 3000, Nginx і Compose залишилися.
- Без нової міграції, зміни формату бази, вимоги змінювати пароль або перезавантажувати зображення.

## Оновлення існуючого проєкту на Windows

1. Зупиніть локальний dev сервер Ctrl+C (у кожному активному терміналі).
2. Перевірте `git status`. Якщо є незбережені локальні зміни, збережіть їх перед оновленням. Резервна копія `.env` та всієї папки `data/` зберігається приватно, поза Git і поза публічним проєктом.
3. Після злиття PR виконайте:

```powershell
git switch main
git pull --ff-only origin main
npm.cmd ci
npm.cmd run db:generate
npm.cmd run dev
```

Перезаписувати `.env`, видаляти `data/` або робити reset SQLite не потрібно. `db:deploy` після цієї версії не потрібен, якщо міграція v0.2 вже застосована. Для нового чистого встановлення виконайте штатно `npm run db:deploy`.

Альтернатива: два термінали з `npm.cmd run dev:server` та `npm.cmd run dev:client`. Адреса сайту http://localhost:5173/de та Studio http://localhost:5173/admin. Якщо браузер не відкрився, переконайтеся, що обидві служби запущені, або відкрийте URL вручну.

## Перевірки

- `npm run check`: TypeScript, unit-тести.
- `npm run build`: Vite, production SSR, компіляція backend.
- `npm run format` та `npm run format:check`: Prettier.
- `scripts/smoke.mjs`: повний інтеграційний тест тільки на ізольованій тестовій БД.
- `scripts/smoke-dev.mjs`: dev API proxy, origin-перевірка та авторизація тільки на ізольованій тестовій БД.

Не зберігайте реальну базу даних, .env, паролі або завантажені клієнтські файли у GitHub.
