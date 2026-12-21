// @ts-nocheck
// ★ V47 builder I — OFFICE (809–945): "Here's what almost nobody understands. Your credit score isn't a fact about you."
//   A HOME OFFICE AT EVENING, lived-in: herringbone parquet, a wool rug, painted-plaster walls with a skirting, a painted timber casement
//   window with blue linen curtains on a brass rod and the dusk street outside (rooftops, bare trees, a lit window or two, the last orange
//   at the horizon), a walnut desk with a drawer pedestal and brass pulls, a linen-shaded table lamp (the warm practical), a 16" aluminium
//   laptop open on a credit-report page, a mug, a notebook and pen, the charging cable running off the back, a task chair pushed aside,
//   an oak bookcase of real books, a rubber plant in a terracotta pot.
//   The laptop page: a generic credit page (no brand); the score card lands on "Your" (875) — YOUR SCORE and three digit reels that roll
//   and never settle (motion-blurred strips, UV scroll, a pure function of f); on "isn't" (897) the card dissolves into lines of code that
//   scroll and stream off the screen, and the camera pushes into the screen (the motivated hand-off to the data centre at 945).
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, ease, clamp01 } from "./kit";
import { DustMotes } from "./mx";
import { ShadeLayer } from "./b_shade41";
import { pbr, grain } from "./ieq_pbr";
import { bx, lathe, Mx, rr, ft, greek, Mug, Pen, Plant, spineTex, bookRow, Books, NAVY, INK } from "./ieq_kit";
import { wAt } from "./windows";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// ── layout (office-local metres) ───────────────────────────────────────────────────────────────────────────────────────────
export const DESK_Y = 0.765;
const ROD = new THREE.CylinderGeometry(0.011, 0.011, 2.1, 32).rotateZ(Math.PI / 2), FIN = new THREE.SphereGeometry(0.022, 32, 16);
const LEG = new THREE.CylinderGeometry(0.018, 0.013, DESK_Y - 0.03, 4, 1).rotateY(Math.PI / 4);
const VASE = lathe([[0, 0], [0.04, 0], [0.055, 0.06], [0.04, 0.13], [0.025, 0.16], [0.028, 0.17], [0, 0.17]], 64);
const WZ = -1.6, WX0 = -0.7, WX1 = 0.7, WY0 = 0.95, WY1 = 2.2, CEIL = 2.6, XL = -1.9, XR = 2.1;
const LT = { w: 0.356, h: 0.24, base: [0, DESK_Y, -0.95], bd: 0.245, tilt: 0.21 };   // the laptop: lid size, base centre, base depth, lid tilt back (rad)
const HINGE = [0, DESK_Y + 0.016, LT.base[2] - LT.bd / 2];
// a point on the lid face (u: −0.5…0.5 across, v: 0 at the hinge … 1 at the top), d = metres in front of the face
export const lidPt = (u, v, d = 0) => {
  const s = Math.sin(LT.tilt), c = Math.cos(LT.tilt), y = v * LT.h;
  return [u * LT.w, HINGE[1] + y * c + d * s, HINGE[2] - y * s + d * c];
};
export const LID_N = [0, Math.sin(LT.tilt), Math.cos(LT.tilt)];
// the page (inside the bezel) on the lid canvas: canvas 2048 × 1380 over 0.356 × 0.24 m
const CW = 2048, CH = 1380, PX = CW / LT.w;
const PAGE = { x0: 34, x1: 2014, y0: 40, y1: 1276 };
const CARD = { x0: 324, x1: 1724, y0: 236, y1: 1010 };
// canvas px → lid (u, v)
const cuv = (x, y) => [x / CW - 0.5, 1 - y / CH];
export const CARD_C = lidPt(...cuv((CARD.x0 + CARD.x1) / 2, (CARD.y0 + CARD.y1) / 2));
export const SCREEN_C = lidPt(...cuv((PAGE.x0 + PAGE.x1) / 2, (PAGE.y0 + PAGE.y1) / 2));
export const DIGITS_C = lidPt(...cuv(1024, 760));

