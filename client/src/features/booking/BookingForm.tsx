import styles from "./BookingForm.module.css";
import { useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useAppSelector, api, errorCode } from "../../store/store";
import {
  services,
  serviceKey,
  today,
  type Service,
  type BookingInput,
} from "../../../../shared/content";
import { usePublic } from "../../hooks/usePublic";

export function BookingForm() {
  const { t, doc, lang, href } = usePublic();
  const location = useLocation();
  const type = new URLSearchParams(location.search).get("type") || "";
  const [send, { isLoading }] = api.useBookingMutation();
  const [notice, setNotice] = useState("");
  const [success, setSuccess] = useState(false);
  const preview = useAppSelector((s) => s.site.preview);
  const [date, setDate] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNotice("");
    if (preview) {
      setNotice("Draft preview — booking is disabled.");
      return;
    }
    const f = new FormData(e.currentTarget);
    const body = {
      name: f.get("name"),
      email: f.get("email"),
      phone: f.get("phone"),
      type: f.get("type"),
      date: f.get("date"),
      location: f.get("location"),
      message: f.get("message"),
      language: lang,
      consent: f.get("consent") === "on",
      website: f.get("website"),
    } as BookingInput;
    try {
      await send(body).unwrap();
      setSuccess(true);
    } catch (err) {
      setNotice(
        errorCode(err) === "DATE_UNAVAILABLE"
          ? t("dateUnavailable")
          : t("errorGeneric"),
      );
    }
  }
  if (success)
    return (
      <div className={styles["booking-success"]} role="status">
        <CheckCircle2 size={40} />
        <h2>{t("successTitle")}</h2>
        <p>{t("successBody")}</p>
        <button className="button outline" onClick={() => setSuccess(false)}>
          {t("bookingCTA")}
        </button>
      </div>
    );
  return (
    <form className={styles["booking-form"]} onSubmit={submit}>
      <div className="form-grid">
        <label>
          {t("nameLabel")} *
          <input name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label>
          {t("emailLabel")} *
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
          />
        </label>
        <label>
          {t("phoneLabel")}
          <input name="phone" type="tel" autoComplete="tel" maxLength={60} />
        </label>
        <label>
          {t("typeLabel")} *
          <select
            name="type"
            required
            defaultValue={services.includes(type as Service) ? type : ""}
          >
            <option value="" disabled>
              {t("choose")}
            </option>
            {services.map((s) => (
              <option key={s} value={s}>
                {t(serviceKey(s, "Title"))}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t("dateLabel")} *
          <input
            name="date"
            type="date"
            min={today()}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
          {doc.blockedDates.includes(date) && (
            <small className="field-error">{t("dateUnavailable")}</small>
          )}
        </label>
        <label>
          {t("locationLabel")} *
          <input
            name="location"
            autoComplete="address-level2"
            required
            maxLength={200}
          />
        </label>
        <label className="full">
          {t("messageLabel")}
          <textarea name="message" rows={4} maxLength={3000} />
        </label>
      </div>
      <div className={styles["honeypot"]} aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className={styles["consent"]}>
        <input type="checkbox" name="consent" required />
        <span>
          {t("consent")} <Link to={href("privacy")}>{t("navPrivacy")}</Link>
        </span>
      </label>
      {notice && (
        <p className="error" role="alert">
          {notice}
        </p>
      )}
      <button
        type="submit"
        className="button gold"
        disabled={isLoading || doc.blockedDates.includes(date)}
      >
        {isLoading ? t("sending") : t("send")} <ArrowUpRight size={17} />
      </button>
      <p className={styles["form-hint"]}>{t("required")}</p>
    </form>
  );
}
