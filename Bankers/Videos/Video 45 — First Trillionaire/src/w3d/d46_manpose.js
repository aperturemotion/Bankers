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
export function poseMan46(M, f) {
  // pose in the root's OWN frame (desk-local): while posing, the root is detached from whatever holds it in the film (the station's
  // origin group), so every world-space step (bone aims, the arm solve, the hand targets solved once at load) works in desk-local metres.
  // The renderer recomputes the world matrices from the real parent when it draws the frame.
  const parent = M.root.parent; M.root.parent = null; M.root.updateMatrixWorld(true);
  try { poseInRoot(M, f); } finally { M.root.parent = parent; }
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
