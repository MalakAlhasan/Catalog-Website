// Shared helpers used by every page: theme, language, icons, navigation, background (Member 1)
const $ = s => document.querySelector(s);
const store = {get: k => { try { return localStorage.getItem(k) } catch (e) { return null } },
               set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} }};
let lang = store.get("lang") || "en";
const theme = store.get("theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
document.documentElement.lang = lang;
document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
document.documentElement.dataset.theme = theme;

const tx = pair => pair[lang === "ar" ? 1 : 0];            // pick English or Arabic text
const norm = s => (s || "").toLowerCase().replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");

// Plain one-colour line icons (no emojis)
const ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/>', globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20"/>',
  volume: '<path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 010 7M19 5a10 10 0 010 14"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  video: '<rect x="2" y="5" width="14" height="14" rx="2"/><path d="M22 7l-6 5 6 5V7z"/>', image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>',
  chat: '<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>', send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
  back: '<path d="M19 12H5M12 19l-7-7 7-7"/>', next: '<path d="M5 12h14M12 5l7 7-7 7"/>', mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v4"/>',
  alert: '<path d="M12 3l10 18H2L12 3z"/><path d="M12 10v5M12 18h.01"/>', x: '<path d="M18 6L6 18M6 6l12 12"/>',
  pill: '<g transform="rotate(-40 12 12)"><rect x="2" y="7" width="20" height="10" rx="5"/><path d="M12 7v10"/></g>', tablet: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/>',
  bottle: '<rect x="6" y="8" width="12" height="14" rx="2"/><path d="M9 8V4h6v4M6 14h12"/>'};
const ic = (n, s = 20) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</svg>`;

// Medicine groups: [English, Arabic, icon]
const GROUPS = [["Pain relief", "مسكنات", "pill"], ["Antibiotics", "مضادات حيوية", "pill"], ["Digestive", "الجهاز الهضمي", "bottle"],
                ["Allergy", "الحساسية", "tablet"], ["Heart & pressure", "القلب والضغط", "tablet"], ["Chronic & other", "مزمنة وأخرى", "bottle"]];

const NAV = {en: {home: "Home", ins: "Insights", disc: "Educational information only. Always ask a doctor or pharmacist before taking any medicine."},
             ar: {home: "الرئيسية", ins: "التحليلات", disc: "معلومات تعليمية فقط. استشر الطبيب أو الصيدلي دائماً قبل تناول أي دواء."}}[lang];

// Builds navigation, background and footer. Call initPage("home" | "insights" | "") on each page.
function initPage(active) {
  document.body.insertAdjacentHTML("afterbegin", `<header class="nav">
    <a class="brand" href="index.html"><svg viewBox="0 0 100 100" width="38"><circle cx="50" cy="50" r="46" fill="none" stroke="var(--lg)" stroke-width="3"/><text x="50" y="69" text-anchor="middle" font-size="56" font-family="Pacifico,cursive" fill="var(--lg)">C</text></svg><span class="script">Catalog</span></a>
    <nav><a href="index.html" class="${active === "home" ? "on" : ""}">${NAV.home}</a><a href="insights.html" class="${active === "insights" ? "on" : ""}">${NAV.ins}</a></nav>
    <div class="tools"><button class="btn" id="bl" title="Language">${ic("globe")} ${lang === "ar" ? "English" : "عربي"}</button><button class="btn" id="bt" title="Theme">${ic(theme === "dark" ? "sun" : "moon")}</button></div></header>`);
  document.body.insertAdjacentHTML("beforeend", `<p class="foot">${ic("alert", 16)} ${NAV.disc}</p>`);
  $("#bl").onclick = () => { store.set("lang", lang === "ar" ? "en" : "ar"); location.reload() };
  $("#bt").onclick = () => { store.set("theme", theme === "dark" ? "light" : "dark"); location.reload() };
  ["#14b8a6:-5%:-5%", "#3b82f6:70%:10%", "#6366f1:30%:75%"].forEach(x => { const [c, l, t] = x.split(":"), b = document.createElement("div");
    b.className = "blob"; b.style.cssText = `background:${c};width:340px;height:340px;left:${l};top:${t}`; document.body.append(b) });
  for (let i = 0; i < 8; i++) { const p = document.createElement("div"); p.className = "pill";
    p.style.cssText = `top:${(i * 37) % 90}%;left:${(i * 53) % 95}%;animation-delay:-${i * 2}s`; p.innerHTML = ic(["pill", "tablet", "bottle"][i % 3], 34 + i * 5); document.body.append(p) }
}
