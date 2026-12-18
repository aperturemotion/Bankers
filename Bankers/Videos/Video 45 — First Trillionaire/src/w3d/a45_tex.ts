// @ts-nocheck
// ★ V45 builder A — THE TRILLION LINE's print (canvasTex only: drawn with the house fonts loaded). Engraved brass plates come as a pair:
//   `col` (brushed brass, the cut letters filled dark with a lit lower edge) and `mask` (the letters alone, white on black) — the mask is
//   the plate's emissiveMap, so a highlighted figure LIGHTS ITSELF (rule 22), and its bump.
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { FIGURE, BODY } from "./fonts3d";
import { SERIF } from "./print_type";

// one line of caps at an exact cap height (measured), squeezed to maxW (≥ minSq) and only then made smaller
export const caps = (c, s, cx, yBase, capPx, maxW, { fam = FIGURE, weight = 400, color = "#000", minSq = 0.8, track = 0, align = "center" } = {}) => {
  let px = capPx / 0.72; const F = () => { c.font = `${weight} ${px}px ${fam}`; };
  F(); const m = c.measureText("H"); const cap = m.actualBoundingBoxAscent > 1 ? m.actualBoundingBoxAscent : px * 0.72; px *= capPx / cap; F();
  if ("letterSpacing" in c) c.letterSpacing = `${track}px`;
  let w = c.measureText(s).width, sq = 1;
  if (w > maxW) { sq = Math.max(minSq, maxW / w); if (w * sq > maxW) { px *= maxW / (w * sq); F(); } }
  c.save(); c.translate(cx, yBase); c.scale(sq, 1); c.textAlign = align; c.textBaseline = "alphabetic"; c.fillStyle = color; c.fillText(s, 0, 0); c.restore();
  if ("letterSpacing" in c) c.letterSpacing = "0px";
};
const brassGround = (c, w, h, seed = 1, dark = false) => {
  const g = c.createLinearGradient(0, 0, 0, h);
  if (dark) { g.addColorStop(0, "#B38B3A"); g.addColorStop(0.5, "#C79E48"); g.addColorStop(1, "#A9812F"); }
  else { g.addColorStop(0, "#D2AA52"); g.addColorStop(0.45, "#E3BD68"); g.addColorStop(1, "#C59A40"); }
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < Math.round((w * h) / 520); i++) {   // the brushing: long fine horizontal strokes
    c.fillStyle = `rgba(${rnd(i + seed) < 0.5 ? "255,244,205" : "96,66,14"},${0.03 + rnd(i * 3 + seed) * 0.07})`;
    c.fillRect(rnd(i * 7 + seed) * w, rnd(i * 13 + seed) * h, 30 + rnd(i * 5 + seed) * 220, 1);
  }
};
const border = (c, w, h, m, ink, lw = 3) => {
  c.strokeStyle = ink; c.lineWidth = lw; c.strokeRect(m, m, w - 2 * m, h - 2 * m);
  c.lineWidth = Math.max(1, lw / 3); c.strokeRect(m + lw * 2.4, m + lw * 2.4, w - 2 * m - lw * 4.8, h - 2 * m - lw * 4.8);
  // corner fleurons: a small quatrefoil in each corner
  for (const [x, y] of [[m, m], [w - m, m], [m, h - m], [w - m, h - m]]) { c.fillStyle = ink; c.beginPath(); c.arc(x, y, lw * 2.2, 0, 7); c.fill(); }
};
/** a plate: lines = [{ s, cap, y, maxW?, fam?, weight?, track? }] with cap / y / maxW as fractions of the canvas HEIGHT / HEIGHT / WIDTH.
 *  enamel (the default): a deep-navy vitreous enamel field inside a brushed brass rim, the letters in brass — and cut through, so
 *  they light from behind (the mask); enamel: false = an all-brass plate with dark engraved letters. */
