// @ts-nocheck
// ★ V45 builder C — every printed / engraved surface of THE CHART RECORDER (canvasTex only: drawn with the loaded fonts).
//   chartTex      the strip of chart paper (4096 × 2048 = 1.40 × 0.60 m): a printed grid, the three named levels, the five date ticks
//   scaleTex      the brass side scale ($700 BILLION, $1 TRILLION, $1.45 TRILLION; a tick every $50 BILLION)
//   flagTex       the two hinged brass flags (PEAK $1.45 TRILLION / FORBES, JUNE 16 and BELOW $700 BILLION / JULY 27)
//   makerTex      the maker's plate THE FORTUNE RECORDER
//   cardTex       the cream desk card TRILLIONAIRE / POSTED JULY 24, 2026;  inkTex  the stamp's uneven "(FORMER)"
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { SERIF } from "./print_type";
import { LOOK } from "./p45_props";
import { DAY, TICKS, Y } from "./c45_time";

export const PAPER = { UL: 1.4, H: 0.6, U0: 0.6 };            // metres of strip in the texture; its height; the strip coordinate of JUN 12
const NAVY = "#0E2A5A", GRID = "45,92,150";
const track = (c, px) => { if ("letterSpacing" in c) c.letterSpacing = `${px}px`; };
// the font size at which `s` is exactly `width` px wide (never above maxPx)
const fit = (c, s, fam, weight, width, maxPx, tr = 0) => {
  c.font = `${weight} 100px ${fam}`; track(c, tr * 100); const w = c.measureText(s).width; track(c, 0);
  return Math.min(maxPx, (100 * width) / Math.max(1, w));
};
const text = (c, s, x, y, px, fam, weight, color, align = "center", tr = 0) => {
  c.font = `${weight} ${px}px ${fam}`; c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic"; track(c, tr * px);
  c.fillText(s, x + (align === "center" ? (tr * px) / 2 : 0), y); track(c, 0);
};
const ANTON = "Anton", FIG = "Figtree";

