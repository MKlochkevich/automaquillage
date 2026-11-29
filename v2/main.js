/* =========================================================
   Automaquillage.ch — landing v2 (premium)
   ========================================================= */

/* ---- Business settings: fill these in before going live ---- */
const CONFIG = {
  whatsapp: "41790000000",            // digits only, international format
  phone: "+41 79 000 00 00",
  email: "info@automaquillage.ch",
  address: "1566 Saint-Aubin (FR)",
  lat: 46.8900, lng: 6.9802,          // map pin — replace with the exact workshop position
  api: "/api",                        // CRM API; "" = leads go to WhatsApp only
  metaPixelId: "",
  tiktokPixelId: "",
};

/* nearby towns shown on the map (distance is computed, straight line) */
const TOWNS = [
  { fr: "Fribourg", de: "Freiburg", lat: 46.8065, lng: 7.1619 },
  { fr: "Neuchâtel", de: "Neuenburg", lat: 46.9900, lng: 6.9293 },
  { fr: "Berne", de: "Bern", lat: 46.9480, lng: 7.4474 },
  { fr: "Yverdon", de: "Yverdon", lat: 46.7785, lng: 6.6411 },
  { fr: "Payerne", de: "Peterlingen", lat: 46.8219, lng: 6.9383 },
  { fr: "Morat", de: "Murten", lat: 46.9282, lng: 7.1173 },
];

