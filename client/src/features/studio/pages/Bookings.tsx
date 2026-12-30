import styles from "./Bookings.module.css";
import { useState } from "react";
import { ChevronDown, Trash2 } from "lucide-react";
import { api, errorCode } from "../../../store/store";
import { type BookingRecord } from "../../../../../shared/content";
import { message } from "../utils/errorMessage";
import { AdminButton } from "../ui/AdminButton";
import { PageTitle } from "../ui/PageTitle";
import { Panel } from "../ui/Panel";
import { Notice } from "../ui/Notice";
import { statusLabels } from "../utils/statusLabels";

export function Bookings() {
  const { data: entries = [], isLoading, isError } = api.useBookingsQuery();
  const [change] = api.useBookingStatusMutation();
  const [del] = api.useDeleteBookingMutation();
  const [filter, setFilter] = useState("all"),
    [notice, setNotice] = useState(""),
    [selected, setSelected] = useState<string | null>(null);
  return (
    <>
      <PageTitle
        title="Buchungsanfragen"
        desc="Neue Anfragen · Bearbeitung · Bestätigung · Archiv"
      />
      <div className="lang-tabs">
        {["all", "new", "in_progress", "confirmed", "archived"].map((k) => (
          <button
            className={filter === k ? "active" : ""}
            key={k}
            onClick={() => setFilter(k)}
          >
            {k === "all"
              ? "Alle"
              : statusLabels[k as keyof typeof statusLabels]}
          </button>
        ))}
      </div>
      <Notice value={notice} error />
      {isLoading ? (
        <p>Wird geladen…</p>
      ) : isError ? (
        <p className="error">Anfragen konnten nicht geladen werden.</p>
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
                      {b.type} · {b.location}
                    </small>
                  </span>
                  <span className={"status " + b.status}>
                    {statusLabels[b.status]}
                  </span>
                  <ChevronDown size={19} />
                </button>
                {selected === b.id && (
                  <div className={styles["booking-detail"]}>
                    <div>
                      <p>
                        <strong>Telefon:</strong> {b.phone || "—"}
                      </p>
                      <p>
                        <strong>Wünsche:</strong> {b.message || "—"}
                      </p>
                      <p>
                        Sprache: {b.language.toUpperCase()} · E-Mail:{" "}
                        {b.emailState}
                      </p>
                    </div>
                    <div className="studio-form">
                      <label>
                        Status
                        <select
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
                              {l}
                            </option>
                          ))}
                        </select>
                      </label>
                      <a
                        href={"mailto:" + b.email}
                        className="admin-button secondary"
                      >
                        Antworten
                      </a>
                      <AdminButton
                        variant="danger"
                        onClick={async () => {
                          if (confirm("Anfrage endgültig löschen?"))
                            try {
                              await del(b.id).unwrap();
                            } catch (e) {
                              setNotice(message(errorCode(e)));
                            }
                        }}
                      >
                        <Trash2 size={16} /> Löschen
                      </AdminButton>
                    </div>
                  </div>
                )}
              </Panel>
            ))}
        </div>
      )}
      {!entries.length && !isLoading && (
        <p className="empty-note">Noch keine Anfragen vorhanden.</p>
      )}
    </>
  );
}
