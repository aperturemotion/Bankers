// @ts-nocheck
// ★ V48 builder A — THE TOWN AND THE AIRPORT BEYOND IT (hook + depart, one world; metres, −z = toward the airport).
//   Behind the hero house (z < −4.9) the ground falls to an old main street that runs straight to the airport: houses with snow roofs, lit rooms
//   behind real sashes, porches, chimneys with smoke, eaves strung with bulbs, bare maples and snowy firs, street lamps, parked and driving cars. The rows
//   shrink with distance (a forced perspective, so the flight over them stays slow in the picture); the terminal at its end is the real departures
//   hall (a48_hall) at 1 : 4. Beside it: the control tower, the runway with edge and approach lights, an airliner, the apron floods.
import React, { useMemo } from "react";
import * as THREE from "three";
import { rnd } from "./kit";
import { canvasTex, mats48, built, frame, B48, rb, Lm, fir, sprigGeo, sprigMat, mesh, slab, glows, pool, garland, bow } from "./a48_kit";
import { winRect } from "./town_parts";

export const HALL = { x: 2.2, y: -1.4, z: -38, k: 0.25 };                 // the terminal group's origin (the board's face) and scale
const cl = (x) => Math.max(0, Math.min(1, x)), sm = (x) => { const t = cl(x); return t * t * (3 - 2 * t); };
export const gy = (x, z) => HALL.y * sm((-z - 5.2) / 11) + (Math.abs(x - axis(z)) > 2.4 * sc(z) ? 0.10 * Math.sin(x * 0.9 + z * 0.5) * sm((-z - 7) / 4) * sc(z) : 0);
export const sc = (z) => 0.92 - 0.6 * cl((-z - 10) / 18);                 // the houses' scale down the street
export const axis = (z) => 1.75 + (HALL.x - 1.75) * cl((-z - 10) / 18);   // the street's centre line

