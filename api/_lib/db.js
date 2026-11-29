/* Postgres (Supabase) access + domain constants + dashboard statistics */
import pg from "pg";

export const SOURCES = ["facebook", "instagram", "tiktok", "google", "direct", "other"];
export const STATUSES = ["new", "contacted", "quoted", "won", "lost", "spam"];
export const SERVICES = ["headliner", "seats", "doors", "wheel", "mats", "moto"];
export const MATERIALS = ["alcantara", "leather", "faux", "advice"];
export const CONTACTS = ["whatsapp", "call", "sms"];
export const EVENT_TYPES = ["view", "form_start", "step2", "step3", "wa_click"];

// one small pool per function instance; Supabase's pooler (port 6543) keeps the real connections
let pool;
export function db() {
  if (!pool) {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
    pool = new pg.Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      max: 3,
      idleTimeoutMillis: 10_000,
    });
  }
  return pool;
}
export const q = async (sql, args = []) => (await db().query(sql, args)).rows;
export const one = async (sql, args = []) => (await q(sql, args))[0];

/* ---------- attribution ---------- */
export function normalizeSource({ utm_source, fbclid, ttclid, gclid, referrer }) {
  const s = (utm_source || "").toLowerCase().trim();
  if (s) {
    if (/tiktok|^tt$/.test(s)) return "tiktok";
    if (/instagram|^ig$/.test(s)) return "instagram";
    if (/facebook|^fb$|meta|messenger|^msg$|^an$/.test(s)) return "facebook";
    if (/google|^gads$|adwords/.test(s)) return "google";
    return "other";
  }
  let host = "";
  try { host = new URL(referrer).hostname; } catch {}
  if (ttclid || /tiktok\./.test(host)) return "tiktok";
  if (/instagram\./.test(host)) return "instagram";
  if (fbclid || /facebook\.|fb\.com|fb\.me/.test(host)) return "facebook";
  if (gclid || /google\./.test(host)) return "google";
  return host ? "other" : "direct";
}

/* Calendar day in Zurich time, used for every grouping */
const dayFmt = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Zurich", year: "numeric", month: "2-digit", day: "2-digit" });
export const zurichDay = (d = new Date()) => dayFmt.format(d);

/* ---------- stats ---------- */
export async function stats(from, to) {
  const [visits, starts, leads, spend, campaigns, daily, statusCounts] = await Promise.all([
    q(`SELECT source, COUNT(DISTINCT sid)::int n FROM events
       WHERE type = 'view' AND day BETWEEN $1 AND $2 GROUP BY source`, [from, to]),
    q(`SELECT source, COUNT(DISTINCT sid)::int n FROM events
       WHERE type = 'form_start' AND day BETWEEN $1 AND $2 GROUP BY source`, [from, to]),
    q(`SELECT source, COUNT(*)::int leads,
              COUNT(*) FILTER (WHERE status = 'won')::int won,
              COALESCE(SUM(amount) FILTER (WHERE status = 'won'), 0)::float revenue
       FROM leads WHERE status <> 'spam' AND day BETWEEN $1 AND $2 GROUP BY source`, [from, to]),
    q(`SELECT source, SUM(amount)::float spend FROM spend WHERE day BETWEEN $1 AND $2 GROUP BY source`, [from, to]),
    q(`SELECT c.source, c.campaign,
         (SELECT COUNT(DISTINCT sid)::int FROM events e WHERE e.type='view' AND e.source=c.source AND COALESCE(e.campaign,'')=c.campaign AND e.day BETWEEN $1 AND $2) visits,
         (SELECT COUNT(*)::int FROM leads l WHERE l.status<>'spam' AND l.source=c.source AND COALESCE(l.campaign,'')=c.campaign AND l.day BETWEEN $1 AND $2) leads,
         (SELECT COUNT(*)::int FROM leads l WHERE l.status='won' AND l.source=c.source AND COALESCE(l.campaign,'')=c.campaign AND l.day BETWEEN $1 AND $2) won,
         (SELECT COALESCE(SUM(amount),0)::float FROM leads l WHERE l.status='won' AND l.source=c.source AND COALESCE(l.campaign,'')=c.campaign AND l.day BETWEEN $1 AND $2) revenue,
         (SELECT COALESCE(SUM(amount),0)::float FROM spend s WHERE s.source=c.source AND COALESCE(s.campaign,'')=c.campaign AND s.day BETWEEN $1 AND $2) spend
       FROM (
         SELECT source, COALESCE(campaign,'') campaign FROM events WHERE type='view' AND day BETWEEN $1 AND $2
         UNION SELECT source, COALESCE(campaign,'') FROM leads WHERE day BETWEEN $1 AND $2
         UNION SELECT source, COALESCE(campaign,'') FROM spend WHERE day BETWEEN $1 AND $2
       ) c
       ORDER BY leads DESC, visits DESC LIMIT 30`, [from, to]),
    q(`SELECT day, source, COUNT(*)::int n FROM leads
       WHERE status <> 'spam' AND day BETWEEN $1 AND $2 GROUP BY day, source ORDER BY day`, [from, to]),
    q(`SELECT status, COUNT(*)::int n FROM leads WHERE day BETWEEN $1 AND $2 GROUP BY status`, [from, to]),
  ]);

  const bySource = Object.fromEntries(SOURCES.map((s) => [s, { source: s, visits: 0, starts: 0, leads: 0, won: 0, revenue: 0, spend: 0 }]));
  const row = (s) => (bySource[s] ??= { source: s, visits: 0, starts: 0, leads: 0, won: 0, revenue: 0, spend: 0 });
  visits.forEach((r) => (row(r.source).visits = r.n));
  starts.forEach((r) => (row(r.source).starts = r.n));
  leads.forEach((r) => Object.assign(row(r.source), { leads: r.leads, won: r.won, revenue: r.revenue }));
  spend.forEach((r) => (row(r.source).spend = r.spend || 0));
  return { bySource: Object.values(bySource), campaigns, daily, statusCounts };
}
