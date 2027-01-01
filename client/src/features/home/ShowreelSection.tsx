import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Play } from "lucide-react";
import { findMedia } from "../../../../shared/contentModel";
import { PhotoMedia } from "../../components/media/PhotoMedia";
import { usePublic } from "../../hooks/usePublic";
import { SectionHead } from "../../components/ui/SectionHead";

export function ShowreelSection() {
  const { doc, lang, t, href } = usePublic();
  const media = findMedia(doc, doc.slots.showreel);
  return (
    <section className="section reveal">
      <div className="container">
        <SectionHead
          label={t("showreelKicker")}
          title={t("showreelTitle")}
          description={t("showreelBody")}
        />
        <div className="showreel">
          <PhotoMedia
            doc={doc}
            item={media}
            lang={lang}
            placeholder={t("videoPlaceholder")}
          />
          {!media && (
            <Link
              className="play-orbit"
              to={href("gallery/videos")}
              aria-label={t("showreelCTA")}
            >
              <Play size={26} />
            </Link>
          )}
        </div>
        <div className="section-bottom">
          <Link className="button outline" to={href("gallery/photos")}>
            {t("navPhotos")} <ArrowUpRight size={17} />
          </Link>
          <Link className="text-link" to={href("gallery/videos")}>
            {t("navVideos")} <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
