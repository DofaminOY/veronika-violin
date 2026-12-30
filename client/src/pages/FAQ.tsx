import { usePublic } from "../hooks/usePublic";
import { Intro } from "../components/ui/Intro";
import { CTA } from "../components/ui/CTA";
import { Questions } from "../features/faq/Questions";

export function FAQ() {
  const { t } = usePublic();
  return (
    <>
      <Intro label="FAQ" title={t("faqTitle")} description={t("faqIntro")} />
      <section className="section inner-section">
        <div className="container narrow">
          <Questions />
        </div>
      </section>
      <CTA />
    </>
  );
}
