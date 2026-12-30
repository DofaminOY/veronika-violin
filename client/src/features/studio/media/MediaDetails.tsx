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
} from "../../../../../shared/content";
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
  return (
    <Panel title="Medium bearbeiten">
      <div className="studio-grid">
        <div className="media-edit-preview">
          <Media doc={draft} item={current} lang={lang} />
        </div>
        <div className="studio-form">
          <LanguageTabs lang={lang} setLang={setLang} />
          <label>
            Titel ({lang.toUpperCase()})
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
            Alt-Text / Beschreibung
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
            Kategorie
            <select
              value={current.category}
              onChange={(e) =>
                selectedUpdate((m) => {
                  m.category = e.target.value as MediaItem["category"];
                })
              }
            >
              <option value="all">Alle</option>
              {services.map((s) => (
                <option key={s} value={s}>
                  {draft.copy.de[serviceKey(s, "Title")]}
                </option>
              ))}
              {categories.map((c) => (
                <option key={c} value={c}>
                  {draft.copy.de[("category_" + c) as CopyKey]}
                </option>
              ))}
            </select>
          </label>
          {current.kind === "video" && (
            <label>
              Poster / Cover
              <select
                value={current.posterId || ""}
                onChange={(e) =>
                  selectedUpdate((m) => {
                    if (e.target.value) m.posterId = e.target.value;
                    else delete m.posterId;
                  })
                }
              >
                <option value="">Kein Poster</option>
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
            Schließen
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
