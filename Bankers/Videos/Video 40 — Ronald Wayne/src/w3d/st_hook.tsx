// @ts-nocheck
// ★ V40 station HOOK (0 → atari's cut, origin [0,0,0]; builder A) — "THE FALLING APPLE" (Timur's pick, 2026-11-30; a nod to Apple's first
//   logo — Newton under an apple tree — but no copy of that artwork, no person):
//   "In 1976, he owned 10% of Apple. 10% of Apple is worth over $500 billion. He walked away with $800."
//   · from frame 0: an old apple tree at night (a_tree.tsx); ONE apple glows softly at the end of a limb — the crown sways, the apple trembles;
//     the camera glides toward it ("In 1976, …");
//   · "10%" (58): the stem snaps, a few leaves flutter down, the apple FALLS (real gravity, 9.81 m/s²) onto the first step of a staircase of
//     real banded $100 bundles (a_bundles.tsx) — each step rises out of the ground just as the apple comes down to it, so the apple bounces UP
//     the staircase (each bounce's apex lower than the last — it keeps only what the rising step gives it), spinning as it goes;
//   · "$500 billion." (172): the TOP block has risen — its band reads $521,000,000,000;
//   · the apple settles on the last step, then rolls slowly toward the top block … and, on "$800." (266), veers off the step's front edge, drops
//     past the top block into a small wooden crate (a_crate.tsx) and rolls to rest on its floor (lowest point checked: rest y = floor + |bottom|);
//   · EXIT (→ B's atari): one eased push into the crate's manila $800 tag — at 291 the tag fills ~60 % of the width (≈ 0.22 m, square-on; B lands on paper and pulls back).
import React, { useMemo } from "react";
import * as THREE from "three";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { ease, clamp01, Glow, Sky, rnd } from "./kit";
import { HOOK_SHIFT } from "./shift";
import { Tree, Ground, Apple, APPLE, appleGeo, appleMat, HANG, swayPt } from "./a_tree";
import { BundleBlock, Band, blockSize } from "./a_bundles";
import { Crate, CRATE, TAG_AT, TAG8 } from "./a_crate";

