// @ts-nocheck
// ★ V45 builder B — THE OPENING BELL's print (canvas, always through kit.canvasTex so it is drawn with the house faces loaded):
//   · calPage(dow, day, big)   the desk calendar's page: a blue band FRIDAY, JUNE, a huge 12, 2026 between rules, the week strip (8–14 June)
//   · flapAtlas(key, …)        the split-flap board's 42 characters (7 × 6 cells), one atlas per flap size / ink
//   · bellBand()               the bell's raised inscription band
//   · plate(key, …)            engraved brass plates (the board's cresting, its divider rail)
//   · wallTex(), hazeTex()     the hall's steel-blue panelling, the night window at its far end
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { BODY, FIGURE } from "./fonts3d";
import { SERIF } from "./print_type";

/** the font px at which `fam` sets capitals `cap` px high */
const capFont = (c, weight, fam, cap) => { c.font = `${weight} 200px ${fam}`; const a = c.measureText("H").actualBoundingBoxAscent || 146; return (200 * cap) / a; };
const text = (c, s, x, y, { weight = 400, fam = FIGURE, cap = 40, color = "#111", align = "center", track = 0, sx = 1 } = {}) => {
  const px = capFont(c, weight, fam, cap);
  c.save(); c.translate(x, y); c.scale(sx, 1);
  c.font = `${weight} ${px}px ${fam}`; c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic";
  if ("letterSpacing" in c) c.letterSpacing = `${track}px`;
  c.fillText(s, align === "center" ? track / 2 : 0, 0);
  const m = c.measureText(s).width * sx;
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.restore();
  return m;
};

