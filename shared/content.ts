import { z } from "zod";

export const languages = ["de", "en", "ru"] as const;
export type Language = (typeof languages)[number];
export const languageNames: Record<Language, string> = { de:"Deutsch", en:"English", ru:"Русский" };
export type Localized = Record<Language, string>;
export const loc = (de:string,en:string,ru:string):Localized => ({de,en,ru});
export const services = ["weddings","corporate","electric","private","violin-dj"] as const;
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
 speciality:loc("KLASSISCHE VIOLINE  /  YAMAHA SILENT  /  LED-SHOW  /  VIOLIN + DJ","CLASSICAL VIOLIN  /  YAMAHA SILENT  /  LED SHOW  /  VIOLIN + DJ","КЛАССИЧЕСКАЯ СКРИПКА  /  YAMAHA SILENT  /  LED-ШОУ  /  VIOLIN + DJ"),
 servicesKicker:loc("LEISTUNGEN","SERVICES","УСЛУГИ"),
 servicesTitle:loc("Der Klang Ihres Moments.","The sound of your moment.","Звучание вашего события."),
 servicesSubtitle:loc("Von intimen Zeremonien bis zur energiegeladenen Bühne.","From intimate ceremonies to an energetic stage.","От камерных церемоний до яркой сцены."),
 weddingsTitle:loc("Hochzeiten","Weddings","Свадьбы"),
 weddingsSub:loc("Trauung · Empfang · Abend","Ceremony · Reception · Evening","Церемония · Приём · Вечер"),
 weddingsDesc:loc("Musik für den besonderen Moment: vom Einzug bis zum Abendempfang. Das Repertoire wird gemeinsam abgestimmt.","Music for your special moment, from the entrance to the evening reception. Let's agree on the repertoire together.","Музыка для особого момента: от выхода до вечернего приёма. Репертуар согласуем вместе."),
 corporateTitle:loc("Firmenevents","Corporate events","Корпоративы"),
 corporateSub:loc("Empfang · Gala · Bühne","Reception · Gala · Stage","Приём · Гала · Сцена"),
 corporateDesc:loc("Stilvolle musikalische Begleitung für Empfang oder Bühnenprogramm. Der Ablauf wird passend zur Veranstaltung geplant.","Sophisticated music for receptions or stage programmes, planned around your event.","Стильное музыкальное сопровождение приёмов и сценических программ, подобранное под ваше мероприятие."),
 electricTitle:loc("Electric Violin Show","Electric violin show","Электроскрипка"),
 electricSub:loc("Yamaha Silent · LED-Show","Yamaha Silent · LED show","Yamaha Silent · LED-шоу"),
 electricDesc:loc("Elektrische Violine, moderne Arrangements und Lichtakzente. Technik und musikalischer Rahmen werden vorab abgestimmt.","Electric violin, modern arrangements and light accents. Technical and musical requirements are agreed in advance.","Электроскрипка, современные аранжировки и световые акценты. Технические и музыкальные детали согласуются заранее."),
 privateTitle:loc("Private Events","Private events","Частные события"),
 privateSub:loc("Geburtstage · Feiern","Birthdays · Celebrations","Дни рождения · Праздники"),
 privateDesc:loc("Live-Musik für persönliche Feiern und besondere Begegnungen. Wir besprechen Ihre Wünsche und den passenden Rahmen.","Live music for intimate celebrations and special gatherings. Let's discuss your wishes and the right atmosphere.","Живая музыка для личных торжеств и особых встреч. Обсудим ваши пожелания и подходящий формат."),
 "violin-djTitle":loc("Violin + DJ","Violin + DJ","Скрипка + DJ"),
 "violin-djSub":loc("Live-Set · Dancefloor","Live set · Dance floor","Live-сет · Танцпол"),
 "violin-djDesc":loc("Live-Violine im Zusammenspiel mit einem DJ. Das Format und die technischen Voraussetzungen werden gemeinsam vereinbart.","Live violin alongside a DJ. The format and technical requirements are agreed together.","Живая скрипка вместе с DJ. Формат и технические условия согласуются совместно."),
 serviceDetailTitle:loc("Ihr Anlass. Ihr Sound.","Your occasion. Your sound.","Ваше событие. Ваше звучание."),
 serviceDetailFoot:loc("Individuelle Abstimmung · Ort und Datum auf Anfrage","Tailored performance · Location and date on request","Индивидуальный формат · Место и дата по запросу"),
 aboutKicker:loc("ÜBER VERONIKA","ABOUT VERONIKA","О ВЕРОНИКЕ"),
 aboutTitle:loc("Eine Geige.\nViele Emotionen.","One violin.\nMany emotions.","Одна скрипка.\nМного эмоций."),
 aboutBody:loc("Veronika ist Violinistin aus Bremen. Klassische Violine und elektrische Klänge begleiten besondere Momente.","Veronika is a violinist based in Bremen. Classical violin and electric sounds accompany special moments.","Вероника — скрипачка из Бремена. Классическая скрипка и электрическое звучание сопровождают особые моменты."),
 aboutBio:loc("","", ""),
 showreelKicker:loc("SHOWREEL","SHOWREEL","ШОУ-РИЛ"),
 showreelTitle:loc("Erleben Sie die Musik.","Experience the music.","Почувствуйте музыку."),
 showreelBody:loc("Entdecken Sie zukünftig Videoaufnahmen von Live-Auftritten.","Discover recordings of live performances as they become available.","Здесь появятся видеозаписи живых выступлений."),
 galleryTitle:loc("Momente in Bildern.","Moments in images.","Моменты в кадре."),
 galleryBody:loc("Fotos und Videos von Auftritten werden hier veröffentlicht.","Photos and videos of performances will be shared here.","Здесь будут опубликованы фото и видео выступлений."),
 photosEmpty:loc("Noch keine Fotos veröffentlicht.","No photos published yet.","Фотографии ещё не опубликованы."),
 videosEmpty:loc("Noch keine Videos veröffentlicht.","No videos published yet.","Видео ещё не опубликованы."),
 repertoireKicker:loc("REPERTOIRE","REPERTOIRE","РЕПЕРТУАР"),
 repertoireTitle:loc("Klassik trifft Moderne.","Classical meets modern.","Классика встречает современность."),
 repertoireBody:loc("Musikwünsche und das Repertoire stimmen wir individuell ab.","Song requests and repertoire are agreed individually.","Музыкальные пожелания и репертуар согласуются индивидуально."),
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
  "Services":copyKeys.filter(k=>/^(services|weddings|corporate|electric|private|violin-dj|serviceDetail)/.test(k)),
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
export const mediaSchema = z.object({id:z.string().uuid(),kind:z.enum(["image","video","audio"]),title:localizedSchema,alt:localizedSchema,category:z.enum(["all",...services,...categories]),posterId:z.string().uuid().optional(),framing:z.object({desktop:framingSchema.optional(),tablet:framingSchema.optional(),mobile:framingSchema.optional()}).optional()});
export const trackSchema = z.object({id:z.string().uuid(),title:localizedSchema,category:z.enum(categories),mediaId:z.string().uuid().optional()});
export const reviewSchema = z.object({id:z.string().uuid(),author:z.string().max(100),quote:z.object({de:z.string().max(2000),en:z.string().max(2000),ru:z.string().max(2000)}),approved:z.boolean()});
export const dateSchema=z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(v=>{const d=new Date(v+"T00:00:00.000Z");return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===v;}, "invalid date");
const copySchema=z.object(Object.fromEntries(languages.map(l=>[l,z.object(Object.fromEntries(copyKeys.map(k=>[k,z.string().max(k==="legalBody"||k==="privacyBody"?30000:5000)])))]))) as unknown as z.ZodType<Copy>;
const slotsSchema=z.object(Object.fromEntries(slotNames.map(k=>[k,z.string().uuid().nullable()])) as Record<Slot,z.ZodNullable<z.ZodString>>);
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
