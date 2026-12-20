// hands.js — anatomical hand + arm posing for the Rocketbox cast (three.js r169).
//
// Measured on the Rocketbox Biped bind pose (all cast members share it):
//   * every finger and thumb bone has local +X along the bone (toward its child);
//   * every digit joint (fingers AND thumb, both hands) hinges about its LOCAL +Z: flexion = +Z, the pad side is local +Y
//     (the bind pose is already slightly curled about exactly that axis); spread is about local Y (radial = +Y on the
//     left hand, −Y on the right);
//   * there are no fingertip end bones and no forearm twist bones: fingertip pads come from the skinned mesh,
//     forearm twist goes into the Forearm bone (never the wrist).
// Angles everywhere are ANATOMICAL degrees measured from the geometry (0 = straight / neutral), so the same
// numbers are used to pose (here) and to check (handcheck.js).
import * as THREE from 'three';

const V3 = THREE.Vector3, Q = THREE.Quaternion;
const DEG = 180 / Math.PI, RAD = Math.PI / 180;
export const DIGITS = ['thumb', 'index', 'middle', 'ring', 'pinky'];
export const FINGERS = ['index', 'middle', 'ring', 'pinky'];
const FI = { thumb: 0, index: 1, middle: 2, ring: 3, pinky: 4 };
const SEG = ['', '1', '2'];
const wp = (o) => o.getWorldPosition(new V3());
const wq = (o) => o.getWorldQuaternion(new Q());
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const perp = (v, n) => v.clone().sub(n.clone().multiplyScalar(v.dot(n))).normalize();
function setWQ(bone, q) { const pq = bone.parent.getWorldQuaternion(new Q()); bone.quaternion.copy(pq.invert().multiply(q)); bone.updateMatrixWorld(true); }
const sgnOf = (s) => (s === 'L' ? 1 : -1);

// ---------------------------------------------------------------- limits (CLAUDE.md 2026-12-19 rule 9)
export const LIMITS = {
  mcp: [0, 90], pip: [0, 105], dip: [0, 75], hyper: -5, spread: { index: 20, middle: 15, ring: 15, pinky: 20 },
  jointSide: 8,                    // sideways bend allowed at PIP/DIP (numerical noise, not a joint motion)
  dipRatio: [0.55, 0.85], dipRatioTol: 4, dipRatioFrom: 15,
  progressiveTol: 10,
  thumb: { abd: [-5, 80], ang: [-15, 70], roll: [-25, 75], mcp: [-5, 70], ip: [-5, 85], side: 10 },
  wristFlex: [-70, 70], wristDev: [-20, 30], wristTwist: 15, forearmTwist: 90, elbow: [0, 150], elbowSide: 12,
  contact: [0, 4], sink: 2, jump: 8,
};

// ---------------------------------------------------------------- named poses
// f: [MCP flexion, PIP flexion, DIP flexion, spread] per finger, degrees. spread > 0 = away from the middle finger
//    (the middle finger: toward the thumb). t: thumb — abd = palmar abduction (out of the palm plane), ang = in the
//    palm plane, away from the index ray toward the thumb side (CMC), roll = opposition (pad turned toward the
//    fingers), mcp / ip = flexion. grip = digits that must touch the held object; seg 'tip' = distal pads, 'any' = whole digit.
export const POSES = {
  relaxed:      { f: { index: [18, 24, 15, -1], middle: [22, 30, 19, 0], ring: [26, 35, 23, -1], pinky: [30, 40, 26, 0] }, t: { abd: 32, ang: 34, roll: 18, mcp: 12, ip: 12 }, progressive: true },
  restDesk:     { f: { index: [10, 22, 14, 0], middle: [12, 26, 17, 0], ring: [14, 29, 19, 0], pinky: [16, 32, 21, 2] }, t: { abd: 16, ang: 42, roll: 10, mcp: 8, ip: 8 }, progressive: true, support: { tips: 2 } },
  restThigh:    { f: { index: [16, 26, 17, 0], middle: [19, 30, 19, 0], ring: [22, 34, 22, 0], pinky: [26, 38, 25, 2] }, t: { abd: 20, ang: 38, roll: 12, mcp: 10, ip: 10 }, progressive: true, support: { tips: 2 } },
  // pinchSheet (a lumbrical grip on a sheet's side edge): knuckles bent, index + middle joints nearly straight so they lie flat on
  // the BACK of the sheet; thumb flat on the FRONT; ring + little loosely curled behind
  pinchSheet:   { f: { index: [78, 8, 5, 0], middle: [80, 10, 6, 0], ring: [56, 38, 25, -2], pinky: [58, 44, 29, -3] }, t: { abd: 52, ang: 25, roll: 0, mcp: 40, ip: 15 }, grip: ['thumb', 'index', 'middle'], seg: 'tip' },
  holdEnvelope: { f: { index: [26, 28, 18, -2], middle: [30, 32, 20, 0], ring: [42, 50, 31, -2], pinky: [48, 56, 35, -2] }, t: { abd: 44, ang: 22, roll: 34, mcp: 10, ip: 6 }, grip: ['thumb', 'index', 'middle'], seg: 'tip' },
  plateCarry:   { f: { index: [6, 8, 5, 6], middle: [6, 8, 5, 0], ring: [8, 10, 6, 6], pinky: [10, 12, 7, 12] }, t: { abd: 58, ang: 38, roll: 20, mcp: 12, ip: 14 }, grip: ['thumb', 'index', 'middle', 'ring', 'palm'], seg: 'any' },
  pencilTripod: { f: { index: [38, 42, 25, 0], middle: [44, 52, 32, 0], ring: [55, 68, 42, 3], pinky: [60, 74, 46, 5] }, t: { abd: 46, ang: 14, roll: 42, mcp: 18, ip: 12 }, grip: ['thumb', 'index', 'middle'], seg: 'tip' },
  cupGrip:      { f: { index: [38, 44, 27, -1], middle: [42, 48, 30, 0], ring: [46, 52, 33, -1], pinky: [52, 58, 36, 0] }, t: { abd: 55, ang: 12, roll: 45, mcp: 14, ip: 14 }, grip: ['thumb', 'index', 'middle', 'ring'], seg: 'any' },
  point:        { f: { index: [4, 4, 2, 2], middle: [70, 88, 58, 0], ring: [74, 92, 60, 3], pinky: [78, 94, 62, 6] }, t: { abd: 38, ang: 6, roll: 40, mcp: 28, ip: 24 } },
  phoneHold:    { f: { index: [42, 48, 30, 2], middle: [48, 54, 34, 0], ring: [54, 60, 38, 3], pinky: [60, 64, 40, 6] }, t: { abd: 30, ang: 30, roll: 24, mcp: 10, ip: 18 }, grip: ['index', 'middle', 'ring'], seg: 'any' },
};

