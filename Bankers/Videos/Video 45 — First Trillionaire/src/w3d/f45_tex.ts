// @ts-nocheck
// ★ V45 builder F — THE MEASURE's print and surfaces (canvas, every one through kit.canvasTex so it is drawn with the loaded house faces):
//   · ruleTex()            the engraved brass rule: $0 … $1,000 BILLION (1 m = $200 BILLION, not printed) — a fine tick every $10 BILLION, a longer one every
//                          $50 BILLION, the longest and a numeral every $100 BILLION, ticks on both edges (a column stands either side)
//   · plinthTex(who)       a plinth's brass panel: the rank medallion (No. 1 in a laurel wreath), the name, the figure, the source line
//   · nameTex(who)         the brass name plate strapped to a column section (so the names stay readable once the three are stacked)
//   · signTex(kind)        the two hanging signs: $857 / BILLION / TOGETHER and $89 / BILLION / MORE (+ signGlowTex: the same letters as an
//                          emissive mask — the plates light themselves, rule 22)
//   · bandTex(who)         a block's paper band (guilloche borders, a rosette), gold for his, three blues for the others
//   · paperTex()           the cut edges of a bundle of certificates
//   · wallTex(), treadTex(), sliderTex(), smallPlateTex()
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { BODY, FIGURE } from "./fonts3d";

export const WHO = {
  musk: { name: "MUSK", fig: "$946 BILLION", rank: "1", band: "#D9B25A", band2: "#F2D98E", ink: "#4A3208" },
  bezos: { name: "BEZOS", fig: "$368 BILLION", rank: "2", band: "#1E5FC0", band2: "#5F97E6", ink: "#F3E3B0" },
  zuck: { name: "ZUCKERBERG", fig: "$248 BILLION", rank: "3", band: "#7FB4F2", band2: "#C4DDFA", ink: "#0B2A57" },
  page: { name: "PAGE", fig: "$241 BILLION", rank: "4", band: "#123A6E", band2: "#2F5E9E", ink: "#F3E3B0" },
};
const DARK = "#22160A", HI = "rgba(255,240,196,0.6)";
const track = (c, t) => { if ("letterSpacing" in c) c.letterSpacing = `${t}px`; };
/** set c.font so that s is at most maxW wide and its capitals at most maxCap tall; returns { px, cap, w } */
const fit = (c, s, wgt, fam, maxW, maxCap, tr = 0) => {
  c.font = `${wgt} 100px ${fam}`; track(c, 0);
  const capR = Math.max(0.3, c.measureText("H").actualBoundingBoxAscent / 100) || 0.72;
  let px = maxCap / capR;
  c.font = `${wgt} ${px}px ${fam}`; track(c, tr * px);
  let w = c.measureText(s).width;
  if (w > maxW) { px *= maxW / w; c.font = `${wgt} ${px}px ${fam}`; track(c, tr * px); w = c.measureText(s).width; }
  return { px, cap: px * capR, w };
};
/** engraved lettering: a light lower-right lip, then the dark cut */
const engr = (c, s, x, y, k = 1, color = DARK) => {
  c.fillStyle = HI; c.fillText(s, x + 1.6 * k, y + 1.8 * k);
  c.fillStyle = color; c.fillText(s, x, y);
};
const brassPlate = (c, w, h, seed = 1, a = "#D8B257", b = "#B88D3A") => {
  const g = c.createLinearGradient(0, 0, w * 0.3, h); g.addColorStop(0, a); g.addColorStop(0.5, "#CBA44C"); g.addColorStop(1, b);
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  // brushed: many fine horizontal strokes
  const n = Math.round((w * h) / 520);
  for (let i = 0; i < n; i++) {
    const y = rnd(seed * 31 + i) * h, x = rnd(seed * 17 + i * 3) * w, L = 20 + rnd(seed + i * 7) * w * 0.25;
    c.fillStyle = `rgba(${rnd(seed + i * 5) < 0.5 ? "255,244,206" : "70,46,10"},${0.03 + rnd(seed + i * 11) * 0.06})`; c.fillRect(x, y, L, 1);
  }
};
const frameRules = (c, w, h, m, k = 1) => {
  c.strokeStyle = "rgba(34,22,10,0.9)"; c.lineWidth = 5 * k; c.strokeRect(m, m, w - 2 * m, h - 2 * m);
  c.strokeStyle = "rgba(255,240,196,0.45)"; c.lineWidth = 1.5 * k; c.strokeRect(m + 4 * k, m + 4 * k, w - 2 * m - 8 * k, h - 2 * m - 8 * k);
  c.strokeStyle = "rgba(34,22,10,0.75)"; c.lineWidth = 1.6 * k; c.strokeRect(m + 13 * k, m + 13 * k, w - 2 * m - 26 * k, h - 2 * m - 26 * k);
};
const guilloche = (c, x0, x1, y0, y1, s, col = "70,46,8", vertical = false) => {
  c.save(); c.beginPath(); c.rect(x0, y0, x1 - x0, y1 - y0); c.clip();
  const L = vertical ? y1 - y0 : x1 - x0, T = vertical ? x1 - x0 : y1 - y0, mid = vertical ? (x0 + x1) / 2 : (y0 + y1) / 2, o = vertical ? y0 : x0;
  for (let k = 0; k < 7; k++) {
    c.strokeStyle = `rgba(${col},${0.42 + 0.08 * (k % 2)})`; c.lineWidth = 1.1 * s; c.beginPath();
    for (let u = 0; u <= L; u += 2) {
      const t = u / (22 * s), v = mid + Math.sin(t * Math.PI * 2 + k * 0.9) * T * 0.4 * Math.cos(t * 0.5 + k);
      const X = vertical ? v : o + u, Y = vertical ? o + u : v; u === 0 ? c.moveTo(X, Y) : c.lineTo(X, Y);
    }
    c.stroke();
  }
  c.restore();
};
const rosette = (c, cx, cy, r, col, lw = 1) => {
  c.strokeStyle = col; c.lineWidth = lw;
  for (let k = 0; k < 24; k++) { c.beginPath(); for (let t = 0; t <= 6.3; t += 0.05) { const rr = r * (0.6 + 0.4 * Math.cos(8 * t)); const a = t + (k * Math.PI) / 12; const X = cx + rr * Math.cos(a), Y = cy + rr * Math.sin(a); t === 0 ? c.moveTo(X, Y) : c.lineTo(X, Y); } c.stroke(); }
  c.beginPath(); c.arc(cx, cy, r * 1.04, 0, 6.29); c.lineWidth = lw * 2.2; c.stroke();
};

