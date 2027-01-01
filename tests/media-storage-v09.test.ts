import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, copyFile, rm, readdir, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";
import { randomUUID } from "node:crypto";
import { mediaDigest, contentKey } from "../server/src/mediaDigest.js";

test("v0.9 local upload deduplicates old and new encoded files and stores 100 distinct photos", async () => {
  const dir = await mkdtemp(join(tmpdir(), "vv-media-v09-"));
  const before = {
    DATA_DIR: process.env.DATA_DIR,
    DATABASE_URL: process.env.DATABASE_URL,
    S3_BUCKET: process.env.S3_BUCKET,
    NODE_ENV: process.env.NODE_ENV,
  };
  process.env.DATA_DIR = dir;
  process.env.DATABASE_URL = "file:" + join(dir, "test.db");
  process.env.S3_BUCKET = "";
  process.env.NODE_ENV = "test";
  let database: (typeof import("../server/src/db.js"))["db"] | undefined;
  try {
    const { db } = await import("../server/src/db.js");
    database = db;
    await db.$executeRawUnsafe(
      'CREATE TABLE "MediaFile" ("id" TEXT NOT NULL PRIMARY KEY, "filename" TEXT NOT NULL, "urlKey" TEXT NOT NULL UNIQUE, "mime" TEXT NOT NULL, "size" INTEGER NOT NULL, "kind" TEXT NOT NULL, "storage" TEXT NOT NULL, "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP)',
    );
    const { uploadMedia } = await import("../server/src/storage.js");
    const input = join(dir, "original.png");
    async function fixture(n: number) {
      // Distinct colors and lossless input; same actual image data for retries.
      await sharp({
        create: {
          width: 24,
          height: 24,
          channels: 3,
          background: {
            r: (n % 5) * 55,
            g: (Math.floor(n / 5) % 5) * 55,
            b: Math.floor(n / 25) * 65,
          },
        },
      })
        .png()
        .toFile(input);
    }
    const upload = async (name: string) => {
      const p = join(dir, "tmp", randomUUID());
      await copyFile(input, p);
      return uploadMedia({
        path: p,
        originalname: name,
        size: (await stat(p)).size,
      } as Express.Multer.File);
    };
    await fixture(0);
    // Seed a genuine v0.8-style optimized local file with UUID key.
    const oldId = randomUUID(),
      oldKey = oldId + ".webp",
      oldPath = join(dir, "uploads", oldKey);
    await sharp(input, { limitInputPixels: 40_000_000, failOn: "error" })
      .rotate()
      .resize({
        width: 2560,
        height: 2560,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 84 })
      .toFile(oldPath);
    await db.mediaFile.create({
      data: {
        id: oldId,
        urlKey: oldKey,
        filename: "legacy.png",
        mime: "image/webp",
        size: (await stat(oldPath)).size,
        kind: "image",
        storage: "local",
      },
    });
    assert.equal((await upload("renamed.png")).id, oldId);
    await fixture(1);
    const [a, b] = await Promise.all([upload("one.png"), upload("copy.png")]);
    assert.equal(a.id, b.id);
    const row = await db.mediaFile.findUniqueOrThrow({ where: { id: a.id } });
    assert.equal(
      row.urlKey,
      contentKey(
        await mediaDigest(join(dir, "uploads", row.urlKey)),
        "local",
        "webp",
      ),
    );
    for (let n = 2; n < 100; n++) {
      await fixture(n);
      await upload("photo-" + n + ".png");
    }
    assert.equal(await db.mediaFile.count(), 100);
    assert.equal((await readdir(join(dir, "uploads"))).length, 100);
    assert.equal((await readdir(join(dir, "tmp"))).length, 0);
  } finally {
    await database?.$disconnect();
    for (const [key, value] of Object.entries(before)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
    await rm(dir, {
      recursive: true,
      force: true,
      maxRetries: 3,
      retryDelay: 100,
    });
  }
});