appleGeo();   // measures APPLE.top / APPLE.bottom from the real geometry
const G = 9.81 / 900;                                     // gravity, m per frame²
const T = () => ({ ten: wAt("10%"), b500: wAt("$500 billion."), d800: wAt("$800.") });
// ── the staircase: 7 steps (2 × 9 bundles a layer) rising 0.16 m a step, then the TOP block (3 × 9) with its band ───────────────────
export const STEP = { nx: 2, nz: 9, x0: 0.27, dx: 0.32 };
const LAYERS = [28, 43, 57, 72, 87, 102, 116];             // × 10.9 mm: 0.305 … 1.264 m
const TOPB = { nx: 3, nz: 9, layers: 142 };                // 1.548 m
const stepH = (i) => LAYERS[i] * 0.0109;
const stepX = (i) => STEP.x0 + i * STEP.dx;
const TOP_X = stepX(6) + 0.156 + 0.008 + 0.234;
export const CRATE_AT = [2.29, 0, 0.5];
// ── the apple's flight, written as contacts and ballistic arcs (each arc solved for gravity from its apex height above take-off) ────
const R0 = -APPLE.bottom;                                  // the centre's height above a surface the apple rests on
const HANG_C = [HANG[0], HANG[1] - 0.027 - APPLE.top, HANG[2]];
const HOPS = [0.62, 0.55, 0.5, 0.45, 0.4, 0.36];
const arcT = (h, dy) => { const v0 = Math.sqrt(2 * G * h); return (v0 + Math.sqrt(Math.max(0, v0 * v0 - 2 * G * dy))) / G; };
let PLAN = null;
const plan = () => {
  if (PLAN) return PLAN;
  const t = T(), segs = [];
  // the fall from the limb onto step 0
  const p0 = [HANG_C[0], HANG_C[1], HANG_C[2]], s0 = [stepX(0), stepH(0) + R0, 0.0];
  const Tf = Math.sqrt((2 * (p0[1] - s0[1])) / G);
  segs.push({ a: t.ten, T: Tf, p: p0, q: s0, v0: 0, kind: "fall" });
  let tt = t.ten + Tf, prev = s0;
  // up the steps
  HOPS.forEach((h, k) => {
    const q = [stepX(k + 1) + (rnd(k + 3) - 0.5) * 0.03, stepH(k + 1) + R0, 0.03 * (k + 1)];
    const Tk = arcT(h, q[1] - prev[1]);
    segs.push({ a: tt, T: Tk, p: prev, q, v0: Math.sqrt(2 * G * h), kind: "arc" });
    tt += Tk; prev = q;
  });
  // settling hops on the last step
  [0.12, 0.05, 0.02].forEach((h, k) => {
    const q = [prev[0] + 0.04, prev[1], prev[2] + 0.025]; const Tk = 2 * Math.sqrt((2 * h) / G);
    segs.push({ a: tt, T: Tk, p: prev, q, v0: Math.sqrt(2 * G * h), kind: "arc" }); tt += Tk; prev = q;
  });
  // the slow roll toward the top block, veering to the step's front edge (it reaches the edge as "$800." is said)
  const edgeZ = blockSize(STEP.nx, STEP.nz, 1).d / 2;
  const rollEnd = [Math.min(stepX(6) + 0.13, prev[0] + 0.12), prev[1], edgeZ + 0.004];
  const rollA = tt, rollB = t.d800 - 18;   // it leaves the edge at 248 and lands in the crate at ~263, just before "$800."
  segs.push({ a: rollA, T: rollB - rollA, p: prev, q: rollEnd, kind: "roll" });
  // off the edge: a fall with the roll's forward speed into the crate
  const vz = 0.0075, floorC = CRATE.floorTop + R0;
  const Tc = Math.sqrt((2 * (rollEnd[1] - floorC)) / G);
  const land = [rollEnd[0] + 0.01, floorC, rollEnd[2] + vz * Tc];
  segs.push({ a: rollB, T: Tc, p: rollEnd, q: land, v0: 0, kind: "fall" });
  // a small bounce on the crate floor, then a roll to rest in its middle
  const rest = [CRATE_AT[0] - 0.02, floorC, CRATE_AT[2] + 0.02];
  segs.push({ a: rollB + Tc, T: 2 * Math.sqrt((2 * 0.02) / G), p: land, q: [land[0] + 0.01, floorC, land[2] + 0.02], v0: Math.sqrt(2 * G * 0.02), kind: "arc" });
  const bEnd = segs[segs.length - 1];
  segs.push({ a: bEnd.a + bEnd.T, T: 14, p: bEnd.q, q: rest, kind: "rollstop" });
  PLAN = { segs, contacts: segs.filter((s) => s.kind !== "roll" && s.kind !== "rollstop").map((s) => s.a + s.T) };
  return PLAN;
};
/** the apple's centre and spin at frame f */
export const appleAt = (f) => {
  const t = T();
  if (f < t.ten) {
    // hanging: it sways with the crown and trembles more and more before it tears
    const hp = swayPt(HANG, f), k = 0.3 + 0.7 * ease(f, 0, t.ten);
    const sw = 0.05 * k * Math.sin(f / 4.3) + 0.03 * k * Math.sin(f / 2.1 + 1);
    return { p: [hp[0] + Math.sin(sw) * 0.06, hp[1] - 0.027 - APPLE.top, hp[2] + 0.01 * Math.sin(f / 5)], rot: [0, f * 0.004, sw] };
  }
  const { segs } = plan();
  let s = segs[segs.length - 1];
  for (const q of segs) if (f >= q.a && f < q.a + q.T) { s = q; break; }
  const u = clamp01((f - s.a) / s.T), tt = Math.min(f - s.a, s.T);
  let p;
  if (s.kind === "fall") p = [s.p[0] + (s.q[0] - s.p[0]) * u, s.p[1] - 0.5 * G * tt * tt, s.p[2] + (s.q[2] - s.p[2]) * u];
  else if (s.kind === "arc") p = [s.p[0] + (s.q[0] - s.p[0]) * u, s.p[1] + s.v0 * tt - 0.5 * G * tt * tt, s.p[2] + (s.q[2] - s.p[2]) * u];
  else if (s.kind === "roll") { const e = u * u * (3 - 2 * u); p = [s.p[0] + (s.q[0] - s.p[0]) * (0.25 * u + 0.75 * e), s.p[1], s.p[2] + (s.q[2] - s.p[2]) * (u ** 1.6)]; }
  else { const e = 1 - (1 - u) ** 3; p = [s.p[0] + (s.q[0] - s.p[0]) * e, s.p[1], s.p[2] + (s.q[2] - s.p[2]) * e]; }
  if (s.kind === "arc" && u >= 1) p = [...s.q];
  if (s.kind === "fall" && u >= 1) p = [...s.q];
  // spin: a tumble that slows bounce by bounce; rolling = distance / radius
  const sp = f - t.ten, tumble = 0.11 * sp * Math.exp(-sp / 150);
  const rot = [tumble * 0.9 + p[2] / APPLE.r, 0.3, -tumble * 0.4 - (p[0] / APPLE.r) * 0.6];
  // on a surface (rolling, resting, touching down) the apple's LOWEST point — measured on the rotated geometry — sits exactly on it
  const onSurf = s.kind === "roll" || s.kind === "rollstop" || u >= 1;
  if (onSurf) p[1] = p[1] - R0 - lowestY(rot);
  return { p, rot };
};
// the lowest point of the apple geometry turned by rot (Euler XYZ), relative to its centre
const _eu = new THREE.Euler(), _q = new THREE.Quaternion(), _w = new THREE.Vector3();
let VERTS = null;
export const lowestY = (rot) => {
  if (!VERTS) { const pa = appleGeo().attributes.position; VERTS = []; for (let i = 0; i < pa.count; i += 3) VERTS.push(new THREE.Vector3(pa.getX(i), pa.getY(i), pa.getZ(i))); }
  _q.setFromEuler(_eu.set(rot[0], rot[1], rot[2])); let m = 1;
  for (const v of VERTS) { _w.copy(v).applyQuaternion(_q); if (_w.y < m) m = _w.y; }
  return m;
};
// the steps rise out of the ground just before the apple comes down to them; the top block rises over "10% of Apple is worth"
const riseOf = (i, f) => { const { contacts } = plan(); return ease(f, contacts[i] - 26, contacts[i] - 3); };
const topRise = (f) => { const t = T(); return ease(f, t.b500 - 52, t.b500 - 2); };
// leaves that tear off with the apple and flutter down (a slow drift with a side-to-side flutter)
const FLUT = [0, 1, 2, 3, 4, 5];
const leafAt = (i, f) => {
  const t = T(), dt = f - t.ten - i * 1.5; if (dt < 0) return null;
  const y = HANG[1] + 0.03 - 0.011 * dt; if (y < 0.03) return null;
  return [HANG[0] + 0.1 * Math.sin(dt / 7 + i) + (i - 2.5) * 0.03, y, HANG[2] + 0.08 * Math.cos(dt / 9 + i * 2)];
};
const Scene = ({ f }) => {
  const a = appleAt(f);
  const am = useMemo(() => appleMat("t_apple_hero", true), []);
  const leafM = useMemo(() => new THREE.MeshStandardMaterial({ color: "#4F7D42", side: THREE.DoubleSide, roughness: 0.6 }), []);
  am.emissiveIntensity = 0.28;
  const bs = blockSize(STEP.nx, STEP.nz, 1), tr = topRise(f);
  return (
    <group>
      <Sky />
      <Ground holes={[[stepX(0) - 0.2, TOP_X + 0.3, -0.36, 0.36], [CRATE_AT[0] - 0.27, CRATE_AT[0] + 0.27, CRATE_AT[2] - 0.2, CRATE_AT[2] + 0.2]]} />
      <Tree f={f} />
      {LAYERS.map((L, i) => { const k = riseOf(i, f); return k > 0.001 && <BundleBlock key={i} nx={STEP.nx} nz={STEP.nz} layers={L} seed={i + 1} position={[stepX(i), -(stepH(i) + 0.004) * (1 - k), 0]} />; })}
      {tr > 0.001 && <group position={[TOP_X, -(TOPB.layers * 0.0109 + 0.004) * (1 - tr), 0]}>
        <BundleBlock nx={TOPB.nx} nz={TOPB.nz} layers={TOPB.layers} seed={9} />
        <Band text="$521,000,000,000" w={blockSize(3, 9, 1).w} d={bs.d} y={1.33} h={0.13} px={132} key2="top521" />
      </group>}
      <Crate position={CRATE_AT} />
      <Apple mat={am} position={a.p} rotation={a.rot} />
      <Glow position={[a.p[0], a.p[1], a.p[2] + 0.02]} size={0.42} color="#FFB27A" opacity={0.45} />
      <pointLight position={[a.p[0], a.p[1] + 0.08, a.p[2] + 0.1]} color="#FFB27A" intensity={0.55} distance={1.6} decay={2} />
      {FLUT.map((i) => { const q = leafAt(i, f); return q && <mesh key={i} position={q} rotation={[f / 6 + i, f / 9 + i * 2, f / 7]} material={leafM}><planeGeometry args={[0.05, 0.075]} /></mesh>; })}
    </group>
  );
};

