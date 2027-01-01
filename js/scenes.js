// Original illustrations for each celebration, drawn as SVG.
const SCENES = (() => {
  const P = (r, n, k) => { // scalloped flower outline
    let d = ""; for (let i = 0; i < n; i++) { const a = i / n * 6.283, b = (i + 1) / n * 6.283, m = (a + b) / 2;
      d += `${i ? "" : `M${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`}Q${(r * k * Math.cos(m)).toFixed(1)} ${(r * k * Math.sin(m)).toFixed(1)} ${(r * Math.cos(b)).toFixed(1)} ${(r * Math.sin(b)).toFixed(1)}`; }
    return d + "Z"; };
  const sym = (id, c) => `<g id="${id}">${[[8, 11, c[0]], [6, 9, c[1]], [4, 7, c[2]], [1.8, 5, c[3]]].map(([r, n, f]) => `<path d="${P(r, n, 1.55)}" fill="${f}"/>`).join("")}</g>`;
  const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    ${sym("fo", ["#c9540c", "#e8720f", "#f58d1f", "#c9540c"])}${sym("fy", ["#d98a06", "#f2a90f", "#fbc437", "#d98a06"])}
    ${sym("fr", ["#a83a55", "#c65f78", "#e08fa0", "#8f2640"])}${sym("fp", ["#dd9ba0", "#f0bdbd", "#fad8d3", "#d18188"])}
    <g id="leaf"><path d="M0 0Q7-9 0-22Q-7-9 0 0" fill="#5d7d35"/><path d="M0 0V-18" stroke="#3f5a22" stroke-width=".8"/></g>
    <radialGradient id="glow"><stop offset="0" stop-color="#fff3c4"/><stop offset=".35" stop-color="#ffd679" stop-opacity=".6"/><stop offset="1" stop-color="#ffc14d" stop-opacity="0"/></radialGradient>
    <linearGradient id="gold" x1="0" x2="1"><stop offset="0" stop-color="#9a6a24"/><stop offset=".4" stop-color="#f2cf86"/><stop offset=".65" stop-color="#cf9a47"/><stop offset="1" stop-color="#8f5f1e"/></linearGradient>
    <clipPath id="arch"><path d="M8 452V196C8 150 30 140 42 120C52 102 74 100 88 84C104 64 132 62 148 44C160 31 170 24 180 8C190 24 200 31 212 44C228 62 256 64 272 84C286 100 308 102 318 120C330 140 352 150 352 196V452Z"/></clipPath>
  </defs></svg>`;
  const use = (id, x, y, s = 1) => `<use href="#${id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})"/>`;
  const string = (x, y0, y1, ids, s = .8, step = 13) => { // hanging flower string
    let g = "", i = 0; for (let y = y0; y < y1; y += step) g += use(ids[i++ % ids.length], x, y, s);
    return `<g class="sway" style="transform-origin:${x}px ${y0}px;animation-delay:${-(x * 7 % 5)}s"><path d="M${x} ${y0}V${y1 + 8}" stroke="#7a5a1e" stroke-width=".8"/>${g}<path d="M${x - 4} ${y1}h8l-2 12h-4z" fill="url(#gold)"/></g>`; };
  const swag = (x0, y0, x1, y1, sag, ids, s = .8, n = 12) => { let g = "";
    for (let i = 0; i <= n; i++) { const t = i / n; g += use(ids[i % ids.length], x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + sag * 4 * t * (1 - t), s); } return g; };
  const bush = (x, y, n, ids, w, seed = 1) => { let g = "", r = seed; const R = () => (r = (r * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < n * .7; i++) g += `<use href="#leaf" transform="translate(${(x + (R() - .5) * w).toFixed(1)} ${(y - R() * 14).toFixed(1)}) rotate(${(R() * 160 - 80).toFixed(0)}) scale(1.2)"/>`;
    for (let i = 0; i < n; i++) { const dx = (R() - .5) * w; g += use(ids[i % ids.length], x + dx, y - R() * 22 * (1 - Math.abs(dx) / w), 1 + R() * .7); } return g; };
  const flame = (x, y, s, d = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="34" cy="-12" fill="url(#glow)"/><g class="flame" style="animation-delay:${d}s"><path d="M0 0C-10-6-7-17 0-32C7-17 10-6 0 0Z" fill="#f58a1c"/><path d="M0-1C-5-5-4-12 0-20C4-12 5-5 0-1Z" fill="#ffe08a"/></g></g>`;
  const diya = (x, y, s, d) => `${flame(x, y - 3 * s, s * .62, d)}<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20-5Q0 2 20-5Q16 12 0 12T-20-5Z" fill="#a8481c"/><path d="M-20-5Q0 2 20-5Q0-11-20-5Z" fill="#d9773c"/></g>`;
  const wrap = (label, inner) => `<svg viewBox="0 0 360 460" role="img" aria-label="${label}"><g clip-path="url(#arch)">${inner}</g>
    <path d="M8 452V196C8 150 30 140 42 120C52 102 74 100 88 84C104 64 132 62 148 44C160 31 170 24 180 8C190 24 200 31 212 44C228 62 256 64 272 84C286 100 308 102 318 120C330 140 352 150 352 196V452Z" fill="none" stroke="url(#gold)" stroke-width="5"/></svg>`;
  const OY = ["fo", "fy"];

  const blessings = () => { let rays = ""; for (let i = 0; i < 24; i++) rays += `<path d="M180 236L${174} -140h12z" transform="rotate(${i * 15} 180 236)" fill="#fff" opacity=".22"/>`;
    return wrap("A brass lamp glowing among marigold garlands", `
      <rect width="360" height="460" fill="#f6b95a"/><g class="rays">${rays}</g><circle cx="180" cy="220" r="170" fill="url(#glow)"/>
      <path d="M0 372Q180 340 360 372V460H0Z" fill="#b8481a"/><path d="M0 384Q180 352 360 384" stroke="#f2cf86" stroke-width="2" fill="none"/>
      ${[36, 66, 96, 264, 294, 324].map((x, i) => string(x, 60, [300, 236, 176, 176, 236, 300][i], OY)).join("")}
      ${swag(40, 110, 180, 62, 34, OY)}${swag(180, 62, 320, 110, 34, OY)}
      <ellipse cx="180" cy="398" rx="74" ry="13" fill="#7d2c0c" opacity=".45"/>
      <g fill="url(#gold)"><path d="M118 394Q180 376 242 394L230 404H130Z"/><path d="M152 388Q176 376 174 352H186Q184 376 208 388Z"/><path d="M174 356V252H186V356Z"/><ellipse cx="180" cy="340" rx="14" ry="7"/><ellipse cx="180" cy="308" rx="11" ry="6"/><ellipse cx="180" cy="276" rx="14" ry="7"/>
      <path d="M126 232Q180 250 234 232Q222 264 180 264T126 232Z"/></g><path d="M126 232Q180 250 234 232Q180 218 126 232Z" fill="#8f5f1e"/>
      ${flame(146, 234, .8, -.4)}${flame(214, 234, .8, -.9)}${flame(180, 236, 1.35)}
      ${bush(70, 424, 11, ["fo", "fy", "fr"], 120, 5)}${bush(290, 424, 11, ["fy", "fo", "fr"], 120, 11)}
      ${diya(118, 432, .8, -.3)}${diya(180, 440, .9, -.7)}${diya(242, 432, .8, -1.1)}`); };

  const cocktail = () => { let bok = "", r = 7; const R = () => (r = (r * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 34; i++) bok += `<circle class="tw" style="animation-delay:${(-R() * 4).toFixed(1)}s" cx="${(R() * 360).toFixed(0)}" cy="${(80 + R() * 300).toFixed(0)}" r="${(3 + R() * 13).toFixed(0)}" fill="${["#f2c46d", "#e58aa0", "#fbe3b0"][i % 3]}" opacity=".3"/>`;
    const lights = (x0, y0, x1, y1, sag, n) => { let g = `<path d="M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + sag * 2} ${x1} ${y1}" stroke="#c99f62" fill="none"/>`;
      for (let i = 1; i < n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + sag * 4 * t * (1 - t); g += `<g class="tw" style="animation-delay:${-(i * 13 % 7) / 2}s"><circle cx="${x}" cy="${y + 6}" r="13" fill="url(#glow)"/><circle cx="${x}" cy="${y + 6}" r="3.4" fill="#fff1c2"/></g>`; } return g; };
    const chand = () => { let g = `<path d="M180 0V84" stroke="url(#gold)" stroke-width="3"/><circle cx="180" cy="140" r="110" fill="url(#glow)" opacity=".7"/>`;
      [[84, 36, 16], [120, 62, 24], [158, 40, 20]].forEach(([y, w, h], k) => { g += `<path d="M${180 - w} ${y}Q180 ${y + 18} ${180 + w} ${y}" stroke="url(#gold)" stroke-width="4" fill="none"/>`;
        const n = k == 1 ? 10 : 7; for (let i = 0; i <= n; i++) { const t = i / n, x = 180 - w + 2 * w * t, yy = y + 36 * t * (1 - t); g += `<path class="tw" style="animation-delay:${-(i * 5 % 7) / 2}s" d="M${x} ${yy}l4 ${h * .6}l-4 ${h * .4}l-4 ${-h * .4}z" fill="#fff3d6" opacity=".9"/>`; }
        if (k < 2) g += `<path d="M180 ${y + 8}L${180 - w} ${y}M180 84V160" stroke="#d9a955" stroke-width="2"/>`; }); return g; };
    const glass = (x, rot, fill) => `<g transform="translate(${x} 262) rotate(${rot})"><path d="M-30 0Q-30 46 0 50Q30 46 30 0Z" fill="#fff" opacity=".16"/><path d="M-28 14Q-24 45 0 48Q24 45 28 14Z" fill="${fill}"/><ellipse cy="14" rx="28" ry="5" fill="#fff" opacity=".35"/><path d="M-30 0Q-30 46 0 50Q30 46 30 0" fill="none" stroke="#fdebd0" stroke-width="2"/><ellipse rx="30" ry="5.5" fill="none" stroke="#fdebd0" stroke-width="2"/><path d="M0 50V118M-20 121Q0 112 20 121Z" stroke="#fdebd0" stroke-width="3" fill="#fdebd0"/><circle cx="-8" cy="30" r="2" fill="#fff" opacity=".7"/><circle cx="6" cy="24" r="1.6" fill="#fff" opacity=".7"/><circle cx="2" cy="37" r="1.6" fill="#fff" opacity=".7"/></g>`;
    return wrap("Two glasses raised under a chandelier and fairy lights", `
      <rect width="360" height="460" fill="#45142f"/><rect width="360" height="460" fill="#1c0a22" opacity=".45"/>${bok}
      ${lights(0, 150, 180, 40, 46, 9)}${lights(180, 40, 360, 150, 46, 9)}${lights(0, 210, 360, 210, 34, 14)}${chand()}
      <g class="clink-l">${glass(138, 13, "#d8435f")}</g><g class="clink-r">${glass(222, -13, "#f0b34a")}</g>
      <g class="tw" stroke="#fff3c4" stroke-width="2.5" stroke-linecap="round"><path d="M180 250V232M166 254L156 242M194 254L204 242"/></g>
      <path d="M0 400Q180 380 360 400V460H0Z" fill="#24091d"/><path d="M0 400Q180 380 360 400" stroke="url(#gold)" stroke-width="2" fill="none"/>
      ${bush(60, 428, 14, ["fr", "fp", "fr"], 150, 3)}${bush(300, 428, 14, ["fp", "fr", "fp"], 150, 9)}${bush(180, 444, 7, ["fr", "fp"], 90, 21)}`); };

  const mehandi = () => wrap("A swing hung with marigolds, and bowls of henna", `
      <rect width="360" height="460" fill="#a9c26a"/><circle cx="180" cy="250" r="190" fill="#f6d36b" opacity=".75"/><circle cx="180" cy="270" r="120" fill="#fbe9a8" opacity=".8"/>
      <path d="M0 330Q90 296 180 322T360 316V460H0Z" fill="#7d9c41"/><path d="M0 372Q120 346 360 376V460H0Z" fill="#55752b"/>
      ${[24, 48, 312, 336].map((x, i) => string(x, 70, [318, 250, 250, 318][i], i % 2 ? ["fy", "fy", "fr"] : OY)).join("")}
      <path d="M40 92Q180 62 320 92" stroke="#6b4518" stroke-width="9" stroke-linecap="round" fill="none"/>
      ${swag(40, 96, 110, 82, 22, OY, .75, 7)}${swag(110, 82, 250, 82, 26, ["fy", "fo", "fr"], .8, 12)}${swag(250, 82, 320, 96, 22, OY, .75, 7)}
      <g class="jhoola"><path d="M106 84V322M254 84V322" stroke="#7a5a1e" stroke-width="3"/>
        ${Array.from({ length: 17 }, (_, i) => use(OY[i % 2], 106, 96 + i * 12.5, .72) + use(OY[(i + 1) % 2], 254, 96 + i * 12.5, .72)).join("")}
        <rect x="100" y="246" width="160" height="62" rx="26" fill="#d4497a"/><rect x="100" y="246" width="160" height="62" rx="26" fill="none" stroke="#f5c95b" stroke-width="3"/>
        <path d="M126 306q-4-40 22-42q28 2 24 42z" fill="#f2a90f"/><path d="M188 306q-4-40 22-42q28 2 24 42z" fill="#2f8a76"/>
        ${use("fp", 149, 286, .9)}${use("fy", 211, 286, .9)}
        <rect x="88" y="304" width="184" height="16" rx="6" fill="#8a4f1d"/><rect x="88" y="304" width="184" height="5" rx="2.5" fill="#c2813c"/>
        ${swag(92, 322, 268, 322, 16, ["fo", "fy", "fr"], .7, 15)}</g>
      <ellipse cx="180" cy="414" rx="96" ry="18" fill="#3d581c" opacity=".5"/><ellipse cx="180" cy="408" rx="92" ry="18" fill="url(#gold)"/><ellipse cx="180" cy="405" rx="80" ry="13" fill="#a87428"/>
      <path d="M140 388h46q-3 24-23 24t-23-24z" fill="#b5532a"/><ellipse cx="163" cy="388" rx="23" ry="6" fill="#47591a"/>
      <path d="M196 404L244 388L240 400Z" fill="#c9343f"/><path d="M196 404L244 388L241 396Z" fill="#f1c04e"/><path d="M200 414L250 406L244 417Z" fill="#2f8a76"/>
      ${bush(52, 436, 14, ["fo", "fy", "fr"], 130, 4)}${bush(312, 436, 14, ["fy", "fo", "fp"], 130, 8)}`);

  const wedding = () => { const pillar = (x, w) => `<rect x="${x - w / 2}" y="150" width="${w}" height="240" fill="url(#gold)"/><rect x="${x - w / 2 - 4}" y="382" width="${w + 8}" height="12" rx="2" fill="url(#gold)"/>`;
    const wind = (x, s) => Array.from({ length: 15 }, (_, i) => use(["fr", "fp", "fr"][i % 3], x + Math.sin(i * 1.1) * 7, 160 + i * 15, s)).join("");
    return wrap("A floral mandap with the sacred fire", `
      <rect width="360" height="460" fill="#f7cfc4"/><circle cx="180" cy="270" r="200" fill="url(#glow)" opacity=".85"/>
      <path d="M0 376H360V460H0Z" fill="#a52c3f"/><path d="M0 376H360M0 384H360" stroke="#f2cf86" stroke-width="1.5"/>
      ${[118, 146, 180, 214, 242].map((x, i) => string(x, 150, [290, 262, 236, 262, 290][i], ["fp", "fr"], .62, 11)).join("")}
      ${pillar(92, 10)}${pillar(268, 10)}
      <path d="M36 150Q100 96 180 60Q260 96 324 150Z" fill="#8c1c30"/><path d="M70 150Q120 100 180 60Q150 110 140 150Z" fill="#b3344c"/><path d="M290 150Q240 100 180 60Q210 110 220 150Z" fill="#b3344c"/>
      <path d="M180 60V40" stroke="url(#gold)" stroke-width="4"/><circle cx="180" cy="40" r="6" fill="url(#gold)"/>
      <path d="M30 144H330V158H30Z" fill="url(#gold)"/>
      <path d="M44 158Q112 206 180 158Q248 206 316 158V166Q248 226 180 172Q112 226 44 166Z" fill="#c9506a"/>
      <path d="M44 158Q84 250 52 382H38V158ZM316 158Q276 250 308 382H322V158Z" fill="#a52c44"/><path d="M44 158Q66 250 46 382H38V158ZM316 158Q294 250 314 382H322V158Z" fill="#c9506a"/>
      ${pillar(44, 14)}${pillar(316, 14)}${wind(44, 1)}${wind(316, 1)}${swag(44, 152, 180, 152, 26, ["fp", "fr", "fp"], 1, 13)}${swag(180, 152, 316, 152, 26, ["fp", "fr", "fp"], 1, 13)}${bush(180, 160, 8, ["fr", "fp"], 50, 6)}
      <g><rect x="92" y="352" width="62" height="12" rx="5" fill="#c0392b"/><path d="M96 364v24M150 364v24" stroke="url(#gold)" stroke-width="6"/><rect x="206" y="352" width="62" height="12" rx="5" fill="#c0392b"/><path d="M210 364v24M264 364v24" stroke="url(#gold)" stroke-width="6"/></g>
      <path d="M134 440L144 398H216L226 440Z" fill="#9a4a24"/><path d="M134 440L144 398H216L226 440Z" fill="none" stroke="#f2cf86" stroke-width="2"/><path d="M140 418H220" stroke="#f2cf86"/><path d="M140 392H220V402H140Z" fill="url(#gold)"/>
      <path d="M154 394l50-9M156 385l50 9" stroke="#5b2c12" stroke-width="6" stroke-linecap="round"/>
      ${flame(164, 392, 1.1, -.5)}${flame(197, 392, 1.1, -1)}${flame(180, 392, 1.8)}
      ${bush(62, 434, 14, ["fr", "fp", "fy"], 120, 14)}${bush(298, 434, 14, ["fp", "fr", "fy"], 120, 19)}`); };
  return { DEFS, blessings, cocktail, mehandi, wedding };
})();
