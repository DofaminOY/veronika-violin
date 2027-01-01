import {
  createCipheriv,
  createDecipheriv,
  createHmac,
  randomBytes,
} from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { Admin } from "@prisma/client";
import type { Request, Response } from "express";
import { ipKeyGenerator } from "express-rate-limit";
import { dataDir } from "./config.js";
import { db } from "./db.js";
import { totpCounter } from "../../shared/auth.js";
const keyPath = path.join(dataDir, "security.key");
let key: Buffer;
// Persistent encryption key, separate from database. Never commit it.
function encryptionKey() {
  if (key) return key;
  if (process.env.SECURITY_KEY) {
    if (!/^[a-fA-F0-9]{64}$/.test(process.env.SECURITY_KEY))
      throw Error("SECURITY_KEY must be 64 hex characters");
    return (key = Buffer.from(process.env.SECURITY_KEY, "hex"));
  }
  try {
    key = fs.readFileSync(keyPath);
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
    try {
      fs.writeFileSync(keyPath, randomBytes(32), { flag: "wx", mode: 0o600 });
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code !== "EEXIST") throw err;
    }
    key = fs.readFileSync(keyPath);
  }
  if (key.length !== 32) throw Error("Invalid data/security.key");
  return key;
}
export function encryptSecret(secret: string, adminId: string) {
  const nonce = randomBytes(12),
    cipher = createCipheriv("aes-256-gcm", encryptionKey(), nonce);
  cipher.setAAD(Buffer.from(adminId));
  const value = Buffer.concat([cipher.update(secret, "utf8"), cipher.final()]);
  return [
    "v1",
    nonce.toString("hex"),
    cipher.getAuthTag().toString("hex"),
    value.toString("hex"),
  ].join(":");
}
export function decryptSecret(value: string, adminId: string) {
  if (!value.startsWith("v1:")) throw Error("Unencrypted TOTP secret");
  const [, nonce, tag, encoded] = value.split(":");
  const decipher = createDecipheriv(
    "aes-256-gcm",
    encryptionKey(),
    Buffer.from(nonce, "hex"),
  );
  decipher.setAAD(Buffer.from(adminId));
  decipher.setAuthTag(Buffer.from(tag, "hex"));
  return Buffer.concat([
    decipher.update(Buffer.from(encoded, "hex")),
    decipher.final(),
  ]).toString("utf8");
}
export async function initializeSecurity() {
  const admins = await db.admin.findMany();
  // Refuse to generate a replacement key for already encrypted accounts.
  if (
    !process.env.SECURITY_KEY &&
    !fs.existsSync(keyPath) &&
    admins.some((a) => a.totpSecret?.startsWith("v1:"))
  )
    throw Error("Missing security.key: restore the original key from backup");
  encryptionKey();
  for (const a of admins) {
    if (a.totpSecret?.startsWith("v1:")) decryptSecret(a.totpSecret, a.id);
    else if (a.totpSecret)
      await db.admin.update({
        where: { id: a.id },
        data: { totpSecret: encryptSecret(a.totpSecret, a.id) },
      });
  }
  await db.admin.updateMany({
    where: { pendingTotpExpiresAt: null },
    data: { pendingTotp: null },
  });
  await pruneSecurity();
}
const digest = (value: string) =>
  createHmac("sha256", encryptionKey()).update(value).digest("hex");
export async function pruneSecurity() {
  await db.session.deleteMany({
    where: {
      OR: [
        { expiresAt: { lte: new Date() } },
        { lastSeenAt: { lt: new Date(Date.now() - 30 * 60_000) } },
      ],
    },
  });
  await db.authAttempt.deleteMany({
    where: { expiresAt: { lte: new Date() } },
  });
  await db.securityEvent.deleteMany({
    where: { createdAt: { lt: new Date(Date.now() - 90 * 86400000) } },
  });
}
export async function audit(type: string) {
  await db.securityEvent.create({ data: { type } });
}
// Atomic time-bucket counters; store only keyed hashes, not email or address.
export async function throttle(
  req: Request,
  res: Response,
  identity: string,
  scope = "login",
) {
  const now = Date.now(),
    duration = 15 * 60 * 1000,
    end = new Date((Math.floor(now / duration) + 1) * duration);
  const keys = [
    [`ip:${ipKeyGenerator(req.ip || "unknown")}`, 30],
    [`identity:${identity}`, 10],
  ] as const;
  const counts = await db.$transaction(
    keys.map(([kind]) =>
      db.authAttempt.upsert({
        where: { key: digest(`${scope}:${kind}:${end.getTime()}`) },
        create: {
          key: digest(`${scope}:${kind}:${end.getTime()}`),
          count: 1,
          expiresAt: end,
        },
        update: { count: { increment: 1 } },
      }),
    ),
  );
  if (counts.some((c, i) => c.count > keys[i][1])) {
    res.setHeader(
      "Retry-After",
      String(Math.max(1, Math.ceil((end.getTime() - now) / 1000))),
    );
    res.status(429).json({ error: "TOO_MANY_ATTEMPTS" });
    return false;
  }
  return true;
}
export function recoverySet(adminId: string) {
  const codes = Array.from({ length: 10 }, () =>
    randomBytes(16).toString("hex"),
  );
  return {
    codes,
    rows: codes.map((code) => ({
      adminId,
      digest: digest(`recovery:${adminId}:${code}`),
    })),
  };
}
export async function consumeFactor(
  admin: Admin,
  code: string,
  allowRecovery = true,
) {
  if (!admin.totpSecret) return false;
  if (allowRecovery && /^[a-fA-F0-9]{32}$/.test(code)) {
    const result = await db.recoveryCode.deleteMany({
      where: {
        adminId: admin.id,
        digest: digest(`recovery:${admin.id}:${code.toLowerCase()}`),
      },
    });
    if (result.count === 1) {
      await audit("RECOVERY_CODE_USED");
      return true;
    }
    return false;
  }
  const counter = totpCounter(decryptSecret(admin.totpSecret, admin.id), code);
  if (counter === null) return false;
  const result = await db.admin.updateMany({
    where: {
      id: admin.id,
      lastTotpCounter: { lt: counter },
      totpSecret: admin.totpSecret,
    },
    data: { lastTotpCounter: counter },
  });
  return result.count === 1;
}
