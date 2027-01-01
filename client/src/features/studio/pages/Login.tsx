import { useStudioText } from "../i18n/studioText";
import { AdminLanguageSwitcher } from "../i18n/AdminLanguageSwitcher";
import styles from "./Login.module.css";
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Lock } from "lucide-react";
import { api, errorCode, setAuth, useAppDispatch } from "../../../store/store";
import { message } from "../utils/errorMessage";
import { AdminButton } from "../ui/AdminButton";
import { Notice } from "../ui/Notice";

export function Login() {
  const { tr, language: adminLanguage } = useStudioText();
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = api.useLoginMutation();
  const [error, setError] = useState(""),
    [needsCode, setNeedsCode] = useState(false);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    try {
      const result = await login({
        email: String(f.get("email")),
        password: String(f.get("password")),
        code: String(f.get("code") || ""),
      }).unwrap();
      dispatch(setAuth(result));
    } catch (err) {
      const code = errorCode(err);
      if (code === "TOTP_REQUIRED") setNeedsCode(true);
      setError(message(code));
    }
  };
  return (
    <div className="studio-login" lang={adminLanguage}>
      <Link className="wordmark" to="/de">
        <span>VERONIKA</span>
        <small>S T U D I O</small>
      </Link>
      <form className={styles["login-card"]} onSubmit={submit}>
        <div className={styles["login-icon"]}>
          <Lock size={24} />
        </div>
        <AdminLanguageSwitcher />
        <h1> {tr("Anmelden")} </h1>
        <p> {tr("Geschützter Zugang zum Studio.")} </p>
        <label> {tr("E-Mail")} <input type="email" name="email" autoComplete="username" required />
        </label>
        <label> {tr("Passwort")} <input
            type="password"
            name="password"
            autoComplete="current-password"
            required
          />
        </label>
        <label>
          {needsCode
            ? tr("Authenticator- oder Wiederherstellungscode *")
            : tr("Authenticator- oder Wiederherstellungscode (falls aktiviert)")}
          <input
            name="code"
            pattern="([0-9]{6}|[A-Fa-f0-9]{32})"
            maxLength={32}
            required={needsCode}
            autoComplete="one-time-code"
          />
        </label>
        <Notice value={tr(error)} error />
        <AdminButton type="submit" disabled={isLoading}>
          {isLoading ? tr("Anmeldung…") : tr("Anmelden")} <ArrowUpRight size={17} />
        </AdminButton>
        <Link to="/de" className="text-link"> {tr("Zur Website")} </Link>
      </form>
    </div>
  );
}
