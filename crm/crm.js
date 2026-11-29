/* Automaquillage CRM — dashboard, leads, ad spend */

const SOURCES = ["facebook", "instagram", "tiktok", "google", "direct", "other"];
const STATUSES = ["new", "contacted", "quoted", "won", "lost", "spam"];

const I18N = {
  ru: {
    password: "Пароль", signin: "Войти", wrongpw: "Неверный пароль", toomany: "Слишком много попыток, подождите 15 минут",
    "tab.dash": "Дашборд", "tab.leads": "Заявки", "tab.spend": "Реклама", logout: "Выйти",
    "p.7": "7 дней", "p.30": "30 дней", "p.90": "90 дней", "p.all": "Всё время",
    "chart.title": "Заявки по дням и источникам", "chart.empty": "Пока нет заявок за этот период",
    "src.title": "Источники трафика", "camp.title": "Кампании",
    "src.hint": "Визит = уникальная сессия на сайте. Конверсия = заявки / визиты. CPL = расход / заявки. ROAS = выручка / расход.",
    search: "Поиск: имя, телефон, авто, кампания", csv: "Экспорт CSV", allSources: "Все источники", allStatuses: "Все",
    "spend.add": "Добавить расход на рекламу", "spend.day": "Дата", "spend.amount": "Сумма, CHF", "spend.save": "Сохранить",
    "spend.camp.ph": "как в utm_campaign", "spend.saved": "Расход сохранён", del: "Удалить", delSure: "Точно удалить?",
    "spend.hint": "Введите расход из рекламного кабинета (за день или за период). Название кампании должно совпадать с utm_campaign — тогда CRM посчитает цену заявки и окупаемость по каждой кампании.",
    "col.source": "Источник", "col.campaign": "Кампания", "col.visits": "Визиты", "col.starts": "Начали форму",
    "col.leads": "Заявки", "col.cr": "Конверсия", "col.won": "Сделки", "col.revenue": "Выручка", "col.spend": "Расход",
    "col.cpl": "CPL", "col.roas": "ROAS", "col.date": "Дата", "col.client": "Клиент", "col.services": "Работы",
    "col.status": "Статус", "col.amount": "Сумма", total: "Итого", noCampaign: "(без кампании)", noData: "Нет данных",
    "kpi.visits": "Визиты", "kpi.leads": "Заявки", "kpi.cr": "Конверсия в заявку", "kpi.won": "Сделки",
    "kpi.revenue": "Выручка", "kpi.spend": "Расход на рекламу", "kpi.cpl": "Цена заявки (CPL)", "kpi.roas": "Окупаемость (ROAS)",
    "kpi.startsSub": "начали заполнять форму: ", "kpi.wonSub": "из заявок: ", "kpi.roasSub": "выручка / расход",
    "status.new": "Новая", "status.contacted": "Связались", "status.quoted": "Смета отправлена", "status.won": "Выиграна",
    "status.lost": "Потеряна", "status.spam": "Спам",
    "src.facebook": "Facebook", "src.instagram": "Instagram", "src.tiktok": "TikTok", "src.google": "Google",
    "src.direct": "Прямые", "src.other": "Другое",
    "sv.headliner": "Потолок", "sv.seats": "Сиденья", "sv.doors": "Двери", "sv.wheel": "Руль", "sv.mats": "EVA-коврики", "sv.moto": "Мотосиденье",
    "m.alcantara": "Alcantara", "m.leather": "Кожа", "m.faux": "Экокожа", "m.advice": "Нужна консультация",
    "c.whatsapp": "WhatsApp", "c.call": "Звонок", "c.sms": "SMS",
    call: "Позвонить", "d.created": "Создана", "d.services": "Работы", "d.car": "Авто", "d.material": "Материал", "d.finish": "Отделка", "d.discount": "Скидка",
    "d.contact": "Связь", "d.lang": "Язык", "d.source": "Источник", "d.campaign": "Кампания", "d.content": "Объявление",
    "d.medium": "Канал", "d.referrer": "Пришёл с", "d.status": "Статус", "d.amount": "Сумма сделки, CHF",
    "d.save": "Сохранить", "d.note.ph": "Комментарий: что обсудили, когда перезвонить…", "d.addnote": "Добавить",
    "d.history": "История", "act.created": "Заявка с сайта", "act.status": "Статус", "act.amount": "Сумма", "act.note": "Комментарий",
    saved: "Сохранено", error: "Ошибка, попробуйте ещё раз",
  },
  fr: {
    password: "Mot de passe", signin: "Se connecter", wrongpw: "Mot de passe incorrect", toomany: "Trop de tentatives, attendez 15 minutes",
    "tab.dash": "Tableau de bord", "tab.leads": "Demandes", "tab.spend": "Publicité", logout: "Déconnexion",
    "p.7": "7 jours", "p.30": "30 jours", "p.90": "90 jours", "p.all": "Tout",
    "chart.title": "Demandes par jour et par source", "chart.empty": "Aucune demande sur cette période",
    "src.title": "Sources de trafic", "camp.title": "Campagnes",
    "src.hint": "Visite = session unique sur le site. Conversion = demandes / visites. CPL = dépense / demandes. ROAS = chiffre d'affaires / dépense.",
    search: "Rechercher : nom, téléphone, voiture, campagne", csv: "Export CSV", allSources: "Toutes les sources", allStatuses: "Toutes",
    "spend.add": "Ajouter une dépense publicitaire", "spend.day": "Date", "spend.amount": "Montant, CHF", "spend.save": "Enregistrer",
    "spend.camp.ph": "comme utm_campaign", "spend.saved": "Dépense enregistrée", del: "Supprimer", delSure: "Confirmer ?",
    "spend.hint": "Saisissez la dépense du gestionnaire de publicités (par jour ou par période). Le nom de campagne doit correspondre à utm_campaign pour calculer le coût par demande et la rentabilité de chaque campagne.",
    "col.source": "Source", "col.campaign": "Campagne", "col.visits": "Visites", "col.starts": "Formulaire commencé",
    "col.leads": "Demandes", "col.cr": "Conversion", "col.won": "Gagnées", "col.revenue": "CA", "col.spend": "Dépense",
    "col.cpl": "CPL", "col.roas": "ROAS", "col.date": "Date", "col.client": "Client", "col.services": "Travaux",
    "col.status": "Statut", "col.amount": "Montant", total: "Total", noCampaign: "(sans campagne)", noData: "Aucune donnée",
    "kpi.visits": "Visites", "kpi.leads": "Demandes", "kpi.cr": "Taux de conversion", "kpi.won": "Gagnées",
    "kpi.revenue": "Chiffre d'affaires", "kpi.spend": "Dépense pub", "kpi.cpl": "Coût par demande (CPL)", "kpi.roas": "Rentabilité (ROAS)",
    "kpi.startsSub": "ont commencé le formulaire : ", "kpi.wonSub": "des demandes : ", "kpi.roasSub": "CA / dépense",
    "status.new": "Nouvelle", "status.contacted": "Contacté", "status.quoted": "Devis envoyé", "status.won": "Gagnée",
    "status.lost": "Perdue", "status.spam": "Spam",
    "src.facebook": "Facebook", "src.instagram": "Instagram", "src.tiktok": "TikTok", "src.google": "Google",
    "src.direct": "Direct", "src.other": "Autre",
    "sv.headliner": "Ciel de toit", "sv.seats": "Sièges", "sv.doors": "Portes", "sv.wheel": "Volant", "sv.mats": "Tapis EVA", "sv.moto": "Selle moto",
    "m.alcantara": "Alcantara", "m.leather": "Cuir", "m.faux": "Similicuir", "m.advice": "Conseil souhaité",
    "c.whatsapp": "WhatsApp", "c.call": "Appel", "c.sms": "SMS",
    call: "Appeler", "d.created": "Créée", "d.services": "Travaux", "d.car": "Véhicule", "d.material": "Matériau", "d.finish": "Finition", "d.discount": "Remise",
    "d.contact": "Contact", "d.lang": "Langue", "d.source": "Source", "d.campaign": "Campagne", "d.content": "Annonce",
    "d.medium": "Canal", "d.referrer": "Provenance", "d.status": "Statut", "d.amount": "Montant de l'affaire, CHF",
    "d.save": "Enregistrer", "d.note.ph": "Commentaire : ce qui a été dit, quand rappeler…", "d.addnote": "Ajouter",
    "d.history": "Historique", "act.created": "Demande du site", "act.status": "Statut", "act.amount": "Montant", "act.note": "Commentaire",
    saved: "Enregistré", error: "Erreur, réessayez",
  },
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let lang = (() => { try { return localStorage.getItem("crm-lang") || "ru"; } catch { return "ru"; } })();
const t = (k) => I18N[lang][k] ?? k;

const state = { view: "dash", period: "30", status: "", source: "", q: "", stats: null, leads: [], openId: null };
try {
  state.period = localStorage.getItem("crm-period") || "30";
  state.view = localStorage.getItem("crm-view") || "dash";
} catch {}

/* ---------------- formatting ---------------- */
const locale = () => (lang === "fr" ? "fr-CH" : "ru-RU");
const fmtInt = (n) => new Intl.NumberFormat(locale()).format(n || 0);
const fmtChf = (n) => new Intl.NumberFormat(locale(), { style: "currency", currency: "CHF", maximumFractionDigits: 0 }).format(n || 0);
const fmtPct = (a, b) => (b ? new Intl.NumberFormat(locale(), { maximumFractionDigits: 1 }).format(100 * a / b) + " %" : "—");
const fmtRoas = (rev, spend) => (spend ? (rev / spend).toFixed(1) + "×" : "—");
const fmtCpl = (spend, leads) => (spend && leads ? fmtChf(spend / leads) : "—");
const fmtDate = (iso) => new Date(iso).toLocaleString(locale(), { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Zurich" });
const dayFmt = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Zurich", year: "numeric", month: "2-digit", day: "2-digit" });
const today = () => dayFmt.format(new Date());
const addDays = (day, n) => { const d = new Date(day + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const srcLabel = (s) => `<span class="src"><i style="background:var(--src-${esc(s)})"></i>${esc(t("src." + s))}</span>`;
const statusBadge = (s) => `<span class="badge ${esc(s)}">${s === "won" ? "✓ " : s === "lost" ? "✕ " : ""}${esc(t("status." + s))}</span>`;

function periodRange() {
  const to = today();
  if (state.period === "all") return { from: "2000-01-01", to };
  return { from: addDays(to, -(+state.period - 1)), to };
}
const qs = (o) => new URLSearchParams(Object.entries(o).filter(([, v]) => v !== "" && v != null)).toString();

/* ---------------- api ---------------- */
async function api(path, opts = {}) {
  const res = await fetch("/api" + path, {
    method: opts.method || "GET",
    headers: { "Content-Type": "application/json", "X-CRM": "1" },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    credentials: "same-origin",
  });
  if (res.status === 401 && path !== "/login") { showLogin(); throw new Error("auth"); }
  if (!res.ok) { const e = new Error(res.status); e.status = res.status; throw e; }
  return res.json();
}

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => (el.hidden = true), 2200);
}

/* ---------------- i18n ---------------- */
function applyLang() {
  document.documentElement.lang = lang;
  $$("[data-t]").forEach((el) => (el.textContent = t(el.dataset.t)));
  $$("[data-tp]").forEach((el) => (el.placeholder = t(el.dataset.tp)));
  $$(".lang-switch button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  $("#f-source").innerHTML = `<option value="">${esc(t("allSources"))}</option>` +
    SOURCES.map((s) => `<option value="${s}">${esc(t("src." + s))}</option>`).join("");
  $("#f-source").value = state.source;
  $("#spend-source").innerHTML = SOURCES.filter((s) => s !== "direct").map((s) => `<option value="${s}">${esc(t("src." + s))}</option>`).join("");
}
$$(".lang-switch button").forEach((b) => b.addEventListener("click", () => {
  lang = b.dataset.lang;
  try { localStorage.setItem("crm-lang", lang); } catch {}
  applyLang();
  if (!$("#app").hidden) renderAll();
}));

/* ---------------- login ---------------- */
function showLogin() {
  $("#app").hidden = true;
  $("#login").hidden = false;
  $("#login-form input").focus();
}
$("#login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const err = $("#login-error");
  err.hidden = true;
  try {
    await api("/login", { method: "POST", body: { password: e.target.password.value } });
    e.target.reset();
    start();
  } catch (x) {
    err.textContent = t(x.status === 429 ? "toomany" : "wrongpw");
    err.hidden = false;
  }
});
$("#logout").addEventListener("click", async () => { await api("/logout", { method: "POST" }).catch(() => {}); showLogin(); });

/* ---------------- navigation ---------------- */
function setView(v) {
  state.view = v;
  try { localStorage.setItem("crm-view", v); } catch {}
  $$(".tabs button").forEach((b) => b.classList.toggle("on", b.dataset.view === v));
  $$("[data-panel]").forEach((p) => (p.hidden = p.dataset.panel !== v));
  load();
}
$$(".tabs button").forEach((b) => b.addEventListener("click", () => setView(b.dataset.view)));
$("#period").addEventListener("change", (e) => {
  state.period = e.target.value;
  try { localStorage.setItem("crm-period", state.period); } catch {}
  load();
});

/* ---------------- loading ---------------- */
async function load(refreshDrawer = false) {
  const r = periodRange();
  try {
    state.stats = await api("/stats?" + qs(r));
    if (state.view === "leads") state.leads = await api("/leads?" + qs({ ...r, status: state.status, source: state.source, q: state.q }));
    if (state.view === "spend") state.spend = await api("/spend?" + qs(r));
    renderAll(refreshDrawer);
  } catch (e) { if (e.message !== "auth") toast(t("error")); }
}

function renderAll(refreshDrawer = true) {
  const newCount = state.stats?.statusCounts.find((s) => s.status === "new")?.n || 0;
  $("#new-count").hidden = !newCount;
  $("#new-count").textContent = newCount;
  if (state.view === "dash") renderDash();
  if (state.view === "leads") renderLeads();
  if (state.view === "spend") renderSpend();
  if (state.openId && refreshDrawer) openLead(state.openId, false);
}

/* ================= DASHBOARD ================= */
function totals(rows) {
  return rows.reduce((a, r) => {
    ["visits", "starts", "leads", "won", "revenue", "spend"].forEach((k) => (a[k] += r[k] || 0));
    return a;
  }, { visits: 0, starts: 0, leads: 0, won: 0, revenue: 0, spend: 0 });
}

function renderDash() {
  const s = state.stats;
  const T = totals(s.bySource);
  const tile = (k, v, sub = "") => `<div class="kpi"><div class="k">${esc(t(k))}</div><div class="v">${v}</div><div class="s">${sub}</div></div>`;
  $("#kpis").innerHTML = [
    tile("kpi.visits", fmtInt(T.visits), esc(t("kpi.startsSub")) + fmtInt(T.starts)),
    tile("kpi.leads", fmtInt(T.leads)),
    tile("kpi.cr", fmtPct(T.leads, T.visits)),
    tile("kpi.won", fmtInt(T.won), esc(t("kpi.wonSub")) + fmtPct(T.won, T.leads)),
    tile("kpi.revenue", fmtChf(T.revenue)),
    tile("kpi.spend", fmtChf(T.spend)),
    tile("kpi.cpl", fmtCpl(T.spend, T.leads)),
    tile("kpi.roas", fmtRoas(T.revenue, T.spend), esc(t("kpi.roasSub"))),
  ].join("");

  // sources table
  const head = ["col.source", "col.visits", "col.starts", "col.leads", "col.cr", "col.won", "col.revenue", "col.spend", "col.cpl", "col.roas"];
  const th = (cols) => `<thead><tr>${cols.map((c, i) => `<th class="${i > 0 && c !== "col.campaign" ? "num" : ""}">${esc(t(c))}</th>`).join("")}</tr></thead>`;
  const metrics = (r) => `
    <td class="num">${fmtInt(r.visits)}</td><td class="num">${fmtInt(r.starts)}</td>
    <td class="num"><b>${fmtInt(r.leads)}</b></td><td class="num">${fmtPct(r.leads, r.visits)}</td>
    <td class="num">${fmtInt(r.won)}</td><td class="num">${fmtChf(r.revenue)}</td><td class="num">${fmtChf(r.spend)}</td>
    <td class="num">${fmtCpl(r.spend, r.leads)}</td><td class="num">${fmtRoas(r.revenue, r.spend)}</td>`;
  const rows = SOURCES.map((src) => s.bySource.find((r) => r.source === src)).filter((r) => r && (r.visits || r.leads || r.spend));
  $("#src-table").innerHTML = th(head) + `<tbody>${rows.length
    ? rows.map((r) => `<tr><td>${srcLabel(r.source)}</td>${metrics(r)}</tr>`).join("")
    : `<tr><td class="empty-row" colspan="${head.length}">${esc(t("noData"))}</td></tr>`}</tbody>` +
    (rows.length ? `<tfoot><tr><td>${esc(t("total"))}</td>${metrics(T)}</tr></tfoot>` : "");

  // campaigns table
  const ch = ["col.source", "col.campaign", "col.visits", "col.leads", "col.cr", "col.won", "col.revenue", "col.spend", "col.cpl", "col.roas"];
  $("#camp-table").innerHTML = th(ch) + `<tbody>${s.campaigns.length ? s.campaigns.map((c) => `<tr>
      <td>${srcLabel(c.source)}</td><td>${c.campaign ? esc(c.campaign) : `<span class="sub">${esc(t("noCampaign"))}</span>`}</td>
      <td class="num">${fmtInt(c.visits)}</td><td class="num"><b>${fmtInt(c.leads)}</b></td><td class="num">${fmtPct(c.leads, c.visits)}</td>
      <td class="num">${fmtInt(c.won)}</td><td class="num">${fmtChf(c.revenue)}</td><td class="num">${fmtChf(c.spend)}</td>
      <td class="num">${fmtCpl(c.spend, c.leads)}</td><td class="num">${fmtRoas(c.revenue, c.spend)}</td></tr>`).join("")
    : `<tr><td class="empty-row" colspan="${ch.length}">${esc(t("noData"))}</td></tr>`}</tbody>`;

  renderChart(s.daily);
}

/* ---- stacked bar chart: leads per day by source ---- */
function renderChart(daily) {
  const el = $("#chart");
  const { to } = periodRange();
  let from = periodRange().from;
  if (state.period === "all") from = daily.length ? daily[0].day : addDays(to, -29);
  const days = [];
  for (let d = from; d <= to && days.length < 366; d = addDays(d, 1)) days.push(d);

  const byDay = Object.fromEntries(days.map((d) => [d, {}]));
  daily.forEach((r) => { if (byDay[r.day]) byDay[r.day][r.source] = r.n; });
  const present = SOURCES.filter((s) => daily.some((r) => r.source === s));
  $("#legend").innerHTML = present.length > 1
    ? present.map((s) => `<span><i style="background:var(--src-${s})"></i>${esc(t("src." + s))}</span>`).join("")
    : "";

  const W = el.clientWidth || 800, H = el.clientHeight || 260;
  const m = { l: 34, r: 6, t: 8, b: 26 };
  const pw = W - m.l - m.r, ph = H - m.t - m.b;
  const maxTotal = Math.max(0, ...days.map((d) => Object.values(byDay[d]).reduce((a, b) => a + b, 0)));
  const step = Math.max(1, Math.ceil(maxTotal / 4));
  const yMax = step * 4;
  const y = (v) => m.t + ph - (v / yMax) * ph;
  const band = pw / days.length;
  const bw = Math.max(2, Math.min(28, band * 0.62));

  let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t("chart.title"))}"><g class="grid">`;
  for (let v = step; v <= yMax; v += step) svg += `<line x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}"/>`;
  svg += `</g>`;
  for (let v = 0; v <= yMax; v += step) svg += `<text x="${m.l - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;

  const every = Math.ceil(days.length / 8);
  days.forEach((d, i) => {
    const cx = m.l + band * i + band / 2;
    svg += `<g class="col" data-i="${i}"><rect class="hit" x="${m.l + band * i}" y="${m.t}" width="${band}" height="${ph}" fill="transparent"/>`;
    let acc = 0;
    const segs = SOURCES.filter((s) => byDay[d][s]);
    segs.forEach((s, k) => {
      const v = byDay[d][s];
      const top = y(acc + v), bottom = y(acc);
      acc += v;
      const isTop = k === segs.length - 1;
      const h = Math.max(1, bottom - top - (isTop ? 0 : 2)); // 2px surface gap between stacked segments
      const yy = isTop ? top : top + 2;
      const x = cx - bw / 2;
      if (isTop) {
        const r = Math.min(4, bw / 2, h);
        svg += `<path fill="var(--src-${s})" d="M${x},${yy + h}V${yy + r}Q${x},${yy} ${x + r},${yy}H${x + bw - r}Q${x + bw},${yy} ${x + bw},${yy + r}V${yy + h}Z"/>`;
      } else {
        svg += `<rect fill="var(--src-${s})" x="${x}" y="${yy}" width="${bw}" height="${h}"/>`;
      }
    });
    svg += `</g>`;
    if (i % every === 0) svg += `<text x="${cx}" y="${H - 8}" text-anchor="middle">${d.slice(8, 10)}.${d.slice(5, 7)}</text>`;
  });
  svg += `<line class="baseline" x1="${m.l}" x2="${W - m.r}" y1="${y(0)}" y2="${y(0)}"/>`;
  if (!maxTotal) svg += `<text class="empty" x="${m.l + pw / 2}" y="${m.t + ph / 2}" text-anchor="middle">${esc(t("chart.empty"))}</text>`;
  el.innerHTML = svg + `</svg>`;

  const tip = $("#tooltip");
  $$(".col", el).forEach((g) => {
    g.addEventListener("mousemove", (e) => {
      const d = days[+g.dataset.i];
      const vals = SOURCES.filter((s) => byDay[d][s]);
      const total = vals.reduce((a, s) => a + byDay[d][s], 0);
      tip.innerHTML = `<b>${d.slice(8, 10)}.${d.slice(5, 7)}.${d.slice(0, 4)}</b>` +
        vals.map((s) => `<div><i style="background:var(--src-${s})"></i>${esc(t("src." + s))}<em>${byDay[d][s]}</em></div>`).join("") +
        `<div>${esc(t("total"))}<em>${total}</em></div>`;
      tip.hidden = false;
      const x = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 8);
      tip.style.left = x + "px";
      tip.style.top = e.clientY + 14 + "px";
    });
    g.addEventListener("mouseleave", () => (tip.hidden = true));
  });
}
addEventListener("resize", () => { if (state.view === "dash" && state.stats) renderChart(state.stats.daily); });

/* ================= LEADS ================= */
function renderLeads() {
  const counts = Object.fromEntries((state.stats?.statusCounts || []).map((r) => [r.status, r.n]));
  const all = STATUSES.filter((s) => s !== "spam").reduce((a, s) => a + (counts[s] || 0), 0);
  $("#status-chips").innerHTML = [["", t("allStatuses"), all], ...STATUSES.map((s) => [s, t("status." + s), counts[s] || 0])]
    .map(([v, label, n]) => `<button data-status="${v}" class="${state.status === v ? "on" : ""}">${esc(label)}<b>${n}</b></button>`).join("");
  $$("#status-chips button").forEach((b) => b.addEventListener("click", () => { state.status = b.dataset.status; load(); }));

  const r = periodRange();
  $("#csv").href = "/api/leads.csv?" + qs({ ...r, status: state.status, source: state.source, q: state.q });

  const head = `<thead><tr><th>${esc(t("col.date"))}</th><th>${esc(t("col.client"))}</th><th>${esc(t("col.services"))}</th>
    <th>${esc(t("col.source"))}</th><th>${esc(t("col.status"))}</th><th class="num">${esc(t("col.amount"))}</th></tr></thead>`;
  $("#leads-table").innerHTML = head + `<tbody>${state.leads.length ? state.leads.map((l) => `
    <tr data-id="${l.id}">
      <td>${fmtDate(l.created_at)}</td>
      <td><b>${esc(l.name)}</b><div class="sub">${esc(l.phone)}</div></td>
      <td>${l.services.map((s) => esc(t("sv." + s))).join(", ")}${l.discount ? ` <span class="badge disc">${esc(l.discount)}</span>` : ""}<div class="sub">${esc(l.car || "")}</div></td>
      <td>${srcLabel(l.source)}<div class="sub">${esc(l.campaign || "")}</div></td>
      <td>${statusBadge(l.status)}</td>
      <td class="num">${l.amount != null ? fmtChf(l.amount) : ""}</td>
    </tr>`).join("") : `<tr><td class="empty-row" colspan="6">${esc(t("noData"))}</td></tr>`}</tbody>`;
  $$("#leads-table tbody tr[data-id]").forEach((tr) => tr.addEventListener("click", () => openLead(+tr.dataset.id)));
}

let qTimer;
$("#q").addEventListener("input", (e) => { clearTimeout(qTimer); qTimer = setTimeout(() => { state.q = e.target.value.trim(); load(); }, 250); });
$("#f-source").addEventListener("change", (e) => { state.source = e.target.value; load(); });

/* ---- lead drawer ---- */
function waLink(phone) {
  let d = phone.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  else if (d.startsWith("0")) d = "41" + d.slice(1); // Swiss local number, e.g. 079…
  return "https://wa.me/" + d;
}

async function openLead(id, animate = true) {
  state.openId = id;
  let data;
  try { data = await api("/leads/" + id); } catch { return; }
  if (state.openId !== id) return; // closed or switched while loading
  const l = data.lead;
  const row = (k, v) => (v ? `<dt>${esc(t(k))}</dt><dd>${v}</dd>` : "");
  const actText = (a) => {
    if (a.kind === "status") { const [f, to] = a.text.split("→"); return `${esc(t("status." + f))} → ${esc(t("status." + to))}`; }
    if (a.kind === "amount") return a.text ? fmtChf(+a.text) : "—";
    return esc(a.text || "");
  };
  $("#drawer-body").innerHTML = `
    <h2 class="d-name" id="d-name">${esc(l.name)}</h2>
    <p class="d-sub">#${l.id} · ${fmtDate(l.created_at)} · ${statusBadge(l.status)}</p>
    <div class="d-actions">
      <a class="btn" href="tel:${esc(l.phone.replace(/[^\d+]/g, ""))}">📞 ${esc(t("call"))} ${esc(l.phone)}</a>
      <a class="btn wa" href="${esc(waLink(l.phone))}" target="_blank" rel="noopener">WhatsApp</a>
    </div>
    <dl class="d-grid">
      ${row("d.services", l.services.map((s) => esc(t("sv." + s))).join(", "))}
      ${row("d.car", esc(l.car || ""))}
      ${row("d.material", l.material ? esc(t("m." + l.material)) : "")}
      ${row("d.finish", esc(l.finish || ""))}
      ${row("d.discount", l.discount ? `<span class="badge disc">${esc(l.discount)}</span>` : "")}
      ${row("d.contact", l.contact ? esc(t("c." + l.contact)) : "")}
      ${row("d.lang", esc((l.lang || "").toUpperCase()))}
      ${row("d.source", srcLabel(l.source))}
      ${row("d.medium", esc(l.medium || ""))}
      ${row("d.campaign", esc(l.campaign || ""))}
      ${row("d.content", esc(l.content || ""))}
      ${row("d.referrer", esc(l.referrer || ""))}
    </dl>
    <div class="d-block">
      <h3>${esc(t("d.status"))}</h3>
      <div class="seg">${STATUSES.map((s) => `<button data-s="${s}" class="${l.status === s ? "on" : ""}">${esc(t("status." + s))}</button>`).join("")}</div>
    </div>
    <div class="d-block">
      <h3>${esc(t("d.amount"))}</h3>
      <form class="row" id="amount-form"><input type="number" min="0" step="1" name="amount" value="${l.amount ?? ""}"><button class="btn">${esc(t("d.save"))}</button></form>
    </div>
    <div class="d-block">
      <h3>${esc(t("d.history"))}</h3>
      <form class="row" id="note-form" style="margin-bottom:14px">
        <textarea name="note" rows="2" placeholder="${esc(t("d.note.ph"))}"></textarea>
        <button class="btn">${esc(t("d.addnote"))}</button>
      </form>
      <ul class="log">${data.activity.map((a) => `<li><time>${fmtDate(a.created_at)} · ${esc(t("act." + a.kind))}</time>${a.kind === "created" ? "" : `<p>${actText(a)}</p>`}</li>`).join("")}</ul>
    </div>`;

  const patch = async (body) => {
    try { await api("/leads/" + id, { method: "PATCH", body }); toast(t("saved")); load(true); }
    catch (e) { if (e.message !== "auth") toast(t("error")); }
  };
  $$(".seg button", $("#drawer-body")).forEach((b) => b.addEventListener("click", () => patch({ status: b.dataset.s })));
  $("#amount-form").addEventListener("submit", (e) => { e.preventDefault(); patch({ amount: e.target.amount.value }); });
  $("#note-form").addEventListener("submit", (e) => { e.preventDefault(); const v = e.target.note.value.trim(); if (v) patch({ note: v }); });

  if (animate) { $("#drawer").classList.add("open"); $("#drawer").setAttribute("aria-hidden", "false"); }
}
function closeLead() {
  state.openId = null;
  $("#drawer").classList.remove("open");
  $("#drawer").setAttribute("aria-hidden", "true");
}
$$("[data-close]").forEach((el) => el.addEventListener("click", closeLead));
addEventListener("keydown", (e) => { if (e.key === "Escape") closeLead(); });

/* ================= SPEND ================= */
function renderSpend() {
  const f = $("#spend-form");
  if (!f.day.value) f.day.value = today();
  const rows = state.spend || [];
  $("#spend-table").innerHTML = `<thead><tr><th>${esc(t("col.date"))}</th><th>${esc(t("col.source"))}</th><th>${esc(t("col.campaign"))}</th>
    <th class="num">${esc(t("col.spend"))}</th><th></th></tr></thead><tbody>${rows.length ? rows.map((r) => `<tr>
      <td>${r.day.slice(8, 10)}.${r.day.slice(5, 7)}.${r.day.slice(0, 4)}</td><td>${srcLabel(r.source)}</td>
      <td>${r.campaign ? esc(r.campaign) : `<span class="sub">${esc(t("noCampaign"))}</span>`}</td>
      <td class="num">${fmtChf(r.amount)}</td>
      <td class="num"><button class="link-btn" data-del="${r.id}">${esc(t("del"))}</button></td></tr>`).join("")
    : `<tr><td class="empty-row" colspan="5">${esc(t("noData"))}</td></tr>`}</tbody>`;
  // two-step delete: first click arms, second click deletes
  $$("[data-del]").forEach((b) => b.addEventListener("click", async () => {
    if (!b.classList.contains("armed")) { b.classList.add("armed"); b.textContent = t("delSure"); return; }
    await api("/spend/" + b.dataset.del, { method: "DELETE" }).catch(() => toast(t("error")));
    load();
  }));
}
$("#spend-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target;
  try {
    await api("/spend", { method: "POST", body: { day: f.day.value, source: f.source.value, campaign: f.campaign.value, amount: f.amount.value } });
    f.amount.value = "";
    toast(t("spend.saved"));
    load();
  } catch (x) { if (x.message !== "auth") toast(t("error")); }
});

/* ---------------- start ---------------- */
async function start() {
  try { await api("/me"); } catch { return; }
  $("#login").hidden = true;
  $("#app").hidden = false;
  $("#period").value = state.period;
  setView(state.view);
}
applyLang();
start();
setInterval(() => { if (!$("#app").hidden && !document.hidden) load(); }, 60_000);