export const plate = (key, w, h, lines, { rule = [], dark = false, m = 0.07, lw, enamel = true } = {}) => {
  const draw = (mask) => (c) => {
    const ink = mask ? "#FFFFFF" : enamel ? "#E2BE6A" : "#1C1305", M = h * m;
    if (mask) { c.fillStyle = "#000"; c.fillRect(0, 0, w, h); } else brassGround(c, w, h, key.length * 7, dark);
    if (!mask && enamel) {
      const r = h * 0.05, g = c.createLinearGradient(0, M, 0, h - M); g.addColorStop(0, "#0A1D46"); g.addColorStop(0.5, "#11295C"); g.addColorStop(1, "#0A1B42");
      c.fillStyle = "rgba(40,26,4,0.9)"; c.beginPath(); c.roundRect(M - 3, M - 3, w - 2 * M + 6, h - 2 * M + 6, r + 3); c.fill();
      c.fillStyle = g; c.beginPath(); c.roundRect(M, M, w - 2 * M, h - 2 * M, r); c.fill();
      for (let i = 0; i < Math.round((w * h) / 900); i++) { c.fillStyle = `rgba(150,185,255,${rnd(i + key.length) * 0.05})`; c.fillRect(M + rnd(i * 3 + 1) * (w - 2 * M), M + rnd(i * 7 + 2) * (h - 2 * M), 2, 2); }
      c.strokeStyle = "rgba(226,190,106,0.8)"; c.lineWidth = Math.max(1.5, h * 0.008); c.beginPath(); c.roundRect(M + h * 0.03, M + h * 0.03, w - 2 * M - h * 0.06, h - 2 * M - h * 0.06, r * 0.6); c.stroke();
    } else if (!mask) border(c, w, h, M, "rgba(52,34,6,0.85)", lw ?? Math.max(2, h * 0.012));
    for (const L of lines) {
      const o = { fam: L.fam ?? FIGURE, weight: L.weight ?? 400, track: (L.track ?? 0) * h, minSq: L.minSq ?? 0.8 };
      if (!mask) caps(c, L.s, w * (L.x ?? 0.5) + h * 0.006, h * L.y + h * 0.008, h * L.cap, w * (L.maxW ?? 0.86), { ...o, color: enamel ? "rgba(2,8,24,0.85)" : "rgba(255,240,196,0.75)" });   // the cut's lower lip
      caps(c, L.s, w * (L.x ?? 0.5), h * L.y, h * L.cap, w * (L.maxW ?? 0.86), { ...o, color: ink });
    }
    for (const [x0, x1, y] of rule) { c.fillStyle = mask ? "#000" : enamel ? "rgba(226,190,106,0.85)" : "rgba(52,34,6,0.8)"; c.fillRect(w * x0, h * y, w * (x1 - x0), Math.max(1.5, h * 0.008)); }
  };
  const col = canvasTex("a45_" + key, w, h, draw(false));
  const mask = canvasTex("a45_" + key + "_m", w, h, draw(true)); mask.colorSpace = THREE.NoColorSpace;
  return { col, mask };
};
export const PL = {
  plaque: () => plate("plaque2", 2048, 410, [{ s: "$1,000,000,000,000", cap: 0.58, y: 0.79, maxW: 0.92, minSq: 0.7 }], { m: 0.07 }),
  faceA: () => plate("faceA2", 2048, 512, [{ s: "ONE TRILLION DOLLARS", cap: 0.33, y: 0.67, maxW: 0.86, fam: SERIF, weight: 700, track: 0.04 }], { rule: [[0.2, 0.8, 0.82], [0.2, 0.8, 0.18]] }),
  faceB: () => plate("faceB2", 2048, 512, [{ s: "FIRST TRILLIONAIRE", cap: 0.46, y: 0.61, maxW: 0.91, minSq: 0.72 }, { s: "JUNE 12, 2026", cap: 0.13, y: 0.855, maxW: 0.5, fam: BODY, weight: 800, track: 0.05 }]),
  date: () => plate("date2", 2048, 384, [{ s: "DECEMBER 17, 2026", cap: 0.63, y: 0.815, maxW: 0.91, minSq: 0.72 }], { m: 0.07 }),
  bloom: () => plate("bloom2", 2048, 124, [{ s: "BLOOMBERG BILLIONAIRES INDEX", cap: 0.44, y: 0.72, maxW: 0.86, fam: BODY, weight: 800, track: 0.08 }], { m: 0.1, dark: true }),
  dollar: () => plate("dollar2", 192, 512, [{ s: "$", cap: 0.36, y: 0.685, maxW: 0.74, minSq: 0.7 }], { m: 0.04 }),
  billion: () => plate("billion", 1024, 310, [{ s: "BILLION", cap: 0.5, y: 0.76, maxW: 0.86 }], { m: 0.08 }),
  yr: () => plate("yr", 512, 170, [{ s: "2026", cap: 0.5, y: 0.76, maxW: 0.8 }], { m: 0.1, dark: true }),
  short: () => plate("short2", 1024, 962, [{ s: "$54", cap: 0.33, y: 0.425, maxW: 0.8 }, { s: "BILLION", cap: 0.175, y: 0.675, maxW: 0.8 }, { s: "SHORT", cap: 0.175, y: 0.915, maxW: 0.8 }], { m: 0.035, rule: [[0.14, 0.86, 0.472]] }),
  fortune: () => plate("fortune", 2048, 300, [{ s: "FORTUNE", cap: 0.5, y: 0.76, maxW: 0.7, fam: SERIF, weight: 700, track: 0.3 }], { m: 0.09 }),
  shutter: () => plate("shutter", 1024, 800, [{ s: "FORTUNE", cap: 0.14, y: 0.57, maxW: 0.8, fam: SERIF, weight: 700, track: 0.06 }], { m: 0.05, rule: [[0.2, 0.8, 0.36], [0.2, 0.8, 0.66]], dark: true, enamel: false }),
};

