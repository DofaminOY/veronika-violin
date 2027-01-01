import {
  configureStore,
  isRejectedWithValue,
  type Middleware,
} from "@reduxjs/toolkit";
import {
  useDispatch,
  useSelector,
  type TypedUseSelectorHook,
} from "react-redux";
import { site, type InitialState } from "./siteSlice";
import { studio, setAuth } from "./studioSlice";
import { api } from "./api";
export { api, errorCode } from "./api";
export { setAuth, loadDraft, editDraft } from "./studioSlice";
export type { Auth } from "./studioSlice";
export type { InitialState } from "./siteSlice";
const adminSessionExpiry: Middleware =
  ({ dispatch, getState }) =>
  (next) =>
  (action) => {
    const result = next(action);
    if (isRejectedWithValue(action)) {
      const meta = action.meta as { arg?: { endpointName?: string } };
      const endpoint = meta.arg?.endpointName;
      const payload = action.payload as { status?: number } | undefined;
      if (
        endpoint &&
        endpoint !== "login" &&
        endpoint !== "booking" &&
        payload?.status === 401 &&
        getState().studio.auth
      ) {
        dispatch(setAuth(null));
        dispatch(api.util.resetApiState());
      }
    }
    return result;
  };
export const makeStore = (initial: InitialState) =>
  configureStore({
    devTools: false,
    reducer: {
      site: site.reducer,
      studio: studio.reducer,
      [api.reducerPath]: api.reducer,
    },
    preloadedState: {
      site: { document: initial.document, preview: initial.preview },
    },
    middleware: (g) => g().concat(api.middleware, adminSessionExpiry),
  });
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export const useAppDispatch = () => useDispatch<AppStore["dispatch"]>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export const selectDocument = (s: RootState) => s.site.document!;
