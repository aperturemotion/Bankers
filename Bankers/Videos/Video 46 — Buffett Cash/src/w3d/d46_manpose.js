// ★ V45 STORY REBUILD builder D — THE MAN FROM BEHIND (REBUILD47 "SLIDE"): the Rocketbox `banker` of the Bankers cast, seated at the
//   desk in the leather chair, leaning a little over the desk and looking down at his phone lying on the blotter; both hands REST on the
//   blotter (hands.js `restDesk`, solved with the render.html `restOn` method), the right hand beside the phone. He never moves except a
//   breath (Spine2 ±0.25°, ≤ 2 mm at the shoulders). Seen ONLY from behind (the camera is behind / over his right shoulder): never his face.
//   Plain JS (three + src/people), shared by the station (d46_man.tsx) and the hand sweep page (scratchpad/d46_handcheck.html), so the
//   film and the check pose him with the SAME code.
//   Coordinates: desk-local metres (d46_lay.ts): desk top y 0.76, the user's side toward +z (he faces −z, toward the monitors).
import * as THREE from 'three';
import { loadHuman, texturesReady, rotateWorld, aimBone, wpos } from '../people/human.js';
import { makeCast } from '../people/cast.js';
import { initHands, applyHandPose, solveArm, handQuat, socket, closeOnto, fitThumb, shapeOf, unionShape, digitDistance, sdf, skinned,
  setFinger, measureHand } from '../people/hands.js';
import { checkHands, checkSequence } from '../people/handcheck.js';
import { addHair46 } from './d46_hair.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
// ── the layout (a copy of d46_lay.ts' numbers: this file must stay plain JS) ──────────────────────────────────────────────────
export const MAN46 = {
  TOP: 0.76, desk: { w: 1.9, d: 0.84, t: 0.045 }, blot: { x: 0, z: 0.2, w: 0.766, d: 0.48, t: 0.004 },
  phone: { x: 0.26, z: 0.27, yaw: -0.1, w: 0.0716, l: 0.1476, t: 0.0079 },
  hipY: 0.565, hipZ: 0.74,                    // the hip joints (the chair seat's top is ≈ 0.476)
  chair: { x: 0, z: 0.80, sy: 0.85 },         // the V41 leather chair, turned to face the desk, scaled 0.85 in height (seat 0.476)
  handZ: 0.305, handX: { L: -0.15, R: 0.13 },
};
const L = MAN46;

/** the invisible stand-ins the hand solver and the sweep measure against (same places as the real desk, blotter, phone, chair) */
export function makeProxies46(root) {
  const mk = (g, x, y, z, ry = 0, name) => { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial()); m.position.set(x, y, z); m.rotation.y = ry; m.visible = false; m.name = name; root.add(m); return m; };
  const P = {};
  P.desk = mk(new THREE.BoxGeometry(L.desk.w, L.desk.t, L.desk.d), 0, L.TOP - L.desk.t / 2, 0, 0, 'desk top');
  P.lip = mk(new THREE.BoxGeometry(L.desk.w - 0.04, 0.03, L.desk.d - 0.04), 0, L.TOP - 0.06, 0, 0, 'desk apron');
  P.blot = mk(new THREE.BoxGeometry(L.blot.w, L.blot.t, L.blot.d), L.blot.x, L.TOP + L.blot.t / 2, L.blot.z, 0, 'blotter');
  P.phone = mk(new THREE.BoxGeometry(L.phone.w, L.phone.t, L.phone.l), L.phone.x, L.TOP + L.blot.t + L.phone.t / 2 + 0.0005, L.phone.z, L.phone.yaw, 'phone');
  // the chair (turned by π, height × 0.85): seat, two arms, the back
  const sy = L.chair.sy, cz = L.chair.z;
  P.seat = mk(new THREE.BoxGeometry(0.6, 0.12 * sy, 0.56), L.chair.x, 0.5 * sy, cz, 0, 'chair seat');
  P.armL = mk(new THREE.BoxGeometry(0.09, 0.09 * sy + 0.2 * sy, 0.5), L.chair.x - 0.335, 0.635 * sy, cz + 0.02, 0, 'chair arm');
  P.armR = mk(new THREE.BoxGeometry(0.09, 0.09 * sy + 0.2 * sy, 0.5), L.chair.x + 0.335, 0.635 * sy, cz + 0.02, 0, 'chair arm');
  P.back = mk(new THREE.BoxGeometry(0.61, 0.81 * sy, 0.13), L.chair.x, (0.56 + 0.42) * sy, cz + 0.29, 0, 'chair back');
  root.updateMatrixWorld(true);
  P.S = { desk: shapeOf(P.desk, { name: 'desk top' }), lip: shapeOf(P.lip, { name: 'desk apron' }), blot: shapeOf(P.blot, { name: 'blotter' }),
    phone: shapeOf(P.phone, { name: 'phone' }), seat: shapeOf(P.seat, { name: 'chair seat' }), armL: shapeOf(P.armL, { name: 'chair arm L' }),
    armR: shapeOf(P.armR, { name: 'chair arm R' }), back: shapeOf(P.back, { name: 'chair back' }) };
  P.S.top = unionShape([P.S.blot, P.S.desk], 'blotter on the desk');
  return P;
}