/* ---- German texts (French lives in the HTML) ---- */
const DE = {
  "nav.results": "Arbeiten", "nav.services": "Leistungen", "nav.method": "Werkstatt", "nav.access": "Anfahrt", "nav.cta": "Gratis Offerte",
  "hero.eyebrow": "Autosattlerei · Saint-Aubin (FR)",
  "hero.title": "Der Innenraum, den Ihr Auto <em>verdient.</em>",
  "hero.sub": "Dachhimmel, Sitze, Lenkrad, Türverkleidungen und EVA-Matten — von Hand erneuert in Alcantara und Leder, mit Fixpreis vor Arbeitsbeginn.",
  "hero.cta": "Gratis Offerte in 1 Minute", "hero.cta2": "Vorher / Nachher ansehen",
  "fact.1": "Antwort und Offerte", "fact.2": "Fixpreis, ohne Überraschungen", "fact.3": "Handarbeit aus der Schweiz",
  "mq.leather": "Leder",
  "sv.headliner": "Dachhimmel", "sv.seats": "Sitze", "sv.doors": "Türverkleidungen", "sv.wheel": "Lenkrad", "sv.mats": "EVA-Fussmatten", "sv.moto": "Motorradsitz",
  "sv.headliner.d": "Der Stoff löst sich und hängt herunter? Kompletter Ersatz in Alcantara oder Originalstoff.",
  "sv.seats.d": "Leder, Alcantara oder Kunstleder. Nähte und Perforation nach Mass.",
  "sv.doors.d": "Passend zu den Sitzen für einen einheitlichen Innenraum.",
  "sv.wheel.d": "Neubezug in Leder oder Alcantara, Nahtfarbe nach Wahl.",
  "sv.mats.d": "Massgefertigt für Ihr Modell. Wasserdicht, leicht zu reinigen, viele Farben.",
  "sv.moto.d": "Neubezug des Sitzes, Nähte und Komfort nach Mass.",
  "sv.eyebrow": "Leistungen", "sv.title": "Der ganze Innenraum, <em>eine Werkstatt.</em>",
  "ba.eyebrow": "Vorher / Nachher", "ba.title": "Gleiches Teil. <em>Andere Welt.</em>",
  "ba.text": "Dieser Dachhimmel war in unserer Werkstatt: alter, zerfallener Schaum — ersetzt durch schwarzes Alcantara, von Hand gespannt. Ziehen zum Vergleichen.",
  "ba.before": "Vorher", "ba.after": "Nachher",
  "gal.eyebrow": "Arbeiten", "gal.title": "Die Arbeit <em>spricht.</em>", "gal.cta": "Ihr Auto als nächstes?",
  "r.c1": "Dachhimmel · schwarzes Alcantara", "r.c2": "Vordersitze · graues Leder", "r.c3": "Sitz · schwarzes Kunstleder",
  "r.c4": "Motorradsitz · wie neu", "r.c5": "B-Säule · schwarzes Alcantara", "r.c6": "Schiebedachrahmen · Alcantara",
  "r.c7": "Dachhimmel · montiert", "r.c8": "Dachkonsole · Finish",
  "mt.eyebrow": "Methode", "mt.title": "Vier Schritte. <em>Null Überraschungen.</em>",
  "mt.1": "Sie senden ein Foto", "mt.1.d": "Über das Formular oder WhatsApp, mit Marke und Modell.",
  "mt.2": "Offerte zum Fixpreis", "mt.2.d": "Preis und Termin, in weniger als 24 Std.",
  "mt.3": "Arbeit in der Werkstatt", "mt.3.d": "Demontage, Zuschnitt, Verkleben und Montage — alles bei uns, ohne Subunternehmer.",
  "mt.4": "Sie fahren wieder los", "mt.4.d": "Ein Innenraum wie neu, bereit zum Fahren.",
  "bk.eyebrow": "Gratis Offerte · unverbindlich", "bk.title": "Sprechen wir über <em>Ihren</em> Innenraum.",
  "bk.t1": "Antwort in weniger als 24 Std.", "bk.t2": "Fixpreis vor Arbeitsbeginn", "bk.t3": "Alle Marken — Autos und Motorräder",
  "bk.wa": "Lieber WhatsApp? Senden Sie Ihre Fotos direkt.", "bk.step": "Schritt",
  "f.q1": "Was soll erneuert werden?", "f.q2": "Ihr Fahrzeug", "f.q3": "Wie erreichen wir Sie?",
  "f.car": "Marke und Modell", "f.car.ph": "z. B. VW Golf 7, BMW X5…", "f.material": "Gewünschtes Material",
  "m.leather": "Leder", "m.faux": "Kunstleder", "m.advice": "Beraten Sie mich",
  "f.name": "Vorname", "f.name.ph": "Marc", "f.phone": "Telefon", "f.call": "Anruf",
  "f.back": "Zurück", "f.next": "Weiter", "f.submit": "Offerte erhalten",
  "f.legal": "Kostenlos und unverbindlich. Ihre Daten werden nur für die Antwort verwendet.",
  "err.service": "Wählen Sie mindestens ein Element.", "err.car": "Geben Sie Ihr Fahrzeug an.",
  "err.contact": "Geben Sie Ihren Vornamen und eine gültige Nummer an.",
  "done.title": "Danke,", "done.text": "Wir melden uns innert 24 Std. mit einem Fixpreis. Noch schneller geht's mit Fotos Ihres Innenraums.",
  "done.wa": "Fotos per WhatsApp senden",
  "done.fail": "Senden Sie uns Ihre Anfrage per WhatsApp, wir antworten schnell.", "done.wa.fail": "Anfrage per WhatsApp senden",
  "map.eyebrow": "Anfahrt", "map.title": "Die Werkstatt, <em>im Herzen der Broye.</em>", "map.hours": "Nach Vereinbarung", "map.route": "Route",
  "fq.eyebrow": "Häufige Fragen", "fq.title": "Gut zu <em>wissen.</em>",
  "fq.1": "Was kostet das?", "fq.1.a": "Das hängt vom Modell und Material ab. Senden Sie ein Foto: kostenlose Offerte mit Fixpreis, ohne Überraschungen.",
  "fq.2": "Wie lange dauert es?", "fq.2.a": "Das hängt von der Arbeit ab. Den genauen Termin erhalten Sie mit der Offerte.",
  "fq.3": "Welche Materialien bieten Sie an?", "fq.3.a": "Alcantara, Leder, Kunstleder und Originalstoff. Grosse Auswahl an Farben und Nähten.",
  "fq.4": "Arbeiten Sie an allen Marken?", "fq.4.a": "Ja: Kleinwagen, SUV, Nutzfahrzeuge, Luxus- und Oldtimer — und Motorräder.",
  "fn.title": "Bereit, <em>wieder einzusteigen?</em>",
  "ft.tag": "Autosattlerei · Handarbeit aus der Schweiz",
};

