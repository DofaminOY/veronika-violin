import { useStudioText } from "../i18n/studioText";
import styles from "./Preview.module.css";
import { Save, Globe, ArrowUpRight } from "lucide-react";
import { useAppSelector } from "../../../store/store";
import {
  languages,
  languageNames,
  findMedia,
} from "../../../../../shared/content";
import { Media } from "../../../components/media/Media";
import { useDraft } from "../hooks/useDraft";
import { AdminButton } from "../ui/AdminButton";
import { PageTitle } from "../ui/PageTitle";
import { Panel } from "../ui/Panel";

export function Preview({
  save,
  publish,
}: {
  save: () => Promise<boolean>;
  publish: () => Promise<void>;
}) {
  const { tr, language: adminLanguage } = useStudioText();
  const { draft } = useDraft(),
    dirty = useAppSelector((s) => s.studio.dirty);
  return (
    <>
      <PageTitle
        title={tr("Vorschau & Veröffentlichung")}
        desc={tr("Entwurf prüfen, in allen Sprachen ansehen und erst dann freigeben.")}
      />
      <div className="studio-grid">
        <Panel title={tr("Hero-Vorschau")}>
          <div className="preview-media">
            <Media
              doc={draft}
              item={findMedia(draft, draft.slots.hero)}
              lang="de"
            />
          </div>
          <h2>{draft.copy.de.heroTitle}</h2>
          <p>{draft.copy.de.heroSubtitle}</p>
        </Panel>
        <Panel title={tr("Veröffentlichungsstatus")}>
          <div className="studio-form">
            <span className="status">
              {dirty ? tr("Ungespeicherte Änderungen") : tr("Entwurf gespeichert")}
            </span>
            <AdminButton onClick={() => void save()}>
              <Save size={17} /> {tr("Entwurf speichern")} </AdminButton>
            {languages.map((l) => (
              <a
                key={l}
                href={"/preview/" + l}
                target="_blank"
                rel="noreferrer"
                className={
                  "admin-button secondary " +
                  (dirty ? styles["disabled-link"] : "")
                }
                aria-disabled={dirty}
                onClick={(e) => {
                  if (dirty) e.preventDefault();
                }}
              >
                {languageNames[l]} {tr("ansehen")} <ArrowUpRight size={17} />
              </a>
            ))}
            <p className="muted"> {tr("Vorschau ist nur mit gültigem Studio-Login erreichbar. Das Anfrageformular sendet dort nichts.")} </p>
            <AdminButton onClick={() => void publish()}>
              <Globe size={17} /> {tr("Veröffentlichen")} </AdminButton>
          </div>
        </Panel>
      </div>
    </>
  );
}
