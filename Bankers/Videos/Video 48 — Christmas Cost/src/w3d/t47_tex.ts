// @ts-nocheck
// ★ V46 builder T — PRINT for THE LOAN AND THE BILL (loan, steps). Every texture goes through kit.canvasTex (the font race fix), upright
//   and unmirrored; the per-frame tag faces are keyed by their quantised state (never state carried between frames).
//   · sealTex()        the Department of the Treasury seal as cast bronze: bead ring, "THE DEPARTMENT OF THE TREASURY" round the top,
//                      "1789" at the foot, the shield (balance scales in the chief, the chevron with 13 stars, the key below)
//   · strapTex()       the brick's paper strap: cream band, the seal in green ink, guilloche edges
//   · tagTex(side, s)  the manila tag's faces (blank / LOAN / $9,894 / $10,000 + the "3-MONTH BILL" stamp at alpha s)
//   · interestTex()    the second tag: +$106 / INTEREST
//   · riserTex(n)      the carved, gilded tablet on step n's riser: MONTH n
//   · friezeTex()      the frieze inscription: US TREASURY
//   · stoneTex(k)      a plain limestone colour (procedural) under the carved tablets
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { FIGURE, BODY } from "./fonts3d";

const ROMAN = `"Liberation Serif", "Times New Roman", "DejaVu Serif", serif`;
const spacing = (c, px) => { if ("letterSpacing" in c) c.letterSpacing = px + "px"; };

