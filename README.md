# VERONIKA VIOLIN — Full-stack v0.2

**Оновлення з 0.1:** дивись UPDATE_v0.2.md. Додано responsive lightbox, pinch / swipe та незалежне кадрування медіа для трьох пристроїв. Нова міграція БД не потрібна.

Самостійний full-stack проєкт для портфоліо музикантки з Бремена. Візуальна основа — затверджений дизайн VERONIKA VIOLIN: графіт, золото, шампань, делікатний фіолетовий, Cormorant Garamond / Inter. Немає вигаданих фотографій, біографічних фактів, відгуків або записів. Зображення-заглушки сформовані CSS; всі можуть бути замінені через Studio.

## Старт на Windows / Linux / macOS

Потрібні Node.js 22.12+ (рекомендовано Node 22 LTS) та npm. Відкрийте папку в IDE.

```bash
npm ci
```

Скопіюйте `.env.example` у `.env` (Windows PowerShell: `Copy-Item .env.example .env`; Linux/macOS: `cp .env.example .env`). У `.env` замініть ADMIN_EMAIL і задайте власний унікальний ADMIN_PASSWORD від 14 символів. Не додавайте пароль у Git.

```bash
mkdir data
npm run db:generate
npm run db:deploy
npm run dev
```

- Публічна частина: http://localhost:3000 (переадресує на /de).
- Англійська: http://localhost:3000/en
- Російська: http://localhost:3000/ru
- Studio: http://localhost:3000/admin

Для production-збірки:

```bash
npm run build
npm test
npm start
```

Перед `npm start` задайте в `.env` NODE_ENV=production. Для локального HTTP залишайте COOKIE_SECURE=false. У реальному HTTPS: true. Міграції штатно запускаються Prisma CLI. Якщо SQLite-файл не створюється, перевірте шлях DATABASE_URL, існування каталогу data й дозволи для Prisma engine. Розраховано на нормальне локальне середовище/Docker, не на обмежені sandbox.

Перший запуск створює тільки одного власника (ADMIN_EMAIL/ADMIN_PASSWORD). Зміна цих змінних після створення БД не змінює пароль існуючого власника. Пароль можна змінювати у Studio → Sicherheit. Увімкніть TOTP 2FA через QR в Authenticator і збережіть резервну копію ключа офлайн. Не використовуйте тестові паролі. Налаштування 2FA та новий пароль анулюють всі сесії.

## Що є у версії 0.2

- 3 мовні дерева URL з DE за замовчуванням: Home, About, Services (5 окремих сторінок), Photo/Video Gallery, Repertoire, Testimonials, FAQ, Contact & Booking, Impressum, Datenschutz.
- Компоненти React, TypeScript, Router, Redux Toolkit (store, slices, RTK Query), Vite. Власна CSS-система з дизайн-токенами, локальними open-source шрифтами, responsive grid та prefers-reduced-motion. Studio завантажується окремим JS chunk.
- Express 5 API, Prisma 6 + SQLite, серверний рендеринг (SSR) React, canonical/hreflang, sitemap.xml, robots.txt, метадані. SSR забезпечує HTML для пошукових індексаторів без запуску JavaScript.
- Studio: захищений вхід, сесії, CSRF, TOTP, медіатека (усі види медіа), drag-and-drop і кнопки сортування, категорії, alt, заголовки трьома мовами, прив'язка до слотів hero/about/showreel та послуг, обкладинка відео, SEO, текстові поля, репертуар з власними записами, відгуки, заявки, календар дат, попередній перегляд, публікація.
- Реальна БД заявок, захист від спаму (honeypot + rate-limit + валідація), SMTP-повідомлення власнику й клієнту через Nodemailer; без SMTP заявки **все одно зберігаються**, статус видно в Studio. Не використовується фальшиве підтвердження доставки пошти.
- Sharp: обробка фото на сервері, орієнтація та конвертація WebP до 2560×2560, обмеження пікселів і файлів; відео MP4/WebM та аудіо зберігаються без перекодування. Зображення 25 MiB, усі інші файли до 100 MiB. Власні відео бажано підготувати як H.264/AAC MP4.
- Відтворення завантажених власником файлів, Web Audio visualizer для аудіо. Немає автоматично доданої музики. 
- Dockerfile, Compose, Nginx, CI GitHub Actions. Підготовчі файли, не виконаний deployment.

## Робочий процес Studio

1. Увійдіть → Sicherheit → активуйте 2FA.
2. Medien → завантажте фото, відео чи аудіо → оберіть категорію, переклади назв/alt → призначте медіа у відповідний слот. Сортуйте перетягуванням або стрілками.
3. Website-Texte → виберіть DE/EN/RU → редагуйте заголовки, біографію та тексти. Блоки SEO, правова інформація окремо.
4. Repertoire / Kundenstimmen: додавайте лише фактичні матеріали. Відгук потрібно дозволити до показу.
5. Speichern (зберігає чернетку), Vorschau (приватний перегляд), Veröffentlichen (оновлює публічну частину). У production потрібні заповнені legal тексти всіма мовами й явно підтверджений перегляд. Заборонені дати з'являться на публічному сайті після публікації; підтверджені заявки блокують нові заявки на цю дату серверно.
6. Видалення файлів: вилучити з чернетки, зберегти і опублікувати, видалити осиротілий файл у Studio. API не дозволяє видалити файл, який потрібен публічній версії, або чернетці.
7. Поля і дії Studio зараз німецькою. Контент усіх 3 мов редагується незалежно.

