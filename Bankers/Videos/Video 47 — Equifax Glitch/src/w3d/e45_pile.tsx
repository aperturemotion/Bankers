// @ts-nocheck
// ★ V45 builder E — THE PILE (lesson, part 1): "A fortune like this isn't a pile of cash."
//   A three-level pile of banded SLABS on a navy-marble plinth with a brass gallery. Each slab is a real composite, 0.30 × 0.20 × 0.05 m:
//   six banded stacks of $100 notes (2 × 3, the real scan) lying on a stack of share certificates, two mustard currency bands round both.
//   Cash side up, the pile reads as cash. ON "isn't" every visible slab FLIPS in a travelling diagonal wave: it rocks back on its long
//   edge (the wind-up), tips over that edge, leaves the pile for the middle of the half-turn, comes down on its other edge and rocks to
//   rest with a small overshoot — certificate side up. Its pose is (angle a, lift): lift = c(a) + hop, where c(a) is exactly the height
//   at which the slab's lowest corner touches what it lies on, so it can never sink into the pile (checked numerically in pileCheck()).
//   The slabs the upper levels cover lie certificate side up from the start (seen only while the slab above them is in the air).
//   Three loose top sheets lift on the air of their slab's landing and settle a little askew.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { rnd, smoother, clamp01 } from "./kit";
import { anticipate, bevelBox } from "./mx";
import { certTex45 } from "./p45_cert";
import { CertSheet45, brass, LOOK } from "./p45_props";
import { cashFaceTex, slabSideTex, bandTex, benchTex } from "./e45_tex";

export const SLAB = { w: 0.3, d: 0.2, h: 0.05, r: 0.004, px: 0.31, pz: 0.21 };
export const ROWS = 5;                                           // upgrade round: five rows deep, four levels — the pile fills the 9:16 frame
export const PLINTH = { w: 1.08, d: ROWS * 0.21 + 0.14, h: 0.44 };          // the pile's plinth (its top carries a 6-mm brass tray plate)
export const TOP = PLINTH.h + 0.006;                          // where level 1 lies
export const FLIGHT = 17;                                      // frames of one slab's flip (wind-up 28 %, the half-turn, landing)
const HOP = 0.05;