const JS_TEXT = {
  fr: {
    title: "Automaquillage.ch — Sellerie automobile de luxe · Saint-Aubin (FR)",
    waHello: "Bonjour Automaquillage ! Je souhaite un devis pour l'intérieur de mon véhicule.",
    waLead: "Bonjour Automaquillage ! Demande de devis :",
    services: "Travaux", car: "Véhicule", material: "Matériau", name: "Prénom", phone: "Tél.", contact: "Contact",
    alcantara: "Alcantara", leather: "Cuir", faux: "Similicuir", advice: "Conseil souhaité", whatsapp: "WhatsApp", call: "Appel", sms: "SMS",
    km: "km", pin: "Automaquillage · Atelier",
  },
  de: {
    title: "Automaquillage.ch — Luxus-Autosattlerei · Saint-Aubin (FR)",
    waHello: "Hallo Automaquillage! Ich möchte eine Offerte für den Innenraum meines Fahrzeugs.",
    waLead: "Hallo Automaquillage! Offertanfrage:",
    services: "Arbeiten", car: "Fahrzeug", material: "Material", name: "Vorname", phone: "Tel.", contact: "Kontakt",
    alcantara: "Alcantara", leather: "Leder", faux: "Kunstleder", advice: "Beratung gewünscht", whatsapp: "WhatsApp", call: "Anruf", sms: "SMS",
    km: "km", pin: "Automaquillage · Werkstatt",
  },
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const isMobile = () => matchMedia("(max-width: 720px)").matches;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* =========================================================
   i18n
   ========================================================= */
const FR = {};
$$("[data-i18n]").forEach((el) => (FR[el.dataset.i18n] ??= el.innerHTML));
$$("[data-i18n-ph]").forEach((el) => (FR[el.dataset.i18nPh] = el.placeholder));
FR["done.fail"] = "Envoyez-nous votre demande sur WhatsApp, nous vous répondons rapidement.";
FR["done.wa.fail"] = "Envoyer ma demande sur WhatsApp";

let lang = "fr";
const t = (k) => (lang === "de" ? DE[k] ?? FR[k] : FR[k]) ?? k;
const tj = (k) => JS_TEXT[lang][k] ?? k;
const strip = (s) => s.replace(/<[^>]*>/g, "");

function setLang(next) {
  lang = next === "de" ? "de" : "fr";
  document.documentElement.lang = lang;
  document.title = tj("title");
  $$("[data-i18n]").forEach((el) => (el.innerHTML = t(el.dataset.i18n)));
  $$("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  $$(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  try { localStorage.setItem("lang", lang); } catch (e) {}
  const url = new URL(location.href);
  url.searchParams.set("lang", lang);
  history.replaceState(null, "", url);
  updateWaLinks();
  renderTowns();
  if (map) map.relabel();
  requestAnimationFrame(sizeGallery);
}
function detectLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "fr" || q === "de") return q;
  try { const s = localStorage.getItem("lang"); if (s) return s; } catch (e) {}
  return (navigator.language || "").toLowerCase().startsWith("de") ? "de" : "fr";
}
$$(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

/* =========================================================
   Contacts / WhatsApp
   ========================================================= */
const waUrl = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
function updateWaLinks() {
  $$(".js-wa").forEach((a) => { a.href = waUrl(tj("waHello")); a.target = "_blank"; a.rel = "noopener"; });
  $$(".js-wa-lead").forEach((a) => { a.href = waUrl(leadMessage()); a.target = "_blank"; a.rel = "noopener"; });
}
$$(".js-phone").forEach((a) => { a.textContent = CONFIG.phone; a.href = "tel:" + CONFIG.phone.replace(/\s/g, ""); });
$$(".js-email").forEach((a) => { a.textContent = CONFIG.email; a.href = "mailto:" + CONFIG.email; });
$$(".js-address").forEach((el) => (el.textContent = CONFIG.address));
$("#year").textContent = new Date().getFullYear();
$("#route-google").href = `https://www.google.com/maps/dir/?api=1&destination=${CONFIG.lat},${CONFIG.lng}`;
$("#route-apple").href = `https://maps.apple.com/?daddr=${CONFIG.lat},${CONFIG.lng}`;
$("#route-waze").href = `https://waze.com/ul?ll=${CONFIG.lat},${CONFIG.lng}&navigate=yes`;

/* =========================================================
   Scroll effects: nav, hero, horizontal gallery
   ========================================================= */
const nav = $(".nav");
const heroMedia = $(".hero-media");
const heroInner = $(".hero-inner");
const gallery = $(".hgallery");
const track = $(".hgallery-track");
let galleryDist = 0;

function sizeGallery() {
  if (isMobile()) { gallery.style.height = ""; galleryDist = 0; return; }
  galleryDist = Math.max(0, track.scrollWidth - innerWidth);
  gallery.style.height = innerHeight + galleryDist + "px";
}

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    const y = scrollY;
    nav.classList.toggle("solid", y > 40);

    if (!reduceMotion) {
      const p = clamp(y / innerHeight);
      heroMedia.style.transform = `scale(${1 - 0.07 * p})`;
      heroMedia.style.borderRadius = `${p * 28}px`;
      heroInner.style.transform = `translateY(${-70 * p}px)`;
      heroInner.style.opacity = 1 - p * 1.3;
    }

    if (galleryDist) {
      const r = gallery.getBoundingClientRect();
      const g = clamp(-r.top / (r.height - innerHeight));
      track.style.transform = `translate3d(${-g * galleryDist}px,0,0)`;
    }
  });
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", () => { sizeGallery(); onScroll(); });
$$(".work img").forEach((img) => img.addEventListener("load", sizeGallery));

