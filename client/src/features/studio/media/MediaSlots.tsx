import { defaultCopy } from "../../../../../shared/contentModel";
import { useStudioText } from "../i18n/studioText";
import {
  local,
  services,
  slotNames,
  serviceKey,
  type SiteDocument,
  type Language,
} from "../../../../../shared/contentModel";
import type { Update } from "../hooks/useDraft";
import { Panel } from "../ui/Panel";
export function MediaSlots({
  draft,
  lang,
  update,
}: {
  draft: SiteDocument;
  lang: Language;
  update: Update;
}) {
  const { tr, language: adminLanguage } = useStudioText();
  return (
    <Panel title={tr("Medien auf der Website platzieren")}>
      <p className="muted"> {tr("Weisen Sie eigene Bilder oder Videos den vorgesehenen Bereichen zu. Ohne Zuordnung bleibt der Platzhalter sichtbar.")} </p>
      <div className="studio-grid">
        <div className="studio-form">
          {slotNames.slice(0, 3).map((s) => (
            <label key={s}>
              {s === "hero"
                ? tr("Hauptmedium (Hero)")
                : s === "about"
                  ? tr("Porträt")
                  : tr("Showreel")}
              <select
                value={draft.slots[s] || ""}
                onChange={(e) =>
                  update((d) => {
                    d.slots[s] = e.target.value || null;
                  })
                }
              >
                <option value=""> {tr("Platzhalter")} </option>
                {draft.media
                  .filter(
                    (m) =>
                      m.kind === "image" ||
                      (s !== "about" && m.kind === "video"),
                  )
                  .map((m) => (
                    <option key={m.id} value={m.id}>
                      {local(m.title, lang)}
                    </option>
                  ))}
              </select>
            </label>
          ))}
        </div>
        <div className="studio-form">
          {services.map((s) => (
            <label key={s}>
              {defaultCopy[adminLanguage][serviceKey(s, "Title")]}
              <select
                value={draft.slots[s] || ""}
                onChange={(e) =>
                  update((d) => {
                    d.slots[s] = e.target.value || null;
                  })
                }
              >
                <option value=""> {tr("Platzhalter")} </option>
                {draft.media
                  .filter((m) => m.kind === "image")
                  .map((m) => (
                    <option key={m.id} value={m.id}>
                      {local(m.title, lang)}
                    </option>
                  ))}
              </select>
            </label>
          ))}
        </div>
      </div>
    </Panel>
  );
}
