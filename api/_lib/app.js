/* Automaquillage API: public tracking + lead endpoints, password-protected CRM endpoints.
   One handler for both the Vercel function (api/index.js) and the local dev server (server/dev.js). */
import crypto from "node:crypto";
import {
  q, one, stats, normalizeSource, zurichDay,
  SOURCES, STATUSES, SERVICES, MATERIALS, CONTACTS, EVENT_TYPES,
} from "./db.js";

const env = (k, d = "") => process.env[k] || d;

/* ---------------- helpers ---------------- */
const now = () => new Date().toISOString();
const str = (v, max = 120) => (typeof v === "string" ? v.trim().slice(0, max) : "") || null;
const oneOf = (v, list, fallback = null) => (list.includes(v) ? v : fallback);
const isDay = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s || "");

function send(res, code, body, headers = {}) {
  const isJson = typeof body !== "string" && !Buffer.isBuffer(body);
  res.writeHead(code, {
    "Content-Type": isJson ? "application/json; charset=utf-8" : "text/plain; charset=utf-8",
    "Cache-Control": "no-store",
    ...headers,
  });
  res.end(isJson ? JSON.stringify(body) : body);
}

class HttpError extends Error {}

// Vercel may already have parsed the body (req.body); the local server hands us the raw stream
async function readJson(req, limit = 20_000) {
  if (req.body !== undefined && req.body !== null) {
    const b = req.body;
    const text = typeof b === "string" ? b : Buffer.isBuffer(b) ? b.toString("utf8") : null;
    if (text === null) return typeof b === "object" ? b : {};
    if (text.length > limit) throw new HttpError("too large");
    try { return text ? JSON.parse(text) : {}; } catch { throw new HttpError("bad json"); }
  }
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > limit) { reject(new HttpError("too large")); req.destroy(); } else chunks.push(c);
    });
    req.on("end", () => {
      try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString("utf8")) : {}); }
      catch { reject(new HttpError("bad json")); }
    });
    req.on("error", reject);
  });
}

