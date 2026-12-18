// @ts-nocheck
// ★ V41 builder C — THE BOARDROOM's printed and material textures (plan + catch). Every texture is drawn with kit.canvasTex (after the
//   house fonts have loaded), keys prefixed c41_. Real print only: the share certificate's engraved layout, the bands, the engraved
//   brass plates, the time lock's dials and number wheels — no grey placeholder lines.
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { SERIF, SANS, line, para, rule, grain } from "./print_type";

const rep = (t, rx, ry) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(rx, ry); c.needsUpdate = true; return c; };

// ── materials' surfaces ─────────────────────────────────────────────────────────────────────────────────────────────────────
/** walnut: long flowing grain, darker latewood streaks, pores */
export const walnutTex = (key = "a", base = "#4B3022", rx = 1, ry = 1) => rep(canvasTex("c41_walnut_" + key, 1024, 512, (c, w, h) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 240; i++) {
    const y0 = rnd(i * 3 + 1) * h, amp = 4 + rnd(i * 5 + 2) * 16, ph = rnd(i * 7 + 3) * 6.28, fr = 1.5 + rnd(i * 11) * 3;
    const dk = rnd(i * 13 + 4);
    c.strokeStyle = dk > 0.5 ? `rgba(28,15,8,${0.12 + dk * 0.25})` : `rgba(120,78,48,${0.08 + dk * 0.18})`;
    c.lineWidth = 0.6 + rnd(i * 17) * 2.6;
    c.beginPath();
    for (let x = 0; x <= w; x += 8) { const y = y0 + amp * Math.sin((x / w) * fr * 6.28 + ph) + 3 * Math.sin(x / 37 + i); x ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.stroke();
  }
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(20,10,5,${0.15 + rnd(i) * 0.25})`; c.fillRect(rnd(i + 7) * w, rnd(i + 9) * h, 2 + rnd(i + 2) * 5, 1); }
}), rx, ry);
/** brushed steel: fine horizontal streaks */
export const brushedTex = (rx = 1, ry = 1) => rep(canvasTex("c41_brushed", 512, 512, (c, w, h) => {
  c.fillStyle = "#9AA6B6"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1400; i++) {
    const y = rnd(i * 3 + 1) * h, l = 40 + rnd(i * 5) * 300, x = rnd(i * 7) * w, v = rnd(i * 9);
    c.fillStyle = v > 0.5 ? `rgba(230,236,244,${0.08 + v * 0.12})` : `rgba(40,50,64,${0.06 + v * 0.12})`;
    c.fillRect(x, y, l, 1); c.fillRect(x - w, y, l, 1);
  }
}), rx, ry);
/** navy leather: pebble grain */
export const leatherTex = () => rep(canvasTex("c41_leather", 512, 512, (c, w, h) => {
  c.fillStyle = "#1C2A44"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { const v = rnd(i * 3); c.fillStyle = v > 0.5 ? `rgba(90,110,150,${0.05 + 0.1 * v})` : `rgba(5,10,20,${0.1 + 0.2 * v})`; const s = 1 + rnd(i * 5) * 3; c.beginPath(); c.arc(rnd(i * 7) * w, rnd(i * 11) * h, s, 0, 6.28); c.fill(); }
}), 2, 2);
/** the boardroom carpet: deep navy, a fine woven texture and a lighter border line pattern */
export const carpetTex = (rx, ry) => rep(canvasTex("c41_carpet", 512, 512, (c, w, h) => {
  c.fillStyle = "#14223C"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 16000; i++) { const v = rnd(i * 3 + 2); c.fillStyle = v > 0.55 ? `rgba(70,95,140,${0.06 + v * 0.08})` : `rgba(0,5,15,${0.1 + v * 0.15})`; c.fillRect(rnd(i * 7) * w, rnd(i * 13) * h, 2, 2); }
  c.strokeStyle = "rgba(60,84,128,0.35)"; c.lineWidth = 3;
  for (let k = 0; k < 4; k++) { const o = 64 + k * 128; c.beginPath(); c.moveTo(o, 0); c.lineTo(o + 64, 64); c.lineTo(o, 128); c.stroke(); }
}), rx, ry);
/** the night city beyond the windows (fog makes it blue): lit window grids on dark towers */
export const cityTex = () => canvasTex("c41_city", 1024, 512, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0A1E3C"); g.addColorStop(0.7, "#173A6A"); g.addColorStop(1, "#204A80");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  let x = 0, i = 0;
  while (x < w) {
    const bw = 40 + rnd(i * 3) * 90, bh = 120 + rnd(i * 5) * 300;
    c.fillStyle = `rgb(${10 + rnd(i) * 10},${20 + rnd(i + 1) * 14},${38 + rnd(i + 2) * 20})`; c.fillRect(x, h - bh, bw, bh);
    for (let yy = h - bh + 10; yy < h - 6; yy += 12) for (let xx = x + 5; xx < x + bw - 6; xx += 9) {
      const r = rnd(xx * 7.1 + yy * 3.3 + i); if (r > 0.72) { c.fillStyle = r > 0.93 ? "rgba(255,214,150,0.85)" : "rgba(170,200,240,0.55)"; c.fillRect(xx, yy, 5, 6); }
    }
    x += bw + 4 + rnd(i * 9) * 20; i++;
  }
});

// ── the share certificate (BERKSHIRE HATHAWAY INC. · CLASS A COMMON STOCK): green guilloche border, an engraved allegorical building ──
export const CERT_W = 2048, CERT_H = 1366;   // paper 0.30 × 0.20 m
const GREEN = "#1F5E43", GREEN2 = "#3B8A63", INK = "#14261E";
const guilloche = (c, x, y, w, h, band) => {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.rect(x + band, y + band, w - 2 * band, h - 2 * band); c.clip("evenodd");
  c.fillStyle = "#E7EFE4"; c.fillRect(x, y, w, h);
  const per = 2 * (w + h);
  const at = (s) => { s = ((s % per) + per) % per; if (s < w) return [x + s, y, 0, 1]; s -= w; if (s < h) return [x + w, y + s, -1, 0]; s -= h; if (s < w) return [x + w - s, y + h, 0, -1]; s -= w; return [x, y + h - s, 1, 0]; };
  for (let k = 0; k < 9; k++) {
    c.strokeStyle = k % 2 ? GREEN2 : GREEN; c.lineWidth = 1.3; c.beginPath();
    for (let s = 0; s <= per; s += 3) {
      const [px, py, nx, ny] = at(s);
      const o = band * (0.5 + 0.42 * Math.sin(s / 14 + k * 0.7) * Math.cos(s / 61 + k));
      const X = px + nx * o, Y = py + ny * o; s ? c.lineTo(X, Y) : c.moveTo(X, Y);
    }
    c.stroke();
  }
  c.restore();
  c.strokeStyle = GREEN; c.lineWidth = 4; c.strokeRect(x, y, w, h); c.lineWidth = 2; c.strokeRect(x + band, y + band, w - 2 * band, h - 2 * band);
};
const rosette = (c, cx, cy, r, color = GREEN) => {
  c.strokeStyle = color; c.lineWidth = 1.1;
  for (let k = 0; k < 36; k++) { c.beginPath(); for (let t = 0; t <= 6.3; t += 0.04) { const rr = r * (0.55 + 0.45 * Math.cos(6 * t)); const a = t + (k * Math.PI) / 18; const X = cx + rr * Math.cos(a) * 0.5 + r * 0.5 * Math.cos(t + k), Y = cy + rr * Math.sin(a) * 0.5 + r * 0.5 * Math.sin(t + k); t ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); }
  c.beginPath(); c.arc(cx, cy, r * 1.02, 0, 6.29); c.lineWidth = 3; c.stroke();
};
/** the engraved vignette: a generic classical building (columns, pediment, steps) in an oval of fine hatching — no person */
const vignette = (c, cx, cy, rw, rh) => {
  c.save(); c.beginPath(); c.ellipse(cx, cy, rw, rh, 0, 0, 6.29); c.clip();
  c.fillStyle = "#EEF1E6"; c.fillRect(cx - rw, cy - rh, rw * 2, rh * 2);
  c.strokeStyle = INK; c.lineWidth = 1.2;
  for (let y = cy - rh; y < cy + rh; y += 5) { c.globalAlpha = 0.25 + 0.5 * ((y - cy + rh) / (2 * rh)) * 0.4; c.beginPath(); c.moveTo(cx - rw, y); c.lineTo(cx + rw, y); c.stroke(); }   // sky hatching
  c.globalAlpha = 1;
  const bw = rw * 1.15, base = cy + rh * 0.55, top = cy - rh * 0.05;
  c.fillStyle = "#F4F5EE"; c.fillRect(cx - bw / 2, top, bw, base - top);
  // pediment
  c.beginPath(); c.moveTo(cx - bw / 2 - 14, top); c.lineTo(cx, top - rh * 0.34); c.lineTo(cx + bw / 2 + 14, top); c.closePath(); c.fillStyle = "#F4F5EE"; c.fill(); c.lineWidth = 2.4; c.stroke();
  for (let k = 1; k < 12; k++) { const t = k / 12; c.lineWidth = 0.9; c.beginPath(); c.moveTo(cx - (bw / 2) * (1 - t) - 6, top - rh * 0.34 * t * 0.02 - 4); c.lineTo(cx - (bw / 2) * (1 - t), top - rh * 0.34 * t); c.stroke(); }
  c.lineWidth = 2.4; c.strokeRect(cx - bw / 2 - 14, top, bw + 28, 16);
  // columns with fluting and shading on the right
  const n = 8;
  for (let i = 0; i < n; i++) {
    const x = cx - bw / 2 + 12 + (i * (bw - 24)) / (n - 1), cw = 20;
    c.lineWidth = 1.6; c.strokeRect(x - cw / 2, top + 22, cw, base - top - 34);
    for (let k = 1; k < 4; k++) { c.lineWidth = 0.8; c.beginPath(); c.moveTo(x - cw / 2 + (k * cw) / 4, top + 26); c.lineTo(x - cw / 2 + (k * cw) / 4, base - 14); c.stroke(); }
    for (let y = top + 24; y < base - 12; y += 4) { c.lineWidth = 0.7; c.beginPath(); c.moveTo(x + cw / 2 - 5, y); c.lineTo(x + cw / 2, y); c.stroke(); }
    c.lineWidth = 1.6; c.strokeRect(x - cw / 2 - 4, top + 16, cw + 8, 6); c.strokeRect(x - cw / 2 - 4, base - 14, cw + 8, 6);
  }
  // the dark interior between the columns
  for (let y = top + 24; y < base - 14; y += 3) { c.globalAlpha = 0.35; c.lineWidth = 0.8; c.beginPath(); c.moveTo(cx - bw / 2 + 24, y); c.lineTo(cx + bw / 2 - 24, y); c.stroke(); }
  c.globalAlpha = 1;
  // steps and ground
  for (let k = 0; k < 4; k++) { c.lineWidth = 1.6; c.strokeRect(cx - bw / 2 - 20 - k * 12, base - 8 + k * 9, bw + 40 + k * 24, 9); }
  for (let y = base + 30; y < cy + rh; y += 4) { c.lineWidth = 1; c.globalAlpha = 0.55; c.beginPath(); c.moveTo(cx - rw, y); c.lineTo(cx + rw, y + 2); c.stroke(); }
  c.restore(); c.globalAlpha = 1;
  c.strokeStyle = GREEN; c.lineWidth = 5; c.beginPath(); c.ellipse(cx, cy, rw, rh, 0, 0, 6.29); c.stroke();
  c.lineWidth = 1.5; c.beginPath(); c.ellipse(cx, cy, rw + 9, rh + 9, 0, 0, 6.29); c.stroke();
};
export const certTex = () => canvasTex("c41_cert", CERT_W, CERT_H, (c, w, h) => {
  c.fillStyle = "#F3EFE0"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 9000, rnd, "90,90,60", 0.02, 0.04, 1.6);
  guilloche(c, 40, 40, w - 80, h - 80, 90);
  [[180, 180], [w - 180, 180], [180, h - 180], [w - 180, h - 180]].forEach(([x, y]) => rosette(c, x, y, 70));
  // the number / shares boxes
  const box = (x, lab) => { c.strokeStyle = GREEN; c.lineWidth = 3; c.strokeRect(x, 270, 330, 120); c.fillStyle = "#EAF1E6"; c.fillRect(x + 3, 273, 324, 114); line(c, lab, x + 165, 305, { w: 700, px: 26, fam: SERIF, color: GREEN, align: "center", track: 4 }); rosette(c, x + 165, 355, 24, GREEN2); };
  box(250, "NUMBER"); box(w - 580, "SHARES");
  vignette(c, w / 2, 330, 300, 170);
  line(c, "INCORPORATED UNDER THE LAWS OF THE STATE OF DELAWARE", w / 2, 560, { w: 700, px: 30, fam: SERIF, color: INK, align: "center", track: 3 });
  line(c, "BERKSHIRE HATHAWAY INC.", w / 2, 690, { w: 700, px: 118, fam: SERIF, color: GREEN, align: "center", track: 6 });
  line(c, "CLASS A COMMON STOCK", w / 2, 770, { w: 700, px: 48, fam: SERIF, color: INK, align: "center", track: 10 });
  rule(c, 560, 800, w - 560, 2, GREEN);
  line(c, "THIS CERTIFIES THAT", 260, 870, { w: 700, px: 34, fam: SERIF, color: INK, track: 3 });
  rule(c, 700, 872, w - 260, 2, INK);
  line(c, "is the owner of", 260, 940, { w: 400, px: 34, fam: SERIF, color: INK, style: "italic" });
  rule(c, 520, 942, w - 260, 2, INK);
  para(c, "FULLY PAID AND NON-ASSESSABLE SHARES OF THE CLASS A COMMON STOCK OF BERKSHIRE HATHAWAY INC., transferable on the books of the Corporation by the holder hereof in person or by duly authorized attorney upon surrender of this Certificate properly endorsed. This Certificate is not valid until countersigned and registered by the Transfer Agent and Registrar. IN WITNESS WHEREOF, the Corporation has caused this Certificate to be signed by its duly authorized officers.",
    260, 1010, w - 520, { w: 400, px: 29, lh: 1.3, fam: SERIF, color: INK, justify: true });
  // the seal between the signature lines
  rosette(c, w / 2, 1190, 72, GREEN2);
  c.fillStyle = "#EEF2E8"; c.beginPath(); c.arc(w / 2, 1190, 44, 0, 6.29); c.fill();
  line(c, "SEAL", w / 2, 1200, { w: 700, px: 26, fam: SERIF, color: GREEN, align: "center", track: 5 });
  rule(c, 300, 1200, 760, 2, INK); rule(c, w - 760, 1200, w - 300, 2, INK);
  line(c, "SECRETARY", 530, 1236, { w: 700, px: 24, fam: SERIF, color: INK, align: "center", track: 4 });
  line(c, "CHAIRMAN OF THE BOARD", w - 530, 1236, { w: 700, px: 24, fam: SERIF, color: INK, align: "center", track: 4 });
});
/** the stack's sides: the cut edges of hundreds of sheets (fine cream lines with darker gaps), the green border showing on some edges */
export const edgesTex = () => canvasTex("c41_edges", 512, 512, (c, w, h) => {
  c.fillStyle = "#E9E3D2"; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 2) { const v = rnd(y * 3.1); c.fillStyle = v > 0.6 ? `rgba(70,60,40,${0.12 + v * 0.12})` : `rgba(255,252,240,${0.1 + v * 0.2})`; c.fillRect(0, y, w, 1); }
  for (let i = 0; i < 60; i++) { const y = Math.floor(rnd(i * 7) * h); c.fillStyle = "rgba(40,95,70,0.18)"; c.fillRect(0, y, w, 1); }
});
/** the belly band round the tall block: kraft-white band printed 99.5% · TO CHARITY (front) — figure in Anton, legend in Figtree */
export const bandTex = (big, small, key) => canvasTex("c41_band_" + key, 2048, 546, (c, w, h) => {
  c.fillStyle = "#F4F1E8"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 3000, rnd, "80,70,50", 0.02, 0.04, 2);
  c.fillStyle = "#0B3A78"; c.fillRect(0, 0, w, 26); c.fillRect(0, h - 26, w, 26);
  const fs = 230;
  c.font = `400 ${fs}px Anton`; const bw = c.measureText(big).width;
  c.font = `700 120px Figtree`; const sw = small ? c.measureText(small).width : 0;
  const gap = small ? 90 : 0, tot = bw + gap + sw, x0 = (w - tot) / 2;
  line(c, big, x0, h / 2 + fs * 0.36, { w: 400, px: fs, fam: "Anton", color: "#0B2547" });
  if (small) {
    c.fillStyle = "#0B2547"; c.beginPath(); c.arc(x0 + bw + gap / 2, h / 2, 12, 0, 6.29); c.fill();
    line(c, small, x0 + bw + gap, h / 2 + 43, { w: 700, px: 120, fam: "Figtree", color: "#0B2547", track: 6 });
  }
});
/** the sliver's cross band (lying on its top): 0.5% */
export const sliverBandTex = () => canvasTex("c41_tag", 1024, 614, (c, w, h) => {
  // the 0.5 % tag (0.15 × 0.09 m) lying on the top certificate of the two left behind
  c.fillStyle = "#F4F1E8"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 1500, rnd, "80,70,50", 0.02, 0.04, 2);
  c.strokeStyle = "#0B3A78"; c.lineWidth = 16; c.strokeRect(14, 14, w - 28, h - 28);
  line(c, "0.5%", w / 2, h / 2 + 125, { w: 400, px: 340, fam: "Anton", color: "#0B2547", align: "center" });
});

// ── engraved brass: name plates (table), lock plates (vault), the time-lock legend ───────────────────────────────────────────
const brassBase = (c, w, h, key) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#C9A35A"); g.addColorStop(0.45, "#E2C27A"); g.addColorStop(1, "#A9833F");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 700; i++) { const v = rnd(i * 5 + key); c.fillStyle = v > 0.5 ? `rgba(255,240,200,${0.05 + v * 0.06})` : `rgba(90,60,20,${0.04 + v * 0.06})`; c.fillRect(rnd(i * 3 + key) * w, rnd(i * 7 + key) * h, 40 + rnd(i) * 160, 1); }
};
const engrave = (c, s, x, y, px, fam, wgt = 400, track = 0) => {
  // a cut letter: a light lower-right lip, the dark cut itself
  line(c, s, x + 2, y + 2, { w: wgt, px, fam, color: "rgba(255,236,190,0.55)", align: "center", track });
  line(c, s, x, y, { w: wgt, px, fam, color: "#1E1408", align: "center", track });
};
export const namePlateTex = (name) => canvasTex("c41_np_" + name, 1024, 288, (c, w, h) => {
  brassBase(c, w, h, name.length * 13);
  c.strokeStyle = "rgba(60,40,10,0.75)"; c.lineWidth = 6; c.strokeRect(18, 18, w - 36, h - 36);
  c.strokeStyle = "rgba(255,236,190,0.5)"; c.lineWidth = 2; c.strokeRect(26, 26, w - 52, h - 52);
  engrave(c, name, w / 2, h / 2 + 50, 140, SERIF, 700, 16);
});
export const lockPlateTex = (name) => canvasTex("c41_lp_" + name, 1024, 256, (c, w, h) => {
  brassBase(c, w, h, name.length * 7 + 3);
  c.strokeStyle = "rgba(60,40,10,0.8)"; c.lineWidth = 5; c.strokeRect(14, 14, w - 28, h - 28);
  engrave(c, name, w / 2, h / 2 + 44, 124, SERIF, 700, 18);
});
export const legendTex = () => canvasTex("c41_legend", 1024, 160, (c, w, h) => {
  brassBase(c, w, h, 77);
  c.strokeStyle = "rgba(60,40,10,0.8)"; c.lineWidth = 4; c.strokeRect(10, 10, w - 20, h - 20);
  engrave(c, "ALL SHARES GIVEN BY", w / 2, h / 2 + 26, 74, SERIF, 700, 10);
});
export const brassPlainTex = () => canvasTex("c41_brass", 256, 256, (c, w, h) => brassBase(c, w, h, 5));
export const lockMakerTex = () => canvasTex("c41_tlplate", 1024, 128, (c, w, h) => {
  brassBase(c, w, h, 31);
  engrave(c, "TIME LOCK  ·  THREE MOVEMENTS", w / 2, h / 2 + 18, 52, SERIF, 700, 8);
});

// ── the time lock: a 72-hour movement's enamel dial, and the number wheels (a real calendar time lock's date drums) ─────────────
export const dialTex = (k) => canvasTex("c41_dial_" + k, 512, 512, (c, w, h) => {
  const cx = w / 2, cy = h / 2, R = w / 2 - 6;
  c.fillStyle = "#1A1F28"; c.fillRect(0, 0, w, h);
  const g = c.createRadialGradient(cx - 40, cy - 60, 20, cx, cy, R); g.addColorStop(0, "#FBFAF4"); g.addColorStop(1, "#E4E0D2");
  c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R, 0, 6.29); c.fill();
  c.strokeStyle = "#1B1B1B";
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * 6.2832 - Math.PI / 2, big = i % 6 === 0;
    c.lineWidth = big ? 5 : 2; c.beginPath(); c.moveTo(cx + Math.cos(a) * (R - 8), cy + Math.sin(a) * (R - 8)); c.lineTo(cx + Math.cos(a) * (R - (big ? 40 : 24)), cy + Math.sin(a) * (R - (big ? 40 : 24))); c.stroke();
    if (big) line(c, String(i), cx + Math.cos(a) * (R - 78), cy + Math.sin(a) * (R - 78) + 14, { w: 700, px: 38, fam: SERIF, color: "#151515", align: "center" });
  }
  line(c, "HOURS", cx, cy + 92, { w: 700, px: 30, fam: SERIF, color: "#3A3A3A", align: "center", track: 6 });
  line(c, "MOVEMENT " + ["I", "II", "III"][k], cx, cy - 70, { w: 700, px: 26, fam: SERIF, color: "#3A3A3A", align: "center", track: 4 });
  c.strokeStyle = "#7E6A3A"; c.lineWidth = 6; c.beginPath(); c.arc(cx, cy, R, 0, 6.29); c.stroke();
});
/** a number wheel: N cells around the circumference (u), each one value; the cell's top at the canvas top (v up) */
export const wheelTex = (vals, key) => canvasTex("c41_wheel_" + key, 256, 128 * vals.length, (c, w, h) => {
  const ch = h / vals.length;
  vals.forEach((v, i) => {
    const y0 = i * ch;
    const g = c.createLinearGradient(0, y0, 0, y0 + ch); g.addColorStop(0, "#D9D4C6"); g.addColorStop(0.5, "#F7F4EC"); g.addColorStop(1, "#D9D4C6");
    c.fillStyle = g; c.fillRect(0, y0, w, ch);
    c.fillStyle = "rgba(0,0,0,0.25)"; c.fillRect(0, y0, w, 2);
    const px = v.length > 2 ? 74 : 104;
    line(c, v, w / 2, y0 + ch / 2 + px * 0.36, { w: 700, px, fam: SANS, color: "#111111", align: "center" });
  });
});
