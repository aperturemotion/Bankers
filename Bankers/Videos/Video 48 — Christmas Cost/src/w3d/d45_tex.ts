// @ts-nocheck
// ★ V45 builder D — THE TWO STOCKS: every printed / engraved surface and material texture of the private office (all through
//   kit.canvasTex: drawn with the loaded fonts, cached by key). Only FACTCHECK's words and figures are set; no "·", no logo art.
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { SERIF, SANS } from "./print_type";

const ANTON = `"Anton", "Liberation Sans Narrow", "Arial Narrow", sans-serif`;
const FIG = `"Figtree", "Liberation Sans", Arial, sans-serif`;
const lin = (t) => { t.colorSpace = THREE.NoColorSpace; return t; };
const _rep = new Map();
export const rep = (base, rx, ry, key) => {
  const k = key + "|" + rx + "|" + ry; if (_rep.has(k)) return _rep.get(k);
  const t = base.clone(); t.source = base.source; t.colorSpace = base.colorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; t.needsUpdate = true;
  _rep.set(k, t); return t;
};
const track = (c, px) => { if ("letterSpacing" in c) c.letterSpacing = px + "px"; };

// ── brushed brass ground + engraved (ink-filled) lettering ───────────────────────────────────────────────────────────────────
export const brushed = (c, w, h, seed = 1, base = "#C6A04E") => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < h * 1.6; i++) { c.fillStyle = `rgba(${rnd(i + seed) < 0.5 ? "70,48,14" : "255,238,186"},${0.03 + rnd(i * 3 + seed) * 0.08})`; c.fillRect(0, rnd(i * 7 + seed) * h, w, 0.6 + rnd(i * 5 + seed) * 1.4); }
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(255,240,200,0.10)"); g.addColorStop(0.5, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(40,24,4,0.14)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
};
/** engraved text: a pressed dark fill with a light lower lip (reads as cut into the metal) */
export const engrave = (c, s, x, y, px, { fam = ANTON, wgt = 400, align = "center", tr = 0, ink = "#1B1408", lip = "rgba(255,236,180,0.55)", maxW } = {}) => {
  c.font = `${wgt} ${px}px ${fam}`; c.textAlign = align; c.textBaseline = "alphabetic"; track(c, tr);
  const d = Math.max(1, px * 0.018);
  c.fillStyle = lip; maxW ? c.fillText(s, x + d, y + d, maxW) : c.fillText(s, x + d, y + d);
  c.fillStyle = ink; maxW ? c.fillText(s, x, y, maxW) : c.fillText(s, x, y);
  const m = c.measureText(s).width; track(c, 0); return m;
};
const plateBorder = (c, w, h, ins, col = "#2A1E0A") => {
  c.strokeStyle = "rgba(255,236,180,0.5)"; c.lineWidth = ins * 0.14; c.strokeRect(ins + 2, ins + 2, w - 2 * ins, h - 2 * ins);
  c.strokeStyle = col; c.lineWidth = ins * 0.16; c.strokeRect(ins, ins, w - 2 * ins, h - 2 * ins);
  c.lineWidth = ins * 0.06; c.strokeRect(ins * 1.5, ins * 1.5, w - 3 * ins, h - 3 * ins);
};
/** a generic engraved brass plate. lines: [{ s, px, y (0…1), fam?, tr?, wgt? }]. kind "face" (colour), "lit" (white letters on black: the emissive map) */
export const plateTex = (key, pw, ph, lines, kind = "face", opt = {}) => canvasTex(`d45_plate_${key}_${kind}`, pw, ph, (c, w, h) => {
  if (kind === "lit") {
    c.fillStyle = "#000"; c.fillRect(0, 0, w, h);
    for (const L of lines) { if (L.nolit) continue; c.font = `${L.wgt ?? 400} ${L.px}px ${L.fam ?? ANTON}`; c.textAlign = "center"; c.textBaseline = "alphabetic"; track(c, L.tr ?? 0); c.fillStyle = "#fff"; c.fillText(L.s, w * (L.x ?? 0.5), h * L.y, L.maxW); track(c, 0); }
    return;
  }
  brushed(c, w, h, key.length * 7 + 3, opt.base);
  plateBorder(c, w, h, opt.ins ?? Math.round(h * 0.06));
  for (const L of lines) engrave(c, L.s, w * (L.x ?? 0.5), h * L.y, L.px, { fam: L.fam ?? ANTON, tr: L.tr ?? 0, wgt: L.wgt ?? 400, maxW: L.maxW });
  if (opt.rules) for (const y of opt.rules) { c.fillStyle = "#2A1E0A"; c.fillRect(w * 0.2, h * y, w * 0.6, Math.max(2, h * 0.006)); }
});

