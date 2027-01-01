import { z } from "zod";

export const languages = ["de", "en", "ru"] as const;
export type Language = (typeof languages)[number];
export const languageNames: Record<Language, string> = { de:"Deutsch", en:"English", ru:"Русский" };
export type Localized = Record<Language, string>;
export const loc = (de:string,en:string,ru:string):Localized => ({de,en,ru});
export const services = ["weddings","corporate","electric","private","violin-dj","church","studio","lessons"] as const;
export type Service = (typeof services)[number];
export const categories = ["classical","pop","cinematic","electric"] as const;
export const slotNames = ["hero","about","showreel",...services] as const;
export type Slot = typeof slotNames[number];

const dictionary = {
 brand:loc("VERONIKA VIOLIN","VERONIKA VIOLIN","VERONIKA VIOLIN"),
 navHome:loc("Startseite","Home","Главная"),
 navAbout:loc("Über mich","About","Обо мне"),
 navServices:loc("Leistungen","Services","Услуги"),
 navPhotos:loc("Fotos","Photos","Фото"),
 navVideos:loc("Videos","Videos","Видео"),
 navGallery:loc("Galerie","Gallery","Галерея"),
 navRepertoire:loc("Repertoire","Repertoire","Репертуар"),
 navTestimonials:loc("Kundenstimmen","Testimonials","Отзывы"),
 navFAQ:loc("FAQ","FAQ","Вопросы"),
 navContact:loc("Kontakt","Contact","Контакты"),
 navLegal:loc("Impressum","Legal notice","Выходные данные"),
 navPrivacy:loc("Datenschutz","Privacy","Конфиденциальность"),
 navAdmin:loc("Studio","Studio","Студия"),
 bookingCTA:loc("Auftritt anfragen","Book a performance","Заказать выступление"),
 availabilityCTA:loc("Verfügbarkeit anfragen","Check availability","Узнать доступность"),
 showreelCTA:loc("Showreel ansehen","Watch showreel","Смотреть шоу-рил"),
 heroKicker:loc("LIVE VIOLIN · BREMEN","LIVE VIOLIN · BREMEN","LIVE VIOLIN · БРЕМЕН"),
 heroTitle:loc("Musik, die\nMomente\nverwandelt.","Music that\ntransforms\nmoments.","Музыка,\nкоторая создаёт\nмоменты."),
 heroSubtitle:loc("Klassische Eleganz. Elektrische Energie. Live-Violine für Hochzeiten und besondere Events.","Classical elegance. Electric energy. Live violin for weddings and special events.","Классическая элегантность. Электрическая энергия. Живая скрипка для свадеб и особых событий."),
 speciality:loc("AKUSTISCHE VIOLINE / ELEKTRISCHE VIOLINE / IMPROVISATION","ACOUSTIC VIOLIN / ELECTRIC VIOLIN / IMPROVISATION","АКУСТИЧЕСКАЯ СКРИПКА / ЭЛЕКТРОСКРИПКА / ИМПРОВИЗАЦИЯ"),
 servicesKicker:loc("LEISTUNGEN","SERVICES","УСЛУГИ"),
 servicesTitle:loc("Der Klang Ihres Moments.","The sound of your moment.","Звучание вашего события."),
 servicesSubtitle:loc("Von intimen Zeremonien bis zur energiegeladenen Bühne.","From intimate ceremonies to an energetic stage.","От камерных церемоний до яркой сцены."),
 weddingsTitle:loc("Hochzeiten","Weddings","Свадьбы"),
 weddingsSub:loc("Trauung · Empfang · Abend","Ceremony · Reception · Evening","Церемония · Приём · Вечер"),
 weddingsDesc:loc("Trauung, Sektempfang, Hochzeitstanz, Dinner und Abendprogramm. Repertoire und Dauer nach Absprache.","Ceremony, reception, first dance, dinner and evening entertainment. Repertoire and duration by arrangement.","Церемония, встреча гостей, первый танец, ужин и вечерняя программа. Репертуар и длительность по договорённости."),
 corporateTitle:loc("Firmenevents","Corporate events","Корпоративы"),
 corporateSub:loc("Empfang · Gala · Bühne","Reception · Gala · Stage","Приём · Гала · Сцена"),
 corporateDesc:loc("Live-Musik für Firmenfeiern, Präsentationen, Galas und Eröffnungen.","Live music for corporate celebrations, presentations, galas and openings.","Живая музыка для корпоративов, презентаций, гала-вечеров и открытий."),
 electricTitle:loc("Electric Violin Show","Electric violin show","Электроскрипка"),
 electricSub:loc("Yamaha Silent · Live-Improvisation","Yamaha Silent · Live improvisation","Yamaha Silent · Живая импровизация"),
 electricDesc:loc("Elektrische Violine, moderne Arrangements und spontane Improvisation.","Electric violin, contemporary arrangements and spontaneous improvisation.","Электроскрипка, современные аранжировки и импровизация."),
 privateTitle:loc("Private Events","Private events","Частные события"),
 privateSub:loc("Geburtstage · Feiern","Birthdays · Celebrations","Дни рождения · Праздники"),
 privateDesc:loc("Live-Musik für Geburtstage, Jubiläen, romantische Dinner und Heiratsanträge.","Live music for birthdays, anniversaries, romantic dinners and proposals.","Живая музыка для дней рождения, юбилеев, романтических ужинов и предложений руки и сердца."),
 "violin-djTitle":loc("Violin + DJ","Violin + DJ","Скрипка + DJ"),
 "violin-djSub":loc("Live-Set · Dancefloor","Live set · Dance floor","Live-сет · Танцпол"),
 "violin-djDesc":loc("Live-Improvisation mit DJs. Offen für neue Kooperationen; Besetzung und Technik nach Absprache.","Live improvisation with DJs. Open to new collaborations; lineup and technical details by arrangement.","Живая импровизация с DJ. Открыта к сотрудничеству; состав и техника по договорённости."),
 churchTitle:loc("Kirchliche Veranstaltungen","Church & sacred events","Церковные мероприятия"),
 churchSub:loc("Trauung · Taufe · Weihnachten","Weddings · Baptisms · Christmas","Венчание · Крещение · Рождество"),
 churchDesc:loc("Einfühlsame Violinmusik für kirchliche Trauungen, Taufen und geistliche Konzerte.","Expressive violin music for church weddings, baptisms and sacred concerts.","Музыка для венчаний, крещений и духовных концертов."),
 studioTitle:loc("Studioaufnahmen","Studio recordings","Студийные записи"),
 studioSub:loc("Violine · Remote","Violin · Remote","Скрипка · Дистанционно"),
 studioDesc:loc("Violinaufnahmen für Musikprojekte, auch aus der Ferne.","Violin recordings for music projects, including remote collaboration.","Запись скрипковых партий, в том числе дистанционно."),
 lessonsTitle:loc("Privater Geigenunterricht","Private violin lessons","Частные уроки скрипки"),
 lessonsSub:loc("Individuell · Online","Individual · Online","Индивидуально · Онлайн"),
 lessonsDesc:loc("Individueller Geigenunterricht in Deutschland und online.","Individual violin lessons in Germany and online.","Индивидуальные уроки скрипки в Германии и онлайн."),
 serviceDetailTitle:loc("Ihr Anlass. Ihr Sound.","Your occasion. Your sound.","Ваше событие. Ваше звучание."),
 serviceDetailFoot:loc("Individuelle Abstimmung · Ort und Datum auf Anfrage","Tailored performance · Location and date on request","Индивидуальный формат · Место и дата по запросу"),
 aboutKicker:loc("ÜBER VERONIKA","ABOUT VERONIKA","О ВЕРОНИКЕ"),
 aboutTitle:loc("Eine Geige.\nViele Emotionen.","One violin.\nMany emotions.","Одна скрипка.\nМного эмоций."),
 aboutBody:loc("Professionelle Violinistin mit Masterabschluss, 15 Jahren Bühnenerfahrung und internationaler Konzerterfahrung.","Professional violinist with a master’s degree, 15 years of stage experience and international concert experience.","Профессиональная скрипачка с дипломом магистра, 15-летним сценическим опытом и международной концертной практикой."),
 aboutBio:loc("Seit meinem sechsten Lebensjahr begleitet mich die Violine. Mein Studium an der Musikakademie Donezk „Sergej Prokofjew“ am Standort Uschhorod schloss ich mit einem Masterabschluss ab.\n\nZehn Jahre spielte ich an der Philharmonie der Region Transkarpatien im Sinfonieorchester, Kammerorchester und Ensemble „Ungarische Melodien“. Konzertreisen führten mich in die Slowakei, nach Ungarn und Polen. Zu meiner Erfahrung gehören auch solistische Auftritte mit Sinfonieorchester und zehn Jahre privater Geigenunterricht.\n\nHeute lebe ich in Bremen. Mit meiner akustischen Meistervioline und elektrischen Yamaha-Violine verbinde ich Klassik, Pop, Jazz, Rock, Filmmusik und elektronische Musik. Meine besondere Leidenschaft ist die Improvisation.","The violin has been part of my life since I was six. I earned a master’s degree at the S. S. Prokofiev Donetsk State Music Academy, studying in Uzhhorod.\n\nFor ten years I performed with the Transcarpathian Regional Philharmonic in its symphony orchestra, chamber orchestra and Hungarian Melodies ensemble. Concert tours took me to Slovakia, Hungary and Poland. My experience also includes solo performances with a symphony orchestra and ten years of private violin teaching.\n\nNow based in Bremen, I combine classical, pop, jazz, rock, cinematic and electronic music on my handcrafted acoustic violin and electric Yamaha violin. Improvisation is my particular passion.","Скрипка стала частью моей жизни в шесть лет. Я получила диплом магистра Донецкой государственной музыкальной академии имени С. С. Прокофьева, обучаясь в Ужгороде.\n\nДесять лет я выступала в симфоническом и камерном оркестрах Закарпатской областной филармонии и ансамбле «Венгерские мелодии». Гастролировала в Словакии, Венгрии и Польше. Мой опыт включает сольные выступления с симфоническим оркестром и десять лет частного преподавания.\n\nСегодня я живу в Бремене, соединяю классику, поп, джаз, рок, киномузыку и электронику на мастеровой акустической и электрической скрипке Yamaha. Моя особая страсть — импровизация."),
 showreelKicker:loc("SHOWREEL","SHOWREEL","ШОУ-РИЛ"),
 showreelTitle:loc("Erleben Sie die Musik.","Experience the music.","Почувствуйте музыку."),
 showreelBody:loc("Entdecken Sie zukünftig Videoaufnahmen von Live-Auftritten.","Discover recordings of live performances as they become available.","Здесь появятся видеозаписи живых выступлений."),
 galleryTitle:loc("Momente in Bildern.","Moments in images.","Моменты в кадре."),
 galleryBody:loc("Fotos und Videos von Auftritten werden hier veröffentlicht.","Photos and videos of performances will be shared here.","Здесь будут опубликованы фото и видео выступлений."),
 photosEmpty:loc("Noch keine Fotos veröffentlicht.","No photos published yet.","Фотографии ещё не опубликованы."),
 videosEmpty:loc("Noch keine Videos veröffentlicht.","No videos published yet.","Видео ещё не опубликованы."),
 repertoireKicker:loc("REPERTOIRE","REPERTOIRE","РЕПЕРТУАР"),
 repertoireTitle:loc("Klassik trifft Moderne.","Classical meets modern.","Классика встречает современность."),
 repertoireBody:loc("Klassik, Pop, Jazz, Rock, Filmmusik und elektronische Musik. Musikwünsche und Auftrittsdauer nach Absprache.","Classical, pop, jazz, rock, film and electronic music. Song requests and duration by arrangement.","Классика, поп, джаз, рок, киномузыка и электроника. Пожелания и длительность по договорённости."),
 repertoireEmpty:loc("Die Titelliste folgt.","The track list is coming soon.","Список композиций появится позже."),
 category_classical:loc("Klassik","Classical","Классика"),
 category_pop:loc("Pop & Balladen","Pop & ballads","Поп и баллады"),
 category_cinematic:loc("Cinematic","Cinematic","Кинематографическая"),
 category_electric:loc("Electric / DJ","Electric / DJ","Электронная / DJ"),
 testimonialsTitle:loc("Stimmen zu besonderen Momenten.","Words about special moments.","Отзывы об особых моментах."),
 testimonialsEmpty:loc("Noch keine veröffentlichten Kundenstimmen.","No testimonials published yet.","Отзывы ещё не опубликованы."),
 faqTitle:loc("Gut zu wissen.","Good to know.","Полезно знать."),
 faqIntro:loc("Antworten auf häufige Fragen zur Buchungsanfrage.","Answers to common booking questions.","Ответы на частые вопросы о бронировании."),
 faq1Q:loc("Welche Musik passt zu meinem Event?","What music fits my event?","Какая музыка подойдёт для моего события?"),
 faq1A:loc("Teilen Sie Ihren Anlass und Ihre Wünsche in der Anfrage mit. Wir stimmen das musikalische Konzept gemeinsam ab.","Tell us about your occasion and preferences in your enquiry. We will agree on the musical concept together.","Укажите повод и пожелания в заявке. Музыкальную концепцию согласуем вместе."),
 faq2Q:loc("Wie läuft eine Buchungsanfrage ab?","How does a booking enquiry work?","Как проходит бронирование?"),
 faq2A:loc("Senden Sie Datum, Ort und Veranstaltungsart. Eine Anfrage ist noch keine verbindliche Buchung.","Send your date, venue and event type. An enquiry is not a confirmed booking.","Укажите дату, место и тип мероприятия. Заявка ещё не является подтверждённым бронированием."),
 faq3Q:loc("Kann ich Musikwünsche angeben?","Can I request specific music?","Можно ли заказать определённую музыку?"),
 faq3A:loc("Ja, nennen Sie Ihre Wünsche. Welche Titel im gewünschten Format möglich sind, wird individuell besprochen.","Yes, share your requests. We will discuss which tracks are possible in the chosen format.","Да, укажите пожелания. Возможность исполнения конкретных композиций обсудим индивидуально."),
 contactKicker:loc("IHR EVENT","YOUR EVENT","ВАШЕ СОБЫТИЕ"),
 contactTitle:loc("Lassen Sie uns\nIhren Moment planen.","Let's plan\nyour moment.","Давайте спланируем\nваш особенный момент."),
 contactBody:loc("Senden Sie eine unverbindliche Anfrage. Wir stimmen die Details persönlich ab.","Send a no-obligation enquiry. We'll agree the details personally.","Отправьте запрос без обязательств. Детали согласуем лично."),
 nameLabel:loc("Name","Name","Имя"),
 emailLabel:loc("E-Mail","Email","Электронная почта"),
 phoneLabel:loc("Telefon (optional)","Phone (optional)","Телефон (необязательно)"),
 typeLabel:loc("Art der Veranstaltung","Event type","Тип мероприятия"),
 dateLabel:loc("Datum","Date","Дата"),
 locationLabel:loc("Veranstaltungsort","Venue","Место проведения"),
 messageLabel:loc("Ihre Wünsche","Your wishes","Ваши пожелания"),
 choose:loc("Bitte auswählen","Please select","Выберите вариант"),
 consent:loc("Ich habe die Datenschutzerklärung gelesen und stimme der Verarbeitung meiner Anfrage zu.","I have read the privacy policy and agree to the processing of my enquiry.","Я ознакомился(-ась) с политикой конфиденциальности и согласен(-на) на обработку заявки."),
 send:loc("Anfrage senden","Send enquiry","Отправить заявку"),
 sending:loc("Wird gesendet…","Sending…","Отправляется…"),
 required:loc("Pflichtfelder * · Keine verbindliche Buchung.","Required fields * · No confirmed booking.","Обязательные поля * · Не подтверждённое бронирование."),
 successTitle:loc("Vielen Dank für Ihre Anfrage.","Thank you for your enquiry.","Спасибо за вашу заявку."),
 successBody:loc("Ihre Anfrage wurde gespeichert. Eine Buchung kommt erst nach persönlicher Bestätigung zustande.","Your enquiry has been saved. A booking is only confirmed after personal agreement.","Ваша заявка сохранена. Бронирование подтверждается только после личного согласования."),
 errorGeneric:loc("Das hat nicht geklappt. Bitte prüfen Sie Ihre Angaben und versuchen Sie es erneut.","Something went wrong. Check your details and try again.","Что-то пошло не так. Проверьте данные и повторите попытку."),
 dateUnavailable:loc("Dieses Datum ist derzeit nicht verfügbar.","This date is currently unavailable.","Эта дата сейчас недоступна."),
 all:loc("Alle","All","Все"),
 viewAll:loc("Alle ansehen","View all","Смотреть все"),
 backHome:loc("Zur Startseite","Back to home","На главную"),
 photoPlaceholder:loc("FOTO · PLATZHALTER","PHOTO · PLACEHOLDER","ФОТО · ЗАГЛУШКА"),
 videoPlaceholder:loc("VIDEO · PLATZHALTER","VIDEO · PLACEHOLDER","ВИДЕО · ЗАГЛУШКА"),
 heroPlaceholder:loc("HERO MEDIUM · PLATZHALTER","HERO MEDIA · PLACEHOLDER","ГЛАВНОЕ МЕДИА · ЗАГЛУШКА"),
 coming:loc("Inhalt folgt","Content coming soon","Контент появится позже"),
 legalBody:loc("Die rechtlichen Angaben werden vor Veröffentlichung ergänzt und geprüft.","Legal details will be added and reviewed before publication.","Юридические сведения будут добавлены и проверены до публикации."),
 privacyBody:loc("Die Datenschutzerklärung wird vor Veröffentlichung ergänzt und geprüft.","The privacy policy will be added and reviewed before publication.","Политика конфиденциальности будет дополнена и проверена до публикации."),
 footerLocation:loc("Bremen · Deutschland","Bremen · Germany","Бремен · Германия"),
 footerTagline:loc("Live-Violine für unvergessliche Momente.","Live violin for unforgettable moments.","Живая скрипка для незабываемых моментов."),
 seoTitle:loc("Veronika Violin | Live-Violinistin in Bremen","Veronika Violin | Live violinist in Bremen","Veronika Violin | Скрипачка в Бремене"),
 seoDescription:loc("Live-Violine für Hochzeiten, Firmenevents und private Feiern in Bremen. Klassisch, elektrisch und Violin + DJ. Unverbindlich anfragen.","Live violin for weddings, corporate events and private celebrations in Bremen. Classical, electric and violin + DJ. Enquire now.","Живая скрипка для свадеб, корпоративов и частных событий в Бремене. Классика, электроскрипка и скрипка + DJ."),
} as const;
export type CopyKey = keyof typeof dictionary;
export const copyKeys = Object.keys(dictionary) as CopyKey[];
export type Copy = Record<Language, Record<CopyKey,string>>;
export const defaultCopy = Object.fromEntries(languages.map(l=>[l,Object.fromEntries(copyKeys.map(k=>[k,dictionary[k][l]]))])) as Copy;
export const copyGroups: Record<string, CopyKey[]> = {
  "Brand & Navigation":copyKeys.filter(k=>/^(brand|nav|bookingCTA|availabilityCTA|showreelCTA|backHome)/.test(k)),
  "Hero":copyKeys.filter(k=>/^(hero|speciality)/.test(k)),
  "Services":copyKeys.filter(k=>/^(services|weddings|corporate|electric|private|violin-dj|church|studio|lessons|serviceDetail)/.test(k)),
  "About & Media":copyKeys.filter(k=>/^(about|showreel|gallery|photos|videos|photoPlaceholder|videoPlaceholder|coming|all$|viewAll)/.test(k)),
  "Repertoire & Reviews":copyKeys.filter(k=>/^(repertoire|category_|testimonials)/.test(k)),
  "FAQ":copyKeys.filter(k=>/^faq/.test(k)),
  "Booking":copyKeys.filter(k=>/^(contact|nameLabel|emailLabel|phoneLabel|typeLabel|dateLabel|locationLabel|messageLabel|choose|consent|send|required|success|errorGeneric|dateUnavailable)/.test(k)),
  "Footer & Legal":copyKeys.filter(k=>/^(footer|legalBody|privacyBody)/.test(k)),
  "SEO":copyKeys.filter(k=>/^seo/.test(k)),
};

