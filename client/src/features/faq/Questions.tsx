import styles from "./Questions.module.css";
import { type CopyKey } from "../../../../shared/contentModel";
import { usePublic } from "../../hooks/usePublic";

export function Questions() {
  const { t } = usePublic();
  return (
    <div className={styles["questions"]}>
      {[1, 2, 3].map((i) => (
        <details key={i}>
          <summary>
            {t(("faq" + i + "Q") as CopyKey)}
            <span aria-hidden="true">+</span>
          </summary>
          <p>{t(("faq" + i + "A") as CopyKey)}</p>
        </details>
      ))}
    </div>
  );
}
