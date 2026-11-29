/* =========================================================
   Automaquillage.ch — landing page
   ========================================================= */

/* ---- Business settings: fill these in before going live ---- */
const CONFIG = {
  whatsapp: "41790000000",            // international format, digits only (no +, no spaces)
  phone: "+41 79 000 00 00",
  email: "info@automaquillage.ch",
  address: "1566 Saint-Aubin (FR)",
  lat: 46.8900, lng: 6.9802,          // map pin — replace with the exact workshop position
  // CRM API (crm/server.js). "/api" when the CRM server also serves this page,
  // "https://crm.your-domain.ch/api" when hosted separately, "" = no CRM (leads go to WhatsApp only).
  api: "/api",
  metaPixelId: "",                    // Facebook / Instagram ads
  tiktokPixelId: "",                  // TikTok ads
  wheelPrice: 599,                    // CHF, steering wheel configurator
  comboDiscount: 15,                  // % off every element after the first (texts in the HTML say 15 too)
  // social profiles — empty = the button is hidden
  social: {
    facebook: "https://www.facebook.com/100085153410766",   // "Automaquillage Viorel"
    instagram: "",                    // e.g. "https://www.instagram.com/your.handle/"
    tiktok: "",                       // e.g. "https://www.tiktok.com/@your.handle"
  },
};

const SOCIAL_ICONS = {
  facebook: { label: "Facebook", path: "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" },
  instagram: { label: "Instagram", path: "M12 7.4A4.6 4.6 0 1 0 12 16.6 4.6 4.6 0 0 0 12 7.4zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm4.8-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM21 7.3c-.1-1.5-.4-2.8-1.5-3.8S17.2 2.1 15.7 2C14.2 2 9.8 2 8.3 2 6.8 2.1 5.5 2.4 4.5 3.5S3.1 5.8 3 7.3c-.1 1.5-.1 5.9 0 7.4.1 1.5.4 2.8 1.5 3.8s2.3 1.4 3.8 1.5c1.5.1 5.9.1 7.4 0 1.5-.1 2.8-.4 3.8-1.5s1.4-2.3 1.5-3.8c.1-1.5.1-5.9 0-7.4zm-2 9.1c-.3.8-.9 1.4-1.7 1.7-1.2.5-3.9.4-5.3.4s-4.1.1-5.3-.4a3 3 0 0 1-1.7-1.7c-.5-1.2-.4-3.9-.4-5.3s-.1-4.1.4-5.3c.3-.8.9-1.4 1.7-1.7C7.9 3.6 10.6 3.7 12 3.7s4.1-.1 5.3.4c.8.3 1.4.9 1.7 1.7.5 1.2.4 3.9.4 5.3s.1 4.1-.4 5.3z" },
  tiktok: { label: "TikTok", path: "M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6z" },
};

