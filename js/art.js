// Draws an illustration of each medicine's dosage form (Member 2).
// To use a REAL photo: save it as images/<id>.jpg (ids are listed in images/README.txt). It covers the drawing automatically.
const GCOL = ["#f43f5e", "#f59e0b", "#10b981", "#a855f7", "#3b82f6", "#06b6d4"];
const shade = (hex, p) => { const n = parseInt(hex.slice(1), 16);
  return "#" + [n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(v + (p > 0 ? 255 - v : v) * p).toString(16).padStart(2, "0")).join("") };

function artSvg(m) {
  const [form, c, c2] = m.look, id = "g" + m.id, bg = GCOL[m.g], dose = (m.en.match(/\d+(\.\d+)?$/) || [""])[0];
  const grad = (i, col) => `<radialGradient id="${id}${i}" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="${shade(col, .6)}"/><stop offset=".55" stop-color="${col}"/><stop offset="1" stop-color="${shade(col, -.25)}"/></radialGradient>`;
  const line = d => `<path d="${d}" stroke="${shade(c, -.3)}" stroke-width="2" opacity=".45" fill="none"/>`;
  const txt = (x, y) => dose ? `<text x="${x}" y="${y}" text-anchor="middle" font-size="14" font-weight="700" font-family="Arial" fill="${shade(c, -.4)}" opacity=".65">${dose}</text>` : "";
  const gloss = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="8" fill="#fff" opacity=".45" transform="rotate(-25 ${x} ${y})"/>`;
  const F = {
    round: `<circle cx="160" cy="105" r="52" fill="url(#${id}0)"/>${line("M116 105h88")}${gloss(140, 78)}${txt(160, 128)}`,
    oval: `<ellipse cx="160" cy="105" rx="72" ry="40" fill="url(#${id}0)"/>${line("M160 66v78")}${gloss(130, 85)}${txt(195, 110)}`,
    caplet: `<rect x="88" y="77" width="144" height="56" rx="28" fill="url(#${id}0)"/>${line("M160 78v54")}${gloss(125, 91)}${txt(198, 110)}`,
    square: `<rect x="112" y="57" width="96" height="96" rx="22" fill="url(#${id}0)"/>${line("M112 105h96")}${gloss(138, 80)}${txt(160, 132)}`,
    heart: `<path d="M160 150C108 112 98 82 124 68c16-8 30 0 36 13 6-13 20-21 36-13 26 14 16 44-36 82z" fill="url(#${id}0)"/>${gloss(134, 82)}${txt(160, 112)}`,
    capsule: `<g transform="rotate(-18 160 105)"><path d="M118 77h42v56h-42a28 28 0 010-56z" fill="url(#${id}0)"/><path d="M160 77h42a28 28 0 010 56h-42z" fill="url(#${id}1)"/>${gloss(135, 88)}</g>`,
    bottle: `<rect x="124" y="70" width="72" height="92" rx="14" fill="url(#${id}0)"/><rect x="124" y="108" width="72" height="54" rx="12" fill="${shade(c, -.12)}" opacity=".55"/><rect x="142" y="48" width="36" height="26" rx="4" fill="${shade(c, -.2)}"/><rect x="136" y="36" width="48" height="16" rx="5" fill="${shade(c2 || c, -.35)}"/><rect x="132" y="96" width="56" height="44" rx="6" fill="#fff" opacity=".88"/><path d="M142 112h36M142 122h24" stroke="${shade(c, -.4)}" stroke-width="3" stroke-linecap="round"/>`,
    inhaler: `<rect x="140" y="30" width="40" height="70" rx="8" fill="url(#${id}1)"/><rect x="128" y="88" width="64" height="72" rx="14" fill="url(#${id}0)"/><path d="M128 138h-30a8 8 0 00-8 8v14h38z" fill="${shade(c, -.2)}"/><rect x="146" y="105" width="28" height="6" rx="3" fill="#fff" opacity=".6"/>${gloss(150, 110)}`};
  const two = !["bottle", "inhaler", "capsule"].includes(form);  // a smaller second tablet behind, to look richer
  return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${m.en}"><defs><linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(bg, .85)}"/><stop offset="1" stop-color="${shade(bg, .62)}"/></linearGradient>${grad(0, c)}${grad(1, c2 || c)}</defs>
    <rect width="320" height="210" fill="url(#${id}b)"/><circle cx="270" cy="30" r="60" fill="#fff" opacity=".25"/><ellipse cx="160" cy="176" rx="90" ry="10" fill="#000" opacity=".14"/>
    ${two ? `<g transform="translate(-6 62) scale(.62)" opacity=".92">${F[form]}</g>` : ""}${F[form]}</svg>`;
}
// Wrapper: the drawing, with the real photo on top if images/<id>.jpg exists
const art = (m, cls = "") => `<div class="art ${cls}">${artSvg(m)}<img src="images/${m.id}.jpg" alt="${m.en}" onerror="this.remove()"></div>`;
