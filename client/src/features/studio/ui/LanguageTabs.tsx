import {
  languages,
  languageNames,
  type Language,
} from "../../../../../shared/content";

export function LanguageTabs({
  lang,
  setLang,
}: {
  lang: Language;
  setLang: (v: Language) => void;
}) {
  return (
    <div className="lang-tabs">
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
