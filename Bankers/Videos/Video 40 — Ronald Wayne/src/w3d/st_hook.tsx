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
import { Tree, Ground, HANG, swayPt, leafTex } from "./a_tree";
import { LogoApple, logoAppleGeo, logoAppleMat, LOGO, LEAF_AT } from "./a_logoapple";
import { Orchard } from "./a_orchard";
import { BundleBlock, Band, blockSize } from "./a_bundles";
import { Crate, CRATE, TAG_AT, TAG8 } from "./a_crate";
import { Reader, RD, placeReader, crownAt } from "./a_reader";

logoAppleGeo();   // measures LOGO.top / LOGO.bottom from the real geometry
const G = 9.81 / 900;                                     // gravity, m per frame²
const T = () => ({ ten: wAt("10%"), b500: wAt("$500 billion."), d800: wAt("$800.") });
// ── the staircase: 5 steps (2 × 9 bundles a layer) rising 0.22 m a step, then the TOP block (3 × 9) with its band ──────────────────
export const STEP = { nx: 2, nz: 9 };
const LAYERS = [48, 68, 88, 108];                          // × 10.9 mm: 0.523 … 1.177 m (rev 3: four steps — his head is the first bounce)
const TOPB = { nx: 3, nz: 9, layers: 142 };                // 1.548 m
const stepH = (i) => LAYERS[i] * 0.0109;
const X0 = 0.74, DX = 0.33;                                  // the steps' centres: the apple's x at each contact (so the steps sit under it)
const stepX = (i) => X0 + i * DX;
const LAST = LAYERS.length - 1;
const TOP_X = stepX(LAST) + 0.156 + 0.01 + 0.234;
const EDGE_Z = blockSize(STEP.nx, STEP.nz, 1).d / 2;        // the steps' front face (z)
export const CRATE_AT = [stepX(LAST) + 0.12, 0, 0.53];   // (its back wall clears the falling apple by ~1 cm; the apple lands ~4 cm inside it)
// ── the apple's flight (Timur: "smoothen the animation of the bouncing") ───────────────────────────────────────────────────────────
//   · VERTICAL: real ballistics — the fall from the limb, four calm bounces up the rising steps (apex heights falling 0.7 → 0.45 m), three
//     settling hops on the last step (0.15, 0.06, 0.02 m), then rolling; the rise off the edge and the fall into the crate.
//   · HORIZONTAL: ONE smooth curve (a monotone cubic through the contact points: continuous velocity, no stalls, no jumps) from the tear
//     to the edge of the last step, then on with the same velocity into the crate.
//   · SPIN: a continuous rotation whose rate changes only at contacts (friction pulls it toward rolling), and = speed / radius while it rolls.
const R0 = () => -LOGO.bottom;
const HOPS = [0.2, 0.6, 0.52, 0.45], SETTLE = [0.15, 0.06, 0.02];   // HOPS[0]: off his head, forward and lower
const arcT = (h, dy) => { const v0 = Math.sqrt(2 * G * h); return (v0 + Math.sqrt(Math.max(0, v0 * v0 - 2 * G * dy))) / G; };
// a monotone cubic (Fritsch–Carlson) through knots [[t, x]], with given end slopes; beyond the last knot it continues straight
const pchip = (K, s0, s1) => {
  const n = K.length, d = [], m = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) d.push((K[i + 1][1] - K[i][1]) / (K[i + 1][0] - K[i][0]));
  m[0] = s0; m[n - 1] = s1;
  for (let i = 1; i < n - 1; i++) { if (d[i - 1] * d[i] <= 0) m[i] = 0; else { const w1 = 2 * (K[i + 1][0] - K[i][0]) + (K[i][0] - K[i - 1][0]), w2 = (K[i + 1][0] - K[i][0]) + 2 * (K[i][0] - K[i - 1][0]); m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]); } }
  return (t) => {
    if (t <= K[0][0]) return K[0][1] + s0 * (t - K[0][0]);
    if (t >= K[n - 1][0]) return K[n - 1][1] + s1 * (t - K[n - 1][0]);
    let i = 0; while (t > K[i + 1][0]) i++;
    const h = K[i + 1][0] - K[i][0], u = (t - K[i][0]) / h, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * K[i][1] + (u3 - 2 * u2 + u) * h * m[i] + (-2 * u3 + 3 * u2) * K[i + 1][1] + (u3 - u2) * h * m[i + 1];
  };
};
let PLAN = null;
const plan = () => {
  if (PLAN) return PLAN;
  const t = T(), r0 = R0(), H0 = swayPt(HANG, t.ten), y0 = H0[1] - 0.004 - LOGO.top;   // rev 3b: the fall starts where the SWAYED apple hangs at the tear (it jumped ~6 mm sideways at 58)
  // the vertical schedule: contacts and their arcs
  const ys = [], contacts = [];
  // (rev 3) the first contact is the reader's crown: place him so the top of his head is under the apple, and find the frame it lands
  let tc = t.ten + 20, crown = null;
  for (let it = 0; it < 3; it++) { placeReader([H0[0], H0[2]], tc); crown = crownAt(tc); tc = t.ten + Math.sqrt((2 * (y0 - crown.y - r0)) / G); }
  RD.hit = tc; RD.crown = crown;
  const y1 = crown.y + r0, Tf = Math.sqrt((2 * (y0 - y1)) / G);
  ys.push({ a: t.ten, T: Tf, y0, v0: 0 }); let tt = t.ten + Tf, yc = y1; contacts.push(tt);
  HOPS.forEach((h, k) => { const yn = stepH(k) + r0, Tk = arcT(h, yn - yc); ys.push({ a: tt, T: Tk, y0: yc, v0: Math.sqrt(2 * G * h) }); tt += Tk; yc = yn; contacts.push(tt); });
  SETTLE.forEach((h) => { const Tk = 2 * Math.sqrt((2 * h) / G); ys.push({ a: tt, T: Tk, y0: yc, v0: Math.sqrt(2 * G * h) }); tt += Tk; contacts.push(tt); });
  const rollA = tt, rollB = t.d800 - 18;                   // it rolls to the edge and leaves it at 248 (in the crate at ~263, before "$800.")
  const stepTop = yc, floorC = CRATE.floorTop + r0, Tc = Math.sqrt((2 * (stepTop - floorC)) / G);
  // the horizontal curves (x along the staircase, z toward the steps' front edge)
  const xs = [[t.ten, H0[0]], [contacts[0], crown.x], ...contacts.slice(1, 5).map((c, k) => [c, stepX(k)]), [contacts[7], stepX(LAST) + 0.05], [rollB, stepX(LAST) + 0.12]];
  const zs = [[t.ten, H0[2]], [contacts[0], crown.z], [contacts[4], 0.06], [rollA, 0.1], [rollB - 26, 0.16], [rollB, EDGE_Z + 0.004]];
  const fx = pchip(xs, 0, 0.0012), fz = pchip(zs, 0, 0.0085);
  PLAN = { ys, contacts, rollA, rollB, stepTop, floorC, Tc, fx, fz, landT: rollB + Tc };
  // the spin, integrated once frame by frame (quaternions), its rate changing only at contacts
  const Q = {}, q = new THREE.Quaternion(), dq = new THREE.Quaternion(), ax = new THREE.Vector3();
  let w = 0.06, wAxis = new THREE.Vector3(0.3, 0.2, -1).normalize();
  { const sw0 = hangSwing(t.ten); q.setFromEuler(new THREE.Euler(0, 0, sw0)); }
  for (let f = t.ten; f <= 320; f++) {
    const vx = fx(f + 0.5) - fx(f - 0.5), vz = (f > rollB + Tc ? 0 : fz(f + 0.5) - fz(f - 0.5)), sp = Math.hypot(vx, vz);
    const rolling = (f >= rollA && f < rollB) || f >= PLAN.landT;
    if (contacts.some((c) => c > f - 1 && c <= f) || rolling) {
      const roll = sp / Math.max(0.03, LOGO.sx), rollAxis = sp > 1e-5 ? new THREE.Vector3(vz, 0, -vx).normalize() : wAxis;
      const k = rolling ? 0.25 : 0.5; w = w * (1 - k) + roll * k; wAxis.lerp(rollAxis, k).normalize();
    }
    if (f > PLAN.landT + 3) w *= 0.86;                      // it comes to rest in the crate
    Q[f] = q.clone(); dq.setFromAxisAngle(wAxis, w); q.premultiply(dq);
  }
  PLAN.Q = Q;
  return PLAN;
};
// the lowest point of the hero apple (body + leaf) turned by a quaternion, relative to its centre — so it rests exactly ON a surface
const _w = new THREE.Vector3(), UPRIGHT = new THREE.Quaternion();
export const hangSwing = (f) => { const k = 0.3 + 0.7 * ease(f, 0, T().ten); return 0.05 * k * Math.sin(f / 4.3) + 0.03 * k * Math.sin(f / 2.1 + 1); };
let VERTS = null;
export const lowestQ = (q) => {
  if (!VERTS) { const pa = logoAppleGeo().attributes.position; VERTS = []; for (let i = 0; i < pa.count; i += 4) VERTS.push(new THREE.Vector3(pa.getX(i), pa.getY(i), pa.getZ(i))); }
  let m = 1; for (const v of VERTS) { _w.copy(v).applyQuaternion(q); if (_w.y < m) m = _w.y; } return m;
};
/** the apple's centre and orientation at frame f */
export const appleAt = (f) => {
  const t = T();
  if (f < t.ten) {
    // hanging from its twig: it sways with the crown and trembles more and more before it tears
    const hp = swayPt(HANG, f), sw = hangSwing(f);
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.0, sw));
    return { p: [hp[0], hp[1] - 0.004 - LOGO.top, hp[2]], q };
  }
  const P = plan(), x = P.fx(f), z = P.fz(f);
  const fi = Math.max(t.ten, Math.min(320, Math.floor(f))), q = (P.Q[fi] ?? new THREE.Quaternion()).clone();
  let y;
  // the centre's height for an upright apple, then corrected by how low the TURNED apple reaches (continuous: at every contact, while
  // rolling and at rest its lowest point sits exactly on the surface)
  if (f < P.rollA) { let s = P.ys[P.ys.length - 1]; for (const a of P.ys) if (f >= a.a && f < a.a + a.T) { s = a; break; } const tt = Math.min(f - s.a, s.T); y = s.y0 + s.v0 * tt - 0.5 * G * tt * tt; }
  else if (f < P.rollB) y = P.stepTop;
  else if (f < P.landT) { const tt = f - P.rollB; y = P.stepTop - 0.5 * G * tt * tt; }
  else y = P.floorC;
  y += -R0() - lowestQ(q);   // centre = surface + |lowest point of the turned apple| (upright that is R0)
  // after landing it rolls a little and stops in the crate's middle
  let px = x, pz = z;
  if (f >= P.landT) { const u = 1 - Math.exp(-(f - P.landT) / 6); const lx = P.fx(P.landT), lz = P.fz(P.landT); px = lx + (CRATE_AT[0] - 0.03 - lx) * u; pz = lz + (CRATE_AT[2] - lz) * u; }
  return { p: [px, y, pz], q };
};
// the steps rise out of the ground (a long, soft ease) just before the apple comes down to them; the top block rises over "… is worth"
const riseOf = (i, f) => { if (i === 0) return ease(f, 22, 56); const c = plan().contacts[i + 1]; return ease(f, c - 40, c - 4); };   // the first step is up by "10%" (in frame with him)
const topRise = (f) => { const t = T(); return ease(f, t.b500 - 56, t.b500 - 2); };
// leaves that tear off with the apple and flutter down
const FLUT = [0, 1, 2, 3, 4, 5];
const leafAt = (i, f) => {
  const t = T(), dt = f - t.ten - i * 1.5; if (dt < 0) return null;
  const y = HANG[1] + 0.03 - 0.011 * dt; if (y < 0.03) return null;
  return [HANG[0] + 0.1 * Math.sin(dt / 7 + i) + (i - 2.5) * 0.03, y, HANG[2] + 0.08 * Math.cos(dt / 9 + i * 2)];
};
const Scene = ({ f }) => {
  plan();   // (places the reader and sets his hit frame)
  const a = appleAt(f);
  const am = useMemo(logoAppleMat, []);
  const leafM = useMemo(() => new THREE.MeshStandardMaterial({ map: leafTex(), alphaTest: 0.5, color: "#C8DCC0", side: THREE.DoubleSide, roughness: 0.6 }), []);
  const bs = blockSize(STEP.nx, STEP.nz, 1), tr = topRise(f);
  return (
    <group>
      <Sky zenith="#020C1E" mid="#06224A" horizon="#2F5E9C" />
      <Orchard />
      <Ground holes={[[stepX(0) - 0.2, TOP_X + 0.3, -0.36, 0.36], [0.02, 0.82, -0.12, 1.18], [CRATE_AT[0] - 0.27, CRATE_AT[0] + 0.27, CRATE_AT[2] - 0.2, CRATE_AT[2] + 0.2]]} />
      <Tree f={f} />
      <Reader f={f} />
      {LAYERS.map((L, i) => { const k = riseOf(i, f); return k > 0.001 && <BundleBlock key={i} nx={STEP.nx} nz={STEP.nz} layers={L} seed={i + 1} position={[stepX(i), -(stepH(i) + 0.004) * (1 - k), 0]} />; })}
      {tr > 0.001 && <group position={[TOP_X, -(TOPB.layers * 0.0109 + 0.004) * (1 - tr), 0]}>
        <BundleBlock nx={TOPB.nx} nz={TOPB.nz} layers={TOPB.layers} seed={9} />
        <Band text="$521,000,000,000" w={blockSize(3, 9, 1).w} d={bs.d} y={1.33} h={0.13} px={132} key2="top521" />
      </group>}
      <Crate position={CRATE_AT} />
      <LogoApple mat={am} position={a.p} quaternion={a.q} />
      {f < T().ten + 8 && <Glow position={[a.p[0], a.p[1], a.p[2] - 0.03]} size={0.36} color="#FFF0D8" opacity={0.2 * (1 - ease(f, T().ten, T().ten + 8))} />}
      <pointLight position={[a.p[0], a.p[1] + 0.06, a.p[2] + 0.18]} color="#FFF2E0" intensity={0.3 - 0.18 * ease(f, T().ten, T().ten + 8)} distance={1.4} decay={2} />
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
  const end = WIN().hook.end, tag = TAG_W(), c4 = stepX(LAST);
  return [
    // "In 1976," — frame 0: close, low, three-quarter on the glowing logo-apple hanging from its limb (≈ 40 % of the frame's width; the
    // bite and the leaf toward the lens), the orchard soft behind it — already moving
    { a: -6, b: -6, pos: [HANG[0] + 0.16, HANG[1] - 0.2, HANG[2] + 0.8], target: [HANG[0] + 0.012, HANG[1] - 0.052, HANG[2]], fov: 34 },
    // "… he owned 10% of Apple." — ONE slow pull-back through the line: by "10%" the limb, the apple (≥ 90 px) and the fall path below it are
    // framed for the tear
    { a: -6, b: 84, pos: [1.02, 1.97, 4.6], target: [0.45, 0.72, 0.25], fov: 46 },
    // rev 3b (Timur, 2026-12-01: "when the apple bounces at the money, make a more zoomed in camera … the apple is in the center of
    // attention … really smooth, no fast movements"): from the head hit ONE slow eased glide in and along the staircase, its aim keyed to the
    // apple's measured path (x 0.40 at 80 → 1.45 at 128, y 0.8–1.45), so the bouncing apple stays near the centre at ~2 m (was ~4.4 m) …
    // (short overlapping shots whose aims sit on a SMOOTHED apple path — its progress up the steps, not its bounces — at ~1.5 m)
    ...[[72, 100, 0.94, 1.0], [86, 116, 1.21, 1.1], [102, 132, 1.52, 1.24], [118, 148, 1.75, 1.3]].map(([a, b, x, y]) => ({ a, b, pos: [x + 0.18, y + 0.34, 1.5], target: [x, y + 0.04, 0.04], fov: 36 })),
    // … then easing back a little as it settles on the last step, so the top block's whole $521,000,000,000 band reads on "$500 billion." (172)
    { a: 140, b: 176, pos: [2.22, 1.68, 2.0], target: [2.03, 1.36, 0.1], fov: 36 },
    // a slow crane down to the crate and its tag while the apple settles and rolls along the last step (it leaves the top of frame and
    // drops back INTO this framing, into the crate, at ~258)
    { a: 176, b: 256, pos: [CRATE_AT[0] + 0.14, 0.62, CRATE_AT[2] + 1.02], target: [CRATE_AT[0] + 0.07, 0.33, CRATE_AT[2] - 0.02], fov: 44 },   // rev 3b: 80 f (was 46) — it now starts closer
    // "… with $800." — one eased push (39 f) into the crate's $800 tag as the apple drops in (exact at the cut; the tag ≈ 60 % of the width)
    { a: 252, b: end, pos: undrift([tag[0], tag[1] + 0.02, tag[2] + 0.22], end + HOOK_SHIFT), target: [tag[0], tag[1], tag[2]], fov: 40 },
  ];
};
const sfx = () => {
  const t = T(), P = plan(), c = P.contacts;
  const out = [cueAt("flick", t.ten, 12, 0.3), { ...cueAt("ov_paper_flutter", t.ten + 2, 26, 0.12), fade: 8 }];
  // a soft thud on each bounce, quieter each time (the settling hops quietest); a wooden knock as it lands in the crate
  c.forEach((f, i) => out.push(cueAt("thud", Math.round(f), 14, Math.max(0.06, 0.3 - 0.03 * i))));
  out.push(cueAt("gavel", Math.round(P.landT), 20, 0.26));
  return out;
};
const W0 = () => WIN().hook;
export const ST = { id: "hook", origin: [0, 0, 0], get from() { return 0; }, get to() { return W0().end + 8; },
  light: { target: [0.9, 1.2, 0.0], shadowBox: 4.5, keyI: 1.9, fillI: 0.42, rimI: 1.7, key: [-6, 11, 8] }, shots, Scene, sfx };
// for the checks: the contacts, the rest pose's lowest point (must equal the crate floor), the step contact
export const HOOK_DEBUG = () => { const P = plan(), r = appleAt(299); return { contacts: P.contacts.map((c) => +c.toFixed(1)), landT: +P.landT.toFixed(1), rest: r.p, restLow: r.p[1] + lowestQ(r.q), floorTop: CRATE.floorTop, rollLow: appleAt(230).p[1] + lowestQ(appleAt(230).q), stepTop: stepH(LAST), hit: +RD.hit.toFixed(2), crown: RD.crown.toArray().map((v) => +v.toFixed(3)) }; };
