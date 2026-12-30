import { createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
export const newToken = (size = 32) => randomBytes(size).toString("base64url");
// OWASP scrypt alternative: N=2^15, r=8, p=3 (32 MiB per derivation).
const work = { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };
const legacy = { N: 16384, r: 8, p: 1, maxmem: 32 * 1024 * 1024 };
function derive(
  password: string,
  salt: string,
  options: typeof work,
): Promise<Buffer> {
  return new Promise((resolve, reject) =>
    scrypt(password, salt, 64, options, (err, key) =>
      err ? reject(err) : resolve(key),
    ),
  );
}
export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  return `s2:${salt}:${(await derive(password, salt, work)).toString("hex")}`;
}
export async function verifyPassword(password: string, encoded: string) {
  try {
    const modern = encoded.startsWith("s2:");
    const [salt, hash] = (modern ? encoded.slice(3) : encoded).split(":");
    if (!/^[a-f0-9]{32}$/.test(salt) || !/^[a-f0-9]{128}$/.test(hash))
      return false;
    return timingSafeEqual(
      Buffer.from(hash, "hex"),
      await derive(password, salt, modern ? work : legacy),
    );
  } catch {
    return false;
  }
}
export function newTotpSecret() {
  let bits = 0,
    v = 0,
    s = "";
  for (const byte of randomBytes(20)) {
    v = (v << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      s += alphabet[(v >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits) s += alphabet[(v << (5 - bits)) & 31];
  return s;
}
function decodeBase32(secret: string) {
  let bits = 0,
    v = 0;
  const bytes: number[] = [];
  for (const char of secret.replace(/=+$/g, "")) {
    const idx = alphabet.indexOf(char);
    if (idx < 0) throw Error("Invalid TOTP secret");
    v = (v << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      bytes.push((v >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return Buffer.from(bytes);
}
export function totp(secret: string, time = Date.now()) {
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(Math.floor(time / 30000)));
  const h = createHmac("sha1", decodeBase32(secret)).update(counter).digest();
  const offset = h[h.length - 1] & 15;
  return ((h.readUInt32BE(offset) & 0x7fffffff) % 1000000)
    .toString()
    .padStart(6, "0");
}
export function totpCounter(
  secret: string,
  code: string,
  time = Date.now(),
): number | null {
  if (!/^\d{6}$/.test(code)) return null;
  for (const delta of [0, -1, 1]) {
    const t = time + delta * 30000;
    if (timingSafeEqual(Buffer.from(totp(secret, t)), Buffer.from(code)))
      return Math.floor(t / 30000);
  }
  return null;
}
export const verifyTotp = (secret: string, code: string, time = Date.now()) =>
  totpCounter(secret, code, time) !== null;
