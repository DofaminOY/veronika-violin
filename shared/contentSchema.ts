import { z } from "zod";
import { MAX_MEDIA } from "./limits.js";
import {
  languages,
  services,
  categories,
  copyKeys,
  defaultCopy,
  type Copy,
  type Slot,
} from "./contentModel.js";
export const localizedSchema = z.object({
  de: z.string().max(600),
  en: z.string().max(600),
  ru: z.string().max(600),
});
export const framingSchema = z.object({
  fit: z.enum(["cover", "contain"]),
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
});
export type MediaFraming = z.infer<typeof framingSchema>;
export const mediaSchema = z.object({
  id: z.string().uuid(),
  kind: z.enum(["image", "video", "audio"]),
  title: localizedSchema,
  alt: localizedSchema,
  category: z.enum(["all", ...services, ...categories]),
  album: z.string().trim().max(80).optional(),
  galleryHidden: z.boolean().optional(),
  posterId: z.string().uuid().optional(),
  framing: z
    .object({
      desktop: framingSchema.optional(),
      tablet: framingSchema.optional(),
      mobile: framingSchema.optional(),
    })
    .optional(),
});
export const trackSchema = z.object({
  id: z.string().uuid(),
  title: localizedSchema,
  category: z.enum(categories),
  mediaId: z.string().uuid().optional(),
});
export const reviewSchema = z.object({
  id: z.string().uuid(),
  author: z.string().max(100),
  quote: z.object({
    de: z.string().max(2000),
    en: z.string().max(2000),
    ru: z.string().max(2000),
  }),
  approved: z.boolean(),
});
export const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((v) => {
    const d = new Date(v + "T00:00:00.000Z");
    return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
  }, "invalid date");
const copySchema = z.object(
  Object.fromEntries(
    languages.map((l) => [
      l,
      z.object(
        Object.fromEntries(
          copyKeys.map((k) => [
            k,
            z
              .string()
              .max(k === "legalBody" || k === "privacyBody" ? 30000 : 5000)
              .default(defaultCopy[l][k]),
          ]),
        ),
      ),
    ]),
  ),
) as unknown as z.ZodType<Copy>;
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
export const documentSchema = z
  .object({
    copy: copySchema,
    media: z.array(mediaSchema).max(MAX_MEDIA),
    slots: slotsSchema,
    repertoire: z.array(trackSchema).max(500),
    reviews: z.array(reviewSchema).max(200),
    blockedDates: z.array(dateSchema).max(1500),
    ogImage: z.string().uuid().nullable(),
    legalReviewed: z.boolean(),
  })
  .superRefine((d, ctx) => {
    const mediaById = new Map(d.media.map((m) => [m.id, m]));
    const ids = new Set(mediaById.keys());
    if (ids.size !== d.media.length)
      ctx.addIssue({ code: "custom", message: "Duplicate media IDs" });
    for (const [name, id] of Object.entries(d.slots)) {
      const media = id ? mediaById.get(id) : undefined;
      if (
        id &&
        (!media ||
          media.kind === "audio" ||
          (name !== "hero" && name !== "showreel" && media.kind !== "image"))
      )
        ctx.addIssue({ code: "custom", message: "Invalid media slot " + name });
    }
    for (const item of d.media)
      if (item.posterId && mediaById.get(item.posterId)?.kind !== "image")
        ctx.addIssue({ code: "custom", message: "Invalid poster" });
    for (const item of d.repertoire)
      if (item.mediaId && mediaById.get(item.mediaId)?.kind !== "audio")
        ctx.addIssue({ code: "custom", message: "Invalid track" });
    if (d.ogImage && mediaById.get(d.ogImage)?.kind !== "image")
      ctx.addIssue({ code: "custom", message: "Invalid social image" });
  });
export type MediaItem = z.infer<typeof mediaSchema>;
export type Track = z.infer<typeof trackSchema>;
export type Review = z.infer<typeof reviewSchema>;
export type SiteDocument = z.infer<typeof documentSchema>;
export const bookingSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(200),
  phone: z.string().max(60),
  type: z.enum(services),
  date: dateSchema,
  location: z.string().trim().min(2).max(200),
  message: z.string().max(3000),
  language: z.enum(languages),
  consent: z.literal(true),
  website: z.string().max(0).optional(),
});
export type BookingInput = z.infer<typeof bookingSchema>;