// ── the rule ─────────────────────────────────────────────────────────────────────────────────
// plate 0.36 m × 5.4 m: $0 sits 0.2 m above its foot, $1,000 BILLION 0.2 m under its head
export const RULE = { w: 0.36, h: 5.4, pad: 0.2, cw: 272, ch: 4096 };
export const ruleTex = () => canvasTex("f45_rule2", RULE.cw, RULE.ch, (c, w, h) => {
  const ppm = h / RULE.h;
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "#B98E3B"); g.addColorStop(0.18, "#D9B45A"); g.addColorStop(0.5, "#E3C06A"); g.addColorStop(0.82, "#D2AC52"); g.addColorStop(1, "#B0863A");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 5200; i++) { const x = rnd(i * 3 + 1) * w, y = rnd(i * 7 + 2) * h; c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,244,206" : "70,46,10"},${0.03 + rnd(i + 5) * 0.06})`; c.fillRect(x, y, 1, 30 + rnd(i + 9) * 160); }
  // the edge rules
  c.fillStyle = "rgba(34,22,10,0.85)"; c.fillRect(5, 0, 2, h); c.fillRect(w - 7, 0, 2, h);
  c.fillStyle = "rgba(255,240,196,0.5)"; c.fillRect(7.5, 0, 1, h); c.fillRect(w - 4.5, 0, 1, h);
  const yOf = (v) => h - (RULE.pad + v / 200) * ppm;
  for (let v = 0; v <= 1000; v += 10) {
    const y = yOf(v), major = v % 100 === 0, half = v % 50 === 0;
    const L = (major ? 0.062 : half ? 0.046 : 0.024) * ppm, t = major ? 4 : half ? 3 : 1.6;
    for (const [x0, x1] of [[7, 7 + L], [w - 7 - L, w - 7]]) {
      c.fillStyle = HI; c.fillRect(x0, y - t / 2 + 1.4, x1 - x0, t);
      c.fillStyle = DARK; c.fillRect(x0, y - t / 2, x1 - x0, t);
    }
    if (half && !major) {
      // the fifties: a small engraved numeral between the two half ticks
      const s5 = String(v), m5 = fit(c, s5, 400, FIGURE, w - 2 * (0.05 * ppm + 14), 0.03 * ppm);
      c.textAlign = "center"; c.textBaseline = "alphabetic"; engr(c, s5, w / 2, y + m5.cap / 2, 0.7, "rgba(34,22,10,0.82)");
    }
    if (major) {
      const s = v === 1000 ? "1,000" : String(v);
      const m = fit(c, s, 400, FIGURE, w - 2 * (0.062 * ppm + 16), 0.074 * ppm);
      c.textAlign = "center"; c.textBaseline = "alphabetic";
      engr(c, s, w / 2, y + m.cap / 2, 1.1);
    }
  }
  // head legend: $ BILLION; foot legend: the scale
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  let m = fit(c, "$ BILLION", 800, BODY, w - 60, 0.03 * ppm, 0.06); engr(c, "$ BILLION", w / 2 + m.px * 0.03, yOf(1000) - 0.085 * ppm, 0.8);
  c.fillStyle = DARK; c.fillRect(40, yOf(1000) - 0.066 * ppm, w - 80, 2);
  // foot: an engraved lozenge between two short rules (no figure here: the only numbers on the rule are its own scale numerals)
  { const cy = yOf(0) + 0.105 * ppm, r = 0.02 * ppm; c.fillStyle = DARK; c.beginPath(); c.moveTo(w / 2, cy - r); c.lineTo(w / 2 + r * 0.7, cy); c.lineTo(w / 2, cy + r); c.lineTo(w / 2 - r * 0.7, cy); c.closePath(); c.fill();
    c.fillRect(w / 2 - r * 3.4, cy - 1.5, r * 2.2, 3); c.fillRect(w / 2 + r * 1.2, cy - 1.5, r * 2.2, 3); }
  c.fillStyle = DARK; c.fillRect(40, yOf(0) + 0.058 * ppm, w - 80, 2);
  track(c, 0);
});