// ── the seal (drawn into any context at centre cx, cy, radius R; ink = the line colour, fill = the field) ────────────────────────────
const star = (c, x, y, r) => {
  c.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.42 : r; c.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); }
  c.closePath(); c.fill();
};
export const drawSeal = (c, cx, cy, R, ink, field, text = true) => {
  c.save();
  // the outer bead ring and the text ring
  c.fillStyle = field; c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.fill();
  c.strokeStyle = ink; c.lineWidth = R * 0.03; c.beginPath(); c.arc(cx, cy, R * 0.97, 0, Math.PI * 2); c.stroke();
  c.fillStyle = ink;
  for (let i = 0; i < 96; i++) { const a = (i / 96) * Math.PI * 2; c.beginPath(); c.arc(cx + R * 0.915 * Math.cos(a), cy + R * 0.915 * Math.sin(a), R * 0.018, 0, Math.PI * 2); c.fill(); }
  c.lineWidth = R * 0.016; c.beginPath(); c.arc(cx, cy, R * 0.865, 0, Math.PI * 2); c.stroke();
  c.lineWidth = R * 0.022; c.beginPath(); c.arc(cx, cy, R * 0.64, 0, Math.PI * 2); c.stroke();
  if (text) {
    // "THE DEPARTMENT OF THE TREASURY" along the top arc (upright letters, reading left → right), "1789" at the foot
    const s = "THE DEPARTMENT OF THE TREASURY", px = R * 0.135, rr = R * 0.705;
    c.font = `700 ${px}px ${ROMAN}`; c.textAlign = "center"; c.textBaseline = "middle";
    const span = Math.PI * 1.22, a0 = -Math.PI / 2 - span / 2;
    const ws = [...s].map((ch) => c.measureText(ch).width + px * 0.06), tot = ws.reduce((a, b) => a + b, 0);
    let acc = 0;
    [...s].forEach((ch, i) => {
      const a = a0 + ((acc + ws[i] / 2) / tot) * span; acc += ws[i];
      c.save(); c.translate(cx + rr * Math.cos(a), cy + rr * Math.sin(a)); c.rotate(a + Math.PI / 2); c.fillText(ch, 0, 0); c.restore();
    });
    // the date along the bottom arc, upright to the reader
    const d = "1789", pd = R * 0.15, rd = R * 0.735, dspan = Math.PI * 0.26;
    c.font = `700 ${pd}px ${ROMAN}`;
    [...d].forEach((ch, i) => {
      const a = Math.PI / 2 + dspan / 2 - (i + 0.5) * (dspan / 4);
      c.save(); c.translate(cx + rd * Math.cos(a), cy + rd * Math.sin(a)); c.rotate(a - Math.PI / 2); c.fillText(ch, 0, 0); c.restore();
    });
    // two small stars between the words and the date
    [Math.PI * 0.5 + 0.42, Math.PI * 0.5 - 0.42].forEach((a) => star(c, cx + R * 0.74 * Math.cos(a), cy + R * 0.74 * Math.sin(a), R * 0.04));
  }
  // the shield (heater shape) inside the inner ring
  const sw = R * 0.62, sh = R * 0.78, sx = cx - sw / 2, sy = cy - sh * 0.5;
  const shield = () => { c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + sw, sy); c.lineTo(sx + sw, sy + sh * 0.55); c.quadraticCurveTo(sx + sw, sy + sh * 0.92, cx, sy + sh); c.quadraticCurveTo(sx, sy + sh * 0.92, sx, sy + sh * 0.55); c.closePath(); };
  shield(); c.lineWidth = R * 0.026; c.stroke();
  c.save(); shield(); c.clip();
  // the balance scales in the upper field
  const by = sy + sh * 0.18;
  c.lineWidth = R * 0.016; c.beginPath(); c.moveTo(cx, sy + sh * 0.05); c.lineTo(cx, sy + sh * 0.3); c.stroke();
  c.beginPath(); c.moveTo(cx - sw * 0.3, by); c.lineTo(cx + sw * 0.3, by); c.stroke();
  [-1, 1].forEach((k) => {
    const px0 = cx + k * sw * 0.3;
    c.lineWidth = R * 0.008; c.beginPath(); c.moveTo(px0, by); c.lineTo(px0 - sw * 0.08, by + sh * 0.12); c.moveTo(px0, by); c.lineTo(px0 + sw * 0.08, by + sh * 0.12); c.stroke();
    c.beginPath(); c.moveTo(px0 - sw * 0.1, by + sh * 0.12); c.quadraticCurveTo(px0, by + sh * 0.2, px0 + sw * 0.1, by + sh * 0.12); c.closePath(); c.fill();
  });
  c.beginPath(); c.arc(cx, sy + sh * 0.05, R * 0.02, 0, Math.PI * 2); c.fill();
  // the chevron with thirteen stars
  const cy0 = sy + sh * 0.62, cyTop = sy + sh * 0.36, bw = sh * 0.13;
  c.beginPath(); c.moveTo(sx - 2, cy0 + bw * 0.5); c.lineTo(cx, cyTop); c.lineTo(sx + sw + 2, cy0 + bw * 0.5); c.lineTo(sx + sw + 2, cy0 + bw * 1.5); c.lineTo(cx, cyTop + bw); c.lineTo(sx - 2, cy0 + bw * 1.5); c.closePath(); c.fill();
  c.fillStyle = field;
  for (let i = 0; i < 13; i++) {
    const t = i / 12, x = sx + t * sw, yMid = cyTop + bw * 0.5 + Math.abs(x - cx) / (sw / 2) * (cy0 + bw * 0.5 - cyTop) * 1.0;
    star(c, x, yMid, bw * 0.34);
  }
  c.fillStyle = ink;
  // the key below the chevron (bow up, bit to the right)
  const ky0 = sy + sh * 0.74, ky1 = sy + sh * 0.95;
  c.lineWidth = R * 0.02; c.beginPath(); c.arc(cx, ky0 + R * 0.03, R * 0.035, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.moveTo(cx, ky0 + R * 0.065); c.lineTo(cx, ky1); c.stroke();
  c.fillRect(cx, ky1 - R * 0.05, R * 0.06, R * 0.022); c.fillRect(cx, ky1 - R * 0.02, R * 0.05, R * 0.02);
  c.restore();
  c.restore();
};

