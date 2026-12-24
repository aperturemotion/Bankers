// @ts-nocheck
// ★ V48 revision 1, builder E — THE FAR TRUCKS of the day interstate and the depth order of its far cars. Why: the camera's near plane is 0.05 m, so
//   one step of the depth buffer is 4 mm at 60 m, 27 mm at 150 m and 107 mm at 300 m; door panels, lock rods and lamps modelled 1–3 cm proud of a
//   trailer 150 m away fought with it and flickered.
//   Here nothing lies on anything: the trailer is six faces and its doors, rods, hinges, lamps and tape are printed INTO the one rear face (mip-mapped, so
//   nothing is thinner than a pixel either); the tractor is two closed prisms whose windows, grille and lamps are their own faces.
//   layerMats() gives the light cars' patches a fixed order in depth-buffer steps (polygonOffset units), which holds at every distance.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";

const dirt = (c, w, h, y0, k, sd) => { const g = c.createLinearGradient(0, h * y0, 0, h); g.addColorStop(0, "rgba(96,102,112,0)"); g.addColorStop(1, `rgba(96,102,112,${k})`); c.fillStyle = g; c.fillRect(0, h * y0, w, h * (1 - y0)); for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(90,96,106,${0.02 + 0.06 * rnd(i + sd)})`; const x = rnd(i * 3 + sd) * w, l = h * (0.1 + 0.4 * rnd(i * 5 + sd)); c.fillRect(x, h - l, 4 + 18 * rnd(i * 7 + sd), l); } };
const tape = (c, x, y, w, h, n) => { for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? "#F2F4F6" : "#B8171F"; c.fillRect(x + (w * i) / n, y, w / n + 0.5, h); } };
// 2.56 × 2.78 m: the swing doors in their frame
const rearTex = () => canvasTex("e48r_rear", 1024, 1112, (c, w, h) => {
  c.fillStyle = "#C3CAD3"; c.fillRect(0, 0, w, h); const F = 46, top = 96, bot = 92; c.fillStyle = "#F3F6F9"; c.fillRect(F, top, w - 2 * F, h - top - bot);
  c.fillStyle = "#59626E"; c.fillRect(w / 2 - 5, top, 10, h - top - bot); c.strokeStyle = "#7C8692"; c.lineWidth = 8; c.strokeRect(F, top, w - 2 * F, h - top - bot);
  for (const x of [0.2, 0.42, 0.58, 0.8]) { c.fillStyle = "#6E7885"; c.fillRect(w * x - 11, top + 8, 22, h - top - bot - 16); c.fillStyle = "#D3DAE2"; c.fillRect(w * x - 7, top + 8, 9, h - top - bot - 16); for (const y of [0.13, 0.36, 0.62, 0.86]) { c.fillStyle = "#4E5763"; c.fillRect(w * x - 20, h * y, 40, 20); } }
  for (const x of [0.42, 0.58]) { c.fillStyle = "#3B434E"; c.fillRect(x < 0.5 ? w * x - 120 : w * x, h * 0.66, 120, 22); }
  for (const s of [0, 1]) for (const y of [0.13, 0.36, 0.62, 0.86]) { c.fillStyle = "#58626E"; c.fillRect(s ? w - F - 64 : F, h * y - 4, 64, 28); }
  for (const x of [0.06, 0.45, 0.5, 0.55, 0.94]) { c.fillStyle = "#7E1016"; c.fillRect(w * x - 24, 32, 48, 30); c.fillStyle = "#E8372E"; c.fillRect(w * x - 18, 37, 36, 20); }
  tape(c, 0, h - 40, w, 34, 14); for (const s of [0, 1]) { c.fillStyle = "#6D0C12"; c.fillRect(s ? w - 170 : 20, h - 88, 150, 42); c.fillStyle = "#E22A22"; c.fillRect(s ? w - 162 : 28, h - 82, 88, 30); c.fillStyle = "#EFF2F4"; c.fillRect(s ? w - 66 : 124, h - 82, 38, 30); }
  dirt(c, w, h, 0.45, 0.42, 3);
});
// 13 × 2.78 m: sheet-and-post side
const sideTex = () => canvasTex("e48r_side", 2048, 512, (c, w, h) => {
  c.fillStyle = "#EDF1F5"; c.fillRect(0, 0, w, h); c.fillStyle = "#C2CAD4"; c.fillRect(0, 0, w, 26); c.fillRect(0, h - 42, w, 42);
  for (let i = 0; i <= 22; i++) { const x = (w * i) / 22; c.fillStyle = "rgba(92,104,120,0.42)"; c.fillRect(x - 5, 26, 10, h - 68); c.fillStyle = "rgba(255,255,255,0.8)"; c.fillRect(x + 5, 26, 5, h - 68); }
  for (let i = 0; i < 12; i++) tape(c, (w * i) / 12 + 20, h - 32, w / 24, 22, 2); dirt(c, w, h, 0.5, 0.35, 9);
});
// the tractor's side, 2.45 m of cab and sleeper × 2.91 m (z back → front runs left → right on the right side)
const cabTex = () => canvasTex("e48r_cab", 512, 608, (c, w, h) => {
  c.fillStyle = "#F4F6F8"; c.fillRect(0, 0, w, h); const X = (m) => ((m) / 2.45) * w, Yy = (y) => h * (1 - (y - 0.95) / 2.91);
  c.fillStyle = "#1A2430"; c.beginPath(); c.moveTo(X(1.42), Yy(2.24)); c.lineTo(X(2.36), Yy(2.24)); c.lineTo(X(2.08), Yy(2.92)); c.lineTo(X(1.42), Yy(2.92)); c.fill(); c.fillRect(X(0.45), Yy(2.86), X(0.5), Yy(2.42) - Yy(2.86));
  c.strokeStyle = "rgba(20,26,36,0.65)"; c.lineWidth = 7; c.strokeRect(X(1.3), Yy(3.02), X(1.08), Yy(1.02) - Yy(3.02)); c.fillStyle = "#39424E"; c.fillRect(X(1.4), Yy(2.02), 46, 14); c.fillRect(X(1.2), Yy(1.02), X(1.25), 40); dirt(c, w, h, 0.62, 0.4, 5);
});
const windTex = () => canvasTex("e48r_wind", 512, 208, (c, w, h) => { c.fillStyle = "#EDF1F5"; c.fillRect(0, 0, w, h); const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#2B3D52"); g.addColorStop(1, "#101822"); c.fillStyle = g; c.beginPath(); c.roundRect(24, 14, w - 48, h - 34, 20); c.fill(); c.fillStyle = "#0B1017"; c.fillRect(w / 2 - 6, 14, 12, h - 34); });
// the nose 2.0 × 1.25 m: grille, lamps, bumper
const NOSE = (c, w, h, glow) => {
  if (!glow) { c.fillStyle = "#F2F5F8"; c.fillRect(0, 0, w, h); c.fillStyle = "#AEB8C4"; c.beginPath(); c.roundRect(w * 0.27, h * 0.05, w * 0.46, h * 0.6, 20); c.fill(); c.fillStyle = "#161B22"; c.beginPath(); c.roundRect(w * 0.295, h * 0.085, w * 0.41, h * 0.53, 14); c.fill(); c.fillStyle = "#8C97A5"; for (let i = 1; i < 6; i++) c.fillRect(w * 0.295, h * (0.085 + (0.53 * i) / 6) - 5, w * 0.41, 10); c.fillStyle = "#B9C2CD"; c.fillRect(0, h * 0.72, w, h * 0.28); c.fillStyle = "#2A313B"; c.fillRect(w * 0.3, h * 0.79, w * 0.4, h * 0.12); }
  for (const s of [0, 1]) { const x = s ? w * 0.79 : w * 0.05; if (!glow) { c.fillStyle = "#1A2028"; c.beginPath(); c.roundRect(x, h * 0.42, w * 0.16, h * 0.23, 14); c.fill(); } c.fillStyle = "#F4F8FF"; c.beginPath(); c.roundRect(x + w * 0.018, h * 0.455, w * 0.124, h * 0.16, 10); c.fill(); }
};
const noseTex = () => canvasTex("e48r_nose", 512, 320, (c, w, h) => NOSE(c, w, h, false)), noseGlow = () => canvasTex("e48r_nose_g", 512, 320, (c, w, h) => { c.fillStyle = "#000"; c.fillRect(0, 0, w, h); NOSE(c, w, h, true); });

// flat faces: corners seen from outside, bottom left → bottom right → top right → top left
const truckGeo = () => {
  const bk = {}, tri = (m, P, U) => { const b = (bk[m] ??= { p: [], u: [] }); b.p.push(...P.flat()); b.u.push(...U.flat()); };
  const quad = (m, a, b, c, d) => tri(m, [a, b, c, a, c, d], [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]);
  const box = (m, w, h, d, x, y, z) => { const X = [x - w / 2, x + w / 2], Yb = [y - h / 2, y + h / 2], Z = [z - d / 2, z + d / 2]; quad(m, [X[0], Yb[0], Z[1]], [X[1], Yb[0], Z[1]], [X[1], Yb[1], Z[1]], [X[0], Yb[1], Z[1]]); quad(m, [X[1], Yb[0], Z[0]], [X[0], Yb[0], Z[0]], [X[0], Yb[1], Z[0]], [X[1], Yb[1], Z[0]]); quad(m, [X[1], Yb[0], Z[1]], [X[1], Yb[0], Z[0]], [X[1], Yb[1], Z[0]], [X[1], Yb[1], Z[1]]); quad(m, [X[0], Yb[0], Z[0]], [X[0], Yb[0], Z[1]], [X[0], Yb[1], Z[1]], [X[0], Yb[1], Z[0]]); quad(m, [X[0], Yb[1], Z[1]], [X[1], Yb[1], Z[1]], [X[1], Yb[1], Z[0]], [X[0], Yb[1], Z[0]]); };
  // a prism across x: its (z, y) outline from the back bottom, up and over to the front bottom; mats = one name an edge; sm = the sides
  const prism = (hw, o, mats, sm) => {
    for (let i = 0; i + 1 < o.length; i++) { const [z0, y0] = o[i], [z1, y1] = o[i + 1], m = mats[i]; if (!m) continue; if (i === 0) quad(m, [-hw, y0, z0], [hw, y0, z0], [hw, y1, z1], [-hw, y1, z1]); else quad(m, [hw, y1, z1], [-hw, y1, z1], [-hw, y0, z0], [hw, y0, z0]); }
    const zs = o.map((q) => q[0]), ys = o.map((q) => q[1]), zb = Math.max(...zs), zf = Math.min(...zs), y0 = Math.min(...ys), y1 = Math.max(...ys), idx = THREE.ShapeUtils.triangulateShape(o.map(([z, y]) => new THREE.Vector2(-z, y)), []);
    for (const s of [1, -1]) for (const t of idx) { let k = [...t]; const A = o[k[0]], Bb = o[k[1]], C = o[k[2]], cr = (-Bb[0] + A[0]) * (C[1] - A[1]) - (-C[0] + A[0]) * (Bb[1] - A[1]); if (cr > 0 !== s > 0) k = [k[0], k[2], k[1]]; tri(sm, k.map((i) => [s * hw, o[i][1], o[i][0]]), k.map((i) => [(zb - o[i][0]) / (zb - zf), (o[i][1] - y0) / (y1 - y0)])); }
  };
  const W = 1.28, y0 = 1.27, y1 = 4.05, zr = 10, zf = -3;
  quad("rear", [-W, y0, zr], [W, y0, zr], [W, y1, zr], [-W, y1, zr]); quad("side", [W, y0, zr], [W, y0, zf], [W, y1, zf], [W, y1, zr]); quad("side", [-W, y0, zf], [-W, y0, zr], [-W, y1, zr], [-W, y1, zf]); quad("white", [W, y0, zf], [-W, y0, zf], [-W, y1, zf], [W, y1, zf]);
  box("snow", 2 * W - 0.1, 0.13, 12.9, 0, y1 + 0.065, 3.5);
  // under the trailer: frame, skirts, axles, flaps, the under-ride bar
  box("dark", 1.0, 0.36, 12.2, 0, 1.08, 3.3); for (const s of [1, -1]) { box("white", 0.08, 0.6, 5, s * 1.2, 0.93, 2.6); box("dark", 0.6, 0.6, 0.08, s * 0.95, 0.62, 9.3); box("steel", 0.12, 0.62, 0.12, s * 0.6, 0.92, 9.86); }
  box("steel", 2.3, 0.18, 0.14, 0, 0.55, 9.9); box("dark", 2.0, 0.3, 2.4, 0, 0.66, 7.6); box("dark", 1.0, 0.42, 6.2, 0, 0.72, -5.4);
  // the tractor: cab with sleeper and roof fairing, then the bonnet
  prism(1.15, [[-4.4, 0.95], [-4.4, 3.86], [-5.55, 3.86], [-6.3, 3.3], [-6.42, 3.04], [-6.85, 2.2], [-6.85, 0.95]], ["paint", "paint", "paint", "paint", "wind", "paint"], "cab");
  prism(1.0, [[-6.85, 0.62], [-6.85, 2.16], [-8.5, 1.92], [-8.86, 1.74], [-8.98, 0.5]], [null, "paint", "paint", "nose"], "paint");
  for (const s of [1, -1]) { box("steel", 0.5, 0.5, 1.4, s * 0.98, 0.66, -5.5); box("dark", 0.24, 0.46, 0.2, s * 1.42, 2.56, -6.75); box("paint", 0.34, 0.42, 1.3, s * 1.14, 1.12, -8.1); }
  const out = {}; for (const m of Object.keys(bk)) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(bk[m].p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(bk[m].u, 2)); g.computeVertexNormals(); out[m] = g; }
  const wh = []; for (const s of [1, -1]) { for (const z of [8.2, 7.0, -3.6, -4.8]) wh.push([s * 1.1, 0.5, z]); wh.push([s * 1.1, 0.5, -8.1]); }
  return { geo: out, wheels: wh };
};
const _E = new THREE.Euler(), _Q = new THREE.Quaternion(), _1 = new THREE.Vector3(1, 1, 1), _p = new THREE.Vector3();
/** trucks: [{ c (tractor and door colour), snow }]; pose(i) → { p, ry, rx, roll } for THIS frame; snow: the station's snow material; env: the cars' sky */
export const Trucks = ({ trucks, pose, snow, env }) => {
  const sets = useMemo(() => {
    const G = truckGeo(), M = (o) => new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0.1, ...(env ? { envMap: env, envMapIntensity: 0.8 } : {}), ...o });
    const mats = { rear: M({ map: rearTex(), roughness: 0.55 }), side: M({ map: sideTex(), roughness: 0.5, metalness: 0.2 }), white: M({ color: "#D9DFE6" }), snow, dark: M({ color: "#12151A", roughness: 0.8 }), steel: M({ color: "#A9B3BF", roughness: 0.35, metalness: 0.7 }), paint: M({ color: "#FFFFFF", roughness: 0.3, metalness: 0.3 }), cab: M({ map: cabTex(), roughness: 0.3, metalness: 0.3 }), wind: M({ map: windTex(), roughness: 0.14 }), nose: M({ map: noseTex(), roughness: 0.4, emissive: "#FFFFFF", emissiveMap: noseGlow(), emissiveIntensity: 0.9 }) };
    const out = []; for (const k of Object.keys(G.geo)) { const im = new THREE.InstancedMesh(G.geo[k], mats[k], trucks.length); im.frustumCulled = false; if (["rear", "paint", "cab", "nose"].includes(k)) trucks.forEach((t, i) => im.setColorAt(i, new THREE.Color(t.c))); out.push({ im }); }
    const tyre = new THREE.CylinderGeometry(0.5, 0.5, 0.32, 20); tyre.rotateZ(Math.PI / 2); const hub = new THREE.CylinderGeometry(0.27, 0.27, 0.42, 16); hub.rotateZ(Math.PI / 2);
    for (const [g, m] of [[tyre, mats.dark], [hub, mats.steel]]) { const im = new THREE.InstancedMesh(g, m, trucks.length * G.wheels.length); im.frustumCulled = false; out.push({ im, wh: G.wheels }); }
    return out;
  }, []);
  const M = trucks.map((_, i) => { const q = pose(i); return new THREE.Matrix4().compose(_p.set(...q.p), _Q.setFromEuler(_E.set(q.rx ?? 0, q.ry ?? 0, 0, "YXZ")), _1); }), wm = new THREE.Matrix4();
  for (const s of sets) { if (!s.wh) M.forEach((m, i) => s.im.setMatrixAt(i, m)); else M.forEach((m, i) => s.wh.forEach((w, j) => s.im.setMatrixAt(i * s.wh.length + j, wm.makeTranslation(...w).premultiply(m)))); s.im.instanceMatrix.needsUpdate = true; }
  return <group>{sets.map((s, i) => <primitive key={i} object={s.im} />)}</group>;
};
/** the light cars' own materials with a fixed depth order: body and glass at 0, everything laid on them a few depth-buffer steps nearer the eye */
export const layerMats = (mats) => {
  const step = { snow: 1, black: 1, lens: 3, grille: 3, head: 4, chrome: 4, tail: 5, plate: 4 }, o = { ...mats };
  for (const k of Object.keys(step)) { const a = mats[k], q = a.clone(); if (Object.prototype.hasOwnProperty.call(a, "onBeforeCompile")) { q.onBeforeCompile = a.onBeforeCompile; q.customProgramCacheKey = a.customProgramCacheKey; } q.polygonOffset = true; q.polygonOffsetFactor = 0; q.polygonOffsetUnits = -step[k]; o[k] = q; }
  return o;
};
