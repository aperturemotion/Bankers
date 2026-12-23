// @ts-nocheck
// ★ V47 rev 2 builder I1 — OFFICE (809–945): "Here's what almost nobody understands. Your credit score isn't a fact about you."
//   Rebuilt on Timur's 27–28 s notes. A HOME OFFICE AT EVENING, every surface textured: herringbone parquet + a wool rug; the walls in a
//   real patterned wallpaper over painted raised-panel wainscoting with a chair rail; a painted timber DOUBLE-HUNG window (casing, stool,
//   apron, 6-over-6 sashes, a brass sash lock) on solid geometry (no coplanar faces — the old flicker under the window was the sill top and
//   the wall slab sharing y = WY0) with linen curtains and the REAL 3-D street outside (i1eq_view.tsx); a framed oil landscape; an oak
//   bookcase with titled spines; a walnut desk with drawers, a leather desk pad; a linen-drum table lamp (ceramic base, brass harp, finial,
//   visible bulb, fabric cord and switch); a 16" laptop in proportion (lid = base width, keys with legends, trackpad centred inside the palm
//   rest, hinge, bezel, camera, ports, the charger plugged in); a glazed mug on a cork coaster, a hardcover notebook with band and ribbon,
//   a click pen, a stack of titled books, a task chair, a rubber plant.
//   The screen: a real credit-monitoring dashboard (i1eq_screen.ts); on "Your credit score" the score counts up smoothly on its gauge, the
//   history line draws, the factor bars fill; the cursor clicks "How is my score calculated?"; on "isn't" the code editor opens out of
//   that link and the camera pushes into the screen until the SHARED code column fills the frame at 945 (D2 opens on the same code).
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd, ease, clamp01 } from "./kit";
import { ShadeLayer } from "./b_shade41";
import { pbr, grain } from "./i1eq_pbr";
import { bx, lathe, Mx, Plant, spineTex, bookRow, Books, FIG } from "./i1eq_kit";
import { WindowView } from "./i1eq_view";
import { wAt } from "./windows";
import { siteTex, editorTex, codeTex, numTex, markerTex, lineTex, tipTex, barTex, BAR_COLS, cursorTex, DW, DH, L, SCORE, FACT, gaugeAng, plotXY, COL, NUM_W, NUM_H, rr, tx } from "./i1eq_screen";

// ── layout (office-local metres) ───────────────────────────────────────────────────────────────────────────────────────────
export const DESK_Y = 0.765;
const WZ = -1.6, T = 0.16, WX0 = -0.7, WX1 = 0.7, WY0 = 0.98, WY1 = 2.25, CEIL = 2.65, XL = -1.95, XR = 2.1, RAIL = 0.92;
// the laptop: base 356 × 248 × 15.5 mm, the lid as wide and as deep as the base, open 12° past vertical
export const LT = { w: 0.356, d: 0.248, th: 0.0155, lid: 0.0058, base: [0, DESK_Y, -0.95], tilt: 0.21 };
const HINGE = [0, DESK_Y + 0.011, LT.base[2] - LT.d / 2 - 0.0015];
const DISP = { w: 0.344, h: 0.215, y0: 0.024 };            // the display inside the bezel (16:10), its bottom edge 24 mm above the hinge
/** lid-local metres (x across, y up the lid from the hinge, d out of the face) → office-local */
export const lidXYZ = (x, y, d = 0) => { const s = Math.sin(LT.tilt), c = Math.cos(LT.tilt); return [x, HINGE[1] + y * c + d * s, HINGE[2] - y * s + d * c]; };
/** display canvas px → lid-local x, y */
const dxy = (px, py) => [(px / DW - 0.5) * DISP.w, DISP.y0 + (1 - py / DH) * DISP.h];
/** display canvas px (+ d metres out of the face) → office-local */
export const dispPt = (px, py, d = 0) => { const [x, y] = dxy(px, py); return lidXYZ(x, y, d); };
export const LID_N = [0, Math.sin(LT.tilt), Math.cos(LT.tilt)];
export const COL_C = [(COL.x0 + COL.x1) / 2, (COL.y0 + COL.y1) / 2];
export const COL_HM = ((COL.y1 - COL.y0) / DH) * DISP.h;   // the code column's height in metres (it fills the frame at 945)
export const CARD_C = [L.score.x + L.score.w / 2, L.score.y + L.score.h / 2 - 20];