// ── houses ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const PAINT = ["#C9D3DE", "#8FA3BA", "#D9D3C3", "#A2594E", "#7F8FA0", "#E3E1DA", "#B9A27C", "#6C8196"];
const BULB = ["#FF5A48", "#FFC25A", "#5AD07A", "#5AA8FF", "#FFE9C0"];
/** a house in its own frame: front on z = 0 facing +z, w wide, d deep, st storeys */
const house = (m, G, W, { w = 7.2, d = 7, st = 2, seed = 1, lights = true, near = false }) => {
  const R = (k) => rnd(seed * 71 + k * 13.7), brick = R(1) < 0.3, wall = brick ? (R(2) < 0.5 ? "brick" : "brickD") : "siding", col = brick ? "#FFFFFF" : PAINT[Math.floor(R(3) * PAINT.length)], tr = "#E7EAEE";
  const fh = 2.75, H = 0.5 + st * fh, rise = w * 0.36, ov = 0.42;
  B48(m, "stone", [0, 0.25, -d / 2], [w + 0.1, 0.5, d + 0.1], "#A9B0BA");
  B48(m, wall, [0, 0.5 + (H - 0.5) / 2, -d / 2], [w, H - 0.5, d], col);
  // gable ends front and back (the ridge runs front to back)
  for (const z of [0, -d]) { const g = new THREE.BufferGeometry(), s = z === 0 ? 1 : -1; g.setAttribute("position", new THREE.Float32BufferAttribute([-w / 2 * s, H, z, w / 2 * s, H, z, 0, H + rise, z], 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute([-w / 2, H, w / 2, H, 0, H + rise], 2)); g.setAttribute("normal", new THREE.Float32BufferAttribute([0, 0, s, 0, 0, s, 0, 0, s], 3)); g.setIndex([0, 1, 2]); m.add(wall, g, new THREE.Matrix4(), col, {}); }
  const L = Math.hypot(w / 2 + ov, rise * (1 + (2 * ov) / w)), a = Math.atan2(rise, w / 2);
  for (const s of [-1, 1]) {   // roof slabs, their rake boards, the snow lying on them (heaped, short of the eave in places)
    const cx = s * (w / 4 + ov / 2), cy = H + rise / 2 - (ov / 2) * Math.tan(a) + 0.06;
    B48(m, "shingle", [cx, cy, -d / 2], [L, 0.12, d + 2 * ov], "#C2C8D2", { r: [0, 0, -s * a] });
    for (const z of [ov + 0.02, -d - ov - 0.02]) B48(m, "paint", [cx, cy - 0.04, z], [L, 0.2, 0.05], tr, { r: [0, 0, -s * a] });
    B48(m, "paint", [cx, cy - 0.075, ov / 2 + 0.01], [L, 0.03, ov], "#F2F4F7", { r: [0, 0, -s * a] }); B48(m, "paint", [cx, cy - 0.075, -d - ov / 2], [L, 0.03, ov], "#F2F4F7", { r: [0, 0, -s * a] });
    G.push([slab(L - 0.42, d + 2 * ov - 0.1, 0.24, seed + s, near ? 24 : 14, near ? 26 : 14, 0.5), new THREE.Matrix4().compose(new THREE.Vector3(cx + s * Math.sin(a) * 0.05 - s * Math.cos(a) * 0.17, cy + 0.06 + Math.sin(a) * 0.17, -d / 2), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -s * a)), new THREE.Vector3(1, 1, 1))]);
  }
  B48(m, "paint", [0, H + 0.02, 0.06], [w, 0.14, 0.08], tr);
  for (const s of [-1, 1]) for (const z of [0.02, -d - 0.02]) B48(m, "paint", [s * w / 2, 0.5 + (H - 0.5) / 2, z], [0.16, H - 0.5, 0.1], tr);
  // windows: sash atlas pictures set in real casings with snowy sills (front, sides)
  const winAt = (p, ry, ww, wh, k) => {
    m.push(p, ry); const lit = R(40 + k) < 0.92, r = winRect(Math.floor(R(60 + k) * 8), lit ? (R(80 + k) < 0.5 ? 0 : 1) : 2);
    m.quad("win", [0, 0, 0.03], ww, wh, "#FFFFFF", r); for (const s of [-1, 1]) B48(m, "paint", [s * (ww / 2 + 0.06), 0, 0.04], [0.12, wh + 0.2, 0.08], tr);
    B48(m, "paint", [0, wh / 2 + 0.07, 0.05], [ww + 0.3, 0.14, 0.1], tr); B48(m, "paint", [0, -wh / 2 - 0.05, 0.08], [ww + 0.34, 0.09, 0.18], tr); B48(m, "snowS", [0, -wh / 2 + 0.03, 0.1], [ww + 0.28, 0.08, 0.16], "#FFFFFF");
    if (lit) W.push([new THREE.Vector3(0, 0, 0.3).applyMatrix4(m.M), 1]);
    m.pop();
  };
  const n = w > 7 ? 3 : 2;
  for (let f = 0; f < st; f++) for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (w / n), y = 0.5 + f * fh + 1.5; if (f === 0 && i === (seed % n)) continue; winAt([x, y, 0], 0, 0.95, 1.45, f * 5 + i); }
  for (const s of [-1, 1]) for (let f = 0; f < st; f++) for (const z of [-d * 0.27, -d * 0.72]) winAt([s * w / 2, 0.5 + f * fh + 1.5, z], s * Math.PI / 2, 0.95, 1.45, 20 + f * 4 + (z < -d / 2 ? 1 : 0) + (s > 0 ? 2 : 0));
  winAt([0, H + rise * 0.36, 0], 0, 0.75, 0.95, 35);
  // the porch over the front door: steps, posts, a snowy roof, a lit lantern, a wreath
  const dx = ((seed % n) - (n - 1) / 2) * (w / n);
  m.push([dx, 0, 0], 0);
  m.quad("win", [0, 0.5 + 1.05, 0.03], 1.0, 2.1, "#FFFFFF", winRect(4 + (seed % 4), 3)); for (const s of [-1, 1]) B48(m, "paint", [s * 0.58, 1.56, 0.05], [0.14, 2.16, 0.1], tr); B48(m, "paint", [0, 2.7, 0.05], [1.36, 0.16, 0.1], tr);
  B48(m, "paint", [0, 0.42, 0.85], [2.6, 0.14, 1.7], "#B4BCC8"); B48(m, "snowS", [0, 0.15, 1.95], [1.5, 0.2, 0.5], "#FFFFFF"); B48(m, "stone", [0, 0.2, 0.85], [2.4, 0.4, 1.6], "#8C949F");
  for (const s of [-1, 1]) { B48(m, "paint", [s * 1.15, 1.6, 1.55], [0.14, 2.3, 0.14], tr); B48(m, "paint", [s * 1.15, 1.0, 0.8], [0.06, 0.08, 1.4], tr); for (let k = 0; k < 7; k++) B48(m, "paint", [s * 1.15, 0.75, 0.2 + k * 0.2], [0.04, 0.5, 0.04], tr); }
  B48(m, "paint", [0, 2.86, 0.85], [2.8, 0.2, 1.8], tr); G.push([slab(2.9, 1.95, 0.26, seed + 9, 12, 8, 0.4), Lm([0, 2.96, 0.85])]);
  m.add("lamp", new THREE.SphereGeometry(0.09, 10, 8), Lm([0.8, 2.15, 0.16]), "#FFF0CC"); W.push([new THREE.Vector3(0.8, 2.1, 0.3).applyMatrix4(m.M), 2.6]);
  m.add("snowS", new THREE.TorusGeometry(0.2, 0.06, 8, 20), Lm([0, 1.95, 0.08]), "#3E6B4A"); m.sph("ball", [0, 1.76, 0.12], [0.09, 0.06, 0.05], "#B3202A", { seg: 8 });
  m.pop();
  // the chimney with its cap and snow
  const cx = (R(7) < 0.5 ? -1 : 1) * w * 0.24, ch = H + rise + 0.75;
  B48(m, "brick", [cx, (H + ch) / 2, -d * 0.55], [0.75, ch - H, 0.75], "#C9BDB8"); B48(m, "stone", [cx, ch + 0.04, -d * 0.55], [0.92, 0.1, 0.92], "#AEB5BF"); G.push([slab(0.9, 0.9, 0.14, seed, 6, 6, 0.2), Lm([cx, ch + 0.09, -d * 0.55])]);
  m.cyl("rubber", [cx, ch + 0.2, -d * 0.55], 0.14, 0.3, "#5A3B30", { seg: 12 });
  const smoke = new THREE.Vector3(cx, ch + 0.4, -d * 0.55).applyMatrix4(m.M);
  // bulbs along the front rakes and eaves
  if (lights) { const N = 22; for (let i = 0; i <= N; i++) { const u = (i / N) * 2 - 1, x = u * (w / 2 + ov), y = H + rise * (1 - Math.abs(u) * (1 + (2 * ov) / w)) - 0.14; const c = seed % 3 === 0 ? "#FFE2A8" : BULB[i % 5]; m.sph("lamp", [x, y, ov + 0.1], 0.055, c, { seg: 6 }); W.push([new THREE.Vector3(x, y, ov + 0.14).applyMatrix4(m.M), 0.42, c]); } }
  return smoke;
};
// ── a bare maple with snow along its limbs ─────────────────────────────────────────────────────────────────────────────────
const maple = (m, p, h, seed) => {
  const seg = (a, b, r0, r1) => { const d = b.clone().sub(a), L = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()), c = a.clone().add(b).multiplyScalar(0.5);
    m.add("bark", new THREE.CylinderGeometry(r1, r0, L, r0 > 0.05 ? 9 : 5, 1, true), new THREE.Matrix4().compose(c, q, new THREE.Vector3(1, 1, 1)), "#A79A90");
    if (Math.abs(d.y / L) < 0.86 && r0 > 0.008) m.add("snowS", new THREE.CylinderGeometry(r1 * 0.85, r0 * 0.85, L, 5, 1, true), new THREE.Matrix4().compose(c.clone().add(new THREE.Vector3(0, r0 * 0.62, 0)), q, new THREE.Vector3(1, 1, 1)), "#FFFFFF"); };
  const grow = (a, d, L, r, k, i) => { const b = a.clone().add(d.clone().multiplyScalar(L)); seg(a, b, r, r * 0.68); if (k === 0) return; const nb = k > 3 ? 3 : 2 + (rnd(i) > 0.55 ? 1 : 0); for (let q = 0; q < nb; q++) { const ang = q * (6.283 / nb) + rnd(i * 3 + q) * 1.4, sp = 0.42 + 0.35 * rnd(i * 7 + q); const o = new THREE.Vector3(Math.cos(ang) * sp, 0.12, Math.sin(ang) * sp); grow(b, d.clone().add(o).normalize(), L * (0.68 + 0.16 * rnd(i + q)), r * 0.62, k - 1, i * 4 + q + 1); } };
  grow(new THREE.Vector3(...p), new THREE.Vector3(0.03, 1, 0.02).normalize(), h * 0.3, h * 0.032, 5, seed * 17);
};
// ── a car (saloon or SUV): extruded profile body, glasshouse, wheels in arches, lamps, snow on the roof ───────────────────
const _car = {};
const carG = (suv) => (_car[suv] ??= (() => {
  const b = new THREE.Shape(), WB = 1.38, r = 0.4; b.moveTo(-2.2, 0.3); b.quadraticCurveTo(-2.3, 0.6, -2.22, suv ? 1.05 : 0.92); b.lineTo(suv ? 0.95 : 0.98, suv ? 1.04 : 0.93); b.quadraticCurveTo(2.0, suv ? 0.98 : 0.8, 2.2, 0.62); b.quadraticCurveTo(2.27, 0.4, 2.18, 0.28);
  b.lineTo(WB + r, 0.28); b.absarc(WB, 0.32, r, 0, Math.PI, false); b.lineTo(-WB + r, 0.28); b.absarc(-WB, 0.32, r, 0, Math.PI, false); b.closePath();
  const c = new THREE.Shape(); if (suv) { c.moveTo(1.0, 1.02); c.lineTo(0.42, 1.62); c.quadraticCurveTo(-0.8, 1.74, -2.0, 1.62); c.lineTo(-2.2, 1.02); } else { c.moveTo(1.02, 0.91); c.quadraticCurveTo(0.5, 1.3, 0.25, 1.38); c.quadraticCurveTo(-0.5, 1.46, -1.0, 1.36); c.quadraticCurveTo(-1.5, 1.2, -1.85, 0.92); } c.closePath();
  const E = (s, w, bv) => { const g = new THREE.ExtrudeGeometry(s, { depth: w - 2 * bv, bevelEnabled: true, bevelThickness: bv, bevelSize: bv * 0.6, bevelOffset: -bv * 0.6, bevelSegments: 3, curveSegments: 10 }); g.translate(0, 0, -(w - 2 * bv) / 2); return g; };
  return { body: E(b, 1.82, 0.14), cab: E(c, 1.52, 0.16), top: suv ? 1.66 : 1.41, L: suv ? 2.1 : 1.15 };
})());
const NEAR = []; const KIND = ["wagon", "suv", "sedan", "pickup", "hatch", "van"], HUE = ["#8E1E26", "#C9CED6", "#1F3E68", "#5E6671", "#E4E7EA", "#3C4A3F"];   // the street's cars are builder D's (a48_cars draws them)
const car = (m, G, W, p, ry, s, color, suv, on) => frame(m, p, ry, s, () => {   // front = +x
  const g = carG(suv); m.add("car", g.body, new THREE.Matrix4(), color); m.add("glassD", g.cab, new THREE.Matrix4(), "#2A3D58"); const cx = suv ? -0.8 : -0.42;
  rb(m, "car", [cx, g.top + 0.01, 0], [g.L, 0.06, 1.26], color, { rad: 0.03 }); if (!on || suv) G.push([slab(g.L * 0.9, 1.16, 0.1, 3, 10, 8, 0.4), Lm([cx, g.top + 0.03, 0])]);
  if (!on) G.push([slab(1.0, 1.5, 0.1, 5, 7, 6, 0.3), Lm([1.55, suv ? 0.96 : 0.83, 0], [1, 1, 1], [0, 0, -0.16])]);
  for (const x of [0.42, suv ? -0.75 : -0.62]) for (const z of [-1, 1]) B48(m, "car", [x, suv ? 1.33 : 1.14, z * 0.735], [0.07, suv ? 0.6 : 0.46, 0.04], color, { r: [0, 0, x > 0 ? 0.55 : 0] });
  for (const x of [-1.38, 1.38]) for (const z of [-0.82, 0.82]) { m.cyl("rubber", [x, 0.33, z], 0.33, 0.2, "#17191D", { r: [Math.PI / 2, 0, 0], seg: 18 }); m.cyl("metal", [x, 0.33, z * 1.13], 0.2, 0.03, "#AEB6C2", { r: [Math.PI / 2, 0, 0], seg: 12 }); }
  for (const z of [-0.62, 0.62]) { m.box(on ? "lamp" : "ice", [2.2, 0.66, z], [0.08, 0.14, 0.36], on ? "#FFF2D2" : "#C9D3E0"); m.box(on ? "lamp" : "ice", [-2.25, 0.82, z], [0.06, 0.16, 0.34], on ? "#FF2A1C" : "#6E1418"); if (on) { W.push([new THREE.Vector3(2.3, 0.66, z).applyMatrix4(m.M), 1.5, "#FFE9C4"]); W.push([new THREE.Vector3(-2.33, 0.82, z).applyMatrix4(m.M), 2.0, "#FF2A18"]); } }
  B48(m, "rubber", [2.2, 0.42, 0], [0.1, 0.16, 1.3], "#14171C"); B48(m, "rubber", [-2.22, 0.42, 0], [0.1, 0.18, 1.4], "#14171C"); B48(m, "paint", [-2.28, 0.62, 0], [0.02, 0.13, 0.4], "#DDE3EA");
});
const lampPost = (m, W, Pl, p, s, ry) => frame(m, p, ry, s, () => {   // a cast-iron street lamp with an arm lantern, a fir wreath and a red bow
  m.cyl("iron", [0, 0.25, 0], 0.17, 0.5, "#2A3442", { seg: 12, rt: 0.7 }); m.cyl("iron", [0, 2.1, 0], 0.06, 3.6, "#2A3442", { seg: 10 }); m.box("iron", [0.35, 3.85, 0], [0.8, 0.06, 0.06], "#2A3442"); m.cyl("iron", [0, 3.95, 0], 0.09, 0.14, "#2A3442", { seg: 10 });
  m.cyl("iron", [0.7, 3.76, 0], 0.2, 0.16, "#2A3442", { seg: 14, rt: 0.35 }); m.sph("lamp", [0.7, 3.58, 0], [0.115, 0.15, 0.115], "#FFF3D6", { seg: 12 }); m.sph("snowS", [0.7, 3.86, 0], [0.2, 0.07, 0.2], "#FFFFFF", { seg: 10 });
  for (let i = 0; i < 44; i++) { const a = i * 0.43, t = i % 2 ? 1 : -1, v = new THREE.Vector3(Math.cos(a) * 0.24, 2.9 + Math.sin(a) * 0.24, 0.12).applyMatrix4(m.M); const d = new THREE.Vector3(Math.cos(a) * 0.5 - Math.sin(a) * t, Math.sin(a) * 0.5 + Math.cos(a) * t, 0.5).transformDirection(m.M); LS.push([v.x, v.y, v.z, d.x, d.y, d.z, 0.24 * s, 0.5 + 0.5 * rnd(i)]); }
  bow(m, [0, 2.68, 0.2], 0.2, "#B3202A", 0, { loops: 0, tilt: [Math.PI / 2 - 0.15, 0, 0] });
  W.push([new THREE.Vector3(0.7, 3.55, 0).applyMatrix4(m.M), 8.5, "#FFB25E"]); const g = new THREE.Vector3(0.7, 0.03, 0).applyMatrix4(m.M); Pl.push([g.x, g.y, g.z, 6.4 * s]);
});

