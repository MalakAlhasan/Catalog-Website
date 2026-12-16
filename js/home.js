// Home page: search + category filters + medicine cards (Member 1)
const L = {en: {tg: "Every medicine, just a <span class='red'>‘tap’</span> away", ph: "Search a medicine, e.g. Panadol or بانادول", all: "All", res: " medicines", none: "No medicine found. Try another spelling.", nov: "Voice search is not supported in this browser. Please use Chrome or Edge.", perm: "The microphone is blocked. Allow the microphone, and open the site from http://localhost (Live Server or start-server) instead of double-clicking the file.", quiet: "I did not hear anything. Please try again.", err: "Voice search needs an internet connection and a microphone.", listen: "Listening..."},
           ar: {tg: "كل دوا على بُعد <span class='red'>‘لمسة’</span>", ph: "ابحث عن دوا، مثلاً بانادول أو Panadol", all: "الكل", res: " دوا", none: "مفيش دوا بالاسم ده. جرب كتابة تانية.", nov: "البحث الصوتي غير مدعوم في هذا المتصفح. استخدم Chrome أو Edge.", perm: "الميكروفون محظور. اسمح بالميكروفون، وافتح الموقع من http://localhost (Live Server أو start-server) بدل الضغط المزدوج على الملف.", quiet: "لم أسمع شيئاً. حاول مرة أخرى.", err: "البحث الصوتي يحتاج إنترنت وميكروفون.", listen: "أسمعك..."}}[lang];
let cat = -1;
initPage("home");
$("#tg").innerHTML = L.tg; $("#q").placeholder = L.ph; $("#si").innerHTML = ic("search"); $("#mic").innerHTML = ic("mic", 18);

function drawChips() {
  $("#chips").innerHTML = [`<button class="btn ${cat < 0 ? "on" : ""}" data-c="-1">${L.all}</button>`,
    ...GROUPS.map((g, i) => `<button class="btn ${cat === i ? "on" : ""}" data-c="${i}">${tx(g)}</button>`)].join("");
  document.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { cat = +b.dataset.c; drawChips(); drawCards() });
}
function drawCards() {
  const q = norm($("#q").value.trim());
  const list = MEDS.filter(m => (cat < 0 || m.g === cat) && (!q || norm([m.ar, m.en, m.ing.join(" "), m.uses.join(" "), m.alt].join(" ")).includes(q)));
  $("#rc").textContent = list.length + L.res;
  $("#grid").innerHTML = list.length ? list.map((m, k) => `<a class="card mc" href="medicine.html?id=${m.id}" style="animation-delay:${k * 40}ms">
      ${art(m)}<h3>${m.en}</h3><div class="ar" dir="rtl">${m.ar}</div>
      <small>${tx(m.ing)}</small><span class="tag">${tx(GROUPS[m.g])}</span></a>`).join("") : `<p>${L.none}</p>`;
}
$("#q").oninput = drawCards;
$("#mic").onclick = () => {  // voice search (Web Speech API, Chrome/Edge, needs internet + microphone permission)
  const R = window.SpeechRecognition || window.webkitSpeechRecognition, msg = t => $("#vm").textContent = t;
  if (!R) return msg(L.nov);
  const r = new R(); r.lang = lang === "ar" ? "ar-EG" : "en-US"; r.interimResults = false; r.maxAlternatives = 1;
  r.onstart = () => { $("#mic").classList.add("on"); msg(L.listen) };
  r.onend = () => $("#mic").classList.remove("on");
  r.onresult = e => { $("#q").value = e.results[0][0].transcript; msg(""); drawCards() };
  r.onerror = e => msg(["not-allowed", "service-not-allowed"].includes(e.error) ? L.perm : e.error === "no-speech" ? L.quiet : L.err);
  try { r.start() } catch (e) { msg(L.err) }
};
drawChips(); drawCards();
