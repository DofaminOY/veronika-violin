import { useStudioText } from "../i18n/studioText";
import styles from "./MediaManager.module.css";
import { useRef } from "react";
import { ChevronUp, ChevronDown, Trash2, GripVertical } from "lucide-react";
import {
  mediaUrl,
  local,
  type Language,
  type MediaItem,
} from "../../../../../shared/contentModel";

interface Props {
  visible: MediaItem[];
  marked: ReadonlySet<string>;
  busy: boolean;
  toggleMarked: (id: string, checked: boolean) => void;
  canReorder: boolean;
  emptySearch: boolean;
  lang: Language;
  selected: string | null;
  setSelected: (id: string) => void;
  reorder: (from: string, to: string) => void;
  remove: (id: string) => void;
}
export function MediaGrid({
  visible,
  marked,
  busy,
  toggleMarked,
  canReorder,
  emptySearch,
  lang,
  selected,
  setSelected,
  reorder,
  remove,
}: Props) {
  const { tr } = useStudioText();
  const draggable = useRef<string | null>(null);
  return (
    <>
      <div className={styles["studio-media-grid"]}>
        {visible.map((m, i) => (
          <article
            key={m.id}
            className={
              styles["studio-media-card"] +
              " " +
              (selected === m.id ? "selected" : "") +
              (marked.has(m.id) ? " " + styles["marked-card"] : "")
            }
            draggable={canReorder}
            onDragStart={() => {
              if (canReorder) draggable.current = m.id;
            }}
            onDragEnd={() => {
              draggable.current = null;
            }}
            onDragOver={(e) => {
              if (canReorder) e.preventDefault();
            }}
            onDrop={(e) => {
              e.preventDefault();
              if (canReorder && draggable.current)
                reorder(draggable.current, m.id);
              draggable.current = null;
            }}
          >
            <label className={styles["card-check"]}>
              <input
                type="checkbox"
                checked={marked.has(m.id)}
                disabled={busy}
                onChange={(e) => toggleMarked(m.id, e.target.checked)}
              />
              <span>
                {tr("media.selectItem")}
                <span className={styles["sr-only"]}>
                  {" "}
                  {local(m.title, lang)}
                </span>
              </span>
            </label>
            {m.kind === "image" ? (
              <button
                type="button"
                className={styles["media-select"]}
                onClick={() => setSelected(m.id)}
              >
                <img
                  src={mediaUrl(m.id)}
                  alt={local(m.alt, lang) || local(m.title, lang)}
                  loading="lazy"
                />
              </button>
            ) : m.kind === "video" ? (
              <video
                className={styles["card-video"]}
                src={mediaUrl(m.id)}
                poster={m.posterId ? mediaUrl(m.posterId) : undefined}
                controls
                preload="none"
                playsInline
                aria-label={local(m.title, lang)}
              />
            ) : (
              <div className={styles["card-audio"]}>
                <span>{tr("media.audio")}</span>
                <audio
                  src={mediaUrl(m.id)}
                  controls
                  preload="none"
                  aria-label={local(m.title, lang)}
                />
              </div>
            )}
            <div className={styles["media-card-title"]}>
              {canReorder && <GripVertical size={17} aria-hidden="true" />}
              <span>{local(m.title, lang) || tr("Ohne Titel")}</span>
              <span className={styles["kind-label"]}>
                {tr("media.kind." + m.kind)}
              </span>
            </div>
            {m.kind !== "audio" && (
              <div className={styles["card-meta"]}>
                <span className={m.galleryHidden ? styles["hidden-label"] : ""}>
                  {tr(m.galleryHidden ? "media.hidden" : "media.visible")}
                </span>
                {m.album && <span>{m.album}</span>}
              </div>
            )}
            <div className={styles["media-card-actions"]}>
              <button
                title={tr("Nach oben")}
                onClick={() => {
                  if (i > 0) reorder(m.id, visible[i - 1].id);
                }}
                disabled={!canReorder || i === 0}
              >
                <ChevronUp size={18} />
              </button>
              <button
                title={tr("Nach unten")}
                onClick={() => {
                  if (i < visible.length - 1) reorder(m.id, visible[i + 1].id);
                }}
                disabled={!canReorder || i === visible.length - 1}
              >
                <ChevronDown size={18} />
              </button>
              <button onClick={() => setSelected(m.id)}>
                {" "}
                {tr("Bearbeiten")}{" "}
              </button>
              <button
                className={styles["danger-text"]}
                title={tr("Entfernen")}
                disabled={busy}
                onClick={() => remove(m.id)}
              >
                <Trash2 size={17} />
              </button>
            </div>
          </article>
        ))}
      </div>
      {!visible.length && (
        <p className="empty-note">
          {" "}
          {tr(
            emptySearch
              ? "media.noResults"
              : "Noch keine Medien. Laden Sie eigene Fotos, Videos oder Audio hoch.",
          )}{" "}
        </p>
      )}
    </>
  );
}