export const localizedSchema = z.object({de:z.string().max(600),en:z.string().max(600),ru:z.string().max(600)});
export const mediaDevices = ["desktop","tablet","mobile"] as const;
export type MediaDevice = typeof mediaDevices[number];
export const framingSchema = z.object({fit:z.enum(["cover","contain"]),x:z.number().min(0).max(100),y:z.number().min(0).max(100)});
export type MediaFraming = z.infer<typeof framingSchema>;
export const defaultFraming:MediaFraming={fit:"cover",x:50,y:50};
export const mediaSchema = z.object({id:z.string().uuid(),kind:z.enum(["image","video","audio"]),title:localizedSchema,alt:localizedSchema,category:z.enum(["all",...services,...categories]),album:z.string().trim().max(80).optional(),galleryHidden:z.boolean().optional(),posterId:z.string().uuid().optional(),framing:z.object({desktop:framingSchema.optional(),tablet:framingSchema.optional(),mobile:framingSchema.optional()}).optional()});
export const trackSchema = z.object({id:z.string().uuid(),title:localizedSchema,category:z.enum(categories),mediaId:z.string().uuid().optional()});
export const reviewSchema = z.object({id:z.string().uuid(),author:z.string().max(100),quote:z.object({de:z.string().max(2000),en:z.string().max(2000),ru:z.string().max(2000)}),approved:z.boolean()});
export const dateSchema=z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(v=>{const d=new Date(v+"T00:00:00.000Z");return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===v;}, "invalid date");
const copySchema=z.object(Object.fromEntries(languages.map(l=>[l,z.object(Object.fromEntries(copyKeys.map(k=>[k,z.string().max(k==="legalBody"||k==="privacyBody"?30000:5000).default(defaultCopy[l][k])])))]))) as unknown as z.ZodType<Copy>;
const mediaSlotSchema = z.string().uuid().nullable().default(null);
const slotsSchema = z.object({
  hero: mediaSlotSchema,
  about: mediaSlotSchema,
  showreel: mediaSlotSchema,
  weddings: mediaSlotSchema,
  corporate: mediaSlotSchema,
  electric: mediaSlotSchema,
  private: mediaSlotSchema,
  "violin-dj": mediaSlotSchema,
  church: mediaSlotSchema,
  studio: mediaSlotSchema,
  lessons: mediaSlotSchema,
} satisfies Record<Slot, typeof mediaSlotSchema>);
export const documentSchema=z.object({copy:copySchema,media:z.array(mediaSchema).max(400),slots:slotsSchema,repertoire:z.array(trackSchema).max(500),reviews:z.array(reviewSchema).max(200),blockedDates:z.array(dateSchema).max(1500),ogImage:z.string().uuid().nullable(),legalReviewed:z.boolean()}).superRefine((d,ctx)=>{
  const ids=new Set(d.media.map(m=>m.id));
  if(ids.size!==d.media.length)ctx.addIssue({code:"custom",message:"Duplicate media IDs"});
  for(const [name,id] of Object.entries(d.slots)){const media=d.media.find(m=>m.id===id);if(id&&(!media||media.kind==="audio"||(name!=="hero"&&name!=="showreel"&&media.kind!=="image")))ctx.addIssue({code:"custom",message:"Invalid media slot "+name});}
  for(const item of d.media)if(item.posterId&&!d.media.some(m=>m.id===item.posterId&&m.kind==="image"))ctx.addIssue({code:"custom",message:"Invalid poster"});
  for(const item of d.repertoire)if(item.mediaId&&!d.media.some(m=>m.id===item.mediaId&&m.kind==="audio"))ctx.addIssue({code:"custom",message:"Invalid track"});
  if(d.ogImage&&!d.media.some(m=>m.id===d.ogImage&&m.kind==="image"))ctx.addIssue({code:"custom",message:"Invalid social image"});
});
export type MediaItem=z.infer<typeof mediaSchema>;
export const framingFor=(item:MediaItem,device:MediaDevice):MediaFraming=>item.framing?.[device]||defaultFraming;
export type Track=z.infer<typeof trackSchema>;
export type Review=z.infer<typeof reviewSchema>;
export type SiteDocument=z.infer<typeof documentSchema>;
export const defaultDocument:SiteDocument={copy:defaultCopy,media:[],slots:Object.fromEntries(slotNames.map(k=>[k,null])) as Record<Slot,null>,repertoire:[],reviews:[],blockedDates:[],ogImage:null,legalReviewed:false};
export const initialDocument=()=>structuredClone(defaultDocument);
export const bookingSchema=z.object({
 name:z.string().trim().min(2).max(100),email:z.email().max(200),phone:z.string().max(60),type:z.enum(services),date:dateSchema,location:z.string().trim().min(2).max(200),message:z.string().max(3000),language:z.enum(languages),consent:z.literal(true),website:z.string().max(0).optional()
});
export type BookingInput=z.infer<typeof bookingSchema>;
export interface BookingRecord extends Omit<BookingInput,"consent"|"website"> { id:string;status:"new"|"in_progress"|"confirmed"|"archived";emailState:string;createdAt:string}
export const bookingStatuses=["new","in_progress","confirmed","archived"] as const;
export const validLanguage=(l:string):l is Language=>languages.includes(l as Language);
export const text=(doc:SiteDocument,l:Language,key:CopyKey)=>doc.copy[l]?.[key]??defaultCopy[l][key];
export const mediaUrl=(id:string)=>"/media/"+id;
export const findMedia=(doc:SiteDocument,id:string|null|undefined)=>doc.media.find(m=>m.id===id);
export const local=(value:Localized,l:Language)=>value[l]||value.de||value.en||value.ru;
export const serviceKey=(s:Service,kind:"Title"|"Sub"|"Desc")=>(s+kind) as CopyKey;
export const today=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Berlin",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