/* ---- German texts (French is read from the HTML itself) ---- */
const DE = {
  "nav.cta": "Gratis Offerte",
  "s1.eyebrow": "Autosattlerei · Handarbeit aus der Schweiz",
  "s1.l1": "Bringen Sie es",
  "s1.l2": "abgenutzt.",
  "s1.sub": "Hängender Dachhimmel, abgenutzte Sitze, beschädigtes Lenkrad — wir kümmern uns darum.",
  "s2.l1": "Scrollen",
  "s2.l2": "zum Erneuern.",
  "s2.sub": "Gleiches Teil. Vorher / Nachher. Unsere Werkstatt.",
  "s3.l1": "Schauen Sie",
  "s3.l2": "genauer hin.",
  "s3.sub": "Alcantara millimetergenau gespannt, jede Kante von Hand umgelegt.",
  "s4.l1": "Keine Falten.",
  "s4.l2": "Keine Blasen.",
  "s4.sub": "Säulen, Sonnenblenden, Griffe — Teil für Teil.",
  "s5.l1": "Wie neu.",
  "s5.l2": "Ohne neues Auto.",
  "s5.sub": "Gratis Offerte in 24 Std. Fixpreis, ohne Überraschungen.",
  "cta.quote": "Gratis Offerte erhalten",
  "hint": "Scrollen",
  "bk.eyebrow": "1 Minute · kostenlos · unverbindlich",
  "bk.l1": "Ihr Innenraum.",
  "bk.l2": "Ihre Offerte.",
  "bk.t1": "Antwort in weniger als 24 Std.",
  "bk.t2": "Fixpreis vor Arbeitsbeginn",
  "bk.t3": "Alle Marken — Autos und Motorräder",
  "bk.step": "Schritt",
  "bk.title": "Offerte anfragen.",
  "f.q1": "Was soll erneuert werden?",
  "sv.headliner": "Dachhimmel",
  "sv.seats": "Sitze",
  "sv.doors": "Türverkleidungen",
  "sv.wheel": "Lenkrad",
  "sv.mats": "EVA-Fussmatten",
  "sv.moto": "Motorradsitz",
  "err.service": "Wählen Sie mindestens ein Element.",
  "f.q2": "Ihr Fahrzeug",
  "f.car": "Marke und Modell",
  "f.car.ph": "z. B. VW Golf 7, BMW X5…",
  "f.material": "Gewünschtes Material",
  "m.leather": "Leder",
  "m.faux": "Kunstleder",
  "m.advice": "Beraten Sie mich",
  "err.car": "Geben Sie Ihr Fahrzeug an.",
  "f.q3": "Wie erreichen wir Sie?",
  "f.name": "Vorname",
  "f.name.ph": "Marc",
  "f.phone": "Telefon",
  "f.call": "Anruf",
  "err.contact": "Geben Sie Ihren Vornamen und eine gültige Nummer an.",
  "done.title": "Alles klar,",
  "done.text": "Wir melden uns innert 24 Std. mit einem Fixpreis. Noch schneller geht's mit Fotos Ihres Innenraums.",
  "done.wa": "Fotos per WhatsApp senden",
  "f.back": "Zurück",
  "f.next": "Weiter",
  "f.submit": "Anfrage bestätigen",
  "f.legal": "Kostenlos und unverbindlich. Ihre Daten werden nur für die Antwort verwendet.",
  "r.eyebrow": "Unsere Arbeiten",
  "r.l1": "Vorher.",
  "r.l2": "Nachher.",
  "r.c1": "Dachhimmel · schwarzes Alcantara",
  "r.c2": "Vordersitze · graues Leder",
  "r.c3": "Sitz · schwarzes Kunstleder",
  "r.c4": "Motorradsitz · wie neu",
  "at.eyebrow": "Die Werkstatt",
  "at.l1": "Handarbeit.",
  "at.l2": "Teil für Teil.",
  "at.lead": "Demontage, Zuschnitt, Verkleben und Montage: alles in unserer eigenen Werkstatt, ohne Subunternehmer.",
  "sv.eyebrow": "Was wir machen",
  "sv.l1": "Der ganze Innenraum.",
  "sv.l2": "Eine Werkstatt.",
  "sv.headliner.d": "Der Stoff löst sich und hängt herunter? Kompletter Ersatz in Alcantara oder Originalstoff.",
  "sv.seats.d": "Neubezug in Leder, Alcantara oder Kunstleder. Nähte und Perforation nach Mass.",
  "sv.doors.d": "Passend zu den Sitzen für einen einheitlichen Innenraum.",
  "sv.wheel.d": "Neubezug in Leder oder Alcantara, Nahtfarbe nach Wahl.",
  "sv.mats.d": "Massgefertigt für Ihr Modell. Wasserdicht, leicht zu reinigen, viele Farben.",
  "sv.moto.d": "Neubezug des Sitzes, Nähte und Komfort nach Mass.",
  "sv.ask": "Preis anfragen →",
  "st.eyebrow": "So funktioniert's",
  "st.l1": "Drei Schritte.",
  "st.l2": "Null Stress.",
  "st.1": "Foto senden",
  "st.1.d": "Über das Formular oder WhatsApp, mit Marke und Modell.",
  "st.2": "Offerte erhalten",
  "st.2.d": "Fixpreis und Termin, in weniger als 24 Std.",
  "st.3": "Auto abholen",
  "st.3.d": "Ein Innenraum wie neu, bereit zum Fahren.",
  "fq.eyebrow": "Häufige Fragen",
  "fq.1": "Was kostet das?",
  "fq.1.a": "Das hängt vom Modell und Material ab. Senden Sie ein Foto: kostenlose Offerte mit Fixpreis, ohne Überraschungen.",
  "fq.2": "Wie lange dauert es?",
  "fq.2.a": "Das hängt von der Arbeit ab. Den genauen Termin erhalten Sie mit der Offerte.",
  "fq.3": "Welche Materialien bieten Sie an?",
  "fq.3.a": "Alcantara, Leder, Kunstleder und Originalstoff. Grosse Auswahl an Farben und Nähten.",
  "fq.4": "Arbeiten Sie an allen Marken?",
  "fq.4.a": "Ja: Kleinwagen, SUV, Nutzfahrzeuge, Luxus- und Oldtimer — und Motorräder.",
  "fq.5": "Gibt es einen Rabatt für mehrere Elemente?",
  "fq.5.a": "Ja. Das erste Element zum normalen Preis, jedes weitere Element erhält −15 % — zum Beispiel Lenkrad + Türverkleidungen oder Dachhimmel + Sitze.",
  "promo.pill": "auf jedes weitere Element",
  "bk.t4": "−15 % auf jedes weitere Element",
  "cb.title": "Mehr Elemente, tieferer Preis.",
  "cb.text": "Lenkrad + Türverkleidungen, Dachhimmel + Sitze… Das erste Element zum normalen Preis, jedes weitere −15 %.",
  "cb.cta": "Offerte zusammenstellen",
  "fn.l1": "Bereit,",
  "fn.l2": "wieder einzusteigen?",
  "ft.tag": "Premium-Autosattlerei · Handarbeit aus der Schweiz.",
  "social.title": "Folgen Sie unseren Arbeiten",
  "wc.eyebrow": "Lenkrad-Konfigurator",
  "wc.l1": "Ihr Lenkrad.",
  "wc.l2": "Ihre Farben.",
  "wc.lead": "Wählen Sie die Marke und ein Modell und kombinieren Sie die Ausführungen: oben & unten von einem Lenkrad, die Seiten von einem anderen.",
  "wc.origin": "Originalfarben",
  "wc.tb": "Oben & unten",
  "wc.sides": "Seiten — Griffzonen",
  "wc.mark": "12-Uhr-Markierung",
  "wc.stitch": "Nähte",
  "wc.fixed": "Fixpreis",
  "wc.combo": "−15 % auf jedes weitere Element (Sitze, Dachhimmel…)",
  "wc.cta": "Dieses Lenkrad bestellen",
  "wc.note": "Wir beziehen Ihr Original-Lenkrad neu. Marken und Logos gehören ihren Inhabern; Automaquillage ist mit keinem Hersteller verbunden. Darstellung unverbindlich.",
  "mat.eyebrow": "Materialien",
  "mat.l1": "Wählen Sie",
  "mat.l2": "Ihr Material.",
  "mat.lead": "Stellen Sie Ihren Innenraum zusammen: Material, Farbe und Naht. Echte Muster zeigen wir Ihnen in der Werkstatt.",
  "mat.note": "Farben unverbindlich — weitere Farbtöne in der Werkstatt.",
  "mat.color": "Farbe",
  "mat.thread": "Nahtfarbe",
  "mat.cta": "Offerte mit dieser Auswahl",
  "mat.seat": "Sitz",
  "mat.wheel": "Lenkrad",
  "map.eyebrow": "Anfahrt",
  "map.l1": "Die Werkstatt.",
  "map.l2": "Im Herzen der Broye.",
  "map.hours": "Nach Vereinbarung",
  "map.route": "Route",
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

/* Texts built in JS (messages, summary chips) */
const JS_TEXT = {
  fr: {
    title: "Automaquillage.ch — Sellerie automobile · Luxury Interiors",
    waHello: "Bonjour Automaquillage ! Je souhaite un devis pour l'intérieur de mon véhicule.",
    waLead: "Bonjour Automaquillage ! Demande de devis :",
    services: "Travaux", car: "Véhicule", material: "Matériau", name: "Prénom", phone: "Tél.", contact: "Contact",
    alcantara: "Alcantara", leather: "Cuir", faux: "Similicuir", advice: "Conseil souhaité",
    whatsapp: "WhatsApp", call: "Appel", sms: "SMS",
    km: "km", pin: "Automaquillage · Atelier", finish: "Finition",
    comboNone: "Combinez plusieurs éléments : <b>−{p} %</b> sur chaque élément supplémentaire.",
    comboOne: "Ajoutez un 2e élément et économisez <b>{p} %</b> dessus.",
    comboMany1: "Remise combinée : <b>−{p} %</b> sur 1 élément supplémentaire.",
    comboMany: "Remise combinée : <b>−{p} %</b> sur {n} éléments supplémentaires.",
    doneCombo: "✓ Remise combinée −{p} % × {n} incluse dans votre devis",
    waCombo: "Remise combinée",
  },
  de: {
    title: "Automaquillage.ch — Autosattlerei · Luxury Interiors",
    waHello: "Hallo Automaquillage! Ich möchte eine Offerte für den Innenraum meines Fahrzeugs.",
    waLead: "Hallo Automaquillage! Offertanfrage:",
    services: "Arbeiten", car: "Fahrzeug", material: "Material", name: "Vorname", phone: "Tel.", contact: "Kontakt",
    alcantara: "Alcantara", leather: "Leder", faux: "Kunstleder", advice: "Beratung gewünscht",
    whatsapp: "WhatsApp", call: "Anruf", sms: "SMS",
    km: "km", pin: "Automaquillage · Werkstatt", finish: "Ausführung",
    comboNone: "Mehrere Elemente kombinieren: <b>−{p} %</b> auf jedes weitere Element.",
    comboOne: "Fügen Sie ein 2. Element hinzu und sparen Sie <b>{p} %</b> darauf.",
    comboMany1: "Kombi-Rabatt: <b>−{p} %</b> auf 1 weiteres Element.",
    comboMany: "Kombi-Rabatt: <b>−{p} %</b> auf {n} weitere Elemente.",
    doneCombo: "✓ Kombi-Rabatt −{p} % × {n} in Ihrer Offerte berücksichtigt",
    waCombo: "Kombi-Rabatt",
  },
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const range = (v, a, b) => clamp((v - a) / (b - a));
const ease = (t) => t * t * (3 - 2 * t);

/* =========================================================
   i18n
   ========================================================= */
const FR = {};
$$("[data-i18n]").forEach((el) => (FR[el.dataset.i18n] = el.innerHTML));
$$("[data-i18n-ph]").forEach((el) => (FR[el.dataset.i18nPh] = el.placeholder));
// texts that only appear when the CRM can't be reached
FR["done.fail"] = "Envoyez-nous votre demande sur WhatsApp, nous vous répondons rapidement.";
FR["done.wa.fail"] = "Envoyer ma demande sur WhatsApp";
DE["done.fail"] = "Senden Sie uns Ihre Anfrage per WhatsApp, wir antworten schnell.";
DE["done.wa.fail"] = "Anfrage per WhatsApp senden";

let lang = "fr";
const t = (key) => (lang === "de" ? DE[key] ?? FR[key] : FR[key]) ?? key;
const tj = (key) => JS_TEXT[lang][key] ?? key;

function setLang(next) {
  lang = next === "de" ? "de" : "fr";
  document.documentElement.lang = lang;
  document.title = tj("title");
  $$("[data-i18n]").forEach((el) => (el.innerHTML = t(el.dataset.i18n)));
  $$("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  $$(".lang button").forEach((b) => b.classList.toggle("is-active", b.dataset.lang === lang));
  try { localStorage.setItem("lang", lang); } catch (e) {}
  const url = new URL(location.href);
  url.searchParams.set("lang", lang);
  history.replaceState(null, "", url);
  updateSummary();
  updateWaLinks();
  renderTowns();
  if (map) map.relabel();
  renderMaterials();
  refreshFinish();
  updateCombo();
  if (wcReady) wcRender();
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
$$(".js-address").forEach((p) => (p.textContent = CONFIG.address));
$("#year").textContent = new Date().getFullYear();

/* brand intro: tap to skip, removed from the DOM once it has faded */
const intro = $("#intro");
if (intro) {
  const drop = () => intro.remove();
  intro.addEventListener("click", drop);
  setTimeout(drop, 1900);
}
$$(".js-social").forEach((box) => {
  box.innerHTML = Object.entries(CONFIG.social)
    .filter(([, url]) => url)
    .map(([k, url]) => `<a href="${url}" target="_blank" rel="noopener" aria-label="${SOCIAL_ICONS[k].label}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${SOCIAL_ICONS[k].path}"/></svg><span>${SOCIAL_ICONS[k].label}</span></a>`)
    .join("");
});
$("#route-google").href = `https://www.google.com/maps/dir/?api=1&destination=${CONFIG.lat},${CONFIG.lng}`;
$("#route-apple").href = `https://maps.apple.com/?daddr=${CONFIG.lat},${CONFIG.lng}`;
$("#route-waze").href = `https://waze.com/ul?ll=${CONFIG.lat},${CONFIG.lng}&navigate=yes`;

/* =========================================================
   Map (Leaflet + OpenStreetMap, darkened by CSS), loaded when near the viewport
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
  const m = L.map("map", { zoomControl: false, scrollWheelZoom: false, dragging: !L.Browser.mobile, tap: false });
  L.control.zoom({ position: "bottomright" }).addTo(m);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, className: "dark-tiles",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(m);

  const towns = TOWNS.map((tw) => {
    L.polyline([home, [tw.lat, tw.lng]], { color: "#7ee0cf", weight: 1, opacity: 0.45, dashArray: "2 7", interactive: false }).addTo(m);
    const mk = L.marker([tw.lat, tw.lng], { icon: L.divIcon({ className: "", html: '<div class="city-dot"></div>', iconSize: [8, 8] }), keyboard: false, interactive: false }).addTo(m);
    mk.bindTooltip("", { permanent: true, direction: "right", className: "city-tip", offset: [6, 0] });
    return { tw, mk };
  });

  const pin = L.marker(home, {
    icon: L.divIcon({ className: "", html: '<div class="pin"><i></i><span class="pin-label"></span></div>', iconSize: [48, 48], iconAnchor: [24, 24] }),
    title: "Automaquillage",
  }).addTo(m);
  pin.on("click", () => window.open($("#route-google").href, "_blank", "noopener"));

  const mobile = () => matchMedia("(max-width: 640px)").matches;
  function fit() {
    const card = $(".map-card");
    const left = mobile() ? 30 : card.offsetLeft + card.offsetWidth + 40;
    m.fitBounds([home, ...TOWNS.map((tw) => [tw.lat, tw.lng])], { paddingTopLeft: [left, 70], paddingBottomRight: [60, 70] });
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
   Materials configurator: grayscale texture × chosen colour + stitch overlay
   ========================================================= */
const COLORS = {
  noir: { hex: "#1c1c1e", fr: "Noir", de: "Schwarz" },
  anthracite: { hex: "#3b3c40", fr: "Anthracite", de: "Anthrazit" },
  gris: { hex: "#7b7d80", fr: "Gris", de: "Grau" },
  beige: { hex: "#c8b293", fr: "Beige", de: "Beige" },
  creme: { hex: "#e7dcc8", fr: "Crème", de: "Creme" },
  cognac: { hex: "#8a4b24", fr: "Cognac", de: "Cognac" },
  marron: { hex: "#4a2d21", fr: "Marron", de: "Braun" },
  bordeaux: { hex: "#5b1a25", fr: "Bordeaux", de: "Bordeaux" },
  rouge: { hex: "#9b1d22", fr: "Rouge", de: "Rot" },
  bleu: { hex: "#1e2a46", fr: "Bleu nuit", de: "Nachtblau" },
};
const THREADS = {
  match: { hex: null, fr: "assorti", de: "passend" },
  rouge: { hex: "#d0312d", fr: "rouge", de: "rot" },
  blanc: { hex: "#f2f2f2", fr: "blanc", de: "weiss" },
  gris: { hex: "#9a9a9a", fr: "gris", de: "grau" },
  jaune: { hex: "#f2c230", fr: "jaune", de: "gelb" },
  bleu: { hex: "#2f6fd6", fr: "bleu", de: "blau" },
  orange: { hex: "#ef7d22", fr: "orange", de: "orange" },
};
const MATS = [
  { id: "alcantara", form: "alcantara", colors: ["noir", "anthracite", "gris", "bleu", "bordeaux", "rouge", "cognac"],
    fr: { name: "Alcantara", desc: "Microfibre italienne au toucher daim. Ne glisse pas, ne chauffe pas au soleil, look sportif et premium.", tags: ["Toucher daim", "Antidérapant", "Look sport"] },
    de: { name: "Alcantara", desc: "Italienische Mikrofaser mit Wildleder-Haptik. Rutschfest, heizt sich in der Sonne nicht auf, sportlich-edler Look.", tags: ["Wildleder-Haptik", "Rutschfest", "Sportlich"] } },
  { id: "nappa", form: "leather", colors: ["noir", "cognac", "marron", "beige", "creme", "gris", "rouge", "bleu"],
    fr: { name: "Cuir nappa", desc: "Cuir lisse et souple, le grand classique du haut de gamme. Agréable au toucher, facile à entretenir.", tags: ["Souple", "Durable", "Classique"] },
    de: { name: "Nappaleder", desc: "Glattes, weiches Leder — der Premium-Klassiker. Angenehme Haptik, pflegeleicht.", tags: ["Weich", "Langlebig", "Klassisch"] } },
  { id: "perforated", form: "leather", colors: ["noir", "gris", "cognac", "beige", "rouge"],
    fr: { name: "Cuir perforé", desc: "Cuir microperforé sur l'insert central : respirant en été, idéal avec sièges chauffants ou ventilés.", tags: ["Respirant", "Sport", "Sièges ventilés"] },
    de: { name: "Lochleder", desc: "Mikroperforiertes Leder in der Sitzmitte: atmungsaktiv im Sommer, ideal mit Sitzheizung oder -belüftung.", tags: ["Atmungsaktiv", "Sportlich", "Belüftete Sitze"] } },
  { id: "quilted", form: "leather", colors: ["noir", "cognac", "creme", "bordeaux", "bleu"],
    fr: { name: "Cuir matelassé", desc: "Surpiqûres en losanges, la signature des intérieurs de luxe. Le fil de couleur fait toute la différence.", tags: ["Losanges", "Luxe", "Sur mesure"] },
    de: { name: "Rautenleder", desc: "Rautensteppung — das Markenzeichen luxuriöser Innenräume. Die Nahtfarbe macht den Unterschied.", tags: ["Rautenmuster", "Luxus", "Massarbeit"] } },
  { id: "faux", form: "faux", colors: ["noir", "gris", "beige", "marron", "rouge"],
    fr: { name: "Similicuir", desc: "L'aspect du cuir à prix doux. Résistant et imperméable, parfait pour les utilitaires et un usage intensif.", tags: ["Prix doux", "Imperméable", "Robuste"] },
    de: { name: "Kunstleder", desc: "Leder-Optik zum fairen Preis. Robust und wasserdicht, ideal für Nutzfahrzeuge und intensive Nutzung.", tags: ["Günstig", "Wasserdicht", "Robust"] } },
];
// how each material looks: base texture, how glossy it is, whether it exists for steering wheels
const MAT_LOOK = {
  alcantara: { tex: "alcantara", sheen: 0.05, wheel: true },
  nappa: { tex: "leather", sheen: 0.4, wheel: true },
  perforated: { tex: "leather", sheen: 0.34, wheel: true },
  quilted: { tex: "leather", sheen: 0.36, wheel: false },
  faux: { tex: "faux", sheen: 0.52, wheel: true },
};
const OBJECTS = {
  seat: { fr: "Siège", de: "Sitz", service: "seats" },
  wheel: { fr: "Volant", de: "Lenkrad", service: "wheel" },
};
const matState = { view: "seat", mat: "alcantara", color: "noir", thread: "rouge" };
let matNear = false; // the seat/wheel scene is only built when the section approaches the viewport
const matStage = $("#mat-stage");

// mix two hex colours (t = 0..1 towards b)
function mixHex(a, b, t) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
}
const luminance = (h) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };

/* ---- SVG scenes: the material is "upholstered" onto a sport seat / a flat-bottom steering wheel ----
   colour = .up fill (CSS var --mat), grain = tileable texture multiplied on top, volume = gradient overlays,
   gloss = screen highlight (opacity --sheen), seams = dashed .st strokes (CSS var --stitch) */
function svgDefs(look) {
  return `<defs>
    <pattern id="tex" patternUnits="userSpaceOnUse" width="170" height="170"><image href="images/tex-${look.tex}.jpg" width="170" height="170" preserveAspectRatio="none"/></pattern>
    <pattern id="perf" patternUnits="userSpaceOnUse" width="11" height="11"><circle cx="2.75" cy="2.75" r="1.5" fill="#000" fill-opacity=".72"/><circle cx="8.25" cy="8.25" r="1.5" fill="#000" fill-opacity=".72"/></pattern>
    <radialGradient id="qCell"><stop offset=".2" stop-color="#fff"/><stop offset="1" stop-color="#8a8a8a"/></radialGradient>
    <pattern id="qShade" patternUnits="userSpaceOnUse" width="46" height="46" patternTransform="rotate(45)"><rect width="46" height="46" fill="url(#qCell)"/></pattern>
    <pattern id="qStitch" patternUnits="userSpaceOnUse" width="46" height="46" patternTransform="rotate(45)"><path class="st" d="M0,1H46M1,0V46" style="stroke-width:2"/></pattern>
    <linearGradient id="gV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#7a7a7a"/></linearGradient>
    <linearGradient id="gH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4e4e4e"/><stop offset=".2" stop-color="#f0f0f0"/><stop offset=".5" stop-color="#fff"/><stop offset=".8" stop-color="#f0f0f0"/><stop offset="1" stop-color="#4e4e4e"/></linearGradient>
    <radialGradient id="gPuff" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".65" stop-color="#ebebeb"/><stop offset="1" stop-color="#959595"/></radialGradient>
    <radialGradient id="gHi" cx=".42" cy=".22" r=".55"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <linearGradient id="gMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b7076"/><stop offset=".5" stop-color="#e1e5ea"/><stop offset="1" stop-color="#6b7076"/></linearGradient>
    <filter id="soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.4"/></filter>
    <filter id="blur18" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
  </defs>`;
}
// two parallel dashed lines = a double-stitched seam
function seam(x1, y1, x2, y2, o = 5.5) {
  const L = Math.hypot(x2 - x1, y2 - y1), nx = (-(y2 - y1) / L) * o, ny = ((x2 - x1) / L) * o;
  return `<path class="st" d="M${x1 + nx},${y1 + ny}L${x2 + nx},${y2 + ny}M${x1 - nx},${y1 - ny}L${x2 - nx},${y2 - ny}"/>`;
}

/* sport seat, front view: one-piece backrest with integrated headrest + slot, wide shoulders,
   raised side bolsters, curved centre insert; cushion with thigh bolsters */
const SEAT = {
  back: "M300,38 C360,38 398,48 400,92 L402,150 C402,170 412,182 440,190 C478,200 492,222 490,262 L478,430 C476,470 500,520 505,560 C510,600 480,612 450,612 L150,612 C120,612 90,600 95,560 C100,520 124,470 122,430 L110,262 C108,222 122,200 160,190 C188,182 198,170 198,150 L200,92 C202,48 240,38 300,38 Z",
  cush: "M120,624 L480,624 C510,626 528,642 532,672 L538,744 C540,772 520,784 492,784 L108,784 C80,784 60,772 62,744 L68,672 C72,642 90,626 120,624 Z",
  // inserts with their bounding box (for the ±6 px topstitch copies)
  inserts: [
    { d: "M248,58 Q300,50 352,58 Q372,64 372,92 L372,134 Q300,142 228,134 L228,92 Q228,64 248,58 Z", box: [228, 50, 372, 142], flutes: [] },
    { d: "M226,214 Q300,202 374,214 Q394,420 386,598 L214,598 Q206,420 226,214 Z", box: [206, 202, 394, 598], flutes: [296, 372, 448, 524] },
    { d: "M204,632 L396,632 Q404,700 410,776 L190,776 Q196,700 204,632 Z", box: [190, 632, 410, 776], flutes: [680, 728] },
  ],
  slot: "M262,154 Q300,150 338,154 Q346,156 346,164 L346,170 Q300,176 254,170 L254,164 Q254,156 262,154 Z",
};

// a copy of path d, scaled about its box centre so that its outline moves by `off` px (≈ parallel seam)
function offsetCopy(d, box, off) {
  const [x0, y0, x1, y1] = box, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const sx = 1 + (2 * off) / (x1 - x0), sy = 1 + (2 * off) / (y1 - y0);
  return `<path class="st" d="${d}" vector-effect="non-scaling-stroke" transform="translate(${cx} ${cy}) scale(${sx} ${sy}) translate(${-cx} ${-cy})"/>`;
}

function seatSvg(id, look) {
  const { back, cush, inserts, slot } = SEAT;
  let s = svgDefs(look);
  s += `<ellipse cx="300" cy="790" rx="255" ry="20" fill="#000" opacity=".65" filter="url(#blur18)"/>`;
  s += `<clipPath id="cSeat"><path d="${back}"/><path d="${cush}"/></clipPath>`;
  s += `<g clip-path="url(#cSeat)"><rect class="up" width="600" height="800"/><rect class="mul" width="600" height="800" fill="url(#tex)"/></g>`;
  // volume: rounded side bolsters + light from above
  s += `<path d="${back}" fill="url(#gH)" class="mul"/><path d="${back}" fill="url(#gV)" class="mul" opacity=".7"/>`;
  s += `<path d="${cush}" fill="url(#gH)" class="mul"/><path d="${cush}" fill="url(#gV)" class="mul" opacity=".55"/>`;
  let stitches = "";
  inserts.forEach((ins, i) => {
    const cid = "cIns" + i;
    s += `<clipPath id="${cid}"><path d="${ins.d}"/></clipPath>`;
    s += `<path d="${ins.d}" fill="url(#gPuff)" class="mul"/>`;
    if (id === "quilted") { s += `<path d="${ins.d}" fill="url(#qShade)" class="mul"/>`; stitches += `<path d="${ins.d}" fill="url(#qStitch)"/>`; }
    if (id === "perforated") s += `<path d="${ins.d}" fill="url(#perf)"/>`;
    if (id !== "quilted" && ins.flutes.length) {
      let g = "", st = "";
      ins.flutes.forEach((y) => {
        g += `<line x1="150" y1="${y}" x2="450" y2="${y}" stroke="#000" stroke-opacity=".42" stroke-width="5" filter="url(#soft)"/>`;
        g += `<line x1="150" y1="${y + 4}" x2="450" y2="${y + 4}" stroke="#fff" stroke-opacity=".07" stroke-width="2"/>`;
        st += seam(150, y, 450, y, 5);
      });
      s += `<g clip-path="url(#${cid})">${g}</g>`;
      stitches += `<g clip-path="url(#${cid})">${st}</g>`;
    }
    // sunken seam around the insert, topstitched on both sides
    s += `<path d="${ins.d}" fill="none" stroke="#000" stroke-opacity=".55" stroke-width="6" filter="url(#soft)"/>`;
    stitches += offsetCopy(ins.d, ins.box, -6) + offsetCopy(ins.d, ins.box, 6);
  });
  s += `<path d="${slot}" fill="#07080a" stroke="#000" stroke-width="2"/><path d="${slot}" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="1" transform="translate(0 2)"/>`;
  s += [back, cush].map((d) => `<path d="${d}" fill="url(#gHi)" class="sheen"/>`).join("");
  s += [back, cush].map((d) => `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".65" stroke-width="2.5"/>`).join("");
  return s + stitches;
}


function finishText(s = matState) {
  const m = MATS.find((x) => x.id === s.mat);
  return `${OBJECTS[s.view][lang]} · ${m[lang].name} · ${COLORS[s.color][lang]} · ${lang === "de" ? "Naht" : "fil"} ${THREADS[s.thread][lang]}`;
}

/* the configurator choice travels with the lead (hidden "finish" field in step 2) */
let chosenFinish = null;
let chosenWheel = null; // snapshot from the steering wheel configurator (wins over the materials one)
function refreshFinish() {
  const text = chosenWheel ? wcFinishText(chosenWheel) : chosenFinish ? finishText(chosenFinish) : "";
  $('#lead-form input[name="finish"]').value = text;
  $("#finish-text").textContent = "✓ " + text;
  $("#finish-line").hidden = !chosenFinish;
}
$("#mat-cta").addEventListener("click", () => {
  chosenFinish = { ...matState };
  const m = MATS.find((x) => x.id === matState.mat);
  const radio = $(`#lead-form input[name="material"][value="${m.form}"]`);
  if (radio) radio.checked = true;
  const svc = $(`#lead-form input[name="services"][value="${OBJECTS[matState.view].service}"]`);
  if (svc) svc.checked = true;
  refreshFinish();
  updateCombo();
  sendEvent("form_start");
});
$("#finish-clear").addEventListener("click", () => { chosenFinish = null; chosenWheel = null; refreshFinish(); updateSummary(); });

function renderMaterials() {
  if (matState.view === "wheel" && !MAT_LOOK[matState.mat].wheel) matState.mat = "nappa";
  const m = MATS.find((x) => x.id === matState.mat);
  const look = MAT_LOOK[m.id];
  if (!m.colors.includes(matState.color)) matState.color = m.colors[0];
  const col = COLORS[matState.color].hex;
  const thr = THREADS[matState.thread].hex || (luminance(col) > 0.5 ? mixHex(col, "#000000", 0.25) : mixHex(col, "#ffffff", 0.22));

  $("#mat-tabs").innerHTML = MATS.map((x) =>
    `<button type="button" role="radio" aria-checked="${x.id === m.id}" data-mat="${x.id}" ${matState.view === "wheel" && !MAT_LOOK[x.id].wheel ? "disabled" : ""}>${x[lang].name}</button>`).join("");
  $$("#mat-views button").forEach((b) => b.setAttribute("aria-checked", b.dataset.view === matState.view));
  $("#mat-name").textContent = m[lang].name;
  $("#mat-desc").textContent = m[lang].desc;
  $("#mat-tags").innerHTML = m[lang].tags.map((tg) => `<li>${tg}</li>`).join("");
  $("#mat-color-name").textContent = COLORS[matState.color][lang];
  $("#mat-thread-name").textContent = THREADS[matState.thread][lang];
  $("#mat-colors").innerHTML = m.colors.map((c) =>
    `<button type="button" role="radio" aria-checked="${c === matState.color}" aria-label="${COLORS[c][lang]}" title="${COLORS[c][lang]}" data-color="${c}" style="--c:${COLORS[c].hex}"></button>`).join("");
  $("#mat-threads").innerHTML = Object.entries(THREADS).map(([k, v]) =>
    `<button type="button" role="radio" aria-checked="${k === matState.thread}" aria-label="${v[lang]}" title="${v[lang]}" data-thread="${k}" class="${v.hex ? "" : "match"}" style="--c:${v.hex || col}"></button>`).join("");

  // seat = SVG rebuilt when the material changes; wheel = pre-rendered 3D passes swapped per material.
  // colours are only CSS variables, so colour/thread changes are instant
  const svg = $("#mat-svg"), wheel = $("#wheel3d");
  const isSeat = matState.view === "seat";
  svg.style.display = isSeat ? "" : "none";
  wheel.hidden = isSeat;
  if (isSeat && matNear && svg.dataset.sig !== m.id) {
    svg.innerHTML = seatSvg(m.id, look);
    svg.dataset.sig = m.id;
  }
  if (!isSeat && matNear) {
    if (!$("#wl-base").src) $("#wl-base").src = "images/wheel-base.png";
    $("#wl-shade").src = `images/wheel-shade-${m.id}.jpg`;
    $("#wl-spec").src = `images/wheel-spec-${m.id}.jpg`;
  }
  matStage.style.setProperty("--mat", col);
  matStage.style.setProperty("--stitch", thr);
  matStage.style.setProperty("--sheen", look.sheen);
  $("#mat-chip").textContent = finishText();
  (isSeat ? svg : wheel).setAttribute("aria-label", finishText());
}
$("#mat-views").addEventListener("click", (e) => { const b = e.target.closest("[data-view]"); if (b) { matState.view = b.dataset.view; renderMaterials(); } });

$("#mat-tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-mat]"); if (b) { matState.mat = b.dataset.mat; renderMaterials(); } });
$("#mat-colors").addEventListener("click", (e) => { const b = e.target.closest("[data-color]"); if (b) { matState.color = b.dataset.color; renderMaterials(); } });
$("#mat-threads").addEventListener("click", (e) => { const b = e.target.closest("[data-thread]"); if (b) { matState.thread = b.dataset.thread; renderMaterials(); } });

