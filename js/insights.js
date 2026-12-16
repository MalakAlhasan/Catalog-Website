// Insights dashboard: shows the results of data/analyze.py as charts (Member 4)
const L = {en: {h: "Insights", sub: "What the data of our medicine catalog tells us. Numbers come from the analysis step (data/analyze.py).", meds: "Medicines", groups: "Groups", alt: "With alternatives", clean: "Rows after cleaning",
                c1: "Medicines per group", c2: "Most common side effects", c3: "Most common warnings", c4: "How often medicines are taken", of: " of ",
                fh: "Key findings", f1: (a, b) => `The biggest group is ${a} with ${b} medicines.`, f2: (a, b, n) => `${a} is the most common side effect, listed for ${b} of ${n} medicines.`,
                f3: (a, b) => `${a} appears most in warnings (${b} medicines), so always check it with a doctor.`, f4: (p) => `${p}% of the medicines have a listed alternative with the same active ingredient.`,
                ph: "How we built it", p1: "Collect: drug leaflet data in a spreadsheet, plus an Arabic translation.", p2: (a, b, c) => `Clean: ${a} rows checked, ${b} missing cells found, ${c} empty column(s) reported.`, p3: "Analyse: count side effects, warnings and dosing patterns with Python.", p4: "Show: this dashboard reads the results directly."},
           ar: {h: "التحليلات", sub: "ماذا تقول لنا بيانات كتالوج الأدوية. الأرقام ناتجة من خطوة التحليل (data/analyze.py).", meds: "دواء", groups: "تصنيفات", alt: "لها بدائل", clean: "صفوف بعد التنظيف",
                c1: "عدد الأدوية في كل تصنيف", c2: "أكثر الأعراض الجانبية شيوعاً", c3: "أكثر التحذيرات تكراراً", c4: "عدد مرات تناول الدواء", of: " من ",
                fh: "أهم النتائج", f1: (a, b) => `أكبر تصنيف هو ${a} بعدد ${b} أدوية.`, f2: (a, b, n) => `${a} هو أشهر عرض جانبي، وموجود في ${b} من ${n} دواء.`,
                f3: (a, b) => `${a} أكثر تحذير تكراراً (${b} أدوية)، لذلك استشر الطبيب دائماً بخصوصه.`, f4: (p) => `${p}% من الأدوية لها بدائل بنفس المادة الفعالة.`,
                ph: "كيف بنينا الصفحة", p1: "جمع: بيانات نشرات الأدوية في جدول مع ترجمة عربية.", p2: (a, b, c) => `تنظيف: فحص ${a} صف، وُجد ${b} خلية فارغة، و${c} عمود فارغ.`, p3: "تحليل: عدّ الأعراض والتحذيرات وأنماط الجرعات بلغة بايثون.", p4: "عرض: هذه الصفحة تقرأ النتائج مباشرة."}}[lang];
initPage("insights");
const I = INSIGHTS, COL = ["#0d9488", "#3b82f6", "#6366f1", "#f59e0b", "#ec4899", "#64748b"];
const bars = list => { const mx = Math.max(...list.map(o => o.n)); return list.map(o => `<div class="row"><span>${lang === "ar" ? o.ar : o.en}</span><div class="track"><div class="fill" data-w="${o.n / mx * 100}"></div></div><b>${o.n}</b></div>`).join("") };
const gl = GROUPS.map((g, i) => ({en: g[0], ar: g[1], n: I.groups[i]}));
let acc = 0; const stops = I.groups.map((n, i) => { const a = acc / I.total * 100; acc += n; return `${COL[i]} ${a}% ${acc / I.total * 100}%` }).join(",");
const big = gl.slice().sort((a, b) => b.n - a.n)[0];
$("#page").innerHTML = `<section class="hero" style="padding-bottom:0"><h1 style="margin:.5rem 0">${L.h}</h1><p style="color:var(--mu);font-weight:400">${L.sub}</p></section>
  <div class="stats">${[[I.total, L.meds], [I.groups.length, L.groups], [I.withAlt, L.alt], [I.clean.after, L.clean]].map(s => `<div class="card stat"><b data-n="${s[0]}">0</b>${s[1]}</div>`).join("")}</div>
  <div class="charts">
    <div class="card chart"><h2>${L.c1}</h2><div class="donut" style="background:conic-gradient(${stops})"></div>
      <div class="leg">${gl.map((g, i) => `<span><i style="background:${COL[i]}"></i>${lang === "ar" ? g.ar : g.en} (${g.n})</span>`).join("")}</div></div>
    <div class="card chart"><h2>${L.c2}</h2>${bars(I.side)}</div>
    <div class="card chart"><h2>${L.c3}</h2>${bars(I.warn)}</div>
    <div class="card chart"><h2>${L.c4}</h2>${bars(I.dose)}</div></div>
  <div class="card find"><h2 style="margin-top:0">${L.fh}</h2><ul>
    <li>${L.f1(lang === "ar" ? big.ar : big.en, big.n)}</li><li>${L.f2(lang === "ar" ? I.side[0].ar : I.side[0].en, I.side[0].n, I.total)}</li>
    <li>${L.f3(lang === "ar" ? I.warn[0].ar : I.warn[0].en, I.warn[0].n)}</li><li>${L.f4(Math.round(I.withAlt / I.total * 100))}</li></ul></div>
  <div class="card find"><h2 style="margin-top:0">${L.ph}</h2><ul><li>${L.p1}</li><li>${L.p2(I.clean.before, I.clean.missing, I.clean.empty.length)}</li><li>${L.p3}</li><li>${L.p4}</li></ul></div>`;
setTimeout(() => document.querySelectorAll(".fill").forEach(f => f.style.width = f.dataset.w + "%"), 200);  // animate bars
document.querySelectorAll("[data-n]").forEach(e => { const n = +e.dataset.n; let i = 0; const t = setInterval(() => { e.textContent = ++i; if (i >= n) clearInterval(t) }, 45) });
