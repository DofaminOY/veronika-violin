import styles from "./AudioPlayer.module.css";
import { useEffect, useRef, useState } from "react";
import {
  mediaUrl,
  local,
  type Language,
  type MediaItem,
} from "../../../../shared/contentModel";

export function AudioPlayer({
  item,
  lang,
}: {
  item: MediaItem;
  lang: Language;
}) {
  const ref = useRef<HTMLAudioElement>(null),
    bars = useRef<HTMLDivElement>(null),
    audioCtx = useRef<AudioContext | null>(null),
    analyser = useRef<AnalyserNode | null>(null),
    animation = useRef(0);
  const [playing, setPlaying] = useState(false);
  const onPlay = async () => {
    setPlaying(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (!audioCtx.current) {
        const ctx = new AudioContext();
        audioCtx.current = ctx;
        const a = ctx.createAnalyser();
        a.fftSize = 64;
        analyser.current = a;
        const source = ctx.createMediaElementSource(ref.current!);
        source.connect(a);
        a.connect(ctx.destination);
      }
      await audioCtx.current.resume();
      const data = new Uint8Array(analyser.current!.frequencyBinCount);
      const elements = Array.from(
        bars.current?.children ?? [],
      ) as HTMLElement[];
      const render = () => {
        const a = analyser.current;
        if (
          !a ||
          !bars.current ||
          ref.current?.paused ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        a.getByteFrequencyData(data);
        elements.forEach(
          (el, i) =>
            ((el as HTMLElement).style.transform =
              "scaleY(" +
              Math.max(0.15, (data[i % data.length] || 0) / 255) +
              ")"),
        );
        animation.current = requestAnimationFrame(render);
      };
      cancelAnimationFrame(animation.current);
      render();
    } catch {
      /* native audio playback remains available */
    }
  };
  const stop = () => {
    setPlaying(false);
    cancelAnimationFrame(animation.current);
  };
  useEffect(
    () => () => {
      cancelAnimationFrame(animation.current);
      void audioCtx.current?.close();
    },
    [],
  );
  return (
    <div className={styles["audio-player"]}>
      <div
        className={styles["waveform"] + " " + (playing ? "playing" : "")}
        ref={bars}
        aria-hidden="true"
      >
        {Array.from({ length: 32 }, (_, i) => (
          <i key={i} style={{ height: 12 + ((i * 17) % 30) + "px" }} />
        ))}
      </div>
      <audio
        ref={ref}
        controls
        preload="none"
        crossOrigin="anonymous"
        src={mediaUrl(item.id)}
        onPlay={onPlay}
        onPause={stop}
        onEnded={stop}
        aria-label={local(item.title, lang)}
      />
    </div>
  );
}
