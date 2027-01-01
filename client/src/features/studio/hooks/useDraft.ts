import {
  editDraft,
  type RootState,
  useAppDispatch,
  useAppSelector,
} from "../../../store/store";
import { useStore } from "react-redux";
import { type SiteDocument } from "../../../../../shared/contentModel";

export type Update = (fn: (d: SiteDocument) => void) => void;

export function useDraft() {
  const draft = useAppSelector((s) => s.studio.draft)!;
  const dispatch = useAppDispatch();
  const store = useStore<RootState>();
  const update: Update = (fn) => {
    const current = store.getState().studio.draft;
    if (!current) return;
    const n = structuredClone(current);
    fn(n);
    dispatch(editDraft(n));
  };
  return { draft, update };
}