// build the scene + preload all textures once the section is near, so switching is instant
new IntersectionObserver(([e], obs) => {
  if (!e.isIntersecting) return;
  obs.disconnect();
  matNear = true;
  renderMaterials();
  ["alcantara", "leather", "faux"].forEach((tx) => { new Image().src = `images/tex-${tx}.jpg`; });
  ["alcantara", "nappa", "perforated", "faux"].forEach((m) => {
    new Image().src = `images/wheel-shade-${m}.jpg`;
    new Image().src = `images/wheel-spec-${m}.jpg`;
  });
}, { rootMargin: "400px" }).observe(matStage);

/* =========================================================
   Steering wheel configurator — real photos only, no recolouring.
   Every wheel photo is cut out and normalised to the same geometry, so the side grips of one photo
   can be laid exactly over another one (mask = that photo's rim ∩ the 3 & 9 o'clock sectors).
   ========================================================= */
const WHEELS = [
  { id: "audi-1", brand: "audi", tb: ["alc", "noir"], sides: ["alc", "noir"] },
  { id: "audi-2", brand: "audi", tb: ["alc", "anthracite"], sides: ["alc", "anthracite"] },
  { id: "audi-3", brand: "audi", tb: ["alc", "rouge"], sides: ["alc", "rouge"] },
  { id: "audi-4", brand: "audi", tb: ["nappa", "noir"], sides: ["perf", "noir"] },
  { id: "audi-5", brand: "audi", tb: ["nappa", "rouge"], sides: ["perf", "rouge"] },
  { id: "audi-6", brand: "audi", tb: ["nappa", "blanc"], sides: ["perf", "blanc"] },
  { id: "audi-7", brand: "audi", tb: ["carb", "noir"], sides: ["perf", "noir"] },
  { id: "audi-8", brand: "audi", tb: ["carbg", "noir"], sides: ["perf", "noir"] },
  { id: "audi-9", brand: "audi", tb: ["carbg", "rouge"], sides: ["perf", "noir"] },
  { id: "amg-1", brand: "amg", tb: ["nappa", "noir"], sides: ["alc", "noir"] },
  { id: "amg-2", brand: "amg", tb: ["alc", "rouge"], sides: ["alc", "rouge"] },
  { id: "amg-3", brand: "amg", tb: ["alc", "gris"], sides: ["alc", "gris"] },
  { id: "bmw-1", brand: "bmw", tb: ["alc", "noir"], sides: ["alc", "noir"] },
  { id: "bmw-2", brand: "bmw", tb: ["nappa", "noir"], sides: ["perf", "noir"] },
  { id: "bmw-3", brand: "bmw", tb: ["alc", "rouge"], sides: ["alc", "rouge"] },
  { id: "amg-4", brand: "amg", tb: ["nappa", "noir"], sides: ["alc", "noir"] },
  { id: "amg-5", brand: "amg", tb: ["alc", "rouge"], sides: ["alc", "rouge"] },
  { id: "amg-6", brand: "amg", tb: ["nappa", "noir"], sides: ["perf", "noir"] },
  { id: "bmw-4", brand: "bmw", tb: ["nappa", "noir"], sides: ["alc", "noir"] },
  { id: "bmw-5", brand: "bmw", tb: ["nappa", "noir"], sides: ["perf", "noir"] },
  { id: "bmw-6", brand: "bmw", tb: ["nappa", "noir"], sides: ["alc", "rouge"] },
  { id: "bmw-7", brand: "bmw", tb: ["nappa", "noir"], sides: ["perf", "noir"] },
  { id: "bmw-8", brand: "bmw", tb: ["alc", "anthracite"], sides: ["alc", "anthracite"] },
  { id: "bmw-9", brand: "bmw", tb: ["nappa", "rouge"], sides: ["perf", "rouge"] },
  { id: "amg-7", brand: "amg", tb: ["nappa", "noir"], sides: ["alc", "noir"] },
  { id: "amg-8", brand: "amg", tb: ["alc", "rouge"], sides: ["alc", "rouge"] },
  { id: "amg-9", brand: "amg", tb: ["nappa", "noir"], sides: ["perf", "noir"] }
];
const WC_BRANDS = [{ id: "audi", label: "Audi" }, { id: "bmw", label: "BMW M" }, { id: "amg", label: "Mercedes-AMG" }];
const WC_MATS = {
  alc: { fr: "Alcantara", de: "Alcantara",
    dfr: "<b>Alcantara</b> — toucher suédé et grip maximal, le look des volants de course.",
    dde: "<b>Alcantara</b> — Wildleder-Haptik und maximaler Grip, der Look von Rennlenkrädern." },
  nappa: { fr: "Cuir lisse", de: "Glattleder",
    dfr: "<b>Cuir lisse (nappa)</b> — toucher doux, finition premium comme d'origine, facile à entretenir.",
    dde: "<b>Glattleder (Nappa)</b> — weiche Haptik, Premium-Finish wie ab Werk, pflegeleicht." },
  perf: { fr: "Cuir perforé", de: "Lochleder",
    dfr: "<b>Cuir perforé</b> — micro-perforations sur les zones de prise : meilleure accroche, mains au sec.",
    dde: "<b>Lochleder</b> — Mikroperforation in den Griffzonen: mehr Grip, trockene Hände." },
  carb: { fr: "Carbone mat", de: "Carbon matt",
    dfr: "<b>Carbone mat</b> — inserts en fibre de carbone au fini satiné, look course discret.",
    dde: "<b>Carbon matt</b> — Carbon-Einsätze mit seidenmattem Finish, dezenter Rennsport-Look." },
  carbg: { fr: "Carbone brillant", de: "Carbon glänzend",
    dfr: "<b>Carbone brillant</b> — inserts en fibre de carbone vernie, effet miroir.",
    dde: "<b>Carbon glänzend</b> — lackierte Carbon-Einsätze mit Spiegeleffekt." },
};
const WC_COLOR_NAMES = {
  noir: { fr: "noir", de: "schwarz" }, anthracite: { fr: "anthracite", de: "anthrazit" }, gris: { fr: "gris", de: "grau" },
  rouge: { fr: "rouge", de: "rot" }, blanc: { fr: "blanc", de: "weiss" },
};
const WC_TXT = {
  fr: { wheel: "Volant", tb: "Haut & bas", sides: "Côtés" },
  de: { wheel: "Lenkrad", tb: "Oben & unten", sides: "Seiten" },
};
const WC = { brand: "bmw", tb: "bmw-6", sides: "bmw-6", zone: "sides" };
const wcStage = $("#wc-stage");
let wcReady = false;
const wct = (k) => WC_TXT[lang][k];
const wheelOf = (id) => WHEELS.find((x) => x.id === id);
const finishName = ([m, c]) => `${WC_MATS[m][lang]} ${WC_COLOR_NAMES[c][lang]}`;

