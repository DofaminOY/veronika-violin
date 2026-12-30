import styles from "./Footer.module.css";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { usePublic } from "../../hooks/usePublic";
import { Wordmark } from "./Wordmark";

export function Footer() {
  const { t, href } = usePublic();
  return (
    <footer className={styles["footer"]}>
      <div className="container">
        <div className={styles["footer-main"]}>
          <div>
            <Wordmark />
            <p>{t("footerTagline")}</p>
          </div>
          <div className={styles["footer-links"]}>
            <Link to={href("about")}>{t("navAbout")}</Link>
            <Link to={href("services")}>{t("navServices")}</Link>
            <Link to={href("gallery/photos")}>{t("navPhotos")}</Link>
            <Link to={href("gallery/videos")}>{t("navVideos")}</Link>
            <Link to={href("testimonials")}>{t("navTestimonials")}</Link>
            <Link to={href("faq")}>{t("navFAQ")}</Link>
          </div>
          <div>
            <p>{t("footerLocation")}</p>
            <Link className="text-link" to={href("contact")}>
              {t("bookingCTA")} <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className={styles["footer-bottom"]}>
          <span>© VERONIKA VIOLIN</span>
          <div>
            <Link to={href("impressum")}>{t("navLegal")}</Link>
            <Link to={href("privacy")}>{t("navPrivacy")}</Link>
            <Link to="/admin">{t("navAdmin")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
