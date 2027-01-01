import styles from "./Gallery.module.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  local,
  services,
  categories,
  serviceKey,
  type CopyKey,
} from "../../../shared/contentModel";
import { galleryMedia } from "../../../shared/mediaLibrary";
import { Media } from "../components/media/Media";
import { Placeholder } from "../components/media/Placeholder";
import { PhotoMedia } from "../components/media/PhotoMedia";
import { usePublic } from "../hooks/usePublic";
import { Intro } from "../components/ui/Intro";
import { CTA } from "../components/ui/CTA";

export function Gallery({ kind }: { kind: "image" | "video" }) {
  const { t, doc, lang, href } = usePublic();
  const [filter, setFilter] = useState("all");
  const [album, setAlbum] = useState<string | undefined>();
  const albumText = {
    de: { label: "Album", all: "Alle Alben", none: "Ohne Album" },
    en: { label: "Album", all: "All albums", none: "Without album" },
    ru: { label: "Альбом", all: "Все альбомы", none: "Без альбома" },
  }[lang];
  useEffect(() => {
    setFilter("all");
    setAlbum(undefined);
  }, [kind]);
  const available = galleryMedia(doc.media, kind, filter);
  const albumNames = [
    ...new Set(
      available.map((m) => m.album).filter((name): name is string => !!name),
    ),
  ].sort((a, b) => a.localeCompare(b, lang));
  const activeAlbum =
    (album === "" && available.some((m) => !m.album)) ||
    albumNames.includes(album || "")
      ? album
      : undefined;
  const items = galleryMedia(doc.media, kind, filter, activeAlbum);
  const filters = [...new Set([...services, ...categories])];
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
              aria-pressed={filter === "all"}
              onClick={() => {
                setFilter("all");
                setAlbum(undefined);
              }}
            >
              {t("all")}
            </button>
            {filters.map((s) => (
              <button
                className={filter === s ? "active" : ""}
                aria-pressed={filter === s}
                onClick={() => {
                  setFilter(s);
                  setAlbum(undefined);
                }}
                key={s}
              >
                {t(
                  services.includes(s as (typeof services)[number])
                    ? serviceKey(s as (typeof services)[number], "Title")
                    : (("category_" + s) as CopyKey),
                )}
              </button>
            ))}
          </div>
          {albumNames.length > 0 && (
            <div className={styles["album-filter"]}>
              <label>
                {albumText.label}
                <select
                  value={
                    activeAlbum === undefined
                      ? "__all__"
                      : "album:" + activeAlbum
                  }
                  onChange={(e) =>
                    setAlbum(
                      e.target.value === "__all__"
                        ? undefined
                        : e.target.value.slice(6),
                    )
                  }
                >
                  <option value="__all__">{albumText.all}</option>
                  {available.some((m) => !m.album) && (
                    <option value="album:">{albumText.none}</option>
                  )}
                  {albumNames.map((name) => (
                    <option value={"album:" + name} key={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}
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