function wcFinishText(s) {
  const b = WC_BRANDS.find((x) => x.brand === s.brand || x.id === s.brand).label;
  const tb = wheelOf(s.tb), sd = wheelOf(s.sides);
  return `${wct("wheel")} ${b} · ${wct("tb")}: ${finishName(tb.tb)} (${tb.id}) · ${wct("sides")}: ${finishName(sd.sides)} (${sd.id}) · ${CONFIG.wheelPrice} CHF`;
}

// swap an <img> with a short cross-fade
function swapImg(img, src) {
  if (img.getAttribute("src") === src) return;
  img.classList.add("fade");
  const pre = new Image();
  pre.onload = () => { img.src = src; requestAnimationFrame(() => img.classList.remove("fade")); };
  pre.src = src;
}

function wcRender() {
  const L = lang, list = WHEELS.filter((x) => x.brand === WC.brand);
  const tb = wheelOf(WC.tb), sd = wheelOf(WC.sides);
  $("#wc-brands").innerHTML = WC_BRANDS.map((b) => `<button type="button" role="radio" aria-checked="${b.id === WC.brand}" data-brand="${b.id}">${b.label}</button>`).join("");
  $("#wc-thumbs").innerHTML = list.map((x) =>
    `<button type="button" role="radio" aria-checked="${x.id === WC.tb && x.id === WC.sides}" data-wheel="${x.id}" aria-label="${finishName(x.tb)} / ${finishName(x.sides)}"><img src="images/wheels/${x.id}-thumb.webp" alt="" loading="lazy" decoding="async"></button>`).join("");
  ["tb", "sides"].forEach((z) => {
    $(z === "tb" ? "#wc-tb" : "#wc-sides-list").innerHTML = list.map((x) =>
      `<button type="button" role="radio" aria-checked="${WC[z] === x.id}" data-piece="${x.id}" title="${finishName(x[z])}" aria-label="${finishName(x[z])}" style="background-image:url(images/wheels/${x.id}-thumb.webp)"></button>`).join("");
  });
  $("#wc-tb-name").textContent = finishName(tb.tb);
  $("#wc-sides-name").textContent = finishName(sd.sides);
  $("#wc-matdesc").innerHTML = WC_MATS[(WC.zone === "tb" ? tb.tb : sd.sides)[0]]["d" + L];
  $("#wc-price").textContent = `${CONFIG.wheelPrice} CHF`;
  $("#wc-tag").textContent = `${finishName(tb.tb)} · ${finishName(sd.sides)}`;

  // body + top/bottom = photo A; side grips = photo B cut along its own rim (only when B differs from A)
  swapImg($("#wc-body"), `images/wheels/${tb.id}.webp`);
  const sides = $("#wc-sides");
  sides.hidden = sd.id === tb.id;
  if (!sides.hidden) {
    sides.style.setProperty("--rim", `url(images/wheels/${sd.id}-rim.webp)`);
    swapImg(sides, `images/wheels/${sd.id}.webp`);
  }
  wcStage.setAttribute("aria-label", wcFinishText(WC));
}

