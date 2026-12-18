// @ts-nocheck
// ★ V41 builder A — THE LINE's props in the calendar vault: 60 years behind, 8 ahead.
//   · YearBlocks: the torn pages of every year since 1965, each year a thick block of torn day pages (0.26 × 0.074 × 0.2 m — 365 sheets),
//     stacked six high as a long low wall along the back wall (left of the door): 1965 … 2026, oldest bottom-left; each block's spine is
//     its pages' edges with a paper band printed with its year; the paper yellows with age; each column's top block shows its last page
//     (DECEMBER 31 of its year). 2026 is the last, short column.
//   · YearCabinet: a walnut wall cabinet of eight cubbies (2 × 4) right after the wall, a fresh calendar pad in each, its card cover stamped
//     2027 … 2034 in gold; a small brass picture light over every cubby, switched on one after another (lit(k) 0..1).
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd, Glow } from "./kit";
import { SERIF, SANS } from "./print_type";
import { ShadeLayer } from "./a_shade";
import { vaultMats } from "./a_vault";
import { dayOf } from "./a_calendar";
import { FIGURE } from "./fonts3d";

export const YB = { x0: -4.78, w: 0.26, h: 0.074, d: 0.2, gapX: 0.01, gapY: 0.002, zBack: 0.05, courses: 8, y0: 1965, y1: 2026 };
export const colX = (i) => YB.x0 + YB.w / 2 + i * (YB.w + YB.gapX);
export const YB_N = YB.y1 - YB.y0 + 1;   // 62 years
export const blockAt = (yr) => { const n = yr - YB.y0, i = Math.floor(n / YB.courses), j = n % YB.courses; return { i, j, x: colX(i), y: j * (YB.h + YB.gapY) + YB.h / 2, z: YB.zBack + YB.d / 2 }; };
export const CAB = { x: -2.19, y0: 0.5, cw: 0.27, ch: 0.33, t: 0.025, d: 0.22, zBack: 0.05 };   // rev 1: zBack 0.03 → 0.05 (hangs in front of the line's panelling, a_linewall)
export const CAB_W = 2 * CAB.cw + 3 * CAB.t, CAB_H = 4 * CAB.ch + 5 * CAB.t;
/** the centre of cubby k (0 = 2027 top-left … 7 = 2034 bottom-right), local front plane */
export const cubby = (k) => { const r = Math.floor(k / 2), c = k % 2; return { x: CAB.x - CAB_W / 2 + CAB.t + CAB.cw / 2 + c * (CAB.cw + CAB.t), y: CAB.y0 + CAB_H - CAB.t - CAB.ch / 2 - r * (CAB.ch + CAB.t) }; };

