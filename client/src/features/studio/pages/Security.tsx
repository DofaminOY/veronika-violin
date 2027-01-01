import { useStudioText } from "../i18n/studioText";
import styles from "./Security.module.css";
import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import {
  api,
  errorCode,
  setAuth,
  useAppDispatch,
  useAppSelector,
} from "../../../store/store";
import { message } from "../utils/errorMessage";
import { AdminButton } from "../ui/AdminButton";
import { PageTitle } from "../ui/PageTitle";
import { Panel } from "../ui/Panel";
import { Notice } from "../ui/Notice";

export function Security() {
  const { tr, language: adminLanguage } = useStudioText();
  const auth = useAppSelector((s) => s.studio.auth)!;
  const dispatch = useAppDispatch();
  const { data: settings } = api.useSettingsQuery();
  const [password] = api.usePasswordMutation();
  const { data: security, refetch } = api.useSecurityEventsQuery();
  const [revokeOther] = api.useRevokeOtherMutation();
  const [codes, setCodes] = useState<string[]>([]);
  const [mustRelogin, setMustRelogin] = useState(false);
  const [busy, setBusy] = useState(false);
  async function sensitive<T>(route: string, body: object): Promise<T> {
    setBusy(true);
    try {
      const response = await fetch(`/api/admin/security/${route}`, {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": auth.csrf,
        },
        body: JSON.stringify(body),
        cache: "no-store",
      });
      const result = await response.json();
      if (response.status === 401 && result?.error === "UNAUTHORIZED")
        logoutLocal();
      if (!response.ok) throw { data: result };
      return result as T;
    } finally {
      setBusy(false);
    }
  }
  function logoutLocal() {
    dispatch(setAuth(null));
    dispatch(api.util.resetApiState());
  }
  const [qr, setQR] = useState<{ secret: string; qr: string } | null>(null),
    [notice, setNotice] = useState(""),
    [err, setErr] = useState(false);
  const handle = (e: unknown) => {
    setErr(true);
    setNotice(message(errorCode(e)));
  };
  if (codes.length)
    return (
      <Panel title={tr("Wiederherstellungscodes – einmalige Anzeige")}>
        <p>
          {" "}
          {tr(
            "Speichern Sie diese Codes an einem sicheren Ort, getrennt vom Passwort. Jeder Code funktioniert genau einmal zusammen mit Ihrem Passwort.",
          )}{" "}
        </p>
        <pre
          className={styles["secret"]}
          style={{ whiteSpace: "pre-wrap", lineHeight: 1.9 }}
        >
          {codes.join("\n")}
        </pre>
        <AdminButton
          onClick={() => {
            setCodes([]);
            if (mustRelogin) logoutLocal();
            else void refetch();
          }}
        >
          {" "}
          {tr("Gespeichert –")}{" "}
          {mustRelogin ? tr("erneut anmelden") : tr("schließen")}
        </AdminButton>
      </Panel>
    );
  return (
    <>
      <PageTitle
        title={tr("Sicherheit & Einstellungen")}
        desc={tr("Authentifizierung · E-Mail · Medien-Speicher")}
      />
      <Notice value={tr(notice)} error={err} />
      <Panel title={tr("Status")}>
        <div className="admin-list-row">
          <span> {tr("Owner account")} </span>
          <span>{auth.email}</span>
        </div>
        <div className="admin-list-row">
          <span>2FA</span>
          <span
            className={"status " + (auth.twoFactor ? "confirmed" : "archived")}
          >
            {auth.twoFactor ? tr("Aktiv") : tr("Noch nicht aktiv")}
          </span>
        </div>
        <div className="admin-list-row">
          <span> {tr("Booking-Mail (SMTP/SES)")} </span>
          <span>
            {settings?.mailConfigured
              ? tr("Konfiguriert")
              : tr("Nicht konfiguriert")}
          </span>
        </div>
        <div className="admin-list-row">
          <span> {tr("Medien-Speicher")} </span>
          <span>{settings?.storage || "—"}</span>
        </div>
      </Panel>
      {!auth.twoFactor && (
        <Panel title={tr("Zwei-Faktor-Authentifizierung")}>
          <p className="muted">
            {" "}
            {tr(
              "Aktivieren Sie TOTP mit einer Authenticator-App. Bewahren Sie den geheimen Schlüssel sicher auf. Nach Aktivierung ist ein erneuter Login erforderlich.",
            )}{" "}
          </p>
          {!qr ? (
            <form
              className="studio-form"
              onSubmit={async (e) => {
                e.preventDefault();
                try {
                  const f = new FormData(e.currentTarget);
                  setQR(
                    await sensitive<{ secret: string; qr: string }>("setup", {
                      password: String(f.get("password")),
                    }),
                  );
                  setNotice("");
                } catch (err) {
                  handle(err);
                }
              }}
            >
              <label>
                {" "}
                {tr("Aktuelles Passwort")}{" "}
                <input
                  type="password"
                  name="password"
                  required
                  autoComplete="current-password"
                />
              </label>
              <AdminButton type="submit" disabled={busy}>
                <ShieldCheck size={18} /> {tr("QR-Code erstellen")}{" "}
              </AdminButton>
            </form>
          ) : (
            <form
              className="studio-form"
              onSubmit={async (e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                try {
                  const result = await sensitive<{ codes: string[] }>(
                    "enable",
                    { code: String(f.get("code")) },
                  );
                  setQR(null);
                  setCodes(result.codes);
                  setMustRelogin(true);
                } catch (err) {
                  handle(err);
                }
              }}
            >
              <img className={styles["qr"]} src={qr.qr} alt="TOTP QR Code" />
              <p className={styles["secret"]}>{qr.secret}</p>
              <label>
                {" "}
                {tr("6-stelliger Code")}{" "}
                <input
                  name="code"
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  required
                />
              </label>
              <AdminButton type="submit" disabled={busy}>
                {" "}
                {tr("2FA aktivieren")}{" "}
              </AdminButton>
            </form>
          )}
        </Panel>
      )}
      <Panel title={tr("Sitzungen & Sicherheitsprotokoll")}>
        <p>
          {" "}
          {tr("Aktive Sitzungen:")} {security?.activeSessions ?? "—"}{" "}
          {tr(
            ". Automatische Abmeldung nach 30 Minuten ohne Aktivität oder spätestens nach 12 Stunden.",
          )}{" "}
        </p>
        <AdminButton
          onClick={async () => {
            try {
              await revokeOther().unwrap();
              setErr(false);
              setNotice("Andere Sitzungen beendet.");
            } catch (e) {
              handle(e);
            }
          }}
        >
          {" "}
          {tr("Andere Sitzungen beenden")}{" "}
        </AdminButton>
        <p> {tr("Letzte Sicherheitsereignisse (90 Tage):")} </p>
        {security?.events.map((event) => (
          <div className="admin-list-row" key={event.id}>
            <span>{tr(event.type)}</span>
            <span>
              {new Date(event.createdAt).toLocaleString(adminLanguage)}
            </span>
          </div>
        ))}
      </Panel>
      {auth.twoFactor && (
        <Panel title={tr("Wiederherstellungscodes")}>
          <p>
            {" "}
            {tr("Verbleibende Codes:")} {security?.recoveryRemaining ?? "—"}{" "}
            {tr(
              ". Neue Codes machen alle alten Codes ungültig. Verwenden Sie einen frischen Authenticator-Code.",
            )}{" "}
          </p>
          <form
            className="studio-form"
            onSubmit={async (e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              try {
                const result = await sensitive<{ codes: string[] }>(
                  "recovery",
                  {
                    password: String(f.get("password")),
                    code: String(f.get("code")),
                  },
                );
                setCodes(result.codes);
              } catch (e) {
                handle(e);
              }
            }}
          >
            <label>
              {" "}
              {tr("Aktuelles Passwort")}{" "}
              <input
                type="password"
                name="password"
                autoComplete="current-password"
                required
              />
            </label>
            <label>
              {" "}
              {tr("Authenticator-Code")}{" "}
              <input
                name="code"
                inputMode="numeric"
                pattern="[0-9]{6}"
                autoComplete="one-time-code"
                required
              />
            </label>
            <AdminButton type="submit" disabled={busy}>
              {" "}
              {tr("Neue Codes erstellen")}{" "}
            </AdminButton>
          </form>
        </Panel>
      )}
      <Panel title={tr("Passwort ändern")}>
        <form
          className="studio-form"
          onSubmit={async (e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            try {
              await password({
                current: String(f.get("current")),
                next: String(f.get("next")),
                code: String(f.get("code") || ""),
              }).unwrap();
              dispatch(setAuth(null));
              dispatch(api.util.resetApiState());
            } catch (err) {
              handle(err);
            }
          }}
        >
          <label>
            {" "}
            {tr("Aktuelles Passwort")}{" "}
            <input
              type="password"
              name="current"
              required
              autoComplete="current-password"
            />
          </label>
          <label>
            {" "}
            {tr("Neues Passwort (min. 14 Zeichen)")}{" "}
            <input
              type="password"
              name="next"
              minLength={14}
              required
              autoComplete="new-password"
            />
          </label>
          {auth.twoFactor && (
            <label>
              {" "}
              {tr("Authenticator-Code")}{" "}
              <input
                name="code"
                pattern="[0-9]{6}"
                inputMode="numeric"
                required
              />
            </label>
          )}
          <AdminButton type="submit" disabled={busy}>
            {" "}
            {tr("Passwort ändern")}{" "}
          </AdminButton>
        </form>
      </Panel>
    </>
  );
}