export function blend(a, b, t) {
  a = typeof a === 'string' ? POSES[a] : a; b = typeof b === 'string' ? POSES[b] : b;
  const L = (x, y) => x + (y - x) * t; const out = { f: {}, t: {} };
  for (const f of FINGERS) out.f[f] = a.f[f].map((v, i) => L(v, b.f[f][i]));
  for (const k of Object.keys(a.t)) out.t[k] = L(a.t[k], b.t[k]);
  out.progressive = t < 0.5 ? a.progressive : b.progressive;
  return out;
}
const clonePose = (p) => ({ ...p, f: Object.fromEntries(FINGERS.map(f => [f, p.f[f].slice()])), t: { ...p.t } });

// ---------------------------------------------------------------- setup (bind data, vertex sets)
export function initHands(human) {
  if (human.userData.hands) return human.userData.hands;
  human.updateMatrixWorld(true);
  const b = human.userData.bones, mesh = human.userData.mesh;
  const H = { human, bones: b, mesh, bindLocal: new Map(), side: {} };
  for (const bn of Object.values(b)) H.bindLocal.set(bn, bn.quaternion.clone());
  const sk = mesh.skeleton, g = mesh.geometry, si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
  const n = si.count, dom = new Int16Array(n);
  for (let i = 0; i < n; i++) { let best = -1, bw = 0; for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > bw) { bw = w; best = si.getComponent(i, k); } } dom[i] = best; }
  const idx = new Map(sk.bones.map((bn, i) => [bn, i]));
  const byBone = new Map(); for (let i = 0; i < n; i++) { const k = dom[i]; if (!byBone.has(k)) byBone.set(k, []); byBone.get(k).push(i); }
  H.dom = dom; H.idx = idx; H.byBone = byBone;
  H.vertsOf = (bone) => byBone.get(idx.get(bone)) || [];
  // world positions of all vertices in the bind pose
  const P = new Float32Array(n * 3), v = new V3();
  for (let i = 0; i < n; i++) { mesh.getVertexPosition(i, v); v.applyMatrix4(mesh.matrixWorld); P.set([v.x, v.y, v.z], i * 3); }
  const bp = (i) => new V3(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]);

  for (const s of ['L', 'R']) {
    const S = H.side[s] = { sgn: sgnOf(s) };
    const fr = handFrame(H, s);
    const hand = b[`${s}_Hand`], fa = b[`${s}_Forearm`], ua = b[`${s}_UpperArm`];
    const iq = (bn) => wq(bn).invert();
    // per-digit-bone local axes, verified against the measured palm (see header)
    S.flexL = new V3(0, 0, 1); S.radialL = new V3(0, S.sgn, 0); S.padL = new V3(0, 1, 0);
    for (const f of [1, 2, 3, 4]) { const bn = b[`${s}_Finger${f}`]; const x = new V3(1, 0, 0).applyQuaternion(wq(bn)); const a = new V3().crossVectors(x, fr.palmar).normalize().applyQuaternion(iq(bn)); if (a.dot(S.flexL) < 0.8) console.log(`hands: ${s}_Finger${f} flex axis off Z (${a.toArray().map(x => x.toFixed(2))})`); }
    // fingertip pad points from the mesh (no end bones)
    S.tipL = {}; S.verts = {};
    for (const f of [0, 1, 2, 3, 4]) {
      const dist = b[`${s}_Finger${f}2`]; const vs = H.vertsOf(dist);
      const loc = vs.map(i => dist.worldToLocal(bp(i)));
      const maxX = Math.max(...loc.map(p => p.x));
      const far = loc.filter(p => p.x > 0.7 * maxX); const c = far.reduce((a, p) => a.add(p), new V3()).multiplyScalar(1 / far.length);
      c.x = maxX * 0.96; S.tipL[f] = c;
      const all = []; for (const sg of SEG) all.push(...H.vertsOf(b[`${s}_Finger${f}${sg}`]));
      S.verts[DIGITS[f]] = { tip: vs, any: all };
    }
    // palm: Hand-dominant vertices on the palmar side, between the wrist crease and the knuckles
    const hl = fr.m2.distanceTo(fr.o);
    S.verts.palm = { tip: [], any: [] };
    S.verts.hand = [];
    for (const bn of [hand, ...[0, 1, 2, 3, 4].flatMap(f => SEG.map(sg => b[`${s}_Finger${f}${sg}`]))]) S.verts.hand.push(...H.vertsOf(bn));
    for (const i of H.vertsOf(hand)) { const d = bp(i).sub(fr.o); const ax = d.dot(fr.ray) / hl; if (d.dot(fr.palmar) > 0.002 && ax > 0.15 && ax < 1.02) S.verts.palm.any.push(i); }
    S.verts.palm.tip = S.verts.palm.any;
    S.verts.palmLocal = S.verts.palm.any.map(i => hand.worldToLocal(bp(i)));
    // hand-local ray / palmar for building hand orientations
    S.rayL = fr.ray.clone().applyQuaternion(iq(hand)); S.palmarL = fr.palmar.clone().applyQuaternion(iq(hand));
    // elbow hinge: the forearm flexes toward the body's front. Body front from the hips (rotation-invariant).
    const left = wp(b.L_Thigh).sub(wp(b.R_Thigh)).normalize();
    const front = new V3().crossVectors(left, new V3(0, 1, 0)).normalize();
    const u = wp(fa).sub(wp(ua)).normalize();
    const hinge = new V3().crossVectors(u, front).normalize();
    S.hingeUA = hinge.clone().applyQuaternion(iq(ua)); S.hingeFA = hinge.clone().applyQuaternion(iq(fa));
    // wrist references in the forearm's frame (bind = neutral, mid-prone)
    S.r0 = fr.ray.clone().applyQuaternion(iq(fa)); S.P0 = perp(fr.palmar.clone().applyQuaternion(iq(fa)), S.r0);
    S.U0 = perp(fr.ulnar.clone().applyQuaternion(iq(fa)), S.r0);
    // thumb bind in the hand frame
    const t0 = wp(b[`${s}_Finger01`]).sub(wp(b[`${s}_Finger0`])).normalize();
    S.t0bindL = t0.clone().applyQuaternion(iq(hand));
    S.tpadBindL = S.padL.clone().applyQuaternion(wq(b[`${s}_Finger0`])).applyQuaternion(iq(hand));
    S.lengths = { ua: wp(ua).distanceTo(wp(fa)), fa: wp(fa).distanceTo(wp(hand)) };
    S.handLen = hl;
  }
  human.userData.hands = H;
  return H;
}

