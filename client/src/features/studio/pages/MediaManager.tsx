import styles from "../media/MediaManager.module.css";
import { MediaDetails } from "../media/MediaDetails";
import { MediaGrid } from "../media/MediaGrid";
import { MediaSlots } from "../media/MediaSlots";
import { useEffect, useState, useRef } from "react";
import { Upload } from "lucide-react";
import {
  api,
  errorCode,
  editDraft,
  useAppDispatch,
  useAppSelector,
} from "../../../store/store";
import {
  loc,
  slotNames,
  type SiteDocument,
  type Language,
  type MediaItem,
} from "../../../../../shared/content";
import { message } from "../utils/errorMessage";
import { useDraft } from "../hooks/useDraft";
import { AdminButton } from "../ui/AdminButton";
import { PageTitle } from "../ui/PageTitle";
import { Panel } from "../ui/Panel";
import { Notice } from "../ui/Notice";
import { LanguageTabs } from "../ui/LanguageTabs";

export function MediaManager() {
  const { draft, update } = useDraft();
  const dispatch = useAppDispatch();
  const [lang, setLang] = useState<Language>("de"),
    [filter, setFilter] = useState("all"),
    [selected, setSelected] = useState<string | null>(null),
    [notice, setNotice] = useState(""),
    [err, setErr] = useState(false),
    [busy, setBusy] = useState(false);
  const [upload] = api.useUploadMutation();
  const [removeFile] = api.useRemoveFileMutation();
  const { data: files = [] } = api.useFilesQuery();
  const [published, setPublished] = useState<string[]>([]);
  const auth = useAppSelector((s) => s.studio.auth);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    fetch("/api/admin/published", { credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: SiteDocument | null) =>
        setPublished(d?.media.map((m) => m.id) || []),
      )
      .catch(() => {});
  }, [auth?.email, files.length]);
  const visible = draft.media.filter(
    (x) => filter === "all" || x.kind === filter,
  );
  const current = draft.media.find((m) => m.id === selected);
  const doUpload = async (list: FileList | null) => {
    if (!list?.length || busy) return;
    setBusy(true);
    setNotice("");
    setErr(false);
    const next = structuredClone(draft);
    let n = 0;
    for (const f of Array.from(list)) {
      const body = new FormData();
      body.append("file", f);
      try {
        const m = await upload(body).unwrap();
        next.media.push(m);
        n++;
        setSelected(m.id);
      } catch (e) {
        setErr(true);
        setNotice(f.name + ": " + message(errorCode(e)));
      }
    }
    if (n) {
      dispatch(editDraft(next));
      if (n === list.length) {
        setNotice(
          n +
            " Datei(en) hochgeladen. Entwurf speichern und veröffentlichen, wenn bereit.",
        );
        setErr(false);
      }
    }
    setBusy(false);
    if (input.current) input.current.value = "";
  };
  const remove = (id: string) => {
    if (
      !confirm(
        "Medium aus dem Entwurf entfernen? Die veröffentlichte Website bleibt bis zur nächsten Freigabe unverändert.",
      )
    )
      return;
    update((d) => {
      d.media = d.media.filter((m) => m.id !== id);
      for (const slot of slotNames)
        if (d.slots[slot] === id) d.slots[slot] = null;
      d.media.forEach((m) => {
        if (m.posterId === id) delete m.posterId;
      });
      d.repertoire.forEach((r) => {
        if (r.mediaId === id) delete r.mediaId;
      });
      if (d.ogImage === id) d.ogImage = null;
    });
    if (selected === id) setSelected(null);
  };
  const reorder = (from: string, to: string) =>
    update((d) => {
      const a = d.media.findIndex((m) => m.id === from),
        b = d.media.findIndex((m) => m.id === to);
      if (a !== -1 && b !== -1 && a !== b) {
        const [x] = d.media.splice(a, 1);
        d.media.splice(b, 0, x);
      }
    });
  const selectedUpdate = (fn: (m: MediaItem) => void) =>
    update((d) => {
      const m = d.media.find((i) => i.id === selected);
      if (m) fn(m);
    });
  const orphan = files.filter(
    (f) => !draft.media.some((m) => m.id === f.id) && !published.includes(f.id),
  );
  return (
    <>
      <PageTitle
        title="Medienbibliothek"
        desc="Fotos · Videos · Audio · Drag-and-drop Sortierung"
      >
        <AdminButton disabled={busy} onClick={() => input.current?.click()}>
          <Upload size={17} /> {busy ? "Upload…" : "Dateien hochladen"}
        </AdminButton>
      </PageTitle>
      <input
        ref={input}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm,audio/mpeg,audio/wav,audio/ogg,audio/mp4,audio/flac"
        hidden
        onChange={(e) => void doUpload(e.target.files)}
      />
      <div
        className={styles["dropzone"]}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (e.dataTransfer.files.length) void doUpload(e.dataTransfer.files);
        }}
      >
        <Upload size={28} />
        <strong>Dateien hier ablegen oder auswählen</strong>
        <small>
          JPG, PNG, WebP, AVIF · MP4, WebM · MP3, WAV, OGG, M4A · max. 100 MB
        </small>
      </div>
      <Notice value={notice} error={err} />
      <div className="studio-toolbar">
        <div className="lang-tabs">
          {[
            ["all", "Alle"],
            ["image", "Fotos"],
            ["video", "Videos"],
            ["audio", "Audio"],
          ].map(([key, label]) => (
            <button
              key={key}
              className={filter === key ? "active" : ""}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <LanguageTabs lang={lang} setLang={setLang} />
      </div>
      <MediaGrid
        visible={visible}
        lang={lang}
        selected={selected}
        setSelected={setSelected}
        reorder={reorder}
        remove={remove}
      />
      {current && (
        <MediaDetails
          draft={draft}
          current={current}
          lang={lang}
          setLang={setLang}
          selectedUpdate={selectedUpdate}
          setSelected={setSelected}
        />
      )}
      <MediaSlots draft={draft} lang={lang} update={update} />
      {orphan.length > 0 && (
        <Panel title="Nicht verwendete Dateien">
          <p className="muted">
            Dateien, die in keinem Entwurf verwendet werden. Löschen ist
            endgültig; die API schützt veröffentlichte Medien.
          </p>
          {orphan.map((f) => (
            <div className="admin-list-row" key={f.id}>
              <span>
                {f.filename}
                <small>{Math.round(f.size / 1024)} KB</small>
              </span>
              <AdminButton
                variant="secondary"
                onClick={() =>
                  update((d) =>
                    d.media.push({
                      id: f.id,
                      kind: f.kind,
                      title: loc(f.filename, f.filename, f.filename),
                      alt: loc("", "", ""),
                      category: "all",
                    }),
                  )
                }
              >
                Wieder hinzufügen
              </AdminButton>
              <AdminButton
                variant="danger"
                onClick={async () => {
                  if (confirm("Datei endgültig löschen?"))
                    try {
                      await removeFile(f.id).unwrap();
                      setNotice("Datei gelöscht.");
                      setErr(false);
                    } catch (e) {
                      setErr(true);
                      setNotice(message(errorCode(e)));
                    }
                }}
              >
                Löschen
              </AdminButton>
            </div>
          ))}
        </Panel>
      )}
    </>
  );
}
