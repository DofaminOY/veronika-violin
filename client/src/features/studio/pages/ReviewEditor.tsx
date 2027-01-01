import { useStudioText } from "../i18n/studioText";
import { useState } from "react";
import { Trash2, Plus } from "lucide-react";
import { loc, type Language } from "../../../../../shared/content";
import { newId } from "../utils/newId";
import { useDraft } from "../hooks/useDraft";
import { AdminButton } from "../ui/AdminButton";
import { PageTitle } from "../ui/PageTitle";
import { Panel } from "../ui/Panel";
import { LanguageTabs } from "../ui/LanguageTabs";

export function ReviewEditor() {
  const { tr, language: adminLanguage } = useStudioText();
  const { draft, update } = useDraft();
  const [lang, setLang] = useState<Language>("de");
  return (
    <>
      <PageTitle
        title={tr("Kundenstimmen")}
        desc={tr("Nur echte, ausdrücklich freigegebene Rückmeldungen veröffentlichen.")}
      >
        <AdminButton
          onClick={() =>
            update((d) =>
              d.reviews.push({
                id: newId(),
                author: "",
                quote: loc("", "", ""),
                approved: false,
              }),
            )
          }
        >
          <Plus size={17} /> {tr("Eintrag hinzufügen")} </AdminButton>
      </PageTitle>
      <LanguageTabs lang={lang} setLang={setLang} />
      {!draft.reviews.length && (
        <p className="empty-note"> {tr("Noch keine Bewertungen vorhanden.")} </p>
      )}
      {draft.reviews.map((r, i) => (
        <Panel key={r.id}>
          <div className="studio-form">
            <label> {tr("Name / Kürzel")} <input
                value={r.author}
                onChange={(e) =>
                  update((d) => {
                    d.reviews[i].author = e.target.value;
                  })
                }
              />
            </label>
            <label> {tr("Rückmeldung (")} {lang})
              <textarea
                value={r.quote[lang]}
                rows={4}
                onChange={(e) =>
                  update((d) => {
                    d.reviews[i].quote[lang] = e.target.value;
                  })
                }
              />
            </label>
            <label className="check-label">
              <input
                type="checkbox"
                checked={r.approved}
                onChange={(e) =>
                  update((d) => {
                    d.reviews[i].approved = e.target.checked;
                  })
                }
              />{" "} {tr("Freigabe und Einwilligung liegen vor")} </label>
            <AdminButton
              variant="danger"
              onClick={() => {
                if (confirm(tr("Kundenstimme entfernen?")))
                  update((d) => {
                    d.reviews.splice(i, 1);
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