// the cells: level L (0…3), col c (0…2 along x), row r (0…4, row 0 nearest the lens at +z). A stepped ridge: a full base level, a full
// level on it, then three rows, then one — every level's uncovered rows FLIP (15 slabs); the covered ones lie certificate side up.
const cellPos = (L, c, r) => [(c - 1) * SLAB.px, TOP + SLAB.h / 2 + L * SLAB.h, ((ROWS - 1) / 2 - r) * SLAB.pz];
const STEP = 2.7;                                               // frames between neighbours of the diagonal wave
export const SLABS = (() => {
  const out = [];
  for (let c = 0; c < 3; c++) for (let r = 0; r < ROWS; r++) out.push({ L: 0, c, r, flips: false });
  for (let c = 0; c < 3; c++) for (let r = 0; r < ROWS; r++) out.push({ L: 1, c, r, flips: r === 0 || r === ROWS - 1 });
  for (let c = 0; c < 3; c++) for (let r = 1; r < ROWS - 1; r++) out.push({ L: 2, c, r, flips: r === 1 || r === ROWS - 2 });
  for (let c = 0; c < 3; c++) out.push({ L: 3, c, r: 2, flips: true });
  return out.map((s, i) => {
    const k = rnd(i * 7.7 + 3);
    // the wave runs diagonally from the near-left corner to the far-right one (c + r), a hair of jitter
    return { ...s, i, p: cellPos(s.L, s.c, s.r), co: ["1,1,0", "2,2,3", "1,0,4", "0,1,2"].includes(`${s.L},${s.c},${s.r}`) ? "tesla" : "spacex", delay: (s.c + s.r) * STEP + k * 0.9, yaw: (rnd(i * 3.3 + 1) - 0.5) * 0.02 };
  });
})();
export const LAST_LAND = Math.max(...SLABS.filter((s) => s.flips).map((s) => s.delay)) + FLIGHT;   // frames after the wave starts
/** the lowest corner's drop below the slab's centre at angle a — and so the lift at which it touches what it lies on */
export const contactLift = (a) => (SLAB.d / 2) * Math.abs(Math.sin(a)) + (SLAB.h / 2) * Math.abs(Math.cos(a)) - SLAB.h / 2;
/** a slab's pose at wave-frame t (frames since the wave began): angle about its long axis, lift of its centre */
export const slabPose = (s, t) => {
  if (!s.flips) return { a: Math.PI, lift: 0 };
  const u = t - s.delay;
  if (u <= 0) return { a: 0, lift: 0 };
  const k = anticipate(u, 0, FLIGHT, 0.028, 0.03);
  const a = Math.PI * k;
  const w = 0.28 * FLIGHT, air = clamp01((u - w) / (FLIGHT - w));
  const hop = HOP * Math.pow(Math.sin(Math.PI * smoother(air)), 2);
  return { a, lift: contactLift(a) + hop };
};
/** numerical proof (run by the station's check script): no slab ever dips under its support, and no flying slab leaves its own cell */
export const pileCheck = () => {
  let minGap = 1e9, maxExt = 0, maxStep = 0;
  for (const s of SLABS) if (s.flips) {
    let pa = 0;
    for (let t = 0; t < LAST_LAND + 40; t += 0.25) {
      const { a, lift } = slabPose(s, t);
      const low = lift - ((SLAB.d / 2) * Math.abs(Math.sin(a)) + (SLAB.h / 2) * Math.abs(Math.cos(a))) + SLAB.h / 2;
      minGap = Math.min(minGap, low);
      maxExt = Math.max(maxExt, SLAB.d * Math.abs(Math.cos(a)) + SLAB.h * Math.abs(Math.sin(a)));
      maxStep = Math.max(maxStep, Math.abs(a - pa) * 4); pa = a;
    }
  }
  return { minGap, maxExt, cell: SLAB.pz, maxDegPerFrame: (maxStep * 180) / Math.PI };
};