// ── the page (static: the bezel + the browser + a generic credit page with the score card still loading) ─────────────────────
const pageTex = () => canvasTex("ieq_page", CW, CH, (c, w, h) => {
  c.fillStyle = "#07090D"; c.fillRect(0, 0, w, h);                                         // the black glass bezel
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "rgba(255,255,255,0.05)"); g.addColorStop(0.5, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "#1A1D22"; c.beginPath(); c.arc(w / 2, 20, 6, 0, 7); c.fill();               // the camera
  const { x0, x1, y0, y1 } = PAGE;
  c.fillStyle = "#F4F6FA"; c.fillRect(x0, y0, x1 - x0, y1 - y0);
  // browser chrome: tab strip, three window dots, the address bar (no text)
  c.fillStyle = "#DDE2EA"; c.fillRect(x0, y0, x1 - x0, 46); c.fillStyle = "#ECEFF4"; c.fillRect(x0, y0 + 46, x1 - x0, 50);
  [["#E5675E", 0], ["#E9B949", 1], ["#5DBB63", 2]].forEach(([col, i]) => { c.fillStyle = col; c.beginPath(); c.arc(x0 + 26 + i * 24, y0 + 23, 7, 0, 7); c.fill(); });
  c.fillStyle = "#F7F8FB"; rr(c, x0 + 110, y0 + 8, 300, 38, 8); c.fill(); greek(c, x0 + 130, y0 + 33, 200, 1, 20, 14, 11, "rgba(60,70,90,0.5)", 1.2);
  c.fillStyle = "#FFFFFF"; rr(c, x0 + 160, y0 + 54, 1400, 34, 17); c.fill(); greek(c, x0 + 190, y0 + 78, 420, 1, 20, 14, 12, "rgba(60,70,90,0.45)", 1.2);
  // the site header (navy band, a plain glyph, blurred menu)
  c.fillStyle = NAVY; c.fillRect(x0, y0 + 96, x1 - x0, 84);
  c.fillStyle = "#4D8ED9"; rr(c, x0 + 40, y0 + 116, 44, 44, 10); c.fill();
  greek(c, x0 + 104, y0 + 148, 180, 1, 20, 22, 21, "rgba(255,255,255,0.75)", 1.4);
  greek(c, x1 - 640, y0 + 146, 560, 1, 20, 16, 23, "rgba(255,255,255,0.45)", 1.4);
  // left rail
  c.fillStyle = "#E8ECF2"; c.fillRect(x0, y0 + 180, 250, y1 - y0 - 180);
  for (let i = 0; i < 9; i++) greek(c, x0 + 36, y0 + 250 + i * 62, 170, 1, 20, 16, 40 + i, "rgba(40,52,74,0.45)", 1.3);
  // the score card frame with LOADING skeleton bars (the card itself lands as its own layer on "Your")
  c.save(); c.shadowColor = "rgba(15,30,60,0.18)"; c.shadowBlur = 30; c.shadowOffsetY = 8; c.fillStyle = "#FFFFFF"; rr(c, CARD.x0, CARD.y0, CARD.x1 - CARD.x0, CARD.y1 - CARD.y0, 26); c.fill(); c.restore();
  c.fillStyle = "#E6EAF1"; rr(c, CARD.x0 + 330, CARD.y0 + 90, 740, 120, 20); c.fill(); rr(c, CARD.x0 + 300, CARD.y0 + 300, 800, 330, 30); c.fill(); rr(c, CARD.x0 + 450, CARD.y0 + 680, 500, 40, 14); c.fill();
  // account rows under the card (unreadable)
  for (let i = 0; i < 3; i++) {
    const y = 1056 + i * 70; c.fillStyle = "#FFFFFF"; rr(c, 324, y, 1400, 56, 12); c.fill();
    greek(c, 360, y + 36, 520, 1, 20, 18, 60 + i, "rgba(40,52,74,0.5)", 1.3); greek(c, 1400, y + 36, 280, 1, 20, 18, 70 + i, "rgba(40,52,74,0.4)", 1.3);
  }
  // the chin
  c.fillStyle = "#0B0D11"; c.fillRect(0, y1, w, h - y1);
});
// the landed card: white card, YOUR SCORE (Figtree 800), the digit window left clean for the reels, a thin rule and unreadable sub-lines
const cardTex = () => canvasTex("ieq_card", CARD.x1 - CARD.x0, CARD.y1 - CARD.y0, (c, w, h) => {
  c.fillStyle = "#FFFFFF"; rr(c, 0, 0, w, h, 26); c.fill();
  c.fillStyle = "#1F5FB8"; rr(c, 0, 0, w, 14, 7); c.fill();
  ft(c, "YOUR SCORE", w / 2, 222, 186, 800, NAVY, "center", 4);
  c.fillStyle = "#F1F4F9"; rr(c, 230, 268, w - 460, 400, 30); c.fill();
  c.fillStyle = "#D5DCE7"; c.fillRect(150, 706, w - 300, 3);
  greek(c, 420, 752, w - 840, 1, 30, 26, 81, "rgba(40,52,74,0.45)", 1.5);
});
// one digit reel: 0–9 stacked, each smeared vertically (a rolling, never-settling number)
const reelTex = () => canvasTex("ieq_reel", 256, 4096, (c, w, h) => {
  c.fillStyle = "#F1F4F9"; c.fillRect(0, 0, w, h);
  const cell = h / 10;
  for (let k = 0; k < 10; k++) {
    for (let s = -6; s <= 6; s++) {
      c.globalAlpha = 0.16 * (1 - Math.abs(s) / 7);
      ft(c, String(9 - k), w / 2, k * cell + cell * 0.5 + 118 + s * 14, 330, 800, NAVY, "center");
    }
  }
  c.globalAlpha = 1;
});
// the code view the score dissolves into: syntax-coloured token bars on a dark editor, blurred (never readable)
const codeTex = () => canvasTex("ieq_code", 2048, 2048, (c, w, h) => {
  c.fillStyle = "#0A1426"; c.fillRect(0, 0, w, h);
  const cols = ["#7FB4F2", "#E6EDF7", "#9FC3EE", "#5B8FD6", "#C9D6EA", "#F2C46D"];
  c.save(); c.filter = "blur(2.2px)";
  for (let l = 0; l < 64; l++) {
    const y = 16 + l * 32; let x = 120 + 56 * Math.floor(rnd(l * 3.7) * 4);
    c.fillStyle = "rgba(127,180,242,0.25)"; c.fillRect(30, y + 4, 50, 14);                      // the gutter
    const n = 2 + Math.floor(rnd(l * 5.3) * 6);
    for (let k = 0; k < n; k++) { const ww = 40 + 180 * rnd(l * 11 + k * 7); c.fillStyle = cols[Math.floor(rnd(l * 13 + k) * cols.length)]; c.globalAlpha = 0.85; c.fillRect(x, y, ww, 18); x += ww + 22; if (x > w - 100) break; }
    c.globalAlpha = 1;
  }
  c.restore();
});
// the streaming fragments: short bright token bars
const tokTex = () => canvasTex("ieq_tok", 64, 16, (c, w, h) => { c.filter = "blur(1.5px)"; c.fillStyle = "#CFE2FA"; rr(c, 4, 4, w - 8, h - 8, 4); c.fill(); });