// ---------------------------------------------------------------- frames + measurement
export function handFrame(H, s) {
  const b = H.bones; const o = wp(b[`${s}_Hand`]);
  const m1 = wp(b[`${s}_Finger1`]), m2 = wp(b[`${s}_Finger2`]), m4 = wp(b[`${s}_Finger4`]);
  const ray = m2.clone().sub(o).normalize();
  const ulnar = perp(m4.clone().sub(m1), ray);
  const dorsal = new V3().crossVectors(ray, ulnar).multiplyScalar(sgnOf(s)).normalize();
  return { o, ray, ulnar, radial: ulnar.clone().negate(), dorsal, palmar: dorsal.clone().negate(), m1, m2, m4 };
}
export function tipWorld(H, s, f) { const bn = H.bones[`${s}_Finger${f}2`]; return bn.localToWorld(H.side[s].tipL[f].clone()); }

function measureFinger(H, s, f, fr) {
  const b = H.bones, S = H.side[s];
  const b0 = b[`${s}_Finger${f}`], b1 = b[`${s}_Finger${f}1`], b2 = b[`${s}_Finger${f}2`];
  const p0 = wp(b0), p1 = wp(b1), p2 = wp(b2), tip = tipWorld(H, s, f);
  const m = fr.ray; // anatomical reference: the hand's middle (third-metacarpal) line
  const pal = perp(fr.palmar, m), lat = perp(perp(fr.radial, m), pal);
  const d1 = p1.clone().sub(p0).normalize(), d2 = p2.clone().sub(p1).normalize(), d3 = tip.clone().sub(p2).normalize();
  const mcp = Math.atan2(d1.dot(pal), d1.dot(m)) * DEG;
  const rad = Math.asin(clamp(d1.dot(lat), -1, 1)) * DEG;
  const joint = (bn, da, db) => { const k = S.flexL.clone().applyQuaternion(wq(bn)); const kk = perp(k, da); const pa = new V3().crossVectors(kk, da); return [Math.atan2(db.dot(pa), db.dot(da)) * DEG, Math.asin(clamp(db.dot(kk), -1, 1)) * DEG]; };
  const [pip, pipSide] = joint(b0, d1, d2), [dip, dipSide] = joint(b1, d2, d3);
  return { mcp, spread: f <= 2 ? rad : -rad, pip, dip, pipSide, dipSide };
}
function measureThumb(H, s, fr) {
  const b = H.bones, S = H.side[s];
  const c = wp(b[`${s}_Finger0`]), m = wp(b[`${s}_Finger01`]), i = wp(b[`${s}_Finger02`]), tip = tipWorld(H, s, 0);
  const t0 = m.clone().sub(c).normalize(), t1 = i.clone().sub(m).normalize(), t2 = tip.clone().sub(i).normalize();
  const idx = perp(fr.m1.clone().sub(fr.o), fr.palmar), rad = perp(perp(fr.radial, idx), fr.palmar);
  const abd = Math.asin(clamp(t0.dot(fr.palmar), -1, 1)) * DEG;
  const ip0 = perp(t0, fr.palmar);
  const ang = Math.atan2(ip0.dot(rad), ip0.dot(idx)) * DEG;
  // roll: pad of the metacarpal vs its bind pad swung onto the current axis (in the hand frame)
  const hq = wq(b[`${s}_Hand`]);
  const t0b = S.t0bindL.clone().applyQuaternion(hq), padb = S.tpadBindL.clone().applyQuaternion(hq);
  const padSw = padb.applyQuaternion(new Q().setFromUnitVectors(t0b, t0));
  const pad0 = S.padL.clone().applyQuaternion(wq(b[`${s}_Finger0`]));
  const roll = Math.atan2(new V3().crossVectors(perp(padSw, t0), perp(pad0, t0)).dot(t0), perp(padSw, t0).dot(perp(pad0, t0))) * DEG * S.sgn;
  const joint = (bn, da, db) => { const k = S.flexL.clone().applyQuaternion(wq(bn)); const kk = perp(k, da); const pa = new V3().crossVectors(kk, da); return [Math.atan2(db.dot(pa), db.dot(da)) * DEG, Math.asin(clamp(db.dot(kk), -1, 1)) * DEG]; };
  const [mcp, mcpSide] = joint(b[`${s}_Finger0`], t0, t1), [ip, ipSide] = joint(b[`${s}_Finger01`], t1, t2);
  // pad direction of the distal phalanx, and where the index finger is from the thumb tip
  const pad = S.padL.clone().applyQuaternion(wq(b[`${s}_Finger02`]));
  const toIndex = wp(b[`${s}_Finger11`]).sub(tip).normalize();
  // height of thumb points above the palmar skin plane, for those inside the palm's footprint
  const pts = [m, i, tip]; let through = 99;
  const L = fr.m2.distanceTo(fr.o);
  for (const p of pts) { const d = p.clone().sub(fr.o); const ax = d.dot(fr.ray) / L, lt = d.dot(fr.ulnar); const wid = fr.m4.clone().sub(fr.o).dot(fr.ulnar); if (ax > 0.2 && ax < 1.0 && lt > 0.15 * wid && lt < 0.95 * wid) through = Math.min(through, d.dot(fr.palmar) * 1000); }
  return { abd, ang, roll, mcp, ip, mcpSide, ipSide, padToIndex: pad.dot(toIndex), palmClearMM: through };
}
export function measureHand(H, s) {
  const fr = handFrame(H, s); const out = { thumb: measureThumb(H, s, fr) };
  for (const f of FINGERS) out[f] = measureFinger(H, s, FI[f], fr);
  return out;
}
export function measureArm(H, s) {
  const b = H.bones, S = H.side[s];
  const ua = b[`${s}_UpperArm`], fa = b[`${s}_Forearm`], hand = b[`${s}_Hand`];
  const A = wp(ua), E = wp(fa), W = wp(hand);
  const u = E.clone().sub(A).normalize(), v = W.clone().sub(E).normalize();
  const hU = S.hingeUA.clone().applyQuaternion(wq(ua)), hF = S.hingeFA.clone().applyQuaternion(wq(fa));
  const fwdBend = new V3().crossVectors(hU, u); // direction the forearm may bend toward
  const elbow = Math.atan2(v.dot(fwdBend), v.dot(u)) * DEG;
  const elbowSide = Math.asin(clamp(v.dot(hU), -1, 1)) * DEG;
  const forearmTwist = Math.atan2(new V3().crossVectors(perp(hU, v), perp(hF, v)).dot(v), perp(hU, v).dot(perp(hF, v))) * DEG;
  // wrist, in the forearm's frame
  const fr = handFrame(H, s), iq = wq(fa).invert();
  const r = fr.ray.clone().applyQuaternion(iq), P = fr.palmar.clone().applyQuaternion(iq);
  const flex = Math.atan2(r.dot(S.P0), r.dot(S.r0)) * DEG, dev = Math.atan2(r.dot(S.U0), r.dot(S.r0)) * DEG;
  const Psw = S.P0.clone().applyQuaternion(new Q().setFromUnitVectors(S.r0, r));
  const twist = Math.atan2(new V3().crossVectors(perp(Psw, r), perp(P, r)).dot(r), perp(Psw, r).dot(perp(P, r))) * DEG;
  return { elbow, elbowSide, forearmTwist, wristFlex: flex, wristDev: dev, wristTwist: twist };
}