// ── geometry and materials ───────────────────────────────────────────────────────────────────────────────────────────────
let RES = null;
const res = () => {
  if (RES) return RES;
  const g = new RoundedBoxGeometry(SLAB.w, SLAB.h, SLAB.d, 3, SLAB.r);
  // UVs by face group (px, nx, py, ny, pz, nz), from the positions: the prints read upright from the lens side (+z) when their face is up
  const p = g.attributes.position, uv = g.attributes.uv;
  for (const gr of g.groups) for (let i = gr.start; i < gr.start + gr.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), m = gr.materialIndex;
    if (m === 2) uv.setXY(i, x / SLAB.w + 0.5, 0.5 - z / SLAB.d);
    else if (m === 3) uv.setXY(i, x / SLAB.w + 0.5, 0.5 + z / SLAB.d);
    else if (m >= 4) uv.setXY(i, x / SLAB.w + 0.5, y / SLAB.h + 0.5);
    else uv.setXY(i, z / SLAB.d + 0.5, y / SLAB.h + 0.5);
  }
  uv.needsUpdate = true;
  const sideL = new THREE.MeshStandardMaterial({ map: slabSideTex(true), roughness: 0.88 });
  const sideS = new THREE.MeshStandardMaterial({ map: slabSideTex(false), roughness: 0.88 });
  const cash = new THREE.MeshStandardMaterial({ map: cashFaceTex(), roughness: 0.72, metalness: 0 });
  const cert = (co) => new THREE.MeshStandardMaterial({ map: certTex45(co), roughness: 0.78, metalness: 0 });
  const cs = cert("spacex"), ct = cert("tesla");
  const body = (co) => [sideS, sideS, cash, co === "tesla" ? ct : cs, sideL, sideL];
  // the band: a paper loop round the slab's short section, 1.5 mm proud, 34 mm wide
  const bt = bandTex(); bt.wrapS = bt.wrapT = THREE.RepeatWrapping;
  const bandFace = new THREE.MeshStandardMaterial({ map: bt, roughness: 0.5, metalness: 0.25 });
  const bandRim = new THREE.MeshStandardMaterial({ color: "#B88A34", roughness: 0.6, metalness: 0.2 });
  const bg = new THREE.BoxGeometry(0.034, SLAB.h + 0.003, SLAB.d + 0.003);
  // the band's print runs ROUND the slab: u along z on the top/bottom faces, along y on the front/back faces
  const bp = bg.attributes.position, bu = bg.attributes.uv, bn = bg.attributes.normal;
  for (let i = 0; i < bp.count; i++) {
    const nx = Math.abs(bn.getX(i)), ny = Math.abs(bn.getY(i));
    if (nx > 0.5) continue;
    if (ny > 0.5) bu.setXY(i, bp.getZ(i) / 0.11, bp.getX(i) / 0.034 + 0.5); else bu.setXY(i, bp.getY(i) / 0.11 + 0.3, bp.getX(i) / 0.034 + 0.5);
  }
  RES = { g, body: { spacex: body("spacex"), tesla: body("tesla") }, bg, band: [bandRim, bandRim, bandFace, bandFace, bandFace, bandFace] };
  return RES;
};
const Slab = ({ s, t }) => {
  const R = res(), { a, lift } = slabPose(s, t);
  // a NEW matrix every render (R3F diffs props by reference: a memoised matrix mutated in place froze V41's blocks in the MP4)
  const m = new THREE.Matrix4().compose(new THREE.Vector3(s.p[0], s.p[1] + lift, s.p[2]),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(a, s.flips ? s.yaw : 0, 0, "YXZ")), new THREE.Vector3(1, 1, 1));
  return (
    <group matrixAutoUpdate={false} matrix={m}>
      <mesh geometry={R.g} material={R.body[s.co]} castShadow receiveShadow />
      <mesh geometry={R.bg} material={R.band} position={[-0.118, 0, 0]} castShadow receiveShadow />
      <mesh geometry={R.bg} material={R.band} position={[0.118, 0, 0]} castShadow receiveShadow />
      {s.sheet && <LooseSheet s={s} t={t} />}
    </group>
  );
};
// a loose top sheet of the certificate side: it rides the slab through the flip (2 mm off the face), lifts on the landing's air and
// settles askew. In the slab's own frame the certificate face looks down (−y) until the flip: the sheet is placed under it, turned over.
const LooseSheet = ({ s, t }) => {
  // it is thrown up by the landing (fast), hangs, and comes down slower on its own air, rocking — then lies askew ON its slab
  const u = clamp01((t - s.delay - FLIGHT + 1) / 24), k = s.sheet, e = smoother(u);
  const rise = 1 - Math.pow(1 - clamp01(u / 0.3), 2), fall = smoother(clamp01((u - 0.3) / 0.7));
  const up = 0.004 + k.h * rise * (1 - fall);
  const rock = Math.sin(3 * Math.PI * u) * (1 - u) * (1 - u), tilt = k.tilt * rock;
  return (
    <group position={[k.dx * e + 0.012 * rock, -(SLAB.h / 2 + up), k.dz * e]} rotation={[tilt, k.yaw * e, tilt * 0.6]}>
      <CertSheet45 co={s.co} rotation={[Math.PI, 0, 0]} />
    </group>
  );
};
// six loose sheets, on slabs of the wave's first half (so each has settled before the camera leaves the pile). A sheet on a terrace
// settles toward the terrace's open side (dz), turned ≤ 0.12 rad: its back corner stays 18 mm clear of the slab one level up behind it.
[["1,0,0", { h: 0.085, yaw: 0.12, dx: 0.012, dz: 0.03, tilt: 0.2 }], ["1,2,0", { h: 0.06, yaw: -0.1, dx: -0.012, dz: 0.026, tilt: -0.15 }],
 ["2,1,1", { h: 0.1, yaw: 0.11, dx: 0.01, dz: 0.03, tilt: 0.22 }], ["3,0,2", { h: 0.075, yaw: -0.17, dx: 0.014, dz: -0.012, tilt: 0.16 }],
 ["3,2,2", { h: 0.11, yaw: 0.15, dx: -0.014, dz: 0.01, tilt: -0.2 }], ["2,0,3", { h: 0.065, yaw: -0.12, dx: 0.012, dz: -0.03, tilt: 0.14 }]]
  .forEach(([key, k]) => { const s = SLABS.find((q) => `${q.L},${q.c},${q.r}` === key); if (s && s.flips) s.sheet = k; });