// ── the dusk outside: sky, far horizon glow, rooftops and bare trees across the street ───────────────────────────────────────
const skyTex = () => canvasTex("ieq_dusk", 1024, 512, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#0B1D3C"); g.addColorStop(0.45, "#24467A"); g.addColorStop(0.7, "#5A6F9A"); g.addColorStop(0.82, "#C88760"); g.addColorStop(0.9, "#7C5A5A"); g.addColorStop(1, "#1C2238");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
});
const streetTex = () => canvasTex("ieq_across", 2048, 1024, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  // houses across the street: gables, chimneys, a few warm windows
  const base = 860;
  for (let i = 0; i < 6; i++) {
    const x = -60 + i * 380 + 60 * rnd(i), ww = 300 + 60 * rnd(i * 3), hh = 230 + 70 * rnd(i * 5);
    c.fillStyle = i % 2 ? "#141B2B" : "#18203A";
    c.beginPath(); c.moveTo(x, base); c.lineTo(x, base - hh); c.lineTo(x + ww / 2, base - hh - 120); c.lineTo(x + ww, base - hh); c.lineTo(x + ww, base); c.fill();
    c.fillRect(x + ww * 0.7, base - hh - 120, 30, 90);
    for (let k = 0; k < 4; k++) if (rnd(i * 7 + k) < 0.45) { c.fillStyle = "rgba(255,196,120,0.95)"; c.fillRect(x + 40 + k * 64, base - hh + 60 + (k % 2) * 80, 36, 50); c.fillStyle = "rgba(60,40,20,0.8)"; c.fillRect(x + 56 + k * 64, base - hh + 60 + (k % 2) * 80, 3, 50); }
  }
  // bare trees
  const branch = (x, y, len, a, d) => { if (d > 7 || len < 4) return; const x2 = x + Math.cos(a) * len, y2 = y - Math.sin(a) * len; c.lineWidth = Math.max(1, 12 - d * 1.7); c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); branch(x2, y2, len * 0.74, a + 0.42 + 0.2 * rnd(x2), d + 1); branch(x2, y2, len * 0.7, a - 0.38 - 0.2 * rnd(y2), d + 1); };
  c.strokeStyle = "#0C1222"; c.lineCap = "round";
  [260, 1180, 1760].forEach((x, i) => branch(x, base + 10, 170 + 30 * i, Math.PI / 2 + 0.05 * (i - 1), 0));
  // the street: kerb, a parked car's roof, a lamp glow
  c.fillStyle = "#0E1424"; c.fillRect(0, base, w, h - base);
  c.fillStyle = "#1B2337"; rr(c, 700, base - 40, 420, 90, 40); c.fill();
  const lg = c.createRadialGradient(1500, base - 260, 2, 1500, base - 260, 90); lg.addColorStop(0, "rgba(255,214,150,1)"); lg.addColorStop(1, "rgba(255,214,150,0)"); c.fillStyle = lg; c.fillRect(1380, base - 380, 240, 240);
  c.fillStyle = "#0A0F1C"; c.fillRect(1496, base - 260, 8, 270);
});

