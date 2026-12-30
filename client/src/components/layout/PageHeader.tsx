import styles from "./PageHeader.module.css";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import {
  languages,
  languageNames,
  type CopyKey,
} from "../../../../shared/content";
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
        <nav className={styles["desktop-nav"]} aria-label={t("navHome")}>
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
            aria-label={menu ? "Close navigation" : "Open navigation"}
            aria-expanded={menu}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {menu && (
        <nav className={styles["mobile-nav"]}>
          {links.map(([k, p]) => (
            <NavLink key={p} to={href(p)}>
              {t(k)} <ArrowUpRight size={17} />
            </NavLink>
          ))}
          <Link className="button gold" to={href("contact")}>
            {t("bookingCTA")} <ArrowUpRight size={16} />
          </Link>
          <div className={styles["mobile-lang"]}>
            {languages.map((l) => (
              <Link key={l} to={switchLanguage(loc.pathname, l)}>
                {languageNames[l]}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