// ── the calendar page (0.19 × 0.235 m): 1000 × 1236 units ─────────────────────────────────────────────────────────────────────
export const PAGE = { w: 0.19, h: 0.235, holeX: 0.055 };
const WEEK = [["MON", 8], ["TUE", 9], ["WED", 10], ["THU", 11], ["FRI", 12], ["SAT", 13], ["SUN", 14]];
export const calPage = (dow, day, big = false) => canvasTex(`b45_cal2_${day}_${big ? 2 : 1}`, big ? 2048 : 1024, big ? 2532 : 1266, (c, w, h) => {
  const u = w / 1000, INK = "#0B2547", BLUE = "#0B4EA8";
  c.fillStyle = "#F4F0E2"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "120,110,80" : "255,255,250"},${0.02 + rnd(i + 1) * 0.04})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1.4 * u, 1.4 * u); }
  // the band with the weekday; the two punched holes the rings pass through
  const g = c.createLinearGradient(0, 0, 0, 215 * u); g.addColorStop(0, "#0A4596"); g.addColorStop(1, BLUE);
  c.fillStyle = g; c.fillRect(0, 0, w, 215 * u);
  c.fillStyle = "#083A80"; c.fillRect(0, 209 * u, w, 6 * u);
  for (const s of [-1, 1]) {
    const hx = (0.5 + (s * PAGE.holeX) / PAGE.w) * w, hy = 52 * u;
    c.fillStyle = "#06244F"; c.beginPath(); c.arc(hx, hy, 23 * u, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "rgba(255,255,255,0.35)"; c.lineWidth = 3 * u; c.beginPath(); c.arc(hx, hy, 29 * u, 0, Math.PI * 2); c.stroke();
  }
  text(c, dow, w / 2, 182 * u, { weight: 800, fam: BODY, cap: 92 * u, color: "#FFFFFF", track: 26 * u });
  // the month, the day, the year
  text(c, "JUNE", w / 2, 462 * u, { cap: 206 * u, color: INK, track: 30 * u });
  text(c, String(day), w / 2, 925 * u, { cap: 430 * u, color: INK, track: 4 * u });
  const yw = text(c, "2026", w / 2, 1072 * u, { cap: 92 * u, color: BLUE, track: 22 * u });
  c.fillStyle = INK;
  for (const s of [-1, 1]) { c.fillRect(w / 2 + s * (yw / 2 + 40 * u) - (s < 0 ? 250 * u : 0), 1022 * u, 250 * u, 5 * u); c.fillRect(w / 2 + s * (yw / 2 + 40 * u) - (s < 0 ? 250 * u : 0), 1038 * u, 250 * u, 2 * u); }
  // the week strip: 8–14 June 2026, the day ringed in the band's blue
  const y0 = 1118 * u, cw = (w - 60 * u) / 7;
  c.fillStyle = INK; c.fillRect(30 * u, y0 - 8 * u, w - 60 * u, 3 * u);
  WEEK.forEach(([d, n], i) => {
    const cx = 30 * u + (i + 0.5) * cw, on = n === day;
    if (on) { c.fillStyle = BLUE; c.fillRect(cx - cw / 2 + 5 * u, y0 + 2 * u, cw - 10 * u, 98 * u); }
    text(c, d, cx, y0 + 36 * u, { weight: 700, fam: BODY, cap: 20 * u, color: on ? "#FFFFFF" : "#5A6A84", track: 3 * u });
    text(c, String(n), cx, y0 + 86 * u, { cap: 36 * u, color: on ? "#FFFFFF" : INK });
  });
  // a soft shade toward the binding and the foot (the pad is never perfectly flat)
  const s = c.createLinearGradient(0, 0, 0, h); s.addColorStop(0, "rgba(0,10,30,0.10)"); s.addColorStop(0.08, "rgba(0,0,0,0)"); s.addColorStop(0.94, "rgba(0,0,0,0)"); s.addColorStop(1, "rgba(30,25,10,0.10)");
  c.fillStyle = s; c.fillRect(0, 0, w, h);
});
export const padEdge = () => canvasTex("b45_padedge", 256, 256, (c, w, h) => {
  c.fillStyle = "#E6E0CC"; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 2) { c.fillStyle = `rgba(110,100,70,${0.12 + 0.3 * rnd(x * 1.7)})`; c.fillRect(x, 0, 1, h); }
});
export const leatherTex = () => canvasTex("b45_leather", 512, 512, (c, w, h) => {
  c.fillStyle = "#0E2A57"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 16000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.55 ? "0,6,20" : "90,130,200"},${0.04 + rnd(i + 1) * 0.08})`; c.beginPath(); c.arc(rnd(i + 2) * w, rnd(i + 3) * h, 0.8 + rnd(i + 4) * 2.2, 0, 6.3); c.fill(); }
});

// ── the split-flap characters ─────────────────────────────────────────────────────────────────────────────────────────────────
export const GL = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$.:,-";
export const ATL = { cols: 7, rows: 6 };
/** fw × fh = the flap face in metres; ink = the character colour; squeeze = extra condensing (1 = Anton's own width, fitted to the flap) */
export const flapAtlas = (key, fw, fh, ink, squeeze = 1, capK = 0.76) => canvasTex(`b45_flap_${key}`, 2048, 2048, (c, W, H) => {
  const cw = W / ATL.cols, ch = H / ATL.rows;
  c.fillStyle = "#0A111C"; c.fillRect(0, 0, W, H);
  c.font = `400 200px ${FIGURE}`; const capPx = c.measureText("H").actualBoundingBoxAscent || 146;
  const capT = capK * ch, sy = capT / capPx, sxNat = (sy * (cw / fw)) / (ch / fh);
  for (let i = 0; i < GL.length; i++) {
    const x0 = (i % ATL.cols) * cw, y0 = Math.floor(i / ATL.cols) * ch;
    // the flap's face: a satin navy-black card, a hair lighter above the split
    const g = c.createLinearGradient(0, y0, 0, y0 + ch);
    g.addColorStop(0, "#18233A"); g.addColorStop(0.497, "#111B2E"); g.addColorStop(0.503, "#141F35"); g.addColorStop(1, "#0C1424");
    c.fillStyle = g; c.fillRect(x0, y0, cw, ch);
    const k = GL[i];
    if (k !== " ") {
      c.save(); c.beginPath(); c.rect(x0 + 3, y0 + 3, cw - 6, ch - 6); c.clip();
      c.font = `400 200px ${FIGURE}`;
      const gw = c.measureText(k).width; let sx = sxNat * squeeze; if (gw * sx > 0.86 * cw) sx = (0.86 * cw) / gw;
      c.translate(x0 + cw / 2, y0 + ch / 2 + capT / 2); c.scale(sx, sy);
      c.fillStyle = ink; c.textAlign = "center"; c.textBaseline = "alphabetic"; c.fillText(k, 0, 0);
      c.restore();
    }
    // the card's edges (a soft dark rim) and the two hinge notches at the split
    c.fillStyle = "rgba(0,0,0,0.42)"; c.fillRect(x0, y0, 3, ch); c.fillRect(x0 + cw - 3, y0, 3, ch); c.fillRect(x0, y0, cw, 3); c.fillRect(x0, y0 + ch - 3, cw, 3);
    c.fillStyle = "#05090F"; c.fillRect(x0, y0 + ch / 2 - 9, 0.07 * cw, 18); c.fillRect(x0 + 0.93 * cw, y0 + ch / 2 - 9, 0.07 * cw, 18);
    c.fillStyle = "rgba(170,200,255,0.10)"; c.fillRect(x0 + 3, y0 + 3, cw - 6, 2);
  }
});

// ── brass, engraved ───────────────────────────────────────────────────────────────────────────────────────────────────────────
const brassGround = (c, w, h, seed = 1) => {
  c.fillStyle = "#D2AC55"; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 1) { c.fillStyle = `rgba(${rnd(y * 3.1 + seed) < 0.5 ? "90,62,14" : "255,236,170"},${0.03 + rnd(y * 1.3 + seed) * 0.07})`; c.fillRect(0, y, w, 1); }
};
const engrave = (c, s, x, y, o) => {      // the cut (dark) with its lit lower lip
  const d = Math.max(1.5, (o.cap ?? 40) * 0.035);
  text(c, s, x + d, y + d, { ...o, color: "rgba(255,240,190,0.55)" });
  return text(c, s, x, y, { ...o, color: "#2A1B06" });
};
export const bellBand = () => canvasTex("b45_bellband3", 4096, 256, (c, w, h) => {
  brassGround(c, w, h, 7);
  c.fillStyle = "#2A1B06"; c.fillRect(0, 22, w, 6); c.fillRect(0, h - 28, w, 6);
  engrave(c, "THE EXCHANGE", w * 0.25, h / 2 + 56, { fam: SERIF, weight: 700, cap: 112, track: 30 });
  engrave(c, "OPENING BELL", w * 0.75, h / 2 + 56, { fam: SERIF, weight: 700, cap: 112, track: 30 });
  // ★ upgrade: the two phrases are parted by an engraved double rule (v1's diamonds could read as the banned dot separator)
  for (const x of [w * 0.5, 4, w - 4]) { c.fillStyle = "#2A1B06"; c.fillRect(x - 9, 60, 5, h - 120); c.fillRect(x + 4, 60, 5, h - 120); }
});
/** the width `s` would set at these options (nothing is drawn) */
const measure = (c, s, { weight = 400, fam = FIGURE, cap = 40, track = 0, sx = 1 } = {}) => {
  const px = capFont(c, weight, fam, cap); c.font = `${weight} ${px}px ${fam}`;
  if ("letterSpacing" in c) c.letterSpacing = `${track}px`;
  const m = c.measureText(s).width * sx;
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  return m;
};
/** engrave `s` centred on x, condensed just enough to stay inside `maxW` */
const engraveFit = (c, s, x, y, o, maxW) => { const m = measure(c, s, o); return engrave(c, s, x, y, m > maxW ? { ...o, sx: (o.sx ?? 1) * (maxW / m) } : o); };
const plateBorder = (c, w, h, a = 22, b = 38) => { c.strokeStyle = "#2A1B06"; c.lineWidth = 7; c.strokeRect(a, a, w - 2 * a, h - 2 * a); c.lineWidth = 2.5; c.strokeRect(b, b, w - 2 * b, h - 2 * b); };
/** ★ upgrade — the board's header plate (1.56 × 0.125 m): NET WORTH OF ELON MUSK, caps 0.06 m (v1: 0.032 m), no ornaments that could read as dots */
export const headPlate = () => canvasTex("b45_head1", 2048, 164, (c, w, h) => {
  brassGround(c, w, h, 3);
  plateBorder(c, w, h, 12, 22);
  engraveFit(c, "NET WORTH OF ELON MUSK", w / 2, h / 2 + 40, { fam: SERIF, weight: 700, cap: 80, track: 6 }, w - 120);
});
/** ★ upgrade — the cresting's date plate (0.84 × 0.15 m): JUNE 12, 2026 between two engraved rules, caps 0.055 m */
export const crestPlate = () => canvasTex("b45_crest5", 2048, 366, (c, w, h) => {
  brassGround(c, w, h, 9);
  plateBorder(c, w, h, 22, 38);
  engraveFit(c, "JUNE 12, 2026", w / 2, h / 2 + 67, { fam: SERIF, weight: 700, cap: 134, track: 14 }, w - 170);
});
/** ★ upgrade — the divider rail between the two sections (1.5 × 0.17 m): one engraved line in the board's own display face, caps 0.075 m
 *  (v1: 0.041 m); the two halves are parted by a gap and a fine double rule — no diamond, no dot */
export const railPlate = () => canvasTex("b45_rail3", 2048, 232, (c, w, h) => {
  brassGround(c, w, h, 5);
  plateBorder(c, w, h, 12, 22);
  const o = { fam: FIGURE, weight: 400, cap: 102, track: 7 }, A = "FIRST TRADE $150", B = "CLOSE $160.95", gap = 150;
  let wa = measure(c, A, o), wb = measure(c, B, o), k = Math.min(1, (w - 150 - gap) / (wa + wb));
  const oo = { ...o, sx: k }; wa *= k; wb *= k;
  const x0 = (w - (wa + gap + wb)) / 2, y = h / 2 + 51;
  engrave(c, A, x0 + wa / 2, y, oo); engrave(c, B, x0 + wa + gap + wb / 2, y, oo);
  const xr = x0 + wa + gap / 2; c.fillStyle = "#2A1B06"; c.fillRect(xr - 7, 58, 4, h - 116); c.fillRect(xr + 3, 58, 4, h - 116);
  c.fillStyle = "rgba(255,240,190,0.5)"; c.fillRect(xr - 3, 60, 1.5, h - 118); c.fillRect(xr + 7, 60, 1.5, h - 118);
});
export const brushed = () => canvasTex("b45_brushed", 512, 512, (c, w, h) => brassGround(c, w, h, 11));

// ── the hall ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
/** steel-blue panelling: one raised panel per tile (1.5 m wide × 1.3 m tall), stiles, rails, a bevelled field */
export const wallTex = () => canvasTex("b45_wall", 1024, 888, (c, w, h) => {
  c.fillStyle = "#16345F"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 14000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,8,24" : "120,160,220"},${0.02 + rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  const b = 92, e = 30, x0 = b, y0 = b, x1 = w - b, y1 = h - b;
  c.fillStyle = "#1A3B6A"; c.fillRect(x0 + e, y0 + e, x1 - x0 - 2 * e, y1 - y0 - 2 * e);
  c.fillStyle = "rgba(170,205,255,0.16)"; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y0); c.lineTo(x1 - e, y0 + e); c.lineTo(x0 + e, y0 + e); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + e, y0 + e); c.lineTo(x0 + e, y1 - e); c.lineTo(x0, y1); c.closePath(); c.fill();
  c.fillStyle = "rgba(0,6,20,0.40)"; c.beginPath(); c.moveTo(x0, y1); c.lineTo(x1, y1); c.lineTo(x1 - e, y1 - e); c.lineTo(x0 + e, y1 - e); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x1, y0); c.lineTo(x1, y1); c.lineTo(x1 - e, y1 - e); c.lineTo(x1 - e, y0 + e); c.closePath(); c.fill();
  c.strokeStyle = "rgba(0,6,20,0.55)"; c.lineWidth = 4; c.strokeRect(x0, y0, x1 - x0, y1 - y0);
  c.strokeStyle = "rgba(170,205,255,0.10)"; c.lineWidth = 2; c.strokeRect(x0 - 7, y0 - 7, x1 - x0 + 14, y1 - y0 + 14);
});
/** the tall night window at the hall's far end: blue night through glazing bars, a pale horizon glow */
export const nightWindow = () => canvasTex("b45_night", 512, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0E2F62"); g.addColorStop(0.6, "#2B62AA"); g.addColorStop(1, "#5F93D2");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "#0A1E40"; for (let k = 1; k < 4; k++) c.fillRect((k * w) / 4 - 5, 0, 10, h); for (let k = 1; k < 7; k++) c.fillRect(0, (k * h) / 7 - 5, w, 10);
});
