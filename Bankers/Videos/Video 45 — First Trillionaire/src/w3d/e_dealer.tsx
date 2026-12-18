// @ts-nocheck
// ★ V40 builder E — THE COLLECTIBLES DEALER'S COUNTER (station `sale`): "Later, he sold his copy of the contract for $500."
//   A small stamp-and-coin shop at night (generic: no shop name, no prices on the stock). Metres; floor y 0; the counter's glass top at
//   y TOP, the customer's side (and the camera) toward +z, the dealer's wall at z WALL.
//   · a walnut-and-glass display counter: plinth with a recessed kick, corner posts, brass edge rails, a 12-mm glass top, glass front
//     and ends, and inside on navy velvet the dealer's stock: stamps on a black stock card (USA 13c issues), silver half dollars in
//     2×2 card flips (dated in pencil), a first-day cover with its round FIRST DAY OF ISSUE cancel, a signed card in a sleeve
//   · on the glass: the warm practical — a brass banker's lamp with a blue cased-glass shade — a jeweller's loupe, a fountain pen
//   · the wall behind: shelves of albums (titled spines), the shop's painted board STAMPS · COINS · AUTOGRAPHS / BOUGHT & SOLD,
//     a window onto the blue night
//   · the contract (p_props ContractPages, shared) slides across the glass; the dealer's tag (p_props PriceTag, shared) is laid on it
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, Glow, clamp01 } from "./kit";
import { line, para, rule, grain, SANS, SERIF } from "./print_type";
import { ContractPages, PriceTag, LETTER, TAG } from "./p_props";
import { LightPool, LightWash } from "./e_fx";
import { ShadeLayer, MovingBlob } from "./e_shade";
import { BODY } from "./fonts3d";
import { bookAtlas, shelfBooks } from "./e_books";

export const TOP = 0.952;                    // the glass top's upper face
export const WALL = -1.75;
export const CT = { x0: -1.2, x1: 1.2, z0: -0.4, z1: 0.4 };
export const LAMP = { x: -0.2, z: -0.27 };
export const BULB = [LAMP.x, TOP + 0.315, LAMP.z + 0.02];
// the contract's resting place on the glass (the group origin = page 1's centre) and its yaw
export const REST = { x: -0.04, z: 0.08, ry: -0.07 };
export const START = { x: 0.34, z: 0.25, ry: 0.36 };
// the visual centre of the fanned stack (fan 0.35: pages step +0.06 m in x, +0.012 m in z) — what the camera frames
export const CONTRACT_C = [REST.x + 0.06, TOP, REST.z + 0.012];
export const FAN = 0.35;
const PAGE_TOP = 0.0003 + 2 * 0.0016 + 0.0002;   // the top face of page 1 above the stack's base
// the tag on page 1 (page-local x, z, yaw), clear of the ownership rows (they sit at the page's middle)
export const TAG_ON = { x: 0.048, z: 0.088, ry: 0.42 };

