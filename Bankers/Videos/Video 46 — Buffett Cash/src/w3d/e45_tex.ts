// @ts-nocheck
// ★ V45 builder E — print and surfaces of the lesson station (THE MULTIPLYING MACHINE). Every canvas goes through kit.canvasTex or the
//   image-and-font gate below (drawn once the $100 scan AND the house fonts are in) — never a module-level canvas.
//   · cashFaceTex()      a slab's cash side: six banded-stack tops of the real $100 scan (2 × 3), tinted the note's real colours
//   · slabSideTex(long)  the slab's cut edges: note edges over certificate-paper edges (the slab is a real composite, see e45_pile)
//   · bandTex()          the mustard currency band: guilloche, rules, rosettes — no figure, no words (FACTCHECK prints only)
//   · plateTex / plateGlow  an engraved brass legend plate and the mask of its letters (the plate lights itself: emissiveMap)
//   · dialTex()          the TODAY'S PRICE dial: cream enamel, LOWER — HIGHER arc, fine ticks, the marks JUN 12 and DEC 17
//   · wheelTex(lead)     a FORTUNE number wheel's rim: ten tall engraved numerals (the lead wheel: "1," and a blank at 0)
//   · paintTex(), benchTex()   painted panelling grain, the bench's black marble
import * as THREE from "three";
import { delayRender, continueRender } from "remotion";
import { FONTS_READY } from "../bnx/fonts";
import { aud } from "../bnx/aud";
import { canvasTex, rnd } from "./kit";
import { FIGURE, BODY } from "./fonts3d";
import { SERIF } from "./print_type";

// ── the $100 scan, preloaded; canvases that compose it are drawn once it AND the fonts are in ──────────────────────────────
const IMG = { img: null, ready: false, waiters: [] };
if (typeof document !== "undefined") {
  const img = new Image();
  const hd = delayRender("e45 img bill100");
  const fin = () => { IMG.ready = true; IMG.waiters.splice(0).forEach((f) => f()); continueRender(hd); };
  const done = () => FONTS_READY.then(fin, fin);
  img.onload = done; img.onerror = done; img.src = aud("bill100.png");
  IMG.img = img;
}
const imgTexCache = new Map();
const imgTex = (key, w, h, draw) => {
  if (imgTexCache.has(key)) return imgTexCache.get(key);
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const go = () => { const g = c.getContext("2d"); draw(g, w, h, IMG.img); t.needsUpdate = true; };
  if (IMG.ready) go(); else { const hd = delayRender("e45 tex " + key); IMG.waiters.push(() => { go(); continueRender(hd); }); }
  imgTexCache.set(key, t);
  return t;
};

