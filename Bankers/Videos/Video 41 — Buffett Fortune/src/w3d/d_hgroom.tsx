// @ts-nocheck
// ★ V41 builder D — THE HOURGLASS HALL (station math): a quiet foundation hall at night round the hourglass's plinth (local origin).
//   · a polished dark-stone floor (0.9 m slabs, veining, fine joints) with a soft mirror pass (the plinth and the brass reflect);
//   · the back wall 3 m behind: steel-blue raised panelling (skirting, a dado with raised panels, tall upper panels, pilasters, a stepped
//     cornice), and behind the hourglass a recessed niche lit from above by a cool wash (the glass reads against it: refraction + rim);
//   · two warm brass wall sconces (rev 1: swan-neck arms, empire linen shades the right way up) — the small practical lights in the blue world;
//   · fake contact shadows: the plinth's foot on the floor, the wall's foot, the hourglass's feet on the plinth, the glass's faint shadow.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd } from "./kit";
import { Shade } from "./d_fakeshade";
import { PL, HG, rOut } from "./d_hourglass";
import { useEnvFix } from "./d_envfix";
import { rframe, runX } from "./d_mould";

export const ROOM = { wallZ: -3.0, halfW: 5, h: 4.4 };
export const D41_KEY = [-3.0, 5.0, 1.2];   // the station's key offset (shadows fall back-right)

