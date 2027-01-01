import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { SiteDocument } from "../../../shared/contentModel";
export interface Auth {
  email: string;
  csrf: string;
  twoFactor: boolean;
}
export interface StudioState {
  auth: Auth | null;
  draft: SiteDocument | null;
  dirty: boolean;
  mediaUploading: boolean;
}
export const studio = createSlice({
  name: "studio",
  initialState: {
    auth: null,
    draft: null,
    dirty: false,
    mediaUploading: false,
  } as StudioState,
  reducers: {
    setAuth(s, a: PayloadAction<Auth | null>) {
      s.auth = a.payload;
      if (!a.payload) {
        s.draft = null;
        s.dirty = false;
        s.mediaUploading = false;
      }
    },
    setMediaUploading(s, a: PayloadAction<boolean>) {
      s.mediaUploading = a.payload;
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
export const { setAuth, loadDraft, editDraft, setMediaUploading } =
  studio.actions;