// ── canvases of the room ─────────────────────────────────────────────────────────────────────────────────────────────────
// wallpaper: a woven stripe with a small repeating leaf sprig, in the Bankers blues (tileable)
const paperTex = () => canvasTex("i1eq_wallpaper", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#7D93B2"; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 128) { c.fillStyle = "rgba(255,255,255,0.07)"; c.fillRect(x, 0, 52, h); c.fillStyle = "rgba(20,40,70,0.08)"; c.fillRect(x + 60, 0, 4, h); c.fillRect(x + 120, 0, 4, h); }
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,255,255" : "10,25,50"},${0.03 * rnd(i * 3)})`; c.fillRect(rnd(i * 5) * w, rnd(i * 7) * h, 1, 3 + 6 * rnd(i * 9)); }   // the weave
  const sprig = (x, y, s, flip) => { c.save(); c.translate(x, y); c.scale(flip ? -s : s, s); c.strokeStyle = "rgba(225,232,242,0.55)"; c.fillStyle = "rgba(225,232,242,0.42)"; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(0, 30); c.quadraticCurveTo(4, 0, 0, -30); c.stroke();
    [[-1, 14], [1, 2], [-1, -10], [1, -20]].forEach(([d, yy]) => { c.beginPath(); c.ellipse(d * 9, yy, 9, 4.5, d * 0.6, 0, 7); c.fill(); });
    c.restore(); };
  for (let r = 0; r < 8; r++) for (let k = 0; k < 8; k++) sprig(64 + k * 128 + (r % 2) * 64, 64 + r * 128, 1.15, (r + k) % 2);
});
// an oil landscape (lake, hills, trees, sky) painted in short brush strokes sampled from a base study
const paintingTex = () => canvasTex("i1eq_painting", 1024, 768, (c, w, h) => {
  const b = document.createElement("canvas"); b.width = w; b.height = h; const q = b.getContext("2d");
  const sk = q.createLinearGradient(0, 0, 0, h * 0.55); sk.addColorStop(0, "#5E7FAF"); sk.addColorStop(0.6, "#B7C6D8"); sk.addColorStop(1, "#E9D6B0"); q.fillStyle = sk; q.fillRect(0, 0, w, h);
  q.fillStyle = "#F4E9D2"; for (let i = 0; i < 6; i++) { q.beginPath(); q.ellipse(120 + i * 170, 120 + 50 * rnd(i), 110, 34, 0, 0, 7); q.fill(); }
  q.fillStyle = "#6F7FA0"; q.beginPath(); q.moveTo(0, h * 0.5); for (let x = 0; x <= w; x += 32) q.lineTo(x, h * 0.42 + 40 * Math.sin(x * 0.006) + 20 * Math.sin(x * 0.021)); q.lineTo(w, h); q.lineTo(0, h); q.fill();
  q.fillStyle = "#4F6A58"; q.beginPath(); q.moveTo(0, h * 0.58); for (let x = 0; x <= w; x += 32) q.lineTo(x, h * 0.54 + 26 * Math.sin(x * 0.011 + 1)); q.lineTo(w, h); q.lineTo(0, h); q.fill();
  const lk = q.createLinearGradient(0, h * 0.6, 0, h * 0.78); lk.addColorStop(0, "#9DB2CC"); lk.addColorStop(1, "#5C7699"); q.fillStyle = lk; q.fillRect(0, h * 0.62, w, h * 0.14);
  q.fillStyle = "#6E7F45"; q.fillRect(0, h * 0.76, w, h * 0.24);
  [[170, 0.6, 70], [260, 0.62, 50], [820, 0.58, 90], [900, 0.6, 60]].forEach(([x, y, r]) => { q.fillStyle = "#2F4A33"; q.beginPath(); q.ellipse(x, h * y - r, r * 0.7, r * 1.3, 0, 0, 7); q.fill(); q.fillStyle = "#3B2A20"; q.fillRect(x - 5, h * y, 10, 30); });
  const src = q.getImageData(0, 0, w, h).data;
  c.fillStyle = "#E8DFCC"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000; i++) {
    const x = rnd(i * 1.31) * w, y = rnd(i * 2.77) * h, k = (Math.floor(y) * w + Math.floor(x)) * 4;
    const j = 18 * (rnd(i * 5.1) - 0.5);
    c.strokeStyle = `rgba(${src[k] + j},${src[k + 1] + j},${src[k + 2] + j},0.85)`; c.lineWidth = 3 + 5 * rnd(i * 3.3); c.lineCap = "round";
    const a = y < h * 0.55 ? (rnd(i * 7.7) - 0.5) * 0.5 : (rnd(i * 7.7) - 0.5) * 0.3 + (y > h * 0.62 && y < h * 0.76 ? 0 : 0.2);
    const l = 6 + 12 * rnd(i * 9.1); c.beginPath(); c.moveTo(x - Math.cos(a) * l, y - Math.sin(a) * l); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke();
  }
  for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,255,255" : "0,0,0"},0.05)`; c.fillRect(rnd(i * 3.7) * w, rnd(i * 6.1) * h, 2, 2); }   // the canvas weave
});
// the keyboard atlas: key tops with their legends (Figtree), the dark well between them; a key's top face samples its own rectangle
const KB = { x0: -0.1375, x1: 0.1375, z0: -0.1115, z1: -0.0105 }, KBW = 2048, KBH = Math.round(2048 * (KB.z1 - KB.z0) / (KB.x1 - KB.x0));
const KEYS = (() => {
  const u = 0.01833, gap = 0.0026, rows = [
    { d: 0.0092, k: [["esc", 1.5], ["F1", 1], ["F2", 1], ["F3", 1], ["F4", 1], ["F5", 1], ["F6", 1], ["F7", 1], ["F8", 1], ["F9", 1], ["F10", 1], ["F11", 1], ["F12", 1], ["", 1.5]] },
    { d: 0.0152, k: [["~|`", 1], ["!|1", 1], ["@|2", 1], ["#|3", 1], ["$|4", 1], ["%|5", 1], ["^|6", 1], ["&|7", 1], ["*|8", 1], ["(|9", 1], [")|0", 1], ["_|-", 1], ["+|=", 1], ["delete", 2]] },
    { d: 0.0152, k: [["tab", 1.5], ["Q", 1], ["W", 1], ["E", 1], ["R", 1], ["T", 1], ["Y", 1], ["U", 1], ["I", 1], ["O", 1], ["P", 1], ["{|[", 1], ["}|]", 1], ["||\\", 1.5]] },
    { d: 0.0152, k: [["caps lock", 1.8], ["A", 1], ["S", 1], ["D", 1], ["F", 1], ["G", 1], ["H", 1], ["J", 1], ["K", 1], ["L", 1], [":|;", 1], ["\"|'", 1], ["return", 2.2]] },
    { d: 0.0152, k: [["shift", 2.3], ["Z", 1], ["X", 1], ["C", 1], ["V", 1], ["B", 1], ["N", 1], ["M", 1], ["<|,", 1], [">|.", 1], ["?|/", 1], ["shift", 2.7]] },
    { d: 0.0152, k: [["fn", 1], ["control", 1], ["option", 1], ["⌘|command", 1.25], [" ", 5.5], ["⌘|command", 1.25], ["option", 1], ["◀", 1], ["▲▼", 1], ["▶", 1]] },
  ];
  const out = []; let z = KB.z0;
  rows.forEach((r, ri) => { let x = KB.x0; r.k.forEach(([lab, wu]) => { const kw = wu * u; out.push({ lab, x0: x + gap / 2, x1: x + kw - gap / 2, z0: z, z1: z + r.d, fn: ri === 0 }); x += kw; }); z += r.d + 0.0026; });
  return out;
})();
const kbAtlas = () => canvasTex("i1eq_kb", KBW, KBH, (c, w, h) => {
  c.fillStyle = "#0E0F12"; c.fillRect(0, 0, w, h);
  const X = (x) => (x - KB.x0) / (KB.x1 - KB.x0) * w, Y = (z) => (z - KB.z0) / (KB.z1 - KB.z0) * h;
  KEYS.forEach((k) => {
    const x0 = X(k.x0), x1 = X(k.x1), y0 = Y(k.z0), y1 = Y(k.z1), kw = x1 - x0, kh = y1 - y0;
    const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, "#2A2C31"); g.addColorStop(1, "#1C1D21"); c.fillStyle = g; rr(c, x0, y0, kw, kh, 9); c.fill();
    c.strokeStyle = "rgba(255,255,255,0.06)"; c.lineWidth = 2; rr(c, x0 + 1, y0 + 1, kw - 2, kh - 2, 8); c.stroke();
    if (!k.lab.trim()) { if (k.fn) { c.strokeStyle = "rgba(220,224,230,0.35)"; c.lineWidth = 3; c.beginPath(); c.arc((x0 + x1) / 2, (y0 + y1) / 2, kh * 0.28, 0, 7); c.stroke(); } return; }
    const col = "#E4E7EC"; c.fillStyle = col; c.textBaseline = "middle";
    const parts = k.lab.split("|");
    if (k.fn) { c.font = `600 ${kh * 0.34}px ${FIG}`; c.textAlign = "center"; c.fillText(k.lab, (x0 + x1) / 2, (y0 + y1) / 2); return; }
    if (parts.length === 2 && parts[0].length === 1 && parts[1].length === 1) { c.font = `600 ${kh * 0.26}px ${FIG}`; c.textAlign = "center"; c.fillText(parts[0], (x0 + x1) / 2, y0 + kh * 0.3); c.fillText(parts[1], (x0 + x1) / 2, y0 + kh * 0.7); return; }
    if (parts.length === 2) { c.font = `600 ${kh * 0.26}px ${FIG}`; c.textAlign = "right"; c.fillText(parts[0], x1 - kh * 0.16, y0 + kh * 0.28); c.font = `600 ${kh * 0.19}px ${FIG}`; c.fillText(parts[1], x1 - kh * 0.16, y0 + kh * 0.74); return; }
    if (k.lab.length === 1 || k.lab === "▲▼") { c.font = `600 ${kh * (k.lab.length === 1 && /[A-Z]/.test(k.lab) ? 0.36 : 0.28)}px ${FIG}`; c.textAlign = "center"; c.fillText(k.lab, (x0 + x1) / 2, (y0 + y1) / 2); return; }
    c.font = `600 ${kh * 0.2}px ${FIG}`; c.textAlign = k.lab === "delete" || k.lab === "return" || (k.lab === "shift" && x0 > w / 2) ? "right" : "left";
    c.fillText(k.lab, c.textAlign === "right" ? x1 - kh * 0.16 : x0 + kh * 0.16, y1 - kh * 0.24);
  });
});
// a box whose top face (+y) samples atlas rect of its own extent and whose other faces sample the well colour (atlas corner)
const keyBox = (x0, x1, y0, y1, z0, z1) => {
  const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  const uv = g.attributes.uv, U = (x) => (x - KB.x0) / (KB.x1 - KB.x0), V = (z) => 1 - (z - KB.z0) / (KB.z1 - KB.z0);
  for (let i = 0; i < uv.count; i++) {
    if (i >= 8 && i < 12) { const k = i - 8; uv.setXY(i, U(k % 2 ? x1 : x0), V(k < 2 ? z0 : z1)); }
    else uv.setXY(i, 0.0004, 0.9996);
  }
  return g;
};
const grilleTex = () => canvasTex("i1eq_grille", 128, 1024, (c, w, h) => { c.fillStyle = "#9DA3AC"; c.fillRect(0, 0, w, h); c.fillStyle = "#26292F"; for (let y = 6; y < h; y += 12) for (let x = 6 + ((y / 12) % 2) * 6; x < w; x += 12) { c.beginPath(); c.arc(x, y, 2.6, 0, 7); c.fill(); } });
const pagesTex = () => canvasTex("i1eq_pages", 256, 64, (c, w, h) => { c.fillStyle = "#EDE6D6"; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 2) { c.fillStyle = `rgba(120,100,70,${0.08 + 0.1 * rnd(y)})`; c.fillRect(0, y, w, 1); } });
const coverTex = (key, title, sub, col, ink) => canvasTex("i1eq_cov_" + key, 512, 128, (c, w, h) => {
  c.fillStyle = col; c.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(0,0,0,${0.06 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 2, 1); }
  c.fillStyle = ink; c.fillRect(10, 8, w - 20, 3); c.fillRect(10, h - 11, w - 20, 3);
  tx(c, title, 24, 76, `700 40px ${FIG}`, ink); tx(c, sub, w - 24, 76, `500 26px ${FIG}`, ink, "right");
});

