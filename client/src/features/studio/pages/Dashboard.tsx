import styles from "./Dashboard.module.css";
import { Link } from "react-router-dom";
import {
  Images,
  FileText,
  CalendarDays,
  Inbox,
  Eye,
  Upload,
  ArrowUpRight,
} from "lucide-react";
import { api } from "../../../store/store";
import { useDraft } from "../hooks/useDraft";
import { PageTitle } from "../ui/PageTitle";
import { Panel } from "../ui/Panel";

export function Dashboard() {
  const { draft } = useDraft(),
    { data: bookings = [] } = api.useBookingsQuery();
  return (
    <>
      <PageTitle
        title="Willkommen im Studio"
        desc="Website verwalten · Anfragen organisieren · Inhalte veröffentlichen"
      >
        <Link
          className={"admin-button " + styles["primary"]}
          to="/admin/preview"
        >
          Vorschau <Eye size={16} />
        </Link>
      </PageTitle>
      <div className={styles["stat-grid"]}>
        {[
          {
            label: "Neue Anfragen",
            n: bookings.filter((b) => b.status === "new").length,
            icon: Inbox,
          },
          { label: "Medien im Entwurf", n: draft.media.length, icon: Images },
          {
            label: "Belegte Termine",
            n: new Set([
              ...draft.blockedDates,
              ...bookings
                .filter((b) => b.status === "confirmed")
                .map((b) => b.date),
            ]).size,
            icon: CalendarDays,
          },
        ].map((s) => (
          <Panel key={s.label}>
            <div className={styles["stat-label"]}>
              <span>{s.label}</span>
              <s.icon size={20} />
            </div>
            <strong className={styles["stat-number"]}>{s.n}</strong>
          </Panel>
        ))}
      </div>
      <div className="studio-grid">
        <Panel title="Neue Anfragen">
          {bookings
            .filter((b) => b.status === "new")
            .slice(0, 5)
            .map((b) => (
              <div className="admin-list-row" key={b.id}>
                <span>
                  {b.name}
                  <small>
                    {b.date} · {b.type}
                  </small>
                </span>
                <Link to="/admin/bookings">Öffnen</Link>
              </div>
            ))}
          {!bookings.some((b) => b.status === "new") && (
            <p className="muted">Noch keine Anfragen vorhanden.</p>
          )}
        </Panel>
        <Panel title="Schnellzugriff">
          <div className={styles["quick-links"]}>
            <Link to="/admin/media">
              <Upload size={19} /> Medien hochladen <ArrowUpRight size={17} />
            </Link>
            <Link to="/admin/content">
              <FileText size={19} /> Texte bearbeiten <ArrowUpRight size={17} />
            </Link>
            <Link to="/admin/calendar">
              <CalendarDays size={19} /> Kalender öffnen{" "}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </Panel>
      </div>
    </>
  );
}