// ── textures ────────────────────────────────────────────────────────────────────────────────────────────────────────────
const MONO = `"Liberation Mono", "DejaVu Sans Mono", monospace`;
const walnutTex = () => canvasTex("e_dl_walnut", 1024, 256, (c, w, h) => {
  c.fillStyle = "#3A2418"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { const y = rnd(i) * h, a = 0.05 + rnd(i + 3) * 0.12; c.strokeStyle = rnd(i + 5) < 0.5 ? `rgba(20,10,6,${a})` : `rgba(120,80,50,${a})`; c.lineWidth = 0.8 + rnd(i + 7) * 2.5; c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= w; x += 32) c.lineTo(x, y + 6 * Math.sin(x / 90 + i) + 3 * Math.sin(x / 23 + i * 1.7)); c.stroke(); }
});
const velvetTex = () => canvasTex("e_dl_velvet", 256, 256, (c, w, h) => { c.fillStyle = "#14254A"; c.fillRect(0, 0, w, h); grain(c, w, h, 6000, (i) => rnd(i + 71), "60,90,150", 0.04, 0.08, 1.2); });
const stampCardTex = () => canvasTex("e_dl_stamps", 1024, 1400, (c, w, h) => {
  c.fillStyle = "#121418"; c.fillRect(0, 0, w, h);
  line(c, "STOCK CARD", 40, 52, { px: 26, fam: SANS, w: 700, color: "#8C93A0", track: 4 });
  const designs = [
    { bg: "#2F5FA8", fg: "#F3F6FB", t: "USA", d: "13c", art: "bell" }, { bg: "#B23A35", fg: "#FFF8F0", t: "USA", d: "13c", art: "flag" },
    { bg: "#2E6A4F", fg: "#F3F6FB", t: "USA", d: "13c", art: "eagle" }, { bg: "#6B4A8E", fg: "#F7F2FF", t: "USA", d: "13c", art: "star" },
    { bg: "#C98A2A", fg: "#1E1A12", t: "USA", d: "13c", art: "bell" }, { bg: "#1E3E6E", fg: "#E8EEF8", t: "USA", d: "13c", art: "flag" },
  ];
  for (let r = 0; r < 5; r++) {
    const y0 = 90 + r * 262;
    c.fillStyle = "rgba(210,225,240,0.16)"; c.fillRect(24, y0 + 118, w - 48, 128);   // the clear strip
    c.fillStyle = "rgba(255,255,255,0.22)"; c.fillRect(24, y0 + 118, w - 48, 3);
    for (let k = 0; k < 6; k++) {
      const d = designs[(r * 2 + k) % designs.length], x = 44 + k * 160, y = y0 + 20, sw = 132, sh = 172;
      if (rnd(r * 9 + k) < 0.12) continue;
      // perforated white margin
      c.fillStyle = "#F4F1E8"; c.fillRect(x, y, sw, sh);
      c.fillStyle = "#121418"; for (let p = 0; p <= sw; p += 11) { c.beginPath(); c.arc(x + p, y, 3.4, 0, 7); c.fill(); c.beginPath(); c.arc(x + p, y + sh, 3.4, 0, 7); c.fill(); }
      for (let p = 0; p <= sh; p += 11) { c.beginPath(); c.arc(x, y + p, 3.4, 0, 7); c.fill(); c.beginPath(); c.arc(x + sw, y + p, 3.4, 0, 7); c.fill(); }
      c.fillStyle = d.bg; c.fillRect(x + 12, y + 12, sw - 24, sh - 24);
      c.fillStyle = d.fg; c.strokeStyle = d.fg; c.lineWidth = 4;
      const cx = x + sw / 2, cy = y + sh / 2 + 6;
      if (d.art === "bell") { c.beginPath(); c.moveTo(cx - 26, cy + 24); c.quadraticCurveTo(cx - 22, cy - 30, cx, cy - 30); c.quadraticCurveTo(cx + 22, cy - 30, cx + 26, cy + 24); c.closePath(); c.fill(); c.fillStyle = d.bg; c.fillRect(cx - 2, cy - 18, 3, 30); }
      if (d.art === "flag") { for (let s = 0; s < 7; s++) { c.fillStyle = s % 2 ? d.bg : d.fg; c.fillRect(cx - 36, cy - 26 + s * 8, 72, 8); } c.fillStyle = "#1E3E6E"; c.fillRect(cx - 36, cy - 26, 30, 24); }
      if (d.art === "eagle") { c.beginPath(); c.moveTo(cx - 40, cy - 4); c.quadraticCurveTo(cx - 10, cy - 30, cx, cy - 6); c.quadraticCurveTo(cx + 10, cy - 30, cx + 40, cy - 4); c.lineTo(cx, cy + 22); c.closePath(); c.fill(); }
      if (d.art === "star") { c.beginPath(); for (let q = 0; q < 10; q++) { const a = -Math.PI / 2 + q * Math.PI / 5, rr = q % 2 ? 12 : 30; c.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a)); } c.closePath(); c.fill(); }
      c.fillStyle = d.fg; c.font = `800 26px ${SANS}`; c.textAlign = "left"; c.fillText(d.t, x + 18, y + 40); c.textAlign = "right"; c.fillText(d.d, x + sw - 18, y + sh - 20);
    }
  }
});
const flipTex = (i) => canvasTex(`e_dl_flip${i}`, 512, 512, (c, w, h) => {
  c.fillStyle = "#EDE6D3"; c.fillRect(0, 0, w, h); grain(c, w, h, 2500, (k) => rnd(k + i * 31), "120,100,70", 0.04, 0.06, 1.4);
  c.strokeStyle = "rgba(120,100,70,0.5)"; c.lineWidth = 3; c.strokeRect(10, 10, w - 20, h - 20);
  const cx = w / 2, cy = h / 2 - 20, r = 150;
  c.fillStyle = "rgba(200,215,235,0.35)"; c.beginPath(); c.arc(cx, cy, r + 14, 0, 7); c.fill();   // the mylar window
  const g = c.createRadialGradient(cx - 50, cy - 60, 10, cx, cy, r); g.addColorStop(0, "#F2F5F8"); g.addColorStop(0.6, "#B9C1CC"); g.addColorStop(1, "#7E8794"); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill();
  c.strokeStyle = "rgba(70,78,92,0.8)"; c.lineWidth = 5; c.beginPath(); c.arc(cx, cy, r - 10, 0, 7); c.stroke();
  // the reverse: a heraldic eagle shield, the legend round the rim
  c.fillStyle = "rgba(80,88,102,0.75)"; c.beginPath(); c.moveTo(cx - 36, cy - 40); c.lineTo(cx + 36, cy - 40); c.lineTo(cx + 36, cy + 10); c.quadraticCurveTo(cx, cy + 56, cx - 36, cy + 10); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(cx - 100, cy - 30); c.quadraticCurveTo(cx - 60, cy - 70, cx - 36, cy - 30); c.lineTo(cx - 36, cy); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(cx + 100, cy - 30); c.quadraticCurveTo(cx + 60, cy - 70, cx + 36, cy - 30); c.lineTo(cx + 36, cy); c.closePath(); c.fill();
  c.save(); c.translate(cx, cy); c.font = `700 22px ${SERIF}`; c.fillStyle = "rgba(60,66,78,0.9)"; c.textAlign = "center";
  const leg = "UNITED STATES OF AMERICA"; for (let k = 0; k < leg.length; k++) { const a = -Math.PI * 0.82 + (k / (leg.length - 1)) * Math.PI * 0.64 * 1.0; c.save(); c.rotate(a + Math.PI / 2); c.fillText(leg[k], 0, -r + 30); c.restore(); }
  c.font = `700 24px ${SERIF}`; c.fillText("HALF DOLLAR", 0, r - 26); c.restore();
  line(c, i % 2 ? "1964  50c" : "1964-D  50c", w / 2, h - 46, { px: 38, fam: `"Liberation Sans Narrow", ${SANS}`, color: "#3C4250", align: "center", style: "italic" });
});
const coverTex = () => canvasTex("e_dl_cover", 1024, 560, (c, w, h) => {
  c.fillStyle = "#F4EFE2"; c.fillRect(0, 0, w, h); grain(c, w, h, 5000, (k) => rnd(k + 9), "120,100,70", 0.03, 0.05, 1.4);
  // the cachet: a blue engraving of a bell over the year
  c.strokeStyle = "#2B4C8C"; c.fillStyle = "#2B4C8C"; c.lineWidth = 3;
  const cx = 230, cy = 270; c.beginPath(); c.moveTo(cx - 80, cy + 70); c.quadraticCurveTo(cx - 70, cy - 90, cx, cy - 90); c.quadraticCurveTo(cx + 70, cy - 90, cx + 80, cy + 70); c.closePath(); c.stroke();
  for (let k = -70; k <= 70; k += 9) { c.beginPath(); c.moveTo(cx + k, cy + 66); c.lineTo(cx + k * 0.6, cy - 60); c.stroke(); }
  line(c, "1776 · 1976", cx, cy + 128, { px: 40, fam: SERIF, color: "#2B4C8C", align: "center", w: 700 });
  // the stamp and its cancel
  c.fillStyle = "#FFFFFF"; c.fillRect(w - 190, 40, 140, 170); c.fillStyle = "#2F5FA8"; c.fillRect(w - 178, 52, 116, 146);
  line(c, "USA", w - 168, 86, { px: 26, fam: SANS, w: 800, color: "#FFFFFF" }); line(c, "13c", w - 72, 186, { px: 26, fam: SANS, w: 800, color: "#FFFFFF", align: "right" });
  c.strokeStyle = "rgba(25,25,35,0.85)"; c.lineWidth = 4; c.beginPath(); c.arc(w - 270, 150, 82, 0, 7); c.stroke(); c.beginPath(); c.arc(w - 270, 150, 54, 0, 7); c.stroke();
  c.save(); c.translate(w - 270, 150); c.font = `700 19px ${SANS}`; c.fillStyle = "rgba(25,25,35,0.85)"; c.textAlign = "center";
  const t = "FIRST DAY OF ISSUE"; for (let k = 0; k < t.length; k++) { const a = -Math.PI * 0.85 + (k / (t.length - 1)) * Math.PI * 0.7; c.save(); c.rotate(a + Math.PI / 2); c.fillText(t[k], 0, -60); c.restore(); }
  c.font = `700 22px ${SANS}`; c.fillText("1976", 0, 8); c.restore();
  for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(w - 160, 120 + k * 14); for (let x = w - 160; x < w - 20; x += 10) c.lineTo(x, 120 + k * 14 + 4 * Math.sin(x / 12)); c.stroke(); }
});
const signedTex = () => canvasTex("e_dl_signed", 768, 480, (c, w, h) => {
  c.fillStyle = "#F7F4EA"; c.fillRect(0, 0, w, h);
  c.strokeStyle = "rgba(40,90,160,0.35)"; c.lineWidth = 2; for (let y = 120; y < h - 30; y += 46) { c.beginPath(); c.moveTo(20, y); c.lineTo(w - 20, y); c.stroke(); }
  c.strokeStyle = "rgba(200,60,60,0.35)"; c.beginPath(); c.moveTo(0, 80); c.lineTo(w, 80); c.stroke();
  c.strokeStyle = "rgba(18,26,70,0.9)"; c.lineWidth = 5; c.lineCap = "round"; c.beginPath(); c.moveTo(110, 300);
  for (let i = 1; i <= 9; i++) { const x = 110 + i * 60, y = 300 - 60 * Math.sin(i * 1.7) * (0.4 + rnd(i) * 0.6); c.quadraticCurveTo(x - 30, y - 50 * rnd(i + 4), x, y); }
  c.stroke(); c.beginPath(); c.moveTo(150, 350); c.quadraticCurveTo(400, 330, 650, 360); c.stroke();
});
const spinesTex = () => canvasTex("e_dl_spines", 2048, 512, (c, w, h) => {
  c.fillStyle = "#0B1424"; c.fillRect(0, 0, w, h);
  const titles = ["U.S. COMMEMORATIVES", "PLATE BLOCKS", "FIRST DAY COVERS", "POSTAL HISTORY", "WORLD STAMPS", "COINS 1900–1964", "AIR MAIL", "STAMP ALBUM", "U.S. DEFINITIVES", "CANADA", "REVENUES", "COVERS 1950s", "SILVER COINS", "STAMP ALBUM", "PRECANCELS", "BOOKLETS"];
  const cols = ["#1E3A6B", "#5A2328", "#1F4A3A", "#2C2F45", "#203C78", "#4A3420", "#18305A", "#3B2A4E"];
  let x = 6, i = 0;
  while (x < w - 40) {
    const sw = 70 + rnd(i * 3) * 70, sh = h * (0.78 + rnd(i * 5) * 0.2), col = cols[i % cols.length];
    const g = c.createLinearGradient(x, 0, x + sw, 0); g.addColorStop(0, "rgba(0,0,0,0.35)"); g.addColorStop(0.3, col); g.addColorStop(0.75, col); g.addColorStop(1, "rgba(0,0,0,0.45)");
    c.fillStyle = g; c.fillRect(x, h - sh, sw, sh);
    c.fillStyle = "rgba(214,178,96,0.75)"; c.fillRect(x + 6, h - sh + 24, sw - 12, 3); c.fillRect(x + 6, h - 30, sw - 12, 3);
    c.save(); c.translate(x + sw / 2 + 9, h - sh / 2); c.rotate(-Math.PI / 2); c.font = `700 ${Math.min(30, sw * 0.38)}px ${SERIF}`; c.fillStyle = "#E3C67E"; c.textAlign = "center"; c.fillText(titles[i % titles.length], 0, 0); c.restore();
    x += sw + 3; i++;
  }
});
const boardSignTex = () => canvasTex("e_dl_sign", 2048, 512, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0E2347"); g.addColorStop(1, "#091A36"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = "#C9A55A"; c.lineWidth = 8; c.strokeRect(22, 22, w - 44, h - 44); c.lineWidth = 2; c.strokeRect(40, 40, w - 80, h - 80);
  line(c, "STAMPS · COINS · AUTOGRAPHS", w / 2, 250, { px: 150, fam: SERIF, color: "#E2C27A", align: "center", w: 700, track: 6, maxW: w - 170 });   // rev 2: fitted inside the frame (it ran past the board: "AMPS … AUTOGRA")
  line(c, "BOUGHT & SOLD", w / 2, 400, { px: 80, fam: SERIF, color: "#C9A55A", align: "center", w: 400, track: 18, style: "italic" });
});
const nightTex = () => canvasTex("e_dl_night", 512, 512, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#061A3A"); g.addColorStop(0.6, "#0E3366"); g.addColorStop(1, "#1A4782"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9; i++) { const x = rnd(i + 3) * w, bw = 40 + rnd(i) * 90, bh = 120 + rnd(i + 8) * 200; c.fillStyle = "#081A33"; c.fillRect(x, h - bh, bw, bh); for (let k = 0; k < 10; k++) if (rnd(i * 20 + k) < 0.4) { c.fillStyle = "rgba(255,210,150,0.75)"; c.fillRect(x + 8 + (k % 3) * (bw / 3), h - bh + 16 + Math.floor(k / 3) * 34, 9, 12); } }
});
const floorTex = () => canvasTex("e_dl_floor", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#2A1C14"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i++) { const x = i * (w / 8); c.fillStyle = `rgb(${48 + rnd(i) * 16},${32 + rnd(i) * 10},${22 + rnd(i) * 8})`; c.fillRect(x + 2, 0, w / 8 - 4, h); for (let k = 0; k < 30; k++) { c.fillStyle = `rgba(15,8,4,${0.1 + rnd(i * 50 + k) * 0.15})`; c.fillRect(x + rnd(i * 70 + k) * w / 8, 0, 1.5, h); } c.fillStyle = "rgba(10,6,4,0.8)"; c.fillRect(x + 2, rnd(i + 11) * h, w / 8 - 4, 3); }
});
const wallTex = () => canvasTex("e_dl_wall", 512, 512, (c, w, h) => { c.fillStyle = "#1C2C48"; c.fillRect(0, 0, w, h); grain(c, w, h, 6000, (i) => rnd(i + 99), "120,140,180", 0.02, 0.04, 2); });
const padTex = () => canvasTex("e_dl_pad", 1024, 1400, (c, w, h) => {
  c.fillStyle = "#F2EFE4"; c.fillRect(0, 0, w, h); grain(c, w, h, 4000, (k) => rnd(k + 404), "120,100,70", 0.03, 0.05, 1.4);
  line(c, "SALES RECEIPT", w / 2, 110, { px: 64, fam: SANS, color: "#2C4F8C", align: "center", w: 800, track: 6 });
  rule(c, 60, 150, w - 60, 4, "#2C4F8C");
  ["DATE", "SOLD TO", "ADDRESS"].forEach((t, i) => { line(c, t, 60, 240 + i * 90, { px: 30, fam: SANS, color: "#2C4F8C", w: 700 }); rule(c, 260, 244 + i * 90, w - 60, 2, "#2C4F8C"); });
  line(c, "QTY", 60, 540, { px: 28, fam: SANS, color: "#2C4F8C", w: 700 }); line(c, "DESCRIPTION", 200, 540, { px: 28, fam: SANS, color: "#2C4F8C", w: 700 }); line(c, "AMOUNT", w - 60, 540, { px: 28, fam: SANS, color: "#2C4F8C", w: 700, align: "right" });
  rule(c, 60, 560, w - 60, 3, "#2C4F8C");
  for (let k = 0; k < 9; k++) rule(c, 60, 640 + k * 76, w - 60, 1.5, "rgba(44,79,140,0.6)");
  c.fillStyle = "rgba(44,79,140,0.6)"; c.fillRect(170, 560, 2, 690); c.fillRect(w - 260, 560, 2, 690);
  line(c, "THANK YOU", w / 2, h - 70, { px: 34, fam: SANS, color: "#2C4F8C", align: "center", w: 700, track: 10 });
});