// ---------------------------------------------------------------- posing the hand
function rotLocal(bn, axisL, deg) { if (Math.abs(deg) < 1e-4) return; bn.quaternion.multiply(new Q().setFromAxisAngle(axisL, deg * RAD)); }
export function resetHand(H, s) {
  for (const f of [0, 1, 2, 3, 4]) for (const sg of SEG) { const bn = H.bones[`${s}_Finger${f}${sg}`]; bn.quaternion.copy(H.bindLocal.get(bn)); }
  H.bones[`${s}_Hand`].updateMatrixWorld(true);
}
export function setFinger(H, s, f, [mcp, pip, dip, spread], iters = 4) {
  const b = H.bones, S = H.side[s];
  const bs = SEG.map(sg => b[`${s}_Finger${f}${sg}`]);
  for (const bn of bs) bn.quaternion.copy(H.bindLocal.get(bn));
  bs[0].updateMatrixWorld(true);
  const sp = (f <= 2 ? 1 : -1);
  for (let it = 0; it < iters; it++) {
    const m = measureFinger(H, s, f, handFrame(H, s));
    rotLocal(bs[0], S.flexL, mcp - m.mcp); rotLocal(bs[0], S.radialL, sp * (spread - m.spread));
    rotLocal(bs[1], S.flexL, pip - m.pip); rotLocal(bs[2], S.flexL, dip - m.dip);
    bs[0].updateMatrixWorld(true);
  }
}
export function setThumb(H, s, t, iters = 4) {
  const b = H.bones, S = H.side[s];
  const bs = SEG.map(sg => b[`${s}_Finger0${sg}`]);
  for (const bn of bs) bn.quaternion.copy(H.bindLocal.get(bn));
  bs[0].updateMatrixWorld(true);
  // CMC: swing the metacarpal from its bind direction onto (ang, abd), then roll about it
  const fr = handFrame(H, s);
  const idx = perp(fr.m1.clone().sub(fr.o), fr.palmar), rad = perp(perp(fr.radial, idx), fr.palmar);
  const inPl = idx.clone().multiplyScalar(Math.cos(t.ang * RAD)).add(rad.clone().multiplyScalar(Math.sin(t.ang * RAD)));
  const want = inPl.multiplyScalar(Math.cos(t.abd * RAD)).add(fr.palmar.clone().multiplyScalar(Math.sin(t.abd * RAD))).normalize();
  const cur = wp(bs[1]).sub(wp(bs[0])).normalize();
  setWQ(bs[0], new Q().setFromUnitVectors(cur, want).multiply(wq(bs[0])));
  for (let it = 0; it < iters; it++) {
    const m = measureThumb(H, s, handFrame(H, s));
    const ax = wp(bs[1]).sub(wp(bs[0])).normalize();
    setWQ(bs[0], new Q().setFromAxisAngle(ax, (t.roll - m.roll) * S.sgn * RAD).multiply(wq(bs[0])));
    rotLocal(bs[1], S.flexL, t.mcp - m.mcp); rotLocal(bs[2], S.flexL, t.ip - m.ip);
    bs[0].updateMatrixWorld(true);
  }
}
// Apply a named pose (or pose object) to one hand. Returns the pose actually set (a copy).
export function applyHandPose(H, s, pose) {
  const p = clonePose(typeof pose === 'string' ? POSES[pose] : pose);
  resetHand(H, s);
  for (const f of FINGERS) setFinger(H, s, FI[f], p.f[f]);
  setThumb(H, s, p.t);
  H.side[s].pose = p; H.side[s].poseName = typeof pose === 'string' ? pose : (pose.name || 'custom');
  return p;
}

