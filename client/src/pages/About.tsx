import { findMedia } from "../../../shared/contentModel";
import { PhotoMedia } from "../components/media/PhotoMedia";
import { usePublic } from "../hooks/usePublic";
import { Intro } from "../components/ui/Intro";
import { CTA } from "../components/ui/CTA";

export function About() {
  const { t, doc, lang } = usePublic();
  return (
    <>
      <Intro
        label={t("aboutKicker")}
        title={t("aboutTitle")}
        description={t("aboutBody")}
      />
      <section className="section inner-section">
        <div className="container about-grid">
          <div className="portrait">
            <PhotoMedia
              doc={doc}
              lang={lang}
              item={findMedia(doc, doc.slots.about)}
            />
          </div>
          <div>
            <h2>Veronika</h2>
            {(t("aboutBio") || t("aboutBody")).split(/\n\s*\n/).map((paragraph, i) => <p className="body-copy" key={i}>{paragraph}</p>)}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
