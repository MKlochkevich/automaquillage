/* Local dev server: the same site + API as on Vercel, at http://localhost:3000
   Usage: npm run dev   (reads .env from the project root, needs DATABASE_URL for the CRM / forms) */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
for (const line of fs.existsSync(path.join(ROOT, ".env")) ? fs.readFileSync(path.join(ROOT, ".env"), "utf8").split("\n") : []) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
  if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
}
const { default: handle } = await import("../api/_lib/app.js");

const PORT = +process.env.PORT || 3000;
// same public surface as the Vercel deployment (.vercelignore): sources, tools and secrets are never served
const PRIVATE = /^\/(\.|content\/|tools\/|server\/|supabase\/|api\/|node_modules\/|images\/volane\/|README|package)/;
const MIME = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp",
  ".svg": "image/svg+xml", ".mp4": "video/mp4", ".ico": "image/x-icon",
};

function serveFile(req, res, file) {
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); return res.end("Not found"); }
    const head = { "Content-Type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-cache", "Accept-Ranges": "bytes" };
    const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || ""); // Safari needs ranges for <video>
    if (m) {
      const start = m[1] === "" ? st.size - Number(m[2]) : Number(m[1]);
      const end = m[1] !== "" && m[2] !== "" ? Math.min(Number(m[2]), st.size - 1) : st.size - 1;
      res.writeHead(206, { ...head, "Content-Range": `bytes ${start}-${end}/${st.size}`, "Content-Length": end - start + 1 });
      return fs.createReadStream(file, { start, end }).pipe(res);
    }
    res.writeHead(200, { ...head, "Content-Length": st.size });
    fs.createReadStream(file).pipe(res);
  });
}

http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p.startsWith("/api/")) return handle(req, res);
  if (p === "/crm") { res.writeHead(301, { Location: "/crm/" }); return res.end(); }
  if (PRIVATE.test(p) || p.includes("..")) { res.writeHead(404); return res.end("Not found"); }
  serveFile(req, res, path.join(ROOT, p.endsWith("/") ? p + "index.html" : p));
}).listen(PORT, () => console.log(`Site: http://localhost:${PORT}/   CRM: http://localhost:${PORT}/crm/`));
