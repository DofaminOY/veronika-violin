import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  SiteDocument,
  MediaItem,
  BookingRecord,
  BookingInput,
} from "../../../shared/content";
import type { StudioState, Auth } from "./studioSlice";
type StateShape = { studio: StudioState };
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
  tagTypes: ["Draft", "Bookings", "Files", "Settings", "Security"],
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
    saveDraft: b.mutation<SiteDocument, SiteDocument>({
      query: (body) => ({ url: "admin/draft", method: "PUT", body }),
      invalidatesTags: ["Draft"],
    }),
    publish: b.mutation<{ ok: true }, void>({
      query: () => ({ url: "admin/publish", method: "POST" }),
    }),
    upload: b.mutation<MediaItem, FormData>({
      query: (body) => ({ url: "admin/media", method: "POST", body }),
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
