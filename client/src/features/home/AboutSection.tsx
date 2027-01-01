import styles from "./AboutSection.module.css";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { findMedia } from "../../../../shared/contentModel";
import { PhotoMedia } from "../../components/media/PhotoMedia";
import { usePublic } from "../../hooks/usePublic";
import { SectionHead } from "../../components/ui/SectionHead";

export function AboutSection() {
  const { t, doc, lang, href } = usePublic();
  return (
    <section className="section cream reveal">
      <div className="container about-grid">
        <div className="portrait">
          <PhotoMedia
            doc={doc}
            lang={lang}
            item={findMedia(doc, doc.slots.about)}
          />
          <span className={styles["portrait-caption"]}>VERONIKA VIOLIN</span>
        </div>
        <div className={styles["about-copy"]}>
          <SectionHead label={t("aboutKicker")} title={t("aboutTitle")} />
          <p>{t("aboutBody")}</p>
          <Link className="text-link" to={href("about")}>
            {t("navAbout")} <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
