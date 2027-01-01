import styles from "./Hero.module.css";
import { Link } from "react-router-dom";
import { ArrowUpRight, Play } from "lucide-react";
import { findMedia } from "../../../../shared/contentModel";
import { PhotoMedia } from "../../components/media/PhotoMedia";
import { usePublic } from "../../hooks/usePublic";
export function Hero() {
  const { t, doc, lang, href } = usePublic();
  return (
    <>
      <section className="hero">
        <div className={styles["hero-inner"] + " container"}>
          <div className={styles["hero-copy"]}>
            <span className="eyebrow hero-label">
              <span className="gold-dot" />
              {t("heroKicker")}
            </span>
            <h1>{t("heroTitle")}</h1>
            <p>{t("heroSubtitle")}</p>
            <div className={styles["hero-actions"]}>
              <Link className="button gold" to={href("contact")}>
                {t("bookingCTA")} <ArrowUpRight size={18} />
              </Link>
              <Link className="button outline" to={href("gallery/videos")}>
                <Play size={17} />
                {t("showreelCTA")}
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <PhotoMedia
              doc={doc}
              lang={lang}
              item={findMedia(doc, doc.slots.hero)}
              placeholder={t("heroPlaceholder")}
              hero
            />
            <div className={styles["hero-frame"]} aria-hidden="true" />
          </div>
        </div>
        <div className={styles["hero-bottom"] + " container"}>
          <span>VERONIKA VIOLIN</span>
          <span className={styles["hero-line"]} />
          <span>{t("footerLocation")}</span>
        </div>
      </section>
      <div className={styles["speciality"]}>
        <div className="container">{t("speciality")}</div>
      </div>
    </>
  );
}
