import { createSlice } from "@reduxjs/toolkit";
import type { SiteDocument } from "../../../shared/contentModel";
export interface InitialState {
  document: SiteDocument;
  preview: boolean;
}
interface SiteState {
  document: SiteDocument | null;
  preview: boolean;
}
export const site = createSlice({
  name: "site",
  initialState: { document: null, preview: false } as SiteState,
  reducers: {},
});
