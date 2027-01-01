import styles from "./MediaManager.module.css";
import { defaultCopy } from "../../../../../shared/contentModel";
import { useStudioText } from "../i18n/studioText";
import { FramingEditor } from "./FramingEditor";
import { Media } from "../../../components/media/Media";
import {
  local,
  services,
  categories,
  serviceKey,
  type SiteDocument,
  type Language,
  type MediaItem,
  type CopyKey,
} from "../../../../../shared/contentModel";
import { Panel } from "../ui/Panel";
import { LanguageTabs } from "../ui/LanguageTabs";
import { AdminButton } from "../ui/AdminButton";
interface Props {
  draft: SiteDocument;
  current: MediaItem;
  lang: Language;
  setLang: (lang: Language) => void;
  selectedUpdate: (fn: (item: MediaItem) => void) => void;
  setSelected: (id: string | null) => void;
}
export function MediaDetails({
  draft,
  current,
  lang,
  setLang,
  selectedUpdate,
  setSelected,
}: Props) {
  const { tr, language: adminLanguage } = useStudioText();
  return (
    <Panel title={tr("Medium bearbeiten")}>
      <div className="studio-grid">
        <div className="media-edit-preview">
          <Media doc={draft} item={current} lang={lang} />
        </div>
        <div className="studio-form">
          <LanguageTabs lang={lang} setLang={setLang} />
          <label>
            {" "}
            {tr("Titel (")} {lang.toUpperCase()})
            <input
              value={current.title[lang]}
              onChange={(e) =>
                selectedUpdate((m) => {
                  m.title[lang] = e.target.value;
                })
              }
            />
          </label>
          <label>
            {" "}
            {tr("Alt-Text / Beschreibung")}{" "}
            <input
              value={current.alt[lang]}
              onChange={(e) =>
                selectedUpdate((m) => {
                  m.alt[lang] = e.target.value;
                })
              }
            />
          </label>
          <label>
            {" "}
            {tr("Kategorie")}{" "}
            <select
              value={current.category}
              onChange={(e) =>
                selectedUpdate((m) => {
                  m.category = e.target.value as MediaItem["category"];
                })
              }
            >
              <option value="all"> {tr("Alle")} </option>
              {services.map((s) => (
                <option key={s} value={s}>
                  {defaultCopy[adminLanguage][serviceKey(s, "Title")]}
                </option>
              ))}
              {categories
                .filter((c) => !services.some((s) => s === c))
                .map((c) => (
                  <option key={c} value={c}>
                    {defaultCopy[adminLanguage][("category_" + c) as CopyKey]}
                  </option>
                ))}
            </select>
          </label>
          {current.kind !== "audio" && (
            <>
              <label>
                {tr("media.album")}
                <input
                  value={current.album || ""}
                  maxLength={80}
                  onChange={(e) =>
                    selectedUpdate((m) => {
                      m.album = e.target.value;
                    })
                  }
                />
              </label>
              <label className={styles["bulk-check"]}>
                <input
                  type="checkbox"
                  checked={!current.galleryHidden}
                  onChange={(e) =>
                    selectedUpdate((m) => {
                      if (e.target.checked) delete m.galleryHidden;
                      else m.galleryHidden = true;
                    })
                  }
                />
                {tr("media.showGallery")}
              </label>
            </>
          )}
          {current.kind === "video" && (
            <label>
              {" "}
              {tr("Poster / Cover")}{" "}
              <select
                value={current.posterId || ""}
                onChange={(e) =>
                  selectedUpdate((m) => {
                    if (e.target.value) m.posterId = e.target.value;
                    else delete m.posterId;
                  })
                }
              >
                <option value=""> {tr("Kein Poster")} </option>
                {draft.media
                  .filter((m) => m.kind === "image")
                  .map((m) => (
                    <option value={m.id} key={m.id}>
                      {local(m.title, lang)}
                    </option>
                  ))}
              </select>
            </label>
          )}
          <AdminButton variant="secondary" onClick={() => setSelected(null)}>
            {" "}
            {tr("Schließen")}{" "}
          </AdminButton>
        </div>
      </div>
      {current.kind !== "audio" && (
        <FramingEditor
          key={current.id}
          item={current}
          lang={lang}
          onChange={(device, value) =>
            selectedUpdate((m) => {
              if (value) m.framing = { ...m.framing, [device]: value };
              else if (m.framing) delete m.framing[device];
            })
          }
        />
      )}
    </Panel>
  );
}