function wcPick(id) { // a full wheel = same photo for both zones
  const w = wheelOf(id);
  Object.assign(WC, { brand: w.brand, tb: id, sides: id });
  wcRender();
}
$("#wc-brands").addEventListener("click", (e) => {
  const b = e.target.closest("[data-brand]");
  if (b) wcPick(WHEELS.find((x) => x.brand === b.dataset.brand).id);
});
$("#wc-thumbs").addEventListener("click", (e) => { const b = e.target.closest("[data-wheel]"); if (b) wcPick(b.dataset.wheel); });
$$(".wc-pieces").forEach((box) => box.addEventListener("click", (e) => {
  const b = e.target.closest("[data-piece]");
  if (!b) return;
  WC.zone = box.dataset.zone;
  WC[box.dataset.zone] = b.dataset.piece;
  wcRender();
}));

$("#wc-cta").addEventListener("click", () => {
  chosenWheel = { ...WC };
  const sideMat = wheelOf(WC.sides).sides[0];
  const radio = $(`#lead-form input[name="material"][value="${sideMat === "alc" ? "alcantara" : "leather"}"]`);
  if (radio) radio.checked = true;
  const svc = $('#lead-form input[name="services"][value="wheel"]');
  if (svc) svc.checked = true;
  refreshFinish();
  updateCombo();
  sendEvent("form_start");
});