const clientIp = (req) => (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket?.remoteAddress || "";

/* Small in-memory rate limiter (per function instance): `max` hits per `windowMs` per key */
const buckets = new Map();
function limited(key, max, windowMs) {
  const t = Date.now();
  if (buckets.size > 5000) for (const [k, b] of buckets) if (t > b.reset) buckets.delete(k);
  const b = buckets.get(key);
  if (!b || t > b.reset) { buckets.set(key, { n: 1, reset: t + windowMs }); return false; }
  return ++b.n > max;
}

/* ---------------- session secret (env, or generated once and kept in the database) ---------------- */
let SECRET = env("SESSION_SECRET");
async function secret() {
  if (SECRET) return SECRET;
  const row = await one("SELECT v FROM meta WHERE k = 'secret'");
  if (row) return (SECRET = row.v);
  const s = crypto.randomBytes(32).toString("hex");
  await q("INSERT INTO meta (k, v) VALUES ('secret', $1) ON CONFLICT (k) DO NOTHING", [s]);
  return (SECRET = (await one("SELECT v FROM meta WHERE k = 'secret'")).v);
}

/* ---------------- auth (signed cookie) ---------------- */
const sign = (key, v) => crypto.createHmac("sha256", key).update(v).digest("base64url");
async function makeSession() {
  const exp = String(Date.now() + 30 * 24 * 3600 * 1000);
  return `${exp}.${sign(await secret(), exp)}`;
}
async function authed(req) {
  const m = (req.headers.cookie || "").match(/(?:^|;\s*)crm=([^;]+)/);
  if (!m) return false;
  const [exp, sig] = m[1].split(".");
  if (!exp || !sig || +exp < Date.now()) return false;
  const a = Buffer.from(sig), b = Buffer.from(sign(await secret(), exp));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
function passwordOk(input) {
  const pw = env("CRM_PASSWORD");
  if (pw.length < 8) return false; // refuse to run the CRM without a real password
  const a = crypto.createHash("sha256").update(String(input)).digest();
  const b = crypto.createHash("sha256").update(pw).digest();
  return crypto.timingSafeEqual(a, b);
}

/* ---------------- CORS for the public endpoints (only needed if the landing is on another domain) ---------------- */
function cors(req) {
  const allowed = env("ALLOWED_ORIGINS").split(",").map((s) => s.trim()).filter(Boolean);
  const origin = req.headers.origin;
  if (!origin || !allowed.includes(origin)) return {};
  return { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Allow-Methods": "POST, OPTIONS", Vary: "Origin" };
}

/* ---------------- attribution from the landing payload ---------------- */
function attribution(body) {
  const a = body.attr || {};
  return {
    source: normalizeSource(a),
    medium: str(a.utm_medium, 60),
    campaign: str(a.utm_campaign, 120),
    content: str(a.utm_content, 120),
    referrer: str(a.referrer, 300),
  };
}

/* ---------------- Telegram notification (optional) ---------------- */
const SERVICE_FR = { headliner: "Ciel de toit", seats: "Sièges", doors: "Panneaux de porte", wheel: "Volant", mats: "Tapis EVA", moto: "Selle moto" };
async function notify(lead) {
  const token = env("TELEGRAM_BOT_TOKEN"), chat = env("TELEGRAM_CHAT_ID");
  if (!token || !chat) return;
  const text = [
    `🚗 Nouvelle demande #${lead.id}`,
    `${lead.name} · ${lead.phone} (${lead.contact})`,
    `${JSON.parse(lead.services).map((s) => SERVICE_FR[s]).join(", ")}`,
    `${lead.car || "—"} · ${lead.finish || lead.material || ""}`,
    ...(lead.discount ? [`Remise combinée: ${lead.discount}`] : []),
    `Source: ${lead.source}${lead.campaign ? " / " + lead.campaign : ""} · ${(lead.lang || "").toUpperCase()}`,
  ].join("\n");
  // awaited (with a timeout): a serverless function may be frozen right after the response
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text }),
      signal: AbortSignal.timeout(3000),
    });
  } catch (e) { console.warn("telegram notify failed:", e.message); }
}

/* ---------------- public API ---------------- */
async function apiEvent(req, res) {
  if (limited("ev:" + clientIp(req), 120, 60_000)) return send(res, 429, { ok: false }, cors(req));
  const body = await readJson(req, 4000);
  const sid = str(body.sid, 40);
  const type = oneOf(body.type, EVENT_TYPES);
  if (!sid || !type) return send(res, 400, { ok: false }, cors(req));
  const a = attribution(body);
  const ua = req.headers["user-agent"] || "";
  const device = /mobile|iphone|android/i.test(ua) ? "mobile" : "desktop";
  const visitor = crypto.createHash("sha256").update(clientIp(req) + ua + (await secret())).digest("hex").slice(0, 16);
  await q(`INSERT INTO events (day, sid, type, source, medium, campaign, content, lang, referrer, device, visitor)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) ON CONFLICT (sid, type) DO NOTHING`,
    [zurichDay(), sid, type, a.source, a.medium, a.campaign, a.content, oneOf(body.lang, ["fr", "de", "pt"]), a.referrer, device, visitor]);
  send(res, 200, { ok: true }, cors(req));
}

