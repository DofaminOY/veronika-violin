import { useLocation } from "react-router-dom";
import { useAppSelector, selectDocument } from "../store/store";
import { text, type CopyKey } from "../../../shared/contentModel";
import { getLanguage, localizedPath } from "../../../shared/routes";

export const usePublic = () => {
  const doc = useAppSelector(selectDocument),
    location = useLocation(),
    lang = getLanguage(location.pathname);
  return {
    doc,
    lang,
    t: (k: CopyKey) => text(doc, lang, k),
    href: (p = "") => localizedPath(lang, p),
  };
};
