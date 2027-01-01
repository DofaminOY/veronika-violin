import { useStudioText } from "../i18n/studioText";
import styles from "./StudioShell.module.css";
import { useEffect, useState } from "react";
import { useStore } from "react-redux";
import { Link, NavLink, useLocation, Route, Routes } from "react-router-dom";
import { LogOut, Menu, X, Save, Globe, ArrowUpRight } from "lucide-react";
import {
  api,
  type RootState,
  errorCode,
  loadDraft,
  setAuth,
  useAppDispatch,
  useAppSelector,
} from "../../../store/store";
import { message } from "../utils/errorMessage";
import { AdminLanguageSwitcher } from "../i18n/AdminLanguageSwitcher";
import { nav } from "./navigation";
import { AdminButton } from "../ui/AdminButton";
import { Notice } from "../ui/Notice";
import { Dashboard } from "../pages/Dashboard";
import { MediaManager } from "../pages/MediaManager";
import { ContentEditor } from "../pages/ContentEditor";
import { RepertoireEditor } from "../pages/RepertoireEditor";
import { ReviewEditor } from "../pages/ReviewEditor";
import { Bookings } from "../pages/Bookings";
import { Calendar } from "../pages/Calendar";
import { Preview } from "../pages/Preview";
import { Security } from "../pages/Security";

