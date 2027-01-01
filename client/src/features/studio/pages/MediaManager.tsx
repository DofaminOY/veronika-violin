import { useStudioText } from "../i18n/studioText";
import styles from "../media/MediaManager.module.css";
import { MediaDetails } from "../media/MediaDetails";
import { MediaGrid } from "../media/MediaGrid";
import { MediaSlots } from "../media/MediaSlots";
import { useEffect, useState, useRef } from "react";
import { useStore } from "react-redux";
import { setMediaUploading } from "../../../store/studioSlice";
import { Upload, Search, X } from "lucide-react";
import {
  api,
  type RootState,
  errorCode,
  editDraft,
  useAppDispatch,
  useAppSelector,
} from "../../../store/store";
import {
  loc,
  local,
  categories,
  services,
  defaultCopy,
  serviceKey,
  type CopyKey,
  type SiteDocument,
  type Language,
  type MediaItem,
} from "../../../../../shared/content";
import {
  MAX_MEDIA,
  MAX_UPLOAD_BATCH,
  visibleSelection,
  updateMediaGroup,
  removeMediaGroup,
} from "../../../../../shared/mediaLibrary";
import { message } from "../utils/errorMessage";
import { useDraft } from "../hooks/useDraft";
import { AdminButton } from "../ui/AdminButton";
import { PageTitle } from "../ui/PageTitle";
import { Panel } from "../ui/Panel";
import { Notice } from "../ui/Notice";
import { LanguageTabs } from "../ui/LanguageTabs";

type UploadJob = {
  file: File;
  status:
    "waiting" | "uploading" | "processing" | "done" | "duplicate" | "failed";
  percent: number | null;
  error?: string;
};
const MB = 1024 * 1024;

const sizeLabel = (bytes: number) =>
  bytes >= MB
    ? (bytes / MB).toFixed(1) + " MB"
    : Math.max(1, Math.round(bytes / 1024)) + " KB";

