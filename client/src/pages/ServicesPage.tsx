import { usePublic } from "../hooks/usePublic";
import { Intro } from "../components/ui/Intro";
import { CTA } from "../components/ui/CTA";
import { ServiceCards } from "../features/services/ServiceCards";

export function ServicesPage() {
  const { t } = usePublic();
  return (
    <>
      <Intro
        label={t("servicesKicker")}
        title={t("servicesTitle")}
        description={t("servicesSubtitle")}
      />
      <section className="section inner-section">
        <div className="container">
          <ServiceCards />
        </div>
      </section>
      <CTA />
    </>
  );
}
