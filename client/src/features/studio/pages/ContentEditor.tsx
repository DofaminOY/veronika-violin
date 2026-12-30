import styles from "./ContentEditor.module.css";
import { useState } from "react";
import {
  copyGroups,
  copyKeys,
  type Language,
} from "../../../../../shared/content";
import { useDraft } from "../hooks/useDraft";
import { PageTitle } from "../ui/PageTitle";
import { Panel } from "../ui/Panel";
import { LanguageTabs } from "../ui/LanguageTabs";
import { pretty } from "../utils/pretty";

export function ContentEditor({ seo = false }: { seo?: boolean }) {
  const { draft, update } = useDraft();
  const [lang, setLang] = useState<Language>("de"),
    [group, setGroup] = useState(seo ? "SEO" : "Hero"),
    [q, setQ] = useState("");
  const groups = seo ? ["SEO", "Footer & Legal"] : Object.keys(copyGroups);
  const keys = (q ? copyKeys : copyGroups[group] || []).filter(
    (k) =>
      (!seo ||
        copyGroups["SEO"].includes(k) ||
        copyGroups["Footer & Legal"].includes(k)) &&
      (k.toLowerCase().includes(q.toLowerCase()) ||
        draft.copy[lang][k].toLowerCase().includes(q.toLowerCase())),
  );
  return (
    <>
      <PageTitle
        title={seo ? "SEO & Sprachen" : "Website-Inhalte"}
        desc="Sprachversionen separat pflegen · Änderungen bleiben zunächst im Entwurf."
      />
      <div className="studio-toolbar">
        <LanguageTabs lang={lang} setLang={setLang} />
        <input
          className="search-input"
          placeholder="Text suchen…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      <div className={styles["editor-layout"]}>
        <div className={styles["editor-groups"]}>
          {groups.map((g) => (
            <button
              key={g}
              className={group === g ? "active" : ""}
              onClick={() => {
                setGroup(g);
                setQ("");
              }}
            >
              {g}
            </button>
          ))}
        </div>
        <Panel title={q ? "Suchergebnisse" : group}>
          <div className="studio-form">
            {keys.map((k) => (
              <label key={k}>
                {pretty(k)} <small>{k}</small>
                {draft.copy[lang][k].length > 70 ||
                /Body|Desc|Subtitle|Title|Consent/.test(k) ? (
                  <textarea
                    rows={k === "legalBody" || k === "privacyBody" ? 12 : 3}
                    value={draft.copy[lang][k]}
                    onChange={(e) =>
                      update((d) => {
                        d.copy[lang][k] = e.target.value;
                      })
                    }
                  />
                ) : (
                  <input
                    value={draft.copy[lang][k]}
                    onChange={(e) =>
                      update((d) => {
                        d.copy[lang][k] = e.target.value;
                      })
                    }
                  />
                )}
              </label>
            ))}
          </div>
        </Panel>
      </div>
      {seo && (
        <Panel title="Social Preview & Rechtliches">
          <div className="studio-form">
            <label>
              Open Graph Bild
              <select
                value={draft.ogImage || ""}
                onChange={(e) =>
                  update((d) => {
                    d.ogImage = e.target.value || null;
                  })
                }
              >
                <option value="">Kein Bild</option>
                {draft.media
                  .filter((m) => m.kind === "image")
                  .map((m) => (
                    <option value={m.id} key={m.id}>
                      {m.title.de}
                    </option>
                  ))}
              </select>
            </label>
            <label className="check-label">
              <input
                type="checkbox"
                checked={draft.legalReviewed}
                onChange={(e) =>
                  update((d) => {
                    d.legalReviewed = e.target.checked;
                  })
                }
              />{" "}
              Impressum und Datenschutz in DE, EN und RU sind rechtlich geprüft.
            </label>
            <p className="muted">
              Canonical URLs, hreflang, SSR und Sitemap werden automatisch aus
              den Sprachrouten erzeugt.
            </p>
          </div>
        </Panel>
      )}
    </>
  );
}
