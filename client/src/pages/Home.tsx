import styles from "./Home.module.css";
import { Hero } from "../features/home/Hero";
import { usePublic } from "../hooks/usePublic";
import { SectionHead } from "../components/ui/SectionHead";
import { ServicesSection } from "../features/home/ServicesSection";
import { AboutSection } from "../features/home/AboutSection";
import { ShowreelSection } from "../features/home/ShowreelSection";
import { PhotoPreview } from "../features/home/PhotoPreview";
import { RepertoirePreview } from "../features/home/RepertoirePreview";
import { ReviewsSection } from "../features/testimonials/ReviewsSection";
import { FAQSection } from "../features/home/FAQSection";
import { BookingForm } from "../features/booking/BookingForm";

export function Home() {
  const { t } = usePublic();
  return (
    <>
      <Hero />
      <ServicesSection />
      <AboutSection />
      <ShowreelSection />
      <PhotoPreview />
      <RepertoirePreview />
      <ReviewsSection />
      <FAQSection />
      <section className={"section " + styles["booking-section"] + " reveal"}>
        <div className="container booking-grid">
          <div>
            <SectionHead
              label={t("contactKicker")}
              title={t("contactTitle")}
              description={t("contactBody")}
            />
          </div>
          <BookingForm />
        </div>
      </section>
    </>
  );
}