const floorTex = () => canvasTex("d41_floor", 2048, 2048, (c, w, h) => {
  const n = 4, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const k = rnd(i * 7 + j * 13 + 5);
    const g = c.createLinearGradient(i * s, j * s, (i + 1) * s, (j + 1) * s);
    g.addColorStop(0, `hsl(216, 16%, ${27 + k * 4}%)`); g.addColorStop(1, `hsl(216, 14%, ${23 + k * 4}%)`);
    c.fillStyle = g; c.fillRect(i * s, j * s, s, s);
    for (let v = 0; v < 6; v++) {
      const r0 = i * 100 + j * 31 + v * 7;
      c.strokeStyle = `rgba(170,185,210,${0.05 + rnd(r0) * 0.1})`; c.lineWidth = 0.8 + rnd(r0 + 1) * 1.8;
      c.beginPath(); let x = i * s + rnd(r0 + 2) * s, y = j * s + rnd(r0 + 3) * s; c.moveTo(x, y); const a = rnd(r0 + 4) * Math.PI * 2;
      for (let q = 0; q < 24; q++) { x += Math.cos(a + (rnd(r0 + q * 3) - 0.5) * 1.5) * 15; y += Math.sin(a + (rnd(r0 + q * 5) - 0.5) * 1.5) * 15; c.lineTo(x, y); }
      c.stroke();
    }
  }
  for (let i = 0; i < 50000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "200,215,235"},${rnd(i + 1) * 0.06})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  c.fillStyle = "rgba(4,8,16,0.75)"; for (let i = 0; i <= n; i++) { c.fillRect(i * s - 2, 0, 4, h); c.fillRect(0, i * s - 2, w, 4); }
});
// the niche's wash: bright at the top (a concealed light), falling off down the back
const washTex = () => canvasTex("d41_wash", 256, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#9DBCE6"); g.addColorStop(0.12, "#5E86BE"); g.addColorStop(0.5, "#2B4C80"); g.addColorStop(1, "#172D52");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  const r = c.createRadialGradient(w / 2, 0, 0, w / 2, 0, w * 1.2); r.addColorStop(0, "rgba(255,255,255,0.18)"); r.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = r; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(0,0,0,${rnd(i) * 0.05})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); }
  // rev 1: a woven silk damask on the niche's back (a tone-on-tone ogee lattice with a flower in each cell)
  c.strokeStyle = "rgba(10,25,55,0.13)"; c.fillStyle = "rgba(10,25,55,0.1)"; c.lineWidth = 1.6;
  const cw = w / 5, ch = cw * 1.5 * (1024 / 256) * (1.46 / 2.71);       // square-ish cells on the 1.46 × 2.71 m back
  for (let y = -ch; y < h + ch; y += ch) for (let k = 0; k < 6; k++) {
    const x = k * cw;
    c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + cw * 0.5, y + ch * 0.2, x + cw * 0.5, y + ch * 0.8, x, y + ch); c.stroke();
    c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x - cw * 0.5, y + ch * 0.2, x - cw * 0.5, y + ch * 0.8, x, y + ch); c.stroke();
    const fx = x + cw / 2, fy = y + ch / 2;
    for (let p = 0; p < 6; p++) { c.save(); c.translate(fx, fy); c.rotate((p * Math.PI) / 3); c.beginPath(); c.ellipse(0, -ch * 0.07, cw * 0.05, ch * 0.07, 0, 0, Math.PI * 2); c.fill(); c.restore(); }
    c.beginPath(); c.arc(fx, fy, cw * 0.035, 0, Math.PI * 2); c.fill();
  }
});
// ★ rev 1 (Timur: "add a bit more detail to the background wall. Right now it's just some kind of blue boxes"): a real panelled wall —
//   a moulded skirting, a dado of fielded panels under a dado rail, tall fielded panels in bolection mouldings, a frieze of small panels under a
//   picture rail, a deep cornice with dentils; reeded pilasters on moulded bases with stepped capitals between the bays; the niche framed by a
//   moulded architrave with a keystone and a projecting stone sill. Painted wood (a fine grain under the paint), all blue. Real shadows: two
//   cool wall-washers from the upper left cast the mouldings' shadows down-right (consistent with the key from the upper left).
const paintTex = () => canvasTex("d41_paint", 512, 512, (c, w, h) => {
  c.fillStyle = "#808080"; c.fillRect(0, 0, w, h);
  // a fine vertical grain under the paint, and brush drags
  for (let i = 0; i < 260; i++) { const x = rnd(i) * w; c.strokeStyle = `rgba(${rnd(i + 1) < 0.5 ? "0,0,0" : "255,255,255"},${0.03 + rnd(i + 2) * 0.06})`; c.lineWidth = 0.6 + rnd(i + 3) * 1.8;
    c.beginPath(); c.moveTo(x, 0); for (let y = 0; y <= h; y += 32) c.lineTo(x + Math.sin(y * 0.02 + i) * 2.5, y); c.stroke(); }
  for (let i = 0; i < 24000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "255,255,255"},${rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
});
const plasterTex = paintTex;
const box = (w, h, d, x, y, z) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); return g; };
let MT = null;
const mats = () => {
  if (MT) return MT;
  const fl = floorTex(); fl.wrapS = fl.wrapT = THREE.RepeatWrapping;
  const pt = paintTex(); pt.wrapS = pt.wrapT = THREE.RepeatWrapping; pt.repeat.set(1.6, 1.6);
  const linen = canvasTex("d41_linen", 256, 256, (c, w, h) => {
    c.fillStyle = "#E8CFA6"; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 2) { c.fillStyle = `rgba(120,80,30,${0.06 + rnd(y) * 0.1})`; c.fillRect(0, y, w, 1); }
    for (let x = 0; x < w; x += 2) { c.fillStyle = `rgba(255,240,210,${0.05 + rnd(x + 99) * 0.1})`; c.fillRect(x, 0, 1, h); }
    for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(110,70,25,${rnd(i) * 0.12})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 1 + rnd(i + 3) * 6, 1); }
  });
  linen.wrapS = linen.wrapT = THREE.RepeatWrapping; linen.repeat.set(6, 2);
  const paint = (color, rough = 0.62) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.03, envMapIntensity: 0.45, map: pt, bumpMap: pt, bumpScale: 0.35 });
  MT = {
    floor: new THREE.MeshPhysicalMaterial({ map: fl, roughness: 0.3, metalness: 0.0, clearcoat: 0.4, clearcoatRoughness: 0.18, envMapIntensity: 0.25 }),
    wall: paint("#1B2B48", 0.7),          // the stiles and rails (the wall plane)
    panel: paint("#26395F", 0.56),        // the raised fields
    trim: paint("#30466E", 0.5),          // mouldings, rails, pilasters, cornice
    trimD: paint("#182640", 0.6),         // the pilasters' reeds and the dentils' shadowed ground
    stone: new THREE.MeshStandardMaterial({ color: "#3A4C68", roughness: 0.55, envMapIntensity: 0.5, bumpMap: pt, bumpScale: 0.2 }),
    wash: new THREE.MeshStandardMaterial({ map: washTex(), emissiveMap: washTex(), emissive: new THREE.Color("#FFFFFF"), emissiveIntensity: 0.32, roughness: 0.9 }),
    brass: new THREE.MeshStandardMaterial({ color: "#C49A4C", roughness: 0.3, metalness: 0.92, envMapIntensity: 1.2 }),
    brassD: new THREE.MeshStandardMaterial({ color: "#9C7636", roughness: 0.38, metalness: 0.9, envMapIntensity: 1.0 }),
    // the sconce's shade: back-lit linen (its weave shows in the glow), its inside brighter; a frosted diffuser hides the bulb
    shade: new THREE.MeshStandardMaterial({ map: linen, color: "#F3D9B0", emissiveMap: linen, emissive: new THREE.Color("#FFA654"), emissiveIntensity: 0.95, roughness: 0.85, side: THREE.FrontSide }),
    shadeIn: new THREE.MeshBasicMaterial({ map: linen, color: "#FFD9A0", side: THREE.BackSide }),
    diffuser: new THREE.MeshBasicMaterial({ color: "#FFE2B4" }),
  };
  return MT;
};
const NICHE = { w: 1.5, h: 2.75, y0: 0.95, depth: 0.22 };
const BAYS = [-4.41, -3.03, -1.69, 1.69, 3.03, 4.41], PIL = [-3.72, -2.36, -1.02, 1.02, 2.36, 3.72];
const SCONCE_X = 1.69, SCONCE_Y = 2.2;
const Y = { skirt: 0.22, dado: 0.9, rail: 0.97, panel0: 1.12, panel1: 3.12, frieze0: 3.3, frieze1: 3.62, pict: 3.72, corn: 3.92 };
// a raised fielded panel (its base sunk 4 mm into the wall) and its bolection frame (w × h is the frame's outside)
const FIELD = (w, h) => rframe(w, h, [[0, -0.004], [0, 0.004], [0.045, 0.013], [0.05, 0.0145], [0.052, 0.017]], { cap: true });
const BOLECTION = (w, h) => rframe(w, h, [[0, -0.003], [0, 0.006], [0.005, 0.012], [0.011, 0.025], [0.019, 0.033], [0.028, 0.036], [0.037, 0.033], [0.044, 0.024], [0.049, 0.014], [0.054, 0.006], [0.058, 0.0]]);
const CHAMF = (w, h, t, c = 0.012) => rframe(w, h, [[0, -0.004], [0, t - c], [c * 0.4, t - c * 0.25], [c, t]], { cap: true });
const at = (g, x, y, z) => { g.translate(x, y, z); return g; };
const wallGeo = () => {
  const Z = ROOM.wallZ, W = ROOM.halfW, P = [], T = [], S = [], D = [], ST = [];
  // the wall plane, as boxes round the niche opening (its reveal is a recess, not a decal)
  const nx = NICHE.w / 2, top = NICHE.y0 + NICHE.h;
  P.push(box(W - nx, ROOM.h, 0.1, -(nx + (W - nx) / 2), ROOM.h / 2, Z - 0.05), box(W - nx, ROOM.h, 0.1, nx + (W - nx) / 2, ROOM.h / 2, Z - 0.05));
  P.push(box(2 * nx, NICHE.y0, 0.1, 0, NICHE.y0 / 2, Z - 0.05), box(2 * nx, ROOM.h - top, 0.1, 0, top + (ROOM.h - top) / 2, Z - 0.05));
  // the run mouldings: a moulded skirting, the dado rail, the picture rail, the cornice (an ogee bed, a corona, a cyma on top) — ends hidden
  const L = 2 * W;
  T.push(at(runX([[-0.004, 0], [0.026, 0], [0.026, 0.17], [0.02, 0.18], [0.024, 0.19], [0.016, 0.205], [0.008, 0.215], [-0.004, 0.22]], L), 0, 0, Z));
  T.push(at(runX([[-0.004, -0.035], [0.012, -0.035], [0.03, -0.025], [0.04, -0.008], [0.042, 0.004], [0.036, 0.02], [0.022, 0.03], [0.026, 0.036], [0.02, 0.04], [-0.004, 0.04]], L), 0, Y.rail - 0.035, Z));
  T.push(at(runX([[-0.004, -0.02], [0.01, -0.02], [0.024, -0.012], [0.03, 0.0], [0.026, 0.012], [0.014, 0.02], [-0.004, 0.02]], L), 0, Y.pict, Z));
  T.push(at(runX([[-0.004, 0], [0.03, 0], [0.04, 0.02], [0.05, 0.05], [0.07, 0.07], [0.075, 0.075], [0.075, 0.09], [0.08, 0.095], [0.155, 0.095], [0.16, 0.1], [0.215, 0.13],
    [0.255, 0.17], [0.27, 0.2], [0.27, 0.27], [0.28, 0.28], [0.28, 0.3], [0.29, 0.31], [0.29, 0.33], [-0.004, 0.48]], L), 0, Y.corn, Z));
  // dentils under the corona (separated by ≥ 1 cm, no shared faces)
  for (let x = -W + 0.02; x < W; x += 0.058) D.push(box(0.034, 0.05, 0.05, x, Y.corn + 0.12, Z + 0.105));
  // pilasters: a chamfered base block, a shaft with five reeds, a stepped capital
  for (const x of PIL) {
    T.push(at(CHAMF(0.32, 0.3, 0.085), x, 0.15, Z), at(CHAMF(0.29, 0.06, 0.095, 0.02), x, 0.33, Z));
    T.push(at(CHAMF(0.24, Y.corn - 0.6, 0.065, 0.01), x, (Y.corn - 0.6) / 2 + 0.36, Z));
    for (let k = -2; k <= 2; k++) {
      const g = new THREE.CylinderGeometry(0.0105, 0.0105, Y.corn - 1.15, 12, 1, true); D.push(at(g, x + k * 0.034, (Y.corn - 1.15) / 2 + 0.62, Z + 0.065));
      for (const yy of [0.62, Y.corn - 0.53]) { const e = new THREE.SphereGeometry(0.0105, 12, 8); D.push(at(e, x + k * 0.034, yy, Z + 0.065)); }
    }
    T.push(at(CHAMF(0.28, 0.05, 0.08, 0.015), x, Y.corn - 0.235, Z), at(CHAMF(0.31, 0.06, 0.095, 0.02), x, Y.corn - 0.18, Z), at(CHAMF(0.34, 0.08, 0.11, 0.025), x, Y.corn - 0.11, Z));
  }
  // the bays: dado panels, tall panels, frieze panels (each a raised field inside a bolection frame)
  for (const x of BAYS) {
    const w = 1.04;
    for (const [y0, y1] of [[Y.skirt + 0.1, Y.dado - 0.08], [Y.panel0, Y.panel1], [Y.frieze0, Y.frieze1]]) {
      const h = y1 - y0, cy = (y0 + y1) / 2;
      T.push(at(BOLECTION(w - 0.08, h), x, cy, Z));
      S.push(at(FIELD(w - 0.08 - 0.1, h - 0.1), x, cy, Z));
    }
  }
  // under the niche: a dado panel of the niche's width
  T.push(at(BOLECTION(1.3, Y.dado - 0.08 - Y.skirt - 0.1), 0, (Y.skirt + 0.1 + Y.dado - 0.08) / 2, Z));
  S.push(at(FIELD(1.2, Y.dado - 0.08 - Y.skirt - 0.1 - 0.1), 0, (Y.skirt + 0.1 + Y.dado - 0.08) / 2, Z));
  // the niche: a moulded architrave round the opening (its inner edge laps 1 cm into the reveal), a keystone, a projecting sill; reveals
  ST.push(at(rframe(NICHE.w + 0.26, NICHE.h + 0.13 + 0.06, [[0, -0.004], [0, 0.02], [0.012, 0.03], [0.03, 0.036], [0.05, 0.04], [0.07, 0.044], [0.1, 0.048], [0.12, 0.05], [0.13, 0.04], [0.14, 0.02], [0.14, -0.02]]),
    0, NICHE.y0 + NICHE.h / 2 + 0.035, Z));
  ST.push(at(CHAMF(0.16, 0.22, 0.075, 0.015), 0, top + 0.07, Z));
  ST.push(box(NICHE.w + 0.34, 0.06, 0.16, 0, NICHE.y0 - 0.03, Z + 0.03), box(NICHE.w + 0.3, 0.03, 0.12, 0, NICHE.y0 - 0.075, Z + 0.01));
  ST.push(box(0.04, NICHE.h, NICHE.depth, -nx + 0.02, NICHE.y0 + NICHE.h / 2, Z - NICHE.depth / 2), box(0.04, NICHE.h, NICHE.depth, nx - 0.02, NICHE.y0 + NICHE.h / 2, Z - NICHE.depth / 2),
    box(2 * nx, 0.04, NICHE.depth, 0, NICHE.y0 + 0.02, Z - NICHE.depth / 2), box(2 * nx, 0.04, NICHE.depth, 0, NICHE.y0 + NICHE.h - 0.02, Z - NICHE.depth / 2));
  const m = (L) => mergeGeometries(L.map((g) => (g.index ? g.toNonIndexed() : g)));
  return { wall: m(P), trim: m(T), panel: m(S), dark: m(D), stone: m(ST), nicheZ: Z - NICHE.depth };
};
// ★ rev 1 (Timur, 32 s: "the lamp is upside down. Flip it, and make it more detailed and realistic"): a real wall sconce — a shield backplate
//   screwed to the panel, a swan-neck arm curving out and UP, a turned bobeche and candle sleeve, an EMPIRE linen shade (narrow at the top,
//   wide at the bottom, the right way up) with brass trims, a frosted diffuser that hides the bulb; its warm light falls on the panel above
//   and below the shade.
let SCG = null;
const sconceGeo = () => {
  if (SCG) return SCG;
  const sh = new THREE.Shape(); sh.moveTo(0, -0.115); sh.bezierCurveTo(0.05, -0.1, 0.06, -0.04, 0.055, 0.03); sh.bezierCurveTo(0.052, 0.08, 0.03, 0.1, 0, 0.115);
  sh.bezierCurveTo(-0.03, 0.1, -0.052, 0.08, -0.055, 0.03); sh.bezierCurveTo(-0.06, -0.04, -0.05, -0.1, 0, -0.115);
  const plate = new THREE.ExtrudeGeometry(sh, { depth: 0.008, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.005, bevelSegments: 4, curveSegments: 24 });
  plate.translate(0, 0, -0.004);
  const boss = new THREE.LatheGeometry([[0.001, 0], [0.026, 0], [0.026, 0.006], [0.02, 0.012], [0.016, 0.022], [0.012, 0.03], [0.001, 0.032]].map(([r, y]) => new THREE.Vector2(r, y)), 28); boss.rotateX(Math.PI / 2); boss.translate(0, -0.03, 0.012);
  const curve = new THREE.CatmullRomCurve3([[0, -0.03, 0.03], [0, -0.06, 0.08], [0, -0.05, 0.14], [0, 0.0, 0.18], [0, 0.06, 0.19], [0, 0.085, 0.19]].map((p) => new THREE.Vector3(...p)));
  const arm = new THREE.TubeGeometry(curve, 48, 0.0075, 14, false);
  // a scroll under the arm (a small curl from the plate)
  const curl = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, -0.085, 0.004], [0, -0.1, 0.04], [0, -0.085, 0.08], [0, -0.062, 0.084], [0, -0.058, 0.07]].map((p) => new THREE.Vector3(...p))), 32, 0.004, 10, false);
  const L = (pts, seg = 32) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
  const bob = L([[0.001, 0.078], [0.012, 0.078], [0.03, 0.086], [0.038, 0.094], [0.036, 0.098], [0.016, 0.1], [0.012, 0.104], [0.001, 0.104]]);
  const sleeve = L([[0.001, 0.1], [0.011, 0.1], [0.011, 0.16], [0.009, 0.163], [0.001, 0.163]], 20);
  const shadeH = 0.15, rT = 0.05, rB = 0.095, sy = 0.115;   // the shade: from y sy to sy + shadeH
  const shade = new THREE.CylinderGeometry(rT, rB, shadeH, 48, 4, true); shade.translate(0, sy + shadeH / 2, 0);
  const trimT = new THREE.TorusGeometry(rT, 0.0028, 8, 48); trimT.rotateX(Math.PI / 2); trimT.translate(0, sy + shadeH, 0);
  const trimB = new THREE.TorusGeometry(rB, 0.0032, 8, 64); trimB.rotateX(Math.PI / 2); trimB.translate(0, sy, 0);
  const diff = L([[0.001, sy + 0.018], [0.03, sy + 0.022], [0.05, sy + 0.032], [0.062, sy + 0.05], [0.001, sy + 0.05]], 32);
  const fin = L([[0.001, sy + shadeH], [0.008, sy + shadeH], [0.01, sy + shadeH + 0.008], [0.006, sy + shadeH + 0.016], [0.001, sy + shadeH + 0.024]], 16);
  const screws = mergeGeometries([0.075, -0.075].map((y) => { const g = new THREE.SphereGeometry(0.0055, 12, 8); g.scale(1, 1, 0.5); g.translate(0, y, 0.0085); return g; }));
  const ni = (g) => (g.index ? g.toNonIndexed() : g);
  SCG = { brass: mergeGeometries([plate, boss, arm, curl, bob, sleeve, fin].map(ni)), dark: mergeGeometries([trimT, trimB, screws].map(ni)), shade, diff, sy, shadeH };
  return SCG;
};
const FIELD_Z = 0.013;   // the tall panel's field front, from the wall plane
const Sconce = ({ x, M }) => {
  const Z = ROOM.wallZ, G = sconceGeo();
  const tgtD = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0, -1.2, 0.02); return o; }, []);
  const tgtU = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0, 1.4, 0.02); return o; }, []);
  return (
    <group position={[x, SCONCE_Y, Z + FIELD_Z]}>
      <mesh geometry={G.brass} material={M.brass} />
      <mesh geometry={G.dark} material={M.brassD} />
      <group position={[0, 0, 0.19]}>
        <mesh geometry={G.shade} material={M.shade} userData={{ noShadow: true }} />
        <mesh geometry={G.shade} material={M.shadeIn} userData={{ noShadow: true }} />
        <mesh geometry={G.diff} material={M.diffuser} userData={{ noShadow: true }} />
        <pointLight position={[0, G.sy + 0.07, 0]} intensity={0.75} distance={4.5} decay={2} color="#FFB86B" />
        {/* the shade's two scallops on the panel: light out of the open bottom and top */}
        <primitive object={tgtD} /><primitive object={tgtU} />
        <spotLight position={[0, G.sy + 0.04, 0]} target={tgtD} angle={0.62} penumbra={0.8} intensity={1.3} distance={3} decay={2} color="#FFB060" />
        <spotLight position={[0, G.sy + G.shadeH - 0.02, 0]} target={tgtU} angle={0.45} penumbra={0.85} intensity={0.9} distance={3} decay={2} color="#FFB868" />
      </group>
    </group>
  );
};
// the two cool wall-washers from the upper left (out of shot): they cast the mouldings' and pilasters' shadows down-right on the panelling;
//   both cones miss the hourglass (≥ 0.2 rad outside), so it keeps the station key's single shadow
const Washer = ({ p, t, i, a }) => {
  const tgt = useMemo(() => { const o = new THREE.Object3D(); o.position.set(...t); return o; }, []);
  return (
    <>
      <primitive object={tgt} />
      <spotLight position={p} target={tgt} angle={a} penumbra={0.7} intensity={i} distance={9} decay={1.6} color="#A9C4F0" castShadow
        shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0006} shadow-normalBias={0.006} shadow-camera-near={0.15} shadow-camera-far={7} />
    </>
  );
};
export const HgRoom = () => {
  const M = mats(), A = useMemo(wallGeo, []);
  useEnvFix([M.floor, M.wall, M.panel, M.trim, M.trimD, M.stone, M.brass, M.brassD]);
  const floorGeo = useMemo(() => { const g = new THREE.PlaneGeometry(14, 12); g.rotateX(-Math.PI / 2); g.translate(0, 0, 2.6);
    const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 0.45) / 3.6, (p.getZ(i) + 0.45) / 3.6); return g; }, []);
  const refl = useMemo(() => {
    const sh = { ...Reflector.ReflectorShader, fragmentShader: Reflector.ReflectorShader.fragmentShader.replace("blendOverlay( base.rgb, color ), 1.0 )", "blendOverlay( base.rgb, color ), 0.22 )") };
    const r = new Reflector(new THREE.PlaneGeometry(14, 12), { textureWidth: 540, textureHeight: 960, color: 0x8A94A4, clipBias: 0.003, multisample: 0, shader: sh });
    r.material.transparent = true; r.material.depthWrite = false;
    r.rotation.x = -Math.PI / 2; r.position.set(0, 0.004, 2.6); r.userData.noShadow = true; r.renderOrder = 1;
    return r;
  }, []);
  // fake contact shadows (they lean back-right, away from the key)
  const shade = useMemo(() => {
    const s = new Shade(), Z = ROOM.wallZ;
    s.floor("rect", [0.05, 0.006, -0.04], PL.base + 0.22, PL.base + 0.22, 0, 0.62);               // the plinth's foot
    s.edge([0, 0.007, Z + 0.05], [1, 0, 0], [0, 0, 1], 2 * ROOM.halfW, 0.45, 0.45);               // the wall's foot
    const top = PL.h + 0.003;
    s.floor("rect", [0.02, top, -0.02], HG.plate + 0.08, HG.plate + 0.08, 0, 0.5);                 // under the brass base
    for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) s.floor("blob", [a * 0.267, top + 0.0005, b * 0.267], 0.11, 0.11, 0, 0.7);   // each bun foot
    s.edge([0, 0.007, Z - NICHE.depth + 0.02], [1, 0, 0], [0, 0, 1], NICHE.w, 0.15, 0.3);
    return s.meshes();
  }, []);
  const ns = { noShadow: true };
  return (
    <group>
      <mesh geometry={floorGeo} material={M.floor} />
      <primitive object={refl} />
      {shade.map((m, i) => <primitive key={i} object={m} />)}
      <mesh geometry={A.wall} material={M.wall} />
      <mesh geometry={A.trim} material={M.trim} />
      <mesh geometry={A.panel} material={M.panel} />
      <mesh geometry={A.dark} material={M.trimD} />
      <mesh geometry={A.stone} material={M.stone} />
      {/* the niche's back, washed from a concealed light at its head */}
      <mesh position={[0, NICHE.y0 + NICHE.h / 2, A.nicheZ + 0.005]} material={M.wash} userData={ns}><planeGeometry args={[NICHE.w - 0.04, NICHE.h - 0.04]} /></mesh>
      <Sconce x={-SCONCE_X} M={M} />
      <Sconce x={SCONCE_X} M={M} />
      <Washer p={[-3.5, 3.6, -1.0]} t={[-1.2, 1.6, ROOM.wallZ]} i={30} a={0.6} />
      <Washer p={[0.6, 3.9, -1.6]} t={[2.6, 1.4, ROOM.wallZ]} i={20} a={0.62} />
    </group>
  );
};