## AWS / Docker (перед публікацією)

### Локальний Docker

Створіть .env, задайте власника та пароль. Для Compose задайте APP_ORIGIN=http://localhost:8080, PUBLIC_URL=http://localhost:8080, COOKIE_SECURE=false. 
```bash
docker compose up -d --build
docker compose logs -f app
```
Відкрийте http://localhost:8080. Docker Compose використовує один процес Node + SQLite volume, Nginx, обмеження RAM. Контейнер запускає міграції при старті. Порт Nginx доступний тільки на loopback хоста.

### EC2 t3.small, eu-north-1

План: один x86 EC2 + EBS, Docker, Nginx, SQLite volume; збирати образ у GitHub Actions/локально, не навантажувати малий EC2 повторною компіляцією. Для малих витрат не використовувати окрему RDS чи постійний NAT Gateway. Додати 1–2 GiB swap за потреби (не замінює RAM). Перевірити фактичні ресурси й ліміти AWS акаунта, Free Tier/credits і регіональні ціни **до створення ресурсів**. Поточний архів не створює AWS ресурсів і не витрачає кредити.

До відкриття сайту в мережі:
- Реальний домен, DNS, edge TLS (наприклад, Nginx на хості + Let's Encrypt), HTTPS redirect, security group лише 80/443 та SSH обмежено. Внутрішній Compose Nginx залишається на 127.0.0.1:8080; довірений edge reverse proxy проксіює туди. Налаштуйте APP_ORIGIN та PUBLIC_URL точним https://...; COOKIE_SECURE=true. Не відкривайте порт app напряму. Для коректного rate-limit та client IP перевірте proxy chain; поточний конфіг Nginx обмежує forwarded IP адресою безпосереднього проксі. Перед production додайте real_ip_header з довіреними адресами edge, не приймайте заголовок X-Forwarded-For від довільного клієнта.
- Реальні юридичні тексти (Impressum, Datenschutz, власник, контакт, обробка даних, збереження строків). Наявні тексти — заглушки, не юридичні документи. Не відкривайте сайт для реальних заявок до перевірки. 
- Верифіковані SES domain/identity та production access, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, BOOKING_EMAIL. Перевірте доставку в обидві скриньки. Секрети через захищене оточення/Secrets Manager за можливості, не через Git. У версії 0.2 листи надсилаються фоновим best-effort процесом, статус pending/failed видно; для надійної доставки наступним етапом потрібна персистентна outbox/retry.
- За потреби приватний S3 bucket (block public access, versioning, encryption), IAM role з мінімальними дозволами PutObject/GetObject/DeleteObject для префікса. Додайте S3_BUCKET, AWS_REGION, S3_PREFIX. Для WebAudio через підписаний URL налаштуйте S3 CORS на домен сайту, GET/HEAD. Не перемикайте існуючі local файли на S3 без плану міграції. S3 режим не перевірений на живому AWS.
- Заплануйте резервні копії (див. нижче), логування, моніторинг вільного місця, RAM, CPU, прострочених сесій, статусу пошти, оновлення залежностей та security audit. До production — browser/device QA і тест навантаження на actual t3.small.

### Резервні копії

Локальний режим: повна резервна копія SQLite та папки uploads. Для консистентної архівації зупиніть app на час копіювання (коротке planned downtime), Nginx поверне помилку до старту. Зашифруйте архів з БД (містить персональні дані та TOTP seed), зберігайте off-site, перевіряйте відновлення. Якщо S3 увімкнено — увімкніть Object Versioning і lifecycle, копіюйте відповідні S3 об'єкти/версії окремо. 

```bash
docker compose stop app
docker compose run --rm --no-deps --entrypoint tar -T app czf - -C /app/data . > veronika-backup.tar.gz
docker compose start app
```

Відновлення: спочатку окремий тестовий volume, при зупиненому app. Після витягнення копії та запуску перевірте /health, /admin, медіа й заявки. Не відновлюйте поверх live даних без погодження.

## API й репозиторій

```
src/
  components/          Public, Studio, Media
  store/               Redux Toolkit slices + RTK Query
  entry-client.tsx     hydration
  entry-server.tsx     SSR
shared/                content schema, localization, routes, authentication
server/                Express API, DB, session, storage, mail, SEO SSR
prisma/                schema and versioned SQL migration
public/fonts/          OFL licensed self-hosted fonts
tests/                 unit tests
scripts/smoke.mjs      isolated integration smoke (creates test data)
deploy/                Nginx reverse proxy
.github/workflows/     CI
```

Swagger/outbox, full automated browser E2E, encrypted TOTP secret-at-rest with KMS, production AWS provisioning/TLS, formal security review, real legal content/media, multi-admin/RBAC, and calendar multi-slot booking are future extensions. The current model handles one confirmed event per date and one owner. SQLite suitable for single-instance deployment; use PostgreSQL if future horizontal scaling needed.

## Тестування

`npm test`: маршрути, схема документа, валідація, scrypt і TOTP (RFC test vector). 
`npm run build`: перевірка TypeScript + SSR/client production builds.
`scripts/smoke.mjs`: лише на новій ізольованій тестовій базі, з ADMIN_EMAIL/ADMIN_PASSWORD і NODE_ENV=production у середовищі. Тест навмисно публікує **тестові** legal texts і активує TOTP; ніколи не запускайте проти робочої бази. CI створює окрему БД.

Файли .env, data, тестові бази, node_modules і dist не входять до архіву. Source code і package-lock включено для відтворюваного встановлення.
