// @ts-nocheck
// ★ V45 builder C — THE FORTUNE RECORDER: a brass strip-chart recorder (stations top + slide).
//   The HEAD (tilted back 10°): a navy-enamel back box and platen between brass rails and two glazed cheeks; the chart paper runs right → left
//   from the supply roll over the platen to the take-up roll (both turn at the paper's speed, their knurled knobs with them); the PEN CARRIAGE
//   rides two polished rods and is pulled by a cord over two spoked pulleys (they turn with it); its nib draws the ink line for real (a
//   ribbon revealed to the exact date under the nib, moving with the paper). Above it on the same rods the DRAG POINTER is pushed up by the
//   carriage and left at the peak; its hinged brass flag PEAK $1.45 TRILLION / FORBES, JUNE 16 is thrown open by its spring. A limit index
//   clamped at $700 BILLION carries the second flag BELOW $700 BILLION / JULY 27 under the paper; the carriage trips it. A brass side scale
//   names the three levels. The BASE: navy enamel on ball feet, brass trims, a drawer, three knurled knobs, the maker's plate.
import React, { useMemo } from "react";
import * as THREE from "three";
import { brass, steel, darkSteel, enamel, LOOK } from "./p45_props";
import { wobble, breathe } from "./mx";
import { Bag, Meshes, rbox, cyl, lathe, ball, tube, knob, screw, rframe } from "./c45_kit";
import { chartTexes, streakTex, rollTex, scaleTex, flagTex, flagBackTex, makerTex, legendTex, PAPER, SCALE, FLAG1, FLAG2 } from "./c45_tex";
import { CT, REC } from "./c45_lay";
import { T, DAY, Y, VAL, feedAt, penY, dragY, dateAt, flagOpen } from "./c45_time";

const { XP, ROD, RODZ, FLAGZ, POST } = REC;
const RT = { x: -0.445, r: 0.04 }, RS = { x: 0.405, r: 0.055 };          // take-up and supply rolls (their fronts tangent to the paper plane z 0)
const PUL = { x: 0.205, z: 0.07, r: 0.02, yT: 0.612, yB: -0.012 };
const HALF_PI = Math.PI / 2;
const plateMat = (map) => new THREE.MeshStandardMaterial({ map, metalness: 0.55, roughness: 0.4 });

let MT = null;
const mats = () => (MT ??= {
  brass: brass(0.26), brassS: brass(0.42), steel: steel(0.2), dark: darkSteel(0.5),
  navy: enamel("#0E2247", 0.34), platen: new THREE.MeshStandardMaterial({ color: "#16294A", roughness: 0.6, metalness: 0.3 }),
  rubber: new THREE.MeshStandardMaterial({ color: "#10141C", roughness: 0.85 }),
  wetDot: new THREE.MeshBasicMaterial({ color: "#2A78FF", polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }),
  dot: new THREE.MeshBasicMaterial({ color: "#0B2F9A", polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }),
  ink: new THREE.MeshStandardMaterial({ color: "#0A3AA6", roughness: 0.35, metalness: 0.0, emissive: new THREE.Color("#041A55"), emissiveIntensity: 0.35 }),
  red: enamel("#B3261E", 0.35),
  glass: new THREE.MeshPhysicalMaterial({ color: "#BFD8FF", roughness: 0.05, metalness: 0, transparent: true, opacity: 0.16, envMapIntensity: 1.4, depthWrite: false }),
  // UPGRADE: the cheeks' and the escapement's glass carry one painted reflection streak (fixed in the pane: no view-dependent flicker)
  glassS: new THREE.MeshPhysicalMaterial({ color: "#FFFFFF", map: streakTex(), roughness: 0.05, metalness: 0, transparent: true, opacity: 1, envMapIntensity: 1.4, depthWrite: false, side: THREE.DoubleSide }),
  // UPGRADE: the strip's print on two canvases (c45_tex chartTexes): one mesh, two quads that meet on one shared edge
  paper: chartTexes().map((map) => new THREE.MeshStandardMaterial({ map, color: "#EDEDED", roughness: 0.9, metalness: 0, envMapIntensity: 0.5 })),
  roll: new THREE.MeshStandardMaterial({ map: rollTex(), roughness: 0.86 }),
  line: new THREE.MeshBasicMaterial({ color: "#FFFFFF", vertexColors: true, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }),
  scale: plateMat(scaleTex()), maker: plateMat(makerTex()), flagBack: plateMat(flagBackTex()),
  flag1: plateMat(flagTex(1)), flag2: plateMat(flagTex(2)),
});