// ---------------------------------------------------------------- skinned vertices + shapes
const _v = new V3();
export function skinned(H, i, out = new V3()) { H.mesh.getVertexPosition(i, out); return out.applyMatrix4(H.mesh.matrixWorld); }
// Shape = analytic signed distance (metres, < 0 inside) of a mesh in its local frame.
// types: box (from the geometry's bounds; a plane gets `thick`), frustum (CylinderGeometry, axis = local Y), sphere.
export function shapeOf(mesh, opts = {}) {
  const g = mesh.geometry; const p = g.parameters || {};
  if (g.type === 'CylinderGeometry' && !opts.box) return { mesh, type: 'frustum', rTop: p.radiusTop, rBot: p.radiusBottom, h: p.height, name: opts.name || mesh.name };
  if (g.type === 'SphereGeometry') return { mesh, type: 'sphere', r: p.radius, name: opts.name || mesh.name };
  g.computeBoundingBox(); const bb = g.boundingBox.clone();
  const t = opts.thick ?? 0.0004;
  for (const ax of ['x', 'y', 'z']) if (bb.max[ax] - bb.min[ax] < t) { const c = (bb.max[ax] + bb.min[ax]) / 2; bb.min[ax] = c - t / 2; bb.max[ax] = c + t / 2; }
  return { mesh, type: 'box', c: bb.getCenter(new V3()), half: bb.getSize(new V3()).multiplyScalar(0.5), name: opts.name || mesh.name };
}
function seg2(px, py, ax, ay, bx, by) { const dx = bx - ax, dy = by - ay; const t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy), 0, 1); const ex = px - ax - t * dx, ey = py - ay - t * dy; return Math.hypot(ex, ey); }
// several surfaces as one (e.g. a sheet of paper lying on a desk): distance to the nearest
export const unionShape = (parts, name) => ({ type: 'union', parts, name, mesh: parts[0].mesh });
export function sdf(shape, pw) {
  if (shape.type === 'union') { let d = Infinity; for (const p of shape.parts) d = Math.min(d, sdf(p, pw)); return d; }
  const m = shape.mesh; m.updateWorldMatrix(true, false);
  const sc = m.matrixWorld.getMaxScaleOnAxis();
  const p = m.worldToLocal(_v.copy(pw));
  if (shape.type === 'box') {
    const qx = Math.abs(p.x - shape.c.x) - shape.half.x, qy = Math.abs(p.y - shape.c.y) - shape.half.y, qz = Math.abs(p.z - shape.c.z) - shape.half.z;
    const out = Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0);
    return out * sc;
  }
  if (shape.type === 'sphere') return (p.length() - shape.r) * sc;
  // frustum: 2-D (rho, y) cross-section, a convex trapezoid
  const r = Math.hypot(p.x, p.z), y = p.y, h2 = shape.h / 2;
  const pts = [[0, -h2], [shape.rBot, -h2], [shape.rTop, h2], [0, h2]];
  let d = Infinity; for (let k = 0; k < 4; k++) { const [ax, ay] = pts[k], [bx, by] = pts[(k + 1) % 4]; if (k === 3) continue; d = Math.min(d, seg2(r, y, ax, ay, bx, by)); }
  const rAt = shape.rBot + (shape.rTop - shape.rBot) * (y + h2) / shape.h;
  const inside = y > -h2 && y < h2 && r < rAt;
  return (inside ? -d : d) * sc;
}
// min signed distance (m) from a digit's vertices to a shape
export function digitDistance(H, s, digit, shape, seg = 'tip') {
  const S = H.side[s]; const vs = digit === 'palm' ? S.verts.palm.any : S.verts[digit][seg];
  let d = Infinity; for (const i of vs) d = Math.min(d, sdf(shape, skinned(H, i, _w)));
  return d;
}
const _w = new V3();

