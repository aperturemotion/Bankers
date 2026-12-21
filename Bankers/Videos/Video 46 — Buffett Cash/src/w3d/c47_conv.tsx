// @ts-nocheck
// ★ V46 builder C — THE CONVEYORS AND THE STREAM.
//   RollerLine: a real gravity/powered roller conveyor along a flat path — brushed-steel rollers every 0.125 m, two navy-painted side
//   channels with a lip, square-tube legs with braces and foot plates every ~1.9 m. BeltIncline: a cleated rubber belt in deep side frames
//   on legs, with its head pulley drum. FeedHood: the enclosed sheet-steel hood a line runs out of / into (hides where a stream starts).
//   Stream: the bricks riding a path, ONE InstancedMesh, every brick's pose a pure function of f (fresh matrix per instance per frame).
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { rnd } from "./kit";
import { bevelBox } from "./mx";
import { PAL } from "./clean46";
import { BRK, brickMats } from "./c47_tex";

export const CW = 0.70;            // inner width between the channels
let M = null;
// ★ V46 v2 (clean style): plain matte/brushed materials from the clean palette, no texture packs (Fern-like: simple forms, soft materials)
export const convMats = () => {
  if (M) return M;
  M = {
    roller: new THREE.MeshStandardMaterial({ color: "#d3d7dc", metalness: 0.75, roughness: 0.32 }),
    paint: new THREE.MeshStandardMaterial({ color: PAL.STEEL_DK, metalness: 0.45, roughness: 0.45 }),
    paintDark: new THREE.MeshStandardMaterial({ color: "#4a5058", metalness: 0.45, roughness: 0.5 }),
    galv: new THREE.MeshStandardMaterial({ color: PAL.STEEL, metalness: 0.6, roughness: 0.45 }),
    belt: new THREE.MeshStandardMaterial({ color: "#2e3135", metalness: 0, roughness: 0.9 }),
    rubber: new THREE.MeshStandardMaterial({ color: "#232528", roughness: 0.9 }),
    hood: new THREE.MeshStandardMaterial({ color: PAL.STEEL, metalness: 0.55, roughness: 0.45 }),
  };
  return M;
};
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _X = new THREE.Vector3(), _Y = new THREE.Vector3(), _Z = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);
// a basis from a tangent: x along it, y up (tilted with a slope), z to its right
const basis = (t, out) => {
  _X.set(t[0], t[1], t[2]).normalize();
  _Z.crossVectors(_X, _up).normalize();
  _Y.crossVectors(_Z, _X).normalize();
  out.makeBasis(_X, _Y, _Z);
  return out;
};
/** instanced pieces laid along a path: place(s) → [{ s, off: [right, up], scale: [sx, sy, sz], rot? }] */
const alongPath = (path, geo, mat, items) => {
  const m = new THREE.InstancedMesh(geo, mat, items.length);
  const R = new THREE.Matrix4();
  items.forEach((it, i) => {
    const { p, t } = path.at(it.s);
    basis(t, R);
    _v.set(p[0], p[1], p[2]).add(_Z.clone().multiplyScalar(it.off[0])).add(_Y.clone().multiplyScalar(it.off[1]));
    _q.setFromRotationMatrix(R);
    if (it.rot) _q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(...it.rot)));
    _s.set(...(it.scale || [1, 1, 1]));
    m.setMatrixAt(i, new THREE.Matrix4().compose(_v.clone(), _q.clone(), _s.clone()));
  });
  m.instanceMatrix.needsUpdate = true; m.frustumCulled = false;
  return m;
};
const range = (a, b, step) => { const o = []; for (let s = a; s <= b + 1e-6; s += step) o.push(s); return o; };