// ── a medallion: No. n (No. 1 in a laurel wreath) ───────────────────────────────────────────────────────────────────────────────
const medallion = (c, cx, cy, r, n) => {
  const g = c.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r); g.addColorStop(0, "#F0D48A"); g.addColorStop(1, "#B48A38");
  c.fillStyle = g; c.beginPath(); c.arc(cx, cy, r, 0, 6.29); c.fill();
  c.strokeStyle = DARK; c.lineWidth = r * 0.05; c.beginPath(); c.arc(cx, cy, r * 0.97, 0, 6.29); c.stroke();
  c.lineWidth = r * 0.018; c.beginPath(); c.arc(cx, cy, r * 0.88, 0, 6.29); c.stroke();
  if (n === "1") {
    // the laurel: two sprays of leaves rising from the bottom, open at the top
    for (const sgn of [-1, 1]) for (let k = 0; k < 9; k++) {
      const a = Math.PI / 2 + sgn * (0.28 + k * 0.27), R = r * 0.7, lx = cx + R * Math.cos(a), ly = cy + R * Math.sin(a);
      for (const side of [-1, 1]) {
        c.save(); c.translate(lx, ly); c.rotate(a + sgn * Math.PI / 2 + side * sgn * 0.55);
        c.fillStyle = DARK; c.beginPath(); c.ellipse(r * 0.1, 0, r * 0.13, r * 0.048, 0, 0, 6.29); c.fill();
        c.fillStyle = HI; c.beginPath(); c.ellipse(r * 0.1, r * 0.008, r * 0.09, r * 0.012, 0, 0, 6.29); c.fill();
        c.restore();
      }
    }
    c.strokeStyle = DARK; c.lineWidth = r * 0.03; c.beginPath(); c.arc(cx, cy, r * 0.7, Math.PI / 2 - 2.5, Math.PI / 2 + 2.5); c.stroke();
    c.fillStyle = DARK; c.beginPath(); c.moveTo(cx - r * 0.12, cy + r * 0.66); c.lineTo(cx + r * 0.12, cy + r * 0.74); c.lineTo(cx + r * 0.12, cy + r * 0.66); c.lineTo(cx - r * 0.12, cy + r * 0.74); c.closePath(); c.fill();
  } else {
    for (let k = 0; k < 40; k++) { const a = (k / 40) * 6.283; c.fillStyle = DARK; c.beginPath(); c.arc(cx + r * 0.76 * Math.cos(a), cy + r * 0.76 * Math.sin(a), r * 0.022, 0, 6.29); c.fill(); }
  }
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  let m = fit(c, "No.", 700, BODY, r * 0.5, r * 0.16); engr(c, "No.", cx, cy - r * 0.2, 0.7);
  m = fit(c, n, 400, FIGURE, r * 0.6, r * 0.46); engr(c, n, cx, cy + r * 0.36, 1);
};

