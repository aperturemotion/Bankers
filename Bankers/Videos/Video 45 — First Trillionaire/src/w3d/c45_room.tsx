// @ts-nocheck
// ★ V45 builder C — THE RECORDS ROOM of THE EXCHANGE (stations top + slide): a navy marble floor; a long console (pale veined marble top on
//   a steel-blue panelled cabinet with brass pulls); behind it a steel-blue panelled wall with an ARCH between two pilasters, each with a
//   warm sconce; through the arch the aisle of the record stacks runs 40 m into the blue haze under a row of warm pendant lamps, a blue
//   night window at its end. On the console: a brass desk lamp with a blue enamel shade, a stack of ledgers, two chart rolls. Near the
//   lens: two brass stanchions and their navy rope. Dust in the key beam; contact shadows under everything that stands.
import React, { useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { WIN } from "./windows";
import * as THREE from "three";
import { Glow, rnd } from "./kit";
import { DustMotes, Shaft } from "./mx";
import { brass, steel, enamel, LOOK } from "./p45_props";
import { marbleTex, marbleLightTex } from "./h_tex";
import { Bag, Meshes, rbox, cyl, lathe, ball, tube, rframe, runX, Contact, useEnvFix } from "./c45_kit";
import { paintTex, stacksTex, ledgerTex, nightTex, rollTex, spineTex, streakTex } from "./c45_tex";
import { CT, ARCH, REC, PRESS } from "./c45_lay";

const HALF_PI = Math.PI / 2;
export const CON = { x: 0.1, w: 2.9, z: -0.08, d: 0.9 };                 // the console: x −1.35 … 1.55, z −0.53 … 0.37
export const LAMP = { x: -0.82, z: 0.08 };
export const STAN = { z: 1.6, x: 0.46, h: 0.96 };
const AISLE = { z0: -2.2, z1: -42, half: 1.0, h: 3.4, lampY: 2.8, lamps: [-4, -7.5, -11, -14.5, -18, -21.5, -25, -28.5, -32, -35.5] };
const SCONCE = { x: ARCH.HALF + 0.13, y: 1.92 };

let MT = null;
const mats = () => (MT ??= (() => {
  const rep = (t, x, y) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };
  const paint = (color, r = 0.55) => new THREE.MeshStandardMaterial({ color, map: rep(paintTex(), 1.2, 1.2), roughness: r, metalness: 0.05 });
  return {
    floor: new THREE.MeshStandardMaterial({ map: rep(marbleTex(), 24, 24), roughness: 0.22, metalness: 0.12 }),
    top: new THREE.MeshStandardMaterial({ map: rep(marbleLightTex(), 2.4, 0.8), roughness: 0.28, metalness: 0.05 }),
    wall: paint("#5C80BC"), panel: paint("#6C92D0", 0.5), trim: paint("#86A8DE", 0.45), cab: paint("#44679F", 0.45), dark: new THREE.MeshStandardMaterial({ color: "#0A1428", roughness: 0.7 }),
    brass: brass(0.28), brassS: brass(0.42), steel: steel(0.3), navy: enamel("#12306A", 0.35),
    rope: new THREE.MeshStandardMaterial({ color: "#16306A", roughness: 0.95 }),
    stacks: new THREE.MeshStandardMaterial({ map: rep(stacksTex(), 20, 1), roughness: 0.7, metalness: 0.05 }),
    night: new THREE.MeshBasicMaterial({ map: nightTex() }),
    warm: new THREE.MeshStandardMaterial({ color: "#FFE2B0", emissive: new THREE.Color("#FFC070"), emissiveIntensity: 2.2, roughness: 0.5 }),
    shadeIn: new THREE.MeshStandardMaterial({ color: "#FFE9C4", emissive: new THREE.Color("#FFB860"), emissiveIntensity: 1.1, roughness: 0.6, side: THREE.DoubleSide }),
    roll: new THREE.MeshStandardMaterial({ map: rep(rollTex(), 3, 6), roughness: 0.86 }),
    spine: [0, 1, 2, 3, 4].map((k) => new THREE.MeshStandardMaterial({ map: spineTex(k), roughness: 0.55 })),
    inkGlass: new THREE.MeshPhysicalMaterial({ color: "#0B2A7A", roughness: 0.08, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.3 }),
    lens: new THREE.MeshPhysicalMaterial({ color: "#FFFFFF", map: streakTex(), roughness: 0.04, metalness: 0, transparent: true, opacity: 1, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.3 }),
    led: [0, 1, 2].map((k) => new THREE.MeshStandardMaterial({ map: ledgerTex(k), roughness: 0.6 })), leather: new THREE.MeshStandardMaterial({ color: "#132A52", roughness: 0.6 }), pages: new THREE.MeshStandardMaterial({ color: "#E9E2CC", roughness: 0.9 }),
  };
})());

