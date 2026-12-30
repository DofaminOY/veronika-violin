import {
  editDraft,
  useAppDispatch,
  useAppSelector,
} from "../../../store/store";
import { type SiteDocument } from "../../../../../shared/content";

export type Update = (fn: (d: SiteDocument) => void) => void;

export function useDraft() {
  const draft = useAppSelector((s) => s.studio.draft)!;
  const dispatch = useAppDispatch();
  const update: Update = (fn) => {
    const n = structuredClone(draft);
    fn(n);
    dispatch(editDraft(n));
  };
  return { draft, update };
}
