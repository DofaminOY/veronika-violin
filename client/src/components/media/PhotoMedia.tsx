import styles from "./PhotoMedia.module.css";
import {
  createContext,
  lazy,
  Suspense,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Maximize2 } from "lucide-react";
import {
  local,
  type MediaItem,
  type SiteDocument,
  type Language,
} from "../../../../shared/contentModel";
import { Media } from "./Media";
const Viewer = lazy(() => import("./PhotoViewer"));
type Selection = {
  items: MediaItem[];
  index: number;
  trigger: HTMLElement | null;
};
type OpenPhoto = (
  item: MediaItem,
  group?: MediaItem[],
  trigger?: HTMLElement,
) => void;
const PhotoContext = createContext<OpenPhoto | null>(null);
const strings = {
  de: {
    open: "Foto vergrößern",
    loading: "Fotoansicht wird geladen…",
    close: "Schließen",
  },
  en: {
    open: "Enlarge photo",
    loading: "Loading photo viewer…",
    close: "Close",
  },
  ru: {
    open: "Увеличить фото",
    loading: "Загрузка просмотра…",
    close: "Закрыть",
  },
};
export function PhotoViewerProvider({
  doc,
  lang,
  children,
}: {
  doc: SiteDocument;
  lang: Language;
  children: ReactNode;
}) {
  const [view, setView] = useState<Selection | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const openPhoto: OpenPhoto = (item, group, element) => {
    const items = (group || doc.media).filter(
      (m) => m.kind === "image" && (!m.galleryHidden || m.id === item.id),
    );
    const index = items.findIndex((m) => m.id === item.id);
    if (index < 0) return;
    trigger.current = element || null;
    setView({ items, index, trigger: element || null });
  };
  const close = () => {
    setView(null);
    const el = trigger.current;
    requestAnimationFrame(() => {
      if (el?.isConnected) el.focus({ preventScroll: true });
    });
  };
  return (
    <PhotoContext.Provider value={openPhoto}>
      {children}
      {view && (
        <Suspense
          fallback={
            <div className={styles["vv-photo-loading"]} role="status">
              {strings[lang].loading}
              <button type="button" onClick={close}>
                {strings[lang].close}
              </button>
            </div>
          }
        >
          <Viewer
            items={view.items}
            index={view.index}
            lang={lang}
            onClose={close}
          />
        </Suspense>
      )}
    </PhotoContext.Provider>
  );
}
export function PhotoMedia({
  doc,
  item,
  lang,
  placeholder,
  hero = false,
  className = "",
  group,
}: {
  doc: SiteDocument;
  item?: MediaItem;
  lang: Language;
  placeholder?: string;
  hero?: boolean;
  className?: string;
  group?: MediaItem[];
}) {
  const open = useContext(PhotoContext);
  if (!item || item.kind !== "image" || !open)
    return (
      <Media
        doc={doc}
        item={item}
        lang={lang}
        placeholder={placeholder}
        hero={hero}
        className={className}
      />
    );
  return (
    <button
      type="button"
      className={"media-zoom-trigger " + className}
      aria-haspopup="dialog"
      aria-label={
        strings[lang].open +
        (local(item.title, lang) ? ": " + local(item.title, lang) : "")
      }
      onClick={(e) => open(item, group, e.currentTarget)}
    >
      <Media doc={doc} item={item} lang={lang} hero={hero} />
      <span className={styles["media-zoom-icon"]} aria-hidden="true">
        <Maximize2 size={19} />
      </span>
    </button>
  );
}