// ── the engraved scales ───────────────────────────────────────────────────────────────────────────────────────────────────────
// the columns' scale: $0 … $1.5 TRILLION bottom to top, a tick every $100 BILLION (fine ones every $20 BILLION), numerals every $500 BILLION
export const colScaleTex = (flip = false) => canvasTex("a45_colscale" + (flip ? "_f" : ""), 256, 2048, (c, w, h) => {
  brassGround(c, w, h, 5);
  const ink = "#1C1305", m = h * 0.004, yB = (B) => h - m - (B / 1500) * (h - 2 * m);
  const X = (a, len) => (flip ? w * (1 - a - len) : w * a);
  c.fillStyle = ink; c.fillRect(X(0.06, 0.012), 0, w * 0.012, h);
  for (let B = 0; B <= 1500; B += 20) {
    const y = yB(B), big = B % 500 === 0, mid = B % 100 === 0, len = big ? 0.6 : mid ? 0.4 : 0.2;
    c.fillRect(X(0.06, len), y - (big ? 3 : mid ? 2 : 1), w * len, big ? 6 : mid ? 4 : 2);
  }
  const lab = { 0: "$0", 500: "$500 BILLION", 1000: "$1 TRILLION", 1500: "$1.5 TRILLION" };
  for (const B of [0, 500, 1000, 1500]) {
    c.save(); c.translate(flip ? w * 0.3 : w * 0.88, yB(B) + (B === 0 ? -70 : B === 1500 ? 190 : 0)); c.rotate(-Math.PI / 2);
    caps(c, lab[B], 0, 0, 40, 330, { color: ink });
    c.restore();
  }
});
// the central rule behind the rocket: B0 … B1, a fine tick every $10 BILLION, a numeral every $50 BILLION (in $ billions)
export const ruleTex = (B0, B1, hpx) => canvasTex(`a45_rule_${B0}_${B1}`, 164, hpx, (c, w, h) => {
  brassGround(c, w, h, B0 + 3);
  const ink = "#1C1305", yB = (B) => h - ((B - B0) / (B1 - B0)) * h;
  c.fillStyle = ink; c.fillRect(0, 0, 3, h);
  for (let B = Math.ceil(B0 / 10) * 10; B <= B1; B += 10) {
    const y = yB(B), big = B % 100 === 0, mid = B % 50 === 0;
    c.fillRect(0, y - (big ? 2.5 : mid ? 2 : 1), w * (big ? 0.42 : mid ? 0.3 : 0.16), big ? 5 : mid ? 4 : 2);
    if (mid && B > B0 && B < B1 - 4) caps(c, B >= 1000 ? `${Math.floor(B / 1000)},${String(B % 1000).padStart(3, "0")}` : String(B), w * 0.72, y + 15, 30, w * 0.5, { color: ink, fam: BODY, weight: 800 });
  }
});
// a number wheel's strip: the ten digits on ivory enamel (digit k centred at v = 0.5 + k/10), fine brass rims
// (upgrade) `thousands`: the fourth wheel's strip — a "1" and nine blank engraved brass shutter faces (it shows blank below 1,000)
export const digitTex = (thousands = false) => canvasTex(thousands ? "a45_digitsK" : "a45_digits3", 256, 2048, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "#D9D2BC"); g.addColorStop(0.12, "#F3EEDD"); g.addColorStop(0.88, "#F3EEDD"); g.addColorStop(1, "#D2CAB2");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let k = 0; k <= 10; k++) {
    const yc = h * (0.5 - (k % 10) / 10), wrap = (y) => ((y % h) + h) % h;
    const put = (y) => caps(c, String(k % 10), w / 2, y + h * 0.044, h * 0.088, w * 0.86, { color: "#101722", minSq: 0.66 });
    if (!thousands || k % 10 === 1) { put(wrap(yc)); if (k === 5) { put(0); put(h); } }
    else {   // a blank shutter face: satin brass with a fine engraved frame
      const y0 = wrap(yc) - h * 0.049, draw = (yy) => { c.save(); c.beginPath(); c.rect(0, yy, w, h * 0.098); c.clip(); c.translate(0, yy); brassGround(c, w, h * 0.098, 31 + k, true); c.strokeStyle = "rgba(52,34,6,0.7)"; c.lineWidth = 3; c.strokeRect(w * 0.14, h * 0.014, w * 0.72, h * 0.07); c.lineWidth = 1.5; c.strokeRect(w * 0.2, h * 0.021, w * 0.6, h * 0.056); c.restore(); };
      draw(y0); if (y0 < 0) draw(y0 + h); if (y0 + h * 0.098 > h) draw(y0 - h);
    }
    c.fillStyle = "rgba(40,48,66,0.35)"; c.fillRect(w * 0.1, wrap(yc - h * 0.05), w * 0.8, 1);
  }
  c.fillStyle = "#B08A3A"; c.fillRect(0, 0, w * 0.035, h); c.fillRect(w * 0.965, 0, w * 0.035, h);
});
const MONTHS = ["JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC", "MAY"];
export const monthTex = (k) => canvasTex("a45_month2_" + k, 768, 236, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#E4DDC8"); g.addColorStop(0.5, "#F5F0E0"); g.addColorStop(1, "#DDD5BE");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  caps(c, MONTHS[k], w / 2, h * 0.84, h * 0.68, w * 0.84, { color: "#101722" });
  c.fillStyle = "rgba(40,48,66,0.4)"; c.fillRect(0, 0, w, 3); c.fillRect(0, h - 3, w, 3);
});
// the caliper's beam: an engraved steel rule — fine ticks, a longer one every 5, a numeral every 10 (upgrade); `slider`: the short
// vernier scale in the sliding jaw's window (ten divisions, 0 – 5 – 10)
export const vernierTex = (slider = false) => slider
  ? canvasTex("a45_vernier_s", 448, 140, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#C9D3DF"); g.addColorStop(1, "#AEBBCB"); c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = "#17202E"; for (let i = 0; i <= 10; i++) { const x = w * (0.08 + 0.084 * i); c.fillRect(x - 1.5, 0, 3, h * (i % 5 === 0 ? 0.5 : 0.32)); if (i % 5 === 0) caps(c, String(i), x, h * 0.92, h * 0.3, 60, { color: "#17202E", fam: BODY, weight: 800 }); }
    })
  : canvasTex("a45_vernier2", 160, 2048, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "#AEBBCB"); g.addColorStop(0.5, "#DDE5EE"); g.addColorStop(1, "#9FAEC0"); c.fillStyle = g; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,255,255" : "40,52,70"},${rnd(i + 3) * 0.05})`; c.fillRect(0, rnd(i * 7) * h, w, 1); }
      c.fillStyle = "#17202E";
      for (let i = 0; i <= 80; i++) { const y = h - 8 - (i / 80) * (h - 16); c.fillRect(0, y - (i % 10 === 0 ? 2 : 1.5), w * (i % 10 === 0 ? 0.5 : i % 5 === 0 ? 0.36 : 0.22), i % 10 === 0 ? 4 : 3); if (i % 10 === 0 && i > 0 && i < 80) caps(c, String(i), w * 0.76, y + 14, 28, w * 0.4, { color: "#17202E", fam: BODY, weight: 800 }); }
    });