// ── the counter ────────────────────────────────────────────────────────────────────────────────────────────────────────
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const Counter = () => {
  const m = useMemo(() => ({
    wood: new THREE.MeshPhysicalMaterial({ map: walnutTex(), roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.25 }),
    brass: new THREE.MeshStandardMaterial({ color: "#C49A4E", roughness: 0.28, metalness: 0.9 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#CFE0F5", roughness: 0.04, metalness: 0, transparent: true, opacity: 0.1, envMapIntensity: 0.35, depthWrite: false, side: THREE.DoubleSide }),
    glassEdge: new THREE.MeshStandardMaterial({ color: "#7FB3A8", roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.5, depthWrite: false }),
    velvet: new THREE.MeshPhysicalMaterial({ map: velvetTex(), roughness: 0.95, sheen: 0.8, sheenRoughness: 0.6, sheenColor: new THREE.Color("#5C7FC0") }),
    kick: new THREE.MeshStandardMaterial({ color: "#120C08", roughness: 0.8 }),
    strip: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#DCEBFF", emissiveIntensity: 1.6 }),
  }), []);
  const L = CT.x1 - CT.x0, D = CT.z1 - CT.z0, DECK = 0.56, FRAME = TOP - 0.012;
  const posts = [[CT.x0 + 0.025, CT.z1 - 0.025], [CT.x1 - 0.025, CT.z1 - 0.025], [CT.x0 + 0.025, CT.z0 + 0.025], [CT.x1 - 0.025, CT.z0 + 0.025], [0, CT.z1 - 0.025]];
  return (
    <group>
      {/* the plinth, its recessed kick, the lower cabinet (walnut panels) */}
      <mesh geometry={box(L - 0.06, 0.1, D - 0.06)} material={m.kick} position={[0, 0.05, 0]} />
      <mesh geometry={box(L, DECK - 0.1, D)} material={m.wood} position={[0, 0.1 + (DECK - 0.1) / 2, 0]} />
      <mesh geometry={box(L + 0.02, 0.03, D + 0.02)} material={m.wood} position={[0, DECK + 0.015, 0]} />
      {/* the velvet deck inside the case (8 mm above the cabinet top) */}
      <mesh geometry={box(L - 0.1, 0.008, D - 0.1)} material={m.velvet} position={[0, DECK + 0.034, 0]} />
      {/* posts and the top frame rails (the glass rests inside them) */}
      {posts.map(([x, z], i) => <mesh key={i} geometry={box(0.04, FRAME - DECK - 0.03, 0.04)} material={m.wood} position={[x, (FRAME + DECK + 0.03) / 2, z]} />)}
      <mesh geometry={box(L, 0.03, 0.035)} material={m.wood} position={[0, FRAME - 0.015, CT.z1 - 0.0175]} />
      <mesh geometry={box(L, 0.03, 0.035)} material={m.wood} position={[0, FRAME - 0.015, CT.z0 + 0.0175]} />
      <mesh geometry={box(0.035, 0.03, D - 0.07)} material={m.wood} position={[CT.x0 + 0.0175, FRAME - 0.015, 0]} />
      <mesh geometry={box(0.035, 0.03, D - 0.07)} material={m.wood} position={[CT.x1 - 0.0175, FRAME - 0.015, 0]} />
      {/* the brass edge rail round the glass top (it stands 6 mm proud of the glass, outside it) */}
      <mesh geometry={box(L + 0.012, 0.018, 0.012)} material={m.brass} position={[0, TOP - 0.003, CT.z1 + 0.006]} />
      <mesh geometry={box(L + 0.012, 0.018, 0.012)} material={m.brass} position={[0, TOP - 0.003, CT.z0 - 0.006]} />
      <mesh geometry={box(0.012, 0.018, D)} material={m.brass} position={[CT.x0 - 0.006, TOP - 0.003, 0]} />
      <mesh geometry={box(0.012, 0.018, D)} material={m.brass} position={[CT.x1 + 0.006, TOP - 0.003, 0]} />
      {/* the glass: the top (12 mm, its green edge), the front, the ends */}
      <mesh geometry={box(L - 0.004, 0.012, D - 0.004)} material={m.glass} position={[0, TOP - 0.006, 0]} />
      <mesh geometry={box(L - 0.08, FRAME - DECK - 0.06, 0.006)} material={m.glass} position={[0, (FRAME + DECK + 0.03) / 2, CT.z1 - 0.02]} />
      <mesh geometry={box(0.006, FRAME - DECK - 0.06, D - 0.08)} material={m.glass} position={[CT.x0 + 0.02, (FRAME + DECK + 0.03) / 2, 0]} />
      <mesh geometry={box(0.006, FRAME - DECK - 0.06, D - 0.08)} material={m.glass} position={[CT.x1 - 0.02, (FRAME + DECK + 0.03) / 2, 0]} />
      {/* rev 1 (Timur: "the glass table a lot more eye-catching and detailed and realistic"): the glass's green-tinted polished edges
          (inside the top's outline and up the front panel's ends), brass corner caps and feet, reflections of the room on the top,
          and three case-light pucks under the front rail */}
      {[[0, CT.z1 - 0.004, L - 0.012, 0.004], [0, CT.z0 + 0.004, L - 0.012, 0.004]].map(([x, z, w, d], i) => <mesh key={"ge" + i} geometry={box(w, 0.0118, d)} material={m.glassEdge} position={[x, TOP - 0.006, z]} />)}
      {[CT.x0 + 0.004, CT.x1 - 0.004].map((x, i) => <mesh key={"gs" + i} geometry={box(0.004, 0.0118, D - 0.02)} material={m.glassEdge} position={[x, TOP - 0.006, 0]} />)}
      {[CT.x0 + 0.06, CT.x1 - 0.06].map((x, i) => <mesh key={"gf" + i} geometry={box(0.006, FRAME - DECK - 0.06, 0.007)} material={m.glassEdge} position={[x, (FRAME + DECK + 0.03) / 2, CT.z1 - 0.02]} />)}
      {[[CT.x0, CT.z1], [CT.x1, CT.z1], [CT.x0, CT.z0], [CT.x1, CT.z0]].map(([x, z], i) => (
        <group key={"bc" + i}>
          <mesh geometry={box(0.034, 0.03, 0.034)} material={m.brass} position={[x + (x < 0 ? -0.004 : 0.004), TOP - 0.004, z + (z < 0 ? -0.004 : 0.004)]} />
          <mesh geometry={box(0.05, 0.03, 0.05)} material={m.brass} position={[x * 0.985, 0.015, z * 0.9]} />
        </group>
      ))}
      <mesh geometry={box(L - 0.08, 0.012, 0.01)} material={m.brass} position={[0, DECK + 0.036, CT.z1 - 0.022]} />
      {[-0.8, 0, 0.8].map((x, i) => <group key={"pk" + i}><mesh geometry={box(0.05, 0.006, 0.05)} material={m.strip} position={[x, FRAME - 0.036, CT.z1 - 0.06]} /><Glow position={[x, FRAME - 0.05, CT.z1 - 0.06]} size={0.16} color="#DCEBFF" opacity={0.35} /></group>)}
      <ReflectStreak />
      {/* the case light: a cool strip under the front rail */}
      <mesh geometry={box(L - 0.12, 0.006, 0.012)} material={m.strip} position={[0, FRAME - 0.034, CT.z1 - 0.05]} />
      {/* the dealer's side: sliding walnut doors on the back of the lower cabinet */}
      {[-0.55, 0.55].map((x, i) => <mesh key={"d" + i} geometry={box(1.08, DECK - 0.16, 0.012)} material={m.wood} position={[x + (i ? -0.02 : 0.02), 0.1 + (DECK - 0.1) / 2, CT.z0 - 0.008 - i * 0.014]} />)}
    </group>
  );
};
// faint reflections of the room's light on the glass top (long soft streaks, additive; things lying on the glass occlude them)
const ReflectStreak = () => {
  const tex = useMemo(() => canvasTex("e_dl_streak", 256, 64, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, "rgba(255,255,255,1)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
    const g2 = c.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, "rgba(0,0,0,1)"); g2.addColorStop(0.2, "rgba(0,0,0,0)"); g2.addColorStop(0.8, "rgba(0,0,0,0)"); g2.addColorStop(1, "rgba(0,0,0,1)"); c.globalCompositeOperation = "destination-out"; c.fillStyle = g2; c.fillRect(0, 0, w, h); }), []);
  return (
    <group position={[0, TOP + 0.0004, 0]}>
      {[[-0.35, 0.05, 1.6, 0.16, 0.55, 0.15], [0.5, -0.12, 1.2, 0.08, 0.6, 0.12], [0.1, 0.22, 2.0, 0.05, 0.5, 0.12]].map(([x, z, w, d, ry, o], i) => (
        <mesh key={i} position={[x, 0, z]} rotation={[-Math.PI / 2, 0, ry]} renderOrder={3}><planeGeometry args={[w, d]} />
          <meshBasicMaterial map={tex} color="#CFE2FF" transparent opacity={o} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
      ))}
    </group>
  );
};
// the stock inside the case, lying on the velvet
const Stock = () => {
  const DY = 0.56 + 0.038 + 0.001;   // the velvet's top face (+1 mm)
  const it = useMemo(() => {
    const flat = (tex, w, d, rough = 0.7) => ({ g: box(w, 0.0012, d), m: [null, null, new THREE.MeshStandardMaterial({ map: tex, roughness: rough }), null, null, null].map((x) => x ?? new THREE.MeshStandardMaterial({ color: "#E8E2D2", roughness: 0.8 })) });
    return {
      stamps: flat(stampCardTex(), 0.21, 0.29, 0.5),
      flips: [0, 1, 2, 3, 4, 5].map((i) => flat(flipTex(i % 2), 0.05, 0.05, 0.55)),
      cover: flat(coverTex(), 0.165, 0.092),
      signed: flat(signedTex(), 0.127, 0.079),
      sleeve: new THREE.MeshPhysicalMaterial({ color: "#E8F0FA", roughness: 0.08, transparent: true, opacity: 0.18, depthWrite: false }),
    };
  }, []);
  return (
    <group position={[0, DY, 0]}>
      <mesh geometry={it.stamps.g} material={it.stamps.m} position={[-0.86, 0, -0.02]} rotation={[0, 0.06, 0]} />
      {it.flips.map((q, i) => <mesh key={i} geometry={q.g} material={q.m} position={[-0.52 + (i % 3) * 0.062, 0, -0.07 + Math.floor(i / 3) * 0.068]} rotation={[0, (rnd(i + 4) - 0.5) * 0.12, 0]} />)}
      <mesh geometry={it.cover.g} material={it.cover.m} position={[-0.12, 0, 0.02]} rotation={[0, -0.05, 0]} />
      <mesh geometry={it.signed.g} material={it.signed.m} position={[0.24, 0, -0.04]} rotation={[0, 0.08, 0]} />
      <mesh geometry={box(0.137, 0.003, 0.089)} material={it.sleeve} position={[0.24, 0.0025, -0.04]} rotation={[0, 0.08, 0]} />
      <mesh geometry={it.stamps.g} material={it.stamps.m} position={[0.62, 0, -0.01]} rotation={[0, -0.04, 0]} />
      <mesh geometry={it.cover.g} material={it.cover.m} position={[0.93, 0, 0.03]} rotation={[0, 0.12, 0]} />
    </group>
  );
};
// the warm practical: a brass banker's lamp with a blue cased-glass shade (its bulb lights the glass top and whatever lies on it)
export const BankersLamp = () => {
  const m = useMemo(() => ({
    brass: new THREE.MeshStandardMaterial({ color: "#C8A050", roughness: 0.25, metalness: 0.92 }),
    shade: new THREE.MeshPhysicalMaterial({ color: "#1E4C9A", roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08, emissive: "#3C78D8", emissiveIntensity: 0.35 }),
    lining: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.95, 0.48, 0.16), side: THREE.BackSide }),   // the lit enamel inside the shade (unlit material: the bulb is right on it)
    bulb: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.1, 1.25, 0.55) }),
  }), []);
  const sy = BULB[1] - TOP + 0.012;   // the shade's axis height above the glass
  return (
    <group position={[LAMP.x, TOP, LAMP.z]}>
      <mesh material={m.brass} position={[0, 0.012, 0]}><cylinderGeometry args={[0.085, 0.092, 0.024, 40]} /></mesh>
      <mesh material={m.brass} position={[0, 0.036, 0]}><sphereGeometry args={[0.05, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      <mesh material={m.brass} position={[0, 0.17, -0.03]}><cylinderGeometry args={[0.007, 0.009, 0.27, 16]} /></mesh>
      {/* the harp: an arm from the stem forward to the shade's two ends */}
      <mesh material={m.brass} position={[0, sy + 0.035, -0.012]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.005, 0.005, 0.2, 10]} /></mesh>
      <mesh material={m.brass} position={[0, sy + 0.02, -0.025]} rotation={[Math.PI / 2 + 0.6, 0, 0]}><cylinderGeometry args={[0.005, 0.005, 0.03, 10]} /></mesh>
      {/* the shade: a half cylinder over the bulb, open underneath, with its brass end caps */}
      <group position={[0, sy, 0.02]}>
        <mesh material={m.shade} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.068, 0.068, 0.26, 40, 1, true, 0, Math.PI]} /></mesh>
        <mesh material={m.lining} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.064, 0.064, 0.252, 40, 1, true, 0, Math.PI]} /></mesh>
        {[-0.131, 0.131].map((x, i) => <mesh key={i} material={m.brass} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.07, 0.07, 0.004, 40, 1, false, 0, Math.PI]} /></mesh>)}
        <mesh material={m.bulb} rotation={[0, 0, Math.PI / 2]} position={[0, -0.012, 0]}><cylinderGeometry args={[0.012, 0.012, 0.15, 16]} /></mesh>
        {/* the pull chain */}
        <mesh material={m.brass} position={[0.05, -0.075, 0.03]}><cylinderGeometry args={[0.0012, 0.0012, 0.07, 6]} /></mesh>
        <mesh material={m.brass} position={[0.05, -0.112, 0.03]}><sphereGeometry args={[0.005, 10, 8]} /></mesh>
      </group>
    </group>
  );
};
const Loupe = () => {
  const m = useMemo(() => ({ body: new THREE.MeshStandardMaterial({ color: "#1A1D24", roughness: 0.35, metalness: 0.4 }), lens: new THREE.MeshPhysicalMaterial({ color: "#E8F2FF", roughness: 0.02, transparent: true, opacity: 0.35, clearcoat: 1, depthWrite: false }) }), []);
  return (
    <group position={[0.3, TOP, -0.2]} rotation={[0, 0.5, 0]}>
      <mesh material={m.body} position={[0, 0.013, 0]}><cylinderGeometry args={[0.016, 0.019, 0.026, 28, 1, true]} /></mesh>
      <mesh material={m.body} position={[0, 0.0015, 0]}><torusGeometry args={[0.019, 0.0015, 8, 28]} /></mesh>
      <mesh material={m.lens} position={[0, 0.024, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.0158, 28]} /></mesh>
    </group>
  );
};
const PenAndPad = () => {
  const m = useMemo(() => ({
    pad: [null, null, new THREE.MeshStandardMaterial({ map: padTex(), roughness: 0.8 }), null, null, null].map((x) => x ?? new THREE.MeshStandardMaterial({ color: "#E9E4D6", roughness: 0.85 })),
    pen: new THREE.MeshPhysicalMaterial({ color: "#0D1B33", roughness: 0.2, clearcoat: 1 }), gold: new THREE.MeshStandardMaterial({ color: "#D2AE60", roughness: 0.25, metalness: 0.9 }),
  }), []);
  return (
    <group position={[0.5, TOP, -0.06]} rotation={[0, -0.12, 0]}>
      <mesh material={m.pad} position={[0, 0.006, 0]}><boxGeometry args={[0.14, 0.012, 0.19]} /></mesh>
      <group position={[-0.1, 0.006, 0.01]} rotation={[0, 0.35, 0]}>
        <mesh material={m.pen} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.0055, 0.0055, 0.13, 16]} /></mesh>
        <mesh material={m.gold} position={[0, 0, 0.068]} rotation={[Math.PI / 2, 0, 0]}><coneGeometry args={[0.0055, 0.012, 16]} /></mesh>
        <mesh material={m.gold} position={[0.0058, 0.001, -0.03]}><boxGeometry args={[0.0015, 0.002, 0.04]} /></mesh>
      </group>
    </group>
  );
};
// the room: floor, the back wall with the board and shelves of albums, a window onto the night at the left
const Room = () => {
  const m = useMemo(() => {
    const fl = floorTex(); fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(3, 3);
    const wl = wallTex(); wl.wrapS = wl.wrapT = THREE.RepeatWrapping; wl.repeat.set(4, 2);
    return {
      floor: new THREE.MeshStandardMaterial({ map: fl, roughness: 0.55 }), wall: new THREE.MeshStandardMaterial({ map: wl, roughness: 0.9 }),
      wain: new THREE.MeshStandardMaterial({ map: walnutTex(), roughness: 0.5 }), shelf: new THREE.MeshStandardMaterial({ map: walnutTex(), roughness: 0.45 }),
      spines: new THREE.MeshStandardMaterial({ map: spinesTex(), roughness: 0.6 }), sign: new THREE.MeshStandardMaterial({ map: boardSignTex(), roughness: 0.5, metalness: 0.15 }),
      night: new THREE.MeshBasicMaterial({ map: nightTex(), fog: false }), frame: new THREE.MeshStandardMaterial({ color: "#E6EAF0", roughness: 0.6 }),
      // rev 1: every book its own volume (e_books.ts), one merged mesh per shelf, one atlas
      books: new THREE.MeshStandardMaterial({ map: bookAtlas(), roughness: 0.62, metalness: 0.02 }),
      rowGeo: [0, 1].flatMap((b) => [0.9525, 1.3725, 1.7925].map((y, k) => shelfBooks(b * 3 + k + 1, -0.742, 0.742, y, 0.004, 0.355, 0.245))),
      bookend: new THREE.MeshStandardMaterial({ color: "#B8924A", roughness: 0.3, metalness: 0.85 }),
    };
  }, []);
  return (
    <group>
      <mesh material={m.floor} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[9, 7]} /></mesh>
      <mesh material={m.wall} position={[0, 1.7, WALL]}><planeGeometry args={[9, 3.4]} /></mesh>
      <mesh material={m.wain} position={[0, 0.45, WALL + 0.02]}><boxGeometry args={[9, 0.9, 0.04]} /></mesh>
      {/* two bays of album shelves */}
      {[-0.85, 0.85].map((x, b) => (
        <group key={b} position={[x, 0, WALL + 0.17]}>
          <mesh material={m.shelf} position={[0, 1.55, -0.01]}><boxGeometry args={[1.5, 1.3, 0.02]} /></mesh>
          {[0.94, 1.36, 1.78, 2.2].map((y, k) => <mesh key={k} material={m.shelf} position={[0, y, 0.12]}><boxGeometry args={[1.5, 0.025, 0.28]} /></mesh>)}
          {[-0.76, 0.76].map((sx, k) => <mesh key={"s" + k} material={m.shelf} position={[sx, 1.57, 0.12]}><boxGeometry args={[0.03, 1.3, 0.28]} /></mesh>)}
          {[0, 1, 2].map((k) => <mesh key={"r" + k} geometry={m.rowGeo[b * 3 + k]} material={m.books} />)}
        </group>
      ))}
      <mesh material={m.sign} position={[0, 2.62, WALL + 0.05]}><boxGeometry args={[2.6, 0.62, 0.04]} /></mesh>
      {/* the window (left wall): the night beyond, a white frame and glazing bars */}
      <group position={[-3.2, 1.55, -0.6]} rotation={[0, Math.PI / 2, 0]}>
        <mesh material={m.night} position={[0, 0, -0.06]}><planeGeometry args={[1.6, 1.8]} /></mesh>
        {[[-0.82, 0, 0.06, 1.9], [0.82, 0, 0.06, 1.9], [0, 0, 0.04, 1.8]].map(([x, y, w, h], i) => <mesh key={i} material={m.frame} position={[x, y, 0]}><boxGeometry args={[w, h, 0.06]} /></mesh>)}
        {[[0, 0.92, 1.7, 0.06], [0, -0.92, 1.7, 0.08], [0, 0.0, 1.6, 0.04]].map(([x, y, w, h], i) => <mesh key={"h" + i} material={m.frame} position={[x, y, 0]}><boxGeometry args={[w, h, 0.06]} /></mesh>)}
      </group>
      <mesh material={m.wall} position={[-3.24, 1.7, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[7, 3.4]} /></mesh>
    </group>
  );
};