// ── the whole outdoors, built once ────────────────────────────────────────────────────────────────────────────────────────
const LS = [];
const CARS = ["#8E1E26", "#C9CED6", "#1F3E68", "#30363F", "#E4E7EA", "#4F6B57"];
let _town = null;
export const townGroup = () => {
  if (_town) return _town;
  const M = mats48(), root = new THREE.Group(), G = [], W = [], Pl = [], smokes = [];
  const grp = built((m) => {
    // houses down both sides of the street, and the next streets' backs beyond them
    const rows = [-14.2, -18.0, -21.2, -23.9, -26.2, -28.2];
    rows.forEach((z, r) => { const s = sc(z); for (const sd of [-1, 1]) for (let c = 0; c < 5; c++) {
      const seed = 11 + r * 17 + c * 5 + (sd > 0 ? 3 : 0), off = (3.3 + c * 9.6 + (c % 2 ? 1.4 : 0)) * s, x = axis(z) + sd * off; if (z < -25 && c < 2) continue;
      if (rnd(seed * 3) < (c > 1 ? 0.2 : 0)) continue;
      const w = 6.4 + 1.6 * rnd(seed), st = c === 0 ? (rnd(seed * 5) < 0.45 ? 1 : 2) : rnd(seed * 5) < 0.6 ? 2 : 1, face = c % 2 ? sd * Math.PI / 2 : -sd * Math.PI / 2, zz = z + (rnd(seed * 7) - 0.5) * 0.6;
      frame(m, [x + (c % 2 ? sd * 5 * s : 0), gy(x, zz) - 0.05, zz], face, s * (0.92 + 0.12 * rnd(seed * 9)), () => { const q = house(m, G2(m, G), W, { w, d: 6.4, st, seed, near: r < 2, lights: rnd(seed * 11) < 0.72 }); if (rnd(seed * 13) < 0.55 || r === 0) smokes.push([q.x, q.y, q.z, s, seed]); });
    } });
    // the back garden: a board fence with snow caps, a shed, a bird table, the lane behind with parked cars
    for (let i = 0; i < 64; i++) { const x = -8 + i * 0.29; if (Math.abs(x - 1.35) < 0.75) continue; const y = gy(x, -8.6); B48(m, "lap", [x, y + 0.55, -8.6], [0.24, 1.1, 0.04], ["#8F98A4", "#7E8895", "#98A1AC"][i % 3]); B48(m, "snowS", [x, y + 1.13, -8.6], [0.26, 0.07, 0.1], "#FFFFFF"); }
    for (const x of [0.55, 2.15]) { B48(m, "lap", [x, gy(x, -8.6) + 0.65, -8.6], [0.14, 1.35, 0.14], "#A9B1BC"); m.sph("snowS", [x, gy(x, -8.6) + 1.36, -8.6], [0.13, 0.09, 0.13], "#FFFFFF"); }
    frame(m, [-2.7, 0, -7.1], 0.15, 1, () => { B48(m, "lap", [0, 0.95, 0], [2, 1.9, 1.5], "#7D3A34"); B48(m, "paint", [0.2, 0.85, 0.76], [0.8, 1.6, 0.05], "#D8DDE3"); for (const s of [-1, 1]) { B48(m, "shingle", [s * 0.56, 2.2, 0], [1.3, 0.08, 1.8], "#B9C0CB", { r: [0, 0, -s * 0.5] }); G2(m, G).push([slab(1.28, 1.8, 0.18, 4 + s, 12, 10, 0.4), Lm([s * 0.57, 2.25, 0], [1, 1, 1], [0, 0, -s * 0.5])]); } });
    // street lamps, parked and driving cars, a mailbox, hydrants, snow heaps along the kerbs
    for (let i = 0; i < 9; i++) { const z = -11.2 - 17 * (1 - Math.pow(1 - i / 9, 1.35)), s = sc(z); for (const sd of [-1, 1]) { const x = axis(z) + sd * 2.05 * s; lampPost(m, W, Pl, [x, gy(x, z), z], s, sd > 0 ? Math.PI : 0); } }
    // one file of cars on each side, 4.1 m apart at the street's scale: parked at the kerb or out in the lane, never abreast (no two cars touch)
    for (const sd of [-1, 1]) { let k = sd > 0 ? 0 : 20; for (let z = sd > 0 ? -13.5 : -14.2; z > -27; z -= (4.1 + 0.7 * rnd(k * 3)) * 0.8 * sc(z) * 1.12) { k++; const s = sc(z), run = k % 2 === (sd > 0 ? 0 : 1), x = axis(z) + sd * (run ? 0.8 : 1.45) * s, hi = z > -19;
      NEAR.push({ p: [x, HALL.y * sm((-z - 5.2) / 11) + 0.02, z], ry: sd > 0 ? 0 : Math.PI, s: s * 0.8, hi, k: KIND[(k * 5) % 6], c: HUE[(k * 5 + (sd > 0 ? 0 : 2)) % 6], on: run || k % 4 === 1, run }); } }
    for (const [x, sd, c, su] of [[-3.4, 0, 2, false], [6.2, 0, 5, true], [10.4, 0, 1, false], [-8.6, 0, 0, true]]) car(m, G2(m, G), W, [x, gy(x, -10.4) + 0.02, -10.4], sd, 0.86, CARS[c], su, x > 9);
    for (const [x, z, h, s] of [[-1.6, -9.6, 4.6, 1], [5.0, -8.3, 5.0, 2], [-5.6, -8.0, 5.6, 5], [8.6, -9.6, 5.6, 7], [5.4, -16.2, 3.6, 3], [-1.4, -16.4, 3.4, 4], [5.2, -19.8, 2.9, 6], [-0.4, -22.6, 2.2, 8], [-8.8, -15.6, 4.2, 9], [12.6, -14.6, 4.4, 10]]) maple(m, [x, gy(x, z) - 0.05, z], h, s);
    for (const [x, z, h] of [[2.2, 1.7, 1.3], [-2.25, 1.5, 1.55]]) for (let i = 0; i < 46; i++) { const t = i / 46, a = t * 6.283 * 5.5, r = 0.3 * h * Math.pow(1 - t, 0.85) + 0.02, p = [x + Math.cos(a) * r, h * (0.14 + 0.82 * t), z + Math.sin(a) * r]; m.sph("lamp", p, 0.015, "#FFE6B0", { seg: 6 }); W.push([new THREE.Vector3(...p), 0.34, "#FFC574"]); }
    airport(m, G, W);
  });
  root.add(grp); root.add(mesh(sprigGeo(LS), sprigMat(1)));
  // all the snow slabs merged by matrix into one mesh
  { const P = [], N = [], U = [], C = [], I = []; const v = new THREE.Vector3(); for (const [g, mx] of G) { const b = P.length / 3, nm = new THREE.Matrix3().getNormalMatrix(mx), p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(mx); P.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); N.push(v.x, v.y, v.z); U.push(u.getX(i), u.getY(i)); C.push(1, 1, 1); } for (let i = 0; i < g.index.count; i++) I.push(b + g.index.getX(i)); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); root.add(mesh(g, M.snow)); }
  // the ground: snow, the ploughed street and the lane, heaped banks
  { const nx = 150, nz = 130, x0 = -46, x1 = 50, z0 = -86, z1 = 14, P = [], U = [], C = [], I = []; const X = (i) => { const u = (i / nx) * 2 - 1; return 2 + 48 * Math.sign(u) * Math.pow(Math.abs(u), 1.8); }, Z = (j) => { const v = j / nz; return 14 - 100 * Math.pow(v, 1.25); };
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = X(i), z = Z(j), s = sc(z), dx = Math.abs(x - axis(z)); let y = gy(x, z); if (z > -4.9 && z < -0.1 && Math.abs(x) < 4.1) y = -0.3; if (z < -11.5 && z > -28.9) { y = HALL.y * sm((-z - 5.2) / 11); if (dx > 1.75 * s && dx < 2.5 * s) y += 0.16 * s * (0.7 + 0.5 * Math.sin(z * 3 + x)); else if (dx >= 2.5 * s) y = gy(x, z); } if (z < -27.9 && z > -41.6 && Math.abs(x - HALL.x) < 5.2) y = HALL.y - 0.5; if (z > -5 && z < 14) y += 0.05 * Math.sin(x * 1.3) * Math.cos(z * 1.1);
      P.push(x, y, z); U.push(x, z); C.push(1, 1, 1); if (i < nx && j < nz) { const k = j * (nx + 1) + i; I.push(k, k + 1, k + nx + 1, k + 1, k + nx + 2, k + nx + 1); } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I.reverse()); g.computeVertexNormals(); if (g.attributes.normal.getY(5) < 0) { g.setIndex(I.reverse()); g.computeVertexNormals(); } root.add(mesh(g, M.snow));
    const strip = (pts, mt = M.road) => { const P2 = [], U2 = [], C2 = [], I2 = []; let L = 0; pts.forEach(([ax, ay, az, bx, by, bz, w], i) => { if (i) L += Math.hypot(ax - pts[i - 1][0], az - pts[i - 1][2]) / w; P2.push(ax, ay, az, bx, by, bz); U2.push(0, L * 3.2, 3.2, L * 3.2); C2.push(1, 1, 1, 1, 1, 1); if (i) { const k = i * 2; I2.push(k - 2, k - 1, k, k - 1, k + 1, k); } }); const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(P2, 3)); q.setAttribute("uv", new THREE.Float32BufferAttribute(U2, 2)); q.setAttribute("color", new THREE.Float32BufferAttribute(C2, 3)); q.setIndex(I2); q.computeVertexNormals(); if (q.attributes.normal.getY(0) < 0) { q.setIndex(I2.reverse()); q.computeVertexNormals(); } return mesh(q, mt); };
    const st = []; for (let z = -11.4; z >= -28.6; z -= 0.4) { const s = sc(z), y = HALL.y * sm((-z - 5.2) / 11) + 0.012; st.push([axis(z) - 1.72 * s, y, z, axis(z) + 1.72 * s, y, z, 3.44 * s]); } root.add(strip(st)); for (const o of [-0.92, -0.38, 0.38, 0.92]) root.add(strip(st.map((q) => { const s = q[6] / 3.44, c = (q[0] + q[3]) / 2 + (o + 0.03 * Math.sin(q[2] * 1.9 + o * 7)) * s, w = (0.1 + 0.02 * Math.sin(q[2] * 5 + o)) * s; return [c - w, q[1] + 0.008, q[2], c + w, q[1] + 0.008, q[2], 1.2 * s]; }), M.wet));
    const ln = []; for (let x = -30; x <= 34; x += 0.5) ln.push([x, gy(x, -11.4) + 0.05, -11.4, x, gy(x, -9.5) + 0.05, -9.5, 1.9]); root.add(strip(ln)); }
  // snowy firs (four shapes, instanced)
  { const NEAR = 8, F = [0, 1, 2, 3, 4, 5].map((k) => k < 2 ? fir({ h: 1, r: 0.29 + 0.05 * k, y0: 0.1, whorls: 13, per: 9, card: 0.12, seed: 20 + k, full: 0.75 }) : fir({ h: 1, r: 0.25 + 0.03 * k, y0: 0.1, whorls: 9, per: 7, card: 0.19, seed: 20 + k, full: 0.55 })), tr = new THREE.CylinderGeometry(0.018, 0.03, 0.3, 7); const pl = [];
    const add = (x, z, h) => pl.push([x, z, h]);
    for (const [x, z, h] of [[-3.9, -9.0, 4.4], [-4.9, -7.4, 5.2], [4.1, -7.6, 3.4], [6.7, -7.6, 5.4], [2.2, 1.7, 1.3], [-2.25, 1.5, 1.55], [-7.4, -11.8, 4.6], [10.6, -8.4, 5.6]]) add(x, z, h);
    for (let i = 0; i < 190; i++) { const z = -12 - 30 * Math.pow(rnd(i * 3 + 5), 0.9), s = sc(z), a = 6.6 * s + rnd(i * 7 + 1) * 24, x = axis(z) + (rnd(i * 11) < 0.5 ? -1 : 1) * a; if (z < -28.5 && Math.abs(x - HALL.x) < 9) continue; if (z < -29 && x > 6) continue; add(x, z, (3.4 + 3.6 * rnd(i * 13)) * s * 1.05); }
    for (let i = 0; i < 150; i++) { const x = -44 + 90 * rnd(i * 17 + 2); if (Math.abs(x - 6) < 9) continue; add(x, -46 - 24 * rnd(i * 19), 3 + 3.5 * rnd(i * 23)); }
    F.forEach((q, k) => { const L = pl.filter((_, i) => k < 2 ? i < NEAR && i % 2 === k : i >= NEAR && i % 4 === k - 2), g = sprigGeo(q.list, k < 2 ? 2 : 1), a = new THREE.InstancedMesh(g, sprigMat(1), L.length), b = new THREE.InstancedMesh(tr, new THREE.MeshStandardMaterial({ color: "#4A3C32", roughness: 0.95 }), L.length); L.forEach(([x, z, h], i) => { const mx = Lm([x, gy(x, z) - 0.03, z], [h, h, h], [0, i * 1.7, 0]); a.setMatrixAt(i, mx); b.setMatrixAt(i, mx.clone().multiply(Lm([0, 0.15, 0]))); }); a.computeBoundingSphere(); b.computeBoundingSphere(); root.add(a, b); }); }
  for (const [x, y, z, r] of Pl) root.add(pool([x, y + 0.045, z], r, r, "#FFB266", 0.95));
  root.add(glows(W.map(([v, s, c]) => [v.x, v.y, v.z, (s === 1 ? 1.25 : s) * 0.5 * Math.min(1, sc(v.z) + 0.1), c || "#FFB868"]), { opacity: 0.8, fog: true }));
  root.add(glows([[HALL.x, 1.6, -47, 26, "#D98A4A"], [HALL.x - 3, 1.2, -48, 15, "#C98A5A"], [HALL.x + 5, 1.2, -48, 16, "#C98A5A"]], { opacity: 0.55 }));   // the airport lights the sky behind it
  _town = { root, smokes, near: NEAR }; return _town;
};
// slabs are collected in the current frame of the mesher
const G2 = (m, G) => ({ push: ([g, mx]) => G.push([g, m.M.clone().multiply(mx)]) });