/** the roller conveyor along path from s0 to s1 (path y = the rollers' top) */
export const RollerLine = ({ path, s0 = 0, s1 = path.len, legEvery = 1.9, noLeg = null }) => {
  const objs = useMemo(() => {
    const K = convMats();
    const rGeo = new THREE.CylinderGeometry(0.03, 0.03, CW + 0.02, 24); rGeo.rotateX(Math.PI / 2);   // axis along local z (across the line)
    const rollers = alongPath(path, rGeo, K.roller, range(s0 + 0.06, s1 - 0.06, 0.125).map((s) => ({ s, off: [0, -0.03] })));
    // the side channels: one short box per 0.25 m (they follow the curve), 0.16 deep, 0.035 thick, lip 0.035 over the rollers
    const step = 0.25, cGeo = bevelBox(step + 0.004, 0.16, 0.035, 0.006, 2);
    const ch = [];
    for (const s of range(s0 + step / 2, s1 - step / 2, step)) for (const k of [-1, 1]) ch.push({ s, off: [k * (CW / 2 + 0.035), -0.045] });
    const channels = alongPath(path, cGeo, K.paint, ch);
    // legs (two per station), a cross tie and a foot plate
    const lg = [], ties = [], feet = [];
    for (const s of range(s0 + 0.4, s1 - 0.4, legEvery)) {
      if (noLeg && noLeg(path.at(s).p)) continue;
      const y = path.at(s).p[1];
      for (const k of [-1, 1]) {
        lg.push({ s, off: [k * (CW / 2 + 0.035), -(y - 0.13) / 2 - 0.125], scale: [1, (y - 0.13) / 1, 1] });
        feet.push({ s, off: [k * (CW / 2 + 0.035), -y + 0.006] });
      }
      ties.push({ s, off: [0, -y * 0.55] });
    }
    const legs = alongPath(path, bevelBox(0.05, 1, 0.05, 0.006, 2), K.paintDark, lg);
    const tie = alongPath(path, bevelBox(0.04, 0.04, CW + 0.07, 0.005, 2), K.paintDark, ties);
    const foot = alongPath(path, bevelBox(0.14, 0.012, 0.14, 0.003, 2), K.galv, feet);
    return [rollers, channels, legs, tie, foot];
  }, [path, s0, s1, legEvery]);
  return <group>{objs.map((o, i) => <primitive key={i} object={o} />)}</group>;
};

/** the cleated incline belt from s0 to s1 of path (path y = the belt's top); cleats ride with the belt at v m/f */
export const BeltIncline = ({ path, s0, s1, f, v }) => {
  const K = convMats();
  const st = useMemo(() => {
    const len = s1 - s0, mid = path.at((s0 + s1) / 2);
    // the belt: one long slab (top run) + the return run beneath, both along the straight incline
    const a = path.at(s0).p, b = path.at(s1).p, t = mid.t;
    const R = new THREE.Matrix4(); basis(t, R);
    const q = new THREE.Quaternion().setFromRotationMatrix(R);
    const c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    const side = [], legs = [];
    for (const k of [-1, 1]) side.push({ s: (s0 + s1) / 2, off: [k * (CW / 2 + 0.05), -0.08], scale: [len + 0.3, 1, 1] });
    for (const s of range(s0 + 0.8, s1 - 0.6, 2.1)) {
      const y = path.at(s).p[1];
      for (const k of [-1, 1]) legs.push({ s, off: [k * (CW / 2 + 0.05), 0], scale: [1, 1, 1], y });
    }
    // legs: vertical posts from the floor to under the frame (world-vertical, so built directly)
    const legGeo = bevelBox(0.07, 1, 0.07, 0.008, 2);
    const lm = new THREE.InstancedMesh(legGeo, K.paintDark, legs.length);
    legs.forEach((L, i) => {
      const { p } = path.at(L.s); const Rb = new THREE.Matrix4(); basis(path.at(L.s).t, Rb);
      const zv = new THREE.Vector3().setFromMatrixColumn(Rb, 2);
      const h = L.y - 0.22;
      lm.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(p[0] + zv.x * L.off[0], h / 2, p[2] + zv.z * L.off[0]), new THREE.Quaternion(), new THREE.Vector3(1, h, 1)));
    });
    lm.instanceMatrix.needsUpdate = true; lm.frustumCulled = false;
    const sides = alongPath(path, bevelBox(1, 0.22, 0.04, 0.008, 2), K.paint, side);
    return { c, q, len, sides, lm };
  }, [path, s0, s1]);
  // cleats: thin rubber ribs across the belt every 0.9 m, moving with it (deterministic from f)
  const cleats = [];
  const P = 0.9, off = ((v * f) % P + P) % P;
  for (let s = s0 + off; s < s1 - 0.05; s += P) {
    const { p, t } = path.at(s); const R = new THREE.Matrix4(); basis(t, R);
    const q = new THREE.Quaternion().setFromRotationMatrix(R);
    const yv = new THREE.Vector3().setFromMatrixColumn(R, 1);
    cleats.push(<mesh key={s.toFixed(3)} material={K.rubber} position={[p[0] + yv.x * 0.025, p[1] + yv.y * 0.025, p[2] + yv.z * 0.025]} quaternion={q}><boxGeometry args={[0.03, 0.05, CW - 0.04]} /></mesh>);
  }
  return (
    <group>
      <group position={st.c} quaternion={st.q}>
        <mesh material={K.belt} position={[0, -0.012, 0]}><boxGeometry args={[st.len + 0.3, 0.024, CW - 0.02]} /></mesh>
        <mesh material={K.belt} position={[0, -0.17, 0]}><boxGeometry args={[st.len, 0.02, CW - 0.06]} /></mesh>
        {/* the head and tail drums */}
        {[-1, 1].map((k) => <mesh key={k} material={K.roller} position={[k * (st.len / 2 + 0.12), -0.09, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.09, 0.09, CW + 0.02, 48]} /></mesh>)}
      </group>
      <primitive object={st.sides} />
      <primitive object={st.lm} />
      {cleats}
    </group>
  );
};

