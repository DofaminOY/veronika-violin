import type { CopyKey } from "../../../../../shared/contentModel";
import type { AdminLanguage } from "./types";
const labels: Record<CopyKey, Record<AdminLanguage, string>> = {
  "brand": {
    "en": "Brand name",
    "ru": "Название бренда",
    "de": "Markenname"
  },
  "navHome": {
    "en": "Home navigation",
    "ru": "Главная страница",
    "de": "Navigation Startseite"
  },
  "navAbout": {
    "en": "About navigation",
    "ru": "Об артистке",
    "de": "Navigation Über mich"
  },
  "navServices": {
    "en": "Services navigation",
    "ru": "Услуги",
    "de": "Navigation Leistungen"
  },
  "navPhotos": {
    "en": "Photos navigation",
    "ru": "Фото",
    "de": "Navigation Fotos"
  },
  "navVideos": {
    "en": "Videos navigation",
    "ru": "Видео",
    "de": "Navigation Videos"
  },
  "navGallery": {
    "en": "Gallery navigation",
    "ru": "Галерея",
    "de": "Navigation Galerie"
  },
  "navRepertoire": {
    "en": "Repertoire navigation",
    "ru": "Репертуар",
    "de": "Navigation Repertoire"
  },
  "navTestimonials": {
    "en": "Reviews navigation",
    "ru": "Отзывы",
    "de": "Navigation Kundenstimmen"
  },
  "navFAQ": {
    "en": "FAQ navigation",
    "ru": "Вопросы",
    "de": "Navigation FAQ"
  },
  "navContact": {
    "en": "Contact navigation",
    "ru": "Контакты",
    "de": "Navigation Kontakt"
  },
  "navLegal": {
    "en": "Legal notice navigation",
    "ru": "Правовые сведения",
    "de": "Navigation Impressum"
  },
  "navPrivacy": {
    "en": "Privacy navigation",
    "ru": "Конфиденциальность",
    "de": "Navigation Datenschutz"
  },
  "navAdmin": {
    "en": "Studio navigation",
    "ru": "Студия",
    "de": "Navigation Studio"
  },
  "bookingCTA": {
    "en": "Booking button",
    "ru": "Кнопка заказа",
    "de": "Buchungsschaltfläche"
  },
  "availabilityCTA": {
    "en": "Availability button",
    "ru": "Кнопка доступности",
    "de": "Verfügbarkeitsschaltfläche"
  },
  "showreelCTA": {
    "en": "Showreel button",
    "ru": "Кнопка шоу-рила",
    "de": "Showreel-Schaltfläche"
  },
  "speciality": {
    "en": "Specialities",
    "ru": "Специализация",
    "de": "Spezialisierung"
  },
  "serviceDetailFoot": {
    "en": "Service details footer",
    "ru": "Подвал описания услуги",
    "de": "Leistungsdetails Fußzeile"
  },
  "aboutBio": {
    "en": "Biography",
    "ru": "Биография",
    "de": "Biografie"
  },
  "photosEmpty": {
    "en": "Empty photos message",
    "ru": "Нет фотографий",
    "de": "Hinweis keine Fotos"
  },
  "videosEmpty": {
    "en": "Empty videos message",
    "ru": "Нет видео",
    "de": "Hinweis keine Videos"
  },
  "category_classical": {
    "en": "Classical category",
    "ru": "Категория классики",
    "de": "Kategorie Klassik"
  },
  "category_pop": {
    "en": "Pop category",
    "ru": "Категория поп",
    "de": "Kategorie Pop"
  },
  "category_cinematic": {
    "en": "Cinematic category",
    "ru": "Категория киномузыки",
    "de": "Kategorie Filmmusik"
  },
  "category_electric": {
    "en": "Electric category",
    "ru": "Категория электро",
    "de": "Kategorie Elektronik"
  },
  "faqIntro": {
    "en": "FAQ introduction",
    "ru": "Введение в вопросы",
    "de": "FAQ Einleitung"
  },
  "choose": {
    "en": "Selection prompt",
    "ru": "Подсказка выбора",
    "de": "Auswahlhinweis"
  },
  "consent": {
    "en": "Consent text",
    "ru": "Текст согласия",
    "de": "Einwilligungstext"
  },
  "send": {
    "en": "Send button",
    "ru": "Кнопка отправки",
    "de": "Senden-Schaltfläche"
  },
  "sending": {
    "en": "Sending status",
    "ru": "Статус отправки",
    "de": "Sendestatus"
  },
  "required": {
    "en": "Required fields note",
    "ru": "Обязательные поля",
    "de": "Pflichtfeldhinweis"
  },
  "errorGeneric": {
    "en": "General error",
    "ru": "Общая ошибка",
    "de": "Allgemeiner Fehler"
  },
  "dateUnavailable": {
    "en": "Unavailable date",
    "ru": "Недоступная дата",
    "de": "Datum nicht verfügbar"
  },
  "all": {
    "en": "All filter",
    "ru": "Фильтр Все",
    "de": "Filter Alle"
  },
  "viewAll": {
    "en": "View all button",
    "ru": "Кнопка Смотреть все",
    "de": "Alle ansehen"
  },
  "backHome": {
    "en": "Back home button",
    "ru": "Кнопка На главную",
    "de": "Zur Startseite"
  },
  "photoPlaceholder": {
    "en": "Photo placeholder",
    "ru": "Заглушка фото",
    "de": "Foto-Platzhalter"
  },
  "videoPlaceholder": {
    "en": "Video placeholder",
    "ru": "Заглушка видео",
    "de": "Video-Platzhalter"
  },
  "heroPlaceholder": {
    "en": "Hero placeholder",
    "ru": "Заглушка главного экрана",
    "de": "Hero-Platzhalter"
  },
  "coming": {
    "en": "Coming soon message",
    "ru": "Сообщение Скоро",
    "de": "Inhalt folgt"
  },
  "legalBody": {
    "en": "Legal notice text",
    "ru": "Текст правовых сведений",
    "de": "Impressumstext"
  },
  "privacyBody": {
    "en": "Privacy policy text",
    "ru": "Политика конфиденциальности",
    "de": "Datenschutztext"
  },
  "footerLocation": {
    "en": "Footer location",
    "ru": "Местоположение в подвале",
    "de": "Standort Fußzeile"
  },
  "footerTagline": {
    "en": "Footer tagline",
    "ru": "Слоган в подвале",
    "de": "Slogan Fußzeile"
  },
  "heroKicker": {
    "en": "Hero — Eyebrow",
    "ru": "Главный экран — Надзаголовок",
    "de": "Hero — Dachzeile"
  },
  "heroTitle": {
    "en": "Hero — Title",
    "ru": "Главный экран — Заголовок",
    "de": "Hero — Titel"
  },
  "heroSubtitle": {
    "en": "Hero — Subtitle",
    "ru": "Главный экран — Подзаголовок",
    "de": "Hero — Untertitel"
  },
  "servicesKicker": {
    "en": "Services — Eyebrow",
    "ru": "Услуги — Надзаголовок",
    "de": "Leistungen — Dachzeile"
  },
  "servicesTitle": {
    "en": "Services — Title",
    "ru": "Услуги — Заголовок",
    "de": "Leistungen — Titel"
  },
  "servicesSubtitle": {
    "en": "Services — Subtitle",
    "ru": "Услуги — Подзаголовок",
    "de": "Leistungen — Untertitel"
  },
  "weddingsTitle": {
    "en": "Weddings — Title",
    "ru": "Свадьбы — Заголовок",
    "de": "Hochzeiten — Titel"
  },
  "weddingsSub": {
    "en": "Weddings — Subtitle",
    "ru": "Свадьбы — Подзаголовок",
    "de": "Hochzeiten — Untertitel"
  },
  "weddingsDesc": {
    "en": "Weddings — Description",
    "ru": "Свадьбы — Описание",
    "de": "Hochzeiten — Beschreibung"
  },
  "corporateTitle": {
    "en": "Corporate events — Title",
    "ru": "Корпоративы — Заголовок",
    "de": "Firmenevents — Titel"
  },
  "corporateSub": {
    "en": "Corporate events — Subtitle",
    "ru": "Корпоративы — Подзаголовок",
    "de": "Firmenevents — Untertitel"
  },
  "corporateDesc": {
    "en": "Corporate events — Description",
    "ru": "Корпоративы — Описание",
    "de": "Firmenevents — Beschreibung"
  },
  "electricTitle": {
    "en": "Electric violin — Title",
    "ru": "Электроскрипка — Заголовок",
    "de": "Elektrische Violine — Titel"
  },
  "electricSub": {
    "en": "Electric violin — Subtitle",
    "ru": "Электроскрипка — Подзаголовок",
    "de": "Elektrische Violine — Untertitel"
  },
  "electricDesc": {
    "en": "Electric violin — Description",
    "ru": "Электроскрипка — Описание",
    "de": "Elektrische Violine — Beschreibung"
  },
  "privateTitle": {
    "en": "Private events — Title",
    "ru": "Частные события — Заголовок",
    "de": "Private Events — Titel"
  },
  "privateSub": {
    "en": "Private events — Subtitle",
    "ru": "Частные события — Подзаголовок",
    "de": "Private Events — Untertitel"
  },
  "privateDesc": {
    "en": "Private events — Description",
    "ru": "Частные события — Описание",
    "de": "Private Events — Beschreibung"
  },
  "violin-djTitle": {
    "en": "Violin + DJ — Title",
    "ru": "Скрипка + DJ — Заголовок",
    "de": "Violine + DJ — Titel"
  },
  "violin-djSub": {
    "en": "Violin + DJ — Subtitle",
    "ru": "Скрипка + DJ — Подзаголовок",
    "de": "Violine + DJ — Untertitel"
  },
  "violin-djDesc": {
    "en": "Violin + DJ — Description",
    "ru": "Скрипка + DJ — Описание",
    "de": "Violine + DJ — Beschreibung"
  },
  "churchTitle": {
    "en": "Church events — Title",
    "ru": "Церковные события — Заголовок",
    "de": "Kirchliche Veranstaltungen — Titel"
  },
  "churchSub": {
    "en": "Church events — Subtitle",
    "ru": "Церковные события — Подзаголовок",
    "de": "Kirchliche Veranstaltungen — Untertitel"
  },
  "churchDesc": {
    "en": "Church events — Description",
    "ru": "Церковные события — Описание",
    "de": "Kirchliche Veranstaltungen — Beschreibung"
  },
  "studioTitle": {
    "en": "Studio recordings — Title",
    "ru": "Студийные записи — Заголовок",
    "de": "Studioaufnahmen — Titel"
  },
  "studioSub": {
    "en": "Studio recordings — Subtitle",
    "ru": "Студийные записи — Подзаголовок",
    "de": "Studioaufnahmen — Untertitel"
  },
  "studioDesc": {
    "en": "Studio recordings — Description",
    "ru": "Студийные записи — Описание",
    "de": "Studioaufnahmen — Beschreibung"
  },
  "lessonsTitle": {
    "en": "Lessons — Title",
    "ru": "Уроки — Заголовок",
    "de": "Unterricht — Titel"
  },
  "lessonsSub": {
    "en": "Lessons — Subtitle",
    "ru": "Уроки — Подзаголовок",
    "de": "Unterricht — Untertitel"
  },
  "lessonsDesc": {
    "en": "Lessons — Description",
    "ru": "Уроки — Описание",
    "de": "Unterricht — Beschreibung"
  },
  "serviceDetailTitle": {
    "en": "Service details — Title",
    "ru": "Детали услуги — Заголовок",
    "de": "Leistungsdetails — Titel"
  },
  "aboutKicker": {
    "en": "About artist — Eyebrow",
    "ru": "Об артистке — Надзаголовок",
    "de": "Über die Künstlerin — Dachzeile"
  },
  "aboutTitle": {
    "en": "About artist — Title",
    "ru": "Об артистке — Заголовок",
    "de": "Über die Künstlerin — Titel"
  },
  "aboutBody": {
    "en": "About artist — Text",
    "ru": "Об артистке — Текст",
    "de": "Über die Künstlerin — Text"
  },
  "showreelKicker": {
    "en": "Showreel — Eyebrow",
    "ru": "Шоурил — Надзаголовок",
    "de": "Showreel — Dachzeile"
  },
  "showreelTitle": {
    "en": "Showreel — Title",
    "ru": "Шоурил — Заголовок",
    "de": "Showreel — Titel"
  },
  "showreelBody": {
    "en": "Showreel — Text",
    "ru": "Шоурил — Текст",
    "de": "Showreel — Text"
  },
  "galleryTitle": {
    "en": "Gallery — Title",
    "ru": "Галерея — Заголовок",
    "de": "Galerie — Titel"
  },
  "galleryBody": {
    "en": "Gallery — Text",
    "ru": "Галерея — Текст",
    "de": "Galerie — Text"
  },
  "repertoireKicker": {
    "en": "Repertoire — Eyebrow",
    "ru": "Репертуар — Надзаголовок",
    "de": "Repertoire — Dachzeile"
  },
  "repertoireTitle": {
    "en": "Repertoire — Title",
    "ru": "Репертуар — Заголовок",
    "de": "Repertoire — Titel"
  },
  "repertoireBody": {
    "en": "Repertoire — Text",
    "ru": "Репертуар — Текст",
    "de": "Repertoire — Text"
  },
  "repertoireEmpty": {
    "en": "Repertoire — Empty message",
    "ru": "Репертуар — Сообщение при отсутствии",
    "de": "Repertoire — Leerhinweis"
  },
  "testimonialsTitle": {
    "en": "Reviews — Title",
    "ru": "Отзывы — Заголовок",
    "de": "Kundenstimmen — Titel"
  },
  "testimonialsEmpty": {
    "en": "Reviews — Empty message",
    "ru": "Отзывы — Сообщение при отсутствии",
    "de": "Kundenstimmen — Leerhinweis"
  },
  "faqTitle": {
    "en": "FAQ — Title",
    "ru": "Вопросы — Заголовок",
    "de": "FAQ — Titel"
  },
  "faq1Q": {
    "en": "FAQ 1 question",
    "ru": "Вопросы 1: вопрос",
    "de": "FAQ 1: Frage"
  },
  "faq1A": {
    "en": "FAQ 1 answer",
    "ru": "Вопросы 1: ответ",
    "de": "FAQ 1: Antwort"
  },
  "faq2Q": {
    "en": "FAQ 2 question",
    "ru": "Вопросы 2: вопрос",
    "de": "FAQ 2: Frage"
  },
  "faq2A": {
    "en": "FAQ 2 answer",
    "ru": "Вопросы 2: ответ",
    "de": "FAQ 2: Antwort"
  },
  "faq3Q": {
    "en": "FAQ 3 question",
    "ru": "Вопросы 3: вопрос",
    "de": "FAQ 3: Frage"
  },
  "faq3A": {
    "en": "FAQ 3 answer",
    "ru": "Вопросы 3: ответ",
    "de": "FAQ 3: Antwort"
  },
  "contactKicker": {
    "en": "Contact — Eyebrow",
    "ru": "Контакты — Надзаголовок",
    "de": "Kontakt — Dachzeile"
  },
  "contactTitle": {
    "en": "Contact — Title",
    "ru": "Контакты — Заголовок",
    "de": "Kontakt — Titel"
  },
  "contactBody": {
    "en": "Contact — Text",
    "ru": "Контакты — Текст",
    "de": "Kontakt — Text"
  },
  "nameLabel": {
    "en": "Name — Field label",
    "ru": "Имя — Название поля",
    "de": "Name — Feldbezeichnung"
  },
  "emailLabel": {
    "en": "Email — Field label",
    "ru": "Почта — Название поля",
    "de": "E-Mail — Feldbezeichnung"
  },
  "phoneLabel": {
    "en": "Phone — Field label",
    "ru": "Телефон — Название поля",
    "de": "Telefon — Feldbezeichnung"
  },
  "typeLabel": {
    "en": "Event type — Field label",
    "ru": "Тип события — Название поля",
    "de": "Veranstaltungsart — Feldbezeichnung"
  },
  "dateLabel": {
    "en": "Date — Field label",
    "ru": "Дата — Название поля",
    "de": "Datum — Feldbezeichnung"
  },
  "locationLabel": {
    "en": "Venue — Field label",
    "ru": "Место — Название поля",
    "de": "Veranstaltungsort — Feldbezeichnung"
  },
  "messageLabel": {
    "en": "Message — Field label",
    "ru": "Сообщение — Название поля",
    "de": "Nachricht — Feldbezeichnung"
  },
  "successTitle": {
    "en": "Success message — Title",
    "ru": "Сообщение об успехе — Заголовок",
    "de": "Erfolgsmeldung — Titel"
  },
  "successBody": {
    "en": "Success message — Text",
    "ru": "Сообщение об успехе — Текст",
    "de": "Erfolgsmeldung — Text"
  },
  "seoTitle": {
    "en": "SEO — Title",
    "ru": "SEO — Заголовок",
    "de": "SEO — Titel"
  },
  "seoDescription": {
    "en": "SEO — Description",
    "ru": "SEO — Описание",
    "de": "SEO — Beschreibung"
  }
};
export const fieldLabel = (key: CopyKey, language: AdminLanguage) => labels[key][language];