// the wall with its arched opening (0.4 m thick), its pilasters, archivolt, panels, rails, skirting
const wallGeo = () => {
  const b = new Bag(), Z = ARCH.WZ, R = ARCH.HALF, S = ARCH.SPRING;
  const sh = new THREE.Shape(); sh.moveTo(-7, 0); sh.lineTo(7, 0); sh.lineTo(7, 5.2); sh.lineTo(-7, 5.2); sh.closePath();
  const hole = new THREE.Path(); hole.moveTo(-R, 0); hole.lineTo(-R, S); hole.absarc(0, S, R, Math.PI, 0, true); hole.lineTo(R, 0); hole.closePath(); sh.holes.push(hole);
  const w = new THREE.ExtrudeGeometry(sh, { depth: 0.4, bevelEnabled: false, curveSegments: 64 }); w.translate(0, 0, Z - 0.4);
  b.add("wall", w);
  // the archivolt: two half-rings round the opening, a keystone
  const ring = (r, t, key, z) => { const g = new THREE.TorusGeometry(r, t, 14, 96, Math.PI); b.add(key, g, [0, S, z]); };
  ring(R + 0.075, 0.05, "trim", Z + 0.012); ring(R + 0.012, 0.014, "brass", Z + 0.02);
  b.add("trim", rbox(0.16, 0.26, 0.1, 0.012), [0, S + R + 0.09, Z + 0.04]);
  for (const sx of [-1, 1]) {
    const x = sx * (R + 0.13);
    b.add("trim", rbox(0.2, S - 0.3, 0.07, 0.01), [x, 0.3 + (S - 0.3) / 2, Z + 0.03]);          // the pilaster's shaft
    b.add("trim", rbox(0.27, 0.3, 0.11, 0.012), [x, 0.15, Z + 0.045]);                           // its base
    b.add("trim", rbox(0.27, 0.09, 0.1, 0.012), [x, S - 0.02, Z + 0.045]);                       // its capital
    b.add("brass", rbox(0.21, 0.02, 0.078, 0.004), [x, S - 0.095, Z + 0.032]);
    b.add("panel", rframe(0.12, S - 0.75, [[0, 0], [0.012, 0.008], [0.024, 0.008], [0.034, 0.0]], { cap: true }), [x, 0.3 + (S - 0.3) / 2, Z + 0.066]);
    // the bays of panelling beyond each pilaster: a tall panel over a dado rail, a low panel, the skirting
    for (let k = 0; k < 4; k++) {
      const px = sx * (R + 0.26 + 0.14 + 0.6 + k * 1.34);
      b.add("panel", rframe(1.2, 1.55, [[0, 0.001], [0.02, 0.022], [0.045, 0.022], [0.07, 0.006], [0.12, 0.006], [0.15, 0.016]], { cap: true }), [px, 2.02, Z]);
      b.add("trim", rframe(1.2, 1.55, [[-0.012, 0.001], [-0.012, 0.03], [0.014, 0.03], [0.022, 0.02]]), [px, 2.02, Z]);
      b.add("panel", rframe(1.2, 0.56, [[0, 0.001], [0.02, 0.02], [0.04, 0.02], [0.06, 0.006], [0.1, 0.006], [0.12, 0.014]], { cap: true }), [px, 0.66, Z]);
    }
    const len = 7 - (R + 0.27), cx = sx * (R + 0.27 + len / 2);
    b.add("trim", runX([[0, -0.03], [0.03, -0.024], [0.045, 0], [0.03, 0.024], [0, 0.03]], len), [cx, 1.08, Z]);
    b.add("trim", runX([[0, 0], [0.035, 0], [0.035, 0.18], [0.02, 0.21], [0, 0.22]], len), [cx, 0, Z]);
  }
  return b.geos();
};
// the console: the marble top on the panelled cabinet
const consoleGeo = () => {
  const b = new Bag(), { x, w, z, d } = CON, zf = z + d / 2 - 0.05;
  b.add("top", rbox(w, 0.05, d, 0.012), [x, CT - 0.025, z]);
  b.add("brass", rbox(w - 0.06, 0.016, d - 0.06, 0.004), [x, CT - 0.058, z]);
  b.add("cab", rbox(w - 0.1, 0.64, d - 0.1, 0.01), [x, 0.43, z]);
  b.add("dark", rbox(w - 0.24, 0.11, d - 0.22, 0.004), [x, 0.055, z]);
  for (let k = 0; k < 4; k++) {
    const px = x - (w - 0.1) / 2 + 0.35 + k * ((w - 0.8) / 3);
    b.add("cab", rframe(0.6, 0.5, [[0, 0], [0.012, 0.014], [0.03, 0.014], [0.05, 0.004], [0.09, 0.004], [0.115, 0.012]], { cap: true }), [px, 0.43, zf]);
    b.add("trim", rframe(0.6, 0.5, [[-0.01, 0], [-0.01, 0.018], [0.008, 0.018], [0.014, 0.012]]), [px, 0.43, zf]);
    const pull = lathe([[0, 0], [0.012, 0], [0.008, 0.01], [0.008, 0.018], [0.016, 0.026], [0.017, 0.033], [0.01, 0.04], [0, 0.041]], 32); pull.rotateX(HALF_PI);
    b.add("brass", pull, [px, 0.66, zf + 0.012]);
  }
  return b.geos();
};
const aisleGeo = () => {
  const b = new Bag(), A = AISLE, len = A.z0 - A.z1, zc = (A.z0 + A.z1) / 2;
  // uprights between the bays, the stacks' top boards, the vault over the aisle
  for (const sx of [-1, 1]) {
    for (let k = 0; k <= 20; k++) b.add("cab", rbox(0.07, A.h, 0.07, 0.006), [sx * (A.half - 0.02), A.h / 2, A.z0 - k * 2]);
    b.add("cab", rbox(0.66, 0.08, len, 0.01), [sx * (A.half + 0.3), A.h + 0.04, zc]);
  }
  b.add("dark", new THREE.PlaneGeometry(2 * A.half + 1.4, len).rotateX(HALF_PI), [0, A.h + 0.6, zc]);
  b.add("dark", rbox(2 * A.half + 1.4, 1.4, 0.2, 0.01), [0, A.h + 0.9, A.z0 + 0.2]);
  // the pendant lamps' cords and brass shades
  for (const z of A.lamps) {
    b.add("dark", cyl(0.006, A.h + 0.6 - A.lampY - 0.1, 8), [0, (A.h + 0.6 + A.lampY + 0.1) / 2, z]);
    b.add("brass", lathe([[0.02, 0.12], [0.03, 0.1], [0.06, 0.06], [0.15, 0.0], [0.155, -0.006]], 48), [0, A.lampY, z]);
  }
  return b.geos();
};
const propsGeo = () => {
  const b = new Bag();
  // the desk lamp: a turned brass foot and stem, a swan neck, a trough shade (blue enamel outside)
  const L = LAMP;
  b.add("brass", lathe([[0, 0], [0.095, 0], [0.1, 0.008], [0.09, 0.018], [0.045, 0.03], [0.02, 0.04], [0.014, 0.06], [0.014, 0.2], [0.02, 0.21], [0.012, 0.22], [0.012, 0.3], [0, 0.3]], 48), [L.x, CT, L.z]);
  b.add("brass", tube([[L.x, CT + 0.3, L.z], [L.x, CT + 0.36, L.z + 0.005], [L.x, CT + 0.4, L.z + 0.03], [L.x, CT + 0.405, L.z + 0.06]], 0.008, 20, 12));
  { const g = new THREE.CylinderGeometry(0.075, 0.075, 0.3, 48, 1, true, 0, Math.PI); g.rotateZ(HALF_PI); b.add("navy", g, [L.x, CT + 0.36, L.z + 0.07]); }
  for (const sx of [-1, 1]) b.add("brass", cyl(0.077, 0.006, 48).rotateZ(HALF_PI), [L.x + sx * 0.152, CT + 0.36, L.z + 0.07]);
  // two brass stanchions near the lens, and beyond them two more out of shot carrying the rope on
  for (const x of [-STAN.x, STAN.x, -1.7, 1.7]) {
    b.add("brass", lathe([[0, 0], [0.16, 0], [0.165, 0.012], [0.15, 0.03], [0.06, 0.05], [0.03, 0.07], [0.024, 0.1], [0.024, STAN.h - 0.1], [0.034, STAN.h - 0.08], [0.034, STAN.h - 0.04], [0.02, STAN.h - 0.03], [0.02, STAN.h - 0.01], [0, STAN.h - 0.01]], 48), [x, 0, STAN.z]);
    b.add("brass", ball(0.036, 32), [x, STAN.h + 0.015, STAN.z]);
  }
  const rope = (x0, x1) => { const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push([x0 + (x1 - x0) * t, STAN.h - 0.07 - 0.12 * Math.sin(Math.PI * t) * Math.abs(x1 - x0), STAN.z + 0.04]); } b.add("rope", tube(pts, 0.017, 40, 14)); };
  rope(-STAN.x, STAN.x); rope(-1.7, -STAN.x); rope(STAN.x, 1.7);
  // two rolls of chart paper lying on the console at the left, behind the lamp
  for (const [x, z, ry, r] of [[-1.08, -0.38, 0.25, 0.03], [-1.04, -0.3, 0.1, 0.024]]) b.add("roll", cyl(r, 0.34, 32).rotateZ(HALF_PI), [x, CT + r, z], [0, ry, 0]);
  return b.geos();
};
// ── UPGRADE (v1 → final): what the room gained ──────────────────────────────────────────────────
//   · SHELF: a ledger shelf on the wall right of the arch (brass brackets and rail, fourteen upright leather ledgers with gilt bands) and
//     GLOBE: an opal-globe brass lamp on the console behind the stamp press — the background of the card's framing (it was bare panelling);
//   · CAN: a brass canister of spare chart rolls on the console between the recorder and the press (the camera's move to the card passes
//     over it instead of a dark gap);
//   · MAG: a brass desk magnifier near the lens at the press's right (the foreground of the card's framing; its glass has one fixed streak);
//   · INKW: an ink bottle, a dip pen on its rest beside the recorder.
export const SHELF = { x0: 0.99, x1: 1.87, y: 1.15, d: 0.24 };
export const GLOBE = { x: 1.11, z: -0.4, h: 0.478 };
export const CAN = { x: 0.6, z: -0.39 };
export const MAG = { x: 1.095, z: 0.3 };
export const INKW = { x: -0.52, z: 0.25 };
const BOOKS = (() => { const L = []; let x = SHELF.x0 + 0.035; for (let k = 0; x < SHELF.x1 - 0.09; k++) { const w = 0.04 + rnd(k * 7 + 3) * 0.026, h = 0.25 + rnd(k * 5 + 1) * 0.08, lean = k === 6 ? 0.13 : 0; if (k === 6) x += 0.03; L.push({ x: x + w / 2, w, h, lean, k }); x += w + 0.003 + (k === 5 ? 0.012 : 0); } return L; })();
const dressGeo = () => {
  const b = new Bag(), Z = ARCH.WZ, S = SHELF, sx = (S.x0 + S.x1) / 2, sw = S.x1 - S.x0;
  // the shelf: a painted board with a moulded front, three brass brackets, a brass gallery rail on turned posts
  b.add("cab", rbox(sw, 0.03, S.d, 0.006), [sx, S.y - 0.015, Z + S.d / 2 + 0.02]);
  b.add("trim", rbox(sw + 0.02, 0.016, 0.02, 0.005), [sx, S.y - 0.036, Z + S.d + 0.014]);
  for (const x of [S.x0 + 0.08, sx, S.x1 - 0.08]) {
    b.add("brass", rbox(0.022, 0.2, 0.012, 0.003), [x, S.y - 0.13, Z + 0.03]);
    b.add("brass", tube([[x, S.y - 0.22, Z + 0.036], [x, S.y - 0.15, Z + 0.1], [x, S.y - 0.06, Z + 0.17], [x, S.y - 0.034, Z + 0.21]], 0.007, 16, 10));
    b.add("brass", ball(0.011, 16), [x, S.y - 0.225, Z + 0.036]);
  }
  for (const x of [S.x0 + 0.012, S.x1 - 0.012]) b.add("brass", lathe([[0, 0], [0.009, 0], [0.006, 0.008], [0.005, 0.05], [0.008, 0.056], [0.008, 0.062], [0, 0.066]], 20), [x, S.y, Z + S.d + 0.006]);
  b.add("brass", cyl(0.004, sw - 0.024, 12).rotateZ(HALF_PI), [sx, S.y + 0.052, Z + S.d + 0.006]);
  // the opal-globe lamp: a turned brass foot and stem, a gallery under the globe
  b.add("brass", lathe([[0, 0], [0.062, 0], [0.066, 0.008], [0.058, 0.018], [0.03, 0.03], [0.014, 0.045], [0.011, 0.07], [0.011, 0.2], [0.017, 0.21], [0.011, 0.22], [0.011, 0.36], [0.018, 0.375], [0.012, 0.39], [0.012, 0.44], [0.024, 0.455], [0.029, 0.47], [0.024, GLOBE.h], [0, GLOBE.h]], 48), [GLOBE.x, CT, GLOBE.z]);
  // the canister of spare chart rolls
  b.add("brass", lathe([[0, 0], [0.05, 0], [0.052, 0.006], [0.048, 0.012], [0.048, 0.19], [0.053, 0.196], [0.053, 0.206], [0.046, 0.206], [0.044, 0.012], [0, 0.012]], 48), [CAN.x, CT, CAN.z]);
  b.add("brassS", lathe([[0.0485, 0.09], [0.0505, 0.093], [0.0505, 0.107], [0.0485, 0.11]], 48), [CAN.x, CT, CAN.z]);
  for (const [dx, dz, r, h, rx, rz] of [[-0.018, -0.012, 0.021, 0.44, 0.03, 0.05], [0.02, -0.014, 0.018, 0.38, 0.04, -0.06], [0.004, 0.02, 0.019, 0.33, -0.05, 0.02], [-0.022, 0.016, 0.014, 0.29, -0.06, 0.09]])
    b.add("roll", cyl(r, h, 32), [CAN.x + dx, CT + 0.014 + h / 2, CAN.z + dz], [rx, 0, rz]);
  // the desk magnifier: a weighted foot, a swan-neck stem, a ball joint, the lens ring (the glass is added in the component)
  b.add("brass", lathe([[0, 0], [0.046, 0], [0.049, 0.006], [0.044, 0.014], [0.02, 0.022], [0.009, 0.03], [0.007, 0.04], [0, 0.04]], 48), [MAG.x, CT, MAG.z]);
  b.add("brass", tube([[MAG.x, CT + 0.03, MAG.z], [MAG.x, CT + 0.12, MAG.z - 0.016], [MAG.x, CT + 0.21, MAG.z - 0.022], [MAG.x, CT + 0.256, MAG.z - 0.012]], 0.006, 24, 12));
  b.add("brass", ball(0.011, 20), [MAG.x, CT + 0.258, MAG.z - 0.012]);
  // the ink bottle's brass collar and cap, the pen rest, the dip pen lying on it
  b.add("brass", lathe([[0.0, 0.052], [0.017, 0.052], [0.017, 0.058], [0.02, 0.06], [0.02, 0.074], [0.016, 0.078], [0, 0.079]], 32), [INKW.x, CT, INKW.z]);
  for (const dx of [0.07, 0.17]) b.add("brass", lathe([[0, 0], [0.012, 0], [0.012, 0.004], [0.004, 0.008], [0.004, 0.018], [0.009, 0.022], [0, 0.016]], 24), [INKW.x + dx, CT, INKW.z + 0.02]);
  b.add("navy", cyl(0.0042, 0.15, 16, 0.0028).rotateZ(HALF_PI), [INKW.x + 0.125, CT + 0.022, INKW.z + 0.02]);
  b.add("steel", new THREE.ConeGeometry(0.004, 0.034, 12).rotateZ(-HALF_PI), [INKW.x + 0.217, CT + 0.022, INKW.z + 0.02]);
  return b.geos();
};
const Sconce = ({ x, M }) => (
  <group position={[x, SCONCE.y, ARCH.WZ + 0.065]}>
    <mesh geometry={rbox(0.09, 0.2, 0.016, 0.006)} material={M.brass} position={[0, 0, 0.008]} />
    <mesh geometry={tube([[0, -0.04, 0.016], [0, -0.07, 0.07], [0, -0.03, 0.11], [0, 0.0, 0.11]], 0.008, 20, 12)} material={M.brass} />
    <mesh geometry={lathe([[0, 0], [0.03, 0], [0.036, 0.012], [0.012, 0.022], [0, 0.022]], 32)} material={M.brass} position={[0, 0.0, 0.11]} />
    <mesh position={[0, 0.075, 0.11]} material={M.warm} userData={{ noShadow: true }}><sphereGeometry args={[0.055, 32, 20]} /></mesh>
    <Glow position={[0, 0.075, 0.13]} size={0.62} opacity={0.5} />
    <pointLight position={[0, 0.08, 0.2]} intensity={0.7} distance={3.2} decay={2} color="#FFB86B" />
  </group>
);