// ---------------------------------------------------------------- closing digits onto an object
const SPAN = { f: [26, 36, 22], t: [16, 26] };
function fingerAt(base, sc) {
  let [mcp, pip, dip, sp] = base;
  mcp = clamp(mcp + (sc - 1) * SPAN.f[0], 0, 85); pip = clamp(pip + (sc - 1) * SPAN.f[1], 0, 100); dip = clamp(dip + (sc - 1) * SPAN.f[2], 0, 70);
  if (pip >= LIMITS.dipRatioFrom) dip = clamp(dip, 0.6 * pip, 0.8 * pip); else dip = Math.min(dip, pip);
  return [mcp, pip, dip, sp];
}
function thumbAt(base, sc) { return { ...base, mcp: clamp(base.mcp + (sc - 1) * SPAN.t[0], 0, 65), ip: clamp(base.ip + (sc - 1) * SPAN.t[1], 0, 80) }; }
// For each digit: the smallest closure (from open) at which it touches the shape at `gapMM`; returns per-digit results.
export function closeOnto(H, s, shape, digits, { seg = 'tip', gapMM = 1.2, lo = -0.6, hi = 2.6, wrap = false } = {}) {
  const S = H.side[s], p = S.pose, res = {};
  for (const dg of digits) {
    if (dg === 'palm') continue;
    const f = FI[dg];
    const set = (sc) => { if (f === 0) { const t = thumbAt(p.t, sc); setThumb(H, s, t, 3); return t; } const a = fingerAt(p.f[dg], sc); setFinger(H, s, f, a, 3); return a; };
    const dist = () => digitDistance(H, s, dg, shape, seg) * 1000;
    let prev = lo; set(lo); let d0 = dist();
    if (d0 <= gapMM) { res[dg] = { ok: false, why: `already within ${d0.toFixed(1)} mm when fully open`, mm: d0 }; set(1); continue; }
    let found = null;
    for (let sc = lo + 0.1; sc <= hi + 1e-6; sc += 0.1) { set(sc); const d = dist(); if (d <= gapMM) { found = sc; break; } prev = sc; }
    if (found === null) { set(1); res[dg] = { ok: false, why: 'never reaches the object', mm: dist() }; if (f === 0) p.t = thumbAt(p.t, 1); continue; }
    let a = prev, bnd = found;
    for (let k = 0; k < 7; k++) { const mid = (a + bnd) / 2; set(mid); if (dist() <= gapMM) bnd = mid; else a = mid; }
    let v = set(bnd);
    if (wrap && f > 0) { // second stage: curl PIP/DIP further (MCP fixed) until the pad also meets the surface
      const tipD = () => digitDistance(H, s, dg, shape, 'tip') * 1000, anyD = () => digitDistance(H, s, dg, shape, 'any') * 1000;
      const at = (k) => { const a = v.slice(); a[1] = clamp(v[1] + k * 40, 0, 100); a[2] = clamp(a[1] * 0.68, 0, 70); setFinger(H, s, f, a, 3); return a; };
      if (tipD() > gapMM + 0.5) { let a0 = 0, a1 = null; for (let k = 0.05; k <= 1.5; k += 0.05) { at(k); if (tipD() <= gapMM || anyD() < -0.5) { a1 = k; break; } a0 = k; }
        if (a1 !== null) { for (let it = 0; it < 6; it++) { const mid = (a0 + a1) / 2; at(mid); if (tipD() <= gapMM || anyD() < -0.5) a1 = mid; else a0 = mid; } v = at(a0); } else v = at(0); }
    }
    if (f === 0) p.t = v; else p.f[dg] = v;
    res[dg] = { ok: true, sc: +bnd.toFixed(3), mm: +dist().toFixed(2), tipMM: +(digitDistance(H, s, dg, shape, 'tip') * 1000).toFixed(2) };
  }
  return res;
}

