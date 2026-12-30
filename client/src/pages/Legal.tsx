import styles from "./Legal.module.css";
import { usePublic } from "../hooks/usePublic";
import { Intro } from "../components/ui/Intro";

export function Legal({ type }: { type: "impressum" | "privacy" }) {
  const { t, doc, lang } = usePublic();
  return (
    <>
      <Intro
        label={t(type === "impressum" ? "navLegal" : "navPrivacy")}
        title={t(type === "impressum" ? "navLegal" : "navPrivacy")}
      />
      <section className="section inner-section">
        <div className="container narrow">
          <p className={styles["legal-body"]}>
            {t(type === "impressum" ? "legalBody" : "privacyBody")}
          </p>
        </div>
      </section>
    </>
  );
}
