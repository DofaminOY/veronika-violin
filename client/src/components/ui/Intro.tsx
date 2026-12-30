import styles from "./Intro.module.css";

export function Intro({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <section className={styles["page-intro"] + " container"}>
      <span className="eyebrow">{label}</span>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
      <span className={styles["intro-rule"]} />
    </section>
  );
}
