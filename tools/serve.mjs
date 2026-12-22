// Local preview: serves the repo under /sarniasites-v4/ exactly like GitHub Pages does.
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), base = "/sarniasites-v4";
const T = { html: "text/html; charset=utf-8", css: "text/css", js: "text/javascript", json: "application/json", svg: "image/svg+xml", webp: "image/webp", jpg: "image/jpeg", png: "image/png", woff2: "font/woff2", webmanifest: "application/manifest+json" };
http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, "http://x").pathname);
  if (p === "/" || p === base) { r.writeHead(302, { location: base + "/" }); return r.end(); }
  if (p.startsWith(base)) p = p.slice(base.length);
  let f = path.join(root, p); if (!f.startsWith(root)) { r.writeHead(403); return r.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) { if (!p.endsWith("/")) { r.writeHead(301, { location: base + p + "/" }); return r.end(); } f = path.join(f, "index.html"); }
  if (!fs.existsSync(f)) { r.writeHead(404, { "content-type": T.html }); const n = path.join(root, "404.html"); return r.end(fs.existsSync(n) ? fs.readFileSync(n) : "404"); }
  r.writeHead(200, { "content-type": T[path.extname(f).slice(1)] || "application/octet-stream", "cache-control": "no-store" }); fs.createReadStream(f).pipe(r);
}).listen(4181, () => console.log("http://localhost:4181" + base + "/"));
