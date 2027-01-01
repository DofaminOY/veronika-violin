import styles from "./RepertoirePreview.module.css";
import { Link } from "react-router-dom";
import { ArrowUpRight, Music2 } from "lucide-react";
import { categories, type CopyKey } from "../../../../shared/contentModel";
import { usePublic } from "../../hooks/usePublic";
import { SectionHead } from "../../components/ui/SectionHead";

export function RepertoirePreview() {
  const { t, href } = usePublic();
  return (
    <section className={"section " + styles["surface"] + " reveal"}>
      <div className="container">
        <SectionHead
          center
          label={t("repertoireKicker")}
          title={t("repertoireTitle")}
          description={t("repertoireBody")}
        />
        <div className="category-grid">
          {categories.map((c) => (
            <Link to={href("repertoire")} key={c}>
              <Music2 size={21} />
              <span>{t(("category_" + c) as CopyKey)}</span>
              <ArrowUpRight size={18} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
