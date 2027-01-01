import { ADMIN_LANGUAGES } from "./types";

import { ADMIN_LANGUAGE_LABELS } from "./config";

import { useAdminLanguage } from "./AdminLanguageProvider";

import styles from "./AdminLanguageSwitcher.module.css";

export function AdminLanguageSwitcher() {
  const { language, setLanguage, t } = useAdminLanguage();

  return (
    <div
      className={styles.switcher}
      role="group"
      aria-label={t("app.language")}
    >
      {ADMIN_LANGUAGES.map((item) => (
        <button
          key={item}
          type="button"
          className={[styles.button, language === item ? styles.active : ""]
            .filter(Boolean)
            .join(" ")}
          aria-pressed={language === item}
          aria-label={ADMIN_LANGUAGE_LABELS[item]}
          title={ADMIN_LANGUAGE_LABELS[item]}
          lang={item}
          onClick={() => setLanguage(item)}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
