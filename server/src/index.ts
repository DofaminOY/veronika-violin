import "./config.js";
import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import path from "node:path";
import fs from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { ZodError } from "zod";
import {
  appOrigin,
  production,
  publicUrl,
  root,
  clientOrigin,
} from "./config.js";
import { initialize, getDoc, getPublicDoc, db } from "./db.js";
import { pruneSecurity } from "./security.js";
import { api, mediaRouter } from "./api.js";
import { session } from "./session.js";
import { getLanguage, publicRoutes, pageTitle } from "../../shared/routes.js";
import { languages, text } from "../../shared/content.js";
const app = express();
app.disable("x-powered-by");
app.set("trust proxy", Number(process.env.TRUST_PROXY || 0));
app.use(
  helmet({
    contentSecurityPolicy: production
      ? {
          directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            imgSrc: ["'self'", "data:", "https:"],
            mediaSrc: ["'self'", "blob:", "https:"],
            connectSrc: ["'self'", "https:"],
            fontSrc: ["'self'", "data:"],
            formAction: ["'self'"],
            frameAncestors: ["'none'"],
          },
        }
      : false,
    crossOriginEmbedderPolicy: false,
    strictTransportSecurity:
      production && appOrigin.startsWith("https:") ? undefined : false,
  }),
);
app.use(cookieParser());
app.use(express.json({ limit: "2mb" }));
app.use("/api", api);
app.use("/media", mediaRouter);
app.get("/health", async (_req, res) => {
  await db.$queryRaw`SELECT 1`;
  res.json({ ok: true });
});
const escapeXml = (s: string) =>
  s.replace(
    /[<>&"']/g,
    (x) =>
      ({
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;",
        '"': "&quot;",
        "'": "&apos;",
      })[x] || x,
  );
app.get("/sitemap.xml", (_req, res) =>
  res
    .type("application/xml")
    .send(
      '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
        publicRoutes
          .map((p) => "<url><loc>" + escapeXml(publicUrl + p) + "</loc></url>")
          .join("") +
        "</urlset>",
    ),
);
app.get("/robots.txt", (_req, res) =>
  res
    .type("text/plain")
    .send(
      "User-agent: *\nDisallow: /admin\nDisallow: /preview\nDisallow: /api\nSitemap: " +
        publicUrl +
        "/sitemap.xml\n",
    ),
);
const apiOnly = !production && process.env.VV_SSR_DEV !== "1";
app.get("/", (_req, res) =>
  res.redirect(302, apiOnly ? clientOrigin + "/de" : "/de"),
);
const vite =
  !production && !apiOnly
    ? await (
        await import("vite")
      ).createServer({
        root: path.join(root, "client"),
        configFile: path.join(root, "client/vite.config.ts"),
        server: { middlewareMode: true },
        appType: "custom",
      })
    : undefined;
if (vite) app.use(vite.middlewares);
else if (production)
  app.use(
    express.static(path.join(root, "dist/client"), {
      index: false,
      maxAge: "1h",
      setHeaders(res, filename) {
        if (filename.includes(path.sep + "assets" + path.sep))
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
      },
    }),
  );
const renderer = production
  ? await import(
      pathToFileURL(path.join(root, "dist/ssr/entry-server.js")).href
    )
  : null;
const productionTemplate = production
  ? await fs.readFile(path.join(root, "dist/client/index.html"), "utf8")
  : null;
app.get(/.*/, async (req, res) => {
  if (
    req.path === "/api" ||
    req.path === "/media" ||
    req.path.startsWith("/api/") ||
    req.path.startsWith("/media/")
  ) {
    res.sendStatus(404);
    return;
  }
  if (apiOnly) {
    res.redirect(302, clientOrigin + req.originalUrl);
    return;
  }
  const preview = req.path.startsWith("/preview/");
  const isAdmin = req.path === "/admin" || req.path.startsWith("/admin/");
  if (!preview && !isAdmin && !publicRoutes.includes(req.path)) {
    res.status(404);
  }
  if (preview && !(await session(req))) {
    res.redirect("/admin");
    return;
  }
  const displayPath = preview ? req.path.replace(/^\/preview/, "") : req.path;
  const doc = preview ? await getDoc("draft") : await getPublicDoc(),
    lang = getLanguage(displayPath);
  const state = { document: doc, preview };
  const raw =
    productionTemplate ??
    (await fs.readFile(
      path.join(
        root,
        production ? "dist/client/index.html" : "client/index.html",
      ),
      "utf8",
    ));
  const template = vite
    ? await vite.transformIndexHtml(req.originalUrl, raw)
    : raw;
  const mod = renderer || (await vite!.ssrLoadModule("/src/entry-server.tsx"));
  const search = new URL(req.originalUrl, appOrigin).search;
  const html = isAdmin ? "" : mod.render(displayPath + search, state);
  const canonical = publicUrl + displayPath;
  const description = text(doc, lang, "seoDescription");
  const segment = displayPath.split("/").slice(2).join("/");
  const title = pageTitle(doc, displayPath);
  const seo =
    preview || isAdmin
      ? '<meta name="robots" content="noindex,nofollow"><title>Veronika Studio</title>'
      : `${res.statusCode === 404 ? '<meta name="robots" content="noindex,nofollow">' : ""}<title>${escapeXml(title)}</title><meta name="description" content="${escapeXml(description)}"><link rel="canonical" href="${escapeXml(canonical)}">${languages.map((l) => '<link rel="alternate" hreflang="' + l + '" href="' + escapeXml(publicUrl + "/" + l + (segment ? "/" + segment : "")) + '">').join("")}<link rel="alternate" hreflang="x-default" href="${escapeXml(publicUrl + "/de" + (segment ? "/" + segment : ""))}"><meta property="og:title" content="${escapeXml(title)}"><meta property="og:description" content="${escapeXml(description)}"><meta property="og:type" content="website">${doc.ogImage ? '<meta property="og:image" content="' + escapeXml(publicUrl + "/media/" + doc.ogImage) + '">' : ""}`;
  // JSON is non-executable and "<" is escaped to prevent closing the script element.
  const initial = JSON.stringify(state)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
  res.setHeader("Cache-Control", "no-store");
  res.type("html").send(
    template
      .replace('<html lang="de">', '<html lang="' + lang + '">')
      .replace("<!--app-html-->", () => html)
      .replace("<!--seo-head-->", () => seo)
      .replace(
        "<!--initial-state-->",
        () =>
          '<script type="application/json" id="initial-state">' +
          initial +
          "</script>",
      ),
  );
});
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (res.headersSent) return _next(err);
  const e = err as {
    code?: string;
    message?: string;
    name?: string;
    type?: string;
  };
  if (e.type === "entity.too.large") {
    res.status(413).json({ error: "FILE_TOO_LARGE" });
    return;
  }
  if (e.type === "entity.parse.failed") {
    res.status(400).json({ error: "INVALID_FIELDS" });
    return;
  }
  if (e instanceof ZodError) {
    res.status(400).json({ error: "INVALID_FIELDS" });
    return;
  }
  const known = [
    "UNSUPPORTED_MEDIA",
    "IMAGE_TOO_LARGE",
    "MEDIA_IN_USE",
    "MEDIA_NOT_FOUND",
    "INVALID_MEDIA_KIND",
    "S3_NOT_CONFIGURED",
    "LIMIT_FILE_SIZE",
    "LIMIT_UNEXPECTED_FILE",
    "LIMIT_PART_COUNT",
    "LIMIT_FIELD_COUNT",
    "LIMIT_FIELD_KEY",
    "LIMIT_FIELD_VALUE",
    "LIMIT_FILE_COUNT",
  ];
  if (e.code === "LIMIT_FILE_SIZE") {
    res.status(413).json({ error: "FILE_TOO_LARGE" });
    return;
  }
  if (known.includes(e.message || "") || known.includes(e.code || "")) {
    res
      .status(400)
      .json({ error: e.code && known.includes(e.code) ? e.code : e.message });
    return;
  }
  console.error("Request failed", e.name || "Error", e.code || "");
  res.status(500).json({ error: "SERVER_ERROR" });
});
await initialize();
setInterval(() => {
  void pruneSecurity().catch(() =>
    console.error("Security maintenance failed"),
  );
}, 60 * 60_000).unref();
const port = Number(process.env.PORT || 3000);
app.listen(port, production ? "0.0.0.0" : "127.0.0.1", () =>
  console.log("Veronika Violin API listening on http://localhost:" + port),
);
