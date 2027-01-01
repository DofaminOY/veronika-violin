import {
  languages,
  services,
  validLanguage,
  text,
  serviceKey,
  type Service,
  type SiteDocument,
  type CopyKey,
  type Language,
} from "./contentModel.js";
export const publicSegments = [
  "",
  "about",
  "services",
  ...services.map((s) => "services/" + s),
  "gallery/photos",
  "gallery/videos",
  "repertoire",
  "testimonials",
  "faq",
  "contact",
  "impressum",
  "privacy",
];
export const publicRoutes = languages.flatMap((l) =>
  publicSegments.map((s) => "/" + l + (s ? "/" + s : "")),
);
export const getLanguage = (pathname: string): Language => {
  const s = pathname.split("/")[1];
  return validLanguage(s) ? s : "de";
};
export const localizedPath = (l: Language, path = "") =>
  "/" + l + (path ? "/" + path.replace(/^\//, "") : "");
export const switchLanguage = (pathname: string, l: Language) =>
  localizedPath(l, pathname.split("/").slice(2).join("/"));

export function pageTitle(doc: SiteDocument, pathname: string): string {
  const language = getLanguage(pathname);
  const segment = pathname.split("/").slice(2).join("/");
  const keys: Record<string, CopyKey> = {
    about: "navAbout",
    services: "navServices",
    "gallery/photos": "navPhotos",
    "gallery/videos": "navVideos",
    repertoire: "navRepertoire",
    testimonials: "navTestimonials",
    faq: "navFAQ",
    contact: "navContact",
    impressum: "navLegal",
    privacy: "navPrivacy",
  };
  const service = segment.startsWith("services/") ? segment.slice(9) : "";
  const key = services.includes(service as Service)
    ? serviceKey(service as Service, "Title")
    : keys[segment];
  const brand = text(doc, language, "seoTitle");
  return key ? text(doc, language, key) + " | " + brand : brand;
}