// ── the dial faces ───────────────────────────────────────────────────────────────────────────────────────────────────────────
// text set along a circle: angle 0 = 12 o'clock, clockwise positive; `inside` flips it to read along the bottom of a circle
const arcText = (c, s, cx, cy, r, mid, px, { fam = SERIF, wgt = 700, sp = 1.0, color = "#14213A", inside = false } = {}) => {
  c.font = `${wgt} ${px}px ${fam}`; c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "alphabetic";
  const ws = [...s].map((ch) => c.measureText(ch).width * sp + px * 0.06), tot = ws.reduce((a, b) => a + b, 0);
  if (inside) {            // along the bottom, upright: left to right, the letters' heads toward the centre
    const R = r + px * 0.7; let a = mid + tot / 2 / R;
    [...s].forEach((ch, i) => { const aa = a - ws[i] / 2 / R; c.save(); c.translate(cx + R * Math.sin(aa), cy - R * Math.cos(aa)); c.rotate(aa - Math.PI); c.fillText(ch, 0, 0); c.restore(); a -= ws[i] / R; });
    return;
  }
  let a = mid - tot / 2 / r;
  [...s].forEach((ch, i) => { const aa = a + ws[i] / 2 / r; c.save(); c.translate(cx + r * Math.sin(aa), cy - r * Math.cos(aa)); c.rotate(aa); c.fillText(ch, 0, 0); c.restore(); a += ws[i] / r; });
};
export const ARC = 60 * Math.PI / 180;        // the price dials: ±60° about 12 o'clock
export const ARC_T = 62 * Math.PI / 180;      // the TOTAL gauge
const enamelFace = (c, w, h, seed) => {
  const g = c.createRadialGradient(w * 0.42, h * 0.36, w * 0.05, w / 2, h / 2, w * 0.56);
  g.addColorStop(0, "#FBF8EC"); g.addColorStop(0.7, "#F1ECDA"); g.addColorStop(1, "#DDD5BC");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(90,80,50,${0.015 + rnd(i + seed) * 0.03})`; c.fillRect(rnd(i * 3 + seed) * w, rnd(i * 7 + seed) * h, 1.5, 1.5); }
};
const ticks = (c, cx, cy, r0, arc, n, major, col = "#14213A") => {
  for (let i = 0; i <= n; i++) {
    const a = -arc + (2 * arc * i) / n, big = i % major === 0, mid = i % (major / 2) === 0;
    const L = big ? r0 * 0.105 : mid ? r0 * 0.07 : r0 * 0.045;
    c.strokeStyle = col; c.lineWidth = big ? r0 * 0.012 : r0 * 0.006; c.beginPath();
    c.moveTo(cx + r0 * Math.sin(a), cy - r0 * Math.cos(a)); c.lineTo(cx + (r0 - L) * Math.sin(a), cy - (r0 - L) * Math.cos(a)); c.stroke();
  }
  c.lineWidth = r0 * 0.008; c.beginPath(); c.arc(cx, cy, r0, -Math.PI / 2 - arc, -Math.PI / 2 + arc); c.stroke();
  c.lineWidth = r0 * 0.004; c.beginPath(); c.arc(cx, cy, r0 * 1.03, -Math.PI / 2 - arc, -Math.PI / 2 + arc); c.stroke();
};
/** a price dial (the two platform scales): LOWER — SHARE PRICE — HIGHER, fine ticks, no numbers, the maker's line.
 *  ★ upgrade (v1 defect: the needle rested over SHARE PRICE): the needle's sweep (the upper sector out to the tick ring, r ≤ 0.69 R) and
 *  its tail's (the lower sector, r ≤ 0.32 R) carry NO lettering — the legend runs round the OUTSIDE of the tick ring, the exchange line
 *  sits below the tail's reach. */
export const DIAL_TICK = 0.69;                 // the tick ring's radius / R (the needle's tip stops just inside it)
export const dialTex = (co) => canvasTex("d45_dial2_" + co, 1024, 1024, (c, w, h) => {
  const cx = w / 2, cy = h / 2, R = w / 2;
  enamelFace(c, w, h, co === "tesla" ? 31 : 7);
  c.strokeStyle = "#14213A"; c.lineWidth = 5; c.beginPath(); c.arc(cx, cy, R * 0.955, 0, 6.3); c.stroke(); c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, R * 0.93, 0, 6.3); c.stroke();
  // the half of the arc above the middle is tinted (HIGHER), hatched fine
  c.save(); c.beginPath(); c.arc(cx, cy, R * DIAL_TICK, -Math.PI / 2, -Math.PI / 2 + ARC); c.arc(cx, cy, R * (DIAL_TICK - 0.075), -Math.PI / 2 + ARC, -Math.PI / 2, true); c.closePath(); c.fillStyle = "rgba(0,93,200,0.16)"; c.fill(); c.restore();
  ticks(c, cx, cy, R * DIAL_TICK, ARC, 60, 10);
  arcText(c, "LOWER", cx, cy, R * 0.745, -ARC * 0.9, 74, { fam: ANTON, wgt: 400, sp: 1.12 });
  arcText(c, "SHARE PRICE", cx, cy, R * 0.745, 0, 78, { fam: ANTON, wgt: 400, sp: 1.1 });
  arcText(c, "HIGHER", cx, cy, R * 0.745, ARC * 0.9, 74, { fam: ANTON, wgt: 400, sp: 1.12 });
  // the arrows of the scale's sense, at the two ends of the arc
  for (const s of [-1, 1]) { const a = s * ARC * 1.13, r = R * (DIAL_TICK - 0.04); c.save(); c.translate(cx + r * Math.sin(a), cy - r * Math.cos(a)); c.rotate(a); c.fillStyle = "#1B4F8F"; c.beginPath(); c.moveTo(s * 22, 0); c.lineTo(-s * 8, -13); c.lineTo(-s * 8, 13); c.closePath(); c.fill(); c.restore(); }
  // below the tail's reach: the exchange line between two rules, the maker's line round the foot
  c.textAlign = "center"; c.fillStyle = "#1B4F8F"; c.fillRect(cx - 150, cy + R * 0.40, 300, 4);
  c.font = `400 58px ${ANTON}`; c.fillStyle = "#14213A"; track(c, 6); c.fillText(co === "tesla" ? "NASDAQ: TSLA" : "NASDAQ: SPCX", cx + 3, cy + R * 0.545); track(c, 0);
  c.fillStyle = "#1B4F8F"; c.fillRect(cx - 110, cy + R * 0.585, 220, 3);
  arcText(c, "THE EXCHANGE  PLATFORM SCALE", cx, cy, R * 0.865, Math.PI, 26, { fam: SERIF, wgt: 700, sp: 1.25, inside: true });
});
/** the TOTAL gauge: TOTAL FORTUNE, one engraved mark — $1 TRILLION — at the top of its arc.
 *  ★ upgrade (v1 defect: the needle rested over $1 TRILLION): the mark's legend now sits OUTSIDE the tick ring, over the mark, where the
 *  needle (tip at 0.69 R) never reaches; TOTAL FORTUNE stays below the tail's reach. */
export const TOT_TICK = 0.70;
export const totalTex = () => canvasTex("d45_total3", 2048, 2048, (c, w, h) => {
  const cx = w / 2, cy = h / 2, R = w / 2;
  enamelFace(c, w, h, 53);
  c.strokeStyle = "#14213A"; c.lineWidth = 10; c.beginPath(); c.arc(cx, cy, R * 0.955, 0, 6.3); c.stroke(); c.lineWidth = 4; c.beginPath(); c.arc(cx, cy, R * 0.93, 0, 6.3); c.stroke();
  // the band above the mark (where a trillionaire lives) is tinted in the logo blue
  c.save(); c.beginPath(); c.arc(cx, cy, R * TOT_TICK, -Math.PI / 2, -Math.PI / 2 + ARC_T); c.arc(cx, cy, R * (TOT_TICK - 0.1), -Math.PI / 2 + ARC_T, -Math.PI / 2, true); c.closePath(); c.fillStyle = "rgba(0,93,200,0.22)"; c.fill(); c.restore();
  ticks(c, cx, cy, R * TOT_TICK, ARC_T, 62, 10);
  // THE MARK: a heavy line through the arc at 12 o'clock, a diamond on its head
  c.fillStyle = "#0B3F8A"; c.fillRect(cx - 9, cy - R * (TOT_TICK + 0.035), 18, R * 0.2);
  c.beginPath(); c.moveTo(cx, cy - R * (TOT_TICK + 0.062)); c.lineTo(cx + 24, cy - R * (TOT_TICK + 0.032)); c.lineTo(cx, cy - R * (TOT_TICK + 0.002)); c.lineTo(cx - 24, cy - R * (TOT_TICK + 0.032)); c.closePath(); c.fill();
  // (the mark's name is the engraved, lit plaque standing over the gauge — d45_parts TotalGauge — whose pointer comes down onto this diamond)
  for (const sg of [-1, 1]) { c.fillStyle = "#0B3F8A"; c.beginPath(); c.arc(cx + sg * 52, cy - R * (TOT_TICK + 0.032), 9, 0, 6.3); c.fill(); }
  arcText(c, "LOWER", cx, cy, R * 0.775, -ARC_T * 0.93, 88, { fam: ANTON, wgt: 400, sp: 1.14 });
  arcText(c, "HIGHER", cx, cy, R * 0.775, ARC_T * 0.93, 88, { fam: ANTON, wgt: 400, sp: 1.14 });
  c.textAlign = "center"; c.font = `400 168px ${ANTON}`; c.fillStyle = "#14213A"; track(c, 10); c.fillText("TOTAL FORTUNE", cx + 5, cy + R * 0.52); track(c, 0);
  c.fillStyle = "#14213A"; c.fillRect(cx - 440, cy + R * 0.575, 880, 5); c.fillRect(cx - 440, cy + R * 0.595, 880, 2);
  c.font = `700 52px ${SERIF}`; track(c, 8); c.fillText("SPACEX  +  TESLA", cx + 4, cy + R * 0.685); track(c, 0);
  arcText(c, "THE EXCHANGE  TOTALISING GAUGE", cx, cy, R * 0.865, Math.PI, 44, { fam: SERIF, wgt: 700, sp: 1.25, inside: true });
});

// ── the tally's enamel numerals ──────────────────────────────────────────────────────────────────────────────────────────────
// ★ integrator: each tile is one DAY — "OCT" over 5 / 6 / 7 (the three sessions he was above $1 trillion). v1.5's bare 1 · 2 · 3 read as
//   "123 DAYS" once all three were up.
export const tallyNumTex = (n) => canvasTex("d45_tallyday_" + n, 256, 320, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#FBF8EC"); g.addColorStop(1, "#E6DFC8"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "#0B3F8A"; c.fillRect(0, 0, w, 84);
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.font = `400 64px ${ANTON}`; c.fillStyle = "#FBF8EC"; if ("letterSpacing" in c) c.letterSpacing = "10px"; c.fillText("OCT", w / 2 + 5, 66); if ("letterSpacing" in c) c.letterSpacing = "0px";
  const d = String(4 + n);
  c.font = `400 250px ${ANTON}`; c.fillStyle = "#0B3F8A";
  const mt = c.measureText(d), asc = mt.actualBoundingBoxAscent || 185;              // set by the glyph's own height: centred under the band
  c.fillText(d, w / 2, 84 + (h - 84) / 2 + asc / 2);
  c.strokeStyle = "rgba(20,33,58,0.35)"; c.lineWidth = 4; c.strokeRect(5, 5, w - 10, h - 10);
});
export const tallyBlankTex = () => canvasTex("d45_tally_blank", 256, 320, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#16386E"); g.addColorStop(1, "#0C2450"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = "rgba(201,165,90,0.8)"; c.lineWidth = 5; c.strokeRect(14, 14, w - 28, h - 28); c.lineWidth = 2; c.strokeRect(26, 26, w - 52, h - 52);
  c.fillStyle = "rgba(201,165,90,0.85)"; c.beginPath(); c.moveTo(w / 2, h / 2 - 26); c.lineTo(w / 2 + 18, h / 2); c.lineTo(w / 2, h / 2 + 26); c.lineTo(w / 2 - 18, h / 2); c.closePath(); c.fill();
});
export const smokeTex = () => canvasTex("d45_smoke", 128, 128, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, "rgba(255,255,255,0.9)"); g.addColorStop(0.4, "rgba(255,255,255,0.4)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
});
export const FONTS = { ANTON, FIG, SERIF };

// ── the flip calendar's pages ────────────────────────────────────────────────────────────────────────────────────────────────
const MONTHS = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
const DAYS = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
export const PAGE = { w: 0.165, h: 0.1934, px: [768, 900], hole: 44 / 900 };
/** one page: WEEKDAY / the month band / the day, huge / 2026 */
export const pageTex = (m, d) => canvasTex(`d45_page_${m}_${d}`, PAGE.px[0], PAGE.px[1], (c, w, h) => {
  c.fillStyle = "#F4F0E2"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(90,80,50,${0.012 + rnd(i + d) * 0.03})`; c.fillRect(rnd(i * 3 + d) * w, rnd(i * 7 + m) * h, 1.6, 1.6); }
  // the two punched holes the rings pass through
  for (const x of [w * 0.2, w * 0.8]) { c.fillStyle = "#3B3524"; c.beginPath(); c.ellipse(x, 44, 22, 17, 0, 0, 6.3); c.fill(); c.strokeStyle = "rgba(0,0,0,0.25)"; c.lineWidth = 3; c.stroke(); }
  const wd = DAYS[new Date(Date.UTC(2026, m, d)).getUTCDay()];
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.font = `800 58px ${FIG}`; c.fillStyle = "#14213A"; track(c, 9); c.fillText(wd, w / 2 + 4, 144); track(c, 0);
  c.fillStyle = "#0B3F8A"; c.fillRect(46, 166, w - 92, 140);
  c.font = `400 122px ${ANTON}`; c.fillStyle = "#F6F2E4"; track(c, 6); c.fillText(MONTHS[m], w / 2 + 3, 284, w - 130); track(c, 0);
  c.font = `400 520px ${ANTON}`; c.fillStyle = "#101B30"; c.fillText(String(d), w / 2, 756);
  c.fillStyle = "#0B3F8A"; c.fillRect(46, 788, w - 92, 5);
  c.font = `700 60px ${SERIF}`; c.fillStyle = "#14213A"; track(c, 14); c.fillText("2026", w / 2 + 7, 860); track(c, 0);
  c.strokeStyle = "rgba(20,33,58,0.4)"; c.lineWidth = 3; c.strokeRect(22, 86, w - 44, h - 108);
});
export const pageBackTex = () => canvasTex("d45_pageback", 256, 300, (c, w, h) => {
  c.fillStyle = "#ECE7D6"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(90,80,50,${0.015 + rnd(i) * 0.03})`; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 1.6, 1.6); }
});
export const pageEdgeTex = () => canvasTex("d45_pageedge", 64, 256, (c, w, h) => {
  c.fillStyle = "#E9E3D0"; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 2) { c.fillStyle = `rgba(110,100,70,${0.15 + rnd(x) * 0.3})`; c.fillRect(x, 0, 1, h); }
});

// ── the candle clock's engraved scale: OPEN (top) … CLOSE (bottom) ──────────────────────────────────────────────────────────
export const SCALE_PX = [420, 2048];
export const scaleTex = () => canvasTex("d45_cscale", SCALE_PX[0], SCALE_PX[1], (c, w, h) => {
  brushed(c, w, h, 11);
  c.strokeStyle = "#2A1E0A"; c.lineWidth = 7; c.strokeRect(16, 16, w - 32, h - 32); c.lineWidth = 2.5; c.strokeRect(30, 30, w - 60, h - 60);
  const y0 = 250, y1 = h - 250, n = 48;                    // OPEN's line at y0, CLOSE's at y1 (the geometry uses the same fractions)
  for (let i = 0; i <= n; i++) {
    const y = y0 + ((y1 - y0) * i) / n, big = i % 12 === 0, mid = i % 6 === 0;
    c.fillStyle = "#1B1408"; c.fillRect(46, y - (big ? 4 : 2), big ? w * 0.56 : mid ? w * 0.36 : w * 0.22, big ? 8 : 4);
    c.fillStyle = "rgba(255,236,180,0.5)"; c.fillRect(46, y + (big ? 4 : 2), big ? w * 0.56 : mid ? w * 0.36 : w * 0.22, 2);
  }
  engrave(c, "OPEN", w / 2 + 4, 196, 132, { tr: 8 });
  engrave(c, "CLOSE", w / 2 + 4, h - 96, 132, { tr: 6 });
});
export const SCALE_FR = [250 / 2048, (2048 - 250) / 2048];   // the OPEN and CLOSE lines as fractions down the strip

// ── material textures ────────────────────────────────────────────────────────────────────────────────────────────────────────
export const walnut = (seed = 3) => canvasTex("d45_walnut" + seed, 1024, 512, (c, w, h) => {
  c.fillStyle = "#3E2415"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 22; i++) { const y = rnd(i * 7 + seed) * h, bw = 12 + rnd(i * 3 + seed) * 50; const g = c.createLinearGradient(0, y - bw, 0, y + bw); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.5, rnd(i + seed * 3) < 0.5 ? "#1A0D06" : "#6E4428"); g.addColorStop(1, "rgba(0,0,0,0)"); c.globalAlpha = 0.2 + rnd(i * 5) * 0.2; c.fillStyle = g; c.fillRect(0, y - bw, w, bw * 2); }
  c.globalAlpha = 1;
  for (let i = 0; i < 300; i++) { const y0 = rnd(i * 3 + seed) * h, a = 2 + rnd(i + seed) * 6, per = 200 + rnd(i * 7 + seed) * 500, ph = rnd(i * 11 + seed) * 6; c.strokeStyle = "#160B05"; c.globalAlpha = 0.07 + rnd(i * 5 + seed) * 0.2; c.lineWidth = 0.5 + rnd(i * 13 + seed) * 1.6; c.beginPath(); for (let x = 0; x <= w; x += 8) { const y = y0 + a * Math.sin(x / per * 6.283 + ph) + 1.5 * Math.sin(x / 37 + i); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
  c.globalAlpha = 1;
  for (let i = 0; i < 7000; i++) { c.fillStyle = `rgba(${rnd(i + seed) < 0.6 ? "18,9,3" : "255,225,190"},${0.03 + rnd(i + 2) * 0.05})`; c.fillRect(rnd(i + 3 + seed) * w, rnd(i + 5) * h, 2 + rnd(i) * 7, 1); }
});
/** the desk's ONE navy leather inlay with its gilt tooling (a double fillet, a roulette of dots, corner fleurons) — one mesh, no seams */
// ★ upgrade: the desk is a deep library table now (its top runs on toward the lens and is the foot of every framing) — the inlay with it
export const INLAY = { w: 1.72, d: 2.235, px: [2048, 2662] };
const tooling = (c, w, h, col, wid = 1) => {
  const mm = w / (INLAY.w * 1000); c.strokeStyle = col; c.fillStyle = col;
  for (const [ins, lw] of [[22, 3.2], [29, 1.4]]) { const i = ins * mm; c.lineWidth = lw * mm * wid; c.strokeRect(i, i, w - 2 * i, h - 2 * i); }
  const r = 36 * mm;
  for (let x = r; x <= w - r; x += 5 * mm) { c.beginPath(); c.arc(x, r, 0.9 * mm * wid, 0, 6.3); c.fill(); c.beginPath(); c.arc(x, h - r, 0.9 * mm * wid, 0, 6.3); c.fill(); }
  for (let y = r; y <= h - r; y += 5 * mm) { c.beginPath(); c.arc(r, y, 0.9 * mm * wid, 0, 6.3); c.fill(); c.beginPath(); c.arc(w - r, y, 0.9 * mm * wid, 0, 6.3); c.fill(); }
  for (const [sx, sy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const X = sx ? w - 50 * mm : 50 * mm, Y = sy ? h - 50 * mm : 50 * mm; c.lineWidth = 1.4 * mm * wid; for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2; c.beginPath(); c.arc(X + Math.cos(a) * 4.2 * mm, Y + Math.sin(a) * 4.2 * mm, 4.2 * mm, 0, 6.3); c.stroke(); } c.beginPath(); c.arc(X, Y, 1.6 * mm, 0, 6.3); c.fill(); }
};
const pebble = (c, w, h, n, light, dark) => { for (let i = 0; i < n; i++) { const x = rnd(i * 3 + 1) * w, y = rnd(i * 7 + 2) * h; c.fillStyle = rnd(i) < 0.5 ? dark : light; c.beginPath(); c.arc(x, y, 0.8 + rnd(i + 9) * 1.7, 0, 6.3); c.fill(); } };
export const inlayTex = () => canvasTex("d45_inlay2", INLAY.px[0], INLAY.px[1], (c, w, h) => {
  c.fillStyle = "#12284E"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 220; i++) { const x = rnd(i * 3 + 7) * w, y = rnd(i * 5 + 1) * h, r = 80 + rnd(i) * 300; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rnd(i + 2) < 0.55 ? "rgba(0,0,0,0.13)" : "rgba(120,160,230,0.05)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
  pebble(c, w, h, 164000, "rgba(140,170,230,0.03)", "rgba(0,0,0,0.07)");
  c.globalAlpha = 0.3; c.translate(1.5, 1.5); tooling(c, w, h, "#050D1C"); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
  tooling(c, w, h, "#C9A55A");
});
export const inlayMR = () => lin(canvasTex("d45_inlaymr2", 1024, 1331, (c, w, h) => { c.fillStyle = "rgb(0,150,0)"; c.fillRect(0, 0, w, h); tooling(c, w, h, "rgb(0,70,255)", 1.5); }));
export const inlayBump = () => lin(canvasTex("d45_inlaybump2", 1024, 1331, (c, w, h) => { c.fillStyle = "#808080"; c.fillRect(0, 0, w, h); pebble(c, w, h, 50000, "rgba(255,255,255,0.22)", "rgba(0,0,0,0.22)"); tooling(c, w, h, "rgba(0,0,0,0.85)", 1.3); }));
export const leather = (key, base) => canvasTex("d45_leather_" + key, 512, 512, (c, w, h) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 24; i++) { const x = rnd(i * 3 + 7) * w, y = rnd(i * 5 + 1) * h, r = 50 + rnd(i) * 140; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rnd(i + 2) < 0.5 ? "rgba(0,0,0,0.16)" : "rgba(160,190,240,0.05)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
  pebble(c, w, h, 12000, "rgba(150,180,235,0.035)", "rgba(0,0,0,0.08)");
});
export const leatherBump = () => lin(canvasTex("d45_leatherbump", 256, 256, (c, w, h) => { c.fillStyle = "#808080"; c.fillRect(0, 0, w, h); pebble(c, w, h, 5000, "rgba(255,255,255,0.25)", "rgba(0,0,0,0.25)"); }));
/** steel-blue painted panelling (a faint brushed sheen) */
export const paint = () => canvasTex("d45_paint", 512, 512, (c, w, h) => {
  c.fillStyle = "#1B3D6E"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "170,200,250"},${0.015 + rnd(i + 1) * 0.035})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2 + rnd(i + 4) * 22, 1.5); }
});
/** the night through the tall window: deep blue, the city's lit windows far down in the haze */
export const nightTex = () => canvasTex("d45_night", 512, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#041532"); g.addColorStop(0.5, "#0A2C5C"); g.addColorStop(1, "#1A4C8C"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(200,220,255,${0.15 + rnd(i) * 0.4})`; c.fillRect(rnd(i * 3 + 1) * w, rnd(i * 7 + 2) * h * 0.5, 1.6, 1.6); }
  for (let b = 0; b < 14; b++) {
    const x = rnd(b * 7 + 1) * w, bw = 30 + rnd(b * 3) * 70, top = h * (0.55 + rnd(b * 5 + 2) * 0.3);
    c.fillStyle = `rgba(5,20,46,${0.55 + rnd(b) * 0.3})`; c.fillRect(x, top, bw, h - top);
    for (let yy = top + 8; yy < h; yy += 12) for (let xx = x + 5; xx < x + bw - 5; xx += 9) if (rnd(xx * 3 + yy * 7 + b) < 0.2) { c.fillStyle = rnd(xx + yy) < 0.6 ? "rgba(255,205,140,0.5)" : "rgba(170,205,255,0.5)"; c.fillRect(xx, yy, 4, 6); }
  }
  const hz = c.createLinearGradient(0, h * 0.45, 0, h); hz.addColorStop(0, "rgba(20,60,120,0)"); hz.addColorStop(1, "rgba(30,80,150,0.6)"); c.fillStyle = hz; c.fillRect(0, 0, w, h);
});
/** a deep navy wool rug with a woven Greek-key border */
export const rugTex = () => canvasTex("d45_rug", 1024, 768, (c, w, h) => {
  c.fillStyle = "#0E2148"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "110,150,220"},${0.04 + rnd(i + 1) * 0.07})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  c.strokeStyle = "#B8954E"; c.lineWidth = 5; c.strokeRect(34, 34, w - 68, h - 68); c.lineWidth = 2; c.strokeRect(74, 74, w - 148, h - 148);
  c.strokeStyle = "rgba(127,180,242,0.55)"; c.lineWidth = 3;
  const key = (x, y, s) => { c.beginPath(); c.moveTo(x, y + s); c.lineTo(x, y); c.lineTo(x + s, y); c.lineTo(x + s, y + s * 0.66); c.lineTo(x + s * 0.4, y + s * 0.66); c.lineTo(x + s * 0.4, y + s * 0.36); c.stroke(); };
  for (let x = 44; x < w - 60; x += 30) { key(x, 44, 22); key(x, h - 66, 22); }
  for (let y = 44; y < h - 60; y += 30) { key(44, y, 22); key(w - 66, y, 22); }
});
export const blob = () => canvasTex("d45_blob", 128, 128, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.45, "rgba(0,0,0,0.7)"); g.addColorStop(0.8, "rgba(0,0,0,0.18)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
});
export const softRect = () => canvasTex("d45_softrect", 256, 256, (c, w, h) => {
  c.shadowColor = "rgba(0,0,0,1)"; c.shadowBlur = 30; c.shadowOffsetX = 2000; c.fillStyle = "#000"; c.fillRect(48 - 2000, 48, w - 96, h - 96);
});
/** the lamp shade's pleated silk and the sconce shades */
export const shadeTex = () => canvasTex("d45_shade", 256, 128, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#FFE2B0"); g.addColorStop(1, "#FFC47A"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 8) { c.fillStyle = "rgba(120,70,20,0.16)"; c.fillRect(x, 0, 3, h); }
});
/** book spines for the credenza: cloth, raised bands, gilt rules (no titles of real books: plain gilt tooling and volume numerals) */
export const spineTex = (i) => canvasTex("d45_spine_" + i, 96, 512, (c, w, h) => {
  const cols = ["#0F2A52", "#13305E", "#0B2040", "#1B3D6E", "#22304A", "#0D2E4E"]; c.fillStyle = cols[i % cols.length]; c.fillRect(0, 0, w, h);
  for (let k = 0; k < 1500; k++) { c.fillStyle = `rgba(${rnd(k + i) < 0.5 ? "0,0,0" : "180,200,240"},${0.03 + rnd(k * 3 + i) * 0.05})`; c.fillRect(rnd(k * 5 + i) * w, rnd(k * 7 + i) * h, 2, 2); }
  c.fillStyle = "#C9A55A"; for (const y of [60, 70, 150, 330, 340, 440, 450]) c.fillRect(8, y, w - 16, 3);
  c.font = `700 44px ${SERIF}`; c.textAlign = "center"; c.fillText(["I", "II", "III", "IV", "V", "VI", "VII", "VIII"][i % 8], w / 2, 400);
  c.save(); c.translate(w / 2 + 12, 245); c.rotate(-Math.PI / 2); c.font = `700 30px ${SERIF}`; track(c, 4); c.fillText(["LEDGER", "MINUTES", "REGISTER", "ACCOUNTS"][i % 4], 0, 0); track(c, 0); c.restore();
});

