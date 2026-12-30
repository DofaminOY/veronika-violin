import "./config.js";
import { PrismaClient } from "@prisma/client";
import {
  initialDocument,
  documentSchema,
  type SiteDocument,
} from "../../shared/content.js";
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
export async function getDoc(
  key: "published" | "draft",
): Promise<SiteDocument> {
  const found = await db.document.findUniqueOrThrow({ where: { key } });
  return documentSchema.parse(JSON.parse(found.data));
}
export async function validateMedia(doc: SiteDocument) {
  const n = await db.mediaFile.count({
    where: { id: { in: doc.media.map((m) => m.id) } },
  });
  if (n !== doc.media.length) throw Error("MEDIA_NOT_FOUND");
  const files = await db.mediaFile.findMany({
    where: { id: { in: doc.media.map((m) => m.id) } },
    select: { id: true, kind: true },
  });
  if (files.some((f) => doc.media.find((m) => m.id === f.id)?.kind !== f.kind))
    throw Error("INVALID_MEDIA_KIND");
}
export async function setDoc(key: "draft" | "published", data: SiteDocument) {
  await db.document.update({
    where: { key },
    data: { data: JSON.stringify(data) },
  });
}