// ── the room ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Room = () => {
  const M = useMemo(() => {
    const wp = (rx, ry) => { const m = pbr("painted_plaster_wall", [rx, ry], { color: "#FFFFFF", ns: 0.9, env: 0.25, rough: 0.95 }).clone(); const t = paperTex().clone(); t.source = paperTex().source; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx * 1.6, ry * 1.6); t.needsUpdate = true; m.map = t; return m; };
    return {
      floor: pbr("herringbone_parquet", [3.2, 3.2], { color: "#C9B9A2", rough: 1, ns: 0.9, env: 0.35 }),
      rug: pbr("Carpet016", [2.2, 2.4], { color: "#B9C4D6", ns: 1.4, env: 0.2 }),
      paperB: wp(2.6, 1.0), paperS: wp(3.0, 1.0),
      wains: grain("white_oak_veneer", [1.2, 0.6], { color: "#C9D0DA", rough: 0.55, ns: 0.55, env: 0.35 }),
      trim: grain("white_oak_veneer", [1, 0.2], { color: "#D9DEE5", rough: 0.5, ns: 0.45, env: 0.35 }),
      ceil: pbr("white_plaster_02", [2, 2], { color: "#C9D3E0", ns: 0.6 }),
      curtain: pbr("rough_linen", [1.4, 2.4], { color: "#9DB6DA", ns: 1.2, env: 0.2, extra: { side: THREE.DoubleSide } }),
      brass: new THREE.MeshStandardMaterial({ color: "#B08A4A", roughness: 0.32, metalness: 1 }),
      glass: new THREE.MeshPhysicalMaterial({ color: "#A9BDDA", roughness: 0.04, transparent: true, opacity: 0.12, envMapIntensity: 1.4, depthWrite: false }),
      plug: new THREE.MeshStandardMaterial({ color: "#EEF0F2", roughness: 0.45 }), slot: new THREE.MeshStandardMaterial({ color: "#1A1C20", roughness: 0.6 }),
      gilt: grain("Metal009", [1, 1], { color: "#B8975A", rough: 0.38, metal: 1, ns: 0.4, env: 1 }),
      frameWood: pbr("walnut_veneer", [0.4, 0.4], { color: "#6E4E38", rough: 0.6, ns: 0.6 }),
      painting: new THREE.MeshStandardMaterial({ map: paintingTex(), roughness: 0.6 }),
    };
  }, []);
  const curtainGeo = useMemo(() => {
    const g = new THREE.PlaneGeometry(0.42, 2.12, 64, 8); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.035 * Math.sin((x + 0.21) * 46) + 0.012 * Math.sin((x + 0.21) * 17 + y * 0.6)); }
    g.computeVertexNormals(); return g;
  }, []);
  const ROD = useMemo(() => new THREE.CylinderGeometry(0.011, 0.011, 2.1, 32).rotateZ(Math.PI / 2), []), FIN = useMemo(() => new THREE.SphereGeometry(0.022, 32, 16), []);
  // raised-panel wainscoting: a backer, stiles proud of it, a raised field in each bay
  const panels = [];
  [[XL, WX0], [WX0, WX1], [WX1, XR]].forEach(([a, b]) => { const n = Math.max(1, Math.round((b - a) / 0.62)), pw = (b - a) / n; for (let i = 0; i < n; i++) panels.push([a + i * pw, a + (i + 1) * pw]); });
  return (
    <group>
      <Mx g={bx(XL, XR, -0.02, 0, WZ, 3.2, 0.002)} m={M.floor} />
      <Mx g={bx(-1.05, 1.05, 0, 0.012, -1.55, 0.85, 0.004)} m={M.rug} />
      {/* back wall: wallpaper above the rail; below the window the plaster stops 6 cm under the stool (no shared faces) */}
      <Mx g={bx(XL, WX0, RAIL, CEIL, WZ - T, WZ, 0.002)} m={M.paperB} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(WX1, XR, RAIL, CEIL, WZ - T, WZ, 0.002)} m={M.paperB} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(WX0, WX1, WY1, CEIL, WZ - T, WZ, 0.002)} m={M.paperB} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(XL, XR, 0, RAIL, WZ - T, WZ - 0.03, 0.002)} m={M.wains} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(WX0, WX1, RAIL, WY0 - 0.06, WZ - T, WZ - 0.03, 0.002)} m={M.paperB} userData={{ noShadow: true }} receiveShadow />
      {/* side walls */}
      <Mx g={bx(XL - 0.12, XL, RAIL, CEIL, WZ - T, 3.2, 0.002)} m={M.paperS} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(XR, XR + 0.12, RAIL, CEIL, WZ - T, 3.2, 0.002)} m={M.paperS} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(XL - 0.12, XL - 0.03, 0, RAIL, WZ - T, 3.2, 0.002)} m={M.wains} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(XR + 0.03, XR + 0.12, 0, RAIL, WZ - T, 3.2, 0.002)} m={M.wains} userData={{ noShadow: true }} receiveShadow />
      <Mx g={bx(XL - 0.12, XR + 0.12, CEIL, CEIL + 0.1, WZ - T, 3.2, 0.002)} m={M.ceil} userData={{ noShadow: true }} receiveShadow />
      {/* wainscot stiles and raised fields; the rails, the chair rail, the skirting, the cornice */}
      {panels.map(([a, b], i) => (
        <group key={i}>
          <Mx g={bx(a + 0.002, a + 0.07, 0.2, RAIL - 0.1, WZ - 0.03, WZ - 0.014, 0.003)} m={M.wains} />
          <Mx g={bx(a + 0.13, b - 0.06, 0.26, RAIL - 0.16, WZ - 0.03, WZ - 0.019, 0.008)} m={M.wains} />
        </group>
      ))}
      <Mx g={bx(XL, XR, 0.14, 0.2, WZ - 0.03, WZ - 0.014, 0.003)} m={M.wains} />
      <Mx g={bx(XL, XR, RAIL - 0.1, RAIL - 0.06, WZ - 0.03, WZ - 0.014, 0.003)} m={M.wains} />
      <Mx g={bx(XL, XR, RAIL - 0.06, RAIL + 0.018, WZ - 0.03, WZ + 0.012, 0.006)} m={M.trim} />
      <Mx g={bx(XL, XR, 0, 0.14, WZ - 0.03, WZ + 0.004, 0.004)} m={M.trim} />
      <Mx g={bx(XL, XR, CEIL - 0.09, CEIL, WZ, WZ + 0.06, 0.012)} m={M.trim} />
      {/* ── the double-hung window: reveal linings, casing + head, stool and apron, two sashes 6-over-6, the brass lock, glass ── */}
      <Mx g={bx(WX0, WX0 + 0.022, WY0 - 0.06, WY1, WZ - T, WZ - 0.03, 0.003)} m={M.trim} />
      <Mx g={bx(WX1 - 0.022, WX1, WY0 - 0.06, WY1, WZ - T, WZ - 0.03, 0.003)} m={M.trim} />
      <Mx g={bx(WX0, WX1, WY1 - 0.022, WY1, WZ - T, WZ - 0.003, 0.003)} m={M.trim} />
      {[[WX0 - 0.1, WX0 + 0.004], [WX1 - 0.004, WX1 + 0.1]].map(([a, b], i) => <Mx key={i} g={bx(a, b, WY0 - 0.02, WY1 + 0.1, WZ, WZ + 0.022, 0.005)} m={M.trim} />)}
      <Mx g={bx(WX0 - 0.12, WX1 + 0.12, WY1 + 0.0, WY1 + 0.1, WZ, WZ + 0.022, 0.005)} m={M.trim} />
      <Mx g={bx(WX0 - 0.13, WX1 + 0.13, WY1 + 0.1, WY1 + 0.14, WZ + 0.003, WZ + 0.032, 0.006)} m={M.trim} />
      <Mx g={bx(WX0 - 0.14, WX1 + 0.14, WY0 - 0.06, WY0 - 0.025, WZ - T + 0.01, WZ + 0.07, 0.006)} m={M.trim} />
      <Mx g={bx(WX0 - 0.1, WX1 + 0.1, WY0 - 0.17, WY0 - 0.064, WZ - 0.026, WZ + 0.018, 0.005)} m={M.trim} />
      {[0, 1].map((sI) => {
        const y0 = sI ? (WY0 + WY1) / 2 - 0.02 : WY0 - 0.021, y1 = sI ? WY1 - 0.026 : (WY0 + WY1) / 2 + 0.02, z0 = sI ? WZ - 0.13 : WZ - 0.085, z1 = z0 + 0.04, x0 = WX0 + 0.026, x1 = WX1 - 0.026;
        const bars = [];
        for (let k = 1; k < 3; k++) { const x = x0 + 0.05 + (x1 - x0 - 0.1) * k / 3; bars.push(<Mx key={"v" + k} g={bx(x - 0.011, x + 0.011, y0 + 0.05, y1 - 0.05, z0 + 0.008, z1 - 0.008, 0.003)} m={M.trim} />); }
        { const y = (y0 + y1) / 2; bars.push(<Mx key="h" g={bx(x0 + 0.05, x1 - 0.05, y - 0.011, y + 0.011, z0 + 0.009, z1 - 0.009, 0.003)} m={M.trim} />); }
        return (
          <group key={sI}>
            <Mx g={bx(x0, x0 + 0.05, y0, y1, z0, z1, 0.004)} m={M.trim} /><Mx g={bx(x1 - 0.05, x1, y0, y1, z0, z1, 0.004)} m={M.trim} />
            <Mx g={bx(x0 + 0.05, x1 - 0.05, y0, y0 + (sI ? 0.045 : 0.075), z0, z1, 0.004)} m={M.trim} />
            <Mx g={bx(x0 + 0.05, x1 - 0.05, y1 - (sI ? 0.075 : 0.045), y1, z0, z1, 0.004)} m={M.trim} />
            {bars}
            <mesh position={[0, (y0 + y1) / 2, (z0 + z1) / 2]} material={M.glass} renderOrder={2} userData={{ noShadow: true }}><planeGeometry args={[x1 - x0 - 0.1, y1 - y0 - 0.1]} /></mesh>
          </group>
        );
      })}
      <Mx g={bx(-0.04, 0.04, (WY0 + WY1) / 2 + 0.02, (WY0 + WY1) / 2 + 0.034, WZ - 0.085, WZ - 0.048, 0.003)} m={M.brass} />
      {/* curtains on a brass rod */}
      <mesh geometry={ROD} material={M.brass} position={[0, 2.46, WZ + 0.1]} />
      {[-1.06, 1.06].map((x, i) => <mesh key={i} geometry={FIN} material={M.brass} position={[x, 2.46, WZ + 0.1]} />)}
      {[-1.0, 0.79].map((x, i) => <mesh key={i} geometry={curtainGeo} material={M.curtain} position={[x + 0.21, 1.38, WZ + 0.11]} />)}
      {/* the framed oil landscape left of the window: walnut moulding, gilt slip, the painted canvas */}
      <group position={[-1.4, 1.62, WZ]}>
        <Mx g={bx(-0.34, 0.34, -0.27, 0.27, 0.0, 0.035, 0.012)} m={M.frameWood} />
        <Mx g={bx(-0.3, 0.3, -0.23, 0.23, 0.035, 0.041, 0.004)} m={M.gilt} />
        <mesh position={[0, 0, 0.0425]} material={M.painting}><planeGeometry args={[0.56, 0.42]} /></mesh>
      </group>
      {/* a socket under the desk */}
      <Mx g={bx(0.40, 0.52, 0.26, 0.36, WZ - 0.03, WZ - 0.018, 0.004)} m={M.plug} />
      {[0.435, 0.485].map((x, i) => <Mx key={i} g={bx(x - 0.004, x + 0.004, 0.3, 0.318, WZ - 0.018, WZ - 0.016, 0.001)} m={M.slot} />)}
      <ShadeLayer build={(s) => { s.edge([0.1, 0.002, WZ + 0.01], [1, 0, 0], [0, 0, 1], 4, 0.25, 0.4); s.edge([0, CEIL - 0.1, WZ + 0.07], [1, 0, 0], [0, -1, 0], 4, 0.3, 0.2); }} />
    </group>
  );
};

