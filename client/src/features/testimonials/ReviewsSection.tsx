import styles from "./ReviewsSection.module.css";
import { local } from "../../../../shared/contentModel";
import { usePublic } from "../../hooks/usePublic";
import { SectionHead } from "../../components/ui/SectionHead";

export function ReviewsSection() {
  const { t, doc, lang } = usePublic();
  const reviews = doc.reviews.filter((r) => r.approved && local(r.quote, lang));
  return (
    <section className="section reveal">
      <div className="container">
        <SectionHead
          center
          label={t("navTestimonials").toUpperCase()}
          title={t("testimonialsTitle")}
        />
        {reviews.length ? (
          <div className={styles["review-grid"]}>
            {reviews.map((r) => (
              <blockquote key={r.id}>
                <span className={styles["quote"]}>“</span>
                <p>{local(r.quote, lang)}</p>
                <cite>{r.author}</cite>
              </blockquote>
            ))}
          </div>
        ) : (
          <p className="empty-note">{t("testimonialsEmpty")}</p>
        )}
      </div>
    </section>
  );
}
