import { UPLOAD_WINDOW_LIMIT } from "../../shared/mediaLibrary.js";
import { withMutationLock } from "./mutationLock.js";
import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import multer from "multer";
import path from "node:path";
import { z } from "zod";
import QRCode from "qrcode";
import { db, getDoc, getPublicDoc, setDoc, validateMedia } from "./db.js";
import {
  requireAdmin,
  createSession,
  destroySession,
  session,
  sameOrigin,
} from "./session.js";
import {
  hashPassword,
  verifyPassword,
  newTotpSecret,
  totpCounter,
} from "../../shared/auth.js";
import {
  bookingSchema,
  bookingStatuses,
  documentSchema,
  today,
  defaultCopy,
  languages,
} from "../../shared/content.js";
import { dataDir, maxUpload, production } from "./config.js";
import { serveMedia, uploadMedia, deleteOrphan } from "./storage.js";
import { notifyBooking, mailConfigured } from "./mail.js";
import type { Admin } from "@prisma/client";
import {
  audit,
  throttle,
  encryptSecret,
  decryptSecret,
  consumeFactor,
  recoverySet,
} from "./security.js";
export const api = Router();
api.use(sameOrigin);
api.use("/admin", (_req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 60,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "TOO_MANY_ATTEMPTS" },
});
const bookingLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 8,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "RATE_LIMIT" },
});
const uploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: UPLOAD_WINDOW_LIMIT,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "RATE_LIMIT" },
});
const dummy = await hashPassword("not-a-real-user-credential");
const loginSchema = z.object({
  email: z.string().trim().pipe(z.email().max(200)),
  password: z.string().min(1).max(200),
  code: z.string().max(32).optional(),
});
api.get("/public", async (_req, res) => {
  res.setHeader("Cache-Control", "no-cache");
  res.json(await getPublicDoc());
});
api.post("/booking", bookingLimiter, async (req, res) => {
  const parsed = bookingSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "INVALID_FIELDS" });
    return;
  }
  const b = parsed.data;
  if (b.date < today()) {
    res.status(400).json({ error: "INVALID_DATE" });
    return;
  }
  const booked = await withMutationLock(async () => {
    const doc = await getDoc("published");
    if (
      doc.blockedDates.includes(b.date) ||
      (await db.booking.count({ where: { date: b.date, status: "confirmed" } }))
    ) {
      return null;
    }
    return db.booking.create({
      data: {
        name: b.name,
        email: b.email,
        phone: b.phone,
        type: b.type,
        date: b.date,
        location: b.location,
        message: b.message,
        language: b.language,
        emailState: mailConfigured ? "pending" : "not_configured",
      },
    });
  });
  if (!booked) {
    res.status(409).json({ error: "DATE_UNAVAILABLE" });
    return;
  }
  // Request persistence is independent of the SMTP provider. Background notification never reports false success.
  void notifyBooking(b, booked.id)
    .then((emailState) =>
      db.booking.update({ where: { id: booked.id }, data: { emailState } }),
    )
    .catch(() =>
      db.booking.update({
        where: { id: booked.id },
        data: { emailState: "failed" },
      }),
    )
    .catch(() => {});
  res.status(201).json({ id: booked.id, mailConfigured });
});
api.post("/admin/login", authLimiter, async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "INVALID_LOGIN" });
    return;
  }
  const { email, password, code } = parsed.data;
  const normalized = email.trim().toLowerCase();
  if (!(await throttle(req, res, normalized))) return;
  const a = await db.admin.findUnique({ where: { email: normalized } });
  const ok = await verifyPassword(password, a?.passwordHash || dummy);
  if (!a || !ok) {
    await audit("LOGIN_FAILED");
    res.status(401).json({ error: "INVALID_LOGIN" });
    return;
  }
  if (production && !a.totpSecret) {
    await audit("MFA_ENROLLMENT_REQUIRED");
    res.status(403).json({ error: "MFA_ENROLLMENT_REQUIRED" });
    return;
  }
  if (a.totpSecret && !code) {
    res.status(401).json({ error: "TOTP_REQUIRED" });
    return;
  }
  if (a.totpSecret && !(await consumeFactor(a, code || ""))) {
    await audit("MFA_FAILED");
    res.status(401).json({ error: "INVALID_CODE" });
    return;
  }
  if (!a.passwordHash.startsWith("s2:")) {
    await db.admin.updateMany({
      where: { id: a.id, passwordHash: a.passwordHash },
      data: { passwordHash: await hashPassword(password) },
    });
  }
  await destroySession(req, res);
  const csrf = await createSession(res, a.id);
  await audit("LOGIN_SUCCESS");
  res.json({ email: a.email, csrf, twoFactor: Boolean(a.totpSecret) });
});
api.get("/admin/session", async (req, res) => {
  const s = await session(req);
  if (!s) {
    res.status(401).json({ error: "UNAUTHORIZED" });
    return;
  }
  res.setHeader("Cache-Control", "no-store");
  res.json({
    email: s.admin.email,
    csrf: s.csrf,
    twoFactor: Boolean(s.admin.totpSecret),
  });
});
api.use("/admin", requireAdmin);
api.post("/admin/logout", async (req, res) => {
  await destroySession(req, res);
  await audit("LOGOUT");
  res.json({ ok: true });
});
api.get("/admin/draft", async (_req, res) => {
  res.json(await getDoc("draft"));
});
api.get("/admin/published", async (_req, res) => {
  res.json(await getDoc("published"));
});
api.put("/admin/draft", async (req, res) => {
  const p = documentSchema.safeParse(req.body);
  if (!p.success) {
    res.status(400).json({
      error: "INVALID_DOCUMENT",
      issues: p.error.issues.map((i) => ({
        path: i.path,
        message: i.message,
      })),
    });
    return;
  }
  await withMutationLock(async () => {
    await validateMedia(p.data);
    await setDoc("draft", p.data);
  });
  res.json(p.data);
});
api.post("/admin/publish", async (_req, res) => {
  await withMutationLock(async () => {
    const doc = await getDoc("draft");
    if (
      (production || process.env.REQUIRE_LEGAL_FOR_PUBLISH === "true") &&
      (!doc.legalReviewed ||
        languages.some((l) =>
          [
            ["legalBody", doc.copy[l].legalBody],
            ["privacyBody", doc.copy[l].privacyBody],
          ].some(
            ([k, v]) =>
              !v.trim() ||
              v === defaultCopy[l][k as "legalBody" | "privacyBody"],
          ),
        ))
    ) {
      res.status(400).json({ error: "LEGAL_REVIEW_REQUIRED" });
      return;
    }
    // A save and publication are independent intentional actions.
    await validateMedia(doc);
    await setDoc("published", doc);
    res.json({ ok: true });
  });
});
const upload = multer({
  dest: path.join(dataDir, "tmp"),
  limits: { fileSize: maxUpload, files: 1, fields: 1, parts: 3 },
});
api.post(
  "/admin/media",
  uploadLimiter,
  upload.single("file"),
  async (req, res) => {
    if (!req.file) {
      res.status(400).json({ error: "FILE_REQUIRED" });
      return;
    }
    res.status(201).json(await uploadMedia(req.file));
  },
);
api.get("/admin/media/files", async (_req, res) => {
  const files = await db.mediaFile.findMany({ orderBy: { createdAt: "desc" } });
  res.json(
    files.map(({ id, filename, kind, size, createdAt }) => ({
      id,
      filename,
      kind,
      size,
      createdAt,
    })),
  );
});
api.delete("/admin/media/:id", async (req, res) => {
  const id = z.uuid().parse(req.params.id);
  await deleteOrphan(id);
  res.json({ ok: true });
});
api.get("/admin/bookings", async (_req, res) => {
  const entries = await db.booking.findMany({
    take: 500,
    orderBy: { createdAt: "desc" },
  });
  res.json(entries);
});
api.patch("/admin/bookings/:id", async (req, res) => {
  const p = z.object({ status: z.enum(bookingStatuses) }).safeParse(req.body);
  if (!p.success) {
    res.status(400).json({ error: "INVALID_STATUS" });
    return;
  }
  await withMutationLock(async () => {
    const entry = await db.booking.findUnique({
      where: { id: req.params.id as string },
    });
    if (!entry) {
      res.sendStatus(404);
      return;
    }
    if (
      p.data.status === "confirmed" &&
      (await db.booking.count({
        where: { date: entry.date, status: "confirmed", id: { not: entry.id } },
      }))
    ) {
      res.status(409).json({ error: "DATE_ALREADY_CONFIRMED" });
      return;
    }
    res.json(
      await db.booking.update({
        where: { id: entry.id },
        data: { status: p.data.status },
      }),
    );
  });
});
api.delete("/admin/bookings/:id", async (req, res) => {
  await withMutationLock(() =>
    db.booking.deleteMany({ where: { id: req.params.id as string } }),
  );
  res.json({ ok: true });
});
api.get("/admin/settings", (_req, res) => {
  res.json({
    mailConfigured,
    storage: process.env.S3_BUCKET ? "S3" : "Local disk",
    production,
  });
});
api.post("/admin/security/setup", authLimiter, async (req, res) => {
  const a = res.locals.admin as Admin;
  if (!(await throttle(req, res, a.id, "security"))) return;
  const p = z.object({ password: z.string().max(200) }).safeParse(req.body);
  if (!p.success || !(await verifyPassword(p.data.password, a.passwordHash))) {
    res.status(401).json({ error: "INVALID_PASSWORD" });
    return;
  }
  if (a.totpSecret) {
    res.status(400).json({ error: "ALREADY_ENABLED" });
    return;
  }
  const secret = newTotpSecret();
  await db.admin.update({
    where: { id: a.id },
    data: {
      pendingTotp: encryptSecret(secret, a.id),
      pendingTotpExpiresAt: new Date(Date.now() + 10 * 60_000),
    },
  });
  const uri =
    "otpauth://totp/" +
    encodeURIComponent("Veronika Studio:" + a.email) +
    "?secret=" +
    secret +
    "&issuer=" +
    encodeURIComponent("Veronika Studio") +
    "&algorithm=SHA1&digits=6&period=30";
  res.json({ secret, qr: await QRCode.toDataURL(uri) });
});
api.post("/admin/security/enable", authLimiter, async (req, res) => {
  const a = res.locals.admin as Admin;
  if (!(await throttle(req, res, a.id, "security"))) return;
  const p = z.object({ code: z.string().regex(/^\d{6}$/) }).safeParse(req.body);
  const counter =
    p.success &&
    a.pendingTotp &&
    a.pendingTotpExpiresAt &&
    a.pendingTotpExpiresAt > new Date() &&
    !a.totpSecret
      ? totpCounter(decryptSecret(a.pendingTotp, a.id), p.data.code)
      : null;
  if (counter === null) {
    res.status(400).json({ error: "INVALID_CODE" });
    return;
  }
  const { codes, rows } = recoverySet(a.id);
  const enabled = await db.$transaction(async (tx) => {
    const changed = await tx.admin.updateMany({
      where: {
        id: a.id,
        totpSecret: null,
        pendingTotp: a.pendingTotp,
        pendingTotpExpiresAt: { gt: new Date() },
      },
      data: {
        totpSecret: a.pendingTotp,
        pendingTotp: null,
        pendingTotpExpiresAt: null,
        lastTotpCounter: counter,
      },
    });
    if (!changed.count) return false;
    await tx.recoveryCode.deleteMany({ where: { adminId: a.id } });
    await tx.recoveryCode.createMany({ data: rows });
    await tx.session.deleteMany({ where: { adminId: a.id } });
    return true;
  });
  if (!enabled) {
    res.status(409).json({ error: "INVALID_CODE" });
    return;
  }
  await destroySession(req, res);
  await audit("MFA_ENABLED");
  res.json({ ok: true, codes });
});
api.post("/admin/security/password", authLimiter, async (req, res) => {
  const a = res.locals.admin as Admin;
  if (!(await throttle(req, res, a.id, "security"))) return;
  const p = z
    .object({
      current: z.string().max(200),
      next: z.string().min(14).max(200),
      code: z.string().max(32).optional(),
    })
    .safeParse(req.body);
  if (
    !p.success ||
    !(await verifyPassword(p.data.current, a.passwordHash)) ||
    (a.totpSecret && !(await consumeFactor(a, p.data.code || "")))
  ) {
    res.status(400).json({ error: "INVALID_PASSWORD_OR_CODE" });
    return;
  }
  await db.$transaction([
    db.admin.update({
      where: { id: a.id },
      data: { passwordHash: await hashPassword(p.data.next) },
    }),
    db.session.deleteMany({ where: { adminId: a.id } }),
  ]);
  await destroySession(req, res);
  await audit("PASSWORD_CHANGED");
  res.json({ ok: true });
});
api.post("/admin/security/recovery", authLimiter, async (req, res) => {
  const a = res.locals.admin as Admin;
  if (!(await throttle(req, res, a.id, "security"))) return;
  const p = z
    .object({
      password: z.string().max(200),
      code: z.string().regex(/^\d{6}$/),
    })
    .safeParse(req.body);
  if (
    !p.success ||
    !(await verifyPassword(p.data.password, a.passwordHash)) ||
    !(await consumeFactor(a, p.data.code, false))
  ) {
    res.status(400).json({ error: "INVALID_PASSWORD_OR_CODE" });
    return;
  }
  const { codes, rows } = recoverySet(a.id);
  await db.$transaction([
    db.recoveryCode.deleteMany({ where: { adminId: a.id } }),
    db.recoveryCode.createMany({ data: rows }),
  ]);
  await audit("RECOVERY_CODES_REGENERATED");
  res.json({ codes });
});
api.get("/admin/security/events", async (_req, res) => {
  const a = res.locals.admin as Admin;
  const events = await db.securityEvent.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
    select: { id: true, type: true, createdAt: true },
  });
  const recoveryRemaining = await db.recoveryCode.count({
    where: { adminId: a.id },
  });
  const activeSessions = await db.session.count({
    where: {
      adminId: a.id,
      expiresAt: { gt: new Date() },
      lastSeenAt: { gt: new Date(Date.now() - 30 * 60_000) },
    },
  });
  res.json({ events, recoveryRemaining, activeSessions });
});
api.post("/admin/security/revoke-other", async (_req, res) => {
  await db.session.deleteMany({
    where: {
      adminId: res.locals.admin.id,
      tokenHash: { not: res.locals.session.tokenHash },
    },
  });
  await audit("OTHER_SESSIONS_REVOKED");
  res.json({ ok: true });
});
export const mediaRouter = Router();
mediaRouter.get("/:id", async (req, res) => {
  const id = z.uuid().safeParse(req.params.id);
  if (!id.success) {
    res.sendStatus(404);
    return;
  }
  await serveMedia(id.data, () => session(req).then(Boolean), res);
});