// ── the airport round the terminal: tower, runway, aircraft, apron floods ──────────────────────────────────────────────────
const airport = (m, G, W) => {
  const y = HALL.y, k = HALL.k;
  // the control tower: a tapered concrete shaft, the flared cab with canted glass, its roof, a radar mast with a red lamp
  frame(m, [-2.6, y, -33.5], 0.2, k, () => {
    m.cyl("stone", [0, 14, 0], 2.6, 28, "#C6CDD8", { seg: 20, rt: 0.72, metric: true }); for (let i = 0; i < 6; i++) m.box("lampFar", [0, 4 + i * 4, 2.35 - i * 0.12], [0.7, 1.4, 0.1], "#FFD79A");
    m.cyl("stone", [0, 29.2, 0], 4.3, 2.4, "#AEB7C4", { seg: 24, rb: 0.45 }); m.cyl("plate", [0, 30.7, 0], 4.6, 0.6, "#D5DBE4", { seg: 24 }); m.cyl("lampFar", [0, 32.4, 0], 4.1, 2.8, "#FFE7B8", { seg: 16, rt: 1.12, open: true });
    for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283; m.cyl("iron", [Math.cos(a) * 4.36, 32.4, Math.sin(a) * 4.36], 0.12, 2.9, "#1C2633", { seg: 6 }); }
    m.cyl("plate", [0, 34.1, 0], 5.2, 0.6, "#C3CBD7", { seg: 24 }); G.push([slab(8.4, 8.4, 0.5, 3, 12, 12, 0.2), m.M.clone().multiply(Lm([0, 34.35, 0]))]); m.cyl("iron", [0, 37, 0], 0.16, 5, "#2A3442", { seg: 8 }); m.box("iron", [0, 38.6, 0], [2.2, 0.5, 0.3], "#C9D1DC"); m.sph("lampFar", [0, 39.7, 0], 0.42, "#FF4030");
    W.push([new THREE.Vector3(0, 32.4, 0).applyMatrix4(m.M), 14, "#FFCF8A"]); W.push([new THREE.Vector3(0, 39.7, 0).applyMatrix4(m.M), 7, "#FF4A38"]);
  });
  // an airliner at the stand beside the hall: fuselage, wings, engines, tail, cabin windows (plain white, a blue fin; no name)
  frame(m, [9.6, y, -35.4], Math.PI * 0.86, k * 0.92, () => {
    const pr = []; for (let i = 0; i <= 30; i++) { const t = i / 30, x = -17 + 34 * t; const r = 1.95 * Math.min(1, Math.sqrt(Math.max(0, (1 - t) * 6.2)) * 0.98) * Math.min(1, 0.14 + t * 3.4); pr.push(new THREE.Vector2(Math.max(0.02, r), x)); }
    m.add("car", new THREE.LatheGeometry(pr, 28), Lm([0, 3.6, 0], [1, 1, 1], [0, 0, -Math.PI / 2]), "#E9EDF2");
    for (let i = 0; i < 34; i++) for (const s of [-1, 1]) m.box("lampFar", [-9 + i * 0.66, 4.05, s * 1.92], [0.24, 0.34, 0.08], "#FFE2A6"); m.box("glassD", [15.4, 4.35, 0], [1.1, 0.5, 1.9], "#0F1826");
    for (const s of [-1, 1]) { const w = new THREE.Shape(); w.moveTo(3.2, 0); w.lineTo(-3.2, 0); w.lineTo(-7.6, 15.5); w.lineTo(-5.9, 15.5); w.closePath(); const g = new THREE.ExtrudeGeometry(w, { depth: 0.35, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.1, bevelSegments: 2 }); m.add("car", g, Lm([0, 2.9, s * 1.2], [1, s, 1], [Math.PI / 2, 0, 0]), "#D7DEE7"); m.cyl("car", [2.2, 1.9, s * 5.6], 1.05, 3.6, "#C2CBD6", { seg: 18, r: [0, 0, Math.PI / 2] }); m.cyl("rubber", [4.05, 1.9, s * 5.6], 0.85, 0.1, "#0E1218", { seg: 18, r: [0, 0, Math.PI / 2] });
      const e = new THREE.Shape(); e.moveTo(1.4, 0); e.lineTo(-1.5, 0); e.lineTo(-3.2, 5.6); e.lineTo(-2.2, 5.6); e.closePath(); m.add("car", new THREE.ExtrudeGeometry(e, { depth: 0.2, bevelEnabled: false }), Lm([-14.6, 4.3, s * 0.6], [1, s, 1], [Math.PI / 2, 0, 0]), "#D7DEE7"); }
    const f = new THREE.Shape(); f.moveTo(3.4, 0); f.lineTo(-1.6, 0); f.lineTo(-3.4, 6.4); f.lineTo(-1.4, 6.4); f.closePath(); m.add("car", new THREE.ExtrudeGeometry(f, { depth: 0.34, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 }), Lm([-14.2, 5.2, -0.17]), "#1B4C94");
    for (const [x, z] of [[11.5, 0], [-0.8, 2.2], [-0.8, -2.2]]) { m.cyl("iron", [x, 1.3, z], 0.14, 1.8, "#8A94A2", { seg: 8 }); m.cyl("rubber", [x, 0.55, z], 0.55, 0.5, "#14171C", { seg: 14, r: [Math.PI / 2, 0, 0] }); }
    G.push([slab(20, 2.0, 0.2, 6, 16, 6, 0.3), m.M.clone().multiply(Lm([-1, 5.48, 0]))]); W.push([new THREE.Vector3(-0.8, 5.9, 0).applyMatrix4(m.M), 5, "#FF4A38"]);
  });
  // apron flood masts
  for (const [x, z] of [[7.4, -31.8], [13.4, -33.2], [-6.4, -34.6], [16.8, -39]]) frame(m, [x, y, z], 0, k, () => { m.cyl("iron", [0, 9, 0], 0.22, 18, "#3A4656", { seg: 8 }); for (let i = -1; i <= 1; i++) m.box("lampFar", [i * 1.1, 18, 0.2], [0.8, 0.6, 0.3], "#FFF1D0"); W.push([new THREE.Vector3(0, 18, 0.6).applyMatrix4(m.M), 17, "#FFE2B0"]); });
  // the runway to the right of the hall: edge lights in two converging lines, the approach bars, the green threshold
  for (let i = 0; i < 30; i++) { const z = -36 - i * 1.7, t = i / 30; for (const sd of [-1, 1]) { const x = 15 + sd * 1.7 - t * 5; m.sph("lampFar", [x, y + 0.08, z], 0.055 + 0.03 * t, "#EAF2FF", { seg: 6 }); W.push([new THREE.Vector3(x, y + 0.1, z), 0.9, "#CFE2FF"]); } if (i % 2 === 0 && i < 16) { const x = -12 + i * 0.35; for (let b = -2; b <= 2; b++) { m.sph("lampFar", [x + b * 0.4, y + 0.1, -36 - i * 1.4], 0.05, i < 2 ? "#5CFF9A" : "#FFF0CC", { seg: 6 }); W.push([new THREE.Vector3(x + b * 0.4, y + 0.12, -36 - i * 1.4), 0.7, i < 2 ? "#5CFF9A" : "#FFE6B8"]); } } }
};