// built (and its photos requested) only when the visitor gets close to the section
new IntersectionObserver(([e], obs) => {
  if (!e.isIntersecting) return;
  obs.disconnect();
  wcReady = true;
  wcRender();
}, { rootMargin: "500px" }).observe(wcStage);

/* =========================================================
   Scroll story (the "scroll to wash it" effect)
   ========================================================= */
const story = $("#story");
const stage = $(".stage", story);
const L = Object.fromEntries($$(".layer", stage).map((el) => [el.dataset.layer, el]));
const beam = $(".beam", stage);
const scenes = $$(".scene", stage);
const dots = $$(".dots i", stage);
const hint = $(".scroll-hint", stage);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

let target = 0, current = 0, ticking = false;
const topbar = $(".topbar");

let storyImagesLoaded = false;
function loadStoryImages() {
  if (storyImagesLoaded) return;
  storyImagesLoaded = true;
  $$("source[data-srcset]", stage).forEach((s) => { s.srcset = s.dataset.srcset; s.removeAttribute("data-srcset"); });
  $$("img[data-src]", stage).forEach((i) => { i.src = i.dataset.src; i.removeAttribute("data-src"); });
}
addEventListener("load", () => setTimeout(loadStoryImages, 2500));

function storyProgress() {
  const r = story.getBoundingClientRect();
  return clamp(-r.top / (r.height - innerHeight));
}

