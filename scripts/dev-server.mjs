// Development API entrypoint. Root .env and data directory are preserved.
process.env.NODE_ENV = "development";
await import("../server/src/index.ts");