// ── the plinth panel (0.92 × 0.5 m) ───────────────────────────────────────────────────────────────────────────────────────
export const PANEL = { w: 0.92, h: 0.5 };
export const plinthTex = (who) => canvasTex("f45_plinth_" + who, 2048, 1113, (c, w, h) => {
  const W = WHO[who], ppm = w / PANEL.w;
  brassPlate(c, w, h, who.length * 7 + 3);
  frameRules(c, w, h, 22, 1.6);
  guilloche(c, 60, w - 60, 52, 84, 1.5); guilloche(c, 60, w - 60, h - 84, h - 52, 1.5);
  // row 1: the medallion and the name, centred as a pair
  const r = 0.094 * ppm, gap = 0.035 * ppm, y1 = 0.142 * ppm;
  const nm = fit(c, W.name, 400, FIGURE, w - 2 * 0.07 * ppm - 2 * r - gap, 0.108 * ppm, 0.02);
  const tot = 2 * r + gap + nm.w, x0 = (w - tot) / 2;
  medallion(c, x0 + r, y1, r, W.rank);
  fit(c, W.name, 400, FIGURE, w - 2 * 0.07 * ppm - 2 * r - gap, 0.108 * ppm, 0.02);
  c.textAlign = "left"; c.textBaseline = "alphabetic"; engr(c, W.name, x0 + 2 * r + gap, y1 + nm.cap / 2, 2.2);
  // the rule between
  c.fillStyle = DARK; c.fillRect(0.09 * ppm, 0.252 * ppm, w - 0.18 * ppm, 3); c.fillStyle = HI; c.fillRect(0.09 * ppm, 0.252 * ppm + 3, w - 0.18 * ppm, 1.5);
  // row 2: the figure
  const fg = fit(c, W.fig, 400, FIGURE, w - 0.15 * ppm, 0.138 * ppm, 0.015);
  c.textAlign = "center"; engr(c, W.fig, w / 2, 0.278 * ppm + fg.cap, 2.6);
  // row 3: the source
  const sm = fit(c, "BLOOMBERG, DECEMBER 17, 2026", 700, BODY, w - 0.3 * ppm, 0.019 * ppm, 0.12);
  engr(c, "BLOOMBERG, DECEMBER 17, 2026", w / 2 + sm.px * 0.06, 0.462 * ppm, 0.8);
  track(c, 0);
});

// ── the section name plate (0.56 m tall; 0.95 m wide, ZUCKERBERG's 1.19 m — wider than the pile, hung on its straps) ────────────────
//    upgrade round: the NAME is the plate (cap height up to 0.27 m — ≥ 60 px in the travelling framing, 1080 × 1920), the figure under it
export const NPL = { w: 0.95, h: 0.56, ppm: 1500 };
export const nplW = (who) => (who === "zuck" ? 1.19 : NPL.w);
export const nameTex = (who) => canvasTex("f45_name2_" + who, Math.round(nplW(who) * NPL.ppm), Math.round(NPL.h * NPL.ppm), (c, w, h) => {
  const W = WHO[who], ppm = NPL.ppm;
  brassPlate(c, w, h, who.length * 13 + 5);
  frameRules(c, w, h, 16, 1.3);
  // corner rosettes inside the frame, a guilloche band under the head rule and over the foot rule
  guilloche(c, 0.05 * ppm, w - 0.05 * ppm, 0.032 * ppm, 0.046 * ppm, 1.0); guilloche(c, 0.05 * ppm, w - 0.05 * ppm, h - 0.046 * ppm, h - 0.032 * ppm, 1.0);
  // the name as large as the plate allows (band 0.062 … 0.345 m from the top), centred in its band
  const nm = fit(c, W.name, 400, FIGURE, w - 0.1 * ppm, 0.268 * ppm, 0.012);
  c.textAlign = "center"; c.textBaseline = "alphabetic"; engr(c, W.name, w / 2 + nm.px * 0.006, 0.204 * ppm + nm.cap / 2, 2.6);
  c.fillStyle = DARK; c.fillRect(0.07 * ppm, 0.366 * ppm, w - 0.14 * ppm, 4); c.fillStyle = HI; c.fillRect(0.07 * ppm, 0.366 * ppm + 4, w - 0.14 * ppm, 2);
  const fg = fit(c, W.fig, 400, FIGURE, w - 0.16 * ppm, 0.105 * ppm, 0.03);
  engr(c, W.fig, w / 2 + fg.px * 0.015, 0.39 * ppm + fg.cap, 1.8);
  track(c, 0);
});

