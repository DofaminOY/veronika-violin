import { test } from "node:test";
import assert from "node:assert/strict";
import { initialDocument, loc } from "../shared/content.js";
import {
  api,
  makeStore,
  setAuth,
  loadDraft,
  editDraft,
} from "../client/src/store/store.js";
import { setMediaUploading } from "../client/src/store/studioSlice.js";

test("media upload reports byte progress, uses CSRF and handles API errors", async () => {
  const media = {
    id: "5a96f3c9-03f2-4c85-912a-b2af4523f89f",
    kind: "image" as const,
    title: loc("Test", "Test", "Test"),
    alt: loc("", "", ""),
    category: "all" as const,
  };
  let fail = false;
  let csrfHeader = "";
  let sentFile = false;
  class MockXHR {
    status = 0;
    response: unknown;
    responseType = "";
    timeout = 0;
    upload: {
      onprogress?: (event: {
        lengthComputable: boolean;
        loaded: number;
        total: number;
      }) => void;
      onload?: () => void;
    } = {};
    onload?: () => void;
    onabort?: () => void;
    open(method: string, url: string) {
      assert.equal(method, "POST");
      assert.equal(url, "/api/admin/media");
    }
    setRequestHeader(name: string, value: string) {
      if (name === "X-CSRF-Token") csrfHeader = value;
    }
    send(body: FormData) {
      sentFile = body.has("file");
      queueMicrotask(() => {
        this.upload.onprogress?.({
          lengthComputable: true,
          loaded: 25,
          total: 100,
        });
        this.upload.onload?.();
        this.status = fail ? 415 : 201;
        this.response = fail ? { error: "UNSUPPORTED_MEDIA" } : media;
        this.onload?.();
      });
    }
    abort() {
      this.onabort?.();
    }
  }
  const old = Object.getOwnPropertyDescriptor(globalThis, "XMLHttpRequest");
  Object.defineProperty(globalThis, "XMLHttpRequest", {
    configurable: true,
    value: MockXHR,
  });
  const doc = initialDocument();
  const store = makeStore({ document: doc, preview: false });
  try {
    store.dispatch(
      setAuth({
        email: "test@example.test",
        csrf: "test-token",
        twoFactor: false,
      }),
    );
    const body = new FormData();
    body.append("file", new Blob(["test"], { type: "image/png" }), "test.png");
    const progress: Array<number | null> = [];
    const result = await store
      .dispatch(
        api.endpoints.upload.initiate({
          body,
          onProgress: (p) => progress.push(p),
        }),
      )
      .unwrap();
    assert.equal(csrfHeader, "test-token");
    assert.equal(sentFile, true);
    assert.deepEqual(progress, [25, 100]);
    assert.deepEqual(result, media);
    fail = true;
    await assert.rejects(
      store
        .dispatch(api.endpoints.upload.initiate({ body, onProgress: () => {} }))
        .unwrap(),
      (e: unknown) =>
        (e as { data?: { error?: string } }).data?.error ===
        "UNSUPPORTED_MEDIA",
    );
  } finally {
    store.dispatch(api.util.resetApiState());
    if (old) Object.defineProperty(globalThis, "XMLHttpRequest", old);
    else Reflect.deleteProperty(globalThis, "XMLHttpRequest");
  }
});

test("media upload lock survives draft edits and clears on logout", () => {
  const doc = initialDocument();
  const store = makeStore({ document: doc, preview: false });
  store.dispatch(
    setAuth({
      email: "test@example.test",
      csrf: "test-token",
      twoFactor: false,
    }),
  );
  store.dispatch(loadDraft(doc));
  store.dispatch(setMediaUploading(true));
  const changed = structuredClone(doc);
  changed.copy.de.aboutBody = "New unsaved edit";
  store.dispatch(editDraft(changed));
  assert.equal(store.getState().studio.mediaUploading, true);
  assert.equal(store.getState().studio.dirty, true);
  assert.equal(
    store.getState().studio.draft?.copy.de.aboutBody,
    "New unsaved edit",
  );
  store.dispatch(setAuth(null));
  assert.equal(store.getState().studio.mediaUploading, false);
  assert.equal(store.getState().studio.draft, null);
});
