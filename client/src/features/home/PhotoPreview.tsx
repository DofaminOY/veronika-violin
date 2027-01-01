import { galleryMedia } from "../../../../shared/mediaLibrary";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Placeholder } from "../../components/media/Placeholder";
import { PhotoMedia } from "../../components/media/PhotoMedia";
import { usePublic } from "../../hooks/usePublic";
import { SectionHead } from "../../components/ui/SectionHead";

export function PhotoPreview() {
  const { doc, lang, t, href } = usePublic();
  const photos = galleryMedia(doc.media, "image").slice(0, 3);
  return (
    <section className="section reveal">
      <div className="container">
        <SectionHead
          center
          label={t("navPhotos")}
          title={t("galleryTitle")}
          description={t("galleryBody")}
        />
        <div className="gallery-grid home-gallery">
          {photos.length
            ? photos.map((m) => (
                <PhotoMedia
                  className="gallery-image"
                  key={m.id}
                  doc={doc}
                  lang={lang}
                  item={m}
                />
              ))
            : Array.from({ length: 3 }, (_, i) => (
                <Placeholder key={i} label={t("photoPlaceholder")} />
              ))}
        </div>
        <div className="section-bottom">
          <Link className="button outline" to={href("gallery/photos")}>
            {t("navPhotos")} <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