/* reveal on scroll */
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
$$(".reveal").forEach((el) => io.observe(el));

/* =========================================================
   Before / after slider
   ========================================================= */
const ba = $("#ba");
const baInput = $("input", ba);
let baTouched = false;
const setPos = (v) => { v = clamp(v, 0, 100); ba.style.setProperty("--pos", v + "%"); baInput.value = v; };

baInput.style.pointerEvents = "none"; // keyboard only; pointer handled below so vertical scrolling still works on phones
baInput.addEventListener("input", () => { baTouched = true; setPos(+baInput.value); });
let dragging = false;
const fromEvent = (e) => { const r = ba.getBoundingClientRect(); setPos(((e.clientX - r.left) / r.width) * 100); };
ba.addEventListener("pointerdown", (e) => { dragging = true; baTouched = true; ba.setPointerCapture(e.pointerId); fromEvent(e); });
ba.addEventListener("pointermove", (e) => { if (dragging) fromEvent(e); });
ba.addEventListener("pointerup", () => (dragging = false));
ba.addEventListener("pointercancel", () => (dragging = false));

// a short "wiggle" the first time it comes into view, to show it's draggable
new IntersectionObserver(([e], obs) => {
  if (!e.isIntersecting || reduceMotion) return;
  obs.disconnect();
  const keys = [[0, 50], [500, 28], [1100, 72], [1600, 50]];
  const t0 = performance.now();
  (function step(now) {
    if (baTouched) return;
    const el = now - t0;
    let i = keys.findIndex(([k]) => k > el);
    if (i === -1) return setPos(50);
    const [ta, va] = keys[i - 1], [tb, vb] = keys[i];
    const k = (el - ta) / (tb - ta), s = k * k * (3 - 2 * k);
    setPos(va + (vb - va) * s);
    requestAnimationFrame(step);
  })(t0);
}, { threshold: 0.6 }).observe(ba);

/* =========================================================
   Services: floating image follows the cursor (desktop)
   ========================================================= */
const float = $("#svc-float");
if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
  $$(".svc li").forEach((li) => {
    li.addEventListener("mouseenter", () => { float.src = li.dataset.img; float.classList.add("on"); });
    li.addEventListener("mouseleave", () => float.classList.remove("on"));
    li.addEventListener("mousemove", (e) => { float.style.left = e.clientX + 190 + "px"; float.style.top = e.clientY + "px"; });
  });
}

/* =========================================================
   Method: active step + video autoplay
   ========================================================= */
const stepIo = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("active", e.isIntersecting)),
  { rootMargin: "-40% 0px -40% 0px" });
$$(".step-item").forEach((el) => stepIo.observe(el));
const mVideo = $(".method-sticky video");
new IntersectionObserver(([e]) => { if (e.isIntersecting) mVideo.play().catch(() => {}); else mVideo.pause(); }, { threshold: 0.2 }).observe(mVideo);
const heroVideo = $(".hero-media video");
new IntersectionObserver(([e]) => { if (e.isIntersecting) heroVideo.play().catch(() => {}); else heroVideo.pause(); }).observe(heroVideo);

/* mobile bar hides while the form is on screen */
const bar = $(".mobile-bar");
new IntersectionObserver(([e]) => bar.classList.toggle("hidden", e.isIntersecting), { threshold: 0.15 }).observe($("#devis"));

/* =========================================================
   Map (Leaflet + CARTO dark tiles), loaded when near the viewport
   ========================================================= */
function km(a, b) {
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}
function renderTowns() {
  $("#near").innerHTML = TOWNS.map((tw) => `<li><b>${tw[lang]}</b>≈ ${km(CONFIG, tw)} ${tj("km")}</li>`).join("");
}

