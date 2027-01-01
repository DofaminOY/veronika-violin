import { useStudioText } from "../i18n/studioText";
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
  const { tr, language: adminLanguage } = useStudioText();
  const [device, setDevice] = useState<MediaDevice>("mobile");
  const [shape, setShape] = useState<"hero" | "gallery" | "portrait">("hero");
  const f = framingFor(item, device);
  const change = (v: Partial<MediaFraming>) => onChange(device, { ...f, ...v });
  return (
    <section
      className={styles["framing-editor"]}
      aria-label={tr("Responsiver Bildausschnitt")}
    >
      <header className={styles["framing-heading"]}>
        <div>
          <h3> {tr("Responsiver Bildausschnitt")} </h3>
          <p className="muted"> {tr("Je Gerät getrennt einstellen, ohne die Originaldatei zu verändern.")} </p>
        </div>
      </header>
      <div className={styles["device-tabs"]} role="group" aria-label={tr("Gerät")}>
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
                {tr(devices[d].label)}
                <small>{devices[d].detail}</small>
              </span>
            </button>
          );
        })}
      </div>
      <div className={styles["framing-controls"]}>
        <div className={styles["framing-stage"]}>
          <div className={styles["framing-preview-head"]}>
            <span> {tr("Vorschau ·")} {tr(devices[device].label)}</span>
            <select
              aria-label={tr("Vorschauformat")}
              value={shape}
              onChange={(e) => setShape(e.target.value as typeof shape)}
            >
              <option value="hero"> {tr("Hero")} </option>
              <option value="gallery"> {tr("Galerie")} </option>
              <option value="portrait"> {tr("Porträt")} </option>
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
          <label> {tr("Bild anpassen")} <select
              aria-label={tr("Bild anpassen")}
              value={f.fit}
              onChange={(e) =>
                change({ fit: e.target.value as MediaFraming["fit"] })
              }
            >
              <option value="cover"> {tr("Rahmen ausfüllen (Cover)")} </option>
              <option value="contain"> {tr("Ganzes Bild zeigen (Contain)")} </option>
            </select>
          </label>
          <label> {tr("Horizontal")} <output>{f.x}%</output>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={f.x}
              onChange={(e) => change({ x: Number(e.target.value) })}
              aria-label={tr("Horizontaler Bildfokus")}
            />
          </label>
          <label> {tr("Vertikal")} <output>{f.y}%</output>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={f.y}
              onChange={(e) => change({ y: Number(e.target.value) })}
              aria-label={tr("Vertikaler Bildfokus")}
            />
          </label>
          <button
            type="button"
            className="admin-button secondary"
            onClick={() => onChange(device)}
          >
            <RotateCcw size={15} /> {tr("Gerät zurücksetzen")} </button>
          <p className="muted"> {tr("Die Bildvorschau zeigt ein Beispiel für den gewählten Bereich. Im Vollbild wird das ganze Foto angezeigt.")} </p>
        </div>
      </div>
    </section>
  );
}
