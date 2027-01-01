import "./config.js";
import { PrismaClient } from "@prisma/client";
import {
  initialDocument,
  documentSchema,
  type SiteDocument,
} from "../../shared/content.js";
import { publicDocument } from "../../shared/publicDocument.js";
import { hashPassword } from "../../shared/auth.js";
export const db = new PrismaClient();
export async function initialize() {
  await db.$queryRawUnsafe("PRAGMA journal_mode=WAL;");
  await db.$queryRawUnsafe("PRAGMA busy_timeout=5000;");
  const initial = JSON.stringify(initialDocument());
  for (const key of ["published", "draft"])
    await db.document.upsert({
      where: { key },
      create: { key, data: initial },
      update: {},
    });
  if ((await db.admin.count()) === 0) {
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase(),
      password = process.env.ADMIN_PASSWORD;
    if (!email || !password || password.length < 14)
      console.warn(
        "Studio is locked. Set ADMIN_EMAIL and ADMIN_PASSWORD (minimum 14 characters), then restart.",
      );
    else {
      await db.admin.create({
        data: { email, passwordHash: await hashPassword(password) },
      });
      console.log(
        "Studio owner account initialized. Enable 2FA in Studio > Sicherheit.",
      );
    }
  }
  await (await import("./security.js")).initializeSecurity();
  await db.session.deleteMany({ where: { expiresAt: { lt: new Date() } } });
}
const docs = new Map<string, { raw: string; document: SiteDocument }>();
let publicCache:
  | { source: SiteDocument; document: SiteDocument; ids: Set<string> }
  | undefined;
export async function getDoc(
  key: "published" | "draft",
): Promise<SiteDocument> {
  const found = await db.document.findUniqueOrThrow({ where: { key } });
  const cached = docs.get(key);
  if (cached?.raw === found.data) return cached.document;
  const document = documentSchema.parse(JSON.parse(found.data));
  docs.set(key, { raw: found.data, document });
  return document;
}
/** Returns the same projection to the API, SSR and media authorization. */
async function getPublicSnapshot() {
  const source = await getDoc("published");
  if (publicCache?.source !== source) {
    const document = publicDocument(source);
    publicCache = {
      source,
      document,
      ids: new Set(document.media.map((m) => m.id)),
    };
  }
  return publicCache;
}
export async function getPublicDoc() {
  return (await getPublicSnapshot()).document;
}
export async function isPublicMedia(id: string) {
  return (await getPublicSnapshot()).ids.has(id);
}
export async function validateMedia(doc: SiteDocument) {
  const expected = new Map(doc.media.map((m) => [m.id, m.kind]));
  if (expected.size !== doc.media.length) throw Error("MEDIA_NOT_FOUND");
  if (!expected.size) return;
  const files = await db.mediaFile.findMany({
    where: { id: { in: [...expected.keys()] } },
    select: { id: true, kind: true },
  });
  if (files.length !== expected.size) throw Error("MEDIA_NOT_FOUND");
  if (files.some((f) => expected.get(f.id) !== f.kind))
    throw Error("INVALID_MEDIA_KIND");
}
export async function setDoc(key: "draft" | "published", data: SiteDocument) {
  await db.document.update({
    where: { key },
    data: { data: JSON.stringify(data) },
  });
}