/** the bronze seal over the door: colour map (bronze, darker incised lines) — also used as its bump map */
export const sealTex = () => canvasTex("t47_seal", 2048, 2048, (c, w, h) => {
  const g = c.createRadialGradient(w * 0.42, h * 0.38, 40, w / 2, h / 2, w * 0.55);
  g.addColorStop(0, "#C59A55"); g.addColorStop(0.6, "#9C7236"); g.addColorStop(1, "#6E4E22");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  drawSeal(c, w / 2, h / 2, w * 0.49, "#3A2610", "rgba(0,0,0,0)");
  // a little verdigris in the recesses and wear on the high points
  for (let i = 0; i < 1600; i++) { c.fillStyle = `rgba(${rnd(i) < 0.3 ? "70,110,90" : "255,225,170"},${rnd(i + 1) * 0.06})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 3 + rnd(i + 4) * 6, 2 + rnd(i + 5) * 5); }
});

/** the brick's Treasury strap: cream paper, the seal in green, a guilloche rule each side (canvas x across the strap, y along its wrap) */
export const strapTex = () => canvasTex("t47_strap", 512, 1536, (c, w, h) => {
  c.fillStyle = "#E7E0CB"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 6000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "120,110,80" : "255,255,255"},${rnd(i + 1) * 0.06})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2 + rnd(i + 4) * 3); }
  const green = "#1F5A3A";
  c.strokeStyle = green; c.lineWidth = 2;
  [26, w - 26].forEach((x0) => {
    for (let k = 0; k < 3; k++) { c.beginPath(); for (let y = 0; y <= h; y += 4) { const x = x0 + 9 * Math.sin(y / 11 + k * 2.1); y ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
  });
  c.fillStyle = green; c.fillRect(46, 0, 4, h); c.fillRect(w - 50, 0, 4, h);
  // the seal on the top face (middle third) and on the front face (the third that wraps toward the reader)
  // each third is squashed on the brick (front/back: 0.17 × 0.246 m, top: 0.17 × 0.342 m on 512 × 512 px), so the seal is drawn pre-stretched
  [[h * 0.5, 0.5], [h * 0.17, 0.69], [h * 0.83, 0.69]].forEach(([y, k]) => { c.save(); c.translate(w / 2, y); c.scale(1, k); drawSeal(c, 0, 0, w * 0.36, green, "#E7E0CB"); c.restore(); });
});

// ── the manila tag ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const TAG = { w: 0.52, h: 0.3 };
const manila = (c, w, h, seed) => {
  c.fillStyle = "#D8BE86"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i + seed) < 0.5 ? "120,90,40" : "255,245,215"},${rnd(i + 1 + seed) * 0.07})`; c.fillRect(rnd(i + 2 + seed) * w, rnd(i + 3 + seed) * h, 2 + rnd(i + 7) * 3, 1 + rnd(i + 4) * 2); }
  const v = c.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, w * 0.62); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(80,50,10,0.18)");
  c.fillStyle = v; c.fillRect(0, 0, w, h);
  // a printed double rule inside the edge, the reinforced eyelet at the left
  c.strokeStyle = "#2B3A55"; c.lineWidth = 6; c.strokeRect(30, 30, w - 60, h - 60); c.lineWidth = 2; c.strokeRect(46, 46, w - 92, h - 92);
  c.fillStyle = "#B99A5A"; c.beginPath(); c.arc(92, h / 2, 34, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#6B5326"; c.beginPath(); c.arc(92, h / 2, 16, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "rgba(60,40,10,0.5)"; c.lineWidth = 3; c.beginPath(); c.arc(92, h / 2, 34, 0, Math.PI * 2); c.stroke();
};
/** content: "blank" | "loan" | "buy" ($9,894) | "par" ($10,000); stamp: 0..1 (the 3-MONTH BILL stamp's ink, quantised by the caller) */
export const tagTex = (content, stamp = 0) => canvasTex(`t47_tag_${content}_${Math.round(stamp * 6)}`, 1024, 592, (c, w, h) => {
  manila(c, w, h, content === "blank" ? 11 : content === "loan" ? 23 : 37);
  c.textAlign = "center"; c.textBaseline = "alphabetic"; c.fillStyle = "#13284A";
  const cx = w / 2 + 40;
  if (content === "loan") {
    c.font = `400 330px ${FIGURE}`; spacing(c, 18); c.fillText("LOAN", cx + 9, h / 2 + 160); spacing(c, 0);
  } else if (content === "buy" || content === "par") {
    const s = content === "buy" ? "$9,894" : "$10,000";
    const big = stamp > 0 ? 250 : 300, y = stamp > 0 ? 300 : h / 2 + 140;
    c.font = `400 ${big}px ${FIGURE}`; spacing(c, 6);
    const mw = c.measureText(s).width, sc = Math.min(1, (w - 230) / mw);
    c.save(); c.translate(cx, y); c.scale(sc, 1); c.fillText(s, 0, 0); c.restore(); spacing(c, 0);
    if (stamp > 0) {
      // the rubber stamp: a ruled box, the words in bold condensed capitals, Treasury green, the ink a little uneven
      c.save(); c.globalAlpha = Math.min(1, stamp); c.translate(cx, 440); c.rotate(-0.025);
      c.strokeStyle = "#1F5A3A"; c.fillStyle = "#1F5A3A"; c.lineWidth = 9; c.strokeRect(-370, -88, 740, 140);
      c.font = `400 104px ${FIGURE}`; spacing(c, 6); c.fillText("3-MONTH BILL", 3, 20); spacing(c, 0);
      c.globalCompositeOperation = "destination-out";
      for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(0,0,0,${rnd(i + 5) * 0.35})`; c.fillRect(-340 + rnd(i) * 680, -100 + rnd(i + 1) * 170, 3 + rnd(i + 2) * 8, 2 + rnd(i + 3) * 4); }
      c.restore();
    }
  }
});
export const interestTex = () => canvasTex("t47_interest", 1024, 640, (c, w, h) => {
  manila(c, w, h, 51);
  c.textAlign = "center"; c.fillStyle = "#1F5A3A";
  c.font = `400 270px ${FIGURE}`; spacing(c, 8); c.fillText("+$106", w / 2 + 44, 330); spacing(c, 0);
  c.font = `400 150px ${FIGURE}`; spacing(c, 14); c.fillText("INTEREST", w / 2 + 44, 520); spacing(c, 0);
});

// ── carved stone ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const STONE = "#CFC7B6";
const stoneBase = (c, w, h, seed) => {
  c.fillStyle = STONE; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { const x = rnd(i + seed) * w, y = rnd(i + seed + 1) * h, r = 60 + rnd(i + seed + 2) * 260; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rnd(i) < 0.5 ? "150,140,120" : "235,228,210"},0.16)`); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 14000; i++) { c.fillStyle = `rgba(${rnd(i + seed) < 0.5 ? "90,85,75" : "250,245,235"},${rnd(i + 1 + seed) * 0.12})`; c.fillRect(rnd(i + 2 + seed) * w, rnd(i + 3 + seed) * h, 2, 2); }
};
/** incised, gilded capitals (V-cut: a dark upper-left wall, a lit lower-right wall, the gold leaf in the bottom of the cut) */
const carve = (c, s, x, y, px, fam = ROMAN, track = 0) => {
  c.font = `700 ${px}px ${fam}`; c.textAlign = "center"; c.textBaseline = "alphabetic"; spacing(c, track);
  const o = Math.max(2, px * 0.03);
  c.fillStyle = "rgba(40,30,15,0.85)"; c.fillText(s, x - o, y - o);
  c.fillStyle = "rgba(255,250,235,0.55)"; c.fillText(s, x + o, y + o);
  const g = c.createLinearGradient(0, y - px * 0.8, 0, y);
  g.addColorStop(0, "#F2D488"); g.addColorStop(0.5, "#C9A04A"); g.addColorStop(1, "#8E6A26");
  c.fillStyle = g; c.fillText(s, x, y);
  spacing(c, 0);
};
export const TABLET = { w: 1.5, h: 0.3 };
export const riserTex = (n) => canvasTex(`t47_riser_${n}`, 2560, 512, (c, w, h) => {
  stoneBase(c, w, h, n * 101);
  // the tablet's sunk border line
  c.strokeStyle = "rgba(70,60,45,0.55)"; c.lineWidth = 6; c.strokeRect(22, 22, w - 44, h - 44);
  c.strokeStyle = "rgba(255,250,235,0.35)"; c.lineWidth = 3; c.strokeRect(28, 28, w - 56, h - 56);
  carve(c, `MONTH ${n}`, w / 2, h / 2 + 128, 340, ROMAN, 40);
});
export const friezeTex = () => canvasTex("t47_frieze", 4096, 512, (c, w, h) => {
  stoneBase(c, w, h, 777);
  carve(c, "US TREASURY", w / 2, h / 2 + 125, 340, ROMAN, 90);
});
