import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { usePublic } from "../../hooks/usePublic";
import { SectionHead } from "../../components/ui/SectionHead";
import { Questions } from "../faq/Questions";

export function FAQSection() {
  const { t, href } = usePublic();
  return (
    <section className="section cream reveal">
      <div className="container faq-grid">
        <SectionHead
          label="FAQ"
          title={t("faqTitle")}
          description={t("faqIntro")}
        />
        <div>
          <Questions />
          <Link className="text-link" to={href("faq")}>
            {t("navFAQ")} <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