async function apiLead(req, res) {
  if (limited("lead:" + clientIp(req), 6, 10 * 60_000)) return send(res, 429, { ok: false }, cors(req));
  const body = await readJson(req);
  const name = str(body.name, 80);
  const phone = str(body.phone, 30);
  const services = Array.isArray(body.services) ? [...new Set(body.services.filter((s) => SERVICES.includes(s)))] : [];
  if (!name || !phone || phone.replace(/\D/g, "").length < 9 || !services.length) {
    return send(res, 400, { ok: false, error: "invalid" }, cors(req));
  }
  const a = attribution(body);
  const spam = Boolean(body.website); // honeypot field, invisible to people
  const lead = await one(`
    INSERT INTO leads (day, sid, name, phone, services, car, material, finish, discount, contact, lang,
                       source, medium, campaign, content, referrer, status)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17) RETURNING *`,
    [zurichDay(), str(body.sid, 40), name, phone, JSON.stringify(services), str(body.car, 80),
     oneOf(body.material, MATERIALS), str(body.finish, 160), str(body.discount, 40), oneOf(body.contact, CONTACTS),
     oneOf(body.lang, ["fr", "de", "pt"]), a.source, a.medium, a.campaign, a.content, a.referrer, spam ? "spam" : "new"]);
  await q("INSERT INTO activity (lead_id, kind) VALUES ($1, 'created')", [lead.id]);
  if (!spam) await notify(lead);
  send(res, 200, { ok: true }, cors(req));
}

/* ---------------- CRM API (auth required) ---------------- */
function range(url) {
  const to = isDay(url.searchParams.get("to")) ? url.searchParams.get("to") : zurichDay();
  const from = isDay(url.searchParams.get("from")) ? url.searchParams.get("from") : "2000-01-01";
  return [from, to];
}

const leadOut = (l) => l && { ...l, services: JSON.parse(l.services) };

async function listLeads(url) {
  const [from, to] = range(url);
  const where = ["day BETWEEN $1 AND $2"];
  const args = [from, to];
  const status = url.searchParams.get("status");
  const source = url.searchParams.get("source");
  const qs = (url.searchParams.get("q") || "").trim();
  if (STATUSES.includes(status)) { args.push(status); where.push(`status = $${args.length}`); }
  else where.push("status <> 'spam'");
  if (SOURCES.includes(source)) { args.push(source); where.push(`source = $${args.length}`); }
  if (qs) {
    args.push(`%${qs}%`);
    const n = args.length;
    where.push(`(name ILIKE $${n} OR phone ILIKE $${n} OR car ILIKE $${n} OR campaign ILIKE $${n})`);
  }
  return (await q(`SELECT * FROM leads WHERE ${where.join(" AND ")} ORDER BY id DESC LIMIT 500`, args)).map(leadOut);
}

async function leadDetail(id) {
  const [lead, activity] = await Promise.all([
    one("SELECT * FROM leads WHERE id = $1", [id]),
    q("SELECT * FROM activity WHERE lead_id = $1 ORDER BY id DESC", [id]),
  ]);
  return { lead: leadOut(lead), activity };
}

async function patchLead(req, res, id) {
  const lead = await one("SELECT * FROM leads WHERE id = $1", [id]);
  if (!lead) return send(res, 404, { error: "not found" });
  const body = await readJson(req);
  const log = (kind, text) => q("INSERT INTO activity (lead_id, kind, text) VALUES ($1, $2, $3)", [id, kind, text]);
  if (body.status !== undefined && STATUSES.includes(body.status) && body.status !== lead.status) {
    await q("UPDATE leads SET status = $1, updated_at = now() WHERE id = $2", [body.status, id]);
    await log("status", `${lead.status}→${body.status}`);
  }
  if (body.amount !== undefined) {
    const amount = body.amount === null || body.amount === "" ? null : Math.max(0, Math.round(Number(body.amount) * 100) / 100);
    if (amount === null || Number.isFinite(amount)) {
      await q("UPDATE leads SET amount = $1, updated_at = now() WHERE id = $2", [amount, id]);
      if (amount !== lead.amount) await log("amount", amount === null ? "" : String(amount));
    }
  }
  if (typeof body.note === "string" && body.note.trim()) await log("note", body.note.trim().slice(0, 2000));
  send(res, 200, await leadDetail(id));
}

