import type { AdminLanguage } from "./types";
const entries: Record<string, Record<AdminLanguage, string>> = {
  "media.selectAllVisible": {
    de: "Alle sichtbaren auswählen",
    en: "Select all visible",
    ru: "Выбрать все видимые",
  },
  "media.selectedCount": {
    de: "Ausgewählt: {count} von {total}",
    en: "Selected: {count} of {total}",
    ru: "Выбрано: {count} из {total}",
  },
  "media.selectItem": { de: "Auswählen", en: "Select", ru: "Выбрать" },
  "media.clearSelection": {
    de: "Auswahl aufheben",
    en: "Clear selection",
    ru: "Снять выделение",
  },
  "media.groupActions": {
    de: "Gruppenaktionen",
    en: "Bulk actions",
    ru: "Групповые действия",
  },
  "media.applyCategory": {
    de: "Kategorie zuweisen",
    en: "Assign category",
    ru: "Назначить категорию",
  },
  "media.album": { de: "Album", en: "Album", ru: "Альбом" },
  "media.albumFilter": {
    de: "Albumfilter",
    en: "Album filter",
    ru: "Фильтр альбомов",
  },
  "media.allAlbums": { de: "Alle Alben", en: "All albums", ru: "Все альбомы" },
  "media.noAlbum": { de: "Ohne Album", en: "Without album", ru: "Без альбома" },
  "media.albumPlaceholder": {
    de: "Albumname",
    en: "Album name",
    ru: "Название альбома",
  },
  "media.applyAlbum": {
    de: "Album zuweisen",
    en: "Assign album",
    ru: "Назначить альбом",
  },
  "media.removeAlbum": {
    de: "Aus Album entfernen",
    en: "Remove from album",
    ru: "Убрать из альбома",
  },
  "media.showGallery": {
    de: "In Galerie anzeigen",
    en: "Show in gallery",
    ru: "Показывать в галерее",
  },
  "media.hideGallery": {
    de: "In Galerie ausblenden",
    en: "Hide from gallery",
    ru: "Скрыть из галереи",
  },
  "media.hidden": {
    de: "Ausgeblendet",
    en: "Hidden from gallery",
    ru: "Скрыто из галереи",
  },
  "media.visible": { de: "In Galerie", en: "In gallery", ru: "В галерее" },
  "media.removeSelected": {
    de: "Ausgewählte entfernen",
    en: "Remove selected",
    ru: "Удалить выбранные",
  },
  "media.removeConfirm": {
    de: "{count} Dateien aus dem Entwurf entfernen? Zuordnungen werden aufgehoben. Die veröffentlichten Dateien bleiben bis zur nächsten Freigabe erhalten.",
    en: "Remove {count} files from the draft? Assignments will be cleared. Published files remain until you publish again.",
    ru: "Удалить выбранные файлы ({count}) из черновика? Привязки будут сброшены. Опубликованная версия сохранится до следующей публикации.",
  },
  "media.groupUpdated": {
    de: "Auswahl aktualisiert. Entwurf speichern.",
    en: "Selection updated. Save the draft.",
    ru: "Выбранные файлы обновлены. Сохраните черновик.",
  },
  "media.groupRemoved": {
    de: "Auswahl aus dem Entwurf entfernt. Dateien bleiben im Speicher.",
    en: "Selection removed from the draft. Files remain in storage.",
    ru: "Выбранные файлы удалены из черновика. Файлы остались в хранилище.",
  },
  "media.batchLimit": {
    de: "Maximal 100 Dateien je Upload-Vorgang.",
    en: "Up to 100 files per upload batch.",
    ru: "До 100 файлов за одну загрузку.",
  },
  "media.duplicate": {
    de: "Bereits vorhanden – übersprungen",
    en: "Already present – skipped",
    ru: "Уже существует — пропущен",
  },
  "media.queue": {
    de: "Upload-Warteschlange",
    en: "Upload queue",
    ru: "Очередь загрузки",
  },
  "media.waiting": { de: "Wartet", en: "Waiting", ru: "Ожидает" },
  "media.uploading": {
    de: "Wird hochgeladen…",
    en: "Uploading…",
    ru: "Загрузка…",
  },
  "media.processing": {
    de: "Server verarbeitet…",
    en: "Server processing…",
    ru: "Обработка на сервере…",
  },
  "media.done": { de: "Hochgeladen", en: "Uploaded", ru: "Загружено" },
  "media.failed": { de: "Fehlgeschlagen", en: "Failed", ru: "Ошибка" },
  "media.retry": {
    de: "Fehlgeschlagene erneut versuchen",
    en: "Retry failed",
    ru: "Повторить неудачные",
  },
  "media.saveHint": {
    de: "Dateien wurden dem Entwurf hinzugefügt. Speichern und veröffentlichen, wenn Sie bereit sind.",
    en: "Files were added to the draft. Save and publish when ready.",
    ru: "Файлы добавлены в черновик. Сохраните и опубликуйте, когда будете готовы.",
  },
  "media.search": {
    de: "Medien suchen…",
    en: "Search media…",
    ru: "Поиск медиа…",
  },
  "media.clearSearch": {
    de: "Suche leeren",
    en: "Clear search",
    ru: "Очистить поиск",
  },
  "media.sort": { de: "Sortierung", en: "Sort order", ru: "Сортировка" },
  "media.manual": {
    de: "Eigene Reihenfolge",
    en: "Manual order",
    ru: "Ручной порядок",
  },
  "media.newest": {
    de: "Neueste zuerst",
    en: "Newest first",
    ru: "Сначала новые",
  },
  "media.name": { de: "Name A–Z", en: "Name A–Z", ru: "По названию" },
  "media.noResults": {
    de: "Keine passenden Dateien.",
    en: "No matching files.",
    ru: "Нет подходящих файлов.",
  },
  "media.kind.image": { de: "Foto", en: "Photo", ru: "Фото" },
  "media.kind.video": { de: "Video", en: "Video", ru: "Видео" },
  "media.kind.audio": { de: "Audio", en: "Audio", ru: "Аудио" },
  "media.audio": {
    de: "Audioaufnahme",
    en: "Audio recording",
    ru: "Аудиозапись",
  },
  "media.limit": {
    de: "Maximal 400 Medien im Entwurf.",
    en: "Maximum 400 media items in the draft.",
    ru: "Максимум 400 медиафайлов в черновике.",
  },
  "media.recover": {
    de: "Datei gespeichert, aber der Entwurf ist voll. Unter nicht verwendeten Dateien wieder hinzufügen.",
    en: "File stored, but draft is full. Recover it from unused files.",
    ru: "Файл сохранён, но черновик заполнен. Добавьте его из неиспользуемых файлов.",
  },
  "media.newChanges": {
    de: "Entwurf gespeichert. Neuere Änderungen sind noch ungespeichert.",
    en: "Draft saved. Newer changes are still unsaved.",
    ru: "Черновик сохранён. Более новые изменения ещё не сохранены.",
  },
  Buchungsanfragen: {
    de: "Buchungsanfragen",
    en: "Booking enquiries",
    ru: "Заявки на выступления",
  },
  "Neue Anfragen · Bearbeitung · Bestätigung · Archiv": {
    de: "Neue Anfragen · Bearbeitung · Bestätigung · Archiv",
    en: "New enquiries · Processing · Confirmation · Archive",
    ru: "Новые заявки · Обработка · Подтверждение · Архив",
  },
  Alle: {
    de: "Alle",
    en: "All",
    ru: "Все",
  },
  "Wird geladen…": {
    de: "Wird geladen…",
    en: "Loading…",
    ru: "Загрузка…",
  },
  "Anfragen konnten nicht geladen werden.": {
    de: "Anfragen konnten nicht geladen werden.",
    en: "Could not load enquiries.",
    ru: "Не удалось загрузить заявки.",
  },
  "Telefon:": {
    de: "Telefon:",
    en: "Phone:",
    ru: "Телефон:",
  },
  "Wünsche:": {
    de: "Wünsche:",
    en: "Requests:",
    ru: "Пожелания:",
  },
  "Sprache:": {
    de: "Sprache:",
    en: "Language:",
    ru: "Язык:",
  },
  "· E-Mail:": {
    de: "· E-Mail:",
    en: "· Email:",
    ru: "· Эл. почта:",
  },
  Status: {
    de: "Status",
    en: "Status",
    ru: "Статус",
  },
  Antworten: {
    de: "Antworten",
    en: "Reply",
    ru: "Ответить",
  },
  "Anfrage endgültig löschen?": {
    de: "Anfrage endgültig löschen?",
    en: "Permanently delete enquiry?",
    ru: "Удалить заявку навсегда?",
  },
  Löschen: {
    de: "Löschen",
    en: "Delete",
    ru: "Удалить",
  },
  "Noch keine Anfragen vorhanden.": {
    de: "Noch keine Anfragen vorhanden.",
    en: "No enquiries yet.",
    ru: "Заявок пока нет.",
  },
  Verfügbarkeit: {
    de: "Verfügbarkeit",
    en: "Availability",
    ru: "Доступность",
  },
  "Klicken Sie auf freie Tage, um sie zu sperren. Bestätigte Anfragen sind automatisch belegt.":
    {
      de: "Klicken Sie auf freie Tage, um sie zu sperren. Bestätigte Anfragen sind automatisch belegt.",
      en: "Click available days to block them. Confirmed bookings are automatically occupied.",
      ru: "Нажмите на свободные дни, чтобы заблокировать их. Подтверждённые даты заняты автоматически.",
    },
  Bestätigt: {
    de: "Bestätigt",
    en: "Confirmed",
    ru: "Подтверждено",
  },
  Gesperrt: {
    de: "Gesperrt",
    en: "Blocked",
    ru: "Заблокировано",
  },
  "Datum manuell hinzufügen": {
    de: "Datum manuell hinzufügen",
    en: "Add date manually",
    ru: "Добавить дату вручную",
  },
  "Datum umschalten": {
    de: "Datum umschalten",
    en: "Toggle date",
    ru: "Изменить доступность даты",
  },
  "SEO & Sprachen": {
    de: "SEO & Sprachen",
    en: "SEO & Languages",
    ru: "SEO и языки",
  },
  "Website-Inhalte": {
    de: "Website-Inhalte",
    en: "Website content",
    ru: "Тексты сайта",
  },
  "Sprachversionen separat pflegen · Änderungen bleiben zunächst im Entwurf.": {
    de: "Sprachversionen separat pflegen · Änderungen bleiben zunächst im Entwurf.",
    en: "Manage language versions separately · Changes remain in the draft.",
    ru: "Управляйте языковыми версиями отдельно · Изменения остаются в черновике.",
  },
  "Neue Künstlertexte in allen Sprachen übernehmen? Nur unveränderte Standardtexte werden ersetzt.":
    {
      de: "Neue Künstlertexte in allen Sprachen übernehmen? Nur unveränderte Standardtexte werden ersetzt.",
      en: "Import artist texts in all languages? Only unchanged defaults will be replaced.",
      ru: "Загрузить тексты артиста на всех языках? Будут заменены только неизменённые стандартные тексты.",
    },
  "Künstlertexte übernehmen": {
    de: "Künstlertexte übernehmen",
    en: "Import artist texts",
    ru: "Загрузить тексты артиста",
  },
  "Text suchen…": {
    de: "Text suchen…",
    en: "Search text…",
    ru: "Поиск текста…",
  },
  Suchergebnisse: {
    de: "Suchergebnisse",
    en: "Search results",
    ru: "Результаты поиска",
  },
  "Social Preview & Rechtliches": {
    de: "Social Preview & Rechtliches",
    en: "Social preview & legal",
    ru: "Социальные сети и правовые сведения",
  },
  "Open Graph Bild": {
    de: "Open Graph Bild",
    en: "Open Graph image",
    ru: "Изображение Open Graph",
  },
  "Kein Bild": {
    de: "Kein Bild",
    en: "No image",
    ru: "Без изображения",
  },
  "Impressum und Datenschutz in DE, EN und RU sind rechtlich geprüft.": {
    de: "Impressum und Datenschutz in DE, EN und RU sind rechtlich geprüft.",
    en: "Legal notice and privacy policy in DE, EN and RU have been legally reviewed.",
    ru: "Правовые сведения и политика конфиденциальности на DE, EN и RU проверены.",
  },
  "Canonical URLs, hreflang, SSR und Sitemap werden automatisch aus den Sprachrouten erzeugt.":
    {
      de: "Canonical URLs, hreflang, SSR und Sitemap werden automatisch aus den Sprachrouten erzeugt.",
      en: "Canonical URLs, hreflang, SSR and sitemap are generated automatically from language routes.",
      ru: "Canonical URL, hreflang, SSR и карта сайта создаются автоматически из языковых маршрутов.",
    },
  "Willkommen im Studio": {
    de: "Willkommen im Studio",
    en: "Welcome to Studio",
    ru: "Добро пожаловать в студию",
  },
  "Website verwalten · Anfragen organisieren · Inhalte veröffentlichen": {
    de: "Website verwalten · Anfragen organisieren · Inhalte veröffentlichen",
    en: "Manage website · Organise enquiries · Publish content",
    ru: "Управление сайтом · Заявки · Публикация контента",
  },
  Vorschau: {
    de: "Vorschau",
    en: "Preview",
    ru: "Предпросмотр",
  },
  "Neue Anfragen": {
    de: "Neue Anfragen",
    en: "New enquiries",
    ru: "Новые заявки",
  },
  "Medien im Entwurf": {
    de: "Medien im Entwurf",
    en: "Draft media",
    ru: "Медиа в черновике",
  },
  "Belegte Termine": {
    de: "Belegte Termine",
    en: "Occupied dates",
    ru: "Занятые даты",
  },
  Öffnen: {
    de: "Öffnen",
    en: "Open",
    ru: "Открыть",
  },
  Schnellzugriff: {
    de: "Schnellzugriff",
    en: "Quick access",
    ru: "Быстрый доступ",
  },
  "Medien hochladen": {
    de: "Medien hochladen",
    en: "Upload media",
    ru: "Загрузить медиа",
  },
  "Texte bearbeiten": {
    de: "Texte bearbeiten",
    en: "Edit texts",
    ru: "Редактировать тексты",
  },
  "Kalender öffnen": {
    de: "Kalender öffnen",
    en: "Open calendar",
    ru: "Открыть календарь",
  },
  Anmelden: {
    de: "Anmelden",
    en: "Sign in",
    ru: "Войти",
  },
  "Geschützter Zugang zum Studio.": {
    de: "Geschützter Zugang zum Studio.",
    en: "Secure access to Studio.",
    ru: "Защищённый вход в студию.",
  },
  "E-Mail": {
    de: "E-Mail",
    en: "Email",
    ru: "Электронная почта",
  },
  Passwort: {
    de: "Passwort",
    en: "Password",
    ru: "Пароль",
  },
  "Authenticator- oder Wiederherstellungscode *": {
    de: "Authenticator- oder Wiederherstellungscode *",
    en: "Authenticator or recovery code *",
    ru: "Код аутентификатора или восстановления *",
  },
  "Authenticator- oder Wiederherstellungscode (falls aktiviert)": {
    de: "Authenticator- oder Wiederherstellungscode (falls aktiviert)",
    en: "Authenticator or recovery code (if enabled)",
    ru: "Код аутентификатора или восстановления (если включено)",
  },
  "Anmeldung…": {
    de: "Anmeldung…",
    en: "Signing in…",
    ru: "Вход…",
  },
  "Zur Website": {
    de: "Zur Website",
    en: "Back to website",
    ru: "На сайт",
  },
  " Datei(en) hochgeladen. Entwurf speichern und veröffentlichen, wenn bereit.":
    {
      de: " Datei(en) hochgeladen. Entwurf speichern und veröffentlichen, wenn bereit.",
      en: " file(s) uploaded. Save and publish the draft when ready.",
      ru: " файл(ов) загружено. Сохраните и опубликуйте черновик, когда будете готовы.",
    },
  "Medium aus dem Entwurf entfernen? Die veröffentlichte Website bleibt bis zur nächsten Freigabe unverändert.":
    {
      de: "Medium aus dem Entwurf entfernen? Die veröffentlichte Website bleibt bis zur nächsten Freigabe unverändert.",
      en: "Remove media from draft? The published site remains unchanged until the next publication.",
      ru: "Удалить медиа из черновика? Опубликованный сайт не изменится до следующей публикации.",
    },
  Medienbibliothek: {
    de: "Medienbibliothek",
    en: "Media library",
    ru: "Медиатека",
  },
  "Fotos · Videos · Audio · Drag-and-drop Sortierung": {
    de: "Fotos · Videos · Audio · Drag-and-drop Sortierung",
    en: "Photos · Videos · Audio · Drag-and-drop sorting",
    ru: "Фото · Видео · Аудио · Сортировка перетаскиванием",
  },
  "Upload…": {
    de: "Upload…",
    en: "Uploading…",
    ru: "Загрузка…",
  },
  "Dateien hochladen": {
    de: "Dateien hochladen",
    en: "Upload files",
    ru: "Загрузить файлы",
  },
  "Dateien hier ablegen oder auswählen": {
    de: "Dateien hier ablegen oder auswählen",
    en: "Drop files here or select",
    ru: "Перетащите файлы сюда или выберите",
  },
  Fotos: {
    de: "Fotos",
    en: "Photos",
    ru: "Фото",
  },
  Videos: {
    de: "Videos",
    en: "Videos",
    ru: "Видео",
  },
  Audio: {
    de: "Audio",
    en: "Audio",
    ru: "Аудио",
  },
  "Nicht verwendete Dateien": {
    de: "Nicht verwendete Dateien",
    en: "Unused files",
    ru: "Неиспользуемые файлы",
  },
  "Dateien, die in keinem Entwurf verwendet werden. Löschen ist endgültig; die API schützt veröffentlichte Medien.":
    {
      de: "Dateien, die in keinem Entwurf verwendet werden. Löschen ist endgültig; die API schützt veröffentlichte Medien.",
      en: "Files not used in any draft. Deletion is permanent; the API protects published media.",
      ru: "Файлы, не используемые в черновиках. Удаление необратимо; API защищает опубликованные медиа.",
    },
  "Wieder hinzufügen": {
    de: "Wieder hinzufügen",
    en: "Add again",
    ru: "Добавить снова",
  },
  "Datei endgültig löschen?": {
    de: "Datei endgültig löschen?",
    en: "Permanently delete file?",
    ru: "Удалить файл навсегда?",
  },
  "Datei gelöscht.": {
    de: "Datei gelöscht.",
    en: "File deleted.",
    ru: "Файл удалён.",
  },
  "Vorschau & Veröffentlichung": {
    de: "Vorschau & Veröffentlichung",
    en: "Preview & publication",
    ru: "Предпросмотр и публикация",
  },
  "Entwurf prüfen, in allen Sprachen ansehen und erst dann freigeben.": {
    de: "Entwurf prüfen, in allen Sprachen ansehen und erst dann freigeben.",
    en: "Review the draft in all languages before publishing.",
    ru: "Проверьте черновик на всех языках перед публикацией.",
  },
  "Hero-Vorschau": {
    de: "Hero-Vorschau",
    en: "Hero preview",
    ru: "Предпросмотр главного экрана",
  },
  Veröffentlichungsstatus: {
    de: "Veröffentlichungsstatus",
    en: "Publication status",
    ru: "Статус публикации",
  },
  "Ungespeicherte Änderungen": {
    de: "Ungespeicherte Änderungen",
    en: "Unsaved changes",
    ru: "Несохранённые изменения",
  },
  "Entwurf gespeichert": {
    de: "Entwurf gespeichert",
    en: "Draft saved",
    ru: "Черновик сохранён",
  },
  "Entwurf speichern": {
    de: "Entwurf speichern",
    en: "Save draft",
    ru: "Сохранить черновик",
  },
  ansehen: {
    de: "ansehen",
    en: "view",
    ru: "просмотр",
  },
  "Vorschau ist nur mit gültigem Studio-Login erreichbar. Das Anfrageformular sendet dort nichts.":
    {
      de: "Vorschau ist nur mit gültigem Studio-Login erreichbar. Das Anfrageformular sendet dort nichts.",
      en: "Preview requires a valid Studio login. The enquiry form does not submit there.",
      ru: "Предпросмотр доступен только после входа. Форма заявки здесь ничего не отправляет.",
    },
  Veröffentlichen: {
    de: "Veröffentlichen",
    en: "Publish",
    ru: "Опубликовать",
  },
  "Repertoire bearbeiten": {
    de: "Repertoire bearbeiten",
    en: "Edit repertoire",
    ru: "Редактировать репертуар",
  },
  "Titel · Kategorien · eigene Audioaufnahmen": {
    de: "Titel · Kategorien · eigene Audioaufnahmen",
    en: "Tracks · Categories · Audio recordings",
    ru: "Композиции · Категории · Аудиозаписи",
  },
  "Titel hinzufügen": {
    de: "Titel hinzufügen",
    en: "Add track",
    ru: "Добавить композицию",
  },
  "Noch keine Titel vorhanden.": {
    de: "Noch keine Titel vorhanden.",
    en: "No tracks yet.",
    ru: "Композиций пока нет.",
  },
  "Titel (": {
    de: "Titel (",
    en: "Title (",
    ru: "Название (",
  },
  Kategorie: {
    de: "Kategorie",
    en: "Category",
    ru: "Категория",
  },
  "Audio-Datei": {
    de: "Audio-Datei",
    en: "Audio file",
    ru: "Аудиофайл",
  },
  "Ohne Audio": {
    de: "Ohne Audio",
    en: "No audio",
    ru: "Без аудио",
  },
  "Titel entfernen?": {
    de: "Titel entfernen?",
    en: "Remove track?",
    ru: "Удалить композицию?",
  },
  Entfernen: {
    de: "Entfernen",
    en: "Remove",
    ru: "Удалить",
  },
  Kundenstimmen: {
    de: "Kundenstimmen",
    en: "Client reviews",
    ru: "Отзывы клиентов",
  },
  "Nur echte, ausdrücklich freigegebene Rückmeldungen veröffentlichen.": {
    de: "Nur echte, ausdrücklich freigegebene Rückmeldungen veröffentlichen.",
    en: "Publish only genuine, explicitly approved feedback.",
    ru: "Публикуйте только подлинные отзывы с явным согласием.",
  },
  "Eintrag hinzufügen": {
    de: "Eintrag hinzufügen",
    en: "Add entry",
    ru: "Добавить запись",
  },
  "Noch keine Bewertungen vorhanden.": {
    de: "Noch keine Bewertungen vorhanden.",
    en: "No reviews yet.",
    ru: "Отзывов пока нет.",
  },
  "Name / Kürzel": {
    de: "Name / Kürzel",
    en: "Name / initials",
    ru: "Имя / инициалы",
  },
  "Rückmeldung (": {
    de: "Rückmeldung (",
    en: "Feedback (",
    ru: "Отзыв (",
  },
  "Freigabe und Einwilligung liegen vor": {
    de: "Freigabe und Einwilligung liegen vor",
    en: "Approval and consent obtained",
    ru: "Разрешение и согласие получены",
  },
  "Kundenstimme entfernen?": {
    de: "Kundenstimme entfernen?",
    en: "Remove review?",
    ru: "Удалить отзыв?",
  },
  "Wiederherstellungscodes – einmalige Anzeige": {
    de: "Wiederherstellungscodes – einmalige Anzeige",
    en: "Recovery codes – shown once",
    ru: "Коды восстановления — однократный показ",
  },
  "Speichern Sie diese Codes an einem sicheren Ort, getrennt vom Passwort. Jeder Code funktioniert genau einmal zusammen mit Ihrem Passwort.":
    {
      de: "Speichern Sie diese Codes an einem sicheren Ort, getrennt vom Passwort. Jeder Code funktioniert genau einmal zusammen mit Ihrem Passwort.",
      en: "Store these codes securely, separately from your password. Each code works only once with your password.",
      ru: "Храните коды в безопасном месте отдельно от пароля. Каждый код действует один раз вместе с паролем.",
    },
  "Gespeichert –": {
    de: "Gespeichert –",
    en: "Saved –",
    ru: "Сохранено —",
  },
  "erneut anmelden": {
    de: "erneut anmelden",
    en: "sign in again",
    ru: "войти снова",
  },
  schließen: {
    de: "schließen",
    en: "close",
    ru: "закрыть",
  },
  "Sicherheit & Einstellungen": {
    de: "Sicherheit & Einstellungen",
    en: "Security & settings",
    ru: "Безопасность и настройки",
  },
  "Authentifizierung · E-Mail · Medien-Speicher": {
    de: "Authentifizierung · E-Mail · Medien-Speicher",
    en: "Authentication · Email · Media storage",
    ru: "Аутентификация · Почта · Хранилище медиа",
  },
  "Owner account": {
    de: "Owner account",
    en: "Owner account",
    ru: "Аккаунт владельца",
  },
  Aktiv: {
    de: "Aktiv",
    en: "Active",
    ru: "Активно",
  },
  "Noch nicht aktiv": {
    de: "Noch nicht aktiv",
    en: "Not active yet",
    ru: "Не активировано",
  },
  "Booking-Mail (SMTP/SES)": {
    de: "Booking-Mail (SMTP/SES)",
    en: "Booking email (SMTP/SES)",
    ru: "Почта заявок (SMTP/SES)",
  },
  Konfiguriert: {
    de: "Konfiguriert",
    en: "Configured",
    ru: "Настроено",
  },
  "Nicht konfiguriert": {
    de: "Nicht konfiguriert",
    en: "Not configured",
    ru: "Не настроено",
  },
  "Medien-Speicher": {
    de: "Medien-Speicher",
    en: "Media storage",
    ru: "Хранилище медиа",
  },
  "Zwei-Faktor-Authentifizierung": {
    de: "Zwei-Faktor-Authentifizierung",
    en: "Two-factor authentication",
    ru: "Двухфакторная аутентификация",
  },
  "Aktivieren Sie TOTP mit einer Authenticator-App. Bewahren Sie den geheimen Schlüssel sicher auf. Nach Aktivierung ist ein erneuter Login erforderlich.":
    {
      de: "Aktivieren Sie TOTP mit einer Authenticator-App. Bewahren Sie den geheimen Schlüssel sicher auf. Nach Aktivierung ist ein erneuter Login erforderlich.",
      en: "Enable TOTP with an authenticator app. Store the secret key securely. Sign in again after activation.",
      ru: "Включите TOTP в приложении-аутентификаторе. Храните секретный ключ безопасно. После активации потребуется повторный вход.",
    },
  "Aktuelles Passwort": {
    de: "Aktuelles Passwort",
    en: "Current password",
    ru: "Текущий пароль",
  },
  "QR-Code erstellen": {
    de: "QR-Code erstellen",
    en: "Create QR code",
    ru: "Создать QR-код",
  },
  "6-stelliger Code": {
    de: "6-stelliger Code",
    en: "6-digit code",
    ru: "6-значный код",
  },
  "2FA aktivieren": {
    de: "2FA aktivieren",
    en: "Enable 2FA",
    ru: "Включить 2FA",
  },
  "Sitzungen & Sicherheitsprotokoll": {
    de: "Sitzungen & Sicherheitsprotokoll",
    en: "Sessions & security log",
    ru: "Сеансы и журнал безопасности",
  },
  "Aktive Sitzungen:": {
    de: "Aktive Sitzungen:",
    en: "Active sessions:",
    ru: "Активные сеансы:",
  },
  ". Automatische Abmeldung nach 30 Minuten ohne Aktivität oder spätestens nach 12 Stunden.":
    {
      de: ". Automatische Abmeldung nach 30 Minuten ohne Aktivität oder spätestens nach 12 Stunden.",
      en: ". Automatic sign-out after 30 minutes of inactivity or 12 hours at most.",
      ru: ". Автоматический выход после 30 минут бездействия или максимум через 12 часов.",
    },
  "Andere Sitzungen beendet.": {
    de: "Andere Sitzungen beendet.",
    en: "Other sessions ended.",
    ru: "Другие сеансы завершены.",
  },
  "Andere Sitzungen beenden": {
    de: "Andere Sitzungen beenden",
    en: "End other sessions",
    ru: "Завершить другие сеансы",
  },
  "Letzte Sicherheitsereignisse (90 Tage):": {
    de: "Letzte Sicherheitsereignisse (90 Tage):",
    en: "Recent security events (90 days):",
    ru: "Последние события безопасности (90 дней):",
  },
  Wiederherstellungscodes: {
    de: "Wiederherstellungscodes",
    en: "Recovery codes",
    ru: "Коды восстановления",
  },
  "Verbleibende Codes:": {
    de: "Verbleibende Codes:",
    en: "Remaining codes:",
    ru: "Оставшиеся коды:",
  },
  ". Neue Codes machen alle alten Codes ungültig. Verwenden Sie einen frischen Authenticator-Code.":
    {
      de: ". Neue Codes machen alle alten Codes ungültig. Verwenden Sie einen frischen Authenticator-Code.",
      en: ". New codes invalidate all old codes. Use a fresh authenticator code.",
      ru: ". Новые коды аннулируют старые. Используйте свежий код аутентификатора.",
    },
  "Authenticator-Code": {
    de: "Authenticator-Code",
    en: "Authenticator code",
    ru: "Код аутентификатора",
  },
  "Neue Codes erstellen": {
    de: "Neue Codes erstellen",
    en: "Create new codes",
    ru: "Создать новые коды",
  },
  "Passwort ändern": {
    de: "Passwort ändern",
    en: "Change password",
    ru: "Изменить пароль",
  },
  "Neues Passwort (min. 14 Zeichen)": {
    de: "Neues Passwort (min. 14 Zeichen)",
    en: "New password (min. 14 characters)",
    ru: "Новый пароль (мин. 14 символов)",
  },
  Desktop: {
    de: "Desktop",
    en: "Desktop",
    ru: "Компьютер",
  },
  Tablet: {
    de: "Tablet",
    en: "Tablet",
    ru: "Планшет",
  },
  Smartphone: {
    de: "Smartphone",
    en: "Smartphone",
    ru: "Смартфон",
  },
  "Responsiver Bildausschnitt": {
    de: "Responsiver Bildausschnitt",
    en: "Responsive cropping",
    ru: "Адаптивное кадрирование",
  },
  "Je Gerät getrennt einstellen, ohne die Originaldatei zu verändern.": {
    de: "Je Gerät getrennt einstellen, ohne die Originaldatei zu verändern.",
    en: "Adjust each device separately without changing the original file.",
    ru: "Настройте каждое устройство отдельно без изменения оригинала.",
  },
  Gerät: {
    de: "Gerät",
    en: "Device",
    ru: "Устройство",
  },
  "Vorschau ·": {
    de: "Vorschau ·",
    en: "Preview ·",
    ru: "Предпросмотр ·",
  },
  Vorschauformat: {
    de: "Vorschauformat",
    en: "Preview format",
    ru: "Формат предпросмотра",
  },
  Hero: {
    de: "Hero",
    en: "Hero",
    ru: "Главный экран",
  },
  Galerie: {
    de: "Galerie",
    en: "Gallery",
    ru: "Галерея",
  },
  Porträt: {
    de: "Porträt",
    en: "Portrait",
    ru: "Портрет",
  },
  "Bild anpassen": {
    de: "Bild anpassen",
    en: "Adjust image",
    ru: "Настроить изображение",
  },
  "Rahmen ausfüllen (Cover)": {
    de: "Rahmen ausfüllen (Cover)",
    en: "Fill frame (Cover)",
    ru: "Заполнить рамку (Cover)",
  },
  "Ganzes Bild zeigen (Contain)": {
    de: "Ganzes Bild zeigen (Contain)",
    en: "Show whole image (Contain)",
    ru: "Показать целиком (Contain)",
  },
  Horizontal: {
    de: "Horizontal",
    en: "Horizontal",
    ru: "Горизонтально",
  },
  "Horizontaler Bildfokus": {
    de: "Horizontaler Bildfokus",
    en: "Horizontal image focus",
    ru: "Горизонтальный фокус",
  },
  Vertikal: {
    de: "Vertikal",
    en: "Vertical",
    ru: "Вертикально",
  },
  "Vertikaler Bildfokus": {
    de: "Vertikaler Bildfokus",
    en: "Vertical image focus",
    ru: "Вертикальный фокус",
  },
  "Gerät zurücksetzen": {
    de: "Gerät zurücksetzen",
    en: "Reset device",
    ru: "Сбросить настройки устройства",
  },
  "Die Bildvorschau zeigt ein Beispiel für den gewählten Bereich. Im Vollbild wird das ganze Foto angezeigt.":
    {
      de: "Die Bildvorschau zeigt ein Beispiel für den gewählten Bereich. Im Vollbild wird das ganze Foto angezeigt.",
      en: "Preview shows an example of the selected area. Fullscreen shows the entire photo.",
      ru: "Предпросмотр показывает выбранную область. В полноэкранном режиме видно всё фото.",
    },
  "Medium bearbeiten": {
    de: "Medium bearbeiten",
    en: "Edit media",
    ru: "Редактировать медиа",
  },
  "Alt-Text / Beschreibung": {
    de: "Alt-Text / Beschreibung",
    en: "Alt text / description",
    ru: "Альтернативный текст / описание",
  },
  "Poster / Cover": {
    de: "Poster / Cover",
    en: "Poster / cover",
    ru: "Обложка",
  },
  "Kein Poster": {
    de: "Kein Poster",
    en: "No poster",
    ru: "Без обложки",
  },
  Schließen: {
    de: "Schließen",
    en: "Close",
    ru: "Закрыть",
  },
  "Ohne Titel": {
    de: "Ohne Titel",
    en: "Untitled",
    ru: "Без названия",
  },
  "Nach oben": {
    de: "Nach oben",
    en: "Move up",
    ru: "Вверх",
  },
  "Nach unten": {
    de: "Nach unten",
    en: "Move down",
    ru: "Вниз",
  },
  Bearbeiten: {
    de: "Bearbeiten",
    en: "Edit",
    ru: "Редактировать",
  },
  "Noch keine Medien. Laden Sie eigene Fotos, Videos oder Audio hoch.": {
    de: "Noch keine Medien. Laden Sie eigene Fotos, Videos oder Audio hoch.",
    en: "No media yet. Upload your photos, videos or audio.",
    ru: "Медиа пока нет. Загрузите фото, видео или аудио.",
  },
  "Medien auf der Website platzieren": {
    de: "Medien auf der Website platzieren",
    en: "Place media on website",
    ru: "Разместить медиа на сайте",
  },
  "Weisen Sie eigene Bilder oder Videos den vorgesehenen Bereichen zu. Ohne Zuordnung bleibt der Platzhalter sichtbar.":
    {
      de: "Weisen Sie eigene Bilder oder Videos den vorgesehenen Bereichen zu. Ohne Zuordnung bleibt der Platzhalter sichtbar.",
      en: "Assign images or videos to the designated areas. Unassigned areas show a placeholder.",
      ru: "Назначьте изображения или видео нужным областям. Без назначения останется заглушка.",
    },
  "Hauptmedium (Hero)": {
    de: "Hauptmedium (Hero)",
    en: "Main media (Hero)",
    ru: "Главное медиа",
  },
  Showreel: {
    de: "Showreel",
    en: "Showreel",
    ru: "Шоурил",
  },
  Platzhalter: {
    de: "Platzhalter",
    en: "Placeholder",
    ru: "Заглушка",
  },
  "Entwurf gespeichert.": {
    de: "Entwurf gespeichert.",
    en: "Draft saved.",
    ru: "Черновик сохранён.",
  },
  "Gespeicherten Entwurf auf der öffentlichen Website veröffentlichen?": {
    de: "Gespeicherten Entwurf auf der öffentlichen Website veröffentlichen?",
    en: "Publish the saved draft to the public website?",
    ru: "Опубликовать сохранённый черновик на сайте?",
  },
  "Website veröffentlicht.": {
    de: "Website veröffentlicht.",
    en: "Website published.",
    ru: "Сайт опубликован.",
  },
  "Ungespeicherte Änderungen verwerfen?": {
    de: "Ungespeicherte Änderungen verwerfen?",
    en: "Discard unsaved changes?",
    ru: "Отменить несохранённые изменения?",
  },
  "Menü schließen": {
    de: "Menü schließen",
    en: "Close menu",
    ru: "Закрыть меню",
  },
  Website: {
    de: "Website",
    en: "Website",
    ru: "Открыть сайт",
  },
  Abmelden: {
    de: "Abmelden",
    en: "Sign out",
    ru: "Выйти",
  },
  "Studio menu": {
    de: "Studio menu",
    en: "Open studio menu",
    ru: "Открыть меню студии",
  },
  Ungespeichert: {
    de: "Ungespeichert",
    en: "Unsaved",
    ru: "Не сохранено",
  },
  Entwurf: {
    de: "Entwurf",
    en: "Draft",
    ru: "Черновик",
  },
  Speichern: {
    de: "Speichern",
    en: "Save",
    ru: "Сохранить",
  },
  "Entwurf konnte nicht geladen werden.": {
    de: "Entwurf konnte nicht geladen werden.",
    en: "Could not load draft.",
    ru: "Не удалось загрузить черновик.",
  },
  "Studio lädt…": {
    de: "Studio lädt…",
    en: "Loading Studio…",
    ru: "Загрузка студии…",
  },
  Dashboard: {
    de: "Dashboard",
    en: "Dashboard",
    ru: "Обзор",
  },
  Medien: {
    de: "Medien",
    en: "Media",
    ru: "Медиафайлы",
  },
  "Website-Texte": {
    de: "Website-Texte",
    en: "Website texts",
    ru: "Тексты сайта",
  },
  Repertoire: {
    de: "Repertoire",
    en: "Repertoire",
    ru: "Репертуар",
  },
  Anfragen: {
    de: "Anfragen",
    en: "Enquiries",
    ru: "Заявки",
  },
  Kalender: {
    de: "Kalender",
    en: "Calendar",
    ru: "Календарь",
  },
  Sicherheit: {
    de: "Sicherheit",
    en: "Security",
    ru: "Безопасность",
  },
  Neu: {
    de: "Neu",
    en: "New",
    ru: "Новая",
  },
  "In Bearbeitung": {
    de: "In Bearbeitung",
    en: "In progress",
    ru: "В обработке",
  },
  Archiviert: {
    de: "Archiviert",
    en: "Archived",
    ru: "В архиве",
  },
  "Brand & Navigation": {
    de: "Brand & Navigation",
    en: "Brand & navigation",
    ru: "Бренд и навигация",
  },
  Services: {
    de: "Services",
    en: "Services",
    ru: "Услуги",
  },
  "About & Media": {
    de: "About & Media",
    en: "About & media",
    ru: "Биография и медиа",
  },
  "Repertoire & Reviews": {
    de: "Repertoire & Reviews",
    en: "Repertoire & reviews",
    ru: "Репертуар и отзывы",
  },
  FAQ: {
    de: "FAQ",
    en: "FAQ",
    ru: "Частые вопросы",
  },
  Booking: {
    de: "Booking",
    en: "Booking",
    ru: "Бронирование",
  },
  "Footer & Legal": {
    de: "Footer & Legal",
    en: "Footer & legal",
    ru: "Подвал и правовые сведения",
  },
  SEO: {
    de: "SEO",
    en: "SEO",
    ru: "SEO",
  },
  "Sitzung abgelaufen. Bitte erneut anmelden.": {
    de: "Sitzung abgelaufen. Bitte erneut anmelden.",
    en: "Session expired. Sign in again.",
    ru: "Сеанс истёк. Войдите снова.",
  },
  "Adresse stimmt nicht mit APP_ORIGIN überein.": {
    de: "Adresse stimmt nicht mit APP_ORIGIN überein.",
    en: "Address does not match APP_ORIGIN.",
    ru: "Адрес не соответствует APP_ORIGIN.",
  },
  "Sicherheitstoken abgelaufen. Bitte neu anmelden.": {
    de: "Sicherheitstoken abgelaufen. Bitte neu anmelden.",
    en: "Security token expired. Sign in again.",
    ru: "Токен безопасности истёк. Войдите снова.",
  },
  "Vor Veröffentlichung müssen Impressum und Datenschutz in allen Sprachen geprüft und freigegeben sein.":
    {
      de: "Vor Veröffentlichung müssen Impressum und Datenschutz in allen Sprachen geprüft und freigegeben sein.",
      en: "Legal notice and privacy policy must be reviewed and approved in all languages before publication.",
      ru: "Перед публикацией проверьте и утвердите правовые сведения и политику конфиденциальности на всех языках.",
    },
  "Bitte prüfen Sie alle Eingaben und Medienzuordnungen.": {
    de: "Bitte prüfen Sie alle Eingaben und Medienzuordnungen.",
    en: "Check all inputs and media assignments.",
    ru: "Проверьте все поля и назначения медиа.",
  },
  "Dieses Dateiformat wird nicht unterstützt.": {
    de: "Dieses Dateiformat wird nicht unterstützt.",
    en: "Unsupported file format.",
    ru: "Формат файла не поддерживается.",
  },
  "Datei zu groß (maximal 100 MB).": {
    de: "Datei zu groß (maximal 100 MB).",
    en: "File too large (maximum 100 MB).",
    ru: "Файл слишком большой (максимум 100 МБ).",
  },
  "Bild zu groß (maximal 25 MB).": {
    de: "Bild zu groß (maximal 25 MB).",
    en: "Image too large (maximum 25 MB).",
    ru: "Изображение слишком большое (максимум 25 МБ).",
  },
  "Medium wird noch im Entwurf oder in der veröffentlichten Website verwendet.":
    {
      de: "Medium wird noch im Entwurf oder in der veröffentlichten Website verwendet.",
      en: "Media is still used in the draft or published website.",
      ru: "Медиа ещё используется в черновике или на опубликованном сайте.",
    },
  "E-Mail oder Passwort ist falsch.": {
    de: "E-Mail oder Passwort ist falsch.",
    en: "Incorrect email or password.",
    ru: "Неверная почта или пароль.",
  },
  "Sicherheitscode ungültig, abgelaufen oder bereits verwendet. Bitte neuen Code abwarten.":
    {
      de: "Sicherheitscode ungültig, abgelaufen oder bereits verwendet. Bitte neuen Code abwarten.",
      en: "Security code invalid, expired or already used. Wait for a new code.",
      ru: "Код недействителен, истёк или уже использован. Дождитесь нового кода.",
    },
  "2FA muss vor dem Produktionsbetrieb lokal eingerichtet werden.": {
    de: "2FA muss vor dem Produktionsbetrieb lokal eingerichtet werden.",
    en: "2FA must be configured locally before production use.",
    ru: "Перед запуском в production настройте 2FA локально.",
  },
  "Bitte geben Sie den Authenticator- oder Wiederherstellungscode ein.": {
    de: "Bitte geben Sie den Authenticator- oder Wiederherstellungscode ein.",
    en: "Enter the authenticator or recovery code.",
    ru: "Введите код аутентификатора или восстановления.",
  },
  "Zu viele Versuche. Bitte später erneut versuchen.": {
    de: "Zu viele Versuche. Bitte später erneut versuchen.",
    en: "Too many attempts. Try again later.",
    ru: "Слишком много попыток. Повторите позже.",
  },
  "Passwort ist falsch.": {
    de: "Passwort ist falsch.",
    en: "Incorrect password.",
    ru: "Неверный пароль.",
  },
  "Passwort oder Sicherheitscode falsch.": {
    de: "Passwort oder Sicherheitscode falsch.",
    en: "Incorrect password or security code.",
    ru: "Неверный пароль или код безопасности.",
  },
  "Für dieses Datum gibt es bereits eine bestätigte Anfrage.": {
    de: "Für dieses Datum gibt es bereits eine bestätigte Anfrage.",
    en: "A confirmed booking already exists for this date.",
    ru: "На эту дату уже есть подтверждённая заявка.",
  },
  "Zu viele Anfragen. Bitte etwas warten.": {
    de: "Zu viele Anfragen. Bitte etwas warten.",
    en: "Too many requests. Wait a moment.",
    ru: "Слишком много запросов. Подождите.",
  },
  "Aktion nicht möglich. Bitte Eingaben prüfen und erneut versuchen.": {
    de: "Aktion nicht möglich. Bitte Eingaben prüfen und erneut versuchen.",
    en: "Action failed. Check inputs and try again.",
    ru: "Действие не выполнено. Проверьте данные и повторите попытку.",
  },
  image: {
    de: "image",
    en: "Image",
    ru: "Изображение",
  },
  video: {
    de: "video",
    en: "Video",
    ru: "Видео",
  },
  audio: {
    de: "audio",
    en: "Audio",
    ru: "Аудио",
  },
  "app.language": {
    en: "Interface language",
    ru: "Язык интерфейса",
    de: "Sprache der Benutzeroberfläche",
  },
  "status.loading": {
    en: "Loading…",
    ru: "Загрузка…",
    de: "Lädt…",
  },
  pending: {
    en: "Pending",
    ru: "Ожидает",
    de: "Ausstehend",
  },
  not_configured: {
    en: "Not configured",
    ru: "Не настроено",
    de: "Nicht konfiguriert",
  },
  failed: {
    en: "Failed",
    ru: "Ошибка",
    de: "Fehlgeschlagen",
  },
  sent: {
    en: "Sent",
    ru: "Отправлено",
    de: "Gesendet",
  },
  LOGIN_FAILED: {
    en: "Login failed",
    ru: "Ошибка входа",
    de: "Anmeldung fehlgeschlagen",
  },
  MFA_ENROLLMENT_REQUIRED: {
    en: "2FA setup required",
    ru: "Требуется настройка 2FA",
    de: "2FA-Einrichtung erforderlich",
  },
  MFA_FAILED: {
    en: "2FA failed",
    ru: "Ошибка 2FA",
    de: "2FA fehlgeschlagen",
  },
  LOGIN_SUCCESS: {
    en: "Login successful",
    ru: "Вход выполнен",
    de: "Anmeldung erfolgreich",
  },
  LOGOUT: {
    en: "Signed out",
    ru: "Выход",
    de: "Abmeldung",
  },
  MFA_ENABLED: {
    en: "2FA enabled",
    ru: "2FA включена",
    de: "2FA aktiviert",
  },
  PASSWORD_CHANGED: {
    en: "Password changed",
    ru: "Пароль изменён",
    de: "Passwort geändert",
  },
  RECOVERY_CODES_REGENERATED: {
    en: "Recovery codes regenerated",
    ru: "Коды восстановления обновлены",
    de: "Wiederherstellungscodes erneuert",
  },
  OTHER_SESSIONS_REVOKED: {
    en: "Other sessions revoked",
    ru: "Другие сеансы завершены",
    de: "Andere Sitzungen beendet",
  },
  RECOVERY_CODE_USED: {
    en: "Recovery code used",
    ru: "Использован код восстановления",
    de: "Wiederherstellungscode verwendet",
  },
  "content.language": {
    en: "Content language",
    ru: "Язык контента",
    de: "Inhaltssprache",
  },
  "app.title": {
    de: "Sicherheit & Einstellungen",
    en: "Security & settings",
    ru: "Безопасность и настройки",
  },
  "nav.dashboard": {
    de: "Dashboard",
    en: "Dashboard",
    ru: "Обзор",
  },
  "nav.media": {
    de: "Medien",
    en: "Media",
    ru: "Медиафайлы",
  },
  "nav.content": {
    de: "Website-Texte",
    en: "Website texts",
    ru: "Тексты сайта",
  },
  "nav.repertoire": {
    de: "Repertoire",
    en: "Repertoire",
    ru: "Репертуар",
  },
  "nav.reviews": {
    de: "Kundenstimmen",
    en: "Client reviews",
    ru: "Отзывы клиентов",
  },
  "nav.bookings": {
    de: "Anfragen",
    en: "Enquiries",
    ru: "Заявки",
  },
  "nav.calendar": {
    de: "Kalender",
    en: "Calendar",
    ru: "Календарь",
  },
  "nav.seo": {
    de: "SEO & Sprachen",
    en: "SEO & Languages",
    ru: "SEO и языки",
  },
  "nav.preview": {
    de: "Vorschau",
    en: "Preview",
    ru: "Предпросмотр",
  },
  "nav.security": {
    de: "Sicherheit",
    en: "Security",
    ru: "Безопасность",
  },
  "nav.settings": {
    de: "Sicherheit & Einstellungen",
    en: "Security & settings",
    ru: "Безопасность и настройки",
  },
  "nav.website": {
    de: "Website",
    en: "Website",
    ru: "Открыть сайт",
  },
  "nav.logout": {
    de: "Abmelden",
    en: "Sign out",
    ru: "Выйти",
  },
  "action.save": {
    de: "Speichern",
    en: "Save",
    ru: "Сохранить",
  },
  "action.publish": {
    de: "Veröffentlichen",
    en: "Publish",
    ru: "Опубликовать",
  },
  "status.draft": {
    de: "Entwurf",
    en: "Draft",
    ru: "Черновик",
  },
  "status.unsaved": {
    de: "Ungespeichert",
    en: "Unsaved",
    ru: "Не сохранено",
  },
  "status.draftSaved": {
    de: "Entwurf gespeichert.",
    en: "Draft saved.",
    ru: "Черновик сохранён.",
  },
  "status.published": {
    de: "Website veröffentlicht.",
    en: "Website published.",
    ru: "Сайт опубликован.",
  },
  "status.error": {
    de: "Entwurf konnte nicht geladen werden.",
    en: "Could not load draft.",
    ru: "Не удалось загрузить черновик.",
  },
  "login.title": {
    de: "Anmelden",
    en: "Sign in",
    ru: "Войти",
  },
  "login.email": {
    de: "E-Mail",
    en: "Email",
    ru: "Электронная почта",
  },
  "login.password": {
    de: "Passwort",
    en: "Password",
    ru: "Пароль",
  },
  "login.submit": {
    de: "Anmelden",
    en: "Sign in",
    ru: "Войти",
  },
  "content.title": {
    de: "Website-Inhalte",
    en: "Website content",
    ru: "Тексты сайта",
  },
  "content.description": {
    de: "Sprachversionen separat pflegen · Änderungen bleiben zunächst im Entwurf.",
    en: "Manage language versions separately · Changes remain in the draft.",
    ru: "Управляйте языковыми версиями отдельно · Изменения остаются в черновике.",
  },
  "content.search": {
    de: "Text suchen…",
    en: "Search text…",
    ru: "Поиск текста…",
  },
  "content.importArtist": {
    de: "Künstlertexte übernehmen",
    en: "Import artist texts",
    ru: "Загрузить тексты артиста",
  },
  "content.importConfirm": {
    de: "Neue Künstlertexte in allen Sprachen übernehmen? Nur unveränderte Standardtexte werden ersetzt.",
    en: "Import artist texts in all languages? Only unchanged defaults will be replaced.",
    ru: "Загрузить тексты артиста на всех языках? Будут заменены только неизменённые стандартные тексты.",
  },
  "action.cancel": {
    en: "Cancel",
    ru: "Отмена",
    de: "Abbrechen",
  },
  "action.delete": {
    en: "Delete",
    ru: "Удалить",
    de: "Löschen",
  },
  "action.edit": {
    en: "Edit",
    ru: "Редактировать",
    de: "Bearbeiten",
  },
  "action.add": {
    en: "Add",
    ru: "Добавить",
    de: "Hinzufügen",
  },
  "action.upload": {
    en: "Upload",
    ru: "Загрузить",
    de: "Hochladen",
  },
  "action.close": {
    en: "Close",
    ru: "Закрыть",
    de: "Schließen",
  },
  "action.back": {
    en: "Back",
    ru: "Назад",
    de: "Zurück",
  },
  "action.next": {
    en: "Next",
    ru: "Далее",
    de: "Weiter",
  },
  "action.confirm": {
    en: "Confirm",
    ru: "Подтвердить",
    de: "Bestätigen",
  },
  "action.refresh": {
    en: "Refresh",
    ru: "Обновить",
    de: "Aktualisieren",
  },
  "action.search": {
    en: "Search",
    ru: "Поиск",
    de: "Suchen",
  },
  "action.reset": {
    en: "Reset",
    ru: "Сбросить",
    de: "Zurücksetzen",
  },
  "status.saving": {
    en: "Saving…",
    ru: "Сохранение…",
    de: "Speichern…",
  },
  "status.saved": {
    en: "Saved",
    ru: "Сохранено",
    de: "Gespeichert",
  },
  "status.publishing": {
    en: "Publishing…",
    ru: "Публикация…",
    de: "Veröffentlichen…",
  },
  "status.empty": {
    en: "No entries",
    ru: "Нет записей",
    de: "Keine Einträge",
  },
  "login.error": {
    en: "Sign-in failed",
    ru: "Ошибка входа",
    de: "Anmeldung fehlgeschlagen",
  },
  partial: {
    en: "Partially sent",
    ru: "Частично отправлено",
    de: "Teilweise gesendet",
  },
  "section.brand": {
    de: "Brand & Navigation",
    en: "Brand & navigation",
    ru: "Бренд и навигация",
  },
  "section.hero": {
    de: "Hero",
    en: "Hero",
    ru: "Главный экран",
  },
  "section.services": {
    de: "Services",
    en: "Services",
    ru: "Услуги",
  },
  "section.about": {
    de: "About & Media",
    en: "About & media",
    ru: "Биография и медиа",
  },
  "section.repertoire": {
    de: "Repertoire & Reviews",
    en: "Repertoire & reviews",
    ru: "Репертуар и отзывы",
  },
  "section.faq": {
    de: "FAQ",
    en: "FAQ",
    ru: "Частые вопросы",
  },
  "section.booking": {
    de: "Booking",
    en: "Booking",
    ru: "Бронирование",
  },
  "section.footer": {
    de: "Footer & Legal",
    en: "Footer & legal",
    ru: "Подвал и правовые сведения",
  },
  "section.seo": {
    de: "SEO",
    en: "SEO",
    ru: "SEO",
  },
};
export type AdminTranslationKey = string;
export const ADMIN_TRANSLATIONS = Object.fromEntries(
  (["ru", "en", "de"] as const).map((language) => [
    language,
    Object.fromEntries(
      Object.entries(entries).map(([key, value]) => [key, value[language]]),
    ),
  ]),
) as Record<AdminLanguage, Record<string, string>>;
