import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";

export async function mediaDigest(file: string): Promise<string> {
  const hash = createHash("sha256");
  for await (const chunk of createReadStream(file)) hash.update(chunk);
  return hash.digest("hex");
}

export function contentKey(
  digest: string,
  storage: "local" | "s3",
  extension: string,
): string {
  return `sha256-${storage}-${digest}.${extension}`;
}

// Serialize same-content writes within this single-server process.
const pending = new Map<string, Promise<void>>();
export async function withDigestLock<T>(
  key: string,
  action: () => Promise<T>,
): Promise<T> {
  const previous = pending.get(key) ?? Promise.resolve();
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  const queued = previous.then(() => gate);
  pending.set(key, queued);
  await previous;
  try {
    return await action();
  } finally {
    release();
    if (pending.get(key) === queued) pending.delete(key);
  }
}