function csv(rows) {
  const cols = ["id", "created_at", "name", "phone", "services", "car", "material", "finish", "discount", "contact", "lang", "source", "medium", "campaign", "content", "status", "amount"];
  const esc = (v) => {
    let s = Array.isArray(v) ? v.join(" + ") : v instanceof Date ? v.toISOString() : v == null ? "" : String(v);
    if (/^[=+\-@]/.test(s)) s = "'" + s; // keep spreadsheet formulas inert
    return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return "﻿" + [cols.join(";"), ...rows.map((r) => cols.map((c) => esc(r[c])).join(";"))].join("\n");
}

async function crmApi(req, res, url) {
  const p = url.pathname;
  const m = req.method;

  if (p === "/api/login" && m === "POST") {
    if (limited("login:" + clientIp(req), 10, 15 * 60_000)) return send(res, 429, { error: "too many attempts" });
    const body = await readJson(req, 2000);
    if (!passwordOk(body.password || "")) return send(res, 401, { error: "wrong password" });
    const secure = req.headers["x-forwarded-proto"] === "https" ? "; Secure" : "";
    return send(res, 200, { ok: true }, { "Set-Cookie": `crm=${await makeSession()}; HttpOnly; SameSite=Strict; Path=/; Max-Age=2592000${secure}` });
  }
  if (p === "/api/logout" && m === "POST") {
    return send(res, 200, { ok: true }, { "Set-Cookie": "crm=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0" });
  }

  if (!(await authed(req))) return send(res, 401, { error: "auth" });
  // custom header => a cross-site form can't forge these requests
  if (m !== "GET" && req.headers["x-crm"] !== "1") return send(res, 403, { error: "csrf" });

  if (p === "/api/me") return send(res, 200, { ok: true });
  if (p === "/api/stats" && m === "GET") return send(res, 200, await stats(...range(url)));
  if (p === "/api/leads" && m === "GET") return send(res, 200, await listLeads(url));
  if (p === "/api/leads.csv" && m === "GET") {
    return send(res, 200, csv(await listLeads(url)), {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="leads-${zurichDay()}.csv"`,
    });
  }

  let mm;
  if ((mm = p.match(/^\/api\/leads\/(\d+)$/))) {
    const id = +mm[1];
    if (m === "GET") {
      const d = await leadDetail(id);
      return d.lead ? send(res, 200, d) : send(res, 404, { error: "not found" });
    }
    if (m === "PATCH") return patchLead(req, res, id);
  }

  if (p === "/api/spend" && m === "GET") {
    const [from, to] = range(url);
    return send(res, 200, await q("SELECT * FROM spend WHERE day BETWEEN $1 AND $2 ORDER BY day DESC, id DESC", [from, to]));
  }
  if (p === "/api/spend" && m === "POST") {
    const b = await readJson(req, 2000);
    const amount = Number(b.amount);
    if (!isDay(b.day) || !SOURCES.includes(b.source) || !(amount > 0)) return send(res, 400, { error: "invalid" });
    await q("INSERT INTO spend (day, source, campaign, amount) VALUES ($1, $2, $3, $4)", [b.day, b.source, str(b.campaign, 120), Math.round(amount * 100) / 100]);
    return send(res, 200, { ok: true });
  }
  if ((mm = p.match(/^\/api\/spend\/(\d+)$/)) && m === "DELETE") {
    await q("DELETE FROM spend WHERE id = $1", [+mm[1]]);
    return send(res, 200, { ok: true });
  }

  send(res, 404, { error: "not found" });
}

/* ---------------- entry point ---------------- */
export default async function handle(req, res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  try {
    const url = new URL(req.url, "http://x");
    const p = url.pathname;
    if (p === "/api/event" || p === "/api/lead") {
      if (req.method === "OPTIONS") return send(res, 204, "", cors(req));
      if (req.method !== "POST") return send(res, 405, "Method not allowed");
      return p === "/api/event" ? await apiEvent(req, res) : await apiLead(req, res);
    }
    return await crmApi(req, res, url);
  } catch (e) {
    const client = e instanceof HttpError;
    if (!client) console.error(e);
    if (!res.headersSent) send(res, client ? 400 : 500, { error: client ? e.message : "server error" });
  }
}