// ── the contract and the tag ─────────────────────────────────────────────────────────────────────────────────────────────
// slide: 0 → 1 (START → REST across the glass); tag: 0 → 1 (lifted and tilted → lying flat on page 1)
const tagString = () => {
  const pts = [[0, 0.0003, -TAG.h / 2 + 0.012], [-0.006, 0.0003, -TAG.h / 2 - 0.006], [-0.018, 0.0003, -TAG.h / 2 - 0.02], [-0.04, 0.0003, -TAG.h / 2 - 0.022], [-0.055, 0.0003, -TAG.h / 2 - 0.006], [-0.05, 0.0003, -TAG.h / 2 + 0.014]];
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 40, 0.0005, 6, false);
};
export const ContractOnGlass = ({ slide = 1, tag = 1 }) => {
  const sg = useMemo(tagString, []);
  const strM = useMemo(() => new THREE.MeshStandardMaterial({ color: "#F2EEE4", roughness: 0.9 }), []);
  const e = clamp01(slide);
  const x = START.x + (REST.x - START.x) * e, z = START.z + (REST.z - START.z) * e, ry = START.ry + (REST.ry - START.ry) * e;
  const k = clamp01(tag);
  // the tag falls the last 9 cm, its tilt (about its own long axis) easing out as it lands; its lowest corner stays above the page
  const h = 0.09 * (1 - k) * (1 - k), tilt = 0.32 * (1 - k), spin = 0.5 * (1 - k);
  return (
    <group position={[x, TOP + 0.0002, z]} rotation={[0, ry, 0]}>
      <MovingBlob p={[0.06, 0.00005, 0.012]} w={0.44} d={0.38} k={0.32} kind="rect" />
      <ContractPages fan={FAN} />
      {k > 0.001 && (
        <group position={[TAG_ON.x, PAGE_TOP + 0.0006 + h + Math.sin(tilt) * TAG.w * 0.5, TAG_ON.z]} rotation={[0, TAG_ON.ry + spin, tilt]}>
          <PriceTag />
          <mesh geometry={sg} material={strM} />
        </group>
      )}
    </group>
  );
};