// ── the static head ────────────────────────────────────────────────────────────────────────────
const headGeo = () => {
  const b = new Bag();
  b.add("navy", rbox(0.745, 0.74, 0.15, 0.008), [-0.0275, 0.3, -0.105]);                    // the back box (the movement)
  b.add("platen", rbox(0.65, 0.63, 0.02, 0.004), [-0.075, 0.3, -0.016]);                    // the platen (front at z −0.006)
  for (const y of [0.6425, -0.0425]) b.add("brass", rbox(0.985, 0.045, 0.14, 0.006), [-0.0125, y, -0.04]);   // top and bottom rails
  b.add("brassS", rbox(0.74, 0.033, 0.006, 0.002), [-0.03, 0.6085, 0.009]);                 // the paper guides (lips over the strip's edges)
  b.add("brassS", rbox(0.74, 0.022, 0.006, 0.002), [-0.03, -0.004, 0.009]);
  for (let k = 0; k < 9; k++) for (const y of [0.6085, -0.004]) b.add("steel", screw(0.0035), [-0.37 + k * 0.085, y, 0.012]);
  // the two cheeks: a brass frame each (the glass is added in the component)
  for (const x of [-0.513, 0.488]) {
    b.add("brass", rbox(0.018, 0.76, 0.03, 0.004), [x, 0.3, 0.035]); b.add("brass", rbox(0.018, 0.76, 0.03, 0.004), [x, 0.3, -0.175]);
    b.add("brass", rbox(0.018, 0.03, 0.24, 0.004), [x, 0.665, -0.07]); b.add("brass", rbox(0.018, 0.03, 0.24, 0.004), [x, -0.065, -0.07]);
    for (const [y, z] of [[0.665, 0.035], [-0.065, 0.035], [0.3, 0.035]]) { const g = screw(0.005); g.rotateY(x < 0 ? -HALF_PI : HALF_PI); b.add("steel", g, [x + (x < 0 ? -0.009 : 0.009), y, z]); }
  }
  // spindles through the rolls, flanges
  for (const R of [RT, RS]) {
    b.add("steel", cyl(0.006, 0.78, 20), [R.x, 0.31, -R.r]);
    for (const y of [-0.006, 0.606]) b.add("brass", cyl(R.r + 0.006, 0.008, 48), [R.x, y, -R.r]);
  }
  // the pen's rods, their brackets, the cord
  for (const x of ROD) b.add("steel", cyl(0.005, 0.7, 24), [x, 0.3, RODZ]);
  for (const y of [0.636, -0.036]) { b.add("brass", rbox(0.085, 0.024, 0.06, 0.004), [0.205, y, 0.04]); for (const x of ROD) b.add("steel", ball(0.0065, 16), [x, y + (y > 0 ? 0.012 : -0.012), RODZ]); }
  for (const y of [PUL.yT, PUL.yB]) { const ax = cyl(0.004, 0.03, 16); ax.rotateX(HALF_PI); b.add("steel", ax, [PUL.x, y, 0.063]); }
  for (const x of [PUL.x - PUL.r, PUL.x + PUL.r]) b.add("dark", cyl(0.0011, PUL.yT - PUL.yB, 8), [x, (PUL.yT + PUL.yB) / 2, PUL.z]);
  // the limit index clamped on the scale's edge at $700 BILLION: a clip, a finger to the paper, the strap down to the flag's arm and post
  const y7 = Y(0.7);
  b.add("brass", rbox(0.03, 0.022, 0.016, 0.003), [0.249, y7, 0.024]);
  b.add("brass", rbox(0.075, 0.004, 0.004, 0.001), [0.2035, y7, 0.02]);
  { const tip = new THREE.ConeGeometry(0.005, 0.014, 4); tip.rotateZ(HALF_PI); tip.scale(1, 1, 0.4); b.add("red", tip, [0.166, y7, 0.02]); }
  b.add("steel", knob(0.008, 0.012, 14), [0.249, y7 + 0.011, 0.024]);
  b.add("brassS", rbox(0.008, y7 + 0.02, 0.005, 0.001), [0.2405, (y7 - 0.02) / 2 + 0.004, 0.0185]);
  b.add("brassS", rbox(0.008, 0.008, 0.075, 0.002), [0.2405, -0.012, 0.0525]);
  b.add("brassS", rbox(0.085, 0.008, 0.008, 0.002), [0.2005, -0.012, FLAGZ]);
  b.add("steel", cyl(0.004, 0.24, 16), [POST, -0.125, FLAGZ]);
  b.add("brass", ball(0.006, 16), [POST, -0.247, FLAGZ]);
  // the escapement's little table on the top rail (the balance wheel turns on it under its glass)
  b.add("brass", lathe([[0, 0], [0.05, 0], [0.05, 0.006], [0.044, 0.01], [0.044, 0.014], [0, 0.014]], 48), [-0.25, 0.665, -0.04]);
  for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + 0.5; b.add("steel", cyl(0.0025, 0.032, 12), [-0.25 + Math.cos(a) * 0.036, 0.695, -0.04 + Math.sin(a) * 0.036]); }
  b.add("brass", lathe([[0.03, 0], [0.04, 0], [0.04, 0.003], [0.03, 0.003]], 48), [-0.25, 0.711, -0.04]);
  b.add("steel", cyl(0.0015, 0.034, 8), [-0.25, 0.696, -0.04]);
  return b.geos();
};
// the base (station-local, not tilted): feet, the enamel body, brass trims, the cradle, a drawer, knobs
const baseGeo = () => {
  const b = new Bag(), X0 = -0.0125, ZB = REC.ZC - 0.09, y0 = CT + 0.02;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.add("brass", lathe([[0, 0], [0.016, 0], [0.021, 0.006], [0.021, 0.012], [0.013, 0.02], [0, 0.02]], 32), [X0 + sx * 0.5, CT, ZB + sz * 0.115]);
  b.add("navy", rbox(1.1, 0.2, 0.3, 0.012), [X0, y0 + 0.1, ZB]);
  b.add("brass", rbox(1.112, 0.016, 0.312, 0.005), [X0, y0 + 0.012, ZB]); b.add("brass", rbox(1.112, 0.014, 0.312, 0.005), [X0, y0 + 0.19, ZB]);
  b.add("navy", rbox(1.0, 0.07, 0.2, 0.008), [X0, CT + 0.245, REC.ZC - 0.07]);                 // the cradle the head sits in
  // the drawer: a raised brass-edged front with two turned pulls and a keyhole
  const zf = ZB + 0.15;
  b.add("brassS", rframe(0.4, 0.11, [[0, -0.002], [0, 0.005], [0.006, 0.008], [0.012, 0.005], [0.012, -0.002]]), [0.02, y0 + 0.115, zf]);
  b.add("navy", rframe(0.37, 0.08, [[0, -0.002], [0, 0.003], [0.012, 0.008], [0.014, 0.0085]], { cap: true }), [0.02, y0 + 0.115, zf]);
  for (const x of [-0.09, 0.13]) { const g = lathe([[0, 0], [0.009, 0], [0.006, 0.008], [0.006, 0.012], [0.011, 0.016], [0.012, 0.021], [0.007, 0.024], [0, 0.0245]], 32); g.rotateX(HALF_PI); b.add("brass", g, [x, y0 + 0.127, zf + 0.008]); }
  { const g = lathe([[0, 0], [0.009, 0], [0.009, 0.003], [0, 0.0035]], 24); g.rotateX(HALF_PI); b.add("brass", g, [0.02, y0 + 0.127, zf + 0.008]); b.add("dark", rbox(0.003, 0.009, 0.002, 0.0005), [0.02, y0 + 0.125, zf + 0.0115]); }
  // three knurled knobs on the right of the apron, on brass collars
  for (const x of [0.3, 0.385, 0.47]) { const c = lathe([[0, 0], [0.02, 0], [0.02, 0.004], [0.016, 0.006], [0, 0.006]], 32); c.rotateX(HALF_PI); b.add("brassS", c, [x, y0 + 0.125, zf]); }
  return b.geos();
};
const knobGeoZ = (() => { let g = null; return () => { if (!g) { g = knob(0.015, 0.022, 22); g.rotateX(HALF_PI); } return g; }; })();
// the pen carriage (y 0 = the nib's height): the block on its bushings, the arm, the nib, the ink capsule's fittings, the cord lug
const carriageGeo = () => {
  const b = new Bag();
  b.add("brass", rbox(0.075, 0.045, 0.03, 0.004), [0.205, 0, RODZ]);
  for (const x of ROD) { b.add("steel", cyl(0.0085, 0.052, 24), [x, 0, RODZ]); }
  for (const [x, y] of [[0.1775, 0.014], [0.2325, 0.014], [0.1775, -0.014], [0.2325, -0.014]]) b.add("steel", screw(0.003), [x, y, RODZ + 0.015]);
  b.add("steel", tube([[0.172, 0, 0.05], [0.16, 0, 0.044], [0.152, 0, 0.032], [0.15, 0, 0.02]], 0.003, 24, 10));
  { const n = new THREE.ConeGeometry(0.0034, 0.02, 20); n.rotateX(-HALF_PI); b.add("steel", n, [XP, 0, 0.0108]); }       // the nib: its tip at z 0.0008
  b.add("brass", rbox(0.006, 0.012, 0.006, 0.001), [0.166, 0.007, 0.046]);                    // the capsule's saddle
  for (const x of [0.151, 0.181]) { const c = cyl(0.0085, 0.004, 24); c.rotateZ(HALF_PI); b.add("brass", c, [x, 0.018, 0.046]); }
  b.add("brass", rbox(0.012, 0.016, 0.01, 0.002), [0.185, 0, 0.068]);                         // the cord's lug
  b.add("steel", ball(0.004, 12), [0.185, 0, 0.074]);
  return b.geos();
};
// the drag pointer (y 0 = the value it marks): a slider on the rods, resting on the carriage; an index blade over the nib; the flag's lug and post
const dragGeo = () => {
  const b = new Bag();
  b.add("brass", rbox(0.075, 0.016, 0.028, 0.003), [0.205, 0.0305, RODZ]);
  for (const x of ROD) b.add("steel", cyl(0.0078, 0.012, 24), [x, 0.0345, RODZ]);
  b.add("brass", rbox(0.006, 0.011, 0.03, 0.001), [0.1705, 0.034, 0.03]);
  b.add("brass", rbox(0.028, 0.005, 0.004, 0.001), [0.158, 0.0335, 0.015]);
  { const tip = new THREE.ConeGeometry(0.0062, 0.024, 4); tip.rotateX(Math.PI); tip.scale(1, 1, 0.35); b.add("red", tip, [XP, 0.019, 0.015]); }   // ▼ its point 4 mm above the nib's line
  b.add("brass", rbox(0.014, 0.016, 0.03, 0.002), [0.172, 0.0305, 0.077]);
  b.add("steel", cyl(0.004, 0.275, 16), [POST, 0.176, FLAGZ]);
  b.add("brass", ball(0.006, 16), [POST, 0.318, FLAGZ]);
  b.add("steel", knob(0.007, 0.01, 12), [0.232, 0.0385, RODZ]);                               // its friction screw
  return b.geos();
};
// a flag, built OPEN (hinge axis = the local y axis at x 0; the plate runs to −x; its engraved face looks +z). y 0 = the plate's bottom edge.
const flagGeo = (F) => {
  const b = new Bag();
  b.add("brass", rbox(F.w, F.h, 0.004, 0.0015), [-0.008 - F.w / 2, F.h / 2, 0]);
  b.add("brassS", rframe(F.w, F.h, [[0, 0.002], [0, 0.0045], [0.004, 0.0055], [0.008, 0.0045], [0.008, 0.002]]), [-0.008 - F.w / 2, F.h / 2, 0]);
  for (const q of [0.14, 0.5, 0.86]) { b.add("brass", cyl(0.0066, 0.03, 20), [0, F.h * q, 0]); b.add("brass", rbox(0.012, 0.024, 0.003, 0.001), [-0.006, F.h * q, 0]); }
  for (const [x, y] of [[0.04, 0.08], [0.96, 0.08], [0.04, 0.92], [0.96, 0.92]]) { b.add("steel", screw(0.003), [-0.008 - F.w * x, F.h * y, 0.0052]); const g = screw(0.003); g.rotateY(Math.PI); b.add("steel", g, [-0.008 - F.w * x, F.h * y, -0.0022]); }
  return b.geos();
};
const pulleyGeo = () => {
  const b = new Bag();
  const rim = new THREE.TorusGeometry(PUL.r - 0.003, 0.0035, 12, 48); b.add("brass", rim);
  { const h = cyl(0.006, 0.009, 20); h.rotateX(HALF_PI); b.add("brass", h); }
  for (let k = 0; k < 3; k++) b.add("brass", rbox(0.0035, 2 * (PUL.r - 0.004), 0.0035, 0.001), [0, 0, 0], [0, 0, (k / 3) * Math.PI]);
  return b.geos();
};
// the ink line as a ribbon in day coordinates (x = d × DAY, y = Y(VAL(d))), N segments; revealed by drawRange
const NSEG = 3000;
const lineGeo = () => {
  const pos = new Float32Array((NSEG + 1) * 2 * 3), idx = [], hw = 0.0013;
  for (let i = 0; i <= NSEG; i++) {
    const d = (i / NSEG) * 45, e = 0.004, x = d * DAY, y = Y(VAL(d));
    let tx = 2 * e * DAY, ty = Y(VAL(Math.min(45, d + e))) - Y(VAL(Math.max(0, d - e))); const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
    pos.set([x - ty * hw, y + tx * hw, 0, x + ty * hw, y - tx * hw, 0], i * 6);
    if (i < NSEG) { const a = i * 2; idx.push(a, a + 1, a + 3, a, a + 3, a + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setIndex(idx);
  g.setAttribute("color", new THREE.BufferAttribute(new Float32Array((NSEG + 1) * 2 * 3), 3));
  return g;
};
// UPGRADE — WET INK THAT DRIES: the frame at which each point of the line was drawn (the feed is monotone), so the ribbon can be
// coloured by its age: fresh ink is a brighter, glossier blue for ≈ 1 s behind the nib and dries to the dark navy of the old line
let DRAWN = null;
const drawnAt = () => {
  if (DRAWN) return DRAWN;
  const t = T(), a = t.s0 - 20, b = t.end + 20; DRAWN = new Float32Array(NSEG + 1); let i = 0;
  for (let f = a; f <= b && i <= NSEG; f++) { const d0 = dateAt(f), d1 = dateAt(f + 1); while (i <= NSEG && (i / NSEG) * 45 <= d1) { const d = (i / NSEG) * 45; DRAWN[i] = d1 > d0 ? f + (d - d0) / (d1 - d0) : f; i++; } }
  for (; i <= NSEG; i++) DRAWN[i] = 1e9;
  return DRAWN;
};
const DRY = [0.043, 0.184, 0.604], WET = [0.16, 0.47, 1.0];          // #0B2F9A → a wet, lighter blue (display values)
const inkColours = (g, f) => {
  const col = g.attributes.color, A = col.array, D = drawnAt(), lin = (v) => Math.pow(v, 2.2);
  for (let i = 0; i <= NSEG; i++) {
    const age = f - D[i], w = age < 0 ? 1 : Math.exp(-age / 16);     // the sheen is gone ≈ 1.5 s after the nib has passed
    const r = lin(DRY[0] + (WET[0] - DRY[0]) * w), gg = lin(DRY[1] + (WET[1] - DRY[1]) * w), bb = lin(DRY[2] + (WET[2] - DRY[2]) * w);
    A.set([r, gg, bb, r, gg, bb], i * 6);
  }
  col.needsUpdate = true;
};
// UPGRADE — the strip as ONE geometry of two quads (canvas halves A and B) that share the edge at the strip's middle (u = UL / 2)
const stripGeo = () => {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(8 * 3), 3)); g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(8 * 2), 2));
  g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1]), 3));
  g.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]); g.addGroup(0, 6, 0); g.addGroup(6, 6, 1);
  return g;
};
const stripSet = (g, uL) => {
  const P = g.attributes.position.array, U = g.attributes.uv.array, half = PAPER.UL / 2, uR = uL + (RS.x - RT.x), H = PAPER.H;
  [[0, half], [half, PAPER.UL]].forEach(([h0, h1], k) => {
    const a = Math.min(Math.max(uL, h0), h1), b = Math.max(Math.min(uR, h1), a), x0 = RT.x + (a - uL), x1 = RT.x + (b - uL), u0 = (a - h0) / half, u1 = (b - h0) / half;
    P.set([x0, 0, 0, x1, 0, 0, x1, H, 0, x0, H, 0], k * 12); U.set([u0, 0, u1, 0, u1, 1, u0, 1], k * 8);
  });
  g.attributes.position.needsUpdate = true; g.attributes.uv.needsUpdate = true; g.computeBoundingSphere();
};

