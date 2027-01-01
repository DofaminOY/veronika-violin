import { useEffect, useState } from "react";
import {
  findMedia,
  mediaUrl,
  local,
  text,
  type SiteDocument,
  type Language,
  type MediaItem,
} from "../../../../shared/contentModel";
import { Placeholder } from "./Placeholder";
import { AudioPlayer } from "./AudioPlayer";
import { mediaStyles } from "./mediaStyles";

export function Media({
  doc,
  item,
  lang,
  placeholder,
  hero = false,
  className = "",
}: {
  doc: SiteDocument;
  item?: MediaItem;
  lang: Language;
  placeholder?: string;
  hero?: boolean;
  className?: string;
}) {
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(q.matches);
    update();
    q.addEventListener("change", update);
    return () => q.removeEventListener("change", update);
  }, []);
  if (!item)
    return (
      <Placeholder
        kind={
          placeholder === text(doc, lang, "videoPlaceholder")
            ? "video"
            : "image"
        }
        label={placeholder || text(doc, lang, "photoPlaceholder")}
        className={className}
      />
    );
  if (item.kind === "video") {
    const poster = findMedia(doc, item.posterId);
    return (
      <video
        className={"media responsive-media " + className}
        style={mediaStyles(item)}
        src={mediaUrl(item.id)}
        poster={poster ? mediaUrl(poster.id) : undefined}
        controls={!hero || reduced}
        muted={hero}
        autoPlay={hero && !reduced}
        loop={hero && !reduced}
        playsInline
        preload={hero ? "metadata" : "none"}
        aria-label={local(item.title, lang)}
      />
    );
  }
  if (item.kind === "audio") return <AudioPlayer item={item} lang={lang} />;
  return (
    <img
      className={"media responsive-media " + className}
      style={mediaStyles(item)}
      src={mediaUrl(item.id)}
      alt={local(item.alt, lang) || local(item.title, lang)}
      loading={hero ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={hero ? "high" : "auto"}
    />
  );
}