// UPGRADE: the strip is printed on TWO canvases of 4096 × 2048 (each 0.70 m of strip: 5851 × 3413 px per metre), so the push into the paper
// at the end of the room never enlarges the print (≥ 1 texel per screen pixel at the last frame). One drawing, laid out for a virtual
// 4096 × 2048 strip and drawn at twice the horizontal scale into each half.
const chartDraw = (c, w, h) => {
    const X = (u) => (u / PAPER.UL) * w, Yp = (y) => h - (y / PAPER.H) * h;
    c.fillStyle = LOOK.paper; c.fillRect(0, 0, w, h);
    // paper: a faint warm mottle and fibres
    for (let i = 0; i < 260; i++) { const x = rnd(i + 1) * w, y = rnd(i + 2) * h, r = 60 + rnd(i + 3) * 260; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rnd(i) < 0.5 ? "214,202,170" : "255,252,240"},0.10)`); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
    for (let i = 0; i < 5200; i++) { c.strokeStyle = `rgba(120,105,70,${0.04 + rnd(i) * 0.07})`; c.lineWidth = 0.8; const x = rnd(i + 7) * w, y = rnd(i + 9) * h, a = rnd(i + 11) * 6.28, l = 5 + rnd(i + 13) * 16; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); }
    const y0 = Y(0.5), y1 = Y(1.5);
    // the grid: a vertical every day (heavier every 7th from JUN 12), a horizontal every $10 BILLION (heavier every $50 / $100 BILLION)
    for (let k = -60; k < 80; k++) {
      const u = PAPER.U0 + k * DAY; if (u < 0 || u > PAPER.UL) continue;
      const wk = ((k % 7) + 7) % 7 === 0;
      c.fillStyle = `rgba(${GRID},${wk ? 0.42 : 0.2})`; c.fillRect(X(u) - (wk ? 1.5 : 0.75), Yp(y1), wk ? 3 : 1.5, Yp(y0) - Yp(y1));
    }
    for (let b = 500; b <= 1500; b += 10) {
      const y = Yp(Y(b / 1000)), k100 = b % 100 === 0, k50 = b % 50 === 0;
      c.fillStyle = `rgba(${GRID},${k100 ? 0.46 : k50 ? 0.3 : 0.15})`; c.fillRect(0, y - (k100 ? 1.75 : 0.9), w, k100 ? 3.5 : 1.8);
    }
    // the frame of the grid
    c.fillStyle = `rgba(${GRID},0.6)`; c.fillRect(0, Yp(y1) - 2, w, 4); c.fillRect(0, Yp(y0) - 2, w, 4);
    // the three named levels: $1 TRILLION heavy, $700 BILLION medium, $1.45 TRILLION a fine dashed line; each lettered along the strip
    const level = (v, label, thick, dash) => {
      const y = Yp(Y(v));
      c.fillStyle = NAVY;
      if (dash) { for (let x = 0; x < w; x += 44) c.fillRect(x, y - thick / 2, 26, thick); } else c.fillRect(0, y - thick / 2, w, thick);
      for (let u = 0.065; u < PAPER.UL; u += 0.23) {
        const px = 40; c.font = `700 ${px}px ${FIG}`; track(c, 3); const tw = c.measureText(label).width + 26; track(c, 0);
        c.fillStyle = LOOK.paper; c.fillRect(X(u) - 13, y - thick / 2 - 3, tw, thick + 6);
        text(c, label, X(u), y + px * 0.36, px, FIG, 700, NAVY, "left", 0.07);
      }
    };
    level(1.0, "$1 TRILLION", 9, false); level(0.7, "$700 BILLION", 5.5, false); level(1.45, "$1.45 TRILLION", 4, true);
    // the date ticks in the bottom margin (a heavier vertical through the grid, a tick, the date)
    TICKS.forEach(([d, label], i) => {
      const x = X(PAPER.U0 + d * DAY), low = i === 1 || i === 3;          // two rows, so JUN 12 / JUN 16 and JUL 24 / JUL 27 never touch
      c.fillStyle = `rgba(14,42,90,0.55)`; c.fillRect(x - 2, Yp(y1), 4, Yp(y0) - Yp(y1));
      c.fillStyle = NAVY; c.fillRect(x - 3.5, Yp(y0), 7, low ? 92 : 24);
      text(c, label, x, Yp(low ? 0.0185 : 0.0395), 44, FIG, 800, NAVY, "center", 0.04);
    });
    // UPGRADE: the chart's printed title block, on the strip just before JUN 12 between the $1 TRILLION and $1.45 TRILLION lines (it fills
    // the blank paper beside the climb in the PEAK framing, and has run off under the take-up roll long before the exit push)
    {
      const bx0 = X(0.362), bx1 = X(0.552), by0 = Yp(0.502), by1 = Yp(0.392), cx = (bx0 + bx1) / 2, bw = bx1 - bx0;
      c.fillStyle = LOOK.paper; c.fillRect(bx0, by0, bw, by1 - by0);
      c.strokeStyle = NAVY; c.lineWidth = 6; c.strokeRect(bx0 + 3, by0 + 3, bw - 6, by1 - by0 - 6); c.lineWidth = 2; c.strokeRect(bx0 + 13, by0 + 13, bw - 26, by1 - by0 - 26);
      text(c, "NET WORTH OF", cx, by0 + 78, 34, FIG, 800, NAVY, "center", 0.22);
      const pe = fit(c, "ELON MUSK", ANTON, 400, bw - 110, 124, 0.03); text(c, "ELON MUSK", cx, by0 + 100 + pe * 0.8, pe, ANTON, 400, NAVY, "center", 0.03);
      const yr = by0 + 100 + pe * 0.8 + 26; c.fillStyle = NAVY; c.fillRect(cx - bw * 0.36, yr, bw * 0.72, 4);
      text(c, "JUNE TO JULY 2026", cx, yr + 50, 36, FIG, 800, NAVY, "center", 0.12);
      text(c, "EACH LINE $10 BILLION", cx, yr + 96, 25, FIG, 700, NAVY, "center", 0.14);
    }
    // the top margin: the maker's line, small, along the strip; sprocket holes along both edges
    for (let u = 0.03; u < PAPER.UL; u += 0.31) text(c, "THE FORTUNE RECORDER", X(u), Yp(0.5685), 26, FIG, 700, `rgba(${GRID},0.75)`, "left", 0.16);
    for (let u = 0.006; u < PAPER.UL; u += 0.0127) for (const yy of [0.0105, 0.5895]) {
      c.fillStyle = "#1A2233"; c.beginPath(); c.arc(X(u), Yp(yy), 7.5, 0, Math.PI * 2); c.fill();
      c.strokeStyle = "rgba(120,105,70,0.5)"; c.lineWidth = 1.5; c.stroke();
    }
};
export const chartTexes = () => [0, 1].map((k) => {
  const t = canvasTex("c45_chart_h" + k, 4096, 2048, (c, w, h) => { c.save(); c.scale(2, 1); c.translate(-k * 2048, 0); chartDraw(c, 4096, 2048); c.restore(); });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 16;
  return t;
});
// plain gridded paper for the rolls (tiles)
export const rollTex = () => {
  const t = canvasTex("c45_roll", 512, 512, (c, w, h) => {
    c.fillStyle = LOOK.paper; c.fillRect(0, 0, w, h);
    for (let i = 0; i <= 16; i++) { c.fillStyle = `rgba(${GRID},${i % 4 === 0 ? 0.4 : 0.18})`; c.fillRect((i * w) / 16 - 1, 0, 2, h); c.fillRect(0, (i * h) / 16 - 1, w, 2); }
    for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(120,105,70,${rnd(i) * 0.08})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
};
// brushed brass for engraved plates: a base tone with fine horizontal brushing; the engraving is filled with dark enamel
const brassPlate = (c, w, h, seed = 0) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#E2BE66"); g.addColorStop(0.5, "#D4AC52"); g.addColorStop(1, "#C59B45");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < h * 1.6; i++) { c.fillStyle = `rgba(${rnd(i + seed) < 0.5 ? "255,240,190" : "110,80,20"},${0.03 + rnd(i * 3 + seed) * 0.07})`; c.fillRect(rnd(i + 5) * w * 0.4 - 20, rnd(i + 7 + seed) * h, w * (0.3 + rnd(i + 9)), 1 + rnd(i + 2)); }
};
const ENG = "#0B1830";
const engraveBorder = (c, w, h, m, t = 6) => {
  c.strokeStyle = ENG; c.lineWidth = t; c.strokeRect(m, m, w - 2 * m, h - 2 * m);
  c.lineWidth = t * 0.4; c.strokeRect(m + t * 2.2, m + t * 2.2, w - 2 * m - t * 4.4, h - 2 * m - t * 4.4);
};
export const SCALE = { w: 0.11, h: 0.56, y0: 0.02 };     // the brass side scale: head y 0.02 … 0.58
export const scaleTex = () => canvasTex("c45_scale", 400, 2036, (c, w, h) => {
  brassPlate(c, w, h, 3);
  const Yp = (y) => h - ((y - SCALE.y0) / SCALE.h) * h;
  for (let b = 500; b <= 1500; b += 10) {
    const y = Yp(Y(b / 1000)), L = b % 100 === 0 ? 86 : b % 50 === 0 ? 58 : 30;
    c.fillStyle = ENG; c.fillRect(0, y - (b % 100 === 0 ? 3.5 : 2), L, b % 100 === 0 ? 7 : 4);
  }
  const lab = (v, a, b) => {
    const y = Yp(Y(v));
    c.fillStyle = ENG; c.fillRect(0, y - 6, 128, 12);
    c.beginPath(); c.moveTo(128, y - 22); c.lineTo(160, y); c.lineTo(128, y + 22); c.closePath(); c.fill();
    const pa = fit(c, a, ANTON, 400, 196, 120); text(c, a, 276, y + pa * 0.02 - 6, pa, ANTON, 400, ENG, "center");
    const pb = fit(c, b, ANTON, 400, 196, 60, 0.04); text(c, b, 276, y + pb * 0.95 + 2, pb, ANTON, 400, ENG, "center", 0.04);
  };
  lab(1.45, "$1.45", "TRILLION"); lab(1.0, "$1", "TRILLION"); lab(0.7, "$700", "BILLION");
  c.strokeStyle = ENG; c.lineWidth = 5; c.strokeRect(6, 6, w - 12, h - 12);
});
// the flags. FLAG1 0.27 × 0.24 m, FLAG2 0.26 × 0.22 m (canvas 3780 px per metre)
export const FLAG1 = { w: 0.27, h: 0.24 }, FLAG2 = { w: 0.26, h: 0.22 };
export const flagTex = (which) => {
  const F = which === 1 ? FLAG1 : FLAG2, W = Math.round(F.w * 3780), H = Math.round(F.h * 3780);
  return canvasTex("c45_flag" + which, W, H, (c, w, h) => {
    brassPlate(c, w, h, which * 11);
    engraveBorder(c, w, h, 22, 7);
    const iw = w - 150, cx = w / 2;
    if (which === 1) {
      const p0 = 92; text(c, "PEAK", cx, 142, p0, ANTON, 400, ENG, "center", 0.32);
      c.fillStyle = ENG; c.fillRect(cx - iw / 2, 168, iw * 0.27, 5); c.fillRect(cx + iw / 2 - iw * 0.27, 168, iw * 0.27, 5);
      const p1 = fit(c, "$1.45", ANTON, 400, iw, 400); text(c, "$1.45", cx, 196 + p1 * 0.795, p1, ANTON, 400, ENG);
      const y2 = 196 + p1 * 0.795 + 30;
      const p2 = fit(c, "TRILLION", ANTON, 400, iw, 260, 0.02); text(c, "TRILLION", cx, y2 + p2 * 0.795, p2, ANTON, 400, ENG, "center", 0.02);
      const y3 = y2 + p2 * 0.795 + 26; c.fillStyle = ENG; c.fillRect(cx - iw / 2, y3, iw, 5);     // the source line sits clear above the inner border rule
      const p3 = fit(c, "FORBES, JUNE 16", FIG, 800, iw, 70, 0.08); text(c, "FORBES, JUNE 16", cx, y3 + 22 + p3 * 0.74, p3, FIG, 800, ENG, "center", 0.08);
    } else {
      const p0 = 104; text(c, "BELOW", cx, 150, p0, ANTON, 400, ENG, "center", 0.3);
      c.fillStyle = ENG; c.fillRect(cx - iw / 2, 176, iw * 0.24, 5); c.fillRect(cx + iw / 2 - iw * 0.24, 176, iw * 0.24, 5);
      const p1 = fit(c, "$700", ANTON, 400, iw * 0.86, 330); text(c, "$700", cx, 200 + p1 * 0.795, p1, ANTON, 400, ENG);
      const y2 = 200 + p1 * 0.795 + 26;
      const p2 = fit(c, "BILLION", ANTON, 400, iw, 230, 0.02); text(c, "BILLION", cx, y2 + p2 * 0.795, p2, ANTON, 400, ENG, "center", 0.02);
      const y3 = y2 + p2 * 0.795 + 24; c.fillStyle = ENG; c.fillRect(cx - iw / 2, y3, iw, 5);
      const p3 = fit(c, "JULY 27", FIG, 800, iw * 0.6, 66, 0.1); text(c, "JULY 27", cx, y3 + 20 + p3 * 0.74, p3, FIG, 800, ENG, "center", 0.1);
    }
  });
};
// the back of a flag: plain brushed brass with an engraved double border
export const flagBackTex = () => canvasTex("c45_flagback", 1024, 912, (c, w, h) => {
  brassPlate(c, w, h, 41); engraveBorder(c, w, h, 24, 7);
  // an engine-turned rosette (guilloché): overlapping fine circles round the centre, inside an engraved ring
  c.save(); c.translate(w / 2, h / 2);
  c.strokeStyle = "rgba(60,40,8,0.42)"; c.lineWidth = 1.6;
  for (let k = 0; k < 48; k++) { const a = (k / 48) * Math.PI * 2; c.beginPath(); c.arc(Math.cos(a) * 118, Math.sin(a) * 118, 190, 0, Math.PI * 2); c.stroke(); }
  c.strokeStyle = "rgba(255,238,180,0.35)"; c.lineWidth = 1.2;
  for (let k = 0; k < 48; k++) { const a = ((k + 0.5) / 48) * Math.PI * 2; c.beginPath(); c.arc(Math.cos(a) * 118, Math.sin(a) * 118, 190, 0, Math.PI * 2); c.stroke(); }
  c.strokeStyle = ENG; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 322, 0, Math.PI * 2); c.stroke(); c.lineWidth = 2.5; c.beginPath(); c.arc(0, 0, 338, 0, Math.PI * 2); c.stroke();
  c.fillStyle = ENG; c.beginPath(); c.arc(0, 0, 16, 0, Math.PI * 2); c.fill();
  c.restore();
  for (const [x, y] of [[70, 70], [w - 70, 70], [70, h - 70], [w - 70, h - 70]]) { c.fillStyle = ENG; c.beginPath(); c.moveTo(x, y - 20); c.lineTo(x + 20, y); c.lineTo(x, y + 20); c.lineTo(x - 20, y); c.closePath(); c.fill(); }
});
export const makerTex = () => canvasTex("c45_maker", 1536, 320, (c, w, h) => {
  brassPlate(c, w, h, 7); engraveBorder(c, w, h, 14, 5);
  const p = fit(c, "THE FORTUNE RECORDER", ANTON, 400, w - 190, 200, 0.06);
  text(c, "THE FORTUNE RECORDER", w / 2, h / 2 + p * 0.37, p, ANTON, 400, ENG, "center", 0.06);
});
// small engraved knob legends
export const legendTex = (s) => canvasTex("c45_leg_" + s, 384, 128, (c, w, h) => {
  brassPlate(c, w, h, s.length * 5); engraveBorder(c, w, h, 8, 3);
  const p = fit(c, s, FIG, 800, w - 90, 62, 0.14); text(c, s, w / 2, h / 2 + p * 0.36, p, FIG, 800, ENG, "center", 0.14);
});
// the desk card (0.40 × 0.28 m): cream stock, a navy double rule, TRILLIONAIRE in bold serif caps, POSTED JULY 24, 2026 under it;
// the upper half is left clear — the stamp lands there
export const CARD = { w: 0.4, h: 0.28 };
export const cardTex = () => canvasTex("c45_card", 2048, 1434, (c, w, h) => {
  c.fillStyle = "#F5F0E2"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { c.strokeStyle = `rgba(130,112,76,${0.03 + rnd(i) * 0.06})`; c.lineWidth = 1; const x = rnd(i + 7) * w, y = rnd(i + 9) * h, a = rnd(i + 11) * 6.28, l = 6 + rnd(i + 13) * 18; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); }
  c.strokeStyle = NAVY; c.lineWidth = 9; c.strokeRect(38, 38, w - 76, h - 76); c.lineWidth = 3; c.strokeRect(58, 58, w - 116, h - 116);
  // corner ornaments
  for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { const x = sx > 0 ? 58 : w - 58, y = sy > 0 ? 58 : h - 58; c.fillStyle = NAVY; c.beginPath(); c.moveTo(x, y); c.lineTo(x + sx * 46, y); c.lineTo(x, y + sy * 46); c.closePath(); c.fill(); }
  // the word: bold serif caps, a little condensed so it runs big across the card
  const word = "TRILLIONAIRE", sq = 0.64, tw = w - 180;   // UPGRADE: set larger (the framing now holds the whole press)
  c.font = `700 100px ${SERIF}`; const px = (100 * tw) / (c.measureText(word).width * sq);
  c.save(); c.translate(w / 2, 1015); c.scale(sq, 1); c.font = `700 ${px}px ${SERIF}`; c.fillStyle = "#101B30"; c.textAlign = "center"; c.textBaseline = "alphabetic"; c.fillText(word, 0, 0); c.restore();
  c.fillStyle = NAVY; c.fillRect(w / 2 - 520, 1082, 1040, 5); c.fillRect(w / 2 - 520, 1096, 1040, 2);
  text(c, "POSTED JULY 24, 2026", w / 2, 1206, 76, FIG, 700, NAVY, "center", 0.2);
});
// the stamp's impression (0.31 × 0.10 m): "(FORMER)" in ink, uneven like a real rubber stamp (starved patches, a heavier edge, specks)
export const INK = { w: 0.31, h: 0.1 };
export const inkTex = () => canvasTex("c45_ink", 1600, 516, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  const s = "(FORMER)";
  const p = fit(c, s, ANTON, 400, w - 130, 460, 0.03);
  text(c, s, w / 2, h / 2 + p * 0.375, p, ANTON, 400, "#A81C14", "center", 0.03);
  // a heavier rim of ink round each letter (the rubber's edge squeezes the ink outward)
  c.globalCompositeOperation = "source-atop";
  c.strokeStyle = "rgba(96,10,6,0.55)"; c.lineWidth = 8; c.font = `400 ${p}px ${ANTON}`; c.textAlign = "center"; track(c, 0.03 * p); c.strokeText(s, w / 2 + (0.03 * p) / 2, h / 2 + p * 0.375); track(c, 0);
  // density: a few broad, soft lighter and darker fields, then a fine grain
  for (let i = 0; i < 16; i++) { const x = rnd(i + 3) * w, y = rnd(i + 5) * h, r = 120 + rnd(i + 7) * 220; const g = c.createRadialGradient(x, y, 0, x, y, r); const col = i % 3 === 0 ? "88,6,2" : "255,214,200"; g.addColorStop(0, `rgba(${col},${0.1 + rnd(i + 9) * 0.1})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,220,206" : "80,6,2"},${0.05 + rnd(i + 9) * 0.12})`; c.fillRect(rnd(i + 3) * w, rnd(i + 5) * h, 1 + rnd(i + 7) * 2.5, 1 + rnd(i + 11) * 2.5); }
  // starved ink: pinholes, soft-edged dry patches and a few dry streaks along the stroke of the press (the paper shows through)
  c.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(0,0,0,${0.2 + rnd(i + 1) * 0.5})`; const x = rnd(i + 21) * w, y = rnd(i + 23) * h; c.beginPath(); c.arc(x, y, 0.5 + rnd(i + 25) * 1.6, 0, 6.29); c.fill(); }
  for (let i = 0; i < 12; i++) { const x = rnd(i + 31) * w, y = rnd(i + 33) * h, r = 40 + rnd(i + 37) * 90; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(0,0,0,${0.16 + rnd(i + 35) * 0.2})`); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 70; i++) { const x = rnd(i + 51) * w, y = rnd(i + 53) * h, l = 30 + rnd(i + 55) * 120; c.strokeStyle = `rgba(0,0,0,${0.1 + rnd(i + 57) * 0.22})`; c.lineWidth = 0.8 + rnd(i + 59) * 1.8; c.beginPath(); c.moveTo(x, y); c.lineTo(x + l, y + (rnd(i + 61) - 0.5) * 6); c.stroke(); }
  c.globalCompositeOperation = "source-over";
});
// ── the room ─────────────────────────────────────────────────────────────────────────────────
// painted panelling: a fine vertical grain under the paint (grey: multiplied by the material colour)
export const paintTex = () => { const t = canvasTex("c45_paint", 512, 512, (c, w, h) => {
  c.fillStyle = "#8A8A8A"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const x = rnd(i) * w; c.strokeStyle = `rgba(${rnd(i + 1) < 0.5 ? "0,0,0" : "255,255,255"},${0.03 + rnd(i + 2) * 0.06})`; c.lineWidth = 0.6 + rnd(i + 3) * 1.8; c.beginPath(); c.moveTo(x, 0); for (let y = 0; y <= h; y += 32) c.lineTo(x + Math.sin(y * 0.02 + i) * 2.5, y); c.stroke(); }
  for (let i = 0; i < 20000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "255,255,255"},${rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
}); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
// a bay of the record stacks (2.0 × 3.4 m): seven shelves of leather ledgers with gilt bands and stamped titles, shelf shadows, a label rail
export const stacksTex = () => { const t = canvasTex("c45_stacks", 1024, 1740, (c, w, h) => {
  c.fillStyle = "#0B1730"; c.fillRect(0, 0, w, h);
  const rows = 7, rh = h / rows;
  const cols = ["#16305C", "#1B3A6E", "#122647", "#20457F", "#0F2140", "#274F8C", "#1A2F55", "#2B3F66"];
  for (let r = 0; r < rows; r++) {
    const y0 = r * rh, yb = y0 + rh - 26;
    let x = 14;
    for (let k = 0; x < w - 30; k++) {
      const s = r * 97 + k * 13, bw = 34 + rnd(s) * 34, bh = rh * (0.62 + rnd(s + 1) * 0.24), lean = rnd(s + 2) < 0.06 ? 0.09 : 0;
      c.save(); c.translate(x + bw / 2, yb); c.rotate(lean);
      const g = c.createLinearGradient(-bw / 2, 0, bw / 2, 0); const col = cols[Math.floor(rnd(s + 3) * cols.length)];
      g.addColorStop(0, "#081226"); g.addColorStop(0.18, col); g.addColorStop(0.6, col); g.addColorStop(1, "#060E1E");
      c.fillStyle = g; c.fillRect(-bw / 2, -bh, bw - 2, bh);
      c.fillStyle = "rgba(214,174,92,0.85)"; for (const q of [0.12, 0.2, 0.78, 0.86]) c.fillRect(-bw / 2 + 2, -bh * q - 2, bw - 6, 3);
      c.save(); c.translate(0, -bh * 0.5); c.rotate(-Math.PI / 2); c.font = `700 ${Math.min(17, bw * 0.4)}px Figtree`; c.fillStyle = "rgba(226,190,110,0.9)"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText(["LEDGER", "RECORDS", "DAY BOOK", "JOURNAL", "REGISTER"][Math.floor(rnd(s + 5) * 5)], 0, 0); c.restore();
      c.restore();
      x += bw + 1 + (rnd(s + 7) < 0.08 ? 26 : 0);
    }
    // the shelf board, its lip and the shadow it throws on the books below
    c.fillStyle = "#1C3157"; c.fillRect(0, yb, w, 26); c.fillStyle = "rgba(140,170,220,0.25)"; c.fillRect(0, yb, w, 3);
    const sg = c.createLinearGradient(0, y0, 0, y0 + rh * 0.42); sg.addColorStop(0, "rgba(0,0,0,0.78)"); sg.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = sg; c.fillRect(0, y0, w, rh * 0.42);
  }
  c.fillStyle = "#1C3157"; c.fillRect(0, 0, 12, h); c.fillRect(w - 12, 0, 12, h);
}); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
// a leather ledger's cover / spine for the stack on the console (gilt rules, a stamped title)
export const ledgerTex = (k) => canvasTex("c45_ledger" + k, 512, 128, (c, w, h) => {
  c.fillStyle = ["#17335F", "#0F2444", "#1F447C"][k % 3]; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "150,180,230"},${rnd(i + 1) * 0.09})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  c.fillStyle = "#D9B25E"; for (const x of [40, 52, w - 56, w - 44]) c.fillRect(x, 8, 4, h - 16);
  text(c, ["RECORDS, 2026", "DAY BOOK, JUNE", "DAY BOOK, JULY"][k % 3], w / 2, h / 2 + 15, 44, FIG, 800, "#E2BE6C", "center", 0.1);
});
// soft contact shadows
export const blobTex = () => canvasTex("c45_blob", 128, 128, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.35, "rgba(0,0,0,0.78)"); g.addColorStop(0.7, "rgba(0,0,0,0.25)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
});
export const rectTex = () => canvasTex("c45_rect", 128, 128, (c, w, h) => {
  c.shadowColor = "rgba(0,0,0,1)"; c.shadowBlur = 16; c.shadowOffsetX = 1000; c.fillStyle = "#000"; c.fillRect(30 - 1000, 30, w - 60, h - 60);
});
// the blue night through the end window of the stacks
export const nightTex = () => canvasTex("c45_night", 64, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#3D6FB8"); g.addColorStop(1, "#17386F"); c.fillStyle = g; c.fillRect(0, 0, w, h); });

// ── UPGRADE (room C, v1 → final) ─────────────────────────────────────────────────────────────
// the spine of an upright ledger on the wall shelf (gilt bands, a stamped title running up the spine, a paper label)
export const spineTex = (k) => canvasTex("c45_spine" + k, 256, 1024, (c, w, h) => {
  const col = ["#17335F", "#0F2444", "#1F447C", "#243B63", "#12305A"][k % 5];
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "#060E1E"); g.addColorStop(0.2, col); g.addColorStop(0.7, col); g.addColorStop(1, "#081226");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${rnd(i + k) < 0.5 ? "0,0,0" : "150,180,230"},${rnd(i + 1) * 0.09})`; c.fillRect(rnd(i + 2 + k) * w, rnd(i + 3) * h, 2, 2); }
  c.fillStyle = "#D9B25E"; for (const q of [0.07, 0.1, 0.24, 0.27, 0.74, 0.77, 0.9, 0.93]) c.fillRect(10, h * q, w - 20, 7);
  c.save(); c.translate(w / 2, h * 0.5); c.rotate(-Math.PI / 2);
  text(c, ["LEDGER", "RECORDS", "DAY BOOK", "JOURNAL", "REGISTER"][k % 5], 0, 34, 96, FIG, 800, "#E2BE6C", "center", 0.12); c.restore();
  c.fillStyle = "#EDE6D2"; c.fillRect(46, h * 0.8, w - 92, 76); c.strokeStyle = "#0E2A5A"; c.lineWidth = 3; c.strokeRect(52, h * 0.8 + 6, w - 104, 64);
  text(c, "2026", w / 2, h * 0.8 + 54, 44, FIG, 800, "#0E2A5A", "center", 0.06);
});
// glass with ONE fixed reflection streak (painted into the pane: it never flickers with the view)
export const streakTex = () => canvasTex("c45_streak", 256, 512, (c, w, h) => {
  c.clearRect(0, 0, w, h); c.fillStyle = "rgba(200,222,255,0.16)"; c.fillRect(0, 0, w, h);
  c.save(); c.translate(w / 2, h / 2); c.rotate(-0.5);
  for (const [x, ww, a] of [[-40, 34, 0.5], [8, 10, 0.34], [52, 4, 0.22]]) { const g = c.createLinearGradient(x - ww, 0, x + ww, 0); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, `rgba(255,255,255,${a})`); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(x - ww, -h, 2 * ww, 2 * h); }
  c.restore();
});