// ── the set ────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Room = () => {
  const M = useMemo(() => ({
    floor: pbr("herringbone_parquet", [3.2, 3.2], { color: "#C9B9A2", rough: 1, ns: 0.9, env: 0.35 }),
    wall: pbr("painted_plaster_wall", [2.2, 1.4], { color: "#AFC0D6", ns: 0.7, env: 0.25 }),
    wallS: pbr("painted_plaster_wall", [2.4, 1.4], { color: "#A6B8D0", ns: 0.7, env: 0.25 }),
    ceil: pbr("white_plaster_02", [2, 2], { color: "#C9D3E0", ns: 0.5 }),
    trim: grain("white_oak_veneer", [1, 0.2], { color: "#C9CDD2", rough: 0.62, ns: 0.45, env: 0.3 }),
    rug: pbr("Carpet016", [2.2, 2.4], { color: "#B9C4D6", ns: 1.2, env: 0.2 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#9FB6D8", roughness: 0.05, metalness: 0, transparent: true, opacity: 0.16, envMapIntensity: 1.2, depthWrite: false }),
    sky: new THREE.MeshBasicMaterial({ map: skyTex(), fog: false }),
    across: new THREE.MeshBasicMaterial({ map: streetTex(), transparent: false, alphaTest: 0.5, fog: false, color: "#B8C2D8" }),
    curtain: pbr("rough_linen", [1.4, 2.4], { color: "#9DB6DA", ns: 1.0, env: 0.2, extra: { side: THREE.DoubleSide } }),
    brass: new THREE.MeshStandardMaterial({ color: "#B08A4A", roughness: 0.32, metalness: 1 }),
    plug: new THREE.MeshStandardMaterial({ color: "#F1F2F2", roughness: 0.5 }),
  }), []);
  // the back wall with its window opening (four slabs round the hole), the reveal lined in trim
  const T = 0.16;
  const curtainGeo = useMemo(() => {
    const g = new THREE.PlaneGeometry(0.42, 2.05, 64, 8); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.035 * Math.sin((x + 0.21) * 46) + 0.012 * Math.sin((x + 0.21) * 17 + y * 0.6)); }
    g.computeVertexNormals(); return g;
  }, []);
  return (
    <group>
      <Mx g={bx(XL, XR, -0.02, 0, WZ, 3.2, 0.002)} m={M.floor} />
      <Mx g={bx(-1.05, 1.05, 0, 0.012, -1.52, 0.85, 0.004)} m={M.rug} />
      {/* back wall */}
      <Mx g={bx(XL, WX0, 0, CEIL, WZ - T, WZ, 0.002)} m={M.wall} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(WX1, XR, 0, CEIL, WZ - T, WZ, 0.002)} m={M.wall} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(WX0, WX1, 0, WY0, WZ - T, WZ, 0.002)} m={M.wall} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(WX0, WX1, WY1, CEIL, WZ - T, WZ, 0.002)} m={M.wall} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(XL - 0.12, XL, 0, CEIL, WZ - T, 3.2, 0.002)} m={M.wallS} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(XR, XR + 0.12, 0, CEIL, WZ - T, 3.2, 0.002)} m={M.wallS} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(XL, XR, CEIL, CEIL + 0.1, WZ - T, 3.2, 0.002)} m={M.ceil} userData={{ noShadow: true }} receiveShadow />
      {/* skirting and a cornice */}
      <Mx g={bx(XL, WX0 - 0.0, 0, 0.11, WZ, WZ + 0.018, 0.004)} m={M.trim} />
      <Mx g={bx(WX1, XR, 0, 0.11, WZ, WZ + 0.018, 0.004)} m={M.trim} />
      <Mx g={bx(WX0, WX1, 0, 0.11, WZ, WZ + 0.018, 0.004)} m={M.trim} />
      <Mx g={bx(XL, XR, CEIL - 0.07, CEIL, WZ, WZ + 0.05, 0.01)} m={M.trim} />
      {/* the window: reveal linings, sill, frame, sashes, mullion and transom, the glass, the dusk beyond */}
      <Mx g={bx(WX0, WX0 + 0.02, WY0, WY1, WZ - T, WZ, 0.003)} m={M.trim} />
      <Mx g={bx(WX1 - 0.02, WX1, WY0, WY1, WZ - T, WZ, 0.003)} m={M.trim} />
      <Mx g={bx(WX0, WX1, WY1 - 0.02, WY1, WZ - T, WZ, 0.003)} m={M.trim} />
      <Mx g={bx(WX0 - 0.06, WX1 + 0.06, WY0 - 0.035, WY0, WZ - T, WZ + 0.06, 0.008)} m={M.trim} />
      <Mx g={bx(WX0 - 0.05, WX1 + 0.05, WY0 - 0.11, WY0 - 0.035, WZ, WZ + 0.02, 0.006)} m={M.trim} />
      {[[WX0 + 0.02, WX0 + 0.075], [WX1 - 0.075, WX1 - 0.02], [-0.03, 0.03]].map(([a, b], i) => <Mx key={"v" + i} g={bx(a, b, WY0, WY1 - 0.02, WZ - 0.11, WZ - 0.05, 0.004)} m={M.trim} />)}
      {[[WY0, WY0 + 0.07], [WY1 - 0.075, WY1 - 0.02], [1.74, 1.79]].map(([a, b], i) => <Mx key={"h" + i} g={bx(WX0 + 0.02, WX1 - 0.02, a, b, WZ - 0.11, WZ - 0.05, 0.004)} m={M.trim} />)}
      <mesh position={[0, (WY0 + WY1) / 2, WZ - 0.085]} material={M.glass} renderOrder={2}><planeGeometry args={[WX1 - WX0 - 0.04, WY1 - WY0 - 0.02]} /></mesh>
      <mesh position={[0, 2.0, -16]} material={M.sky}><planeGeometry args={[34, 15]} /></mesh>
      <mesh position={[0.6, 1.55, -9]} material={M.across}><planeGeometry args={[11, 5.5]} /></mesh>
      {/* curtains on a brass rod */}
      <mesh geometry={ROD} material={M.brass} position={[0, 2.36, WZ + 0.09]} />
      {[-1.06, 1.06].map((x, i) => <mesh key={i} geometry={FIN} material={M.brass} position={[x, 2.36, WZ + 0.09]} />)}
      {[-1.0, 0.79].map((x, i) => <mesh key={i} geometry={curtainGeo} material={M.curtain} position={[x + 0.21 - 0.0, 1.32, WZ + 0.1]} />)}
      {/* a socket on the wall under the desk */}
      <Mx g={bx(0.42, 0.5, 0.28, 0.36, WZ, WZ + 0.012, 0.004)} m={M.plug} />
      <ShadeLayer build={(s) => { s.edge([0.1, 0.002, WZ + 0.02], [1, 0, 0], [0, 0, 1], 4, 0.25, 0.4); s.edge([XL + 0.02, 0.002, 0.6], [0, 0, 1], [1, 0, 0], 4.4, 0.25, 0.35); s.edge([0, CEIL - 0.08, WZ + 0.01], [1, 0, 0], [0, -1, 0], 4, 0.3, 0.25); }} />
    </group>
  );
};

