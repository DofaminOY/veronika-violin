import { usePublic } from "../../hooks/usePublic";
import { SectionHead } from "../../components/ui/SectionHead";
import { ServiceCards } from "../services/ServiceCards";

export function ServicesSection() {
  const { t, href } = usePublic();
  return (
    <section className="section reveal">
      <div className="container">
        <SectionHead
          center
          label={t("servicesKicker")}
          title={t("servicesTitle")}
          description={t("servicesSubtitle")}
        />
        <ServiceCards />
      </div>
    </section>
  );
}