export function MediaManager() {
  const { tr, language: adminLanguage } = useStudioText();
  const { draft, update } = useDraft();
  const dispatch = useAppDispatch();
  const store = useStore<RootState>();
  const busy = useAppSelector((s) => s.studio.mediaUploading);
  const [lang, setLang] = useState<Language>("de"),
    [filter, setFilter] = useState("all"),
    [selected, setSelected] = useState<string | null>(null),
    [notice, setNotice] = useState(""),
    [err, setErr] = useState(false),
    [jobs, setJobs] = useState<UploadJob[]>([]),
    [dragging, setDragging] = useState(false),
    [search, setSearch] = useState(""),
    [sort, setSort] = useState("manual"),
    [marked, setMarked] = useState<string[]>([]),
    [albumFilter, setAlbumFilter] = useState<string | null>(null),
    [groupCategory, setGroupCategory] = useState<MediaItem["category"]>("all"),
    [groupAlbum, setGroupAlbum] = useState("");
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
  const fileMap = new Map(files.map((file) => [file.id, file]));
  const albums = [
    ...new Set(
      draft.media
        .map((m) => m.album)
        .filter((value): value is string => !!value),
    ),
  ].sort((a, b) => a.localeCompare(b, lang));
  const query = search.trim().toLocaleLowerCase();
  const visible = draft.media.filter(
    (item) =>
      (filter === "all" || item.kind === filter) &&
      (albumFilter === null || (item.album || "") === albumFilter) &&
      (!query ||
        [
          ...Object.values(item.title),
          ...Object.values(item.alt),
          fileMap.get(item.id)?.filename || "",
          item.album || "",
        ].some((value) => value.toLocaleLowerCase().includes(query))),
  );
  if (sort === "name")
    visible.sort((a, b) =>
      local(a.title, lang).localeCompare(local(b.title, lang), lang),
    );
  if (sort === "newest")
    visible.sort((a, b) =>
      (fileMap.get(b.id)?.createdAt || "").localeCompare(
        fileMap.get(a.id)?.createdAt || "",
      ),
    );
  const selectedIds = visibleSelection(marked, visible);
  const selectedSet = new Set(selectedIds);
  const allSelected =
    visible.length > 0 && selectedIds.length === visible.length;
  const hasGalleryItems = visible.some(
    (m) => selectedSet.has(m.id) && m.kind !== "audio",
  );
  const categoryOptions = [
    ...new Set<MediaItem["category"]>(["all", ...services, ...categories]),
  ];
  const categoryLabel = (category: MediaItem["category"]): string => {
    if (category === "all") return tr("Alle");
    if (services.includes(category as (typeof services)[number]))
      return defaultCopy[adminLanguage][
        serviceKey(category as (typeof services)[number], "Title")
      ];
    return defaultCopy[adminLanguage][("category_" + category) as CopyKey];
  };
  const applyGroup = (patch: Parameters<typeof updateMediaGroup>[2]) => {
    if (!selectedIds.length || busy) return;
    update((doc) => updateMediaGroup(doc, selectedIds, patch));
    setNotice("media.groupUpdated");
    setErr(false);
  };
  const current = draft.media.find((m) => m.id === selected);
  const doUpload = async (list: FileList | File[] | null) => {
    const start = store.getState().studio;
    if (!list?.length || start.mediaUploading || !start.auth || !start.draft)
      return;
    if (list.length > MAX_UPLOAD_BATCH) {
      setNotice("media.batchLimit");
      setErr(true);
      return;
    }
    const csrf = start.auth.csrf;
    dispatch(setMediaUploading(true));
    setNotice("");
    setErr(false);
    setFilter("all");
    setSearch("");
    setAlbumFilter(null);
    setMarked([]);
    const queue = Array.from(list, (file): UploadJob => ({
      file,
      status: "waiting",
      percent: 0,
    }));
    setJobs(queue);
    const change = (index: number, patch: Partial<UploadJob>) => {
      setJobs((previous) =>
        previous.map((job, i) => (i === index ? { ...job, ...patch } : job)),
      );
    };
    try {
      for (const [index, job] of queue.entries()) {
        const { file } = job;
        const state = store.getState().studio;
        if (state.auth?.csrf !== csrf || !state.draft) break;
        const error =
          state.draft.media.length >= MAX_MEDIA
            ? "media.limit"
            : file.size > 100 * MB
              ? message("FILE_TOO_LARGE")
              : (file.type.startsWith("image/") ||
                    /\.(jpe?g|png|webp|avif)$/i.test(file.name)) &&
                  file.size > 25 * MB
                ? message("IMAGE_TOO_LARGE")
                : "";
        if (error) {
          change(index, { status: "failed", error });
          continue;
        }
        change(index, { status: "uploading", percent: 0 });
        const body = new FormData();
        body.append("file", file);
        try {
          const media = await upload({
            body,
            onProgress: (percent) =>
              change(index, {
                percent,
                status: percent === 100 ? "processing" : "uploading",
              }),
          }).unwrap();
          const latest = store.getState().studio;
          if (latest.auth?.csrf !== csrf || !latest.draft) break;
          // A duplicate response reuses the already registered media ID.
          if (latest.draft.media.some((item) => item.id === media.id)) {
            change(index, { percent: 100, status: "duplicate" });
            continue;
          }
          if (latest.draft.media.length >= MAX_MEDIA) {
            change(index, { status: "failed", error: "media.recover" });
            continue;
          }
          const next = structuredClone(latest.draft);
          next.media.push(media);
          dispatch(editDraft(next));
          setSelected(media.id);
          change(index, { percent: 100, status: "done" });
        } catch (e) {
          change(index, { status: "failed", error: message(errorCode(e)) });
        }
      }
    } finally {
      if (store.getState().studio.auth?.csrf === csrf)
        dispatch(setMediaUploading(false));
      if (input.current) input.current.value = "";
    }
  };
  const removeMany = (ids: string[]) => {
    if (!ids.length || busy) return;
    if (
      !confirm(tr("media.removeConfirm").replace("{count}", String(ids.length)))
    )
      return;
    update((d) => removeMediaGroup(d, ids));
    if (selected && ids.includes(selected)) setSelected(null);
    setMarked((previous) => previous.filter((id) => !ids.includes(id)));
    setNotice("media.groupRemoved");
    setErr(false);
  };
  const remove = (id: string) => removeMany([id]);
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
        title={tr("Medienbibliothek")}
        desc={tr("Fotos · Videos · Audio · Drag-and-drop Sortierung")}
      >
        <AdminButton disabled={busy} onClick={() => input.current?.click()}>
          <Upload size={17} /> {busy ? tr("Upload…") : tr("Dateien hochladen")}
        </AdminButton>
      </PageTitle>
      <input
        ref={input}
        type="file"
        multiple
        accept=".jpg,.jpeg,.png,.webp,.avif,.mp4,.webm,.mp3,.wav,.ogg,.m4a,.flac"
        hidden
        onChange={(e) => {
          const selectedFiles = Array.from(e.currentTarget.files || []);
          e.currentTarget.value = "";
          void doUpload(selectedFiles);
        }}
      />
      <button
        type="button"
        className={
          styles["dropzone"] + (dragging ? " " + styles["dragging"] : "")
        }
        onClick={() => input.current?.click()}
        disabled={busy}
        onDragOver={(e) => {
          e.preventDefault();
          if (!busy) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (!busy) void doUpload(e.dataTransfer.files);
        }}
      >
        <Upload size={30} aria-hidden="true" />
        <strong>{tr("Dateien hier ablegen oder auswählen")}</strong>
        <span className={styles["choose-files"]}>
          {tr("Dateien hochladen")}
        </span>
        <small>
          JPG, PNG, WebP, AVIF: 25 MB · MP4, WebM, MP3, WAV, OGG, M4A, FLAC: 100
          MB · {tr("media.batchLimit")}
        </small>
      </button>
      {jobs.length > 0 && (
        <section
          className={styles["upload-queue"]}
          aria-label={tr("media.queue")}
        >
          <div className={styles["queue-heading"]}>
            <strong>
              {tr("media.queue")} ·{" "}
              {
                jobs.filter(
                  (job) => job.status === "done" || job.status === "duplicate",
                ).length
              }
              /{jobs.length}
            </strong>
            <div className={styles["queue-actions"]}>
              {!busy &&
                jobs.some(
                  (job) =>
                    job.status === "failed" && job.error !== "media.recover",
                ) && (
                  <AdminButton
                    variant="secondary"
                    onClick={() =>
                      void doUpload(
                        jobs
                          .filter(
                            (job) =>
                              job.status === "failed" &&
                              job.error !== "media.recover",
                          )
                          .map((job) => job.file),
                      )
                    }
                  >
                    {tr("media.retry")}
                  </AdminButton>
                )}
              {!busy && (
                <AdminButton variant="secondary" onClick={() => setJobs([])}>
                  {tr("Schließen")}
                </AdminButton>
              )}
            </div>
          </div>
          {jobs.map((job, index) => (
            <div key={index} className={styles["queue-row"]}>
              <div>
                <strong>{job.file.name}</strong>
                <small>
                  {sizeLabel(job.file.size)} · {tr("media." + job.status)}
                </small>
              </div>
              {job.status === "uploading" && (
                <progress
                  max={100}
                  value={job.percent ?? undefined}
                  aria-label={job.file.name}
                />
              )}
              {job.status === "uploading" && job.percent !== null && (
                <small>{job.percent}%</small>
              )}
              {job.status === "processing" && (
                <progress aria-label={job.file.name} />
              )}
              {job.error && (
                <small className={styles["danger-text"]}>{tr(job.error)}</small>
              )}
            </div>
          ))}
          {!busy && jobs.some((job) => job.status === "done") && (
            <p role="status">{tr("media.saveHint")}</p>
          )}
        </section>
      )}
      <Notice value={tr(notice)} error={err} />
      <div className="studio-toolbar">
        <div className="lang-tabs">
          {[
            ["all", tr("Alle")],
            ["image", tr("Fotos")],
            ["video", tr("Videos")],
            ["audio", tr("Audio")],
          ].map(([key, label]) => (
            <button
              key={key}
              className={filter === key ? "active" : ""}
              onClick={() => {
                setFilter(key);
                setMarked([]);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <LanguageTabs lang={lang} setLang={setLang} />
      </div>
      <div className={styles["library-tools"]}>
        <label className={styles["library-search"]}>
          <Search size={18} aria-hidden="true" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setMarked([]);
            }}
            placeholder={tr("media.search")}
            aria-label={tr("media.search")}
          />
          {search && (
            <button
              type="button"
              aria-label={tr("media.clearSearch")}
              onClick={() => {
                setSearch("");
                setMarked([]);
              }}
            >
              <X size={18} />
            </button>
          )}
        </label>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label={tr("media.sort")}
        >
          <option value="manual">{tr("media.manual")}</option>
          <option value="newest">{tr("media.newest")}</option>
          <option value="name">{tr("media.name")}</option>
        </select>
        <select
          value={albumFilter === null ? "__all__" : "album:" + albumFilter}
          aria-label={tr("media.albumFilter")}
          onChange={(e) => {
            setAlbumFilter(
              e.target.value === "__all__" ? null : e.target.value.slice(6),
            );
            setMarked([]);
          }}
        >
          <option value="__all__">{tr("media.allAlbums")}</option>
          <option value="album:">{tr("media.noAlbum")}</option>
          {albums.map((album) => (
            <option value={"album:" + album} key={album}>
              {album}
            </option>
          ))}
        </select>
        <small>
          {visible.length}/{draft.media.length}
        </small>
      </div>
      <section
        className={styles["bulk-panel"]}
        aria-label={tr("media.groupActions")}
      >
        <div className={styles["bulk-row"]}>
          <label className={styles["bulk-check"]}>
            <input
              type="checkbox"
              checked={allSelected}
              disabled={busy || !visible.length}
              ref={(input) => {
                if (input)
                  input.indeterminate = selectedIds.length > 0 && !allSelected;
              }}
              onChange={(e) =>
                setMarked(
                  e.target.checked ? visible.map((item) => item.id) : [],
                )
              }
            />
            {tr("media.selectAllVisible")}
          </label>
          <span role="status">
            {tr("media.selectedCount")
              .replace("{count}", String(selectedIds.length))
              .replace("{total}", String(visible.length))}
          </span>
          {selectedIds.length > 0 && (
            <AdminButton
              variant="secondary"
              disabled={busy}
              onClick={() => setMarked([])}
            >
              {tr("media.clearSelection")}
            </AdminButton>
          )}
        </div>
        {selectedIds.length > 0 && (
          <>
            <div className={styles["bulk-row"]}>
              <label>
                {tr("Kategorie")}
                <select
                  value={groupCategory}
                  onChange={(e) =>
                    setGroupCategory(e.target.value as MediaItem["category"])
                  }
                >
                  {categoryOptions.map((c) => (
                    <option value={c} key={c}>
                      {categoryLabel(c)}
                    </option>
                  ))}
                </select>
              </label>
              <AdminButton
                variant="secondary"
                disabled={busy}
                onClick={() => applyGroup({ category: groupCategory })}
              >
                {tr("media.applyCategory")}
              </AdminButton>
            </div>
            {hasGalleryItems && (
              <div className={styles["bulk-row"]}>
                <label>
                  {tr("media.album")}
                  <input
                    list="studio-albums"
                    value={groupAlbum}
                    maxLength={80}
                    onChange={(e) => setGroupAlbum(e.target.value)}
                    placeholder={tr("media.albumPlaceholder")}
                  />
                  <datalist id="studio-albums">
                    {albums.map((name) => (
                      <option key={name} value={name} />
                    ))}
                  </datalist>
                </label>
                <AdminButton
                  variant="secondary"
                  disabled={busy || !groupAlbum.trim()}
                  onClick={() => applyGroup({ album: groupAlbum })}
                >
                  {tr("media.applyAlbum")}
                </AdminButton>
                <AdminButton
                  variant="secondary"
                  disabled={busy}
                  onClick={() => applyGroup({ album: "" })}
                >
                  {tr("media.removeAlbum")}
                </AdminButton>
              </div>
            )}
            <div className={styles["bulk-row"]}>
              {hasGalleryItems && (
                <>
                  <AdminButton
                    disabled={busy}
                    onClick={() => applyGroup({ galleryHidden: false })}
                  >
                    {tr("media.showGallery")}
                  </AdminButton>
                  <AdminButton
                    variant="secondary"
                    disabled={busy}
                    onClick={() => applyGroup({ galleryHidden: true })}
                  >
                    {tr("media.hideGallery")}
                  </AdminButton>
                </>
              )}
              <AdminButton
                variant="danger"
                disabled={busy}
                onClick={() => removeMany(selectedIds)}
              >
                {tr("media.removeSelected")}
              </AdminButton>
            </div>
          </>
        )}
      </section>
      <MediaGrid
        marked={selectedSet}
        busy={busy}
        toggleMarked={(id, checked) =>
          setMarked((previous) =>
            checked
              ? [...new Set([...previous, id])]
              : previous.filter((value) => value !== id),
          )
        }
        canReorder={
          sort === "manual" &&
          !query &&
          albumFilter === null &&
          selectedIds.length === 0 &&
          !busy
        }
        emptySearch={draft.media.length > 0}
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
        <Panel title={tr("Nicht verwendete Dateien")}>
          <p className="muted">
            {" "}
            {tr(
              "Dateien, die in keinem Entwurf verwendet werden. Löschen ist endgültig; die API schützt veröffentlichte Medien.",
            )}{" "}
          </p>
          {orphan.map((f) => (
            <div className="admin-list-row" key={f.id}>
              <span>
                {f.filename}
                <small>{Math.round(f.size / 1024)} KB</small>
              </span>
              <AdminButton
                variant="secondary"
                disabled={busy || draft.media.length >= MAX_MEDIA}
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
                {" "}
                {tr("Wieder hinzufügen")}{" "}
              </AdminButton>
              <AdminButton
                variant="danger"
                disabled={busy}
                onClick={async () => {
                  if (confirm(tr("Datei endgültig löschen?")))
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
                {" "}
                {tr("Löschen")}{" "}
              </AdminButton>
            </div>
          ))}
        </Panel>
      )}
    </>
  );
}
