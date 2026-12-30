import styles from "./Contact.module.css";
import { usePublic } from "../hooks/usePublic";
import { Intro } from "../components/ui/Intro";
import { BookingForm } from "../features/booking/BookingForm";

export function Contact() {
  const { t } = usePublic();
  return (
    <>
      <Intro
        label={t("contactKicker")}
        title={t("contactTitle")}
        description={t("contactBody")}
      />
      <section className="section inner-section">
        <div className={"container " + styles["contact-wrap"]}>
          <BookingForm />
        </div>
      </section>
    </>
  );
}