const Desk = () => {
  const M = useMemo(() => ({
    wood: pbr("walnut_veneer", [1.4, 0.7], { color: "#B08766", rough: 0.75, ns: 0.6, env: 0.5, phys: { clearcoat: 0.35, clearcoatRoughness: 0.35 } }),
    woodV: pbr("walnut_veneer", [0.7, 0.7], { color: "#A57E5E", rough: 0.8, ns: 0.6, env: 0.4, rot: Math.PI / 2 }),
    brass: new THREE.MeshStandardMaterial({ color: "#B99556", roughness: 0.3, metalness: 1 }),
    foot: new THREE.MeshStandardMaterial({ color: "#2A2018", roughness: 0.6 }),
  }), []);
  const z0 = -1.45, z1 = -0.75, top0 = DESK_Y - 0.03;
  return (
    <group>
      <Mx g={bx(-0.72, 0.72, top0, DESK_Y, z0, z1, 0.006, 3)} m={M.wood} />
      {/* the drawer pedestal (right) */}
      <Mx g={bx(0.26, 0.7, 0.04, top0 - 0.004, z0 + 0.02, z1 - 0.02, 0.004)} m={M.woodV} />
      {[[0.06, 0.24], [0.255, 0.47], [0.485, top0 - 0.02]].map(([a, b], i) => (
        <group key={i}>
          <Mx g={bx(0.275, 0.685, a, b, z1 - 0.02, z1 - 0.004, 0.004)} m={M.woodV} />
          <Mx g={bx(0.43, 0.53, (a + b) / 2 - 0.006, (a + b) / 2 + 0.006, z1 - 0.004, z1 + 0.012, 0.005)} m={M.brass} />
        </group>
      ))}
      {/* the left legs (tapered square) and a modesty panel */}
      {[[-0.67, z1 - 0.06], [-0.67, z0 + 0.05]].map(([x, z], i) => <mesh key={i} position={[x, top0 / 2, z]} material={M.woodV} geometry={LEG} />)}
      <Mx g={bx(-0.7, 0.26, 0.34, top0 - 0.004, z0 + 0.02, z0 + 0.04, 0.003)} m={M.woodV} />
      <ShadeLayer build={(s) => { s.floor("rect", [0.48, 0.014, (z0 + z1) / 2], 0.6, 0.85, 0, 0.6); s.floor("blob", [-0.67, 0.014, z1 - 0.06], 0.12, 0.12, 0, 0.5); s.floor("blob", [-0.67, 0.014, z0 + 0.05], 0.12, 0.12, 0, 0.5); }} />
    </group>
  );
};

const Lamp = () => {
  const G = useMemo(() => ({
    base: lathe([[0, 0], [0.07, 0], [0.072, 0.008], [0.06, 0.03], [0.085, 0.13], [0.082, 0.2], [0.05, 0.25], [0.02, 0.27], [0.012, 0.29], [0, 0.29]], 96),
    shade: new THREE.CylinderGeometry(0.12, 0.155, 0.2, 96, 1, true),
    stem: new THREE.CylinderGeometry(0.005, 0.005, 0.09, 24),
    rim: new THREE.TorusGeometry(0.155, 0.003, 8, 96).rotateX(Math.PI / 2),
  }), []);
  const M = useMemo(() => ({
    cer: new THREE.MeshPhysicalMaterial({ color: "#2D4A72", roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1 }),
    shadeO: pbr("rough_linen", [1.2, 0.5], { color: "#F3E6CF", ns: 0.8, extra: { side: THREE.FrontSide, emissive: new THREE.Color("#FFB866"), emissiveIntensity: 0.55 } }),
    shadeI: new THREE.MeshBasicMaterial({ color: "#FFD9A0", side: THREE.BackSide }),
    brass: new THREE.MeshStandardMaterial({ color: "#B99556", roughness: 0.3, metalness: 1 }),
  }), []);
  return (
    <group position={[-0.5, DESK_Y, -1.27]}>
      <mesh geometry={G.base} material={M.cer} />
      <mesh geometry={G.stem} material={M.brass} position={[0, 0.33, 0]} />
      <mesh geometry={G.shade} material={M.shadeO} position={[0, 0.42, 0]} />
      <mesh geometry={G.shade} material={M.shadeI} position={[0, 0.42, 0]} />
      <mesh geometry={G.rim} material={M.brass} position={[0, 0.32, 0]} />
      <pointLight position={[0, 0.4, 0]} color="#FFC27A" intensity={2.4} distance={6} decay={2} castShadow={false} />
      <ShadeLayer build={(s) => s.floor("blob", [0, 0.0008, 0], 0.2, 0.2, 0, 0.55)} />
    </group>
  );
};

