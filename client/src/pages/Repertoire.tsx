import styles from "./Repertoire.module.css";
import { useState } from "react";
import {
  local,
  findMedia,
  categories,
  type CopyKey,
} from "../../../shared/contentModel";
import { AudioPlayer } from "../components/media/AudioPlayer";
import { usePublic } from "../hooks/usePublic";
import { Intro } from "../components/ui/Intro";
import { CTA } from "../components/ui/CTA";

export function Repertoire() {
  const { t, doc, lang } = usePublic();
  const [filter, setFilter] = useState("all");
  const tracks = doc.repertoire.filter(
    (r) => filter === "all" || r.category === filter,
  );
  return (
    <>
      <Intro
        label={t("repertoireKicker")}
        title={t("repertoireTitle")}
        description={t("repertoireBody")}
      />
      <section className="section inner-section">
        <div className="container">
          <div className="filters">
            <button
              className={filter === "all" ? "active" : ""}
              aria-pressed={filter === "all"}
              onClick={() => setFilter("all")}
            >
              {t("all")}
            </button>
            {categories.map((c) => (
              <button
                key={c}
                className={filter === c ? "active" : ""}
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
              >
                {t(("category_" + c) as CopyKey)}
              </button>
            ))}
          </div>
          {tracks.length ? (
            <div className={styles["track-list"]}>
              {tracks.map((r) => {
                const m = findMedia(doc, r.mediaId);
                return (
                  <article className={styles["track"]} key={r.id}>
                    <div>
                      <h3>{local(r.title, lang)}</h3>
                      <small>{t(("category_" + r.category) as CopyKey)}</small>
                    </div>
                    {m?.kind === "audio" && (
                      <AudioPlayer item={m} lang={lang} />
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="empty-note">{t("repertoireEmpty")}</p>
          )}
        </div>
      </section>
      <CTA />
    </>
  );
}