/** the hinged flags beside the price dials: ABOUT / −5 % (the minus is drawn as a bar, so no fallback glyph can sneak in) */
export const flagTex = (n) => canvasTex("d45_flag_" + n, 512, 398, (c, w, h) => {
  brushed(c, w, h, 21 + n); c.strokeStyle = "#2A1E0A"; c.lineWidth = 6; c.strokeRect(14, 14, w - 28, h - 28); c.lineWidth = 2; c.strokeRect(26, 26, w - 52, h - 52);
  engrave(c, "ABOUT", w / 2 + 3, 118, 78, { fam: FIG, wgt: 800, tr: 8 });
  c.font = `400 230px ${ANTON}`; const tw = c.measureText(n + " %").width, bar = 62, gap = 20, x0 = (w - (bar + gap + tw)) / 2;
  c.fillStyle = "rgba(255,236,180,0.55)"; c.fillRect(x0 + 3, 250 + 3, bar, 22); c.fillStyle = "#1B1408"; c.fillRect(x0, 250, bar, 22);
  engrave(c, n + " %", x0 + bar + gap, 348, 230, { align: "left" });
});

/** the name easels: gilt letters fired into navy enamel. kind "face" | "lit" (the letters alone, white on black: the emissive map) */
export const enamelPlateTex = (key, pw, ph, lines, kind = "face") => canvasTex(`d45_enp_${key}_${kind}`, pw, ph, (c, w, h) => {
  const put = (L, fill, dx = 0, dy = 0) => { c.font = `${L.wgt ?? 400} ${L.px}px ${L.fam ?? ANTON}`; c.textAlign = "center"; c.textBaseline = "alphabetic"; track(c, L.tr ?? 0); c.fillStyle = fill; c.fillText(L.s, w / 2 + (L.tr ?? 0) / 2 + dx, h * L.y + dy); track(c, 0); };
  if (kind === "lit") { c.fillStyle = "#000"; c.fillRect(0, 0, w, h); for (const L of lines) put(L, "#fff"); return; }
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#143566"); g.addColorStop(1, "#0A2148"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1800; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "150,185,240"},${0.02 + rnd(i + 1) * 0.04})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  const ins = Math.round(h * 0.07); c.strokeStyle = "#D8B462"; c.lineWidth = ins * 0.3; c.strokeRect(ins, ins, w - 2 * ins, h - 2 * ins); c.lineWidth = ins * 0.1; c.strokeRect(ins * 1.7, ins * 1.7, w - 3.4 * ins, h - 3.4 * ins);
  for (const L of lines) { put(L, "rgba(0,0,0,0.55)", L.px * 0.02, L.px * 0.025); put(L, "#E4C06C"); }
});
/** the day-change tile's two faces: blank navy (DAY CHANGE, small) and cream enamel reading ABOUT −n % (the minus is a drawn bar) */
export const changeTex = (n) => canvasTex("d45_change_" + n, 1024, 318, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#FBF8EC"); g.addColorStop(1, "#E6DFC8"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = "rgba(20,33,58,0.4)"; c.lineWidth = 5; c.strokeRect(8, 8, w - 16, h - 16);
  c.textBaseline = "alphabetic"; c.textAlign = "left";
  c.font = `800 104px ${FIG}`; track(c, 6); const wa = c.measureText("ABOUT").width; track(c, 0);
  c.font = `400 262px ${ANTON}`; const wn = c.measureText(n + " %").width, bar = 78, gap1 = 56, gap2 = 24, tot = wa + gap1 + bar + gap2 + wn, x0 = (w - tot) / 2;
  c.font = `800 104px ${FIG}`; c.fillStyle = "#14213A"; track(c, 6); c.fillText("ABOUT", x0, 212); track(c, 0);
  c.fillStyle = "#0B3F8A"; c.fillRect(x0 + wa + gap1, 140, bar, 30);
  c.font = `400 262px ${ANTON}`; c.fillText(n + " %", x0 + wa + gap1 + bar + gap2, 262);
});
export const changeBlankTex = () => canvasTex("d45_change_blank", 1024, 318, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#16386E"); g.addColorStop(1, "#0C2450"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = "rgba(201,165,90,0.85)"; c.lineWidth = 6; c.strokeRect(18, 18, w - 36, h - 36); c.lineWidth = 2; c.strokeRect(34, 34, w - 68, h - 68);
  c.font = `800 74px ${FIG}`; c.textAlign = "center"; c.textBaseline = "alphabetic"; c.fillStyle = "rgba(216,180,98,0.9)"; track(c, 22); c.fillText("DAY CHANGE", w / 2 + 11, h / 2 + 27); track(c, 0);
});
/** the paper band round a bundle of certificates */
export const bandTex = () => canvasTex("d45_band", 512, 64, (c, w, h) => {
  c.fillStyle = "#12305F"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "150,185,240"},${0.03 + rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 1.5); }
  c.fillStyle = "#D8B462"; c.fillRect(0, 6, w, 3); c.fillRect(0, h - 9, w, 3);
  for (let x = 16; x < w; x += 32) { c.beginPath(); c.moveTo(x, h / 2 - 9); c.lineTo(x + 7, h / 2); c.lineTo(x, h / 2 + 9); c.lineTo(x - 7, h / 2); c.closePath(); c.fill(); }
});

