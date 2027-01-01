import {
  createApi,
  fetchBaseQuery,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import type {
  SiteDocument,
  MediaItem,
  BookingRecord,
  BookingInput,
} from "../../../shared/contentModel";
import type { StudioState, Auth } from "./studioSlice";
type StateShape = { studio: StudioState };
type UploadRequest = {
  body: FormData;
  onProgress: (percent: number | null) => void;
};

// XMLHttpRequest exposes real byte-transfer progress; 100% is not yet a
// successful upload until the server has optimized/stored the media.
function uploadWithProgress(
  request: UploadRequest,
  csrf: string | undefined,
  signal: AbortSignal,
): Promise<{ data: MediaItem } | { error: FetchBaseQueryError }> {
  return new Promise((resolve) => {
    const xhr = new XMLHttpRequest();
    const fail = (code: string) =>
      resolve({
        error: { status: "CUSTOM_ERROR", error: code, data: { error: code } },
      });
    const abort = () => xhr.abort();
    const cleanup = () => signal.removeEventListener("abort", abort);
    if (!csrf) {
      fail("UNAUTHORIZED");
      return;
    }
    if (signal.aborted) {
      fail("REQUEST_FAILED");
      return;
    }
    xhr.open("POST", "/api/admin/media");
    xhr.setRequestHeader("X-CSRF-Token", csrf);
    xhr.responseType = "json";
    xhr.timeout = 10 * 60 * 1000;
    xhr.upload.onprogress = (event) =>
      request.onProgress(
        event.lengthComputable
          ? Math.min(100, Math.floor((event.loaded / event.total) * 100))
          : null,
      );
    xhr.upload.onload = () => request.onProgress(100);
    xhr.onload = () => {
      cleanup();
      if (xhr.status >= 200 && xhr.status < 300 && xhr.response?.id) {
        resolve({ data: xhr.response as MediaItem });
      } else {
        resolve({
          error: {
            status: xhr.status,
            data: xhr.response ?? {
              error: xhr.status === 413 ? "FILE_TOO_LARGE" : "REQUEST_FAILED",
            },
          },
        });
      }
    };
    xhr.onerror =
      xhr.ontimeout =
      xhr.onabort =
        () => {
          cleanup();
          fail("REQUEST_FAILED");
        };
    signal.addEventListener("abort", abort, { once: true });
    try {
      xhr.send(request.body);
    } catch {
      cleanup();
      fail("REQUEST_FAILED");
    }
  });
}
export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api/",
    credentials: "same-origin",
    prepareHeaders: (headers, { getState }) => {
      const csrf = (getState() as StateShape).studio.auth?.csrf;
      if (csrf) headers.set("X-CSRF-Token", csrf);
      return headers;
    },
  }),
  tagTypes: ["Draft", "Published", "Bookings", "Files", "Settings", "Security"],
  endpoints: (b) => ({
    session: b.query<Auth, void>({ query: () => "admin/session" }),
    login: b.mutation<Auth, { email: string; password: string; code?: string }>(
      { query: (body) => ({ url: "admin/login", method: "POST", body }) },
    ),
    logout: b.mutation<{ ok: true }, void>({
      query: () => ({ url: "admin/logout", method: "POST" }),
    }),
    draft: b.query<SiteDocument, void>({
      query: () => "admin/draft",
      providesTags: ["Draft"],
    }),
    published: b.query<SiteDocument, void>({
      query: () => "admin/published",
      providesTags: ["Published"],
    }),
    saveDraft: b.mutation<SiteDocument, SiteDocument>({
      query: (body) => ({ url: "admin/draft", method: "PUT", body }),
      invalidatesTags: ["Draft"],
    }),
    publish: b.mutation<{ ok: true }, void>({
      query: () => ({ url: "admin/publish", method: "POST" }),
      invalidatesTags: ["Published"],
    }),
    upload: b.mutation<MediaItem, UploadRequest>({
      queryFn: (request, { getState, signal }) =>
        uploadWithProgress(
          request,
          (getState() as StateShape).studio.auth?.csrf,
          signal,
        ),
      invalidatesTags: ["Files"],
    }),
    files: b.query<
      Array<{
        id: string;
        filename: string;
        kind: MediaItem["kind"];
        size: number;
        createdAt: string;
      }>,
      void
    >({ query: () => "admin/media/files", providesTags: ["Files"] }),
    removeFile: b.mutation<{ ok: true }, string>({
      query: (id) => ({ url: "admin/media/" + id, method: "DELETE" }),
      invalidatesTags: ["Files"],
    }),
    booking: b.mutation<{ id: string; mailConfigured: boolean }, BookingInput>({
      query: (body) => ({ url: "booking", method: "POST", body }),
    }),
    bookings: b.query<BookingRecord[], void>({
      query: () => "admin/bookings",
      providesTags: ["Bookings"],
    }),
    bookingStatus: b.mutation<
      BookingRecord,
      { id: string; status: BookingRecord["status"] }
    >({
      query: ({ id, status }) => ({
        url: "admin/bookings/" + id,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["Bookings"],
    }),
    deleteBooking: b.mutation<{ ok: true }, string>({
      query: (id) => ({ url: "admin/bookings/" + id, method: "DELETE" }),
      invalidatesTags: ["Bookings"],
    }),
    settings: b.query<
      { mailConfigured: boolean; storage: string; production: boolean },
      void
    >({ query: () => "admin/settings", providesTags: ["Settings"] }),
    securityEvents: b.query<
      {
        events: { id: string; type: string; createdAt: string }[];
        recoveryRemaining: number;
        activeSessions: number;
      },
      void
    >({ query: () => "admin/security/events", providesTags: ["Security"] }),
    revokeOther: b.mutation<{ ok: true }, void>({
      query: () => ({ url: "admin/security/revoke-other", method: "POST" }),
      invalidatesTags: ["Security"],
    }),
    password: b.mutation<
      { ok: true },
      { current: string; next: string; code?: string }
    >({
      query: (body) => ({
        url: "admin/security/password",
        method: "POST",
        body,
      }),
    }),
  }),
});
export function errorCode(e: unknown) {
  if (e && typeof e === "object" && "data" in e) {
    const d = (e as { data?: { error?: string } }).data;
    return d?.error || "REQUEST_FAILED";
  }
  return "REQUEST_FAILED";
}