// ── the slab's cash side: 2 columns × 3 rows of note-stack tops (slab 0.30 × 0.20 m ↔ 2048 × 1366) ─────────────────────────
export const cashFaceTex = () => imgTex("e45_cashface", 2048, 1366, (c, w, h, img) => {
  c.fillStyle = "#DDE3D2"; c.fillRect(0, 0, w, h);
  const nw = w / 2, nh = h / 3;
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) {
    const x = i * nw, y = j * nh, k = rnd(i * 5 + j * 11 + 2);
    c.save(); c.beginPath(); c.rect(x, y, nw, nh); c.clip();
    c.fillStyle = "#E9ECE2"; c.fillRect(x, y, nw, nh);
    try { c.drawImage(img, x + 3, y + 3, nw - 6, nh - 6); } catch (e) {}
    // the note's real colours over the grey scan (multiply): cream-green paper, the blue 3-D ribbon, the copper inkwell
    c.globalCompositeOperation = "multiply";
    c.fillStyle = "#E6EEDB"; c.fillRect(x, y, nw, nh);
    const sx = (v) => x + 3 + (v / 900) * (nw - 6), sy = (v) => y + 3 + (v / 379) * (nh - 6);
    c.fillStyle = "rgba(90,140,215,0.85)"; c.fillRect(sx(468), y, sx(500) - sx(468), nh);
    c.fillStyle = "rgba(205,140,80,0.75)"; c.fillRect(sx(535), sy(232), sx(612) - sx(535), sy(300) - sy(232));
    c.fillStyle = `rgba(175,198,168,${0.22 + 0.14 * k})`; c.fillRect(x, y, nw, nh);
    c.globalCompositeOperation = "source-over";
    // each stack's rounded shoulders: a soft dark at its four borders
    const g = c.createLinearGradient(x, 0, x + nw, 0); g.addColorStop(0, "rgba(16,26,18,0.34)"); g.addColorStop(0.025, "rgba(0,0,0,0)"); g.addColorStop(0.975, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(16,26,18,0.34)");
    c.fillStyle = g; c.fillRect(x, y, nw, nh);
    const v = c.createLinearGradient(0, y, 0, y + nh); v.addColorStop(0, "rgba(16,26,18,0.4)"); v.addColorStop(0.05, "rgba(0,0,0,0)"); v.addColorStop(0.95, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(16,26,18,0.42)");
    c.fillStyle = v; c.fillRect(x, y, nw, nh);
    c.restore();
  }
  // the joints between the six stacks (a dark hairline with a pale lip)
  c.fillStyle = "rgba(8,14,10,0.8)"; c.fillRect(nw - 2, 0, 4, h); c.fillRect(0, nh - 2, w, 4); c.fillRect(0, 2 * nh - 2, w, 4);
  for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,255,250" : "40,50,40"},${rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1 + rnd(i + 4) * 2, 1 + rnd(i + 5) * 3); }
});
// ── the slab's cut edges. v: 0 (the certificate side) … 1 (the cash side): the lower half is ~230 certificate sheets, the upper half
//    is note stacks (their vertical joints show); a kraft interleaf between the two ───────────────────────────────────────────
export const slabSideTex = (long) => canvasTex("e45_slabside_" + (long ? "L" : "S"), long ? 1024 : 768, 256, (c, w, h) => {
  c.fillStyle = "#E4E1CF"; c.fillRect(0, 0, w, h);
  const half = h / 2;
  // canvas y 0 = v 1 = the cash side
  for (let y = 0; y < half; y += 1.6) { const k = rnd(y * 3.1 + (long ? 1 : 7)); c.fillStyle = k < 0.16 ? "rgba(96,126,96,0.34)" : k < 0.34 ? "rgba(255,255,246,0.4)" : "rgba(150,170,150,0.2)"; c.fillRect(0, y, w, 1); c.fillStyle = `rgba(40,58,46,${0.1 + 0.16 * rnd(y + 5)})`; c.fillRect(0, y + 1, w, 0.6); }
  c.fillStyle = "#D9E0CF"; c.globalAlpha = 0.25; c.fillRect(0, 0, w, half); c.globalAlpha = 1;
  for (let y = half; y < h; y += 2) { const k = rnd(y * 1.7 + 3); c.fillStyle = k > 0.88 ? "rgba(27,79,143,0.5)" : k > 0.84 ? "rgba(138,35,49,0.45)" : `rgba(143,135,112,${0.16 + 0.26 * rnd(y + 9)})`; c.fillRect(0, y, w, 1); }
  // the stacks' joints on the cash half (two columns on a long side, three rows on an end)
  const n = long ? 2 : 3;
  for (let k = 1; k < n; k++) { c.fillStyle = "rgba(10,18,12,0.7)"; c.fillRect((k * w) / n - 1.5, 0, 3, half); }
  c.fillStyle = "rgba(120,96,58,0.9)"; c.fillRect(0, half - 2, w, 4);   // the kraft interleaf
  for (let q = 0; q < 60; q++) { c.globalAlpha = 0.07; c.fillStyle = "#3A3524"; c.fillRect(rnd(q * 5.1 + 2) * w, 0, 1 + rnd(q) * 2, h); }
  c.globalAlpha = 1;
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(10,20,15,0.3)"); g.addColorStop(0.08, "rgba(0,0,0,0)"); g.addColorStop(0.92, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(10,20,15,0.3)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
});
// ── the currency band (mustard paper): fine guilloche borders, rules and rosettes; it wraps round the slab (u along the wrap) ──
export const bandTex = () => canvasTex("e45_band", 1024, 128, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#C39638"); g.addColorStop(0.5, "#E0B75A"); g.addColorStop(1, "#BE8F36");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,240,200" : "110,74,18"},${rnd(i + 1) * 0.1})`; c.fillRect(rnd(i + 3) * w, rnd(i + 9) * h, 2 + rnd(i + 4) * 8, 1); }
  c.fillStyle = "rgba(70,46,8,0.8)"; c.fillRect(0, 8, w, 3); c.fillRect(0, h - 11, w, 3);
  for (let k = 0; k < 5; k++) {
    c.strokeStyle = `rgba(70,46,8,${0.34 + 0.06 * (k % 2)})`; c.lineWidth = 1.1; c.beginPath();
    for (let x = 0; x <= w; x += 2) { const t = x / 16; const y = h / 2 + Math.sin(t + k * 1.26) * 26 * Math.cos(t * 0.25 + k); x ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.stroke();
  }
  for (let x = 64; x < w; x += 128) { c.strokeStyle = "rgba(70,46,8,0.7)"; c.lineWidth = 1.2; for (let k = 0; k < 12; k++) { c.beginPath(); c.ellipse(x, h / 2, 22, 9, (k * Math.PI) / 12, 0, 6.29); c.stroke(); } }
});

// ── engraved brass legend plates (and the mask of their letters, the plate's own light) ───────────────────────────────────
// lines: [{ t, px, y (0…1 of the height, the baseline), track, fam }]
const plateDraw = (lines, glow) => (c, w, h) => {
  if (glow) { c.fillStyle = "#000"; c.fillRect(0, 0, w, h); }
  else {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#DDBB6C"); g.addColorStop(0.5, "#BE9440"); g.addColorStop(1, "#9E7732");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${rnd(i) < 0.6 ? "255,240,200" : "70,46,10"},${rnd(i + 1) * 0.1})`; c.fillRect(rnd(i + 3) * w, rnd(i + 4) * h, 10 + rnd(i + 5) * 50, 1); }
    // an engraved double border with corner dots
    c.strokeStyle = "rgba(50,32,6,0.75)"; c.lineWidth = Math.max(3, h * 0.014); c.strokeRect(h * 0.07, h * 0.07, w - h * 0.14, h - h * 0.14);
    c.lineWidth = Math.max(1.5, h * 0.006); c.strokeRect(h * 0.115, h * 0.115, w - h * 0.23, h - h * 0.23);
  }
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  for (const L of lines) {
    c.font = `${L.w ?? 400} ${L.px}px ${L.fam ?? FIGURE}`; if ("letterSpacing" in c) c.letterSpacing = `${L.track ?? 0}px`;
    const x = w / 2 + (L.track ?? 0) / 2, y = L.y * h;
    if (glow) { c.fillStyle = "#FFFFFF"; c.fillText(L.t, x, y); }
    else {
      c.fillStyle = "rgba(255,246,214,0.6)"; c.fillText(L.t, x + 2, y + 4);   // the cut's lit lower edge
      c.fillStyle = "#221606"; c.fillText(L.t, x, y);
    }
  }
  if ("letterSpacing" in c) c.letterSpacing = "0px";
};
export const plateTex = (key, lines, w, h) => canvasTex("e45_plate_" + key, w, h, plateDraw(lines, false));
export const plateGlow = (key, lines, w, h) => canvasTex("e45_plateglow_" + key, w, h, plateDraw(lines, true));

// ── the TODAY'S PRICE dial (2048², the dial's diameter). Angles: 0 = straight up, + = clockwise (toward HIGHER) ───────────
export const DIAL = { a0: -62, a1: 62, jun: 22, dec: -26, rScale: 0.66 };   // degrees; rScale = the scale arc's radius / the dial's
export const dialTex = () => canvasTex("e45_dial", 2048, 2048, (c, w, h) => {
  const R = w / 2, cx = R, cy = R;
  const g = c.createRadialGradient(cx - 200, cy - 260, 60, cx, cy, R); g.addColorStop(0, "#FBF7EA"); g.addColorStop(0.7, "#F1EBD8"); g.addColorStop(1, "#DDD4BB");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(90,80,50,${rnd(i) * 0.035})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); }
  const INK = "#10203C", P = (deg, r) => { const a = ((deg - 90) * Math.PI) / 180; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
  // the outer rules
  c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.arc(cx, cy, R * 0.955, 0, 6.29); c.stroke(); c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, R * 0.925, 0, 6.29); c.stroke();
  // the scale arc and its ticks (no figures: the dial reads only LOWER — HIGHER)
  const r0 = R * DIAL.rScale;
  c.lineWidth = 7; c.beginPath(); c.arc(cx, cy, r0, ((DIAL.a0 - 90) * Math.PI) / 180, ((DIAL.a1 - 90) * Math.PI) / 180); c.stroke();
  c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, r0 - 74, ((DIAL.a0 - 90) * Math.PI) / 180, ((DIAL.a1 - 90) * Math.PI) / 180); c.stroke();
  for (let d = DIAL.a0; d <= DIAL.a1 + 0.01; d += 2) {
    const major = Math.round(d - DIAL.a0) % 10 === 0, [x0, y0] = P(d, r0), [x1, y1] = P(d, r0 - (major ? 74 : 40));
    c.lineWidth = major ? 7 : 3; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
  }
  // LOWER / HIGHER set along the arc, under its two ends; a fine arrow between them
  const arcText = (s, deg, r, px, track) => {
    c.font = `400 ${px}px ${FIGURE}`; c.fillStyle = INK; c.textAlign = "center"; c.textBaseline = "middle";
    const ws = [...s].map((ch) => c.measureText(ch).width + track), tot = ws.reduce((a, b) => a + b, 0); let acc = -tot / 2;
    [...s].forEach((ch, i) => { const d = deg + ((acc + ws[i] / 2) / r) * (180 / Math.PI); const [x, y] = P(d, r); c.save(); c.translate(x, y); c.rotate((d * Math.PI) / 180); c.fillText(ch, 0, 0); c.restore(); acc += ws[i]; });
  };
  arcText("LOWER", -45, r0 - 150, 124, 12); arcText("HIGHER", 44, r0 - 150, 124, 12);
  c.lineWidth = 5; c.beginPath(); c.arc(cx, cy, r0 - 150, ((-20 - 90) * Math.PI) / 180, ((16 - 90) * Math.PI) / 180); c.stroke();
  for (const [d, s] of [[-20, 1], [16, -1]]) { const [x, y] = P(d, r0 - 150); c.save(); c.translate(x, y); c.rotate((d * Math.PI) / 180); c.beginPath(); c.moveTo(-s * 4, 0); c.lineTo(s * 34, -17); c.lineTo(s * 34, 17); c.closePath(); c.fillStyle = INK; c.fill(); c.restore(); }
  // the two engraved marks: a red lozenge on the arc, a leader, the date outside the arc
  for (const [d, s] of [[DIAL.jun, "JUN 12"], [DIAL.dec, "DEC 17"]]) {
    const [x, y] = P(d, r0 + 2); c.save(); c.translate(x, y); c.rotate((d * Math.PI) / 180);
    c.fillStyle = "#B3262B"; c.beginPath(); c.moveTo(0, 16); c.lineTo(26, -30); c.lineTo(0, -76); c.lineTo(-26, -30); c.closePath(); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke();
    c.restore();
    const [tx, ty] = P(d, r0 + 142); c.save(); c.translate(tx, ty); c.rotate((d * Math.PI) / 180);
    c.font = `400 184px ${FIGURE}`; c.fillStyle = INK; c.textAlign = "center"; c.textBaseline = "middle"; if ("letterSpacing" in c) c.letterSpacing = "4px"; c.fillText(s, 2, 0); if ("letterSpacing" in c) c.letterSpacing = "0px"; c.restore();
  }
  // the maker's lines under the hub (real words only)
  c.font = `700 54px ${SERIF}`; c.fillStyle = INK; c.textAlign = "center"; c.textBaseline = "alphabetic"; if ("letterSpacing" in c) c.letterSpacing = "10px";
  c.fillText("THE EXCHANGE", cx + 5, cy + 400);
  c.font = `italic 400 50px ${SERIF}`; if ("letterSpacing" in c) c.letterSpacing = "2px"; c.fillText("per share, in U.S. dollars", cx, cy + 478);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.lineWidth = 3; c.beginPath(); c.moveTo(cx - 250, cy + 322); c.lineTo(cx + 250, cy + 322); c.stroke();
});

