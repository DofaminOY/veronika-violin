import { useStudioText } from "../i18n/studioText";
import styles from "./ContentEditor.module.css";
import { useState } from "react";
import {
  copyGroups,
  copyKeys,
  defaultCopy,
  type Language,
} from "../../../../../shared/contentModel";
import { useDraft } from "../hooks/useDraft";
import { PageTitle } from "../ui/PageTitle";
import { Panel } from "../ui/Panel";
import { LanguageTabs } from "../ui/LanguageTabs";
import { fieldLabel } from "../i18n/fieldLabels";

const previousCopy = {
  "aboutBody": {
    "de": "Veronika ist Violinistin aus Bremen. Klassische Violine und elektrische Klänge begleiten besondere Momente.",
    "en": "Veronika is a violinist based in Bremen. Classical violin and electric sounds accompany special moments.",
    "ru": "Вероника — скрипачка из Бремена. Классическая скрипка и электрическое звучание сопровождают особые моменты."
  },
  "aboutBio": {
    "de": "",
    "en": "",
    "ru": ""
  },
  "speciality": {
    "de": "KLASSISCHE VIOLINE  /  YAMAHA SILENT  /  LED-SHOW  /  VIOLIN + DJ",
    "en": "CLASSICAL VIOLIN  /  YAMAHA SILENT  /  LED SHOW  /  VIOLIN + DJ",
    "ru": "КЛАССИЧЕСКАЯ СКРИПКА  /  YAMAHA SILENT  /  LED-ШОУ  /  VIOLIN + DJ"
  },
  "electricSub": {
    "de": "Yamaha Silent · LED-Show",
    "en": "Yamaha Silent · LED show",
    "ru": "Yamaha Silent · LED-шоу"
  },
  "electricDesc": {
    "de": "Elektrische Violine, moderne Arrangements und Lichtakzente. Technik und musikalischer Rahmen werden vorab abgestimmt.",
    "en": "Electric violin, modern arrangements and light accents. Technical and musical requirements are agreed in advance.",
    "ru": "Электроскрипка, современные аранжировки и световые акценты. Технические и музыкальные детали согласуются заранее."
  },
  "weddingsDesc": {
    "de": "Musik für den besonderen Moment: vom Einzug bis zum Abendempfang. Das Repertoire wird gemeinsam abgestimmt.",
    "en": "Music for your special moment, from the entrance to the evening reception. Let's agree on the repertoire together.",
    "ru": "Музыка для особого момента: от выхода до вечернего приёма. Репертуар согласуем вместе."
  },
  "corporateDesc": {
    "de": "Stilvolle musikalische Begleitung für Empfang oder Bühnenprogramm. Der Ablauf wird passend zur Veranstaltung geplant.",
    "en": "Sophisticated music for receptions or stage programmes, planned around your event.",
    "ru": "Стильное музыкальное сопровождение приёмов и сценических программ, подобранное под ваше мероприятие."
  },
  "privateDesc": {
    "de": "Live-Musik für persönliche Feiern und besondere Begegnungen. Wir besprechen Ihre Wünsche und den passenden Rahmen.",
    "en": "Live music for intimate celebrations and special gatherings. Let's discuss your wishes and the right atmosphere.",
    "ru": "Живая музыка для личных торжеств и особых встреч. Обсудим ваши пожелания и подходящий формат."
  },
  "violin-djDesc": {
    "de": "Live-Violine im Zusammenspiel mit einem DJ. Das Format und die technischen Voraussetzungen werden gemeinsam vereinbart.",
    "en": "Live violin alongside a DJ. The format and technical requirements are agreed together.",
    "ru": "Живая скрипка вместе с DJ. Формат и технические условия согласуются совместно."
  },
  "repertoireBody": {
    "de": "Musikwünsche und das Repertoire stimmen wir individuell ab.",
    "en": "Song requests and repertoire are agreed individually.",
    "ru": "Музыкальные пожелания и репертуар согласуются индивидуально."
  }
} as const;

export function ContentEditor({ seo = false }: { seo?: boolean }) {
  const { tr, language: adminLanguage } = useStudioText();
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
      (k.toLowerCase().includes(q.toLowerCase()) || fieldLabel(k, adminLanguage).toLowerCase().includes(q.toLowerCase()) ||
        draft.copy[lang][k].toLowerCase().includes(q.toLowerCase())),
  );
  return (
    <>
      <PageTitle
        title={seo ? tr("SEO & Sprachen") : tr("Website-Inhalte")}
        desc={tr("Sprachversionen separat pflegen · Änderungen bleiben zunächst im Entwurf.")}
      />
      <div className="studio-toolbar">
        <LanguageTabs lang={lang} setLang={setLang} />
        {!seo && <button type="button" className="button" onClick={() => {
          if (!window.confirm(tr("Neue Künstlertexte in allen Sprachen übernehmen? Nur unveränderte Standardtexte werden ersetzt."))) return;
          update(d => {
            for (const language of ["de", "en", "ru"] as const) {
              for (const key of Object.keys(previousCopy) as (keyof typeof previousCopy)[]) {
                if (d.copy[language][key] === previousCopy[key][language]) d.copy[language][key] = defaultCopy[language][key];
              }
            }
          });
        }}> {tr("Künstlertexte übernehmen")} </button>}
        <input
          className="search-input"
          placeholder={tr("Text suchen…")}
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
              {tr(g)}
            </button>
          ))}
        </div>
        <Panel title={q ? tr("Suchergebnisse") : tr(group)}>
          <div className="studio-form">
            {keys.map((k) => (
              <label key={k}>
                {fieldLabel(k, adminLanguage)} <small>{k}</small>
                {draft.copy[lang][k].length > 70 ||
                /Body|Desc|Subtitle|Title|Consent/.test(k) ? (
                  <textarea
                    rows={k === "legalBody" || k === "privacyBody" || k === "aboutBio" ? 12 : 3}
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
        <Panel title={tr("Social Preview & Rechtliches")}>
          <div className="studio-form">
            <label> {tr("Open Graph Bild")} <select
                value={draft.ogImage || ""}
                onChange={(e) =>
                  update((d) => {
                    d.ogImage = e.target.value || null;
                  })
                }
              >
                <option value=""> {tr("Kein Bild")} </option>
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
              />{" "} {tr("Impressum und Datenschutz in DE, EN und RU sind rechtlich geprüft.")} </label>
            <p className="muted"> {tr("Canonical URLs, hreflang, SSR und Sitemap werden automatisch aus den Sprachrouten erzeugt.")} </p>
          </div>
        </Panel>
      )}
    </>
  );
}
