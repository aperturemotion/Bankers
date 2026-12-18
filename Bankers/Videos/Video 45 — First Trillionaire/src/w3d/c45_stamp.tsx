// @ts-nocheck
// ★ V45 builder C — THE STAMP PRESS (station slide): a brass lever press on a marble riser at the right of the console. Its navy bed leans
//   back 20° like an easel and holds the cream desk card TRILLIONAIRE / POSTED JULY 24, 2026 on a brass ledge; the die arm (two side bars
//   on an axle between two cheeks, torsion springs, a rubber die under a brass block, a handle with a ball knob) is wound up, falls onto
//   the card ON "former", squashes its rubber, springs back with an overshoot and settles — the uneven red "(FORMER)" is left above the
//   word. Secondary motion: the brass key-tag on its chain at the side swings from the blow and settles.
import React, { useMemo } from "react";
import * as THREE from "three";
import { brass, steel, darkSteel, enamel } from "./p45_props";
import { wobble } from "./mx";
import { Bag, Meshes, rbox, cyl, lathe, ball, tube, knob, screw } from "./c45_kit";
import { cardTex, inkTex, CARD, INK } from "./c45_tex";
import { marbleLightTex } from "./h_tex";
import { PRESS, CT } from "./c45_lay";
import { T, armAngle } from "./c45_time";