// ── the hanging signs (2.42 × 0.8 m) ───────────────────────────────────────────────────────────────────────────────────────
export const SIGN = { w: 2.42, h: 0.8 };
const SIGNS = { together: ["$857", "BILLION", "TOGETHER"], more: ["$89", "BILLION", "MORE"] };
const signDraw = (kind, glow) => (c, w, h) => {
  const ppm = w / SIGN.w, L = SIGNS[kind];
  if (glow) { c.fillStyle = "#000"; c.fillRect(0, 0, w, h); }
  else {
    // a brass frame round a deep-navy enamel field (the letters are polished brass let into it; they light from within)
    brassPlate(c, w, h, kind.length * 5 + 2);
    const m = 0.042 * ppm, g = c.createLinearGradient(0, m, 0, h - m); g.addColorStop(0, "#123A74"); g.addColorStop(0.5, "#0C2A58"); g.addColorStop(1, "#081E44");
    c.fillStyle = "rgba(20,12,4,0.85)"; c.fillRect(m - 5, m - 5, w - 2 * m + 10, h - 2 * m + 10);
    c.fillStyle = g; c.fillRect(m, m, w - 2 * m, h - 2 * m);
    for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "150,185,240" : "0,6,20"},${0.02 + rnd(i + 1) * 0.05})`; c.fillRect(m + rnd(i + 2) * (w - 2 * m), m + rnd(i + 3) * (h - 2 * m), 1 + rnd(i + 4) * 26, 1); }
    c.strokeStyle = "rgba(226,190,104,0.9)"; c.lineWidth = 3.5; c.strokeRect(m + 14, m + 14, w - 2 * m - 28, h - 2 * m - 28);
    c.strokeStyle = "rgba(226,190,104,0.5)"; c.lineWidth = 1.5; c.strokeRect(m + 23, m + 23, w - 2 * m - 46, h - 2 * m - 46);
    // four frame screws
    for (const [x, y] of [[0.021, 0.021], [SIGN.w - 0.021, 0.021], [0.021, SIGN.h - 0.021], [SIGN.w - 0.021, SIGN.h - 0.021]]) { c.fillStyle = "rgba(60,38,10,0.9)"; c.beginPath(); c.arc(x * ppm, y * ppm, 0.009 * ppm, 0, 6.29); c.fill(); c.fillStyle = "rgba(255,236,180,0.7)"; c.beginPath(); c.arc(x * ppm - 2, y * ppm - 2, 0.004 * ppm, 0, 6.29); c.fill(); }
  }
  c.textBaseline = "alphabetic"; c.textAlign = "left";
  // the figure (left, as tall as the field allows) and its two words (right, one above the other), centred as a group
  const capF = 0.59 * ppm, yF = (h + capF) / 2, gap = 0.085 * ppm, colW = 0.8 * ppm;
  const fg = fit(c, L[0], 400, FIGURE, w, capF, 0.012);
  const w1 = fit(c, L[1], 400, FIGURE, colW, 0.23 * ppm, 0.04), w2 = fit(c, L[2], 400, FIGURE, colW, 0.23 * ppm, 0.04);
  const cap2 = Math.min(w1.cap, 0.23 * ppm), tot = fg.w + gap + Math.max(w1.w, w2.w), x0 = (w - tot) / 2, xr = x0 + fg.w + gap;
  const put = (s, m, x, y, k, wgt = 400) => {
    c.font = `${wgt} ${m.px}px ${FIGURE}`; track(c, m.tr * m.px);
    if (glow) { c.fillStyle = "#FFFFFF"; c.fillText(s, x, y); return; }
    c.fillStyle = "rgba(0,4,14,0.9)"; c.fillText(s, x + 2.2 * k, y + 2.6 * k);                          // the let-in letter's shadow line
    const g = c.createLinearGradient(0, y - m.cap, 0, y); g.addColorStop(0, "#F0D58E"); g.addColorStop(0.5, "#D2AC55"); g.addColorStop(1, "#B48A38");
    c.fillStyle = g; c.fillText(s, x, y);
  };
  fg.tr = 0.012; w1.tr = 0.04; w2.tr = 0.04;
  put(L[0], fg, x0, yF, 3);
  // the two words fill the figure's height: the first sits on the figure's cap line, the second on its base line
  put(L[1], w1, xr, yF - fg.cap + w1.cap, 2);
  put(L[2], w2, xr, yF, 2);
  if (!glow) { const yr = (yF - fg.cap + w1.cap + yF - w2.cap) / 2; c.fillStyle = "rgba(226,190,104,0.85)"; c.fillRect(xr, yr - 1.5, Math.max(w1.w, w2.w), 3); }
  track(c, 0);
};
export const signTex = (kind) => canvasTex("f45_sign2_" + kind, 2048, 677, signDraw(kind, false));
export const signGlowTex = (kind) => canvasTex("f45_signglow2_" + kind, 1024, 338, signDraw(kind, true));

// ── the slider's read-out plate (0.3 × 0.11 m): 946 ────────────────────────────────────────────────────────────────────────────
export const smallPlateTex = (s) => canvasTex("f45_small_" + s, 512, 188, (c, w, h) => {
  brassPlate(c, w, h, 9, "#E6C678", "#C59C46"); frameRules(c, w, h, 8, 0.8);
  const m = fit(c, s, 400, FIGURE, w - 60, h * 0.5, 0.02);
  c.textAlign = "center"; c.textBaseline = "alphabetic"; engr(c, s, w / 2, h / 2 + m.cap / 2, 1.2);
  track(c, 0);
});

// ── the blocks ───────────────────────────────────────────────────────────────────────────────
// the cut edges of a bundle of certificates (cream stock, fine layered sheets, a few proud or short)
export const paperTex = () => canvasTex("f45_paper", 512, 256, (c, w, h) => {
  c.fillStyle = "#ECE5D0"; c.fillRect(0, 0, w, h);
  const n = 120;
  for (let i = 0; i < n; i++) {
    const y = (i / n) * h, k = rnd(i * 7.3 + 3), th = h / n;
    c.fillStyle = k < 0.14 ? "rgba(128,116,84,0.30)" : k < 0.3 ? "rgba(255,255,246,0.4)" : k < 0.5 ? "rgba(170,160,128,0.18)" : "rgba(210,200,172,0.12)"; c.fillRect(0, y, w, th);
    c.fillStyle = `rgba(74,62,40,${0.1 + rnd(i * 3.1) * 0.2})`; c.fillRect(0, y + th * 0.7, w, Math.max(0.7, th * 0.3));
    for (let q = 0; q < 2; q++) if (rnd(i * 5 + q) < 0.25) { const a0 = rnd(i + q * 17) * w, len = 20 + rnd(i + q * 3) * w * 0.25; c.fillStyle = rnd(i + q + 2) < 0.5 ? "rgba(48,40,24,0.2)" : "rgba(255,255,248,0.32)"; c.fillRect(a0, y, len, th); }
    if (rnd(i * 9.7) > 0.93) { c.fillStyle = "rgba(27,79,143,0.28)"; c.fillRect(0, y, w, th); }   // a blue-bordered sheet's edge now and then
  }
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(30,24,10,0.3)"); g.addColorStop(0.08, "rgba(0,0,0,0)"); g.addColorStop(0.92, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(30,24,10,0.34)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  const g2 = c.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, "rgba(30,24,10,0.22)"); g2.addColorStop(0.03, "rgba(0,0,0,0)"); g2.addColorStop(0.97, "rgba(0,0,0,0)"); g2.addColorStop(1, "rgba(30,24,10,0.22)");
  c.fillStyle = g2; c.fillRect(0, 0, w, h);
});
// the band: foil paper, guilloche borders down both edges, a rosette with the dollar sign, fine rules
export const bandTex = (who) => canvasTex("f45_band_" + who, 512, 384, (c, w, h) => {
  const W = WHO[who], light = who === "musk" || who === "zuck";
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, W.band); g.addColorStop(0.5, W.band2); g.addColorStop(1, W.band);
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1400; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,255,255" : "0,0,0"},${rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 3) * w, rnd(i + 9) * h, 1 + rnd(i + 4) * 5, 1); }
  const col = light ? "40,26,4" : "243,227,176", ink = `rgba(${col},0.9)`;
  guilloche(c, 10, 62, 0, h, 1.3, col, true); guilloche(c, w - 62, w - 10, 0, h, 1.3, col, true);
  c.fillStyle = ink; for (const x of [8, 62, w - 64, w - 10]) c.fillRect(x, 0, 2.2, h);
  rosette(c, w / 2, h / 2, h * 0.3, `rgba(${col},0.62)`, 1.1);
  c.fillStyle = W.band2; c.beginPath(); c.arc(w / 2, h / 2, h * 0.17, 0, 6.29); c.fill();
  c.strokeStyle = ink; c.lineWidth = 2.5; c.beginPath(); c.arc(w / 2, h / 2, h * 0.17, 0, 6.29); c.stroke();
  const m = fit(c, "$", 400, FIGURE, h * 0.3, h * 0.2);
  c.textAlign = "center"; c.textBaseline = "alphabetic"; c.fillStyle = light ? "#3A2606" : "#F3E3B0"; c.fillText("$", w / 2, h / 2 + m.cap / 2);
  c.fillStyle = ink; c.fillRect(74, 18, w - 148, 1.6); c.fillRect(74, h - 20, w - 148, 1.6);
});

// ── the room ─────────────────────────────────────────────────────────────────────────────────
// painted steel-blue panelling: a faint brushed plaster, darker toward the skirting
export const wallTex = () => canvasTex("f45_wall", 512, 512, (c, w, h) => {
  c.fillStyle = "#1A3A68"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 16000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.55 ? "6,18,40" : "150,180,225"},${rnd(i + 1) * 0.07})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1 + rnd(i + 4) * 3, 1 + rnd(i + 5) * 9); }
});
// a hatch leaf's brass tread plate (raised lozenges)
export const treadTex = () => canvasTex("f45_tread", 512, 512, (c, w, h) => {
  c.fillStyle = "#B8903E"; c.fillRect(0, 0, w, h);
  for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) {
    const x = (i + 0.5) * 32, y = (j + 0.5) * 32, a = (i + j) % 2 ? 0.6 : -0.6;
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = "rgba(60,40,8,0.55)"; c.beginPath(); c.ellipse(1.5, 2, 11, 3.6, 0, 0, 6.29); c.fill();
    c.fillStyle = "#E2C06C"; c.beginPath(); c.ellipse(0, 0, 11, 3.4, 0, 0, 6.29); c.fill();
    c.restore();
  }
  for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,244,206" : "50,32,6"},${rnd(i + 1) * 0.07})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1 + rnd(i + 4) * 14, 1); }
});
// a night window: deep blue glass, a paler glow low down (the city's haze), leaded panes
export const windowTex = () => canvasTex("f45_window", 256, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#081E44"); g.addColorStop(0.55, "#0F3266"); g.addColorStop(1, "#2A5E9E");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(200,220,255,${0.15 + rnd(i) * 0.5})`; c.fillRect(rnd(i + 3) * w, rnd(i + 7) * h * 0.6, 1.6, 1.6); }
});
// a soft radial dark (contact shadows) and a warm wash
export const softTex = () => canvasTex("f45_soft", 128, 128, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.45, "rgba(0,0,0,0.7)"); g.addColorStop(0.8, "rgba(0,0,0,0.18)"); g.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
});
export const softRectTex = () => canvasTex("f45_softrect", 256, 256, (c, w, h) => {
  c.shadowColor = "rgba(0,0,0,1)"; c.shadowBlur = 34; c.shadowOffsetX = 1000; c.fillStyle = "#000";
  c.fillRect(56 - 1000, 56, w - 112, h - 112);
});
export const washTex = () => canvasTex("f45_wash", 256, 256, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
  g.addColorStop(0, "rgba(255,255,255,0.95)"); g.addColorStop(0.3, "rgba(255,255,255,0.4)"); g.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
});