// ── the price tag (LINE): a real swing tag — manila stock, a printed double frame, a reinforced hole, PRICE in big type ─────────
export const tagTex = (back = false) => canvasTex("a45_tag" + (back ? "_b" : ""), back ? 1024 : 2048, back ? 635 : 1270, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#EFE3C4"); g.addColorStop(1, "#E3D4AE"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 5200; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,250,235" : "110,86,44"},${rnd(i + 1) * 0.06})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2 + rnd(i + 4) * 26, 1 + rnd(i + 5) * 1.5); }
  const s = w / 2048, ink = "#16233F", red = "#9E2A1F";
  c.strokeStyle = ink; c.lineWidth = 9 * s; c.strokeRect(46 * s, 46 * s, w - 92 * s, h - 92 * s);
  c.lineWidth = 2.5 * s; c.strokeRect(66 * s, 66 * s, w - 132 * s, h - 132 * s);
  // the reinforcement ring round the hole (top centre)
  c.fillStyle = "#C9A35A"; c.beginPath(); c.arc(w / 2, 150 * s, 62 * s, 0, 7); c.fill();
  c.strokeStyle = "rgba(70,46,8,0.7)"; c.lineWidth = 3 * s; c.beginPath(); c.arc(w / 2, 150 * s, 62 * s, 0, 7); c.stroke();
  if (back) { c.fillStyle = "rgba(22,35,63,0.5)"; for (let k = 0; k < 4; k++) c.fillRect(w * 0.2, h * (0.5 + k * 0.09), w * 0.6, 2); return; }
  caps(c, "TODAY'S", w / 2, 392 * s, 96 * s, w * 0.5, { fam: BODY, weight: 800, color: ink, track: 14 * s });
  c.fillStyle = ink; c.fillRect(w * 0.14, 440 * s, w * 0.72, 5 * s);
  caps(c, "PRICE", w / 2, 1030 * s, 540 * s, w * 0.74, { color: ink, minSq: 0.9 });
  c.fillStyle = red; c.fillRect(w * 0.14, 1090 * s, w * 0.72, 9 * s);
  c.fillStyle = ink; c.fillRect(w * 0.14, 1112 * s, w * 0.72, 3 * s);
});