const HALF_PI = Math.PI / 2;
const CARD_Y0 = 0.03, FACE = 0.0012;                       // the card's bottom edge on the bed; its face above the bed plate
const PAD = { w: 0.32, h: 0.106, t: 0.008 };               // the rubber die
const ZF = FACE - PRESS.PIVZ;                              // the card's face in the arm's frame (z, at angle 0)
let MT = null;
const mats = () => (MT ??= {
  brass: brass(0.26), brassS: brass(0.42), steel: steel(0.22), dark: darkSteel(0.5), navy: enamel("#0E2247", 0.36),
  rubber: new THREE.MeshStandardMaterial({ color: "#3A0E0C", roughness: 0.8 }),
  card: new THREE.MeshStandardMaterial({ map: cardTex(), roughness: 0.82 }), edge: new THREE.MeshStandardMaterial({ color: "#EDE6D2", roughness: 0.9 }),
  ink: new THREE.MeshStandardMaterial({ map: inkTex(), transparent: true, depthWrite: false, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }),
  marble: (() => { const t = marbleLightTex().clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 0.6); t.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.3, metalness: 0.05 }); })(),
});
// the fixed press, in the press frame (y 0 = the riser's top)
const fixedGeo = () => {
  const b = new Bag(), c = Math.cos(PRESS.LEAN), s = Math.sin(PRESS.LEAN);
  b.add("brass", rbox(0.54, 0.03, 0.26, 0.006), [0, 0.015, -0.045]);
  for (const [x, z] of [[-0.24, 0.06], [0.24, 0.06], [-0.24, -0.15], [0.24, -0.15]]) { const g = screw(0.006); g.rotateX(-HALF_PI); b.add("steel", g, [x, 0.03, z]); }
  b.add("brass", rbox(0.49, 0.034, 0.056, 0.006), [0, 0.04, -0.008]);                          // the trunnion block the bed stands in
  // the strut behind the bed: from the base's rear up to the bed's back
  const top = [0, 0.035 + 0.24 * c - 0.02 * s, -0.24 * s - 0.02 * c], foot = [0, 0.03, -0.155];
  for (const x of [-0.15, 0.15]) b.add("brass", tube([[x, foot[1], foot[2]], [x, (foot[1] + top[1]) / 2, (foot[2] + top[2]) / 2 - 0.004], [x, top[1], top[2]]], 0.007, 12, 12));
  b.add("brass", rbox(0.34, 0.016, 0.02, 0.004), [0, 0.036, -0.155]);
  return b.geos();
};
// the bed and everything fixed to it, in the bed frame (x right, y up the card, z out of it; the bed plate's face is z 0)
const bedGeo = () => {
  const b = new Bag();
  b.add("navy", rbox(0.47, 0.335, 0.02, 0.005), [0, 0.1675, -0.01]);
  b.add("brassS", rbox(0.47, 0.012, 0.026, 0.003), [0, 0.006, -0.008]);
  b.add("brass", rbox(0.42, 0.012, 0.014, 0.003), [0, CARD_Y0 - 0.0065, 0.007]);                // the ledge the card stands on
  for (const x of [-1, 1]) {
    b.add("brassS", rbox(0.018, 0.034, 0.004, 0.0015), [x * 0.2065, 0.085, 0.0036]);             // the card's side clips
    b.add("steel", screw(0.003), [x * 0.211, 0.085, 0.0056]);
    b.add("brass", rbox(0.012, 0.1, 0.064, 0.004), [x * 0.222, 0.345, 0.014]);                  // the cheeks holding the axle
    b.add("brass", cyl(0.011, 0.014, 32).rotateZ(HALF_PI), [x * 0.222, PRESS.PIVY, PRESS.PIVZ]);
    b.add("steel", knob(0.009, 0.008, 12).rotateZ(-x * HALF_PI), [x * 0.229, PRESS.PIVY, PRESS.PIVZ]);
    // the torsion spring round the axle beside each cheek
    const pts = []; for (let i = 0; i <= 64; i++) { const a = (i / 64) * Math.PI * 2 * 5; pts.push([x * (0.17 + (i / 64) * 0.028), PRESS.PIVY + Math.cos(a) * 0.0105, PRESS.PIVZ + Math.sin(a) * 0.0105]); }
    b.add("steel", tube(pts, 0.0017, 160, 6));
    for (const [sx, y] of [[x * 0.222, 0.012], [x * 0.222, 0.325]]) b.add("steel", screw(0.0035), [sx, y, 0.0005]);
  }
  b.add("steel", cyl(0.0058, 0.46, 24).rotateZ(HALF_PI), [0, PRESS.PIVY, PRESS.PIVZ]);         // the axle
  return b.geos();
};
// the die arm, in the arm frame (origin the axle; at angle 0 it lies down the card: −y; +z out of the card)
const armGeo = () => {
  const b = new Bag(), L = PRESS.L;
  for (const x of [-0.208, 0.208]) { b.add("brass", rbox(0.008, L + 0.03, 0.01, 0.002), [x, -L / 2, 0]); b.add("brass", cyl(0.0105, 0.01, 24).rotateZ(HALF_PI), [x, 0, 0]); }
  b.add("brass", rbox(0.424, 0.018, 0.012, 0.003), [0, -L, 0]);                                 // the cross bar carrying the die
  b.add("brass", rbox(0.33, 0.116, 0.028, 0.005), [0, -L, ZF + PAD.t + 0.014]);                 // the die block
  for (const [x, y] of [[-0.15, 0.045], [0.15, 0.045], [-0.15, -0.045], [0.15, -0.045]]) b.add("steel", screw(0.004), [x, -L + y, ZF + PAD.t + 0.028]);
  // the handle standing on the die's back, a turned stem and a ball knob
  b.add("brass", lathe([[0, 0], [0.016, 0], [0.016, 0.006], [0.008, 0.012], [0.0065, 0.05], [0.0085, 0.075], [0.0055, 0.082], [0.0055, 0.09], [0, 0.09]], 32).rotateX(HALF_PI), [0, -L, 0.006]);
  b.add("brass", ball(0.017, 32), [0, -L, 0.106]);
  return b.geos();
};
const padGeo = () => new THREE.BoxGeometry(PAD.w, PAD.h, PAD.t);