let map = null;
function loadLeaflet() {
  return new Promise((resolve, reject) => {
    if (window.L) return resolve();
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";
    document.head.appendChild(css);
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

async function initMap() {
  try { await loadLeaflet(); } catch (e) { return; }
  const L = window.L;
  const home = [CONFIG.lat, CONFIG.lng];
  const m = L.map("map", {
    zoomControl: false, scrollWheelZoom: false, attributionControl: true,
    dragging: !L.Browser.mobile, tap: false,
  });
  L.control.zoom({ position: "bottomright" }).addTo(m);
  // standard OSM tiles (no API key), turned into a dark map by a CSS filter on .dark-tiles
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, className: "dark-tiles",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(m);

  const towns = TOWNS.map((tw) => {
    L.polyline([home, [tw.lat, tw.lng]], { color: "#cfae7a", weight: 1, opacity: 0.45, dashArray: "2 7", interactive: false }).addTo(m);
    const mk = L.marker([tw.lat, tw.lng], { icon: L.divIcon({ className: "", html: '<div class="city-dot"></div>', iconSize: [8, 8] }), keyboard: false, interactive: false }).addTo(m);
    mk.bindTooltip("", { permanent: true, direction: "right", className: "city-tip", offset: [6, 0] });
    return { tw, mk };
  });

  const pin = L.marker(home, {
    icon: L.divIcon({ className: "", html: `<div class="pin"><i></i><span class="pin-label"></span></div>`, iconSize: [22, 22], iconAnchor: [11, 11] }),
    title: "Automaquillage",
  }).addTo(m);
  pin.on("click", () => window.open($("#route-google").href, "_blank", "noopener"));

  function fit() {
    const pts = [home, ...TOWNS.map((tw) => [tw.lat, tw.lng])];
    const card = $(".map-card");
    const left = isMobile() ? 30 : card.offsetLeft + card.offsetWidth + 40;
    m.fitBounds(pts, { paddingTopLeft: [left, 70], paddingBottomRight: [60, 70] });
  }
  fit();
  addEventListener("resize", fit);

  map = {
    relabel() {
      towns.forEach(({ tw, mk }) => mk.setTooltipContent(`${tw[lang]}<span>${km(CONFIG, tw)} ${tj("km")}</span>`));
      const lbl = pin.getElement()?.querySelector(".pin-label");
      if (lbl) lbl.textContent = tj("pin");
    },
  };
  map.relabel();
}
new IntersectionObserver(([e], obs) => { if (e.isIntersecting) { obs.disconnect(); initMap(); } }, { rootMargin: "600px" })
  .observe($("#map"));

/* =========================================================
   Booking form (3 steps) — same protocol as v1 / CRM
   ========================================================= */
const form = $("#lead-form");
const steps = $$(".step", form);
const btnNext = $("#btn-next"), btnBack = $("#btn-back"), btnSubmit = $("#btn-submit");
let step = 1;
const val = (n) => form.elements[n]?.value?.trim() ?? "";
const services = () => $$('input[name="services"]:checked', form).map((i) => i.value);

function leadMessage() {
  return [
    tj("waLead"),
    `• ${tj("services")}: ${services().map((s) => strip(t("sv." + s))).join(", ") || "—"}`,
    `• ${tj("car")}: ${val("car") || "—"}`,
    `• ${tj("material")}: ${tj(form.elements.material.value)}`,
    `• ${tj("name")}: ${val("name") || "—"}`,
    `• ${tj("phone")}: ${val("phone") || "—"}`,
    `• ${tj("contact")}: ${tj(form.elements.contact.value)}`,
  ].join("\n");
}

function showStep(n) {
  step = n;
  steps.forEach((s) => s.classList.toggle("is-active", +s.dataset.step === n));
  $("#step-num").textContent = Math.min(n, 3);
  $("#progress-bar").style.width = (Math.min(n, 3) / 3) * 100 + "%";
  btnBack.style.visibility = n > 1 && n < 4 ? "visible" : "hidden";
  btnNext.style.display = n < 3 ? "" : "none";
  btnSubmit.style.display = n === 3 ? "inline-flex" : "none";
  form.classList.toggle("is-done", n === 4);
  $$(".err", form).forEach((e) => e.classList.remove("show"));
  if (n === 2 || n === 3) sendEvent("step" + n);
}
function validate(n) {
  let ok = true;
  if (n === 1) ok = services().length > 0;
  if (n === 2) ok = val("car").length >= 2;
  if (n === 3) ok = val("name").length >= 2 && val("phone").replace(/\D/g, "").length >= 9;
  $(`.err[data-err="${n}"]`, form).classList.toggle("show", !ok);
  return ok;
}
btnNext.addEventListener("click", () => {
  if (!validate(step)) return;
  showStep(step + 1);
  const first = $(`.step[data-step="${step}"] input[type=text], .step[data-step="${step}"] input[type=tel]`, form);
  if (first && matchMedia("(hover: hover)").matches) first.focus();
});
btnBack.addEventListener("click", () => showStep(Math.max(1, step - 1)));
form.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && step < 3 && e.target.tagName === "INPUT") { e.preventDefault(); btnNext.click(); }
});