// ── a FORTUNE number wheel's rim: canvas x runs ROUND the wheel (ten faces), y across its width. The numerals are set upright when the
//    wheel's axis is horizontal: each glyph is drawn rotated a quarter turn. Tall condensed engraved figures, navy-black on ivory. ──
export const WHEEL_TEX = { w: 4096, h: 256, hLead: 344 };
export const wheelTex = (lead) => canvasTex("e45_wheel_" + (lead ? "lead" : "n"), WHEEL_TEX.w, lead ? WHEEL_TEX.hLead : WHEEL_TEX.h, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#D9D2BC"); g.addColorStop(0.08, "#F5F0DF"); g.addColorStop(0.92, "#F5F0DF"); g.addColorStop(1, "#D9D2BC");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(90,80,50,${rnd(i + (lead ? 7 : 0)) * 0.04})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 3, 2); }
  const pitch = w / 10, cap = pitch * 0.873;                   // the numeral's cap height along the rim
  c.font = `400 200px ${FIGURE}`; c.textBaseline = "alphabetic";
  const asc = c.measureText("0").actualBoundingBoxAscent || 175; // the face's real figure height, measured (Anton: ≈ 0.875 em)
  const px = (200 * cap) / asc;
  for (let k = 0; k < 10; k++) { c.fillStyle = "rgba(16,32,60,0.28)"; c.fillRect((k + 0.5) * pitch - 1.5, h * 0.06, 3, h * 0.88); }   // engraved divisions
  for (let k = 0; k <= 10; k++) {                               // face k is centred at u = k / 10 (0 again at 10: the rim wraps)
    if (lead && k % 10 === 0) continue;                         // the lead wheel: a blank face at 0
    c.save(); c.translate(k * pitch, h / 2); c.rotate(-Math.PI / 2);
    // after the quarter turn: +x runs across the wheel's width (reading direction), +y (glyph down) runs along the rim (+u)
    c.font = `400 ${px}px ${FIGURE}`; c.textBaseline = "alphabetic"; c.fillStyle = "#0E1B33";
    const s = String(k % 10), mw = c.measureText(s).width;
    const boxW = lead ? h * 0.6 : h * 0.86, sq = Math.min(1, boxW / mw), x0 = lead ? -h * 0.5 + h * 0.06 + boxW / 2 : 0;
    c.save(); c.translate(x0, cap / 2); c.scale(sq, 1); c.textAlign = "center"; c.fillText(s, 0, 0); c.restore();
    if (lead) {                                                 // the lead wheel carries its own comma: "1,"
      const cx0 = -h * 0.5 + h * 0.06 + boxW + h * 0.14, cy0 = cap / 2 - cap * 0.075;
      c.beginPath(); c.arc(cx0, cy0, cap * 0.085, 0, 6.29); c.fill();
      c.beginPath(); c.moveTo(cx0 + cap * 0.085, cy0); c.quadraticCurveTo(cx0 + cap * 0.07, cy0 + cap * 0.2, cx0 - cap * 0.09, cy0 + cap * 0.27); c.lineTo(cx0 - cap * 0.03, cy0 + cap * 0.04); c.closePath(); c.fill();
    }
    c.restore();
  }
});
// ── painted panelling (a fine grain under the paint), used grey as map + bump ─────────────────────────────────────────────
export const paintTex = () => canvasTex("e45_paint", 512, 512, (c, w, h) => {
  c.fillStyle = "#808080"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const x = rnd(i) * w; c.strokeStyle = `rgba(${rnd(i + 1) < 0.5 ? "0,0,0" : "255,255,255"},${0.03 + rnd(i + 2) * 0.06})`; c.lineWidth = 0.6 + rnd(i + 3) * 1.8;
    c.beginPath(); c.moveTo(x, 0); for (let y = 0; y <= h; y += 32) c.lineTo(x + Math.sin(y * 0.02 + i) * 2.5, y); c.stroke(); }
  for (let i = 0; i < 24000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "255,255,255"},${rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
});
// the bench top and the pile's plinth: black-navy marble, pale veins (one slab, no joints)
export const benchTex = () => canvasTex("e45_bench", 1024, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#132746"); g.addColorStop(1, "#0A1830"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let q = 0; q < 40; q++) { const x = rnd(q * 3 + 1) * w, y = rnd(q * 5 + 2) * h, rr = 60 + rnd(q + 7) * 200; const cg = c.createRadialGradient(x, y, 2, x, y, rr); cg.addColorStop(0, "rgba(50,84,150,0.12)"); cg.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = cg; c.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); }
  for (let v = 0; v < 16; v++) {
    const bold = v < 3; c.strokeStyle = bold ? `rgba(214,222,236,${0.2 + rnd(v) * 0.16})` : `rgba(190,200,220,${0.06 + rnd(v) * 0.1})`; c.lineWidth = bold ? 1.4 + rnd(v + 1) * 2 : 0.6 + rnd(v + 1);
    let x = rnd(v * 7 + 2) * w, y = rnd(v * 11 + 3) * h; const a = rnd(v * 13 + 4) * 6.28; c.beginPath(); c.moveTo(x, y);
    for (let q = 0; q < 60; q++) { x += Math.cos(a + (rnd(v * 31 + q * 3) - 0.5) * 1.3) * 18; y += Math.sin(a + (rnd(v * 17 + q * 5) - 0.5) * 1.3) * 18; c.lineTo(x, y); }
    c.stroke();
  }
  for (let i = 0; i < 20000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "200,215,235"},${rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
});
// the sconce's linen
export const linenTex = () => canvasTex("e45_linen", 256, 256, (c, w, h) => {
  c.fillStyle = "#E8CFA6"; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 2) { c.fillStyle = `rgba(120,80,30,${0.06 + rnd(y) * 0.1})`; c.fillRect(0, y, w, 1); }
  for (let x = 0; x < w; x += 2) { c.fillStyle = `rgba(255,240,210,${0.05 + rnd(x + 99) * 0.1})`; c.fillRect(x, 0, 1, h); }
});

