import { defaultCopy } from "../../../../../shared/contentModel";
import { useStudioText } from "../i18n/studioText";
import { useState } from "react";
import { Trash2, Plus } from "lucide-react";
import {
  loc,
  local,
  categories,
  type Language,
  type CopyKey,
} from "../../../../../shared/contentModel";
import { newId } from "../utils/newId";
import { useDraft } from "../hooks/useDraft";
import { AdminButton } from "../ui/AdminButton";
import { PageTitle } from "../ui/PageTitle";
import { Panel } from "../ui/Panel";
import { LanguageTabs } from "../ui/LanguageTabs";

export function RepertoireEditor() {
  const { tr, language: adminLanguage } = useStudioText();
  const { draft, update } = useDraft();
  const [lang, setLang] = useState<Language>("de");
  return (
    <>
      <PageTitle
        title={tr("Repertoire bearbeiten")}
        desc={tr("Titel · Kategorien · eigene Audioaufnahmen")}
      >
        <AdminButton
          onClick={() =>
            update((d) =>
              d.repertoire.push({
                id: newId(),
                title: loc("", "", ""),
                category: "classical",
              }),
            )
          }
        >
          <Plus size={17} /> {tr("Titel hinzufügen")} </AdminButton>
      </PageTitle>
      <LanguageTabs lang={lang} setLang={setLang} />
      {draft.repertoire.length === 0 && (
        <p className="empty-note"> {tr("Noch keine Titel vorhanden.")} </p>
      )}
      {draft.repertoire.map((r, i) => (
        <Panel key={r.id}>
          <div className="form-grid studio-form">
            <label> {tr("Titel (")} {lang})
              <input
                value={r.title[lang]}
                onChange={(e) =>
                  update((d) => {
                    d.repertoire[i].title[lang] = e.target.value;
                  })
                }
              />
            </label>
            <label> {tr("Kategorie")} <select
                value={r.category}
                onChange={(e) =>
                  update((d) => {
                    d.repertoire[i].category = e.target
                      .value as typeof r.category;
                  })
                }
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {defaultCopy[adminLanguage][("category_" + c) as CopyKey]}
                  </option>
                ))}
              </select>
            </label>
            <label> {tr("Audio-Datei")} <select
                value={r.mediaId || ""}
                onChange={(e) =>
                  update((d) => {
                    if (e.target.value)
                      d.repertoire[i].mediaId = e.target.value;
                    else delete d.repertoire[i].mediaId;
                  })
                }
              >
                <option value=""> {tr("Ohne Audio")} </option>
                {draft.media
                  .filter((m) => m.kind === "audio")
                  .map((m) => (
                    <option value={m.id} key={m.id}>
                      {local(m.title, lang)}
                    </option>
                  ))}
              </select>
            </label>
            <AdminButton
              variant="danger"
              onClick={() => {
                if (confirm(tr("Titel entfernen?")))
                  update((d) => {
                    d.repertoire.splice(i, 1);
                  });
              }}
            >
              <Trash2 size={16} /> {tr("Entfernen")} </AdminButton>
          </div>
        </Panel>
      ))}
    </>
  );
}