const Laptop = ({ f }) => {
  const G = useMemo(() => {
    const base = bx(-0.178, 0.178, 0, 0.015, -LT.bd / 2, LT.bd / 2, 0.006, 3);
    const deck = bx(-0.165, 0.165, 0.0146, 0.0152, -LT.bd / 2 + 0.015, -LT.bd / 2 + 0.135, 0.002, 1);
    const pad = bx(-0.065, 0.065, 0.0146, 0.0153, 0.01, 0.1, 0.004, 2);
    const keys = []; const kw = 0.0165, gap = 0.0025;
    for (let r = 0; r < 6; r++) for (let k = 0; k < 14; k++) {
      const w = (r === 5 && k === 6) ? 0 : kw; if (!w) continue;
      const x = -0.135 + k * (kw + gap) + (r === 5 && k > 6 ? 0 : 0), z = -LT.bd / 2 + 0.024 + r * (kw + gap) * (r === 0 ? 0.7 : 1);
      if (r === 5 && k > 4 && k < 9) { if (k === 5) keys.push(bx(x, x + 4 * kw + 3 * gap, 0.015, 0.0165, z, z + kw, 0.002, 1)); continue; }
      keys.push(bx(x, x + kw, 0.015, 0.0165, z, z + (r === 0 ? kw * 0.6 : kw), 0.002, 1));
    }
    const lid = bx(-LT.w / 2, LT.w / 2, 0, LT.h, -0.006, 0, 0.005, 3);
    return { base, deck, pad, keys: mergeGeometries(keys.map((g) => g.clone())), lid };
  }, []);
  const M = useMemo(() => ({
    alu: grain("Metal009", [0.8, 0.6], { color: "#B9BEC6", rough: 0.4, metal: 1, ns: 0.25, env: 0.9 }),
    deck: new THREE.MeshStandardMaterial({ color: "#2A2D33", roughness: 0.6 }),
    key: new THREE.MeshStandardMaterial({ color: "#16181C", roughness: 0.55 }),
    pad: new THREE.MeshStandardMaterial({ color: "#A7ADB6", roughness: 0.25, metalness: 0.6 }),
    page: new THREE.MeshBasicMaterial({ map: pageTex(), color: "#E8ECF2", toneMapped: true }),
    card: new THREE.MeshBasicMaterial({ map: cardTex(), transparent: true, depthWrite: false, color: "#EDF1F6" }),
    code: new THREE.MeshBasicMaterial({ map: (() => { const t = codeTex().clone(); t.source = codeTex().source; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 0.62); t.needsUpdate = true; return t; })(), transparent: true, depthWrite: false, color: "#FFFFFF" }),
    tok: new THREE.MeshBasicMaterial({ map: tokTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: "#9CC4F5" }),
  }), []);
  // three reels: each its own clone of the strip texture (shared image), offset = a pure function of f
  const reels = useMemo(() => [0, 1, 2].map((i) => { const t = reelTex().clone(); t.source = reelTex().source; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 0.1); t.needsUpdate = true;
    return new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, color: "#EDF1F6" }); }), []);
  const fYour = wAt("your", 860), fIsnt = wAt("isn't", 890);
  const cardA = ease(f, fYour - 2, fYour + 4) * (1 - ease(f, fIsnt + 3, fIsnt + 15));
  const codeA = ease(f, fIsnt + 1, fIsnt + 15);
  reels.forEach((m, i) => { const sp = [0.31, 0.43, 0.37][i], ph = rnd(i * 9.1); m.map.offset.y = ((ph + f * sp * 0.1) % 1 + 1) % 1; m.opacity = cardA; });
  M.card.opacity = cardA;
  // the code scrolls upward, accelerating once it has taken the screen (the stream)
  const tc = Math.max(0, f - fIsnt);
  M.code.map.offset.y = -(0.004 * tc + 0.00011 * tc * tc);
  M.code.opacity = codeA;
  // geometry on the lid (lid-local: x across, y up the lid, z out of the face)
  const lw = (x0, x1) => (x1 - x0) / PX, cx = (x0, x1) => ((x0 + x1) / 2) / CW * LT.w - LT.w / 2, cy = (y0, y1) => (1 - (y0 + y1) / 2 / CH) * LT.h;
  // the streaming fragments: 36 token bars peel off the digit window and drift out of the screen toward the lens, fading (deterministic)
  const toks = useMemo(() => new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), M.tok, 36), [M]);
  for (let i = 0; i < 36; i++) {
    const t0 = fIsnt + 2 + rnd(i * 3.3) * 26, t = clamp01((f - t0) / (16 + 10 * rnd(i * 5.1)));
    const e = 1 - Math.pow(1 - t, 2);
    const x = (rnd(i * 7.7) - 0.5) * 0.15 + (rnd(i * 2.9) - 0.5) * 0.05 * e, y = 0.1 + (rnd(i * 4.4) - 0.5) * 0.06 + 0.05 * e;
    const z = 0.004 + 0.09 * e * (0.6 + 0.4 * rnd(i * 6.6));
    const sc = f < t0 || t >= 1 ? 0.00001 : 1;
    toks.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(0.012 + 0.02 * rnd(i * 8.8), 0.0028, 1).multiplyScalar(sc)));
  }
  toks.instanceMatrix.needsUpdate = true;
  M.tok.opacity = 0.75 * (1 - ease(f, fIsnt + 34, fIsnt + 46));
  return (
    <group position={LT.base}>
      <mesh geometry={G.base} material={M.alu} />
      <mesh geometry={G.deck} material={M.deck} />
      <mesh geometry={G.keys} material={M.key} />
      <mesh geometry={G.pad} material={M.pad} />
      <group position={[0, HINGE[1] - LT.base[1], -LT.bd / 2]} rotation={[-LT.tilt, 0, 0]}>
        <mesh geometry={G.lid} material={M.alu} />
        <mesh position={[0, LT.h / 2, 0.0006]} material={M.page} renderOrder={1}><planeGeometry args={[LT.w - 0.0006, LT.h - 0.0006]} /></mesh>
        {cardA > 0.001 && <mesh position={[cx(CARD.x0, CARD.x1), cy(CARD.y0, CARD.y1), 0.0026]} material={M.card} renderOrder={3}><planeGeometry args={[lw(CARD.x0, CARD.x1), (CARD.y1 - CARD.y0) / PX]} /></mesh>}
        {cardA > 0.001 && [-1, 0, 1].map((k) => (
          <mesh key={k} position={[cx(CARD.x0, CARD.x1) + k * 0.046, cy(CARD.y0 + 268, CARD.y0 + 668), 0.0036]} material={reels[k + 1]} renderOrder={4}><planeGeometry args={[0.044, 0.0704]} /></mesh>
        ))}
        {codeA > 0.001 && <mesh position={[cx(PAGE.x0, PAGE.x1), cy(PAGE.y0, PAGE.y1), 0.0046]} material={M.code} renderOrder={5}><planeGeometry args={[lw(PAGE.x0, PAGE.x1), (PAGE.y1 - PAGE.y0) / PX]} /></mesh>}
        {f > fIsnt && <primitive object={toks} renderOrder={6} />}
        <pointLight position={[0, LT.h / 2, 0.25]} color="#BFD6FF" intensity={0.25} distance={1.5} decay={2} />
      </group>
      <ShadeLayer build={(s) => s.floor("rect", [0, 0.0006, 0], 0.4, 0.29, 0, 0.6)} />
    </group>
  );
};