// ── loading (once) ──────────────────────────────────────────────────────────────────────────────────────────────────────────
export async function loadMan46(modelsRoot) {
  const CAST = makeCast(modelsRoot);
  const man = await loadHuman(CAST.banker);
  await texturesReady();
  const root = new THREE.Group(); root.name = 'd46 man root';
  root.add(man);
  const b = man.userData.bones;
  man.updateMatrixWorld(true);
  const fwd = Math.sign(wpos(b.L_Toe0).z - wpos(b.L_Foot).z) || 1;
  if (fwd > 0) man.rotation.y = Math.PI;      // face −z (toward the desk's monitors)
  man.updateMatrixWorld(true);
  const rot0 = man.rotation.y, pos0 = man.position.clone();
  const H = initHands(man);                    // bind-pose hand data, before any posing
  man.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false; } });
  const P = makeProxies46(root);
  const M = { root, man, b, H, P, rot0, pos0, LX: Math.sign(wpos(b.L_UpperArm).x) };
  M.ref = solveRest46(M);                     // the hands' rest, solved ONCE at breath 0; every frame re-places the arms onto it
  M.refStand = solveStand46(M);               // ★ v5 POST: standing at the window corner, the phone in his right hand (solved once)
  try { M.hair = addHair46(man); } catch (e) { console.error('d46 hair', e); }
  return M;
}

// ── the body (everything but the arms) at frame f ────────────────────────────────────────────────────────────────────────────
const out = (M, s) => (s === 'L' ? M.LX : -M.LX);
const AX = V(-1, 0, 0);                        // + angle about it leans toward −z (his front)
export const breath46 = (f) => 0.25 * Math.sin((2 * Math.PI * f) / 118);
function body46(M, f) {
  const { man, b, H } = M;
  for (const [bn, q] of H.bindLocal) bn.quaternion.copy(q);
  man.position.copy(M.pos0); man.rotation.set(0, M.rot0, 0);
  man.updateMatrixWorld(true);
  for (const s of ['L', 'R']) {
    const o = out(M, s);
    aimBone(b[`${s}_Thigh`], b[`${s}_Calf`], V(o * 0.12, -0.06, -1));
    aimBone(b[`${s}_Calf`], b[`${s}_Foot`], V(o * 0.03, -1, -0.14));
    aimBone(b[`${s}_Foot`], b[`${s}_Toe0`], V(o * 0.1, -0.25, -1));
  }
  man.updateMatrixWorld(true);
  const ty = (wpos(b.L_Thigh).y + wpos(b.R_Thigh).y) / 2, tz = (wpos(b.L_Thigh).z + wpos(b.R_Thigh).z) / 2, tx = (wpos(b.L_Thigh).x + wpos(b.R_Thigh).x) / 2;
  man.position.y += L.hipY - ty; man.position.z += L.hipZ - tz; man.position.x += -tx;
  man.updateMatrixWorld(true);
  // leaning a little over the desk, looking down at the phone
  rotateWorld(b.Spine1, AX, 9); rotateWorld(b.Spine2, AX, 4 + breath46(f));
  rotateWorld(b.Neck, AX, 8); rotateWorld(b.Head, AX, 16);
  man.updateMatrixWorld(true);
}