export function StudioShell() {
  const { tr, language: adminLanguage } = useStudioText();
  const store = useStore<RootState>();
  const uploading = useAppSelector((s) => s.studio.mediaUploading);
  const dispatch = useAppDispatch(),
    auth = useAppSelector((s) => s.studio.auth)!,
    draft = useAppSelector((s) => s.studio.draft),
    dirty = useAppSelector((s) => s.studio.dirty);
  const { data, error, isLoading } = api.useDraftQuery(undefined, {
    skip: !auth,
  });
  const [saveDraft, { isLoading: saving }] = api.useSaveDraftMutation();
  const [publishApi, { isLoading: publishing }] = api.usePublishMutation();
  const [logout] = api.useLogoutMutation();
  const [notice, setNotice] = useState(""),
    [err, setErr] = useState(false),
    [mobile, setMobile] = useState(false);
  const locat = useLocation();
  useEffect(() => {
    if (!mobile) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobile(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [mobile]);
  useEffect(() => {
    setMobile(false);
    window.scrollTo(0, 0);
  }, [locat.pathname]);
  useEffect(() => {
    if (data && !draft) dispatch(loadDraft(data));
  }, [data, draft, dispatch]);
  useEffect(() => {
    if (!dirty && !uploading) return;
    const fn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", fn);
    return () => window.removeEventListener("beforeunload", fn);
  }, [dirty, uploading]);
  const save = async () => {
    if (!draft || store.getState().studio.mediaUploading) return false;
    try {
      const next = await saveDraft(draft).unwrap();
      if (store.getState().studio.draft !== draft) {
        setErr(false);
        setNotice("media.newChanges");
        return false;
      }
      dispatch(loadDraft(next));
      setErr(false);
      setNotice("Entwurf gespeichert.");
      return true;
    } catch (e) {
      setErr(true);
      setNotice(message(errorCode(e)));
      return false;
    }
  };
  const publish = async () => {
    if (
      !confirm(
        tr(
          "Gespeicherten Entwurf auf der öffentlichen Website veröffentlichen?",
        ),
      )
    )
      return;
    if (await save())
      try {
        await publishApi().unwrap();
        setErr(false);
        setNotice("Website veröffentlicht.");
      } catch (e) {
        setErr(true);
        setNotice(message(errorCode(e)));
      }
  };
  const doLogout = async () => {
    if (store.getState().studio.mediaUploading) return;
    if (dirty && !confirm(tr("Ungespeicherte Änderungen verwerfen?"))) return;
    try {
      await logout().unwrap();
      dispatch(setAuth(null));
      dispatch(api.util.resetApiState());
    } catch (e) {
      setErr(true);
      setNotice(message(errorCode(e)));
    }
  };
  return (
    <div className={styles["studio-shell"]} lang={adminLanguage}>
      <aside
        id="studio-sidebar"
        className={styles["studio-sidebar"] + " " + (mobile ? "open" : "")}
      >
        <Link className="wordmark" to="/admin">
          <span>VERONIKA</span>
          <small>S T U D I O</small>
        </Link>
        <button
          className={styles["studio-menu"]}
          onClick={() => setMobile(false)}
          aria-label={tr("Menü schließen")}
        >
          <X />
        </button>
        <div style={{ marginBottom: 20 }}>
          <AdminLanguageSwitcher />
        </div>
        <nav>
          {nav.map((n) => (
            <NavLink
              key={n.to}
              end={!n.to}
              to={"/admin" + (n.to ? "/" + n.to : "")}
            >
              <n.icon size={18} />
              {tr(n.label)}
            </NavLink>
          ))}
        </nav>
        <div className={styles["sidebar-bottom"]}>
          <a href="/de" target="_blank" rel="noreferrer">
            <Globe size={17} /> {tr("Website")} <ArrowUpRight size={14} />
          </a>
          <button disabled={uploading} onClick={() => void doLogout()}>
            <LogOut size={18} /> {tr("Abmelden")}{" "}
          </button>
        </div>
      </aside>
      <div className={styles["studio-main"]}>
        <div className={styles["studio-topbar"]}>
          <button
            className={styles["studio-menu"]}
            onClick={() => setMobile(!mobile)}
            aria-label={tr("Studio menu")}
            aria-expanded={mobile}
            aria-controls="studio-sidebar"
          >
            {mobile ? <X /> : <Menu />}
          </button>
          <span className={styles["studio-account"]}>
            <span className="gold-dot" />
            {auth.email}
          </span>
          <div className={styles["studio-top-actions"]}>
            <span
              className={
                styles["draft-label"] + " " + (dirty ? styles["unsaved"] : "")
              }
            >
              {uploading
                ? tr("media.uploading")
                : dirty
                  ? tr("Ungespeichert")
                  : tr("Entwurf")}
            </span>
            <AdminButton
              variant="secondary"
              onClick={() => void save()}
              disabled={uploading || saving || !draft}
            >
              <Save size={16} />{" "}
              <span> {saving ? tr("status.saving") : tr("Speichern")} </span>
            </AdminButton>
            <AdminButton
              onClick={() => void publish()}
              disabled={uploading || publishing || saving || !draft}
            >
              <Globe size={16} />{" "}
              <span>
                {" "}
                {publishing
                  ? tr("status.publishing")
                  : tr("Veröffentlichen")}{" "}
              </span>
            </AdminButton>
          </div>
        </div>
        <main className={styles["studio-content"]}>
          <Notice value={tr(notice)} error={err} />
          {isLoading || !draft ? (
            <div className="studio-loading">
              {error
                ? tr("Entwurf konnte nicht geladen werden.")
                : tr("Studio lädt…")}
            </div>
          ) : (
            <Routes>
              <Route index element={<Dashboard />} />
              <Route path="media" element={<MediaManager />} />
              <Route path="content" element={<ContentEditor />} />
              <Route path="repertoire" element={<RepertoireEditor />} />
              <Route path="reviews" element={<ReviewEditor />} />
              <Route path="bookings" element={<Bookings />} />
              <Route path="calendar" element={<Calendar />} />
              <Route path="seo" element={<ContentEditor seo key="seo" />} />
              <Route
                path="preview"
                element={<Preview save={save} publish={publish} />}
              />
              <Route path="settings" element={<Security />} />
              <Route path="*" element={<Dashboard />} />
            </Routes>
          )}
        </main>
      </div>
    </div>
  );
}
