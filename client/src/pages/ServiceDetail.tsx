import styles from "./ServiceDetail.module.css";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import {
  findMedia,
  services,
  serviceKey,
  type Service,
} from "../../../shared/contentModel";
import { PhotoMedia } from "../components/media/PhotoMedia";
import { usePublic } from "../hooks/usePublic";
import { Intro } from "../components/ui/Intro";
import { CTA } from "../components/ui/CTA";
import { NotFound } from "./NotFound";

export function ServiceDetail() {
  const { service } = useParams(),
    { doc, lang, t, href } = usePublic();
  if (!services.includes(service as Service)) return <NotFound />;
  const s = service as Service;
  return (
    <>
      <Intro
        label={t("servicesKicker")}
        title={t(serviceKey(s, "Title"))}
        description={t(serviceKey(s, "Sub"))}
      />
      <section className="section inner-section">
        <div className="container detail-grid">
          <div className={styles["detail-media"]}>
            <PhotoMedia
              doc={doc}
              lang={lang}
              item={findMedia(doc, doc.slots[s])}
            />
          </div>
          <div>
            <h2>{t("serviceDetailTitle")}</h2>
            <p className="body-copy">{t(serviceKey(s, "Desc"))}</p>
            <p className="eyebrow">{t("serviceDetailFoot")}</p>
            <Link className="button gold" to={href("contact") + "?type=" + s}>
              {t("availabilityCTA")} <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