// ---------------------------------------------------------------- arm solver (anatomical)
// Desired hand orientation from its finger ray and palm normal (world).
export function handQuat(H, s, ray, palmar) {
  const S = H.side[s];
  const r = ray.clone().normalize(), p = perp(palmar, r);
  const Mw = new THREE.Matrix4().makeBasis(r, p, new V3().crossVectors(r, p));
  const rl = S.rayL.clone().normalize(), pl = perp(S.palmarL, rl);
  const Ml = new THREE.Matrix4().makeBasis(rl, pl, new V3().crossVectors(rl, pl));
  return new Q().setFromRotationMatrix(Mw.multiply(Ml.transpose()));
}
function basisQuat(xl, yl, xw, yw) {
  const a = xl.clone().normalize(), b = perp(yl, a), c = xw.clone().normalize(), d = perp(yw, c);
  const Ml = new THREE.Matrix4().makeBasis(a, b, new V3().crossVectors(a, b)), Mw = new THREE.Matrix4().makeBasis(c, d, new V3().crossVectors(c, d));
  return new Q().setFromRotationMatrix(Mw.multiply(Ml.transpose()));
}
// Place the hand bone at `wrist` (world) with orientation `hq`; the elbow swings toward `pole`.
// Upper arm and forearm stay in one hinge plane; forearm twist (≤ 88°) carries the palm turn; the wrist gets only
// flexion / deviation (clamped to the limits). Returns the arm measurement.
export function solveArm(H, s, wrist, hq, pole) {
  const b = H.bones, S = H.side[s];
  const ua = b[`${s}_UpperArm`], fa = b[`${s}_Forearm`], hand = b[`${s}_Hand`];
  ua.quaternion.copy(H.bindLocal.get(ua)); fa.quaternion.copy(H.bindLocal.get(fa)); hand.quaternion.copy(H.bindLocal.get(hand));
  ua.updateMatrixWorld(true);
  const A = wp(ua), l1 = S.lengths.ua, l2 = S.lengths.fa;
  const dv = wrist.clone().sub(A); const d = clamp(dv.length(), Math.abs(l1 - l2) + 1e-4, (l1 + l2) * 0.9995); const dir = dv.normalize();
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), hgt = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const pd = perp(pole.clone().sub(A), dir);
  const E = A.clone().add(dir.clone().multiplyScalar(a)).add(pd.clone().multiplyScalar(hgt));
  const W = A.clone().add(dir.clone().multiplyScalar(d));
  const u = E.clone().sub(A).normalize(), v = W.clone().sub(E).normalize();
  let h = new V3().crossVectors(u, v); if (h.length() < 1e-4) h = new V3().crossVectors(u, pd); h.normalize();
  // the hinge must make the forearm bend toward the pole side: (h x u) points from u toward v
  setWQ(ua, basisQuat(new V3(1, 0, 0), S.hingeUA, u, h));
  const base = basisQuat(new V3(1, 0, 0), S.hingeFA, v, h);
  // twist: forearm orientation that would leave the wrist neutral
  const G = hq.clone().multiply(H.bindLocal.get(hand).clone().invert());
  const Dq = base.clone().invert().multiply(G);
  let tw = 2 * Math.atan2(Dq.x, Dq.w) * DEG; tw = ((tw + 540) % 360) - 180;
  const setFA = (t) => setWQ(fa, base.clone().multiply(new Q().setFromAxisAngle(new V3(1, 0, 0), t * RAD)));
  const setHand = () => {
    // wrist: swing only (no twist), clamped
    const iq = wq(fa).invert();
    const rDes = handFrameFromQuat(H, s, hq).ray.applyQuaternion(iq);
    let fl = Math.atan2(rDes.dot(S.P0), rDes.dot(S.r0)), dvn = Math.atan2(rDes.dot(S.U0), rDes.dot(S.r0));
    fl = clamp(fl * DEG, LIMITS.wristFlex[0] + 2, LIMITS.wristFlex[1] - 2) * RAD; dvn = clamp(dvn * DEG, LIMITS.wristDev[0] + 2, LIMITS.wristDev[1] - 2) * RAD;
    const r = S.r0.clone().add(S.P0.clone().multiplyScalar(Math.tan(fl))).add(S.U0.clone().multiplyScalar(Math.tan(dvn))).normalize();
    const bindHandW = wq(fa).multiply(H.bindLocal.get(hand));
    const swingW = new Q().setFromUnitVectors(S.r0.clone().applyQuaternion(wq(fa)), r.applyQuaternion(wq(fa)));
    setWQ(hand, swingW.multiply(bindHandW));
  };
  let t = clamp(tw, -88, 88); setFA(t); setHand();
  for (let it = 0; it < 4; it++) { // trim the twist so the palm faces where asked
    const cur = handFrame(H, s), want = handFrameFromQuat(H, s, hq);
    const err = Math.atan2(new V3().crossVectors(perp(cur.palmar, v), perp(want.palmar, v)).dot(v), perp(cur.palmar, v).dot(perp(want.palmar, v))) * DEG;
    const tn = clamp(t + err, -88, 88); if (Math.abs(tn - t) < 0.2) break; t = tn; setFA(t); setHand();
  }
  return measureArm(H, s);
}
// the hand frame that orientation `q` would give (directions only)
function handFrameFromQuat(H, s, q) {
  const S = H.side[s]; const ray = S.rayL.clone().applyQuaternion(q).normalize(); const palmar = perp(S.palmarL.clone().applyQuaternion(q), ray);
  return { ray, palmar };
}