// ═══ upgrade round ═══════════════════════════════════════════════════════════════════════════════════════════════════════
// the machine's FRONT PLATE (0.98 × 1.28 m ↔ 1536 × 2006): blued steel, brushed top to bottom, with gilt-filled engraving — a double
// pinstripe border inside the screw line, a fine frame round the magazine and the dial, turned rings round the ×, the flow arrow from
// the × down to the train, the unit beside the FORTUNE legend and the maker's line at the foot. Words only — no figure is printed here.
export const FACE = { W: 0.98, y0: 0.08, H: 1.28 };
export const faceTex = () => canvasTex("e45_face", 1536, 2006, (c, w, h) => {
  const X = (x) => ((x + FACE.W / 2) / FACE.W) * w, Y = (y) => (1 - (y - FACE.y0) / FACE.H) * h, S = w / FACE.W;
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#21416F"); g.addColorStop(0.5, "#1A3560"); g.addColorStop(1, "#142B50");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { const x = rnd(i * 1.3 + 2) * w; c.fillStyle = `rgba(${rnd(i) < 0.5 ? "150,180,225" : "4,10,24"},${0.02 + rnd(i + 1) * 0.05})`; c.fillRect(x, rnd(i + 5) * h, 1 + rnd(i + 3) * 1.5, 60 + rnd(i + 4) * 420); }
  for (let i = 0; i < 26000; i++) { c.fillStyle = `rgba(${rnd(i + 9) < 0.5 ? "0,0,0" : "170,195,235"},${rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  const v = c.createRadialGradient(w / 2, h / 2, h * 0.25, w / 2, h / 2, h * 0.72); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(2,6,16,0.34)"); c.fillStyle = v; c.fillRect(0, 0, w, h);
  const GILT = "#E2C272", CUT = "rgba(3,8,18,0.7)";
  // an engraved stroke: the cut's shadow, then the gilt fill
  const stroke = (draw, lw) => { c.lineWidth = lw + 2; c.strokeStyle = CUT; c.save(); c.translate(1.2, 1.6); draw(); c.stroke(); c.restore(); c.lineWidth = lw; c.strokeStyle = GILT; draw(); c.stroke(); };
  const rr = (x0, y0, x1, y1, r) => () => { const a = X(x0), b = Y(y1), ww = X(x1) - a, hh = Y(y0) - b, q = r * S; c.beginPath(); c.moveTo(a + q, b); c.lineTo(a + ww - q, b); c.quadraticCurveTo(a + ww, b, a + ww, b + q); c.lineTo(a + ww, b + hh - q); c.quadraticCurveTo(a + ww, b + hh, a + ww - q, b + hh); c.lineTo(a + q, b + hh); c.quadraticCurveTo(a, b + hh, a, b + hh - q); c.lineTo(a, b + q); c.quadraticCurveTo(a, b, a + q, b); c.closePath(); };
  // the double pinstripe border
  stroke(rr(-0.435, 0.132, 0.435, 1.308, 0.014), 3.2); stroke(rr(-0.428, 0.139, 0.428, 1.301, 0.01), 1.4);
  // fine frames: the magazine, the gear window, the register
  stroke(rr(-0.285 - 0.163, 1.105 - 0.12, -0.285 + 0.163, 1.105 + 0.12, 0.008), 1.6);
  stroke(rr(-0.452, 0.443, 0.452, 0.877, 0.008), 1.6);
  // the turned rings round the × and round the dial
  for (const r of [0.078, 0.083]) stroke(() => { c.beginPath(); c.arc(X(-0.012), Y(1.135), r * S, 0, 6.2832); }, r > 0.08 ? 2.6 : 1.3);
  stroke(() => { c.beginPath(); c.arc(X(0.285), Y(1.16), 0.1945 * S, Math.PI * 0.62, Math.PI * 1.38); }, 1.4);
  // the flow: from the × down between the two legends to the train
  stroke(() => { c.beginPath(); c.moveTo(X(-0.012), Y(1.045)); c.lineTo(X(-0.012), Y(0.9)); }, 2.4);
  c.fillStyle = GILT; c.beginPath(); c.moveTo(X(-0.012), Y(0.884)); c.lineTo(X(-0.012) - 13, Y(0.884) - 26); c.lineTo(X(-0.012) + 13, Y(0.884) - 26); c.closePath(); c.fill();
  for (const dy of [0.012, 0.03, 0.048]) stroke(() => { c.beginPath(); c.moveTo(X(-0.036), Y(1.0 - dy)); c.lineTo(X(-0.012), Y(1.0 - dy - 0.012)); c.lineTo(X(0.012), Y(1.0 - dy)); }, 1.4);
  // lettering (engraved, gilt-filled)
  const text = (s, x, y, px, fam, track = 0, wt = 400, st = "") => {
    c.font = `${st} ${wt} ${px}px ${fam}`; c.textAlign = "center"; c.textBaseline = "middle"; if ("letterSpacing" in c) c.letterSpacing = `${track}px`;
    c.fillStyle = CUT; c.fillText(s, X(x) + track / 2 + 1.4, Y(y) + 2); c.fillStyle = GILT; c.fillText(s, X(x) + track / 2, Y(y)); if ("letterSpacing" in c) c.letterSpacing = "0px";
  };
  text("IN U.S.", 0.383, 0.425, 30, FIGURE, 5); text("DOLLARS", 0.383, 0.396, 30, FIGURE, 5);
  stroke(() => { c.beginPath(); c.moveTo(X(0.335), Y(0.4105)); c.lineTo(X(0.431), Y(0.4105)); }, 1.2);
  // the maker's line at the foot, between two rules with lozenges
  text("THE EXCHANGE", 0, 0.118, 27, SERIF, 12, 700);
  for (const sx of [-1, 1]) {
    stroke(() => { c.beginPath(); c.moveTo(X(sx * 0.115), Y(0.118)); c.lineTo(X(sx * 0.3), Y(0.118)); }, 1.4);
    c.fillStyle = GILT; c.beginPath(); const lx = X(sx * 0.31), ly = Y(0.118); c.moveTo(lx - 9, ly); c.lineTo(lx, ly - 6); c.lineTo(lx + 9, ly); c.lineTo(lx, ly + 6); c.closePath(); c.fill();
  }
  // a little honest wear: hairline scratches near the crank and the magazine
  for (let i = 0; i < 46; i++) { const x = X(i % 2 ? 0.2 + rnd(i) * 0.22 : -0.42 + rnd(i) * 0.3), y = Y(i % 2 ? 0.5 + rnd(i + 3) * 0.36 : 0.96 + rnd(i + 3) * 0.3), a = rnd(i + 5) * 6.28, l = 14 + rnd(i + 7) * 50; c.strokeStyle = `rgba(190,210,240,${0.05 + rnd(i + 8) * 0.07})`; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); }
});
// the pane over the train, as ONE alpha map (sampled linear: the greys below are sRGB values): a faint tint, a brighter ground edge,
// and its fixed reflection — two soft diagonal streaks of window light in the upper left that die away down the pane
export const glassTex = () => canvasTex("e45_glass3", 1024, 452, (c, w, h) => {
  c.fillStyle = "#000"; c.fillRect(0, 0, w, h);
  c.save(); c.translate(w * 0.2, h * 0.5); c.rotate(0.5);
  for (const [x0, bw, pk] of [[-78, 150, 214], [96, 42, 186], [152, 13, 140]]) {
    const g = c.createLinearGradient(x0, 0, x0 + bw, 0); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.32, `rgba(${pk},${pk},${pk},1)`); g.addColorStop(0.68, `rgba(${pk},${pk},${pk},1)`); g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g; c.fillRect(x0, -h * 1.2, bw, h * 2.4);
  }
  c.restore();
  // the streaks fade down the pane
  const f = c.createLinearGradient(0, 0, w * 0.25, h); f.addColorStop(0, "rgba(0,0,0,0)"); f.addColorStop(0.55, "rgba(0,0,0,0.1)"); f.addColorStop(1, "rgba(0,0,0,0.62)"); c.fillStyle = f; c.fillRect(0, 0, w, h);
  c.globalCompositeOperation = "lighten";
  c.fillStyle = "rgb(70,70,70)"; c.fillRect(0, 0, w, h);                                  // the pane's own faint tint (≈ 6 %)
  c.fillStyle = "rgb(112,112,112)"; c.fillRect(0, 0, w, 5); c.fillRect(0, h - 5, w, 5); c.fillRect(0, 0, 5, h); c.fillRect(w - 5, 0, 5, h);   // the ground edge
  c.globalCompositeOperation = "source-over";
});
// the blank SHUTTER of the FORTUNE row (0.088 × 0.124 m): brass, an engraved double border, a guilloche rosette, reeded bands — no characters
export const shutterTex = () => canvasTex("e45_shutter", 512, 720, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#D9B768"); g.addColorStop(0.5, "#BC923E"); g.addColorStop(1, "#9A7430");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1800; i++) { c.fillStyle = `rgba(${rnd(i) < 0.6 ? "255,240,200" : "70,46,10"},${rnd(i + 1) * 0.1})`; c.fillRect(rnd(i + 3) * w, rnd(i + 4) * h, 8 + rnd(i + 5) * 40, 1); }
  const INK = "rgba(46,30,6,0.8)";
  c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(30, 30, w - 60, h - 60); c.lineWidth = 2.5; c.strokeRect(46, 46, w - 92, h - 92);
  for (const y0 of [66, h - 126]) for (let k = 0; k < 8; k++) { c.fillStyle = k % 2 ? "rgba(255,244,210,0.4)" : INK; c.fillRect(62, y0 + k * 7.5, w - 124, 2.4); }
  c.lineWidth = 1.6;
  for (let k = 0; k < 18; k++) { c.strokeStyle = `rgba(46,30,6,${0.5 + 0.2 * (k % 2)})`; c.beginPath(); c.ellipse(w / 2, h / 2, 150, 58, (k * Math.PI) / 18, 0, 6.29); c.stroke(); }
  c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(w / 2, h / 2, 158, 0, 6.29); c.stroke(); c.lineWidth = 1.5; c.beginPath(); c.arc(w / 2, h / 2, 170, 0, 6.29); c.stroke();
  c.fillStyle = "#C9A050"; c.beginPath(); c.arc(w / 2, h / 2, 22, 0, 6.29); c.fill(); c.strokeStyle = INK; c.lineWidth = 2.5; c.stroke();
});
// a ledger's spine (0.06 × 0.36 m): navy cloth, raised bands, gilt rules, a gilt-stamped title set down the spine
export const spineTex = (key, title, col) => canvasTex("e45_spine_" + key, 128, 768, (c, w, h) => {
  c.fillStyle = col; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "180,200,235"},${rnd(i + 1) * 0.07})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 1); }
  const gd = c.createLinearGradient(0, 0, w, 0); gd.addColorStop(0, "rgba(0,0,0,0.4)"); gd.addColorStop(0.3, "rgba(0,0,0,0)"); gd.addColorStop(0.7, "rgba(255,255,255,0.05)"); gd.addColorStop(1, "rgba(0,0,0,0.45)"); c.fillStyle = gd; c.fillRect(0, 0, w, h);
  for (const y of [70, 150, h - 150, h - 70]) { c.fillStyle = "rgba(0,0,0,0.35)"; c.fillRect(0, y + 7, w, 4); c.fillStyle = "#D8B560"; c.fillRect(8, y, w - 16, 3); c.fillRect(8, y - 9, w - 16, 1.5); }
  c.save(); c.translate(w / 2, h / 2); c.rotate(Math.PI / 2); c.font = `700 40px ${SERIF}`; c.textAlign = "center"; c.textBaseline = "middle"; if ("letterSpacing" in c) c.letterSpacing = "4px"; c.fillStyle = "#E3C474"; c.fillText(title, 0, 3); if ("letterSpacing" in c) c.letterSpacing = "0px"; c.restore();
});
