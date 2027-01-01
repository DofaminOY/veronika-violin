import styles from "./PublicLayout.module.css";
import { pageTitle } from "../../../../shared/routes";
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useAppSelector } from "../../store/store";
import { PhotoViewerProvider } from "../media/PhotoMedia";
import { usePublic } from "../../hooks/usePublic";
import { PageHeader } from "./PageHeader";
import { Footer } from "./Footer";

export function PublicLayout() {
  const { lang, doc } = usePublic();
  const location = useLocation();
  const preview = useAppSelector((s) => s.site.preview);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = pageTitle(doc, location.pathname);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname, lang, doc]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("shown");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    els.forEach((el) => {
      el.classList.add("motion-ready");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [location.pathname]);
  return (
    <>
      {preview && <div className="preview-banner">STUDIO · DRAFT PREVIEW</div>}
      <a className={styles["skip"]} href="#main">
        {
          {
            de: "Zum Inhalt",
            en: "Skip to content",
            ru: "Перейти к содержанию",
          }[lang]
        }
      </a>
      <PageHeader />
      <PhotoViewerProvider key={location.pathname} doc={doc} lang={lang}>
        <main id="main" className="page-enter">
          <Outlet />
        </main>
      </PhotoViewerProvider>
      <Footer />
    </>
  );
}
