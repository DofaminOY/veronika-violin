import { createHash, timingSafeEqual } from "node:crypto";
import type { Request, Response, NextFunction } from "express";
import { db } from "./db.js";
import { newToken } from "../../shared/auth.js";
import { secureCookie, appOrigin, clientOrigin, production } from "./config.js";
const cookieName = "vv_session";
const ttl = 12 * 60 * 60 * 1000;
const hash = (token: string) =>
  createHash("sha256").update(token).digest("hex");
export async function createSession(res: Response, adminId: string) {
  const token = newToken(),
    csrf = newToken();
  await db.session.create({
    data: {
      tokenHash: hash(token),
      adminId,
      csrf,
      expiresAt: new Date(Date.now() + ttl),
    },
  });
  res.cookie(cookieName, token, {
    httpOnly: true,
    secure: secureCookie,
    sameSite: "strict",
    maxAge: ttl,
    path: "/",
  });
  return csrf;
}
export const session = async (req: Request) => {
  const token = req.cookies?.[cookieName];
  if (typeof token !== "string" || token.length > 100) return null;
  return db.session.findFirst({
    where: { tokenHash: hash(token), expiresAt: { gt: new Date() } },
    include: { admin: true },
  });
};
export async function destroySession(req: Request, res: Response) {
  const token = req.cookies?.[cookieName];
  if (typeof token === "string")
    await db.session.deleteMany({ where: { tokenHash: hash(token) } });
  res.clearCookie(cookieName, {
    httpOnly: true,
    secure: secureCookie,
    sameSite: "strict",
    path: "/",
  });
}
export function sameOrigin(req: Request, res: Response, next: NextFunction) {
  if (!["GET", "HEAD", "OPTIONS"].includes(req.method)) {
    const origin = req.get("origin");
    if (origin !== appOrigin && (production || origin !== clientOrigin)) {
      res.status(403).json({ error: "ORIGIN_REJECTED" });
      return;
    }
  }
  next();
}
export async function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const sess = await session(req);
  if (!sess) {
    res.status(401).json({ error: "UNAUTHORIZED" });
    return;
  }
  if (!["GET", "HEAD", "OPTIONS"].includes(req.method)) {
    const token = req.get("x-csrf-token") || "";
    const a = Buffer.from(token),
      b = Buffer.from(sess.csrf);
    if (a.length !== b.length || !timingSafeEqual(a, b)) {
      res.status(403).json({ error: "CSRF_REJECTED" });
      return;
    }
  }
  res.locals.admin = sess.admin;
  res.locals.session = sess;
  next();
}