function render(p) {
  // 1) before -> after wipe with a light beam
  const wipe = ease(range(p, 0.12, 0.42)) * 100;
  const push = 1.02 + 0.08 * range(p, 0, 0.45);
  stage.style.setProperty("--wipe", wipe + "%");
  L.before.style.setProperty("--s", push);
  L.after.style.setProperty("--s", push);
  beam.style.opacity = range(p, 0.1, 0.14) * (1 - range(p, 0.4, 0.44));

  // 2) "look closer" — macro shot zooms in
  const close = range(p, 0.43, 0.49) * (1 - range(p, 0.6, 0.66));
  L.close.style.opacity = close;
  L.close.style.transform = `scale(${1 + 0.35 * range(p, 0.43, 0.66)})`;

  // 3) detail shot
  L.pillar.style.opacity = range(p, 0.6, 0.66) * (1 - range(p, 0.77, 0.83));
  L.pillar.style.transform = `scale(${1.18 - 0.18 * range(p, 0.6, 0.83)})`;

  // 4) hero car
  L.car.style.opacity = range(p, 0.77, 0.83);
  L.car.style.transform = `scale(${1.12 - 0.12 * range(p, 0.77, 1)})`;

  // texts
  let active = 0;
  scenes.forEach((el, i) => {
    const from = +el.dataset.from, to = +el.dataset.to;
    const local = (p - from) / (to - from);
    const inn = from === 0 ? 1 : ease(range(local, 0, 0.18));
    const out = to > 1 ? 0 : ease(range(local, 0.82, 1));
    const o = inn * (1 - out);
    const dir = el.classList.contains("scene-right") ? 1 : -1;
    el.style.opacity = o;
    el.style.transform = `translateX(${dir * 60 * (1 - inn) - dir * 60 * out}px)`;
    el.style.pointerEvents = o > 0.5 ? "auto" : "none";
    if (p >= from) active = i;
  });
  dots.forEach((d, i) => d.classList.toggle("on", i === active));
  hint.style.opacity = 1 - range(p, 0.01, 0.06);
}

function loop() {
  current += (target - current) * (reduceMotion ? 1 : 0.14);
  if (Math.abs(target - current) < 0.0005) current = target;
  render(current);
  if (current !== target) requestAnimationFrame(loop);
  else ticking = false;
}

function onScroll() {
  target = storyProgress();
  if (target > 0.02) loadStoryImages();
  if (!ticking && target !== current) { ticking = true; requestAnimationFrame(loop); }
  topbar.classList.toggle("scrolled", scrollY > 40);
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);

/* =========================================================
   Reveal on scroll, video autoplay, mobile bar
   ========================================================= */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.15 });
$$(".reveal").forEach((el) => io.observe(el));

// workshop clip: the 640 px version on phones (≈450 KB instead of 1.1 MB), loaded only when visible
const video = $("#atelier video");
new IntersectionObserver(([e], obs) => {
  if (e.isIntersecting) { video.poster = video.dataset.poster; obs.disconnect(); }
}, { rootMargin: "800px" }).observe(video);
new IntersectionObserver(([e]) => {
  if (!e.isIntersecting) return video.pause();
  if (!video.src) video.src = innerWidth <= 760 ? video.dataset.srcSm : video.dataset.src;
  video.play().catch(() => {});
}, { threshold: 0.3 }).observe(video);