$$(".js-pick").forEach((a) => a.addEventListener("click", () => {
  const box = $(`input[name="services"][value="${a.dataset.service}"]`, form);
  if (box) box.checked = true;
  if (step === 4) form.reset();
  showStep(1);
}));

/* ---- attribution + funnel events for the CRM ---- */
function store(key, fallback) { try { return JSON.parse(sessionStorage.getItem(key)) ?? fallback; } catch (e) { return fallback; } }
function keep(key, value) { try { sessionStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }

const ATTR = (() => {
  const q = new URLSearchParams(location.search);
  const fresh = {};
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "fbclid", "ttclid", "gclid"]
    .forEach((k) => { if (q.get(k)) fresh[k] = q.get(k).slice(0, 200); });
  const ref = document.referrer && !document.referrer.startsWith(location.origin) ? document.referrer : "";
  const attr = Object.keys(fresh).length ? { ...fresh, referrer: ref } : store("attr", { referrer: ref });
  keep("attr", attr);
  return attr;
})();
const SID = store("sid", null) || (() => {
  const id = (crypto.randomUUID?.() || String(Math.random()).slice(2) + Date.now()).slice(0, 36);
  keep("sid", id);
  return id;
})();
function sendEvent(type) {
  if (!CONFIG.api) return;
  const body = JSON.stringify({ sid: SID, type, lang, attr: ATTR });
  const blob = new Blob([body], { type: "text/plain" });
  if (!(navigator.sendBeacon && navigator.sendBeacon(CONFIG.api + "/event", blob))) {
    fetch(CONFIG.api + "/event", { method: "POST", body, keepalive: true }).catch(() => {});
  }
}
let formStarted = false;
form.addEventListener("change", () => {
  $$(".err", form).forEach((e) => e.classList.remove("show"));
  if (!formStarted) { formStarted = true; sendEvent("form_start"); }
});
$$(".js-wa").forEach((a) => a.addEventListener("click", () => {
  sendEvent("wa_click");
  if (window.fbq) fbq("track", "Contact");
  if (window.ttq) ttq.track("Contact");
}));

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!validate(3)) return;
  const lead = {
    services: services(), car: val("car"), material: form.elements.material.value,
    name: val("name"), phone: val("phone"), contact: form.elements.contact.value,
    website: val("website"), lang, sid: SID, attr: ATTR,
  };
  $("#done-name").textContent = lead.name;
  updateWaLinks();

  if (!CONFIG.api) {
    window.open(waUrl(leadMessage()), "_blank", "noopener");
  } else {
    form.classList.add("is-sending");
    let saved = false;
    try {
      const res = await fetch(CONFIG.api + "/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) });
      saved = res.ok;
    } catch (err) {}
    form.classList.remove("is-sending");
    const swap = (el, key) => { el.dataset.i18n = key; el.innerHTML = t(key); };
    swap($(".done-text", form), saved ? "done.text" : "done.fail");
    swap($(".js-wa-lead", form), saved ? "done.wa" : "done.wa.fail");
  }
  if (window.fbq) fbq("track", "Lead");
  if (window.ttq) ttq.track("SubmitForm");
  showStep(4);
  form.scrollIntoView({ behavior: "smooth", block: "center" });
});

/* =========================================================
   Ads pixels (only when IDs are set)
   ========================================================= */
if (CONFIG.metaPixelId) {
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq("init", CONFIG.metaPixelId); fbq("track", "PageView");
}
if (CONFIG.tiktokPixelId) {
  !function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.load=function(e){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=i;ttq._t=ttq._t||{};ttq._t[e]=+new Date;var o=d.createElement("script");o.type="text/javascript";o.async=!0;o.src=i+"?sdkid="+e+"&lib="+t;var a=d.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load(CONFIG.tiktokPixelId);ttq.page()}(window,document,"ttq");
}

/* ---- init ---- */
setLang(detectLang());
showStep(1);
sizeGallery();
onScroll();
sendEvent("view");
