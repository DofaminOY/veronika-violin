import styles from "./CTA.module.css";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { usePublic } from "../../hooks/usePublic";

export function CTA() {
  const { t, href } = usePublic();
  return (
    <section className={"section " + styles["callout"]}>
      <div className="container centered">
        <span className="eyebrow">{t("contactKicker")}</span>
        <h2>{t("contactTitle")}</h2>
        <p>{t("contactBody")}</p>
        <Link to={href("contact")} className="button gold">
          {t("availabilityCTA")} <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}