// ---------------------------------------------------------------- sockets + attaching held objects
// Grip sockets (world points) on the posed hand.
export function socket(H, s, name) {
  const b = H.bones, fr = handFrame(H, s);
  const T = (f) => tipWorld(H, s, f);
  if (name === 'pinch') return T(0).multiplyScalar(0.5).add(T(1).multiplyScalar(0.25)).add(T(2).multiplyScalar(0.25)); // halfway between thumb pad and finger pads
  if (name === 'tripod') return T(0).add(T(1)).multiplyScalar(0.5);
  if (name === 'web') return wp(b[`${s}_Finger01`]).add(wp(b[`${s}_Finger1`])).multiplyScalar(0.5);
  if (name === 'palm') { const S = H.side[s]; const hand = b[`${s}_Hand`]; let best = null, h = -1; const c = fr.o.clone().lerp(fr.m2, 0.6); for (const p of S.verts.palmLocal) { const w = hand.localToWorld(p.clone()); const hh = w.clone().sub(c).dot(fr.palmar); if (w.distanceTo(c) < 0.03 && hh > h) { h = hh; best = w; } } return best || c; }
  if (name === 'tips') return [1, 2, 3, 4].map(T).reduce((a, p) => a.add(p), new V3()).multiplyScalar(0.25);
  return fr.o.clone();
}
// Parent a held object to the hand bone, keeping its world transform (so it never slides).
export function attachToHand(H, s, object) { H.bones[`${s}_Hand`].attach(object); object.userData.heldBy = s; return object; }
// Highest palmar point of the palm skin above the hand origin (m), useful to seat objects on the palm.
export function palmTop(H, s, { thenar = true } = {}) {
  const fr = handFrame(H, s); let h = -1;
  const vs = [...H.side[s].verts.palm.any, ...(thenar ? H.vertsOf(H.bones[`${s}_Finger0`]) : [])];
  for (const i of vs) { const p = skinned(H, i, _w).sub(fr.o); if (p.dot(fr.ray) > 0) h = Math.max(h, p.dot(fr.palmar)); }
  return h;
}

// Thumb placement against an object: search the CMC (palmar abduction × in-plane angle × roll) for a position that is
// clear of the object (and of every `avoid` shape) and from which flexing MCP/IP brings the pad onto the object without
// any thumb vertex going in; `accept` adds a condition (e.g. pad on TOP of a plate rim). Then close precisely.
// Keeps a thumb around a glass, on top of a plate rim, or lying beside the hand on a desk — never through them.
export function fitThumb(H, s, shape, { abd = [0, 70], ang = [0, 60], roll = [0], step = 5, gapMM = 1.0, accept = null, close = true, avoid = [] } = {}) {
  const S = H.side[s], base = { ...S.pose.t };
  const clearOf = () => { let d = digitDistance(H, s, 'thumb', shape, 'any') * 1000; for (const a of avoid) d = Math.min(d, digitDistance(H, s, 'thumb', a, 'any') * 1000); return d; };
  let best = null;
  for (let a = abd[0]; a <= abd[1] + 1e-6; a += step) for (let g = ang[0]; g <= ang[1] + 1e-6; g += step) for (const dr of roll) {
    const t0 = { ...base, abd: a, ang: g, roll: base.roll + dr, mcp: 4, ip: 4 };
    setThumb(H, s, t0, 2);
    if (clearOf() < 0.5) continue;
    // can it close onto the object from here?
    let reach = null, dmin = Infinity;
    if (close) for (let sc = 0; sc <= 1.0001; sc += 0.1) {
      const t = { ...t0, mcp: 4 + sc * 56, ip: 4 + sc * 70 }; setThumb(H, s, t, 2);
      if (clearOf() < -0.5 && !(digitDistance(H, s, 'thumb', shape, 'tip') * 1000 <= gapMM)) break;
      const dt = digitDistance(H, s, 'thumb', shape, 'tip') * 1000; dmin = Math.min(dmin, dt);
      if (dt <= gapMM + 1.5) { if (!accept || accept(H, s)) reach = { t, sc }; break; }
    } else { dmin = digitDistance(H, s, 'thumb', shape, 'tip') * 1000; if (accept && !accept(H, s)) continue; reach = { t: t0, sc: 0 }; }
    const cost = (reach ? 0 : 1000 + dmin) + 0.04 * Math.abs(a - base.abd) + 0.04 * Math.abs(g - base.ang) + 0.04 * Math.abs(dr) + (reach ? reach.sc * 2 : 0) + (close ? 0 : dmin);
    if (!best || cost < best.cost) best = { cost, t: reach ? reach.t : t0, reach: !!reach, dmin };
  }
  if (!best) { setThumb(H, s, base); return { ok: false, why: 'no clear thumb position' }; }
  const t = { ...best.t, mcp: Math.max(4, best.t.mcp - 15), ip: Math.max(4, best.t.ip - 18) };
  S.pose.t = t; setThumb(H, s, t);
  if (!close) { S.pose.t = best.t; setThumb(H, s, best.t); return { ok: true, abd: best.t.abd, ang: best.t.ang, roll: best.t.roll, mm: +best.dmin.toFixed(1) }; }
  const r = closeOnto(H, s, shape, ['thumb'], { seg: 'tip', gapMM, lo: 0.3 });
  return { ok: best.reach, abd: best.t.abd, ang: best.t.ang, roll: best.t.roll, ...(r.thumb || {}) };
}