const bar = $(".mobile-bar");
new IntersectionObserver(([e]) => bar.classList.toggle("hidden", e.isIntersecting), { threshold: 0.2 })
  .observe($("#devis"));

/* =========================================================
   Booking form (3 steps)
   ========================================================= */
const form = $("#lead-form");
const steps = $$(".step", form);
const btnNext = $("#btn-next"), btnBack = $("#btn-back"), btnSubmit = $("#btn-submit");
let step = 1;

const val = (name) => form.elements[name]?.value?.trim() ?? "";
const services = () => $$('input[name="services"]:checked', form).map((i) => i.value);

/* ---- combo discount: 1st element full price, every further element -15 % ---- */
let pickOrder = []; // services in the order the client picked them (the first one is full price)
const comboExtra = () => Math.max(0, services().length - 1);
const comboText = (key, n) => tj(key).replace("{p}", CONFIG.comboDiscount).replace("{n}", n);
function updateCombo() {
  const sel = services();
  pickOrder = pickOrder.filter((v) => sel.includes(v));
  sel.forEach((v) => { if (!pickOrder.includes(v)) pickOrder.push(v); });
  $$('input[name="services"]', form).forEach((i) => i.closest(".tile").classList.toggle("is-extra", pickOrder.indexOf(i.value) > 0));
  const n = comboExtra();
  const key = sel.length === 0 ? "comboNone" : n === 0 ? "comboOne" : n === 1 ? "comboMany1" : "comboMany";
  const box = $("#combo");
  box.classList.toggle("on", n > 0);
  box.innerHTML = `<span class="combo-ico">%</span><span>${comboText(key, n)}</span>`;
}

function leadMessage() {
  const lines = [
    tj("waLead"),
    `• ${tj("services")}: ${services().map((s) => stripTags(t("sv." + s))).join(", ") || "—"}`,
    ...(comboExtra() ? [`• ${tj("waCombo")}: −${CONFIG.comboDiscount} % × ${comboExtra()}`] : []),
    `• ${tj("car")}: ${val("car") || "—"}`,
    `• ${tj("material")}: ${tj(form.elements.material.value)}`,
    ...(val("finish") ? [`• ${tj("finish")}: ${val("finish")}`] : []),
    `• ${tj("name")}: ${val("name") || "—"}`,
    `• ${tj("phone")}: ${val("phone") || "—"}`,
    `• ${tj("contact")}: ${tj(form.elements.contact.value)}`,
  ];
  return lines.join("\n");
}
const stripTags = (s) => s.replace(/<[^>]*>/g, "");

function updateSummary() {
  const box = $("#summary");
  if (!box) return;
  const chips = step > 1 ? services().map((s) => stripTags(t("sv." + s))) : [];
  if (step > 1 && comboExtra()) chips.push(`−${CONFIG.comboDiscount} % × ${comboExtra()}`);
  if (step > 2 && val("car")) chips.push(val("car"), val("finish") || tj(form.elements.material.value));
  box.innerHTML = "";
  chips.forEach((c) => { const s = document.createElement("span"); s.textContent = c; box.appendChild(s); });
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
  if (n === 2 || n === 3) sendEvent("step" + n);
  $$(".err", form).forEach((e) => e.classList.remove("show"));
  updateSummary();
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
form.addEventListener("change", () => {
  $$(".err", form).forEach((e) => e.classList.remove("show"));
  updateCombo();
  updateSummary();
});

// "Demander un prix" on a service card preselects it in the form
$$(".js-pick").forEach((a) => a.addEventListener("click", () => {
  if (step === 4) { form.reset(); $("#done-combo").hidden = true; }
  const box = $(`input[name="services"][value="${a.dataset.service}"]`, form);
  if (box) box.checked = true;
  updateCombo();
  showStep(1);
}));

/* ---- attribution: where did this visitor come from (kept for the whole session) ---- */
function store(key, fallback) {
  try { return JSON.parse(sessionStorage.getItem(key)) ?? fallback; } catch (e) { return fallback; }
}
function keep(key, value) {
  try { sessionStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

const ATTR = (() => {
  const q = new URLSearchParams(location.search);
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "fbclid", "ttclid", "gclid"];
  const fresh = {};
  keys.forEach((k) => { if (q.get(k)) fresh[k] = q.get(k).slice(0, 200); });
  const ref = document.referrer && !document.referrer.startsWith(location.origin) ? document.referrer : "";
  // a new ad click replaces the old attribution; otherwise keep the session's first one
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
  // text/plain keeps the beacon a "simple" request (no CORS preflight)
  const blob = new Blob([body], { type: "text/plain" });
  if (!(navigator.sendBeacon && navigator.sendBeacon(CONFIG.api + "/event", blob))) {
    fetch(CONFIG.api + "/event", { method: "POST", body, keepalive: true }).catch(() => {});
  }
}

let formStarted = false;
form.addEventListener("change", () => {
  if (!formStarted) { formStarted = true; sendEvent("form_start"); }
});
$$(".js-wa").forEach((a) => a.addEventListener("click", () => sendEvent("wa_click")));

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!validate(3)) return;

  const lead = {
    services: services(), car: val("car"), material: form.elements.material.value,
    name: val("name"), phone: val("phone"), contact: form.elements.contact.value,
    finish: val("finish"), website: val("website"), lang, sid: SID, attr: ATTR,
    discount: comboExtra() ? `-${CONFIG.comboDiscount}% x ${comboExtra()}` : "",
  };
  $("#done-name").textContent = lead.name;
  $("#done-combo").hidden = !comboExtra();
  $("#done-combo").textContent = comboText("doneCombo", comboExtra());
  updateWaLinks();

  if (!CONFIG.api) {
    // No CRM: the lead goes straight to the atelier's WhatsApp
    window.open(waUrl(leadMessage()), "_blank", "noopener");
  } else {
    form.classList.add("is-sending");
    let saved = false;
    try {
      const res = await fetch(CONFIG.api + "/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      saved = res.ok;
    } catch (err) {}
    form.classList.remove("is-sending");
    // if the CRM is unreachable, the done screen asks to send the request via WhatsApp instead
    const swap = (el, key) => { el.dataset.i18n = key; el.innerHTML = t(key); };
    swap($(".done-text", form), saved ? "done.text" : "done.fail");
    swap($(".js-wa-lead", form), saved ? "done.wa" : "done.wa.fail");
  }

  track();
  showStep(4);
});

/* =========================================================
   Ads pixels (loaded only when IDs are set)
   ========================================================= */
function loadPixels() {
  if (CONFIG.metaPixelId) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq("init", CONFIG.metaPixelId);
    fbq("track", "PageView");
  }
  if (CONFIG.tiktokPixelId) {
    !function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.load=function(e){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=i;ttq._t=ttq._t||{};ttq._t[e]=+new Date;var o=d.createElement("script");o.type="text/javascript";o.async=!0;o.src=i+"?sdkid="+e+"&lib="+t;var a=d.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load(CONFIG.tiktokPixelId);ttq.page()}(window,document,"ttq");
  }
}
function track() {
  if (window.fbq) fbq("track", "Lead");
  if (window.ttq) ttq.track("SubmitForm");
}
$$(".js-wa").forEach((a) => a.addEventListener("click", () => {
  if (window.fbq) fbq("track", "Contact");
  if (window.ttq) ttq.track("Contact");
}));

/* ---- init ---- */
loadPixels();
setLang(detectLang());
showStep(1);
onScroll();
render(current); // first frame of the story, before any scroll
sendEvent("view");