const Notebook = () => {
  const M = useMemo(() => ({
    cover: pbr("brown_leather", [0.3, 0.3], { color: "#3B4E6E", ns: 0.8, rough: 0.9 }),
    paper: new THREE.MeshStandardMaterial({ color: "#EFE9DC", roughness: 0.95 }),
    band: new THREE.MeshStandardMaterial({ color: "#1A1A1A", roughness: 0.7 }),
  }), []);
  return (
    <group position={[-0.29, DESK_Y, -0.96]} rotation={[0, 0.16, 0]}>
      <Mx g={bx(-0.075, 0.075, 0, 0.0025, -0.105, 0.105, 0.002)} m={M.cover} />
      <Mx g={bx(-0.072, 0.072, 0.0025, 0.0135, -0.102, 0.102, 0.001)} m={M.paper} />
      <Mx g={bx(-0.075, 0.075, 0.0135, 0.016, -0.105, 0.105, 0.002)} m={M.cover} />
      <Mx g={bx(0.05, 0.058, -0.0005, 0.0168, -0.106, 0.106, 0.001)} m={M.band} />
      <Pen p={[0.0, 0.016, 0.0]} ry={0.9} />
      <ShadeLayer build={(s) => s.floor("rect", [0, 0.0005, 0], 0.18, 0.24, 0, 0.5)} />
    </group>
  );
};

const Cable = () => {
  const G = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([[-0.178, 0.008, -0.99], [-0.2, 0.004, -1.06], [-0.16, 0.003, -1.3], [-0.12, 0.002, -1.44], [-0.11, -0.02, -1.462], [-0.1, -0.2, -1.47], [0.2, -0.55, -1.55], [0.46, -0.45, -1.59]].map((p) => new THREE.Vector3(p[0], p[1] + DESK_Y, p[2])));
    return new THREE.TubeGeometry(c, 120, 0.0022, 10, false);
  }, []);
  const m = useMemo(() => new THREE.MeshStandardMaterial({ color: "#E9EBEE", roughness: 0.5 }), []);
  return <mesh geometry={G} material={m} />;
};

