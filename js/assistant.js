// Simple rule-based AI assistant (Member 5). It answers from our own data and always reminds the user to ask a doctor.
(() => {
  const A = {en: {title: "Catalog Assistant", ph: "Ask about a medicine or symptom", hi: "Hi! Ask me about a medicine (dose, side effects, alternatives) or a symptom like headache.",
                  open: "Open page", sy: "Medicines used for that:", ng: "I could not find that. Try a medicine name, or a symptom like headache, fever, allergy or diarrhea.",
                  fl: "This needs a doctor or pharmacist directly. If it is urgent, call emergency services.", dose: "Adult dose", side: "Side effects", warn: "Warnings", alt: "Alternatives", uses: "Uses"},
             ar: {title: "مساعد كتالوج", ph: "اسأل عن دوا أو عرض", hi: "أهلاً! اسألني عن دوا (الجرعة، الأعراض، البدائل) أو عرض زي صداع.",
                  open: "افتح الصفحة", sy: "أدوية بتستخدم لده:", ng: "ملقتش إجابة. جرب اسم دوا أو عرض زي صداع، سخونية، حساسية أو إسهال.",
                  fl: "الحالة دي لازم تتعرض على الطبيب أو الصيدلي مباشرة. ولو طارئة اتصل بالإسعاف.", dose: "الجرعة للكبار", side: "الأعراض الجانبية", warn: "التحذيرات", alt: "البدائل", uses: "الاستخدامات"}}[lang];
  // symptom words (English + Arabic after normalising) -> words to look for in the "uses" text
  const SYMPTOMS = [[/headache|صداع/, "headache"], [/fever|سخونيه|حمي|حراره/, "fever"], [/pain|الم|وجع/, "pain"], [/diarr|اسهال/, "diarrh"], [/allerg|حساسيه/, "allerg"],
    [/pressure|ضغط/, "blood pressure"], [/diabet|sugar|سكر/, "diabet"], [/cholesterol|كوليسترول/, "cholesterol"], [/heartburn|acid|reflux|حموضه|حرقان/, "reflux|heartburn|acid|ulcer"],
    [/cramp|colic|spasm|مغص/, "spasm|cramp"], [/nausea|vomit|غثيان|قيء|استفراغ/, "nausea|vomit"], [/asthma|cough|كحه|ربو/, "asthma"], [/thyroid|غده/, "thyroid"], [/infect|bacteria|عدوي|مضاد حيوي/, "infection"]];
  const DANGER = /chest pain|overdose|suicid|pregnan|child|baby|infant|الم في الصدر|زياده|حامل|رضيع|طفل|انتحار/;  // never answer these, send to a doctor

  document.body.insertAdjacentHTML("beforeend", `<div id="ai"><div id="cp" class="card"><header>${A.title}</header><div id="ms"></div>
    <form id="cf"><input id="ci" placeholder="${A.ph}" autocomplete="off"><button class="btn" type="submit">${ic("send", 18)}</button></form></div>
    <button class="btn fab" id="fb" aria-label="${A.title}">${ic("chat", 26)}</button></div>`);
  const link = m => `<a class="cl" href="medicine.html?id=${m.id}">${m.en}</a>`;
  const say = (html, cls) => { const e = document.createElement("div"); e.className = "m " + cls; e.innerHTML = html; $("#ms").append(e); $("#ms").scrollTop = 1e9; return e };

  function answer(q) {
    const n = norm(q);
    if (DANGER.test(n)) return A.fl;
    const m = MEDS.find(d => [norm(d.ar), d.en.toLowerCase().split(" ")[0]].some(x => x.length > 2 && n.includes(x)));
    if (m) {
      const f = /dose|how much|جرعه|كام|اخد/.test(n) ? [A.dose, tx(m.dose)] : /side|effect|اعراض|ضرر/.test(n) ? [A.side, tx(m.side)]
              : /warn|avoid|interact|تحذير|تداخل|ممنوع/.test(n) ? [A.warn, tx(m.warn)] : /alternativ|بديل|بدائل/.test(n) ? [A.alt, m.alt || "-"] : [A.uses, tx(m.uses)];
      return `<b>${m.en}</b> (${m.ar})<br>${f[0]}: ${f[1]}<br>${link(m)}`;
    }
    for (const [rx, key] of SYMPTOMS) if (rx.test(n)) {
      const hits = MEDS.filter(d => new RegExp(key, "i").test(d.uses[0] + " " + d.cat)).slice(0, 5);
      if (hits.length) return A.sy + "<br>" + hits.map(link).join("");
    }
    return A.ng;
  }
  $("#fb").onclick = () => $("#cp").classList.toggle("o");
  $("#cf").onsubmit = e => {
    e.preventDefault(); const v = $("#ci").value.trim(); if (!v) return; $("#ci").value = "";
    say(v.replace(/</g, "&lt;"), "u");
    const d = say('<i class="dot"></i><i class="dot" style="animation-delay:.15s"></i><i class="dot" style="animation-delay:.3s"></i>', "a");
    setTimeout(() => { d.innerHTML = answer(v) + `<div style="font-size:.75rem;color:var(--mu);margin-top:.4rem">${NAV.disc}</div>`; $("#ms").scrollTop = 1e9 }, 800);
  };
  say(A.hi, "a");
})();
