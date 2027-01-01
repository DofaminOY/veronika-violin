import { defaultCopy, serviceKey } from "../../../../../shared/contentModel";
import { useStudioText } from "../i18n/studioText";
import styles from "./Bookings.module.css";
import { useState } from "react";
import { ChevronDown, Trash2 } from "lucide-react";
import { api, errorCode } from "../../../store/store";
import { type BookingRecord } from "../../../../../shared/contentModel";
import { message } from "../utils/errorMessage";
import { AdminButton } from "../ui/AdminButton";
import { PageTitle } from "../ui/PageTitle";
import { Panel } from "../ui/Panel";
import { Notice } from "../ui/Notice";
import { statusLabels } from "../utils/statusLabels";

export function Bookings() {
  const { tr, language: adminLanguage } = useStudioText();
  const { data: entries = [], isLoading, isError } = api.useBookingsQuery();
  const [change] = api.useBookingStatusMutation();
  const [del] = api.useDeleteBookingMutation();
  const [filter, setFilter] = useState("all"),
    [notice, setNotice] = useState(""),
    [selected, setSelected] = useState<string | null>(null);
  return (
    <>
      <PageTitle
        title={tr("Buchungsanfragen")}
        desc={tr("Neue Anfragen · Bearbeitung · Bestätigung · Archiv")}
      />
      <div className="lang-tabs">
        {["all", "new", "in_progress", "confirmed", "archived"].map((k) => (
          <button
            className={filter === k ? "active" : ""}
            key={k}
            onClick={() => setFilter(k)}
          >
            {k === "all"
              ? tr("Alle")
              : tr(statusLabels[k as keyof typeof statusLabels])}
          </button>
        ))}
      </div>
      <Notice value={tr(notice)} error />
      {isLoading ? (
        <p> {tr("Wird geladen…")} </p>
      ) : isError ? (
        <p className="error"> {tr("Anfragen konnten nicht geladen werden.")} </p>
      ) : (
        <div className="bookings-list">
          {entries
            .filter((b) => filter === "all" || b.status === filter)
            .map((b) => (
              <Panel key={b.id}>
                <button
                  className={styles["booking-row"]}
                  onClick={() => setSelected(selected === b.id ? null : b.id)}
                  aria-expanded={selected === b.id}
                >
                  <span>
                    <strong>{b.name}</strong>
                    <small>{b.email}</small>
                  </span>
                  <span>
                    {b.date}
                    <small>
                      {defaultCopy[adminLanguage][serviceKey(b.type, "Title")]} · {b.location}
                    </small>
                  </span>
                  <span className={"status " + b.status}>
                    {tr(statusLabels[b.status])}
                  </span>
                  <ChevronDown size={19} />
                </button>
                {selected === b.id && (
                  <div className={styles["booking-detail"]}>
                    <div>
                      <p>
                        <strong> {tr("Telefon:")} </strong> {b.phone || "—"}
                      </p>
                      <p>
                        <strong> {tr("Wünsche:")} </strong> {b.message || "—"}
                      </p>
                      <p> {tr("Sprache:")} {b.language.toUpperCase()} {tr("· E-Mail:")} {" "}
                        {tr(b.emailState)}
                      </p>
                    </div>
                    <div className="studio-form">
                      <label> {tr("Status")} <select
                          value={b.status}
                          onChange={async (e) => {
                            try {
                              await change({
                                id: b.id,
                                status: e.target
                                  .value as BookingRecord["status"],
                              }).unwrap();
                              setNotice("");
                            } catch (err) {
                              setNotice(message(errorCode(err)));
                            }
                          }}
                        >
                          {Object.entries(statusLabels).map(([v, l]) => (
                            <option value={v} key={v}>
                              {tr(l)}
                            </option>
                          ))}
                        </select>
                      </label>
                      <a
                        href={"mailto:" + b.email}
                        className="admin-button secondary"
                      > {tr("Antworten")} </a>
                      <AdminButton
                        variant="danger"
                        onClick={async () => {
                          if (confirm(tr("Anfrage endgültig löschen?")))
                            try {
                              await del(b.id).unwrap();
                            } catch (e) {
                              setNotice(message(errorCode(e)));
                            }
                        }}
                      >
                        <Trash2 size={16} /> {tr("Löschen")} </AdminButton>
                    </div>
                  </div>
                )}
              </Panel>
            ))}
        </div>
      )}
      {!entries.length && !isLoading && (
        <p className="empty-note"> {tr("Noch keine Anfragen vorhanden.")} </p>
      )}
    </>
  );
}
