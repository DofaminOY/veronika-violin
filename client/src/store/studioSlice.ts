import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { SiteDocument } from "../../../shared/content";
export interface Auth {
  email: string;
  csrf: string;
  twoFactor: boolean;
}
export interface StudioState {
  auth: Auth | null;
  draft: SiteDocument | null;
  dirty: boolean;
}
export const studio = createSlice({
  name: "studio",
  initialState: { auth: null, draft: null, dirty: false } as StudioState,
  reducers: {
    setAuth(s, a: PayloadAction<Auth | null>) {
      s.auth = a.payload;
      if (!a.payload) {
        s.draft = null;
        s.dirty = false;
      }
    },
    loadDraft(s, a: PayloadAction<SiteDocument>) {
      s.draft = a.payload;
      s.dirty = false;
    },
    editDraft(s, a: PayloadAction<SiteDocument>) {
      s.draft = a.payload;
      s.dirty = true;
    },
  },
});
export const { setAuth, loadDraft, editDraft } = studio.actions;
