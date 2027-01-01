import type { SiteDocument } from "./contentModel.js";

/** Only data needed by public pages. Hidden gallery items stay private unless
 * explicitly used for a public slot, artwork, poster or repertoire recording. */
export function publicDocument(doc: SiteDocument): SiteDocument {
  const ids = new Set<string>();
  for (const media of doc.media) {
    if (media.kind !== "audio" && !media.galleryHidden) ids.add(media.id);
  }
  for (const id of Object.values(doc.slots)) if (id) ids.add(id);
  for (const track of doc.repertoire) if (track.mediaId) ids.add(track.mediaId);
  if (doc.ogImage) ids.add(doc.ogImage);
  // Follow poster references without exposing unrelated private assets.
  const byId = new Map(doc.media.map((item) => [item.id, item]));
  for (const id of ids) {
    const poster = byId.get(id)?.posterId;
    if (poster) ids.add(poster);
  }
  return {
    ...doc,
    media: doc.media.filter((item) => ids.has(item.id)),
    reviews: doc.reviews.filter((review) => review.approved),
    blockedDates: [],
  };
}
