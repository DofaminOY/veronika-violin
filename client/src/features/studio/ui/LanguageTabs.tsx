import { useStudioText } from "../i18n/studioText";
import {
  languages,
  languageNames,
  type Language,
} from "../../../../../shared/contentModel";

export function LanguageTabs({
  lang,
  setLang,
}: {
  lang: Language;
  setLang: (v: Language) => void;
}) {
  const { tr } = useStudioText();
  return (
    <div className="lang-tabs" role="group" aria-label={tr("content.language")}>
      {languages.map((l) => (
        <button
          type="button"
          className={lang === l ? "active" : ""}
          key={l}
          onClick={() => setLang(l)}
        >
          {l.toUpperCase()} <span>{languageNames[l]}</span>
        </button>
      ))}
    </div>
  );
}
