import styles from "./ServiceCards.module.css";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { findMedia, services, serviceKey } from "../../../../shared/contentModel";
import { PhotoMedia } from "../../components/media/PhotoMedia";
import { usePublic } from "../../hooks/usePublic";

export function ServiceCards() {
  const { doc, lang, t, href } = usePublic();
  return (
    <div className="service-grid">
      {services.map((s) => (
        <article className={styles["service-card"]} key={s}>
          <div className={styles["service-image"]}>
            <PhotoMedia
              doc={doc}
              lang={lang}
              item={findMedia(doc, doc.slots[s])}
            />
            <Link
              className={styles["card-link"]}
              to={href("services/" + s)}
              aria-label={t(serviceKey(s, "Title"))}
            >
              <ArrowUpRight size={20} />
            </Link>
          </div>
          <Link className={styles["service-info"]} to={href("services/" + s)}>
            <h3>{t(serviceKey(s, "Title"))}</h3>
            <span>{t(serviceKey(s, "Sub"))}</span>
          </Link>
        </article>
      ))}
    </div>
  );
}