// ── the rest pose (render.html restOn, mirrored to face −z), solved once ──────────────────────────────────────────────────────
function heelClear(M, s, sh) { const { H, b } = M; let d = Infinity; const v = V(0, 0, 0); for (const i of H.vertsOf(b[`${s}_Hand`])) { skinned(H, i, v); d = Math.min(d, sdf(sh, v)); } return d; }
function restOn46(M, s, sup, at, ray, palmar, pole, avoid) {
  const { H } = M;
  applyHandPose(H, s, 'restDesk');
  const hq = handQuat(H, s, ray, palmar);
  const topY = L.TOP + L.blot.t;
  const w = V(at.x, topY + 0.05, at.z);
  for (let i = 0; i < 8; i++) {
    solveArm(H, s, w, hq, pole);
    const k = socket(H, s, 'palm'); const dxz = at.clone().sub(k); dxz.y = 0;
    w.add(dxz); w.y -= Math.min(digitDistance(H, s, 'palm', sup, 'any'), heelClear(M, s, sup)) - 0.0008;
  }
  solveArm(H, s, w, hq, pole);
  const log = closeOnto(H, s, sup, ['middle', 'ring', 'pinky'], { seg: 'tip', gapMM: 0.8 });
  const pz = H.side[s].pose.f; pz.index = pz.middle.map((v, k) => (k < 3 ? v * 0.9 : pz.index[k]));
  setFinger(H, s, 1, pz.index);
  if (digitDistance(H, s, 'index', sup, 'any') < 0.0005) log.index = closeOnto(H, s, sup, ['index'], { seg: 'tip', gapMM: 0.8 }).index;
  log.thumb = fitThumb(H, s, sup, { abd: [-5, 30], ang: [15, 55], close: false, avoid });
  return { w: w.clone(), hq: hq.clone(), pole: pole.clone(), pose: JSON.parse(JSON.stringify(H.side[s].pose)), log };
}
function solveRest46(M) {
  body46(M, 0);
  const { b, P } = M, sh = (s) => wpos(b[`${s}_UpperArm`]);
  const ref = {};
  const avoid = [P.S.phone, P.S.desk, P.S.blot];
  for (const s of ['L', 'R']) {
    const o = out(M, s);
    ref[s] = restOn46(M, s, P.S.top, V(L.handX[s], 0, L.handZ), V(-o * 0.4, 0.12, -1).normalize(), V(-o * 0.16, -1, 0).normalize(),
      sh(s).add(V(o * 0.5, -0.45, 0.2)), avoid);
  }
  return ref;
}

/** pose the man for film frame f (call on EVERY render, never in a memo) */
export function poseMan46(M, f, stand = false) {
  // pose in the root's OWN frame (desk-local): while posing, the root is detached from whatever holds it in the film (the station's
  // origin group), so every world-space step (bone aims, the arm solve, the hand targets solved once at load) works in desk-local metres.
  // The renderer recomputes the world matrices from the real parent when it draws the frame.
  const parent = M.root.parent; M.root.parent = null; M.root.updateMatrixWorld(true);
  try { if (stand) poseStandInRoot(M, f); else poseInRoot(M, f); } finally { M.root.parent = parent; }
}
function poseInRoot(M, f) {
  body46(M, f);
  const { H } = M;
  for (const s of ['L', 'R']) {
    const r = M.ref[s];
    applyHandPose(H, s, r.pose); H.side[s].poseName = 'restDesk';
    solveArm(H, s, r.w, r.hq, r.pole);
  }
  M.man.updateMatrixWorld(true);
}