// ── the whole set ────────────────────────────────────────────────────────────────────────────────────────────────────────
export const DealerSet = ({ slide, tag }) => (
  <group>
    <Room />
    <Counter />
    <Stock />
    <BankersLamp />
    <Loupe />
    <PenAndPad />
    <ContractOnGlass slide={slide} tag={tag} />
    {/* the lamp's light: a warm point under the shade, its pool on the glass and on the velvet below */}
    <pointLight position={[BULB[0], BULB[1] - 0.09, BULB[2] + 0.03]} intensity={1.3} distance={2.6} decay={1.4} color="#FFC98A" />
    <Glow position={[BULB[0], BULB[1] - 0.016, BULB[2] + 0.03]} size={0.36} color="#FF7A20" opacity={0.18} />
    <LightPool position={[LAMP.x + 0.12, TOP + 0.0008, LAMP.z + 0.12]} r={0.55} sx={1.3} color="#FFC27A" opacity={0.2} />
    <LightPool position={[LAMP.x + 0.1, 0.6, LAMP.z + 0.1]} r={0.45} sx={1.4} color="#FFC27A" opacity={0.12} />
    {/* the case light on the velvet, the window's blue on the floor and wall */}
    <LightPool position={[0, 0.6, 0.08]} r={0.9} sx={1.4} sz={0.25} color="#BFD6FF" opacity={0.1} />
    <LightWash position={[0, 1.8, WALL + 0.02]} w={6} h={3} color="#4D8ED9" opacity={0.1} />
    <ShadeLayer build={(s) => {
      s.edge([0, 0.002, CT.z1 + 0.002], [1, 0, 0], [0, 0, 1], CT.x1 - CT.x0, 0.35, 0.45);
      s.edge([CT.x1 + 0.002, 0.002, 0], [0, 0, 1], [1, 0, 0], CT.z1 - CT.z0, 0.3, 0.4);
      s.edge([CT.x0 - 0.002, 0.002, 0], [0, 0, 1], [-1, 0, 0], CT.z1 - CT.z0, 0.3, 0.4);
      s.edge([0, 0.002, WALL + 0.045], [1, 0, 0], [0, 0, 1], 9, 0.5, 0.4);
      s.floor("blob", [LAMP.x, TOP + 0.0006, LAMP.z], 0.2, 0.2, 0, 0.55);
      s.floor("rect", [0.5, TOP + 0.0006, -0.06], 0.17, 0.22, -0.12, 0.35);
    }} />
  </group>
);
