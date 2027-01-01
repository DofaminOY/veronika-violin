import styles from "./PageHeader.module.css";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import {
  languages,
  languageNames,
  type CopyKey,
} from "../../../../shared/contentModel";
import { switchLanguage } from "../../../../shared/routes";
import { usePublic } from "../../hooks/usePublic";
import { Wordmark } from "./Wordmark";

export function PageHeader() {
  const { t, href, lang } = usePublic();
  const loc = useLocation(),
    [menu, setMenu] = useState(false),
    [drop, setDrop] = useState(false);
  useEffect(() => {
    setMenu(false);
    setDrop(false);
  }, [loc.pathname]);
  const names = {
    de: {
      open: "Menü öffnen",
      close: "Menü schließen",
      language: "Sprache auswählen",
      navigation: "Hauptnavigation",
    },
    en: {
      open: "Open navigation",
      close: "Close navigation",
      language: "Choose language",
      navigation: "Main navigation",
    },
    ru: {
      open: "Открыть меню",
      close: "Закрыть меню",
      language: "Выбрать язык",
      navigation: "Основная навигация",
    },
  }[lang];
  useEffect(() => {
    if (!menu && !drop) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        setDrop(false);
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menu, drop]);
  const links: [CopyKey, string][] = [
    ["navHome", ""],
    ["navAbout", "about"],
    ["navServices", "services"],
    ["navGallery", "gallery/photos"],
    ["navRepertoire", "repertoire"],
    ["navContact", "contact"],
  ];
  return (
    <header className={styles["header"]}>
      <div className={styles["nav-shell"]}>
        <Wordmark />
        <nav className={styles["desktop-nav"]} aria-label={names.navigation}>
          {links.map(([k, p]) => (
            <NavLink key={p} end={!p} to={href(p)}>
              {t(k)}
            </NavLink>
          ))}
        </nav>
        <div className={styles["nav-actions"]}>
          <div
            className={styles["language-switch"]}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setDrop(false);
            }}
          >
            <button
              className={styles["language-button"]}
              onClick={() => setDrop(!drop)}
              aria-expanded={drop}
              aria-label={names.language + ": " + languageNames[lang]}
            >
              {lang.toUpperCase()} <ChevronDown size={14} />
            </button>
            {drop && (
              <div className={styles["language-menu"]}>
                {languages.map((l) => (
                  <Link
                    aria-current={lang === l ? "true" : undefined}
                    key={l}
                    to={switchLanguage(loc.pathname, l)}
                  >
                    {languageNames[l]}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link
            className={"button gold " + styles["nav-book"]}
            to={href("contact")}
          >
            {t("bookingCTA")} <ArrowUpRight size={16} />
          </Link>
          <button
            className={styles["menu-toggle"]}
            onClick={() => setMenu(!menu)}
            aria-label={menu ? names.close : names.open}
            aria-controls="mobile-navigation"
            aria-expanded={menu}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {menu && (
        <nav
          id="mobile-navigation"
          aria-label={names.navigation}
          className={styles["mobile-nav"]}
        >
          {links.map(([k, p]) => (
            <NavLink key={p} end={!p} to={href(p)}>
              {t(k)} <ArrowUpRight size={17} />
            </NavLink>
          ))}
          <Link className="button gold" to={href("contact")}>
            {t("bookingCTA")} <ArrowUpRight size={16} />
          </Link>
        </nav>
      )}
    </header>
  );
}
