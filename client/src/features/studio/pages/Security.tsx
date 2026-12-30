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
  const auth = useAppSelector((s) => s.studio.auth)!;
  const dispatch = useAppDispatch();
  const { data: settings } = api.useSettingsQuery();
  const [setup] = api.useSetup2faMutation(),
    [enable] = api.useEnable2faMutation(),
    [password] = api.usePasswordMutation();
  const [qr, setQR] = useState<{ secret: string; qr: string } | null>(null),
    [notice, setNotice] = useState(""),
    [err, setErr] = useState(false);
  const handle = (e: unknown) => {
    setErr(true);
    setNotice(message(errorCode(e)));
  };
  return (
    <>
      <PageTitle
        title="Sicherheit & Einstellungen"
        desc="Authentifizierung · E-Mail · Medien-Speicher"
      />
      <Notice value={notice} error={err} />
      <Panel title="Status">
        <div className="admin-list-row">
          <span>Owner account</span>
          <span>{auth.email}</span>
        </div>
        <div className="admin-list-row">
          <span>2FA</span>
          <span
            className={"status " + (auth.twoFactor ? "confirmed" : "archived")}
          >
            {auth.twoFactor ? "Aktiv" : "Noch nicht aktiv"}
          </span>
        </div>
        <div className="admin-list-row">
          <span>Booking-Mail (SMTP/SES)</span>
          <span>
            {settings?.mailConfigured ? "Konfiguriert" : "Nicht konfiguriert"}
          </span>
        </div>
        <div className="admin-list-row">
          <span>Medien-Speicher</span>
          <span>{settings?.storage || "—"}</span>
        </div>
      </Panel>
      {!auth.twoFactor && (
        <Panel title="Zwei-Faktor-Authentifizierung">
          <p className="muted">
            Aktivieren Sie TOTP mit einer Authenticator-App. Bewahren Sie den
            geheimen Schlüssel sicher auf. Nach Aktivierung ist ein erneuter
            Login erforderlich.
          </p>
          {!qr ? (
            <form
              className="studio-form"
              onSubmit={async (e) => {
                e.preventDefault();
                try {
                  const f = new FormData(e.currentTarget);
                  setQR(
                    await setup({
                      password: String(f.get("password")),
                    }).unwrap(),
                  );
                  setNotice("");
                } catch (err) {
                  handle(err);
                }
              }}
            >
              <label>
                Aktuelles Passwort
                <input
                  type="password"
                  name="password"
                  required
                  autoComplete="current-password"
                />
              </label>
              <AdminButton type="submit">
                <ShieldCheck size={18} /> QR-Code erstellen
              </AdminButton>
            </form>
          ) : (
            <form
              className="studio-form"
              onSubmit={async (e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                try {
                  await enable({ code: String(f.get("code")) }).unwrap();
                  dispatch(setAuth(null));
                  dispatch(api.util.resetApiState());
                } catch (err) {
                  handle(err);
                }
              }}
            >
              <img className={styles["qr"]} src={qr.qr} alt="TOTP QR Code" />
              <p className={styles["secret"]}>{qr.secret}</p>
              <label>
                6-stelliger Code
                <input
                  name="code"
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  required
                />
              </label>
              <AdminButton type="submit">2FA aktivieren</AdminButton>
            </form>
          )}
        </Panel>
      )}
      <Panel title="Passwort ändern">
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
            Aktuelles Passwort
            <input
              type="password"
              name="current"
              required
              autoComplete="current-password"
            />
          </label>
          <label>
            Neues Passwort (min. 14 Zeichen)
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
              Authenticator-Code
              <input
                name="code"
                pattern="[0-9]{6}"
                inputMode="numeric"
                required
              />
            </label>
          )}
          <AdminButton type="submit">Passwort ändern</AdminButton>
        </form>
      </Panel>
    </>
  );
}
