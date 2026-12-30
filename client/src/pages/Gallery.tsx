import styles from "./Gallery.module.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { local, services, serviceKey } from "../../../shared/content";
import { Media } from "../components/media/Media";
import { Placeholder } from "../components/media/Placeholder";
import { PhotoMedia } from "../components/media/PhotoMedia";
import { usePublic } from "../hooks/usePublic";
import { Intro } from "../components/ui/Intro";
import { CTA } from "../components/ui/CTA";

export function Gallery({ kind }: { kind: "image" | "video" }) {
  const { t, doc, lang, href } = usePublic();
  const [filter, setFilter] = useState("all");
  useEffect(() => {
    setFilter("all");
  }, [kind]);
  const items = doc.media.filter(
    (m) => m.kind === kind && (filter === "all" || m.category === filter),
  );
  return (
    <>
      <Intro
        label={kind === "image" ? t("navPhotos") : t("showreelKicker")}
        title={kind === "image" ? t("galleryTitle") : t("showreelTitle")}
        description={t("galleryBody")}
      />
      <section className="section inner-section">
        <div className="container">
          <div className={styles["gallery-tabs"]}>
            <Link
              className={kind === "image" ? "active" : ""}
              to={href("gallery/photos")}
            >
              {t("navPhotos")}
            </Link>
            <Link
              className={kind === "video" ? "active" : ""}
              to={href("gallery/videos")}
            >
              {t("navVideos")}
            </Link>
          </div>
          <div className="filters">
            <button
              className={filter === "all" ? "active" : ""}
              onClick={() => setFilter("all")}
            >
              {t("all")}
            </button>
            {services.map((s) => (
              <button
                className={filter === s ? "active" : ""}
                onClick={() => setFilter(s)}
                key={s}
              >
                {t(serviceKey(s, "Title"))}
              </button>
            ))}
          </div>
          {items.length ? (
            <div
              className={
                "gallery-grid " + (kind === "video" ? "video-grid" : "")
              }
            >
              {items.map((m) => (
                <figure key={m.id}>
                  {kind === "image" ? (
                    <PhotoMedia
                      className="gallery-image"
                      doc={doc}
                      item={m}
                      lang={lang}
                      group={items}
                    />
                  ) : (
                    <div className="gallery-image">
                      <Media doc={doc} item={m} lang={lang} />
                    </div>
                  )}
                  <figcaption>{local(m.title, lang)}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <>
              <div
                className={
                  "gallery-grid " + (kind === "video" ? "video-grid" : "")
                }
              >
                {Array.from({ length: kind === "image" ? 3 : 2 }, (_, i) => (
                  <Placeholder
                    key={i}
                    label={
                      kind === "image"
                        ? t("photoPlaceholder")
                        : t("videoPlaceholder")
                    }
                    kind={kind}
                  />
                ))}
              </div>
              <p className="empty-note">
                {t(kind === "image" ? "photosEmpty" : "videosEmpty")}
              </p>
            </>
          )}
        </div>
      </section>
      <CTA />
    </>
  );
}