// ── the plinth: navy marble, a recessed kick, brass bands, a brass tray plate with a low gallery rail on turned posts ───────
const Plinth = () => {
  const M = useMemo(() => {
    const t = benchTex().clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1.4, 0.6); t.needsUpdate = true;
    return {
      stone: new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.24, clearcoat: 0.7, clearcoatRoughness: 0.1 }),
      kick: new THREE.MeshStandardMaterial({ color: "#050A14", roughness: 0.6 }),
      felt: new THREE.MeshStandardMaterial({ color: "#0B2A5C", roughness: 0.95 }),
    };
  }, []);
  const B = brass(0.3), W = PLINTH.w, D = PLINTH.d, H = PLINTH.h;
  const posts = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) posts.push([sx * (W / 2 - 0.03), sz * (D / 2 - 0.03)]);
  for (const sx of [-1, 1]) for (const kz of [-0.5, 0, 0.5]) posts.push([sx * (W / 2 - 0.03), kz * (D / 2 - 0.03)]);
  posts.push([0, -(D / 2 - 0.03)]);
  const post = useMemo(() => new THREE.LatheGeometry([[0, 0], [0.011, 0], [0.011, 0.004], [0.006, 0.008], [0.0075, 0.02], [0.005, 0.03], [0.008, 0.036], [0.008, 0.04], [0, 0.04]].map(([r, y]) => new THREE.Vector2(r, y)), 24), []);
  const ball = useMemo(() => new THREE.SphereGeometry(0.0085, 24, 16), []);
  return (
    <group>
      <mesh geometry={bevelBox(W - 0.08, 0.06, D - 0.08, 0.004)} material={M.kick} position={[0, 0.03, 0]} />
      <mesh geometry={bevelBox(W, H - 0.075, D, 0.008)} material={M.stone} position={[0, 0.06 + (H - 0.075) / 2, 0]} castShadow receiveShadow />
      <mesh geometry={bevelBox(W + 0.014, 0.018, D + 0.014, 0.005)} material={B} position={[0, 0.075, 0]} castShadow />
      <mesh geometry={bevelBox(W + 0.02, 0.022, D + 0.02, 0.006)} material={B} position={[0, H - 0.02, 0]} castShadow receiveShadow />
      {/* the tray: a brass plate with a blue baize field (the slabs lie on the baize) */}
      <mesh geometry={bevelBox(W - 0.02, 0.012, D - 0.02, 0.004)} material={B} position={[0, H - 0.003, 0]} receiveShadow />
      <mesh geometry={bevelBox(W - 0.1, 0.006, D - 0.1, 0.002)} material={M.felt} position={[0, H + 0.003, 0]} receiveShadow />
      {/* the gallery: a 6-mm rail 40 mm up on turned posts, open at the front (toward the lens) */}
      {posts.map(([x, z], i) => <group key={i} position={[x, H + 0.003, z]}><mesh geometry={post} material={B} castShadow /><mesh geometry={ball} material={B} position={[0, 0.046, 0]} castShadow /></group>)}
      {[-1, 1].map((sx) => <mesh key={sx} position={[sx * (W / 2 - 0.03), H + 0.043, 0]} rotation={[Math.PI / 2, 0, 0]} material={B} castShadow><cylinderGeometry args={[0.003, 0.003, D - 0.06, 16]} /></mesh>)}
      <mesh position={[0, H + 0.043, -(D / 2 - 0.03)]} rotation={[0, 0, Math.PI / 2]} material={B} castShadow><cylinderGeometry args={[0.003, 0.003, W - 0.06, 16]} /></mesh>
    </group>
  );
};
/** <Pile t /> — t = frames since the wave began (negative before it) */
export const Pile = ({ t }) => (
  <group>
    <Plinth />
    {SLABS.map((s) => <Slab key={s.i} s={s} t={t} />)}
  </group>
);
