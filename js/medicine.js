// Medicine details page + multimedia: audio (text-to-speech), video and image links (Member 2)
const L = {en: {back: "All medicines", il: "Illustration of the dosage form, not the actual packaging.", uses: "Uses", dose: "Adult dose", side: "Side effects", warn: "Warnings and interactions", alt: "Alternatives", ing: "Active ingredient",
                listen: "Listen", stop: "Stop", video: "Watch video", img: "See images", prev: "Previous", next: "Next", none: "None listed", nf: "Medicine not found.", other: "other brands"},
           ar: {back: "كل الأدوية", il: "رسم توضيحي لشكل الدواء وليس العبوة الأصلية.", uses: "الاستخدامات", dose: "الجرعة للكبار", side: "الأعراض الجانبية", warn: "التحذيرات والتداخلات", alt: "البدائل", ing: "المادة الفعالة",
                listen: "استمع", stop: "إيقاف", video: "شاهد فيديو", img: "شاهد صور", prev: "السابق", next: "التالي", none: "لا يوجد", nf: "الدواء غير موجود.", other: "أسماء تجارية أخرى"}}[lang];
initPage("");
const id = +new URLSearchParams(location.search).get("id");
const m = MEDS[id];

if (!m) { $("#page").innerHTML = `<a class="back" href="index.html">${ic("back")} ${L.back}</a><p>${L.nf}</p>` }
else {
  document.title = m.en + " - Catalog";
  const alts = m.alt ? m.alt.split(/,\s*/).map(a => {  // alternatives that exist in our data become links
      const j = MEDS.find(d => d.en.toLowerCase().startsWith(a.toLowerCase().split(" ")[0]));
      return j && j.id !== m.id ? `<a class="cl" href="medicine.html?id=${j.id}">${a}</a>` : `<span class="cl">${a.replace("other brands", L.other)}</span>` }).join("") : L.none;
  const sec = (title, body, k) => `<section class="card sec" style="animation-delay:${k * 80}ms"><h2>${title}</h2><p>${body}</p></section>`;
  const prev = MEDS[id - 1], next = MEDS[id + 1];
  $("#page").innerHTML = `<a class="back" href="index.html">${ic("back")} ${L.back}</a>
    <section class="card top">${art(m, "big")}<div>
      <h1>${m.en}</h1><div class="ar" dir="rtl">${m.ar}</div><p style="margin:.3rem 0;color:var(--mu)">${L.ing}: ${tx(m.ing)}</p><span class="tag">${tx(GROUPS[m.g])}</span>
      <div class="acts"><button class="btn" id="ls">${ic("volume")} ${L.listen}</button>
        <a class="btn" href="${m.yt}" target="_blank" rel="noopener">${ic("video")} ${L.video}</a>
        <a class="btn" href="${m.img}" target="_blank" rel="noopener">${ic("image")} ${L.img}</a></div></div></section>
    <div class="note">${ic("alert")}<span>${NAV.disc} ${L.il}</span></div>
    ${sec(L.uses, tx(m.uses), 1)}${sec(L.dose, tx(m.dose), 2)}${sec(L.side, tx(m.side), 3)}${sec(L.warn, tx(m.warn), 4)}${sec(L.alt, alts, 5)}
    <div class="pn">${prev ? `<a class="btn" href="medicine.html?id=${id - 1}">${ic(lang === "ar" ? "next" : "back")} ${L.prev}</a>` : "<span></span>"}
      ${next ? `<a class="btn" href="medicine.html?id=${id + 1}">${L.next} ${ic(lang === "ar" ? "back" : "next")}</a>` : ""}</div>`;

  // Audio: the browser reads the text aloud (Web Speech API - free, no account)
  const synth = window.speechSynthesis, btn = $("#ls");
  const reset = () => btn.innerHTML = `${ic("volume")} ${L.listen}`;
  btn.onclick = () => {
    if (!synth) return;
    if (synth.speaking) { synth.cancel(); reset(); return }
    const text = lang === "ar"
      ? `${m.ar}. ${L.uses}: ${m.uses[1]}. ${L.dose}: ${m.dose[1]}. ${L.side}: ${m.side[1]}. ${L.warn}: ${m.warn[1]}. من فضلك استشر الطبيب أو الصيدلي.`
      : `${m.en}. ${L.uses}: ${m.uses[0]}. ${L.dose}: ${m.dose[0]}. ${L.side}: ${m.side[0]}. ${L.warn}: ${m.warn[0]}. Please consult a doctor or pharmacist.`;
    const u = new SpeechSynthesisUtterance(text); u.lang = lang === "ar" ? "ar-EG" : "en-US"; u.rate = .92; u.onend = reset;
    btn.innerHTML = `${ic("stop")} ${L.stop}`; synth.speak(u);
  };
  window.addEventListener("beforeunload", () => synth && synth.cancel());
}