// ── chimney smoke: soft puffs rising and leaning downwind, a pure function of f ────────────────────────────────────────────
const puffTex = () => canvasTex("a48_puff", 128, 128, (c) => { for (let i = 0; i < 46; i++) { const x = 64 + (rnd(i * 3) - 0.5) * 54, y = 64 + (rnd(i * 5) - 0.5) * 54, r = 12 + 22 * rnd(i * 7); const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(255,255,255,0.16)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, 128, 128); } });
export const Smoke = ({ f, at }) => {
  const mt = useMemo(() => new THREE.SpriteMaterial({ map: puffTex(), color: "#A9B6CC", transparent: true, depthWrite: false, opacity: 1 }), []);
  const N = 15; const ms = useMemo(() => at.map(() => Array.from({ length: N }, () => mt.clone())), []);
  return <group>{at.flatMap(([x, y, z, s, seed], j) => Array.from({ length: N }, (_, i) => { const u = ((f / 150 + i / N + rnd(seed) ) % 1 + 1) % 1, m = ms[j][i]; m.opacity = 0.62 * Math.min(1, u * 7) * (1 - u) ** 1.3; m.rotation = seed + i + u; const k = (0.42 + 2.1 * u) * s;
    return <sprite key={j + "_" + i} material={m} position={[x + (1.5 * u * u + 0.14 * Math.sin(u * 9 + seed)) * s, y + 3.6 * u * s, z + 0.2 * Math.sin(u * 7 + seed * 2) * s]} scale={[k, k, k]} userData={{ noShadow: true }} renderOrder={3} />; }))}</group>;
};
// ── the dusk sky: a navy zenith, the last rose light low over the airport, thin cloud bars, first stars ────────────────────
export const DuskSky = () => {
  const m = useMemo(() => { const t = canvasTex("a48_sky", 2048, 1024, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); [[0, "#030C1F"], [0.26, "#08224A"], [0.4, "#143F78"], [0.455, "#3D6299"], [0.482, "#94809F"], [0.497, "#C98F86"], [0.507, "#5A5E86"], [0.52, "#0C3060"], [1, "#0C3060"]].forEach(([a, k]) => g.addColorStop(a, k)); c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 420; i++) { const y = rnd(i * 3) * h * 0.4; c.fillStyle = `rgba(230,238,255,${(0.2 + 0.6 * rnd(i * 5)) * (1 - y / (h * 0.42))})`; const r = 0.6 + rnd(i * 7); c.beginPath(); c.arc(rnd(i * 11) * w, y, r, 0, 7); c.fill(); }
    for (let i = 0; i < 90; i++) { const y = h * (0.36 + 0.13 * rnd(i * 13)), x = rnd(i * 17) * w, L = 60 + 260 * rnd(i * 19), k = c.createRadialGradient(0, 0, 0, 0, 0, L); k.addColorStop(0, y > h * 0.455 ? "rgba(232,164,150,0.20)" : "rgba(120,150,200,0.13)"); k.addColorStop(1, "rgba(120,150,200,0)"); for (const o of [0, w, -w]) { c.save(); c.translate(x + o, y); c.scale(1, 0.05 + 0.05 * rnd(i)); c.fillStyle = k; c.fillRect(-L, -L, 2 * L, 2 * L); c.restore(); } }
  }); return new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false }); }, []);
  return <mesh scale={[-1, 1, 1]} rotation={[0, 0.6, 0]} position={[0, -1.4, -20]} material={m} renderOrder={-10} userData={{ noShadow: true }}><sphereGeometry args={[380, 48, 32]} /></mesh>;
};