const Desk = () => {
  const M = useMemo(() => ({
    wood: pbr("walnut_veneer", [1.4, 0.7], { color: "#B08766", rough: 0.7, ns: 0.8, env: 0.5, phys: { clearcoat: 0.4, clearcoatRoughness: 0.3 } }),
    woodV: pbr("walnut_veneer", [0.7, 0.7], { color: "#A57E5E", rough: 0.75, ns: 0.8, env: 0.4, rot: Math.PI / 2 }),
    brass: new THREE.MeshStandardMaterial({ color: "#B99556", roughness: 0.3, metalness: 1 }),
    pad: pbr("brown_leather", [0.6, 0.4], { color: "#2C3E5E", ns: 1.0, rough: 0.75 }),
    stitch: new THREE.MeshStandardMaterial({ color: "#C9B48A", roughness: 0.8 }),
  }), []);
  const z0 = -1.45, z1 = -0.75, top0 = DESK_Y - 0.032;
  const LEG = useMemo(() => new THREE.CylinderGeometry(0.02, 0.014, top0 - 0.004, 4, 1).rotateY(Math.PI / 4), []);
  return (
    <group>
      <Mx g={bx(-0.72, 0.72, top0, DESK_Y, z0, z1, 0.008, 3)} m={M.wood} />
      <Mx g={bx(-0.7, 0.26, top0 - 0.05, top0 - 0.002, z1 - 0.03, z1 - 0.012, 0.004)} m={M.woodV} />
      {/* the drawer pedestal (right): carcass, three drawer fronts with a raised panel, brass pulls */}
      <Mx g={bx(0.26, 0.7, 0.04, top0 - 0.004, z0 + 0.02, z1 - 0.03, 0.004)} m={M.woodV} />
      {[[0.07, 0.25], [0.27, 0.47], [0.49, top0 - 0.012]].map(([a, b], i) => (
        <group key={i}>
          <Mx g={bx(0.275, 0.685, a, b, z1 - 0.03, z1 - 0.012, 0.004)} m={M.woodV} />
          <Mx g={bx(0.3, 0.66, a + 0.02, b - 0.02, z1 - 0.012, z1 - 0.006, 0.004)} m={M.woodV} />
          <Mx g={bx(0.44, 0.52, (a + b) / 2 - 0.008, (a + b) / 2 + 0.008, z1 - 0.006, z1 + 0.01, 0.006)} m={M.brass} />
        </group>
      ))}
      {[[-0.67, z1 - 0.06], [-0.67, z0 + 0.05]].map(([x, z], i) => <mesh key={i} position={[x, (top0 - 0.004) / 2, z]} material={M.woodV} geometry={LEG} />)}
      <Mx g={bx(-0.7, 0.26, 0.34, top0 - 0.004, z0 + 0.02, z0 + 0.04, 0.003)} m={M.woodV} />
      {/* the leather desk pad with a stitched border */}
      <Mx g={bx(-0.25, 0.25, DESK_Y, DESK_Y + 0.003, -1.17, -0.79, 0.002)} m={M.pad} />
      {[[-0.243, 0.243, -1.165, -1.162], [-0.243, 0.243, -0.798, -0.795], [-0.245, -0.242, -1.162, -0.798], [0.242, 0.245, -1.162, -0.798]].map(([a, b, c, d], i) => <Mx key={i} g={bx(a, b, DESK_Y + 0.003, DESK_Y + 0.0035, c, d, 0.0004)} m={M.stitch} />)}
      <ShadeLayer build={(s) => { s.floor("rect", [0.48, 0.014, (z0 + z1) / 2], 0.6, 0.85, 0, 0.6); s.floor("blob", [-0.67, 0.014, z1 - 0.06], 0.12, 0.12, 0, 0.5); s.floor("blob", [-0.67, 0.014, z0 + 0.05], 0.12, 0.12, 0, 0.5); }} />
    </group>
  );
};