export const StampPress = ({ f }) => {
  const M = mats(), t = T();
  const G = useMemo(() => ({ fixed: fixedGeo(), bed: bedGeo(), arm: armGeo(), pad: padGeo() }), []);
  const a = armAngle(f), phi = -a;
  // the rubber die: its top stays on the block; its face is the rest plane, or — while it is squashed — exactly the card's face
  const p = G.pad.attributes.position, L = PRESS.L, zTop = ZF + PAD.t;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) - L;                                   // arm-frame y of this vertex (the mesh sits at y −L)
    if (i === 0) G.pad.userData.z0 ??= Array.from({ length: p.count }, (_, k) => p.getZ(k));
    const top = G.pad.userData.z0[i] > 0;
    p.setZ(i, top ? zTop : Math.max(ZF, (ZF - y * Math.sin(phi)) / Math.cos(phi)));
  }
  p.needsUpdate = true; G.pad.computeVertexNormals();
  const inked = f >= t.hit + 1;
  // UPGRADE: the impression goes down WET (glossy, a shade deeper) and dries over ≈ 1.3 s — a new material each render, so the look is a
  // pure function of the frame
  const wet = Math.exp(-Math.max(0, f - (t.hit + 3)) / 16);
  const inkMat = useMemo(() => { const m = M.ink.clone(); m.roughness = 0.72 - 0.5 * wet; m.color = new THREE.Color().setScalar(1 - 0.14 * wet); m.envMapIntensity = 0.6 + 1.2 * wet; return m; }, [Math.round(wet * 40)]);
  const tag = wobble(f, t.hit, 0.3, 19, 0.045);
  return (
    <group>
      {/* the marble riser on the console */}
      <mesh position={[PRESS.X, CT + 0.05, PRESS.Z - 0.045]} rotation={[0, PRESS.RY, 0]} geometry={rbox(0.62, 0.1, 0.32, 0.008)} material={M.marble} castShadow receiveShadow />
      <group position={[PRESS.X, PRESS.Y0, PRESS.Z]} rotation={[0, PRESS.RY, 0]}>
        <Meshes geos={G.fixed} mats={M} />
        {/* the key-tag on its chain at the side: it swings from the blow */}
        <mesh position={[0.255, 0.061, 0.03]} material={M.brass} castShadow><cylinderGeometry args={[0.004, 0.005, 0.062, 16]} /></mesh>
        <mesh position={[0.2775, 0.092, 0.03]} rotation={[0, 0, HALF_PI]} material={M.brass} castShadow><cylinderGeometry args={[0.003, 0.003, 0.05, 12]} /></mesh>
        <group position={[0.3, 0.092, 0.03]}>
          <mesh geometry={ball(0.0055, 16)} material={M.brass} />
          <group rotation={[tag * 0.5, 0, tag]}>
            <mesh position={[0, -0.016, 0]} material={M.steel}><cylinderGeometry args={[0.0011, 0.0011, 0.03, 8]} /></mesh>
            <mesh position={[0.0, -0.04, 0]} geometry={rbox(0.018, 0.026, 0.003, 0.001)} material={M.brassS} castShadow />
          </group>
        </group>
        <group position={[0, 0.035, 0]} rotation={[-PRESS.LEAN, 0, 0]}>
          <Meshes geos={G.bed} mats={M} />
          <mesh position={[0, CARD_Y0 + CARD.h / 2, FACE / 2]} material={[M.edge, M.edge, M.edge, M.edge, M.card, M.edge]} receiveShadow castShadow><boxGeometry args={[CARD.w, CARD.h, FACE]} /></mesh>
          {inked && <mesh position={[0.002, PRESS.PIVY - PRESS.L, FACE + 0.0006]} rotation={[0, 0, -0.012]} material={inkMat} userData={{ noShadow: true }} renderOrder={2}><planeGeometry args={[INK.w, INK.h]} /></mesh>}
          <group position={[0, PRESS.PIVY, PRESS.PIVZ]} rotation={[phi, 0, 0]}>
            <Meshes geos={G.arm} mats={M} />
            <mesh geometry={G.pad} material={M.rubber} position={[0, -L, 0]} castShadow />
          </group>
        </group>
      </group>
    </group>
  );
};
