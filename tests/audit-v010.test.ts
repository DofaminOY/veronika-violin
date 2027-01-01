import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import {
  initialDocument,
  loc,
  documentSchema,
  type MediaItem,
} from "../shared/content.js";
import { publicDocument } from "../shared/publicDocument.js";
import { pageTitle } from "../shared/routes.js";
import { withMutationLock } from "../server/src/mutationLock.js";
import {
  makeStore,
  setAuth,
  editDraft,
  api,
} from "../client/src/store/store.js";
const media = (kind: MediaItem["kind"], hidden = false): MediaItem => ({
  id: randomUUID(),
  kind,
  title: loc("Test", "Test", "Test"),
  alt: loc("", "", ""),
  category: "all",
  galleryHidden: hidden,
});

test("v0.10 public content never enumerates blocked dates, private reviews or unused hidden media", () => {
  const d = initialDocument();
  const shown = media("image");
  const hidden = media("image", true);
  const hero = media("image", true);
  const video = media("video");
  const poster = media("image", true);
  const audio = media("audio");
  const unassignedAudio = media("audio");
  video.posterId = poster.id;
  d.media = [shown, hidden, hero, video, poster, audio, unassignedAudio];
  d.slots.hero = hero.id;
  d.repertoire = [
    {
      id: randomUUID(),
      title: loc("Track", "Track", "Track"),
      category: "classical",
      mediaId: audio.id,
    },
  ];
  d.blockedDates = ["2099-12-31"];
  d.reviews = [
    {
      id: randomUUID(),
      author: "Private",
      quote: loc("Secret", "Secret", "Secret"),
      approved: false,
    },
    {
      id: randomUUID(),
      author: "Public",
      quote: loc("Review", "Review", "Review"),
      approved: true,
    },
  ];
  const before = structuredClone(d);
  const projected = publicDocument(d);
  assert.deepEqual(
    projected.media.map((m) => m.id),
    [shown, hero, video, poster, audio].map((m) => m.id),
  );
  assert.deepEqual(projected.blockedDates, []);
  assert.equal(projected.reviews.length, 1);
  assert.equal(projected.reviews[0].author, "Public");
  assert.ok(documentSchema.safeParse(projected).success);
  assert.deepEqual(d, before);
});

test("v0.10 localized SEO titles agree across SSR and navigation", () => {
  const doc = initialDocument();
  assert.match(pageTitle(doc, "/de/about"), /^Über mich \|/);
  assert.match(pageTitle(doc, "/ru/services/weddings"), /^Свадьбы \|/);
  assert.match(pageTitle(doc, "/en/gallery/videos"), /^Videos \|/);
  assert.equal(pageTitle(doc, "/de"), doc.copy.de.seoTitle);
});

test("v0.10 mutation queue runs check-and-write operations in order even after rejection", async () => {
  let active = 0,
    maximum = 0;
  const order: number[] = [];
  const jobs = Array.from({ length: 8 }, (_, i) =>
    withMutationLock(async () => {
      active++;
      maximum = Math.max(maximum, active);
      try {
        await new Promise((resolve) => setTimeout(resolve, 2));
        order.push(i);
        if (i === 2) throw new Error("test");
        return i;
      } finally {
        active--;
      }
    }),
  );
  const r = await Promise.allSettled(jobs);
  assert.equal(r.filter((x) => x.status === "rejected").length, 1);
  assert.equal(maximum, 1);
  assert.deepEqual(order, [0, 1, 2, 3, 4, 5, 6, 7]);
  assert.equal(await withMutationLock(async () => 42), 42);
});

test("v0.10 unauthorized admin upload clears private Redux state", async () => {
  class UnauthorizedXHR {
    status = 401;
    response = { error: "UNAUTHORIZED" };
    upload = {};
    onload?: () => void;
    open() {}
    setRequestHeader() {}
    send() {
      queueMicrotask(() => this.onload?.());
    }
    abort() {}
  }
  const old = Object.getOwnPropertyDescriptor(globalThis, "XMLHttpRequest");
  Object.defineProperty(globalThis, "XMLHttpRequest", {
    configurable: true,
    value: UnauthorizedXHR,
  });
  const doc = initialDocument();
  const store = makeStore({ document: doc, preview: false });
  try {
    store.dispatch(
      setAuth({ email: "qa@example.test", csrf: "test", twoFactor: false }),
    );
    store.dispatch(editDraft(doc));
    await assert.rejects(
      store
        .dispatch(
          api.endpoints.upload.initiate({
            body: new FormData(),
            onProgress: () => {},
          }),
        )
        .unwrap(),
    );
    assert.equal(store.getState().studio.auth, null);
    assert.equal(store.getState().studio.draft, null);
  } finally {
    store.dispatch(api.util.resetApiState());
    if (old) Object.defineProperty(globalThis, "XMLHttpRequest", old);
    else Reflect.deleteProperty(globalThis, "XMLHttpRequest");
  }
});