const Lamp = () => {
  const G = useMemo(() => {
    const harpPts = []; for (let i = 0; i <= 24; i++) { const a = Math.PI * i / 24; harpPts.push(new THREE.Vector3(Math.cos(a) * 0.075, 0.42 + Math.sin(a) * 0.13, 0)); }
    const cordPts = [[0.02, 0.012, 0.0], [0.1, 0.004, 0.05], [0.2, 0.003, 0.08], [0.32, 0.003, 0.02], [0.4, 0.002, -0.1], [0.43, 0.0, -0.16], [0.44, -0.2, -0.17], [0.5, -0.45, -0.25]].map((p) => new THREE.Vector3(...p));
    return {
      base: lathe([[0, 0], [0.075, 0], [0.078, 0.01], [0.066, 0.03], [0.09, 0.1], [0.095, 0.17], [0.08, 0.23], [0.045, 0.27], [0.024, 0.285], [0.026, 0.3], [0.012, 0.31], [0, 0.31]], 96),
      neck: new THREE.CylinderGeometry(0.008, 0.008, 0.08, 32), socket: new THREE.CylinderGeometry(0.018, 0.016, 0.05, 32),
      bulb: lathe([[0, 0], [0.012, 0], [0.012, 0.02], [0.03, 0.05], [0.032, 0.07], [0.022, 0.095], [0, 0.1]], 48),
      shade: new THREE.CylinderGeometry(0.13, 0.16, 0.21, 96, 1, true),
      rimT: new THREE.TorusGeometry(0.13, 0.003, 8, 96).rotateX(Math.PI / 2), rimB: new THREE.TorusGeometry(0.16, 0.003, 8, 96).rotateX(Math.PI / 2),
      harp: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(harpPts), 48, 0.0025, 8, false), finial: new THREE.SphereGeometry(0.012, 24, 16),
      cord: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cordPts), 80, 0.0028, 8, false), sw: bx(0.195, 0.235, 0.0, 0.014, 0.065, 0.088, 0.004),
    };
  }, []);
  const M = useMemo(() => ({
    cer: new THREE.MeshPhysicalMaterial({ color: "#2D4A72", roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08 }),
    shadeO: pbr("rough_linen", [1.6, 0.6], { color: "#F3E6CF", ns: 1.0, extra: { side: THREE.FrontSide, emissive: new THREE.Color("#FFB866"), emissiveIntensity: 0.5 } }),
    shadeI: new THREE.MeshBasicMaterial({ color: "#FFD9A0", side: THREE.BackSide }),
    brass: new THREE.MeshStandardMaterial({ color: "#B99556", roughness: 0.3, metalness: 1 }),
    bulb: new THREE.MeshBasicMaterial({ color: "#FFF1D2" }),
    cord: pbr("rough_linen", [0.2, 8], { color: "#3A3530", ns: 0.8 }),
    sw: new THREE.MeshStandardMaterial({ color: "#2A2622", roughness: 0.5 }),
  }), []);
  return (
    <group position={[-0.5, DESK_Y, -1.27]}>
      <mesh geometry={G.base} material={M.cer} />
      <mesh geometry={G.neck} material={M.brass} position={[0, 0.345, 0]} />
      <mesh geometry={G.socket} material={M.brass} position={[0, 0.41, 0]} />
      <mesh geometry={G.bulb} material={M.bulb} position={[0, 0.43, 0]} userData={{ noShadow: true }} />
      <mesh geometry={G.harp} material={M.brass} />
      <mesh geometry={G.finial} material={M.brass} position={[0, 0.562, 0]} />
      <mesh geometry={G.shade} material={M.shadeO} position={[0, 0.47, 0]} />
      <mesh geometry={G.shade} material={M.shadeI} position={[0, 0.47, 0]} />
      <mesh geometry={G.rimT} material={M.brass} position={[0, 0.575, 0]} /><mesh geometry={G.rimB} material={M.brass} position={[0, 0.365, 0]} />
      <mesh geometry={G.cord} material={M.cord} /><Mx g={G.sw} m={M.sw} />
      <pointLight position={[0, 0.45, 0]} color="#FFC27A" intensity={2.4} distance={6} decay={2} castShadow={false} />
      <ShadeLayer build={(s) => s.floor("blob", [0, 0.0008, 0], 0.22, 0.22, 0, 0.55)} />
    </group>
  );
};

