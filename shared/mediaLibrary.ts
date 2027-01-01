import { slotNames, type MediaItem, type SiteDocument } from "./content.js";

export const MAX_MEDIA = 400;
export const MAX_UPLOAD_BATCH = 100;
export const UPLOAD_WINDOW_LIMIT = 120;

export function galleryMedia(
  items: readonly MediaItem[],
  kind: "image" | "video",
  category = "all",
  album?: string,
): MediaItem[] {
  return items.filter(
    (m) =>
      m.kind === kind &&
      !m.galleryHidden &&
      (category === "all" || m.category === category) &&
      (album === undefined || (m.album || "") === album),
  );
}

export function visibleSelection(
  selected: readonly string[],
  visible: readonly MediaItem[],
): string[] {
  const ids = new Set(visible.map((item) => item.id));
  return [...new Set(selected)].filter((id) => ids.has(id));
}

export function updateMediaGroup(
  doc: SiteDocument,
  ids: readonly string[],
  patch: {
    category?: MediaItem["category"];
    album?: string;
    galleryHidden?: boolean;
  },
): void {
  const selected = new Set(ids);
  for (const media of doc.media) {
    if (!selected.has(media.id)) continue;
    if (patch.category !== undefined) media.category = patch.category;
    if (media.kind !== "audio") {
      if (patch.album !== undefined) {
        const name = patch.album.trim().slice(0, 80);
        if (name) media.album = name;
        else delete media.album;
      }
      if (patch.galleryHidden !== undefined) {
        if (patch.galleryHidden) media.galleryHidden = true;
        else delete media.galleryHidden;
      }
    }
  }
}

/** Remove only references from the editable document; physical files and
 * the public document remain untouched until the explicit publish/delete actions. */
export function removeMediaGroup(
  doc: SiteDocument,
  ids: readonly string[],
): void {
  const selected = new Set(ids);
  doc.media = doc.media.filter((item) => !selected.has(item.id));
  for (const slot of slotNames) {
    const id = doc.slots[slot];
    if (id && selected.has(id)) doc.slots[slot] = null;
  }
  for (const item of doc.media)
    if (item.posterId && selected.has(item.posterId)) delete item.posterId;
  for (const track of doc.repertoire)
    if (track.mediaId && selected.has(track.mediaId)) delete track.mediaId;
  if (doc.ogImage && selected.has(doc.ogImage)) doc.ogImage = null;
}