/** ★ upgrade: the bracket clock on the credenza — an enamel chapter ring (Roman hours, minute track, the maker's line) */
export const clockTex = () => canvasTex("d45_clock", 512, 512, (c, w, h) => {
  const cx = w / 2, cy = h / 2, R = w / 2;
  enamelFace(c, w, h, 77);
  c.strokeStyle = "#14213A"; c.lineWidth = 5; c.beginPath(); c.arc(cx, cy, R * 0.95, 0, 6.3); c.stroke(); c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, R * 0.9, 0, 6.3); c.stroke(); c.beginPath(); c.arc(cx, cy, R * 0.84, 0, 6.3); c.stroke();
  for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2, r0 = R * 0.9, r1 = R * (i % 5 ? 0.86 : 0.84); c.lineWidth = i % 5 ? 2 : 5; c.beginPath(); c.moveTo(cx + r0 * Math.sin(a), cy - r0 * Math.cos(a)); c.lineTo(cx + r1 * Math.sin(a), cy - r1 * Math.cos(a)); c.stroke(); }
  const H = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
  c.font = `700 62px ${SERIF}`; c.fillStyle = "#14213A"; c.textAlign = "center"; c.textBaseline = "middle";
  H.forEach((s, i) => { const a = (i / 12) * Math.PI * 2; c.save(); c.translate(cx + R * 0.66 * Math.sin(a), cy - R * 0.66 * Math.cos(a)); c.rotate(a); c.fillText(s, 0, 0, 78); c.restore(); });
  c.textBaseline = "alphabetic"; c.font = `700 22px ${SERIF}`; track(c, 3); c.fillText("THE EXCHANGE", cx + 1, cy + R * 0.3); track(c, 0);
});