const ageOf = (yr) => (YB.y1 - yr) / (YB.y1 - YB.y0);
const paperOf = (a) => `hsl(${46 - a * 8}, ${20 + a * 30}%, ${76 - a * 14}%)`;
// a block's spine: the pages' torn edges (uneven lines) and, round the block, a printed currency-style BAND with its year.
// ★ rev 1 (Timur, 59 s: "make the numbers … a lot more eye-catching, change the design, the font"): the band is a deep-navy bank strap,
//   printed like a currency band — a fine guilloche of interlaced sine waves, a gold double border, a dotted inner rule, small star
//   ornaments either side — and the year in ANTON (the film's figure face) in warm ivory, cap height ≈ 55 % of the band, with a soft
//   ink shadow; the band ages with its year (older = a touch faded) but keeps its contrast.
const spineTex = (yr) => canvasTex(`a41_spine2_${yr}`, 768, 220, (c, w, h) => {
  const a = ageOf(yr);
  c.fillStyle = paperOf(a); c.fillRect(0, 0, w, h);
  for (let y = 1; y < h; y += 2.2) { c.fillStyle = `rgba(${70 + a * 30},${60 + a * 10},40,${0.1 + rnd(y * 3 + yr) * 0.28})`; c.fillRect(0, y, w, 1.2); }
  for (let i = 0; i < 18; i++) { const y = rnd(i * 9 + yr) * h; c.fillStyle = `rgba(60,48,30,${0.22 + rnd(i + yr) * 0.25})`; c.fillRect(0, y, w, 2); }
  for (let i = 0; i < 110; i++) { const y = rnd(i + yr) * h; c.fillStyle = `rgba(255,255,250,${0.2 + rnd(i * 2 + yr) * 0.3})`; c.fillRect(rnd(i * 5 + yr) * w * 0.9, y, 30 + rnd(i * 7) * 130, 1.4); }
  // the band (62 % of the spine), its paper edges catching a little light, a soft shadow where it wraps the pages
  const bw = Math.round(w * 0.62), bx = Math.round((w - bw) / 2);
  c.fillStyle = "rgba(40,30,15,0.35)"; c.fillRect(bx - 4, 0, 4, h); c.fillRect(bx + bw, 0, 4, h);
  const L = 1 - a * 0.18;   // fade with age
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, `rgb(${Math.round(26 * L + 20 * a)},${Math.round(44 * L + 14 * a)},${Math.round(82 * L + 8 * a)})`);
  g.addColorStop(1, `rgb(${Math.round(18 * L + 20 * a)},${Math.round(32 * L + 14 * a)},${Math.round(62 * L + 8 * a)})`);
  c.fillStyle = g; c.fillRect(bx, 0, bw, h);
  // guilloche: interlaced sine waves across the band
  c.save(); c.beginPath(); c.rect(bx, 0, bw, h); c.clip();
  c.lineWidth = 1.1;
  for (let k = 0; k < 14; k++) {
    c.strokeStyle = k % 2 ? "rgba(120,160,215,0.22)" : "rgba(200,170,100,0.16)";
    c.beginPath();
    for (let x = bx; x <= bx + bw; x += 3) { const y = h / 2 + Math.sin((x - bx) / 23 + k * 0.45) * (h * 0.42) * Math.cos((x - bx) / 97 + k * 0.2); x === bx ? c.moveTo(x, y) : c.lineTo(x, y); }
    c.stroke();
  }
  c.restore();
  // the gold double border, a dotted inner rule
  c.strokeStyle = "#D2AE62"; c.lineWidth = 3; c.strokeRect(bx + 9, 9, bw - 18, h - 18);
  c.lineWidth = 1.2; c.strokeRect(bx + 16, 16, bw - 32, h - 32);
  c.fillStyle = "rgba(210,174,98,0.8)"; for (let x = bx + 26; x < bx + bw - 26; x += 7) { c.fillRect(x, 22, 2.5, 2.5); c.fillRect(x, h - 24.5, 2.5, 2.5); }
  // a dark field behind the year so it reads at a glance
  const fw = 330, fx = (w - fw) / 2;
  c.fillStyle = "rgba(8,16,34,0.55)"; c.fillRect(fx, 30, fw, h - 60);
  c.strokeStyle = "rgba(210,174,98,0.9)"; c.lineWidth = 1.5; c.strokeRect(fx, 30, fw, h - 60);
  // star ornaments either side, short rules
  const star = (x, y, r) => { c.beginPath(); for (let i = 0; i < 10; i++) { const q = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; c.lineTo(x + Math.cos(q) * rr, y + Math.sin(q) * rr); } c.closePath(); c.fill(); };
  c.fillStyle = "#E2BF72";
  [bx + (fx - bx) / 2, fx + fw + (bx + bw - fx - fw) / 2].forEach((x) => { star(x, h / 2, 15); c.fillRect(x - 20, h / 2 + 26, 40, 2); c.fillRect(x - 20, h / 2 - 28, 40, 2); });
  // the year: Anton, warm ivory, an ink shadow
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.font = `400 150px ${FIGURE}`; if ("letterSpacing" in c) c.letterSpacing = "8px";
  c.fillStyle = "rgba(0,0,0,0.5)"; c.fillText(String(yr), w / 2 + 6, h / 2 + 57);
  c.fillStyle = "#F6EBCB"; c.fillText(String(yr), w / 2 + 4, h / 2 + 54);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
});
const sideTex = (bucket) => canvasTex(`a41_ybside_${bucket}`, 256, 64, (c, w, h) => {
  const a = bucket / 4;
  c.fillStyle = paperOf(a); c.fillRect(0, 0, w, h);
  for (let y = 1; y < h; y += 1.6) { c.fillStyle = `rgba(90,75,50,${0.08 + rnd(y * 3 + bucket) * 0.2})`; c.fillRect(0, y, w, 0.8); }
});
// a column's top block shows its last page, lying flat: DECEMBER 31 (landscape layout: the numeral left, the words right)
const lastPageTex = (yr) => canvasTex(`a41_last_${yr}`, 640, 492, (c, w, h) => {
  const a = ageOf(yr);
  c.fillStyle = paperOf(a * 0.8); c.fillRect(0, 0, w, h);
  for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(120,100,70,${rnd(i + yr) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  c.fillStyle = "#121318"; c.textAlign = "center"; c.textBaseline = "alphabetic"; c.font = `700 300px ${SERIF}`; c.fillText("31", 190, 350);
  c.fillStyle = "#B0242B"; c.fillRect(360, 110, 4, 290);
  c.textAlign = "left"; c.font = `700 40px ${SANS}`; c.fillText(dayOf(yr, 11, 31), 388, 170);
  c.fillStyle = "#152542"; c.font = `700 46px ${SERIF}`; c.fillText("DECEMBER", 388, 250);
  c.font = `700 70px ${SERIF}`; c.fillText(String(yr), 388, 350);
  c.fillStyle = "rgba(60,50,40,0.25)"; for (let x = 0; x < w; x += 12) c.fillRect(x, 26, 6, 2);
});
// ★ rev 1 (Timur: "make the books … more detailed and more realistic"; "make sure the months captions don't go over the borders"):
//   each year is a bound desk-calendar volume. Its cover: navy pebble-grain leather, a gilt-tooled double border with corner fleurons,
//   the year blind-stamped in gold (a dark debossed edge under the gilt), a gilt rule, and an ivory paper LABEL in a gilt frame carrying
//   JANUARY – DECEMBER — the line is measured and set so it always sits inside the label with ≥ 9 % margin each side.
const coverTex = (yr) => canvasTex(`a41_cover2_${yr}`, 640, 800, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w * 0.3, h); g.addColorStop(0, "#1A365F"); g.addColorStop(1, "#11284A");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  // pebble grain: small soft cells (2–4 px), low contrast
  for (let i = 0; i < 9000; i++) { const x = rnd(i + 2) * w, y = rnd(i + 3) * h, r = 1.2 + rnd(i + 4) * 1.8; c.fillStyle = `rgba(${rnd(i) < 0.5 ? "4,10,24" : "110,140,190"},${0.05 + rnd(i + 1) * 0.07})`; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); }
  // gilt
  const gold = (y0, y1) => { const q = c.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, "#F2D898"); q.addColorStop(0.5, "#C69A48"); q.addColorStop(1, "#E9CB82"); return q; };
  c.strokeStyle = "#C9A04E"; c.lineWidth = 5; c.strokeRect(30, 30, w - 60, h - 60);
  c.lineWidth = 1.6; c.strokeRect(44, 44, w - 88, h - 88);
  // corner fleurons (a small gilt lozenge + dots)
  c.fillStyle = "#D4AE60";
  [[44, 44], [w - 44, 44], [44, h - 44], [w - 44, h - 44]].forEach(([x, y]) => {
    c.beginPath(); c.moveTo(x, y - 14); c.lineTo(x + 14, y); c.lineTo(x, y + 14); c.lineTo(x - 14, y); c.closePath(); c.fill();
    c.fillStyle = "#1A365F"; c.beginPath(); c.arc(x, y, 4, 0, 6.283); c.fill(); c.fillStyle = "#D4AE60";
  });
  // the year: debossed edge + gilt
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.font = `700 196px ${SERIF}`;
  c.fillStyle = "rgba(0,0,0,0.55)"; c.fillText(String(yr), w / 2 + 3, 372);
  c.fillStyle = gold(200, 372); c.fillText(String(yr), w / 2, 368);
  // gilt rule with a central lozenge
  c.fillStyle = "#D8B66C"; c.fillRect(120, 410, w / 2 - 140, 3); c.fillRect(w / 2 + 20, 410, w / 2 - 140, 3);
  c.beginPath(); c.moveTo(w / 2, 400); c.lineTo(w / 2 + 11, 411.5); c.lineTo(w / 2, 423); c.lineTo(w / 2 - 11, 411.5); c.closePath(); c.fill();
  // the label: ivory paper in a gilt frame
  const lx = 96, lw = w - 192, ly = 470, lh = 120;
  c.fillStyle = "#C9A04E"; c.fillRect(lx - 8, ly - 8, lw + 16, lh + 16);
  c.fillStyle = "#1A365F"; c.fillRect(lx - 3, ly - 3, lw + 6, lh + 6);
  c.fillStyle = "#EFE6CF"; c.fillRect(lx, ly, lw, lh);
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(120,100,70,${rnd(i + yr) * 0.06})`; c.fillRect(lx + rnd(i + 7) * lw, ly + rnd(i + 8) * lh, 2, 2); }
  c.strokeStyle = "rgba(60,48,30,0.55)"; c.lineWidth = 1.2; c.strokeRect(lx + 8, ly + 8, lw - 16, lh - 16);
  // the months line, fitted: ≥ 9 % margin each side inside the label
  const txt = "JANUARY – DECEMBER", maxW = lw * 0.82;
  let px = 40; c.font = `700 ${px}px ${SANS}`;
  const track = 3; const meas = () => c.measureText(txt).width + track * (txt.length - 1);
  while (meas() > maxW && px > 14) { px -= 1; c.font = `700 ${px}px ${SANS}`; }
  if ("letterSpacing" in c) c.letterSpacing = `${track}px`;
  c.fillStyle = "#14284A"; c.textBaseline = "middle"; c.fillText(txt, w / 2 + track / 2, ly + lh / 2 - 12);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  const days = (yr % 4 === 0 && (yr % 100 !== 0 || yr % 400 === 0)) ? 366 : 365;   // 2028 and 2032 are leap years
  c.font = `italic 400 26px ${SERIF}`; c.fillStyle = "#4A3C28"; c.fillText(`${days} days`, w / 2, ly + lh / 2 + 26);
  // wear: a slightly lighter rubbed rim along the edges
  c.strokeStyle = "rgba(150,175,215,0.12)"; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
});
// the page block's edges: hundreds of fine sheets (ivory), a slightly darker gilt-free fore-edge
const pageEdgeTex = (horiz) => canvasTex(`a41_pageedge_${horiz ? "h" : "v"}`, 256, 256, (c, w, h) => {
  c.fillStyle = "#EDE5D2"; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 2) { c.fillStyle = `rgba(90,75,50,${0.06 + rnd(x + 1) * 0.16})`; horiz ? c.fillRect(0, x, w, 1) : c.fillRect(x, 0, 1, h); }
  for (let i = 0; i < 12; i++) { const x = rnd(i * 7 + 3) * w; c.fillStyle = "rgba(255,255,250,0.35)"; horiz ? c.fillRect(0, x, w, 1) : c.fillRect(x, 0, 1, h); }
});
// the spine: navy book cloth with four raised gilt bands
const spineClothTex = (yr) => canvasTex(`a41_padspine_${yr}`, 64, 512, (c, w, h) => {
  c.fillStyle = "#132B4E"; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 3) { c.fillStyle = "rgba(140,170,215,0.05)"; c.fillRect(0, y, w, 1); }
  for (let x = 0; x < w; x += 3) { c.fillStyle = "rgba(0,0,0,0.06)"; c.fillRect(x, 0, 1, h); }
  [0.14, 0.3, 0.7, 0.86].forEach((t) => { c.fillStyle = "#C9A04E"; c.fillRect(0, t * h - 5, w, 3); c.fillRect(0, t * h + 3, w, 3); c.fillStyle = "rgba(0,0,0,0.4)"; c.fillRect(0, t * h + 6, w, 2); });
  c.save(); c.translate(w / 2, h / 2); c.rotate(-Math.PI / 2); c.fillStyle = "#E0BF74"; c.textAlign = "center"; c.textBaseline = "middle";
  c.font = `700 30px ${SERIF}`; c.fillText(String(yr), 0, 0); c.restore();
});
const walnutTex2 = () => canvasTex("a41_walnut2", 1024, 256, (c, w, h) => {
  c.fillStyle = "#3B2619"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 120; i++) {
    const y0 = rnd(i * 3 + 9) * h, a = 1 + rnd(i) * 5, per = 160 + rnd(i * 7) * 380, ph = rnd(i * 11) * 6;
    c.strokeStyle = i % 3 ? "#1E120B" : "#5C3C26"; c.globalAlpha = 0.08 + rnd(i * 5) * 0.2; c.lineWidth = 0.6 + rnd(i * 13) * 2.2;
    c.beginPath(); for (let x = 0; x <= w; x += 8) { const y = y0 + a * Math.sin(x / per * 6.28 + ph); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  }
  c.globalAlpha = 1;
});

export const YearBlocks = () => {
  const B = useMemo(() => {
    const geo = new RoundedBoxGeometry(YB.w, YB.h, YB.d, 2, 0.003);
    const sides = [0, 1, 2, 3, 4].map((k) => new THREE.MeshStandardMaterial({ map: sideTex(k), roughness: 0.95 }));
    const items = [];
    for (let yr = YB.y0; yr <= YB.y1; yr++) {
      const b = blockAt(yr), a = ageOf(yr), side = sides[Math.round(a * 4)];
      const isTop = b.j === YB.courses - 1 || yr === YB.y1;
      const front = new THREE.MeshStandardMaterial({ map: spineTex(yr), roughness: 0.92 });
      const top = isTop ? new THREE.MeshStandardMaterial({ map: lastPageTex(yr), roughness: 0.9 }) : side;
      const s = yr * 13;
      items.push({ yr, p: [b.x + (rnd(s) - 0.5) * 0.012, b.y, b.z + (rnd(s + 1) - 0.5) * 0.01], ry: (rnd(s + 2) - 0.5) * 0.035, m: [side, side, top, side, front, side] });
    }
    return { geo, items };
  }, []);
  return (
    <group>
      {B.items.map((it) => <mesh key={it.yr} geometry={B.geo} material={it.m} position={it.p} rotation={[0, it.ry, 0]} />)}
      <ShadeLayer build={(s) => {
        const x0 = YB.x0 - 0.03, x1 = colX(Math.floor((YB_N - 1) / YB.courses)) + YB.w / 2 + 0.03;
        s.floor("rect", [(x0 + x1) / 2 + 0.05, 0.0025, YB.zBack + YB.d / 2 + 0.03], x1 - x0 + 0.12, YB.d + 0.16, 0, 0.6);
        s.edge([(x0 + x1) / 2, 0.0025, YB.zBack + YB.d + 0.002], [1, 0, 0], [0, 0, 1], x1 - x0, 0.14, 0.45);
      }} />
    </group>
  );
};
// the eight fresh pads in the walnut cubby cabinet, a brass picture light over each (lit[k] 0..1)
export const YearCabinet = ({ lit = [] }) => {
  const M = vaultMats();
  const R = useMemo(() => {
    const wal = new THREE.MeshStandardMaterial({ map: walnutTex2(), roughness: 0.4, envMapIntensity: 0.6 });
    const back = new THREE.MeshStandardMaterial({ color: "#1A2C48", roughness: 0.9 });
    const edge = new THREE.MeshStandardMaterial({ color: "#EDE6D6", roughness: 0.95 });
    const covers = Array.from({ length: 8 }, (_, k) => new THREE.MeshStandardMaterial({ map: coverTex(2027 + k), roughness: 0.62, metalness: 0.0, envMapIntensity: 0.3 }));
    const cloth = new THREE.MeshStandardMaterial({ color: "#16305A", roughness: 0.8 });
    const spines = Array.from({ length: 8 }, (_, k) => new THREE.MeshStandardMaterial({ map: spineClothTex(2027 + k), roughness: 0.75 }));
    const pv = new THREE.MeshStandardMaterial({ map: pageEdgeTex(false), roughness: 0.95 }), ph = new THREE.MeshStandardMaterial({ map: pageEdgeTex(true), roughness: 0.95 });
    const padBrass = new THREE.MeshStandardMaterial({ color: "#A07E40", roughness: 0.42, metalness: 1.0, envMapIntensity: 0.8 });
    const off = new THREE.MeshStandardMaterial({ color: "#8A7E6A", roughness: 0.4, emissive: new THREE.Color("#FFC67A"), emissiveIntensity: 0 });
    const bulbs = Array.from({ length: 8 }, () => off.clone());
    return { wal, back, edge, covers, bulbs, cloth, spines, pv, ph, padBrass,
      board: new RoundedBoxGeometry(0.206, 0.254, 0.006, 2, 0.0022), block: new RoundedBoxGeometry(0.19, 0.242, 0.034, 1, 0.0012),
      cover: new RoundedBoxGeometry(0.206, 0.254, 0.0052, 2, 0.002), spine: new RoundedBoxGeometry(0.013, 0.258, 0.0486, 2, 0.0045),
      head: new RoundedBoxGeometry(0.218, 0.024, 0.054, 2, 0.005), rivet: new THREE.CylinderGeometry(0.0045, 0.0045, 0.004, 16),
      hor: new RoundedBoxGeometry(CAB_W, CAB.t, CAB.d, 2, 0.004), ver: new RoundedBoxGeometry(CAB.t, CAB_H, CAB.d, 2, 0.004),
      pad: new RoundedBoxGeometry(0.2, 0.25, 0.045, 2, 0.003), bar: new THREE.CylinderGeometry(0.012, 0.012, 0.17, 20) };
  }, []);
  const zc = CAB.zBack + CAB.d / 2, xL = CAB.x - CAB_W / 2;
  R.bulbs.forEach((m, k) => { m.emissiveIntensity = 2.2 * (lit[k] ?? 0); });
  return (
    <group>
      {/* the carcass: back panel, five shelves, three uprights */}
      <mesh material={R.back} position={[CAB.x, CAB.y0 + CAB_H / 2, CAB.zBack + 0.006]}><boxGeometry args={[CAB_W, CAB_H, 0.012]} /></mesh>
      {Array.from({ length: 5 }, (_, r) => <mesh key={"h" + r} geometry={R.hor} material={R.wal} position={[CAB.x, CAB.y0 + CAB.t / 2 + r * (CAB.ch + CAB.t), zc]} />)}
      {Array.from({ length: 3 }, (_, c) => <mesh key={"v" + c} geometry={R.ver} material={R.wal} position={[xL + CAB.t / 2 + c * (CAB.cw + CAB.t), CAB.y0 + CAB_H / 2, zc]} />)}
      {/* a moulded cornice */}
      <mesh material={R.wal} position={[CAB.x, CAB.y0 + CAB_H + 0.018, zc + 0.008]}><boxGeometry args={[CAB_W + 0.04, 0.036, CAB.d + 0.02]} /></mesh>
      {Array.from({ length: 8 }, (_, k) => {
        const q = cubby(k), floorY = q.y - CAB.ch / 2, lk = lit[k] ?? 0;
        return (
          <group key={k}>
            {/* the pad leaning back against the cubby's back (8°): ivory page edges, the gold-stamped cover */}
            <group position={[q.x, floorY + 0.125 * Math.cos(0.14) + 0.002, CAB.zBack + 0.012 + 0.03 + 0.125 * Math.sin(0.14)]} rotation={[-0.14, 0, 0]}>
              {/* a bound year volume: cloth back board, the page block (fine sheet edges), the leather front cover, a cloth spine with
                  raised gilt bands wrapping the left edge, a brass head binding with two rivets, brass corner guards */}
              <mesh geometry={R.board} material={R.cloth} position={[0, 0, -0.0196]} />
              <mesh geometry={R.block} material={[R.pv, R.cloth, R.ph, R.ph, R.edge, R.edge]} position={[0.004, -0.002, 0]} />
              <mesh geometry={R.cover} material={[R.cloth, R.cloth, R.cloth, R.cloth, R.covers[k], R.cloth]} position={[0, 0, 0.0199]} />
              <mesh geometry={R.spine} material={[R.cloth, R.spines[k], R.cloth, R.cloth, R.cloth, R.cloth]} position={[-0.0985, 0, 0]} />
              <mesh geometry={R.head} material={R.padBrass} position={[0, 0.121, 0]} />
              {[-0.07, 0.07].map((x) => <mesh key={x} geometry={R.rivet} material={R.padBrass} position={[x, 0.121, 0.0285]} rotation={[Math.PI / 2, 0, 0]} />)}
              {[-1, 1].map((sx) => (
                <group key={sx}>
                  <mesh material={R.padBrass} position={[sx * (0.103 - 0.016), -0.127 + 0.0035, 0.0242]}><boxGeometry args={[0.032, 0.007, 0.003]} /></mesh>
                  <mesh material={R.padBrass} position={[sx * (0.103 - 0.0035), -0.127 + 0.007 + 0.0125, 0.0242]}><boxGeometry args={[0.007, 0.025, 0.003]} /></mesh>
                </group>
              ))}
            </group>
            {/* the picture light: a brass bar hood under the shelf above, its bulb strip */}
            <mesh geometry={R.bar} material={M.brass} position={[q.x, q.y + CAB.ch / 2 - 0.016, CAB.zBack + CAB.d - 0.03]} rotation={[0, 0, Math.PI / 2]} />
            <mesh material={R.bulbs[k]} position={[q.x, q.y + CAB.ch / 2 - 0.029, CAB.zBack + CAB.d - 0.034]} userData={{ noShadow: true }}><boxGeometry args={[0.15, 0.006, 0.012]} /></mesh>
            {lk > 0.01 && <pointLight position={[q.x, q.y + CAB.ch / 2 - 0.035, CAB.zBack + CAB.d + 0.01]} color="#FFC27A" intensity={0.2 * lk} distance={0.7} decay={2} />}
            {lk > 0.01 && <Glow position={[q.x, q.y + CAB.ch / 2 - 0.034, CAB.zBack + CAB.d + 0.004]} size={0.12} color="#FFC890" opacity={0.25 * lk} />}
          </group>
        );
      })}
      <ShadeLayer build={(s) => {
        s.edge([CAB.x, CAB.y0 - 0.001, 0.0255], [1, 0, 0], [0, -1, 0], CAB_W + 0.04, 0.12, 0.5);
        // rev 1: the cabinet hangs in front of the line's panelling — its side's contact dark on the dado (below the cap) and on the stile
        s.edge([CAB.x + CAB_W / 2 + 0.001, CAB.y0 + 0.275, 0.0255], [0, 1, 0], [1, 0, 0], 0.55, 0.12, 0.45);
        s.edge([CAB.x + CAB_W / 2 + 0.001, (1.076 + CAB.y0 + CAB_H) / 2, 0.0335], [0, 1, 0], [1, 0, 0], CAB.y0 + CAB_H - 1.076, 0.08, 0.45);
        for (let k = 0; k < 8; k++) { const q = cubby(k); s.floor("rect", [q.x, q.y - CAB.ch / 2 + 0.0012, CAB.zBack + 0.07], 0.24, 0.1, 0, 0.45); }
      }} />
    </group>
  );
};
