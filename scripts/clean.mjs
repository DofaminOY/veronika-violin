import { rm } from "node:fs/promises";
// Only generated production output. Never touch data/, .env or source files.
await rm(new URL("../dist/", import.meta.url), { recursive: true, force: true });
