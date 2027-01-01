import { test } from "node:test";
import assert from "node:assert/strict";
import {
  initialDocument,
  documentSchema,
  loc,
  type MediaItem,
} from "../shared/content.js";
import {
  MAX_MEDIA,
  MAX_UPLOAD_BATCH,
  UPLOAD_WINDOW_LIMIT,
  galleryMedia,
  visibleSelection,
  updateMediaGroup,
  removeMediaGroup,
} from "../shared/mediaLibrary.js";

function fixture(n: number, kind: MediaItem["kind"] = "image"): MediaItem {
  const name = "Item " + n;
  return {
    id: `10000000-0000-4000-8000-${String(n).padStart(12, "0")}`,
    kind,
    title: loc(name, name, name),
    alt: loc("", "", ""),
    category: "all",
  };
}

test("v0.9 legacy media remains visible, and album/visibility survive document serialization", () => {
  const doc = initialDocument();
  const a = fixture(1),
    b = fixture(2),
    c = fixture(3, "video");
  doc.media.push(a, b, c);
  assert.equal(
    galleryMedia(documentSchema.parse(doc).media, "image").length,
    2,
  );
  updateMediaGroup(doc, [a.id], {
    album: "  Concert  ",
    galleryHidden: true,
    category: "corporate",
  });
  const result = documentSchema.parse(JSON.parse(JSON.stringify(doc)));
  assert.equal(result.media[0].album, "Concert");
  assert.equal(result.media[0].category, "corporate");
  assert.deepEqual(
    galleryMedia(result.media, "image").map((m) => m.id),
    [b.id],
  );
  assert.equal(galleryMedia(result.media, "video").length, 1);
  updateMediaGroup(result, [a.id], { galleryHidden: false });
  assert.equal(
    galleryMedia(result.media, "image", "corporate", "Concert").length,
    1,
  );
  updateMediaGroup(result, [a.id], { album: "" });
  assert.equal(result.media[0].album, undefined);
});

test("v0.9 selection scopes 100 files and does not change hidden/unselected files", () => {
  const doc = initialDocument();
  for (let n = 1; n <= MAX_UPLOAD_BATCH; n++)
    doc.media.push(fixture(n, n === 100 ? "audio" : "image"));
  const photos = doc.media.filter((m) => m.kind === "image");
  const selected = visibleSelection(
    [...doc.media.map((m) => m.id), photos[0].id],
    photos,
  );
  assert.equal(selected.length, 99);
  updateMediaGroup(doc, selected, {
    album: "Tour",
    category: "weddings",
    galleryHidden: true,
  });
  assert.equal(galleryMedia(doc.media, "image").length, 0);
  assert.equal(doc.media[99].category, "all");
  assert.equal(doc.media[99].album, undefined);
  assert.ok(UPLOAD_WINDOW_LIMIT >= MAX_UPLOAD_BATCH);
  assert.ok(MAX_MEDIA >= MAX_UPLOAD_BATCH);
  assert.equal(documentSchema.safeParse(doc).success, true);
});

test("v0.9 group deletion clears slot, poster, track and social references without deleting unselected media", () => {
  const doc = initialDocument();
  const photo = fixture(1),
    audio = fixture(2, "audio"),
    video = fixture(3, "video");
  video.posterId = photo.id;
  doc.media.push(photo, audio, video);
  doc.slots.hero = photo.id;
  doc.slots.showreel = video.id;
  doc.ogImage = photo.id;
  doc.repertoire.push({
    id: fixture(4).id,
    title: loc("T", "T", "T"),
    category: "classical",
    mediaId: audio.id,
  });
  removeMediaGroup(doc, [photo.id, audio.id]);
  assert.equal(doc.media.length, 1);
  assert.equal(doc.media[0].posterId, undefined);
  assert.equal(doc.slots.hero, null);
  assert.equal(doc.slots.showreel, video.id);
  assert.equal(doc.ogImage, null);
  assert.equal(doc.repertoire[0].mediaId, undefined);
  assert.equal(documentSchema.safeParse(doc).success, true);
});