export const Recorder = ({ f }) => {
  const M = mats(), t = T();
  const G = useMemo(() => ({ head: headGeo(), base: baseGeo(), car: carriageGeo(), drag: dragGeo(), f1: flagGeo(FLAG1), f2: flagGeo(FLAG2), pul: pulleyGeo(), line: lineGeo(), dot: new THREE.CircleGeometry(0.0021, 20) }), []);
  const paperGeo = useMemo(() => stripGeo(), []);
  const leg = useMemo(() => ["FEED", "PEN", "INK"].map((s) => plateMat(legendTex(s))), []);
  const rollT = useMemo(() => { const a = M.roll.clone(); a.map = M.roll.map.clone(); a.map.repeat.set(4, 12); a.map.needsUpdate = true; const b = M.roll.clone(); b.map = M.roll.map.clone(); b.map.repeat.set(5, 12); b.map.needsUpdate = true; return [a, b]; }, []);
  const feed = feedAt(f), date = dateAt(f), py = penY(f), dy = dragY(f);
  // the strip: the texture slides with the feed (the strip coordinate under the pen is U0 + feed)
  stripSet(paperGeo, PAPER.U0 + feed + (RT.x - XP));
  inkColours(G.line, f);
  // UPGRADE: the take-up roll grows as the supply roll thins (the same paper: equal change of r²); each turns about its own spindle
  const fed = feed / (45 * DAY), rollR = [Math.sqrt(0.034 * 0.034 + fed * 0.000444), Math.sqrt(0.055 * 0.055 - fed * 0.000444)];
  G.line.setDrawRange(0, Math.max(0, Math.min(NSEG, Math.floor((date / 45) * NSEG))) * 6);
  const open1 = flagOpen(f, t.flag1), open2 = flagOpen(f, t.flag2);
  // secondary motion: the carriage's whip aerial lags the pen's acceleration and rings after each stop; the flag posts shiver on the stops
  const acc = (penY(f + 1) - 2 * py + penY(f - 1)) * 1200;
  const whip = -Math.max(-0.5, Math.min(0.5, acc)) + wobble(f, t.highest + 6, 0.16, 11, 0.09) + wobble(f, t.former - 1, 0.1, 11, 0.1) + wobble(f, t.b700 + 10, 0.07, 11, 0.1) + 0.022 * Math.sin(f / 4.3) * (0.6 + 0.4 * breathe(f, 3));
  const shiver1 = wobble(f, t.flag1, 0.012, 7, 0.16), shiver2 = wobble(f, t.flag2, 0.012, 7, 0.16);
  const bal = 1.35 * Math.sin((f * 2 * Math.PI) / 23);                                     // the escapement's balance: ±77°, 23 f a swing (≤ 21° a frame)
  const pulA = -(py - Y(1.1)) / PUL.r;
  const tripY = Math.min(0, py - 0.0225 - (Y(0.7) - 0.0225)) ;                               // the trip finger rides down under the carriage below $700 BILLION
  return (
    <group>
      <Meshes geos={G.base} mats={M} />
      {/* the maker's plate, the knobs and their legends on the apron */}
      <group position={[-0.0125, CT + 0.12, REC.ZC + 0.06]}>
        <mesh position={[-0.33, 0.005, 0.004]} material={[M.brassS, M.brassS, M.brassS, M.brassS, M.maker, M.brassS]} castShadow><boxGeometry args={[0.3, 0.0625, 0.005]} /></mesh>
        {[-0.47, -0.19].map((x) => <mesh key={x} geometry={screw(0.0035)} material={M.steel} position={[x - 0.0, 0.005, 0.0066]} />)}
        {[0.3125, 0.3975, 0.4825].map((x, i) => (
          <group key={i} position={[x, 0.025, 0.006]}>
            <mesh geometry={knobGeoZ()} material={M.brass} rotation={[0, 0, i === 0 ? -feed / 0.02 : i === 1 ? pulA * 0.5 : 0.4]} castShadow />
            <mesh position={[0, -0.047, 0.0]} material={[M.brassS, M.brassS, M.brassS, M.brassS, leg[i], M.brassS]}><boxGeometry args={[0.06, 0.02, 0.003]} /></mesh>
          </group>
        ))}
      </group>
      {/* ── the head ── */}
      <group position={[REC.XC, REC.HY, REC.ZC]} rotation={[-REC.TILT, 0, 0]}>
        <Meshes geos={G.head} mats={M} />
        {[-0.513, 0.488].map((x) => <mesh key={x} position={[x, 0.3, -0.07]} rotation={[0, Math.PI / 2, 0]} material={M.glassS} userData={{ noShadow: true }} renderOrder={3}><planeGeometry args={[0.18, 0.7]} /></mesh>)}
        {/* the strip, its two rolls (turning at the paper's speed) and their knobs on the top rail */}
        <mesh geometry={paperGeo} material={M.paper} receiveShadow />
        {[RT, RS].map((R, i) => (
          <group key={i} position={[R.x, 0, -R.r]} rotation={[0, -feed / R.r, 0]}>
            <mesh position={[0, 0.3, 0]} scale={[rollR[i] / R.r, 1, rollR[i] / R.r]} material={rollT[i]} castShadow receiveShadow><cylinderGeometry args={[R.r, R.r, PAPER.H, 64, 1, true]} /></mesh>
            <mesh geometry={knob(0.028, 0.034, 30)} material={M.brass} position={[0, 0.667, 0]} castShadow />
            <mesh geometry={ball(0.0055, 16)} material={M.steel} position={[0.017, 0.704, 0]} />
          </group>
        ))}
        {/* the side scale */}
        <mesh position={[0.305, SCALE.y0 + SCALE.h / 2, 0.011]} material={[M.brassS, M.brassS, M.brassS, M.brassS, M.scale, M.brassS]} castShadow receiveShadow><boxGeometry args={[SCALE.w, SCALE.h, 0.006]} /></mesh>
        {[[0.262, 0.035], [0.348, 0.035], [0.262, 0.565], [0.348, 0.565]].map(([x, y], i) => <mesh key={i} geometry={screw(0.003)} material={M.steel} position={[x, y, 0.014]} />)}
        {/* the ink line: it moves with the paper, drawn exactly to the nib */}
        <group position={[XP - feed, 0, 0.0012]}>
          <mesh geometry={G.line} material={M.line} userData={{ noShadow: true }} renderOrder={1} />
          <mesh geometry={G.dot} material={M.dot} position={[0, Y(1.1), 0.0002]} userData={{ noShadow: true }} renderOrder={1} />
        </group>
        <mesh geometry={G.dot} material={M.wetDot} position={[XP, py, 0.0015]} userData={{ noShadow: true }} renderOrder={1} />
        {/* the pulleys turn with the carriage */}
        {[PUL.yT, PUL.yB].map((y, i) => <group key={i} position={[PUL.x, y, PUL.z]} rotation={[0, 0, i ? -pulA : pulA]}><Meshes geos={G.pul} mats={M} /></group>)}
        {/* the pen carriage */}
        <group position={[0, py, 0]}>
          <Meshes geos={G.car} mats={M} />
          <mesh position={[0.166, 0.018, 0.046]} rotation={[0, 0, HALF_PI]} material={M.ink}><cylinderGeometry args={[0.0058, 0.0058, 0.026, 20]} /></mesh>
          <mesh position={[0.166, 0.018, 0.046]} rotation={[0, 0, HALF_PI]} material={M.glass} userData={{ noShadow: true }} renderOrder={3}><cylinderGeometry args={[0.0078, 0.0078, 0.027, 24]} /></mesh>
          <group position={[0.2425, -0.012, 0.056]} rotation={[0, 0, whip]}>
            <mesh position={[0.024, 0, 0]} rotation={[0, 0, HALF_PI]} material={M.steel}><cylinderGeometry args={[0.0009, 0.0012, 0.048, 8]} /></mesh>
            <mesh position={[0.05, 0, 0]} geometry={ball(0.0042, 16)} material={M.red} castShadow />
          </group>
        </group>
        {/* the drag pointer and its flag */}
        <group position={[0, dy, 0]}>
          <Meshes geos={G.drag} mats={M} />
          <group position={[POST, 0.06, FLAGZ]} rotation={[0, Math.PI * (1 - open1) + shiver1, 0]}>
            <Meshes geos={G.f1} mats={M} />
            <mesh position={[-0.008 - FLAG1.w / 2, FLAG1.h / 2, 0.0026]} material={M.flag1} receiveShadow><planeGeometry args={[FLAG1.w - 0.018, FLAG1.h - 0.018]} /></mesh>
            <mesh position={[-0.008 - FLAG1.w / 2, FLAG1.h / 2, -0.0026]} rotation={[0, Math.PI, 0]} material={M.flagBack} receiveShadow><planeGeometry args={[FLAG1.w - 0.018, FLAG1.h - 0.018]} /></mesh>
          </group>
        </group>
        {/* the limit flag under the strip, and the trip finger the carriage presses */}
        <group position={[POST, -0.022 - FLAG2.h, FLAGZ]} rotation={[0, Math.PI * (1 - open2) + shiver2, 0]}>
          <Meshes geos={G.f2} mats={M} />
          <mesh position={[-0.008 - FLAG2.w / 2, FLAG2.h / 2, 0.0026]} material={M.flag2} receiveShadow><planeGeometry args={[FLAG2.w - 0.018, FLAG2.h - 0.018]} /></mesh>
          <mesh position={[-0.008 - FLAG2.w / 2, FLAG2.h / 2, -0.0026]} rotation={[0, Math.PI, 0]} material={M.flagBack} receiveShadow><planeGeometry args={[FLAG2.w - 0.018, FLAG2.h - 0.018]} /></mesh>
        </group>
        <mesh position={[0.2405, Y(0.7) - 0.0245 + tripY, 0.036]} material={M.steel} geometry={rbox(0.004, 0.003, 0.034, 0.001)} />
        {/* the fly governor on the rods' top bracket: it spins as long as the movement runs (19° a frame) */}
        <mesh position={[0.205, 0.665, 0.04]} material={M.steel}><cylinderGeometry args={[0.002, 0.0026, 0.034, 12]} /></mesh>
        <group position={[0.205, 0.676, 0.04]} rotation={[0, f * 0.33, 0]}>
          <mesh rotation={[0, 0, HALF_PI]} material={M.steel}><cylinderGeometry args={[0.0012, 0.0012, 0.022, 8]} /></mesh>
          <mesh position={[0.011, 0, 0]} geometry={ball(0.0045, 16)} material={M.brass} castShadow />
          <mesh position={[-0.011, 0, 0]} geometry={ball(0.0045, 16)} material={M.brass} castShadow />
          <mesh position={[0, 0.006, 0]} geometry={ball(0.003, 12)} material={M.brass} />
        </group>
        {/* the escapement's balance wheel under its glass: always alive */}
        <group position={[-0.25, 0.696, -0.04]} rotation={[0, bal, 0]}>
          <mesh rotation={[HALF_PI, 0, 0]} material={M.brass} castShadow><torusGeometry args={[0.03, 0.003, 10, 48]} /></mesh>
          {[0, 1, 2].map((k) => <mesh key={k} rotation={[0, (k * Math.PI * 2) / 3, 0]} position={[0, 0, 0]} material={M.brass}><boxGeometry args={[0.058, 0.002, 0.004]} /></mesh>)}
          <mesh position={[0.03, 0.004, 0]} geometry={ball(0.0035, 12)} material={M.steel} />
          <mesh position={[-0.015, 0.004, 0.026]} geometry={ball(0.0035, 12)} material={M.steel} />
        </group>
        <mesh position={[-0.25, 0.699, -0.04]} material={M.glassS} userData={{ noShadow: true }} renderOrder={3}><cylinderGeometry args={[0.046, 0.046, 0.05, 48, 1, false]} /></mesh>
      </group>
    </group>
  );
};