// ── the laptop ───────────────────────────────────────────────────────────────────────────────────────────────────────────
const Laptop = ({ f }) => {
  const G = useMemo(() => {
    const H = LT.th, D = LT.d / 2;
    return {
      base: bx(-LT.w / 2, LT.w / 2, 0.0008, H, -D, D, 0.006, 4),
      keys: mergeGeometries(KEYS.map((k) => keyBox(k.x0, k.x1, H + 0.0004, H + 0.0013, k.z0, k.z1))),
      well: keyBox(KB.x0 - 0.0015, KB.x1 + 0.0015, H - 0.0001, H + 0.0004, KB.z0 - 0.0015, KB.z1 + 0.0015),
      pad: bx(-0.081, 0.081, H - 0.0001, H + 0.0003, 0.008, 0.112, 0.004, 3),
      grille: new THREE.PlaneGeometry(0.026, KB.z1 - KB.z0).rotateX(-Math.PI / 2),
      hinge: new THREE.CylinderGeometry(0.0052, 0.0052, 0.29, 32).rotateZ(Math.PI / 2),
      feet: mergeGeometries([[-0.15, -0.1], [0.15, -0.1], [-0.15, 0.1], [0.15, 0.1]].map(([x, z]) => new THREE.CylinderGeometry(0.006, 0.006, 0.0012, 24).translate(x, 0.0006, z))),
      lid: bx(-LT.w / 2, LT.w / 2, 0, LT.d, -LT.lid, 0, 0.006, 4),
      bezel: (() => { const s = new THREE.Shape(); const w = LT.w / 2 - 0.0016, h0 = 0.0016, h1 = LT.d - 0.0016, r = 0.0052; s.moveTo(-w + r, h0); s.lineTo(w - r, h0); s.quadraticCurveTo(w, h0, w, h0 + r); s.lineTo(w, h1 - r); s.quadraticCurveTo(w, h1, w - r, h1); s.lineTo(-w + r, h1); s.quadraticCurveTo(-w, h1, -w, h1 - r); s.lineTo(-w, h0 + r); s.quadraticCurveTo(-w, h0, -w + r, h0); return new THREE.ShapeGeometry(s, 12); })(),
      port: bx(-0.0012, 0.0006, 0.005, 0.0085, -0.0045, 0.0045, 0.0012),
      plug: bx(-0.014, 0, 0.0045, 0.009, -0.0055, 0.0055, 0.002),
      cable: new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.192, 0.0068, -0.02], [-0.215, 0.005, -0.03], [-0.24, 0.004, -0.09], [-0.25, 0.0036, -0.2], [-0.23, 0.0034, -0.3], [-0.2, 0.003, -0.4], [-0.19, -0.03, -0.42], [-0.18, -0.25, -0.44], [0.1, -0.55, -0.5]].map((p) => new THREE.Vector3(...p))), 120, 0.0021, 10, false),
    };
  }, []);
  const M = useMemo(() => ({
    alu: grain("Metal009", [0.8, 0.6], { color: "#B9BEC6", rough: 0.42, metal: 1, ns: 0.25, env: 0.9 }),
    aluD: grain("Metal009", [0.8, 0.6], { color: "#8E949D", rough: 0.4, metal: 1, ns: 0.2, env: 0.8 }),
    keys: new THREE.MeshStandardMaterial({ map: kbAtlas(), roughness: 0.62, metalness: 0 }),
    pad: new THREE.MeshPhysicalMaterial({ color: "#A9AFB8", roughness: 0.22, metalness: 0.55, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
    grille: new THREE.MeshStandardMaterial({ map: grilleTex(), roughness: 0.5, metalness: 0.6 }),
    rubber: new THREE.MeshStandardMaterial({ color: "#151619", roughness: 0.9 }),
    bezel: new THREE.MeshPhysicalMaterial({ color: "#07080A", roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.05 }),
    lens: new THREE.MeshStandardMaterial({ color: "#1B2230", roughness: 0.1, metalness: 0.5 }),
    port: new THREE.MeshStandardMaterial({ color: "#0B0C0E", roughness: 0.7 }),
    cable: new THREE.MeshStandardMaterial({ color: "#E9EBEE", roughness: 0.45 }),
    site: new THREE.MeshBasicMaterial({ map: siteTex(), color: "#E9EDF3" }),
    marker: new THREE.MeshBasicMaterial({ map: markerTex(), transparent: true, depthWrite: false, color: "#E9EDF3" }),
    line: new THREE.MeshBasicMaterial({ map: (() => { const t = lineTex().clone(); t.source = lineTex().source; t.needsUpdate = true; return t; })(), transparent: true, depthWrite: false, color: "#E9EDF3" }),
    tip: new THREE.MeshBasicMaterial({ map: tipTex(), transparent: true, depthWrite: false, color: "#E9EDF3" }),
    bars: BAR_COLS.map((c) => new THREE.MeshBasicMaterial({ map: barTex(c), transparent: true, depthWrite: false, color: "#E9EDF3" })),
    cursor: new THREE.MeshBasicMaterial({ map: cursorTex(), transparent: true, depthWrite: false }),
    press: new THREE.MeshBasicMaterial({ color: "#1F5FB8", transparent: true, depthWrite: false, opacity: 0 }),
    editor: new THREE.MeshBasicMaterial({ map: editorTex(), color: "#E9EDF3", transparent: true, depthWrite: false }),
    code: new THREE.MeshBasicMaterial({ map: codeTex(0), color: "#E9EDF3", transparent: true, depthWrite: false }),
    shadow: new THREE.MeshBasicMaterial({ color: "#000000", transparent: true, depthWrite: false, opacity: 0 }),
  }), []);
  const numMats = useMemo(() => new Map(), []);
  const numMat = (s) => { if (!numMats.has(s)) numMats.set(s, new THREE.MeshBasicMaterial({ map: numTex(s), color: "#E9EDF3", transparent: true, depthWrite: false })); return numMats.get(s); };
  // ── the screen's motion (all pure functions of f) ──
  const fYour = wAt("your", 860), fScore = wAt("score", fYour), fIsnt = wAt("isn't", fYour);
  const pScore = ease(f, fYour - 4, fScore + 3);                         // the count + the marker sweep (300 → 742), smooth, lands on "score"
  const sNow = Math.round(300 + (SCORE - 300) * pScore);
  const pLine = ease(f, fYour - 8, fScore + 6), pBars = (i) => ease(f, fYour - 2 + i * 3, fYour + 16 + i * 3), pTip = ease(f, fScore + 4, fScore + 9);
  const cur0 = [2350, 1420], cur1 = [L.link.x + 520, L.link.y + 46];
  const pCur = ease(f, fScore - 2, fIsnt - 4), click = clamp01(1 - Math.abs(f - (fIsnt - 2)) / 3);
  const pOpen = ease(f, fIsnt - 1, fIsnt + 11);                          // the editor opens out of the link
  const cur = [cur0[0] + (cur1[0] - cur0[0]) * pCur, cur0[1] + (cur1[1] - cur0[1]) * pCur - 60 * Math.sin(pCur * Math.PI)];
  M.press.opacity = 0.14 * click;
  M.tip.opacity = pTip;
  M.editor.opacity = M.code.opacity = clamp01(pOpen * 12);   // opaque from its second frame (no see-through window)
  M.shadow.opacity = 0.18 * pOpen;
  M.cursor.opacity = 1 - ease(f, fIsnt + 2, fIsnt + 6);
  const Z0 = 0.0007;
  const P = ({ px, py, pw, ph, m, z = 1, ro = 3 }) => { const [x, y] = dxy(px + pw / 2, py + ph / 2); return <mesh position={[x, y, Z0 + 0.00025 * z]} material={m} renderOrder={ro} userData={{ noShadow: true }}><planeGeometry args={[(pw / DW) * DISP.w, (ph / DH) * DISP.h]} /></mesh>; };
  const ga = gaugeAng(300 + (SCORE - 300) * pScore), mk = [L.gauge.cx + L.gauge.r * Math.cos(ga), L.gauge.cy + L.gauge.r * Math.sin(ga)];
  const LP = { x0: L.plot.x0 - 20, x1: L.plot.x1 + 20, y0: L.plot.y0 - 20, y1: L.plot.y1 + 20 };
  const lw = Math.max(0.001, pLine); M.line.map.repeat.set(lw, 1); M.line.map.offset.set(0, 0);
  const K = L.link, eX = (K.x + K.w / 2) + (DW / 2 - (K.x + K.w / 2)) * pOpen, eY = (K.y + K.h / 2) + (DH / 2 - (K.y + K.h / 2)) * pOpen;
  const eSX = (K.w / DW) * (1 - pOpen) + pOpen, eSY = (K.h / DH) * (1 - pOpen) + pOpen;
  const [ex, ey] = dxy(eX, eY);
  const colOff = dxy((COL.x0 + COL.x1) / 2, (COL.y0 + COL.y1) / 2), dispC = dxy(DW / 2, DH / 2);
  return (
    <group position={LT.base}>
      <mesh geometry={G.base} material={M.alu} />
      <mesh geometry={G.feet} material={M.rubber} />
      <mesh geometry={G.well} material={M.keys} /><mesh geometry={G.keys} material={M.keys} />
      <mesh geometry={G.pad} material={M.pad} />
      {[-1, 1].map((s) => <mesh key={s} geometry={G.grille} material={M.grille} position={[s * 0.1565, LT.th + 0.0003, (KB.z0 + KB.z1) / 2]} userData={{ noShadow: true }} />)}
      <mesh geometry={G.hinge} material={M.aluD} position={[0, 0.0105, -LT.d / 2 - 0.0005]} />
      {[-0.06, -0.035].map((z, i) => <Mx key={i} g={G.port} m={M.port} p={[-LT.w / 2, 0, z]} />)}
      <Mx g={G.plug} m={M.cable} p={[-LT.w / 2 - 0.0006, 0, -0.02]} />
      <mesh position={[LT.w / 2, 0.0068, -0.07]} rotation={[0, 0, Math.PI / 2]} material={M.port}><cylinderGeometry args={[0.0018, 0.0018, 0.0012, 20]} /></mesh>
      <mesh geometry={G.cable} material={M.cable} />
      <group position={[0, HINGE[1] - LT.base[1], HINGE[2] - LT.base[2]]} rotation={[-LT.tilt, 0, 0]}>
        <mesh geometry={G.lid} material={M.alu} />
        <mesh geometry={G.bezel} material={M.bezel} position={[0, 0, 0.0003]} userData={{ noShadow: true }} />
        <mesh position={[0, LT.d - 0.0058, 0.00045]} material={M.lens} userData={{ noShadow: true }}><circleGeometry args={[0.0012, 24]} /></mesh>
        <mesh position={[0, DISP.y0 + DISP.h / 2, Z0]} material={M.site} renderOrder={2} userData={{ noShadow: true }}><planeGeometry args={[DISP.w, DISP.h]} /></mesh>
        <P px={L.num.cx - NUM_W / 2} py={L.num.cy - 170} pw={NUM_W} ph={NUM_H} m={numMat(sNow)} />
        <P px={mk[0] - 34} py={mk[1] - 34} pw={68} ph={68} m={M.marker} z={2} />
        {pLine > 0.002 && <P px={LP.x0} py={LP.y0} pw={(LP.x1 - LP.x0) * lw} ph={LP.y1 - LP.y0} m={M.line} />}
        {pTip > 0.001 && (() => { const [px, py] = plotXY(11, 742); return <P px={px - 75} py={py - 78} pw={150} ph={60} m={M.tip} z={2} />; })()}
        {FACT.map((v, i) => { const p = pBars(i) * v; return p > 0.002 && <P key={i} px={L.bar.x0} py={L.rows[i] - 18} pw={(L.bar.x1 - L.bar.x0) * p} ph={L.bar.h} m={M.bars[i]} />; })}
        {click > 0.001 && <P px={K.x} py={K.y} pw={K.w} ph={K.h} m={M.press} />}
        {pOpen > 0.001 && (
          <group position={[ex, ey, Z0 + 0.0016]} scale={[eSX, eSY, 1]}>
            <mesh position={[0.003, -0.004, -0.0001]} material={M.shadow} renderOrder={5} userData={{ noShadow: true }}><planeGeometry args={[DISP.w * 1.02, DISP.h * 1.03]} /></mesh>
            <mesh material={M.editor} renderOrder={6} userData={{ noShadow: true }}><planeGeometry args={[DISP.w, DISP.h]} /></mesh>
            <mesh position={[colOff[0] - dispC[0], colOff[1] - dispC[1], 0.0003]} material={M.code} renderOrder={7} userData={{ noShadow: true }}><planeGeometry args={[((COL.x1 - COL.x0) / DW) * DISP.w, ((COL.y1 - COL.y0) / DH) * DISP.h]} /></mesh>
          </group>
        )}
        {M.cursor.opacity > 0.001 && f >= fScore - 4 && (() => { const [x, y] = dxy(cur[0], cur[1]); const h = 0.0075, w = h * 128 / 192; return <mesh position={[x + w / 2 - w * 0.08, y - h / 2 + h * 0.05, Z0 + 0.0026]} material={M.cursor} renderOrder={9} userData={{ noShadow: true }}><planeGeometry args={[w, h]} /></mesh>; })()}
        <pointLight position={[0, DISP.y0 + DISP.h / 2, 0.25]} color="#BFD6FF" intensity={0.22} distance={1.5} decay={2} />
      </group>
      <ShadeLayer build={(s) => s.floor("rect", [0, 0.0034, 0], 0.4, 0.29, 0, 0.55)} />
    </group>
  );
};

// ── the desk props ───────────────────────────────────────────────────────────────────────────────────────────────────────
const MugX = () => {
  const G = useMemo(() => ({
    body: lathe([[0, 0.002], [0.034, 0.002], [0.038, 0.005], [0.04, 0.02], [0.041, 0.092], [0.0418, 0.0955], [0.0405, 0.0975], [0.0385, 0.096], [0.0375, 0.09], [0.0365, 0.012], [0, 0.009]], 96),
    handle: (() => { const pts = []; for (let i = 0; i <= 20; i++) { const a = -Math.PI / 2 + Math.PI * i / 20; pts.push(new THREE.Vector3(0.039 + 0.027 * Math.cos(a), 0.052 + 0.03 * Math.sin(a), 0)); } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.0055, 16, false); })(),
    coffee: new THREE.CircleGeometry(0.0366, 64).rotateX(-Math.PI / 2).translate(0, 0.078, 0),
    crema: new THREE.RingGeometry(0.03, 0.0366, 64).rotateX(-Math.PI / 2).translate(0, 0.0786, 0),
    coaster: new THREE.CylinderGeometry(0.052, 0.052, 0.004, 64).translate(0, 0.002, 0),
  }), []);
  const M = useMemo(() => ({
    glaze: new THREE.MeshPhysicalMaterial({ color: "#E9E4DA", roughness: 0.25, clearcoat: 0.9, clearcoatRoughness: 0.1, side: THREE.DoubleSide }),
    band: new THREE.MeshPhysicalMaterial({ color: "#1F3A63", roughness: 0.3, clearcoat: 0.9 }),
    coffee: new THREE.MeshPhysicalMaterial({ color: "#24130A", roughness: 0.08, clearcoat: 1 }),
    crema: new THREE.MeshStandardMaterial({ color: "#7A4E2E", roughness: 0.5 }),
    cork: pbr("rough_wood", [0.15, 0.15], { color: "#B08A5E", ns: 1.4, rough: 1 }),
  }), []);
  return (
    <group position={[0.31, DESK_Y, -0.99]} rotation={[0, 2.3, 0]}>
      <mesh geometry={G.coaster} material={M.cork} />
      <group position={[0, 0.004, 0]}>
        <mesh geometry={G.body} material={M.glaze} /><mesh geometry={G.handle} material={M.glaze} />
        <mesh material={M.band} position={[0, 0.03, 0]}><cylinderGeometry args={[0.0408, 0.0404, 0.012, 96, 1, true]} /></mesh>
        <mesh geometry={G.coffee} material={M.coffee} /><mesh geometry={G.crema} material={M.crema} />
      </group>
      <ShadeLayer build={(s) => s.floor("blob", [0, 0.0006, 0], 0.13, 0.13, 0, 0.5)} />
    </group>
  );
};
/** a click ballpoint: tapered barrel, a rubber grip, a chrome tip cone and ring, the clip */
const PenX = ({ p, ry = 0 }) => {
  const G = useMemo(() => ({
    prof: lathe([[0, 0], [0.0012, 0.002], [0.0028, 0.012], [0.0042, 0.018], [0.0046, 0.03], [0.0047, 0.12], [0.0044, 0.128], [0.0018, 0.13], [0.0018, 0.138], [0, 0.139]], 48).rotateZ(-Math.PI / 2),
    grip: new THREE.CylinderGeometry(0.0049, 0.0047, 0.026, 48).rotateZ(Math.PI / 2).translate(0.03, 0, 0),
    ring: new THREE.TorusGeometry(0.0047, 0.0007, 8, 48).rotateY(Math.PI / 2).translate(0.044, 0, 0),
    clip: bx(0.088, 0.128, 0.0042, 0.0056, -0.0013, 0.0013, 0.0006),
  }), []);
  const M = useMemo(() => ({ b: new THREE.MeshPhysicalMaterial({ color: "#16223A", roughness: 0.25, clearcoat: 1 }), g: pbr("brown_leather", [0.05, 0.05], { color: "#1A1A1C", ns: 1.5, rough: 0.9 }), s: new THREE.MeshStandardMaterial({ color: "#D3D7DD", roughness: 0.2, metalness: 1 }) }), []);
  return (
    <group position={[p[0], p[1] + 0.0047, p[2]]} rotation={[0, ry, 0]}>
      <mesh geometry={G.prof} material={M.b} /><mesh geometry={G.grip} material={M.g} /><mesh geometry={G.ring} material={M.s} /><Mx g={G.clip} m={M.s} />
      <mesh position={[0.002, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={M.s}><coneGeometry args={[0.0012, 0.004, 24]} /></mesh>
    </group>
  );
};
/** a hardcover notebook: boards, the page block (page-edge texture), the spine, an elastic band, a ribbon; the pen on it */
const Notebook = () => {
  const M = useMemo(() => ({
    cover: pbr("brown_leather", [0.3, 0.3], { color: "#3B4E6E", ns: 1.0, rough: 0.85 }),
    pages: new THREE.MeshStandardMaterial({ map: pagesTex(), roughness: 0.95 }),
    band: new THREE.MeshStandardMaterial({ color: "#1A1A1A", roughness: 0.7 }),
    ribbon: new THREE.MeshStandardMaterial({ color: "#8A2B2B", roughness: 0.6 }),
  }), []);
  return (
    <group position={[-0.36, DESK_Y, -0.95]} rotation={[0, 0.14, 0]}>
      <Mx g={bx(-0.074, 0.074, 0, 0.0028, -0.105, 0.105, 0.002)} m={M.cover} />
      <Mx g={bx(-0.07, 0.071, 0.0028, 0.0142, -0.101, 0.101, 0.0008)} m={M.pages} />
      <Mx g={bx(-0.075, 0.074, 0.0142, 0.017, -0.105, 0.105, 0.002)} m={M.cover} />
      <Mx g={bx(-0.078, -0.071, 0.0, 0.017, -0.105, 0.105, 0.003)} m={M.cover} />
      <Mx g={bx(0.05, 0.057, -0.0006, 0.0177, -0.1062, 0.1062, 0.001)} m={M.band} />
      <Mx g={bx(-0.02, -0.012, 0.0005, 0.0025, 0.1, 0.135, 0.0005)} m={M.ribbon} r={[0, 0.2, 0]} />
      <PenX p={[-0.06, 0.0177, 0.02]} ry={-0.45} />
      <ShadeLayer build={(s) => s.floor("rect", [0, 0.0005, 0], 0.18, 0.24, 0, 0.5)} />
    </group>
  );
};
/** three hardcover books lying in a stack, spines to the camera with their titles */
const BOOKS = [["HOME FINANCE", "A GUIDE", "#2B3F63", "#E2C98F", 0.24, 0.165, 0.032], ["WORLD ATLAS", "MAPS", "#6B2D2D", "#E9D9B0", 0.22, 0.155, 0.026], ["WALDEN", "THOREAU", "#D8D0BC", "#2A2A2A", 0.2, 0.135, 0.022]];
const BookStack = () => {
  const M = useMemo(() => BOOKS.map(([t, s, col, ink], i) => ({
    spine: new THREE.MeshStandardMaterial({ map: coverTex("stk" + i, t, s, col, ink), roughness: 0.8 }),
    board: pbr("rough_linen", [0.2, 0.2], { color: col, ns: 0.8, rough: 0.85 }),
    pages: new THREE.MeshStandardMaterial({ map: pagesTex(), roughness: 0.95 }),
  })), []);
  let y = DESK_Y;
  return (
    <group position={[0.52, 0, -1.27]} rotation={[0, -0.12, 0]}>
      {BOOKS.map(([t, s, col, ink, w, d, h], i) => { const y0 = y; y += h; return (
        <group key={i} position={[0, y0, 0]} rotation={[0, (i - 1) * 0.06, 0]}>
          <Mx g={bx(-w / 2, w / 2, 0, 0.003, -d / 2, d / 2, 0.0015)} m={M[i].board} />
          <Mx g={bx(-w / 2 + 0.004, w / 2 - 0.006, 0.003, h - 0.003, -d / 2 + 0.003, d / 2 - 0.004, 0.0008)} m={M[i].pages} />
          <Mx g={bx(-w / 2, w / 2, h - 0.003, h, -d / 2, d / 2, 0.0015)} m={M[i].board} />
          <Mx g={bx(-w / 2, w / 2, 0, h, d / 2 - 0.003, d / 2, 0.0015)} m={M[i].board} />
          <mesh position={[0, h / 2, d / 2 + 0.0006]} material={M[i].spine}><planeGeometry args={[w - 0.004, h - 0.002]} /></mesh>
        </group>
      ); })}
      <ShadeLayer build={(s) => s.floor("rect", [0, DESK_Y + 0.0005, 0], 0.28, 0.2, 0, 0.5)} />
    </group>
  );
};

const Bookcase = () => {
  const M = useMemo(() => ({
    oak: pbr("white_oak_veneer", [0.5, 2], { color: "#C8B08E", rough: 0.8, ns: 0.8, env: 0.4 }),
    oakH: pbr("white_oak_veneer", [1, 0.3], { color: "#C8B08E", rough: 0.8, ns: 0.8, env: 0.4, rot: Math.PI / 2 }),
    back: pbr("painted_plaster_wall", [0.8, 2], { color: "#7F93B0", ns: 0.8 }),
    vase: new THREE.MeshPhysicalMaterial({ color: "#E8E2D6", roughness: 0.3, clearcoat: 0.6 }),
  }), []);
  const X0 = 1.15, X1 = 2.0, Z0 = WZ + 0.005, Z1 = WZ + 0.33, H = 2.1, sh = [0.08, 0.46, 0.84, 1.22, 1.6, 1.98];
  const tex = spineTex("i1eq_spines", 11);
  const VASE = useMemo(() => lathe([[0, 0], [0.04, 0], [0.055, 0.06], [0.04, 0.13], [0.025, 0.16], [0.028, 0.17], [0, 0.17]], 64), []);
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
      <mesh position={[X1 - 0.15, 0.862, Z1 - 0.13]} geometry={VASE} material={M.vase} />
      <ShadeLayer build={(s) => { s.floor("rect", [(X0 + X1) / 2, 0.003, (Z0 + Z1) / 2], X1 - X0 + 0.08, Z1 - Z0 + 0.1, 0, 0.55); sh.slice(1).forEach((y) => s.edge([(X0 + X1) / 2, y - 0.001, Z0 + 0.15], [1, 0, 0], [0, -1, 0], X1 - X0 - 0.05, 0.06, 0.35)); }} />
    </group>
  );
};

const Chair = () => {
  const G = useMemo(() => {
    const arms = [];
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const g = new THREE.BoxGeometry(0.3, 0.03, 0.045); g.translate(0.15, 0, 0); g.rotateY(a); arms.push(g); }
    const star = mergeGeometries(arms); star.translate(0, 0.08, 0);
    const casters = mergeGeometries([0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * Math.PI * 2; const g = new THREE.CylinderGeometry(0.025, 0.025, 0.022, 24).rotateX(Math.PI / 2); g.rotateY(a); g.translate(Math.cos(a) * 0.29, 0.025, -Math.sin(a) * 0.29); return g; }));
    return { star, casters, col: new THREE.CylinderGeometry(0.022, 0.026, 0.36, 32), seat: bx(-0.25, 0.25, 0, 0.08, -0.24, 0.24, 0.035, 5), back: bx(-0.23, 0.23, 0, 0.55, -0.035, 0.035, 0.03, 5),
      spine: bx(-0.03, 0.03, -0.12, 0.25, -0.02, 0.012, 0.008), arm: bx(-0.02, 0.02, 0, 0.22, -0.02, 0.02, 0.006), armpad: bx(-0.03, 0.03, 0.22, 0.245, -0.12, 0.12, 0.01) };
  }, []);
  const M = useMemo(() => ({
    fab: pbr("Fabric030", [1.2, 1.2], { color: "#4A5568", ns: 1.3, rough: 1 }),
    plast: new THREE.MeshStandardMaterial({ color: "#1C1F24", roughness: 0.45 }),
    chrome: new THREE.MeshStandardMaterial({ color: "#C6CBD2", roughness: 0.2, metalness: 1 }),
  }), []);
  return (
    <group position={[-0.82, 0, -0.32]} rotation={[0, 0.75, 0]}>
      <mesh geometry={G.star} material={M.plast} /><mesh geometry={G.casters} material={M.plast} />
      <mesh geometry={G.col} material={M.chrome} position={[0, 0.27, 0]} />
      <mesh geometry={G.seat} material={M.fab} position={[0, 0.45, 0]} />
      <mesh geometry={G.spine} material={M.plast} position={[0, 0.53, 0.26]} />
      <mesh geometry={G.back} material={M.fab} position={[0, 0.62, 0.28]} rotation={[-0.1, 0, 0]} />
      {[-1, 1].map((s) => <group key={s} position={[s * 0.27, 0.48, 0.02]}><Mx g={G.arm} m={M.plast} /><Mx g={G.armpad} m={M.plast} /></group>)}
      <ShadeLayer build={(s) => s.floor("blob", [0, 0.014, 0], 0.7, 0.7, 0, 0.45)} />
    </group>
  );
};

export const OfficeSet = ({ f }) => (
  <group>
    <WindowView />
    <Room />
    <Desk />
    <Lamp />
    <Laptop f={f} />
    <Notebook />
    <MugX />
    <BookStack />
    <Bookcase />
    <Plant p={[0.9, 0.012, -1.3]} s={1.55} seed={5} />
    <Chair />
  </group>
);