const Bookcase = () => {
  const M = useMemo(() => ({
    oak: pbr("white_oak_veneer", [0.5, 2], { color: "#C8B08E", rough: 0.85, ns: 0.6, env: 0.4 }),
    oakH: pbr("white_oak_veneer", [1, 0.3], { color: "#C8B08E", rough: 0.85, ns: 0.6, env: 0.4, rot: Math.PI / 2 }),
    back: pbr("painted_plaster_wall", [0.8, 2], { color: "#7F93B0", ns: 0.5 }),
    vase: new THREE.MeshPhysicalMaterial({ color: "#E8E2D6", roughness: 0.3, clearcoat: 0.6 }),
    b1: new THREE.MeshStandardMaterial({ color: "#6B2D2D", roughness: 0.85 }), b2: new THREE.MeshStandardMaterial({ color: "#D8D0BC", roughness: 0.85 }),
  }), []);
  const X0 = 1.1, X1 = 1.95, Z0 = WZ + 0.005, Z1 = WZ + 0.33, H = 2.1, sh = [0.08, 0.46, 0.84, 1.22, 1.6, 1.98];
  const tex = spineTex("ieq_spines_off", 11);
  const items = useMemo(() => sh.slice(0, 5).flatMap((y, i) => bookRow(X0 + 0.03 + (i % 2) * 0.04, X1 - 0.03 - (i === 2 ? 0.25 : 0), y + 0.022, Z1 - 0.02, 0.24, 100 + i * 17, 0.3)), []);
  return (
    <group>
      <Mx g={bx(X0, X0 + 0.022, 0, H, Z0, Z1, 0.003)} m={M.oak} />
      <Mx g={bx(X1 - 0.022, X1, 0, H, Z0, Z1, 0.003)} m={M.oak} />
      <Mx g={bx(X0 + 0.022, X1 - 0.022, 0.01, H - 0.01, Z0, Z0 + 0.012, 0.002)} m={M.back} />
      {sh.map((y, i) => <Mx key={i} g={bx(X0 + 0.022, X1 - 0.022, y, y + 0.022, Z0 + 0.012, Z1, 0.003)} m={M.oakH} />)}
      <Mx g={bx(X0 - 0.01, X1 + 0.01, H, H + 0.03, Z0, Z1 + 0.015, 0.006)} m={M.oakH} />
      <Mx g={bx(X0 + 0.022, X1 - 0.022, 0.0, 0.08, Z1 - 0.022, Z1, 0.003)} m={M.oakH} />
      <Books items={items} tex={tex} />
      {/* a small stack lying flat and a ceramic vase on the third shelf */}
      <Mx g={bx(X1 - 0.24, X1 - 0.06, 0.862, 0.892, Z1 - 0.23, Z1 - 0.04, 0.002)} m={M.b1} />
      <Mx g={bx(X1 - 0.23, X1 - 0.07, 0.892, 0.918, Z1 - 0.22, Z1 - 0.05, 0.002)} m={M.b2} />
      <mesh position={[X1 - 0.15, 0.918, Z1 - 0.13]} geometry={VASE} material={M.vase} />
      <ShadeLayer build={(s) => { s.floor("rect", [(X0 + X1) / 2, 0.003, (Z0 + Z1) / 2], X1 - X0 + 0.08, Z1 - Z0 + 0.1, 0, 0.55); sh.slice(1).forEach((y) => s.edge([(X0 + X1) / 2, y - 0.001, Z0 + 0.15], [1, 0, 0], [0, -1, 0], X1 - X0 - 0.05, 0.06, 0.35)); }} />
    </group>
  );
};

const Chair = () => {
  const G = useMemo(() => {
    const arms = [];
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const g = new THREE.BoxGeometry(0.3, 0.025, 0.04); g.translate(0.15, 0, 0); g.rotateY(a); arms.push(g); }
    const star = mergeGeometries(arms); star.translate(0, 0.075, 0);
    const casters = mergeGeometries([0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * Math.PI * 2; const g = new THREE.SphereGeometry(0.025, 16, 12); g.translate(Math.cos(a) * 0.29, 0.025, -Math.sin(a) * 0.29); return g; }));
    return { star, casters, col: new THREE.CylinderGeometry(0.022, 0.022, 0.36, 32), seat: bx(-0.24, 0.24, 0, 0.07, -0.24, 0.23, 0.03, 4), back: bx(-0.22, 0.22, 0, 0.5, -0.03, 0.03, 0.025, 4), spine: bx(-0.025, 0.025, -0.1, 0.25, -0.02, 0.01, 0.008) };
  }, []);
  const M = useMemo(() => ({
    fab: pbr("Fabric030", [0.8, 0.8], { color: "#4A5568", ns: 1.0, rough: 1 }),
    plast: new THREE.MeshStandardMaterial({ color: "#1C1F24", roughness: 0.45 }),
    chrome: new THREE.MeshStandardMaterial({ color: "#C6CBD2", roughness: 0.2, metalness: 1 }),
  }), []);
  return (
    <group position={[-0.78, 0, -0.3]} rotation={[0, 0.75, 0]}>
      <mesh geometry={G.star} material={M.plast} /><mesh geometry={G.casters} material={M.plast} />
      <mesh geometry={G.col} material={M.chrome} position={[0, 0.27, 0]} />
      <mesh geometry={G.seat} material={M.fab} position={[0, 0.45, 0]} />
      <mesh geometry={G.spine} material={M.plast} position={[0, 0.52, 0.25]} />
      <mesh geometry={G.back} material={M.fab} position={[0, 0.6, 0.27]} rotation={[-0.1, 0, 0]} />
      <ShadeLayer build={(s) => s.floor("blob", [0, 0.014, 0], 0.7, 0.7, 0, 0.45)} />
    </group>
  );
};

export const OfficeSet = ({ f }) => (
  <group>
    <Room />
    <Desk />
    <Lamp />
    <Laptop f={f} />
    <Notebook />
    <Mug p={[0.3, DESK_Y, -0.98]} ry={2.2} color="#E8E4DA" />
    <Cable />
    <Bookcase />
    <Plant p={[0.86, 0.012, -1.3]} s={1.55} seed={5} />
    <Chair />
    <DustMotes f={f} position={[-0.45, 1.35, -1.15]} box={[0.8, 0.8, 0.6]} n={70} size={0.006} color="#FFD9A8" opacity={0.35} seed={4} />
  </group>
);
