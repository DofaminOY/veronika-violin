import { useStudioText } from "../i18n/studioText";
import styles from "./Calendar.module.css";
import { useState } from "react";
import { X } from "lucide-react";
import { api } from "../../../store/store";
import { today } from "../../../../../shared/contentModel";
import { useDraft } from "../hooks/useDraft";
import { AdminButton } from "../ui/AdminButton";
import { PageTitle } from "../ui/PageTitle";
import { Panel } from "../ui/Panel";

export function Calendar() {
  const { tr, language: adminLanguage } = useStudioText();
  const { draft, update } = useDraft();
  const { data: bookings = [] } = api.useBookingsQuery();
  const [month, setMonth] = useState(today().slice(0, 7)),
    [date, setDate] = useState(today());
  const [yr, mo] = month.split("-").map(Number),
    first = new Date(yr, mo - 1, 1),
    offset = (first.getDay() + 6) % 7,
    days = new Date(yr, mo, 0).getDate();
  const confirmed = new Set(
    bookings.filter((b) => b.status === "confirmed").map((b) => b.date),
  );
  const toggle = (d: string) =>
    update((x) => {
      x.blockedDates = x.blockedDates.includes(d)
        ? x.blockedDates.filter((v) => v !== d)
        : [...x.blockedDates, d].sort();
    });
  function move(delta: number) {
    const d = new Date(yr, mo - 1 + delta, 1);
    setMonth(d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"));
  }
  return (
    <>
      <PageTitle
        title={tr("Verfügbarkeit")}
        desc={tr("Klicken Sie auf freie Tage, um sie zu sperren. Bestätigte Anfragen sind automatisch belegt.")}
      />
      <Panel>
        <div className={styles["calendar-header"]}>
          <AdminButton variant="secondary" onClick={() => move(-1)}>
            ‹
          </AdminButton>
          <h2>
            {new Intl.DateTimeFormat(adminLanguage, {
              month: "long",
              year: "numeric",
            }).format(first)}
          </h2>
          <AdminButton variant="secondary" onClick={() => move(1)}>
            ›
          </AdminButton>
        </div>
        <div className={styles["calendar-grid"]}>
          {Array.from({length: 7}, (_, i) => new Intl.DateTimeFormat(adminLanguage, {weekday: "short", timeZone: "UTC"}).format(new Date(Date.UTC(2024, 0, i + 1)))).map((x) => (
            <span className={styles["calendar-day-label"]} key={x}>
              {x}
            </span>
          ))}
          {Array.from({ length: offset }, (_, i) => (
            <span key={"empty" + i} />
          ))}
          {Array.from({ length: days }, (_, i) => {
            const d = month + "-" + String(i + 1).padStart(2, "0");
            return (
              <button
                key={d}
                disabled={confirmed.has(d)}
                className={
                  confirmed.has(d)
                    ? "confirmed"
                    : draft.blockedDates.includes(d)
                      ? "blocked"
                      : ""
                }
                onClick={() => toggle(d)}
                aria-label={d}
                aria-pressed={draft.blockedDates.includes(d)}
              >
                {i + 1}
                {confirmed.has(d) && <small>✓</small>}
              </button>
            );
          })}
        </div>
        <div className="studio-toolbar">
          <span className="status confirmed"> {tr("Bestätigt")} </span>
          <span className="status archived"> {tr("Gesperrt")} </span>
        </div>
      </Panel>
      <Panel title={tr("Datum manuell hinzufügen")}>
        <div className="studio-toolbar">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <AdminButton disabled={!date} onClick={() => toggle(date)}> {tr("Datum umschalten")} </AdminButton>
        </div>
        <div className={styles["date-chips"]}>
          {draft.blockedDates.map((d) => (
            <button key={d} onClick={() => toggle(d)}>
              {d} <X size={14} />
            </button>
          ))}
        </div>
      </Panel>
    </>
  );
}