// ── the room's own surfaces ───────────────────────────────────────────────────────────────────────────────────────────────────
// steel-blue wall panelling: one raised panel per tile (stiles, a bevelled field, a fine inner moulding)
export const wallPanelTex = () => canvasTex("a45_wallpanel", 512, 512, (c, w, h) => {
  c.fillStyle = "#31507E"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "150,180,225" : "8,20,44"},${rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1 + rnd(i + 4) * 3, 4 + rnd(i + 5) * 40); }
  const m = 44;
  c.fillStyle = "rgba(6,16,38,0.55)"; c.fillRect(m, m, w - 2 * m, h - 2 * m);
  const g = c.createLinearGradient(0, m, 0, h - m); g.addColorStop(0, "#3C5E92"); g.addColorStop(1, "#2B4878"); c.fillStyle = g; c.fillRect(m + 10, m + 10, w - 2 * m - 20, h - 2 * m - 20);
  c.strokeStyle = "rgba(170,200,240,0.35)"; c.lineWidth = 3; c.strokeRect(m + 26, m + 26, w - 2 * m - 52, h - 2 * m - 52);
  c.strokeStyle = "rgba(4,12,30,0.5)"; c.lineWidth = 3; c.strokeRect(m + 31, m + 31, w - 2 * m - 62, h - 2 * m - 62);
  c.fillStyle = "rgba(190,215,250,0.25)"; c.fillRect(m, m, w - 2 * m, 4); c.fillStyle = "rgba(0,8,24,0.45)"; c.fillRect(m, h - m - 4, w - 2 * m, 4);
});
// a tall window of blue night: a soft sky gradient, a few far lit windows of the city, glazing bars are real geometry
export const nightTex = () => canvasTex("a45_night", 256, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0E3A7A"); g.addColorStop(0.55, "#1D5AA8"); g.addColorStop(1, "#2C6FC0"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 46; i++) { c.fillStyle = `rgba(190,220,255,${0.1 + rnd(i * 3) * 0.3})`; c.fillRect(rnd(i) * w, h * (0.62 + rnd(i + 7) * 0.36), 3 + rnd(i + 2) * 5, 4 + rnd(i + 5) * 8); }
  const v = c.createRadialGradient(w / 2, h * 0.5, 10, w / 2, h * 0.5, h * 0.6); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(2,12,34,0.45)"); c.fillStyle = v; c.fillRect(0, 0, w, h);
});
// the floor inlay round the tower: brass rings, a sixteen-point compass star in pale and navy marble
export const compassTex = () => canvasTex("a45_compass", 2048, 2048, (c, w, h) => {
  c.clearRect(0, 0, w, h); const cx = w / 2, cy = h / 2, R = w / 2;
  const ring = (r0, r1, col) => { c.fillStyle = col; c.beginPath(); c.arc(cx, cy, r1, 0, 7); c.arc(cx, cy, r0, 0, 7, true); c.fill("evenodd"); };
  ring(R * 0.9, R * 0.985, "#10254A"); ring(R * 0.965, R * 0.985, "#C9A24B"); ring(R * 0.9, R * 0.915, "#C9A24B");
  for (let k = 0; k < 96; k++) { const a = (k / 96) * Math.PI * 2; c.strokeStyle = "#C9A24B"; c.lineWidth = k % 6 === 0 ? 7 : 3; c.beginPath(); c.moveTo(cx + Math.cos(a) * R * 0.92, cy + Math.sin(a) * R * 0.92); c.lineTo(cx + Math.cos(a) * R * (k % 6 === 0 ? 0.962 : 0.945), cy + Math.sin(a) * R * (k % 6 === 0 ? 0.962 : 0.945)); c.stroke(); }
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2, L = R * (k % 4 === 0 ? 0.88 : k % 2 === 0 ? 0.68 : 0.5), wd = R * (k % 4 === 0 ? 0.085 : 0.06);
    for (const sgn of [-1, 1]) {
      c.fillStyle = sgn < 0 ? "#D5DEEC" : "#28497E";
      c.beginPath(); c.moveTo(cx + Math.cos(a) * L, cy + Math.sin(a) * L); c.lineTo(cx + Math.cos(a + sgn * Math.PI / 2) * wd, cy + Math.sin(a + sgn * Math.PI / 2) * wd); c.lineTo(cx, cy); c.closePath(); c.fill();
      c.strokeStyle = "#C9A24B"; c.lineWidth = 3; c.stroke();
    }
  }
  ring(R * 0.3, R * 0.33, "#C9A24B");
});
