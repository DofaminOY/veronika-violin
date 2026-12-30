// Optional production-like SSR debugging without the separate Vite dev server.
process.env.VV_SSR_DEV = "1";
process.env.NODE_ENV = "development";
await import("../server/src/index.ts");