/** the hand sweep for the pose currently set (CLAUDE.md 2026-12-19 item 9) */
export function checkMan46(M, label) {
  const S = M.P.S;
  return checkHands(M.man, {
    label,
    support: [{ shape: S.top, side: 'L', digits: ['palm'], tips: 2 }, { shape: S.top, side: 'R', digits: ['palm'], tips: 2 }],
    colliders: [S.phone, S.lip, S.seat, S.armL, S.armR, S.back],
  });
}
export const measureMan46 = (M) => ({ L: measureHand(M.H, 'L'), R: measureHand(M.H, 'R') });
export { checkSequence };

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// ★ V45 v5 POST — STANDING AT THE WINDOW CORNER WITH THE PHONE (REBUILD48 "POST"). Seen only from behind / over his right shoulder.
//   He stands 0.55 m from the glass (desk-local x ≈ 5.15), facing it (−z), head bowed to the phone held in his RIGHT hand in front of his
//   chest (hands.js `phoneHold`: the palm on the phone's back, index/middle/ring wrapped round its left edge, the thumb on the right edge);
//   the left arm hangs relaxed at his side (`relaxed`). Solved ONCE; every frame re-places the arms onto the solved wrists (breath only).
// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
export const STAND46 = { x: 5.15, z: -0.5, ankle: 0.085 };
export const PHONE_IN_HAND46 = { w: 0.0716, l: 0.1476, t: 0.0079 };
function bodyStand46(M, f) {
  const { man, b, H } = M;
  for (const [bn, q] of H.bindLocal) bn.quaternion.copy(q);
  man.position.copy(M.pos0); man.rotation.set(0, M.rot0, 0);
  man.updateMatrixWorld(true);
  for (const s of ['L', 'R']) {
    const o = out(M, s);
    aimBone(b[`${s}_Thigh`], b[`${s}_Calf`], V(o * 0.035, -1, 0.012));
    aimBone(b[`${s}_Calf`], b[`${s}_Foot`], V(o * 0.01, -1, 0.03));
    aimBone(b[`${s}_Foot`], b[`${s}_Toe0`], V(o * 0.18, -0.32, -1));
  }
  man.updateMatrixWorld(true);
  const ay = (wpos(b.L_Foot).y + wpos(b.R_Foot).y) / 2, tz = (wpos(b.L_Thigh).z + wpos(b.R_Thigh).z) / 2, tx = (wpos(b.L_Thigh).x + wpos(b.R_Thigh).x) / 2;
  man.position.y += STAND46.ankle - ay; man.position.z += STAND46.z - tz; man.position.x += STAND46.x - tx;
  man.updateMatrixWorld(true);
  rotateWorld(b.Spine1, AX, 2); rotateWorld(b.Spine2, AX, 3 + breath46(f));
  rotateWorld(b.Neck, AX, 10); rotateWorld(b.Head, AX, 19);
  man.updateMatrixWorld(true);
}
/** the phone's frame in the hand (desk-local): centre, screen normal n, long axis u, width axis w */
function phoneFrame46(M) {
  const b = M.b;
  const sh = wpos(b.R_UpperArm), head = wpos(b.Head);
  const C = V(STAND46.x + 0.0, sh.y - 0.12, STAND46.z - 0.34);
  const eye = head.clone().add(V(0, 0.06, -0.09));
  const n = eye.clone().sub(C).normalize();
  const up = V(0, 1, 0); const u = up.clone().sub(n.clone().multiplyScalar(n.dot(up))).normalize();
  const w = new THREE.Vector3().crossVectors(u, n).normalize();   // to the viewer's right on the screen
  return { C, n, u, w };
}
function solveStand46(M) {
  bodyStand46(M, 0);
  const { H, b } = M;
  const pf = phoneFrame46(M);
  // the phone proxy (box: x = width, y = length, z = thickness), its back face against the palm
  const ph = new THREE.Mesh(new THREE.BoxGeometry(PHONE_IN_HAND46.w, PHONE_IN_HAND46.l, PHONE_IN_HAND46.t), new THREE.MeshBasicMaterial());
  ph.visible = false; ph.name = 'phone in hand';
  const basis = new THREE.Matrix4().makeBasis(pf.w, pf.u, pf.n);
  ph.quaternion.setFromRotationMatrix(basis); ph.position.copy(pf.C);
  M.root.add(ph); M.root.updateMatrixWorld(true);
  const phone = shapeOf(ph, { name: 'phone' });
  // right hand: palm on the back, a little right of and below the centre; fingers across the back toward the left edge
  applyHandPose(H, 'R', 'phoneHold');
  const ray = pf.w.clone().multiplyScalar(-0.72).add(pf.u.clone().multiplyScalar(0.69)).normalize();
  const hq = handQuat(H, 'R', ray, pf.n);
  const palmAt = pf.C.clone().sub(pf.n.clone().multiplyScalar(PHONE_IN_HAND46.t / 2 + 0.008)).add(pf.w.clone().multiplyScalar(0.042)).sub(pf.u.clone().multiplyScalar(0.052));
  const pole = wpos(b.R_UpperArm).add(V(0.32, -0.55, 0.22));
  const w = palmAt.clone().add(V(0, -0.06, 0.05));
  for (let i = 0; i < 10; i++) { solveArm(H, 'R', w, hq, pole); const k = socket(H, 'R', 'palm'); w.add(palmAt.clone().sub(k)); }
  solveArm(H, 'R', w, hq, pole);
  // seat the palm on the back (close the last gap along n)
  for (let i = 0; i < 4; i++) { const d = digitDistance(H, 'R', 'palm', phone, 'any'); if (Math.abs(d - 0.0036) < 0.0004) break; w.add(pf.n.clone().multiplyScalar(d - 0.0036)); solveArm(H, 'R', w, hq, pole); }
  const logR = closeOnto(H, 'R', phone, ['index', 'middle', 'ring'], { seg: 'tip', gapMM: 1.0, wrap: true });
  // the little finger tucks under the phone's bottom edge: open it until no part of it is inside the phone (≤ 0.5 mm)
  for (let k = 0; k <= 12; k++) { const pz = H.side.R.pose.f.pinky, a = [Math.max(10, 60 - 4 * k), Math.max(12, 64 - 4 * k), 0, 6]; a[2] = a[1] * 0.65; setFinger(H, 'R', 4, a); H.side.R.pose.f.pinky = a; if (digitDistance(H, 'R', 'pinky', phone, 'any') > -0.0005) { logR.pinky = { open: k, mm: +(digitDistance(H, 'R', 'pinky', phone, 'any') * 1000).toFixed(1) }; break; } }
  logR.thumb = fitThumb(H, 'R', phone, { abd: [10, 60], ang: [0, 50], close: true, gapMM: 1.0 });
  const R = { w: w.clone(), hq: hq.clone(), pole: pole.clone(), pose: JSON.parse(JSON.stringify(H.side.R.pose)), log: logR };
  // left hand: hanging relaxed beside the thigh, the palm toward it
  const oL = out(M, 'L');
  applyHandPose(H, 'L', 'relaxed');
  const shL = wpos(b.L_UpperArm);
  const wl = shL.clone().add(V(oL * 0.075, -0.54, 0.03));
  const hqL = handQuat(H, 'L', V(-oL * 0.04, -1, 0.1).normalize(), V(-oL, 0, 0.18).normalize());
  const poleL = shL.clone().add(V(oL * 0.15, -0.3, 0.35));
  solveArm(H, 'L', wl, hqL, poleL);
  const Lr = { w: wl.clone(), hq: hqL.clone(), pole: poleL.clone(), pose: JSON.parse(JSON.stringify(H.side.L.pose)), log: {} };
  return { R, L: Lr, phone, phoneMesh: ph, pf: { C: pf.C.toArray(), q: ph.quaternion.toArray() } };
}
function poseStandInRoot(M, f) {
  bodyStand46(M, f);
  const { H } = M;
  for (const s of ['L', 'R']) {
    const r = M.refStand[s];
    applyHandPose(H, s, r.pose); H.side[s].poseName = s === 'R' ? 'phoneHold' : 'relaxed';
    solveArm(H, s, r.w, r.hq, r.pole);
  }
  M.man.updateMatrixWorld(true);
}
/** the hand sweep for the standing pose (held phone, no support) */
export function checkStand46(M, label) {
  return checkHands(M.man, { label, held: [{ side: 'R', shape: M.refStand.phone }], colliders: [] });
}
