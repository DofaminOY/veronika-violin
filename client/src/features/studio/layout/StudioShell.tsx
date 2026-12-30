import styles from "./StudioShell.module.css";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, Route, Routes } from "react-router-dom";
import { LogOut, Menu, X, Save, Globe, ArrowUpRight } from "lucide-react";
import {
  api,
  errorCode,
  loadDraft,
  setAuth,
  useAppDispatch,
  useAppSelector,
} from "../../../store/store";
import { message } from "../utils/errorMessage";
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
  useEffect(() => setMobile(false), [locat.pathname]);
  useEffect(() => {
    if (data && !draft) dispatch(loadDraft(data));
  }, [data, draft, dispatch]);
  useEffect(() => {
    if (error && "status" in error && error.status === 401) {
      dispatch(setAuth(null));
      dispatch(api.util.resetApiState());
    }
  }, [error, dispatch]);
  useEffect(() => {
    if (!dirty) return;
    const fn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", fn);
    return () => window.removeEventListener("beforeunload", fn);
  }, [dirty]);
  const save = async () => {
    if (!draft) return false;
    try {
      const next = await saveDraft(draft).unwrap();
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
        "Gespeicherten Entwurf auf der öffentlichen Website veröffentlichen?",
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
    if (dirty && !confirm("Ungespeicherte Änderungen verwerfen?")) return;
    try {
      await logout().unwrap();
    } finally {
      dispatch(setAuth(null));
      dispatch(api.util.resetApiState());
    }
  };
  return (
    <div className={styles["studio-shell"]}>
      <aside
        className={styles["studio-sidebar"] + " " + (mobile ? "open" : "")}
      >
        <Link className="wordmark" to="/admin">
          <span>VERONIKA</span>
          <small>S T U D I O</small>
        </Link>
        <button
          className={styles["studio-menu"]}
          onClick={() => setMobile(false)}
          aria-label="Menü schließen"
        >
          <X />
        </button>
        <nav>
          {nav.map((n) => (
            <NavLink
              key={n.to}
              end={!n.to}
              to={"/admin" + (n.to ? "/" + n.to : "")}
            >
              <n.icon size={18} />
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className={styles["sidebar-bottom"]}>
          <a href="/de" target="_blank" rel="noreferrer">
            <Globe size={17} /> Website <ArrowUpRight size={14} />
          </a>
          <button onClick={() => void doLogout()}>
            <LogOut size={18} /> Abmelden
          </button>
        </div>
      </aside>
      <div className={styles["studio-main"]}>
        <div className={styles["studio-topbar"]}>
          <button
            className={styles["studio-menu"]}
            onClick={() => setMobile(!mobile)}
            aria-label="Studio menu"
            aria-expanded={mobile}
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
              {dirty ? "Ungespeichert" : "Entwurf"}
            </span>
            <AdminButton
              variant="secondary"
              onClick={() => void save()}
              disabled={saving || !draft}
            >
              <Save size={16} /> <span>Speichern</span>
            </AdminButton>
            <AdminButton
              onClick={() => void publish()}
              disabled={publishing || saving || !draft}
            >
              <Globe size={16} /> <span>Veröffentlichen</span>
            </AdminButton>
          </div>
        </div>
        <main className={styles["studio-content"]}>
          <Notice value={notice} error={err} />
          {isLoading || !draft ? (
            <div className="studio-loading">
              {error ? "Entwurf konnte nicht geladen werden." : "Studio lädt…"}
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
