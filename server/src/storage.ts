import path from "node:path";
import { createReadStream } from "node:fs";
import fs from "node:fs/promises";
import { randomUUID } from "node:crypto";
import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { fileTypeFromFile } from "file-type";
import sharp from "sharp";
import { db, getDoc, isPublicMedia } from "./db.js";
import { withMutationLock } from "./mutationLock.js";
import { dataDir } from "./config.js";
import type { Response } from "express";
import { mediaDigest, contentKey, withDigestLock } from "./mediaDigest.js";
import { loc, type MediaItem } from "../../shared/content.js";
sharp.concurrency(1);
sharp.cache({ memory: 32, files: 0, items: 64 });
const bucket = process.env.S3_BUCKET || "";
const s3 = bucket
  ? new S3Client({ region: process.env.AWS_REGION || "eu-north-1" })
  : null;
const allowed: Record<string, { kind: MediaItem["kind"]; extension: string }> =
  {
    "image/jpeg": { kind: "image", extension: "jpg" },
    "image/png": { kind: "image", extension: "png" },
    "image/webp": { kind: "image", extension: "webp" },
    "image/avif": { kind: "image", extension: "avif" },
    "video/mp4": { kind: "video", extension: "mp4" },
    "video/webm": { kind: "video", extension: "webm" },
    "audio/mpeg": { kind: "audio", extension: "mp3" },
    "audio/wav": { kind: "audio", extension: "wav" },
    "audio/x-wav": { kind: "audio", extension: "wav" },
    "audio/ogg": { kind: "audio", extension: "ogg" },
    "audio/mp4": { kind: "audio", extension: "m4a" },
    "audio/x-m4a": { kind: "audio", extension: "m4a" },
    "audio/flac": { kind: "audio", extension: "flac" },
  };
const prefix =
  (process.env.S3_PREFIX || "veronika/").replace(/^\/+|\/+$/g, "") + "/";
export async function uploadMedia(
  file: Express.Multer.File,
): Promise<MediaItem> {
  const input = file.path,
    id = randomUUID();
  let optimized: string | undefined;
  try {
    const t = await fileTypeFromFile(input);
    if (!t || !allowed[t.mime]) throw Error("UNSUPPORTED_MEDIA");
    const kind = allowed[t.mime].kind;
    if (kind === "image" && file.size > 25 * 1024 * 1024)
      throw Error("IMAGE_TOO_LARGE");
    let source = input,
      mime = t.mime,
      ext = allowed[t.mime].extension;
    if (kind === "image") {
      optimized = path.join(dataDir, "tmp", id + ".webp");
      await sharp(input, { limitInputPixels: 40_000_000, failOn: "error" })
        .rotate()
        .resize({
          width: 2560,
          height: 2560,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({ quality: 84 })
        .toFile(optimized);
      source = optimized;
      mime = "image/webp";
      ext = "webp";
    }
    const size = (await fs.stat(source)).size;
    const digest = await mediaDigest(source);
    const storage = s3 ? "s3" : "local";
    const key = contentKey(digest, storage, ext);
    const item = (recordId: string, filename: string): MediaItem => {
      const title = filename.replace(/\.[^.]*$/, "");
      return {
        id: recordId,
        kind,
        title: loc(title, title, title),
        alt: loc("", "", ""),
        category: "all",
      };
    };
    return await withDigestLock(key, async () => {
      const existing = await db.mediaFile.findUnique({
        where: { urlKey: key },
      });
      if (existing) return item(existing.id, existing.filename);

      // Compare previously stored local files of the same encoded size and
      // MIME type; no download or database migration is needed.
      if (storage === "local") {
        const candidates = await db.mediaFile.findMany({
          where: {
            storage,
            size,
            mime,
            kind,
            NOT: { urlKey: { startsWith: "sha256-" } },
          },
        });
        for (const candidate of candidates) {
          const oldDigest = await mediaDigest(
            path.join(dataDir, "uploads", candidate.urlKey),
          ).catch(() => null);
          if (oldDigest === digest)
            return item(candidate.id, candidate.filename);
        }
      }
      const filename = path.basename(file.originalname).slice(0, 200);
      if (s3)
        await s3.send(
          new PutObjectCommand({
            Bucket: bucket,
            Key: prefix + key,
            Body: createReadStream(source),
            ContentLength: size,
            ContentType: mime,
            CacheControl: "private, max-age=3600",
          }),
        );
      else await fs.copyFile(source, path.join(dataDir, "uploads", key));
      try {
        await db.mediaFile.create({
          data: { id, filename, urlKey: key, mime, size, kind, storage },
        });
      } catch (error) {
        // A second process may already have registered these exact bytes.
        const winner = await db.mediaFile.findUnique({
          where: { urlKey: key },
        });
        if (winner) return item(winner.id, winner.filename);
        // Keep the content-addressed object on uncertain DB failure; a retry
        // rewrites the identical bytes instead of deleting a possible winner.
        throw error;
      }
      return item(id, filename);
    });
  } finally {
    await fs.unlink(input).catch(() => {});
    if (optimized) await fs.unlink(optimized).catch(() => {});
  }
}
export async function serveMedia(
  id: string,
  isAdmin: () => Promise<boolean>,
  res: Response,
) {
  const f = await db.mediaFile.findUnique({ where: { id } });
  if (!f) {
    res.sendStatus(404);
    return;
  }
  const published = await isPublicMedia(id);
  if (!published && !(await isAdmin())) {
    res.sendStatus(404);
    return;
  }
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader(
    "Cache-Control",
    published && f.storage === "local"
      ? "public, max-age=60"
      : "private, no-store",
  );
  if (f.storage === "s3" && s3) {
    const url = await getSignedUrl(
      s3,
      new GetObjectCommand({
        Bucket: bucket,
        Key: prefix + f.urlKey,
        ResponseContentType: f.mime,
      }),
      { expiresIn: 120 },
    );
    res.redirect(302, url);
    return;
  }
  if (f.storage !== "local") {
    res.sendStatus(503);
    return;
  }
  res.type(f.mime);
  res.sendFile(f.urlKey, {
    root: path.join(dataDir, "uploads"),
    dotfiles: "deny",
    cacheControl: false,
  });
}
export async function deleteOrphan(id: string) {
  return withMutationLock(async () => {
    const [draft, published] = await Promise.all([
      getDoc("draft"),
      getDoc("published"),
    ]);
    if (
      draft.media.some((m) => m.id === id) ||
      published.media.some((m) => m.id === id)
    )
      throw Error("MEDIA_IN_USE");
    const f = await db.mediaFile.findUnique({ where: { id } });
    if (!f) return;
    await withDigestLock(f.urlKey, async () => {
      if (f.storage === "s3") {
        if (!s3) throw Error("S3_NOT_CONFIGURED");
        await s3.send(
          new DeleteObjectCommand({ Bucket: bucket, Key: prefix + f.urlKey }),
        );
      } else
        await fs.unlink(path.join(dataDir, "uploads", f.urlKey)).catch((e) => {
          if (e.code !== "ENOENT") throw e;
        });
      await db.mediaFile.deleteMany({ where: { id } });
    });
  });
}
