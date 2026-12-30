import styles from "./MediaManager.module.css";
import { useRef } from "react";
import { ChevronUp, ChevronDown, Trash2, GripVertical } from "lucide-react";
import {
  mediaUrl,
  local,
  type Language,
  type MediaItem,
} from "../../../../../shared/content";
import { Placeholder } from "../../../components/media/Placeholder";
interface Props {
  visible: MediaItem[];
  lang: Language;
  selected: string | null;
  setSelected: (id: string) => void;
  reorder: (from: string, to: string) => void;
  remove: (id: string) => void;
}
export function MediaGrid({
  visible,
  lang,
  selected,
  setSelected,
  reorder,
  remove,
}: Props) {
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
              (selected === m.id ? "selected" : "")
            }
            draggable
            onDragStart={() => {
              draggable.current = m.id;
            }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              if (draggable.current) reorder(draggable.current, m.id);
              draggable.current = null;
            }}
          >
            <button
              className={styles["media-select"]}
              onClick={() => setSelected(m.id)}
            >
              {m.kind === "image" ? (
                <img
                  src={mediaUrl(m.id)}
                  alt={local(m.title, lang)}
                  loading="lazy"
                />
              ) : (
                <Placeholder kind={m.kind} label={m.kind.toUpperCase()} />
              )}
            </button>
            <div className={styles["media-card-title"]}>
              <GripVertical size={17} />
              <span>{local(m.title, lang) || "Ohne Titel"}</span>
              <span className={styles["kind-label"]}>{m.kind}</span>
            </div>
            <div className={styles["media-card-actions"]}>
              <button
                title="Nach oben"
                onClick={() => {
                  if (i > 0) reorder(m.id, visible[i - 1].id);
                }}
                disabled={i === 0}
              >
                <ChevronUp size={18} />
              </button>
              <button
                title="Nach unten"
                onClick={() => {
                  if (i < visible.length - 1) reorder(m.id, visible[i + 1].id);
                }}
                disabled={i === visible.length - 1}
              >
                <ChevronDown size={18} />
              </button>
              <button onClick={() => setSelected(m.id)}>Bearbeiten</button>
              <button
                className={styles["danger-text"]}
                title="Entfernen"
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
          Noch keine Medien. Laden Sie eigene Fotos, Videos oder Audio hoch.
        </p>
      )}
    </>
  );
}
