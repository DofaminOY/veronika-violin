import styles from "./FramingEditor.module.css";
import { useState } from "react";
import { Monitor, Tablet, Smartphone, RotateCcw } from "lucide-react";
import {
  framingFor,
  mediaDevices,
  mediaUrl,
  local,
  type MediaDevice,
  type MediaFraming,
  type MediaItem,
  type Language,
} from "../../../../../shared/content";
const devices = {
  desktop: { label: "Desktop", icon: Monitor, detail: "≥ 1024 px" },
  tablet: { label: "Tablet", icon: Tablet, detail: "701–1023 px" },
  mobile: { label: "Smartphone", icon: Smartphone, detail: "≤ 700 px" },
};
export function FramingEditor({
  item,
  lang,
  onChange,
}: {
  item: MediaItem;
  lang: Language;
  onChange: (device: MediaDevice, value?: MediaFraming) => void;
}) {
  const [device, setDevice] = useState<MediaDevice>("mobile");
  const [shape, setShape] = useState<"hero" | "gallery" | "portrait">("hero");
  const f = framingFor(item, device);
  const change = (v: Partial<MediaFraming>) => onChange(device, { ...f, ...v });
  return (
    <section
      className={styles["framing-editor"]}
      aria-label="Responsiver Bildausschnitt"
    >
      <header className={styles["framing-heading"]}>
        <div>
          <h3>Responsiver Bildausschnitt</h3>
          <p className="muted">
            Je Gerät getrennt einstellen, ohne die Originaldatei zu verändern.
          </p>
        </div>
      </header>
      <div className={styles["device-tabs"]} role="group" aria-label="Gerät">
        {mediaDevices.map((d) => {
          const Icon = devices[d].icon;
          return (
            <button
              key={d}
              type="button"
              className={device === d ? "active" : ""}
              aria-pressed={device === d}
              onClick={() => setDevice(d)}
            >
              <Icon size={20} />
              <span>
                {devices[d].label}
                <small>{devices[d].detail}</small>
              </span>
            </button>
          );
        })}
      </div>
      <div className={styles["framing-controls"]}>
        <div className={styles["framing-stage"]}>
          <div className={styles["framing-preview-head"]}>
            <span>Vorschau · {devices[device].label}</span>
            <select
              aria-label="Vorschauformat"
              value={shape}
              onChange={(e) => setShape(e.target.value as typeof shape)}
            >
              <option value="hero">Hero</option>
              <option value="gallery">Galerie</option>
              <option value="portrait">Porträt</option>
            </select>
          </div>
          <div
            className={styles["framing-preview"] + " " + device + " " + shape}
          >
            {item.kind === "video" ? (
              <video
                src={mediaUrl(item.id)}
                controls
                muted
                playsInline
                preload="metadata"
                style={{
                  objectFit: f.fit,
                  objectPosition: f.x + "% " + f.y + "%",
                }}
              />
            ) : (
              <img
                src={mediaUrl(item.id)}
                alt={local(item.alt, lang) || local(item.title, lang)}
                style={{
                  objectFit: f.fit,
                  objectPosition: f.x + "% " + f.y + "%",
                }}
              />
            )}
          </div>
        </div>
        <div className={styles["framing-fields"] + " studio-form"}>
          <label>
            Bild anpassen
            <select
              aria-label="Bild anpassen"
              value={f.fit}
              onChange={(e) =>
                change({ fit: e.target.value as MediaFraming["fit"] })
              }
            >
              <option value="cover">Rahmen ausfüllen (Cover)</option>
              <option value="contain">Ganzes Bild zeigen (Contain)</option>
            </select>
          </label>
          <label>
            Horizontal <output>{f.x}%</output>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={f.x}
              onChange={(e) => change({ x: Number(e.target.value) })}
              aria-label="Horizontaler Bildfokus"
            />
          </label>
          <label>
            Vertikal <output>{f.y}%</output>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={f.y}
              onChange={(e) => change({ y: Number(e.target.value) })}
              aria-label="Vertikaler Bildfokus"
            />
          </label>
          <button
            type="button"
            className="admin-button secondary"
            onClick={() => onChange(device)}
          >
            <RotateCcw size={15} /> Gerät zurücksetzen
          </button>
          <p className="muted">
            Die Bildvorschau zeigt ein Beispiel für den gewählten Bereich. Im
            Vollbild wird das ganze Foto angezeigt.
          </p>
        </div>
      </div>
    </section>
  );
}