// a camera pose `d` m from p, `elev`° above the ground plane, from the direction `yaw` (0 = from +z)
export const poseAt = (p, d, elev, yaw = 0) => { const e = (elev * Math.PI) / 180; return [p[0] + Math.sin(yaw) * Math.cos(e) * d, p[1] + Math.sin(e) * d, p[2] + Math.cos(yaw) * Math.cos(e) * d]; };
// makeCam adds a slow idle drift (±6 cm) to every pose: undrift(p, f) subtracts the drift the camera has at REAL frame f (exact close-ups)
export const undrift = (p, f) => [p[0] - 0.06 * Math.sin(f / 97), p[1] - 0.04 * Math.sin(f / 131 + 1), p[2] - 0.05 * Math.sin(f / 113 + 2)];
export const TAG_W = () => [CRATE_AT[0] + TAG_AT[0], CRATE_AT[1] + TAG_AT[1], CRATE_AT[2] + TAG_AT[2]];
const shots = () => {
  const end = WIN().hook.end, tag = TAG_W();
  return [
    // "In 1976," — the tree at night, the one glowing apple at the end of its limb; already gliding toward it
    { a: -40, b: -40, pos: [-0.35, 2.75, 3.9], target: [-0.25, 2.95, -0.3], fov: 38 },
    // "… he owned 10% of Apple." — one glide in toward the apple, framed with the fall path below it (the tear and the drop stay in frame)
    { a: -40, b: 58, pos: [0.82, 2.75, 3.05], target: [HANG[0] + 0.06, HANG[1] - 0.72, 0], fov: 38 },
    // the fall, followed down (no whip: the camera starts down just before the tear and takes 46 f while the apple drops in ~22)
    { a: 58, b: 100, pos: [0.88, 1.5, 3.15], target: [0.42, 0.75, 0], fov: 38 },
    // "10% of Apple is worth over $500 billion." — one long truck along the rising staircase to the top block (its band lands on the word)
    { a: 86, b: 186, pos: [2.2, 1.7, 4.2], target: [2.15, 0.95, 0], fov: 38 },
    // a slow crane down to the crate and its tag while the apple settles and rolls along the last step (it leaves the top of frame ~238
    // and drops back INTO this framing, into the crate, at ~258)
    { a: 210, b: 256, pos: [2.43, 0.62, 1.62], target: [2.36, 0.33, 0.58], fov: 44 },
    // "… with $800." — one eased push (39 f) into the crate's $800 tag as the apple drops in (exact at the cut; the tag ≈ 60 % of the width)
    { a: 252, b: end, pos: undrift([tag[0], tag[1] + 0.02, tag[2] + 0.22], end + HOOK_SHIFT), target: [tag[0], tag[1], tag[2]], fov: 40 },
  ];
};
const sfx = () => {
  const t = T(), { contacts } = plan(), n = contacts.length;
  const out = [cueAt("flick", t.ten, 12, 0.3), { ...cueAt("ov_paper_flutter", t.ten + 2, 26, 0.12), fade: 8 }];
  // a soft thud on each bounce on the steps, quieter each time; a wooden knock as it lands in the crate; a tiny tap on its last bounce
  for (let i = 0; i < n - 2; i++) out.push(cueAt("thud", Math.round(contacts[i]), 16, Math.max(0.08, 0.3 - 0.024 * i)));
  out.push(cueAt("gavel", Math.round(contacts[n - 2]), 20, 0.26), cueAt("thud", Math.round(contacts[n - 1]), 12, 0.08));
  return out;
};
const W0 = () => WIN().hook;
export const ST = { id: "hook", origin: [0, 0, 0], get from() { return 0; }, get to() { return W0().end + 8; },
  light: { target: [1.0, 1.2, 0.0], shadowBox: 4.5, keyI: 1.9, fillI: 0.42, rimI: 1.7, key: [-6, 11, 8] }, shots, Scene, sfx };
// for the checks: the frames the apple touches down, and its rest pose
export const HOOK_DEBUG = () => ({ contacts: plan().contacts, rest: appleAt(299).p, restLow: appleAt(299).p[1] + lowestY(appleAt(299).rot), stepLow: appleAt(240).p[1] + lowestY(appleAt(240).rot), R0, floorTop: CRATE.floorTop, segs: plan().segs.map((s) => [s.kind, +s.a.toFixed(1), +s.T.toFixed(1)]) });
