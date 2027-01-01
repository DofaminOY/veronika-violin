import styles from "./PhotoViewer.module.css";
import { useEffect, useMemo, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Captions from "yet-another-react-lightbox/plugins/captions";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/counter.css";
import "yet-another-react-lightbox/plugins/captions.css";
import {
  local,
  mediaUrl,
  type Language,
  type MediaItem,
} from "../../../../shared/contentModel";

const labels = {
  de: {
    Previous: "Vorheriges Foto",
    Next: "Nächstes Foto",
    Close: "Schließen",
    Slide: "Foto",
    Carousel: "Galerie",
    Lightbox: "Fotoansicht",
    "Photo gallery": "Fotogalerie",
    "{index} of {total}": "{index} von {total}",
    "Zoom in": "Vergrößern",
    "Zoom out": "Verkleinern",
    Caption: "Bildbeschreibung",
  },
  en: {
    Previous: "Previous photo",
    Next: "Next photo",
    Close: "Close",
    Slide: "Photo",
    Carousel: "Gallery",
    Lightbox: "Photo viewer",
    "Photo gallery": "Photo gallery",
    "{index} of {total}": "{index} of {total}",
    "Zoom in": "Zoom in",
    "Zoom out": "Zoom out",
    Caption: "Caption",
  },
  ru: {
    Previous: "Предыдущее фото",
    Next: "Следующее фото",
    Close: "Закрыть",
    Slide: "Фото",
    Carousel: "Галерея",
    Lightbox: "Просмотр фото",
    "Photo gallery": "Фотогалерея",
    "{index} of {total}": "{index} из {total}",
    "Zoom in": "Увеличить",
    "Zoom out": "Уменьшить",
    Caption: "Подпись",
  },
};
const tip = {
  de: "Wischen · Doppeltippen · Mit zwei Fingern zoomen",
  en: "Swipe · Double tap · Pinch to zoom",
  ru: "Листайте · Двойное касание · Масштаб двумя пальцами",
};
export default function PhotoViewer({
  items,
  index,
  lang,
  onClose,
}: {
  items: MediaItem[];
  index: number;
  lang: Language;
  onClose: () => void;
}) {
  const [open, setOpen] = useState(true),
    [reduced, setReduced] = useState(false);
  const slides = useMemo(
    () =>
      items.map((m) => ({
        src: mediaUrl(m.id),
        alt: local(m.alt, lang) || local(m.title, lang),
        description: local(m.title, lang),
      })),
    [items, lang],
  );
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(q.matches);
    update();
    q.addEventListener("change", update);
    return () => q.removeEventListener("change", update);
  }, []);
  return (
    <Lightbox
      open={open}
      close={() => setOpen(false)}
      index={index}
      slides={slides}
      plugins={[Zoom, Counter, Captions]}
      labels={labels[lang]}
      className={styles["vv-photo-lightbox"]}
      carousel={{
        finite: true,
        preload: 1,
        imageFit: "contain",
        padding: "5%",
        spacing: "12%",
      }}
      controller={{
        aria: true,
        closeOnBackdropClick: true,
        closeOnPullDown: false,
        closeOnPullUp: false,
        closeOnEscape: true,
      }}
      animation={
        reduced
          ? { fade: 0, swipe: 0, navigation: 0, zoom: 0 }
          : { fade: 220, swipe: 260, navigation: 220, zoom: 180 }
      }
      zoom={{
        scrollToZoom: true,
        maxZoomPixelRatio: 2,
        zoomInMultiplier: 1.75,
        doubleClickMaxStops: 2,
      }}
      captions={{ descriptionTextAlign: "center", descriptionMaxLines: 2 }}
      render={{
        slideFooter: () => (
          <div className={styles["vv-lightbox-tip"]}>{tip[lang]}</div>
        ),
      }}
      on={{ exited: onClose }}
    />
  );
}