export const Room = ({ f }) => {
  const M = mats();
  const G = useMemo(() => ({ wall: wallGeo(), con: consoleGeo(), aisle: aisleGeo(), props: propsGeo(), dress: dressGeo() }), []);
  const bookGeos = useMemo(() => BOOKS.map((B) => rbox(B.w, B.h, 0.19, 0.005)), []);
  const inkwGeo = useMemo(() => lathe([[0, 0], [0.03, 0], [0.033, 0.004], [0.033, 0.036], [0.028, 0.046], [0.016, 0.05], [0.016, 0.054], [0, 0.054]], 48), []);
  // ★ final sweep: M.brass / M.brassS are p45_props' SHARED cached materials. Giving them the scene's environment made every later
  //   room's brass brighter in a sequential render than in a cold one (a 17-level step on the gauge's pedestal at a chunk seam). The
  //   fix now holds only while THIS room is the picture (to the cut into the gauge room) and is undone after it and on unmount.
  const sharedOn = f <= WIN().swings.start;
  useEnvFix([M.floor, M.top, ...(sharedOn ? [M.brass, M.brassS] : [])]);
  const unshare = () => { for (const m of [M.brass, M.brassS]) if (m.envMap) { m.envMap = null; m.needsUpdate = true; } };
  useFrame(() => { if (!sharedOn) unshare(); }, -2);
  useEffect(() => unshare, []);
  const A = AISLE, len = A.z0 - A.z1, zc = (A.z0 + A.z1) / 2;
  const contact = useMemo(() => {
    const y = CT + 0.0015, X0 = -0.0125, ZB = REC.ZC - 0.09, L = [];
    L.push({ kind: "rect", p: [X0 + 0.03, y, ZB - 0.02], w: 1.26, d: 0.46, k: 0.5 });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) L.push({ kind: "blob", p: [X0 + sx * 0.5, y + 0.0005, ZB + sz * 0.115], w: 0.1, d: 0.1, k: 0.75 });
    L.push({ kind: "rect", p: [PRESS.X + 0.03, y, PRESS.Z - 0.06], w: 0.76, d: 0.46, k: 0.55 });
    L.push({ kind: "blob", p: [LAMP.x + 0.02, y, LAMP.z - 0.01], w: 0.3, d: 0.3, k: 0.6 });
    L.push({ kind: "rect", p: [-1.05, y, -0.34], w: 0.46, d: 0.2, k: 0.45 });
    L.push({ kind: "rect", p: [CON.x + 0.06, 0.004, CON.z - 0.02], w: CON.w + 0.5, d: CON.d + 0.5, k: 0.6 });
    for (const x of [-STAN.x, STAN.x]) L.push({ kind: "blob", p: [x + 0.03, 0.004, STAN.z - 0.02], w: 0.5, d: 0.5, k: 0.6 });
    L.push({ kind: "blob", p: [GLOBE.x + 0.015, y + 0.001, GLOBE.z - 0.01], w: 0.2, d: 0.2, k: 0.6 });
    L.push({ kind: "blob", p: [CAN.x + 0.015, y + 0.001, CAN.z - 0.01], w: 0.17, d: 0.17, k: 0.65 });
    L.push({ kind: "blob", p: [MAG.x + 0.015, y + 0.001, MAG.z - 0.01], w: 0.16, d: 0.16, k: 0.6 });
    L.push({ kind: "blob", p: [INKW.x + 0.008, y + 0.001, INKW.z - 0.006], w: 0.1, d: 0.1, k: 0.6 });
    return L;
  }, []);
  // the pendant lamps' glow thins with the haze (the sprite itself ignores fog)
  const haze = (z) => Math.exp(-Math.pow(0.03 * (3.5 - z), 2));
  return (
    <group>
      <mesh rotation={[-HALF_PI, 0, 0]} position={[0, 0, -14]} material={M.floor} receiveShadow><planeGeometry args={[86, 86]} /></mesh>
      <Meshes geos={G.wall} mats={M} />
      <Meshes geos={G.con} mats={M} />
      <Meshes geos={G.aisle} mats={M} />
      <Meshes geos={G.props} mats={M} />
      {/* the record stacks either side of the aisle */}
      {[-1, 1].map((sx) => <mesh key={sx} position={[sx * A.half, A.h / 2, zc]} rotation={[0, -sx * HALF_PI, 0]} material={M.stacks}><planeGeometry args={[len, A.h]} /></mesh>)}
      <mesh position={[0, 1.7, A.z1]} material={M.night} userData={{ noShadow: true }}><planeGeometry args={[1.5, 2.6]} /></mesh>
      {A.lamps.map((z, i) => (
        <group key={z} position={[0, A.lampY, z]}>
          <mesh position={[0, 0.02, 0]} material={M.warm} userData={{ noShadow: true }}><sphereGeometry args={[0.04, 20, 14]} /></mesh>
          <Glow position={[0, 0.0, 0.05]} size={0.75} opacity={0.62 * haze(z)} />
          {i < 3 && <pointLight position={[0, -0.1, 0]} intensity={2.2} distance={6} decay={2} color="#FFB868" />}
        </group>
      ))}
      <Sconce x={-SCONCE.x} M={M} /><Sconce x={SCONCE.x} M={M} />
      {/* the desk lamp's light under its shade */}
      <mesh position={[LAMP.x, CT + 0.356, LAMP.z + 0.07]} rotation={[0, 0, HALF_PI]} material={M.warm} userData={{ noShadow: true }}><capsuleGeometry args={[0.016, 0.2, 8, 20]} /></mesh>
      <mesh position={[LAMP.x, CT + 0.3585, LAMP.z + 0.07]} rotation={[0, 0, HALF_PI]} material={M.shadeIn} userData={{ noShadow: true }}><cylinderGeometry args={[0.072, 0.072, 0.296, 48, 1, true, 0, Math.PI]} /></mesh>
      <pointLight position={[LAMP.x, CT + 0.3, LAMP.z + 0.08]} intensity={0.35} distance={1.2} decay={2} color="#FFB868" />
      <Glow position={[LAMP.x, CT + 0.33, LAMP.z + 0.12]} size={0.4} opacity={0.3} />
      {/* the ledgers at the left end of the console */}
      {[0, 1, 2].map((k) => (
        <group key={k} position={[-1.14 + k * 0.012, CT + 0.03 + k * 0.058, -0.02 - k * 0.006]} rotation={[0, 0.18 - k * 0.11, 0]}>
          <mesh geometry={rbox(0.36, 0.054, 0.26, 0.006)} material={[M.leather, M.pages, M.leather, M.leather, M.led[k], M.pages]} />
        </group>
      ))}
      {/* ── UPGRADE: the dressing (see dressGeo) ── */}
      <Meshes geos={G.dress} mats={M} />
      {BOOKS.map((B) => (
        <group key={B.k} position={[B.x, SHELF.y, ARCH.WZ + 0.125 + 0.012 * rnd(B.k * 3 + 2)]} rotation={[0, 0, B.lean]}>
          <mesh position={[0, B.h / 2, 0]} geometry={bookGeos[B.k]} material={[M.leather, M.leather, M.pages, M.leather, M.spine[B.k % 5], M.leather]} />
        </group>
      ))}
      <mesh position={[GLOBE.x, CT + GLOBE.h + 0.036, GLOBE.z]} material={M.warm} userData={{ noShadow: true }}><sphereGeometry args={[0.043, 40, 24]} /></mesh>
      <Glow position={[GLOBE.x, CT + GLOBE.h + 0.036, GLOBE.z + 0.03]} size={0.26} opacity={0.3} />
      <pointLight position={[GLOBE.x, CT + GLOBE.h + 0.06, GLOBE.z + 0.08]} intensity={0.55} distance={2.0} decay={2} color="#FFB86B" />
      <group position={[MAG.x, CT + 0.309, MAG.z - 0.034]} rotation={[-0.41, -0.23, 0]}>
        <mesh material={M.brass} castShadow><torusGeometry args={[0.05, 0.0055, 14, 64]} /></mesh>
        <mesh material={M.lens} userData={{ noShadow: true }} renderOrder={3}><circleGeometry args={[0.0465, 64]} /></mesh>
      </group>
      <mesh position={[INKW.x, CT, INKW.z]} geometry={inkwGeo} material={M.inkGlass} castShadow />
      <Contact list={contact} />
      <DustMotes f={f} position={[0.1, 1.55, 0.35]} box={[1.9, 1.5, 1.3]} n={120} size={0.009} opacity={0.42} seed={5} />
      <Shaft position={[-0.55, 2.55, 0.5]} rotation={[0.18, 0, -0.42]} h={3.0} r0={0.1} r1={0.75} opacity={0.05} />
    </group>
  );
};