/** the enclosed hood a line runs through (sheet steel on a frame), centred on path(s), length len */
export const FeedHood = ({ path, s, len = 2.2, h = 0.75 }) => {
  const K = convMats();
  const { p, t } = path.at(s);
  const R = new THREE.Matrix4(); basis(t, R); const q = new THREE.Quaternion().setFromRotationMatrix(R);
  const W2 = CW + 0.26;
  return (
    <group position={[p[0], p[1], p[2]]} quaternion={q}>
      <mesh material={K.hood} position={[0, h - 0.05, 0]} geometry={bevelBox(len, 0.05, W2 + 0.06, 0.01, 2)} />
      {[-1, 1].map((k) => <mesh key={k} material={K.hood} position={[0, (h - 0.1) / 2 - 0.12, k * (W2 / 2)]} geometry={bevelBox(len, h + 0.02, 0.04, 0.008, 2)} />)}
      {/* the mouth's frame and a rubber flap curtain's top bar */}
      {[-1, 1].map((k) => <mesh key={"f" + k} material={K.paint} position={[k * (len / 2), h / 2 - 0.1, 0]} geometry={bevelBox(0.06, h + 0.1, W2 + 0.14, 0.01, 2)} />)}
      <mesh material={K.rubber} position={[-len / 2 - 0.035, h - 0.16, 0]}><boxGeometry args={[0.012, 0.12, W2 - 0.02]} /></mesh>
    </group>
  );
};

// ── THE STREAM ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
let BGEO = null;
export const brickGeo = () => (BGEO ??= new RoundedBoxGeometry(BRK.w, BRK.h, BRK.d, 1, 0.005));
/** bricks riding path at v m/f: rows every pitch, lanes across (offsets in m); visible only for s in [sMin, sMax]; seed varies jitter.
 *  extra(s, i) → optional { dy, rx } for a drop at the end (the hopper). */
//  loop: extra length of the stream's ring past the path end (so a bundle leaving the end can finish its drop before it wraps to the start)
export const Stream = ({ path, f, v = 0.06, pitch = 0.4, lanes = [-0.2, 0, 0.2], sMin = 0, sMax = path.len, seed = 1, phase = 0, drop = null, loop = 0 }) => {
  const mesh = useMemo(() => {
    const n = Math.ceil((path.len + loop) / pitch) * lanes.length;
    const m = new THREE.InstancedMesh(brickGeo(), brickMats(), n);
    m.frustumCulled = false;
    const col = new THREE.Color();
    for (let i = 0; i < n; i++) { col.setRGB(1, 1, 1).multiplyScalar(0.9 + 0.1 * rnd(seed * 100 + i)); m.setColorAt(i, col); }
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    return m;
  }, [path, pitch, lanes.length, seed, loop]);
  const rows = Math.ceil((path.len + loop) / pitch), R = new THREE.Matrix4();
  const zero = new THREE.Matrix4().makeScale(0, 0, 0);
  let k = 0;
  for (let r = 0; r < rows; r++) {
    const s = (((r * pitch + v * f + phase) % (rows * pitch)) + rows * pitch) % (rows * pitch);
    for (let l = 0; l < lanes.length; l++, k++) {
      const id = r * 7 + l;
      if (s < sMin || s > sMax) { mesh.setMatrixAt(k, zero.clone()); continue; }
      const { p, t } = path.at(s);
      basis(t, R);
      const yv = new THREE.Vector3().setFromMatrixColumn(R, 1), zv = new THREE.Vector3().setFromMatrixColumn(R, 2);
      const across = lanes[l] + (rnd(seed * 31 + id) - 0.5) * 0.03, along = (rnd(seed * 17 + id) - 0.5) * 0.04;
      const xv = new THREE.Vector3().setFromMatrixColumn(R, 0);
      const pos = new THREE.Vector3(p[0], p[1], p[2]).addScaledVector(yv, BRK.h / 2 + 0.001).addScaledVector(zv, across).addScaledVector(xv, along);
      const q = new THREE.Quaternion().setFromRotationMatrix(R).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), (rnd(seed * 53 + id) - 0.5) * 0.08));
      if (drop) { const d = drop(s, id); if (d) { pos.y += d.dy; pos.x += d.dx ?? 0; q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), d.rz ?? 0)); if (d.hide) { mesh.setMatrixAt(k, zero.clone()); continue; } } }
      mesh.setMatrixAt(k, new THREE.Matrix4().compose(pos, q, new THREE.Vector3(1, 1, 1)));
    }
  }
  mesh.count = k;
  mesh.instanceMatrix.needsUpdate = true;
  return <primitive object={mesh} />;
};
