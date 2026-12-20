// @ts-nocheck
// ★ V46 BuffettCash, builder V — THE SPINE: BERKSHIRE's ROUND VAULT DOOR (6 m across), its frame, hinge column and the wall it sits in.
//   SHARED with builders C, T and B (copied to /dev/shm/m46/SHARED/). Door-local metres: the door's axis on x = 0, its centre at
//   y = D47.cy, the wall's face at z = 0 (the hall +z, the vault −z), floor y = 0. The door swings OUT (+z) on the hinge column on its
//   right (+x).  <VaultDoor47 deg wheel bolt wall />:
//     deg    the door's opening in degrees (0 closed … ~110 open; ≤ 2°/f)
//     wheel  the control wheel's turn (radians; ≤ 6°/f)
//     bolt   the 24 locking bolts: 1 thrown (locked, into the keepers on the frame), 0 withdrawn
//     wall   { x0, x1, h } the wall's extent (default −15…15, 13 m high); wall={false} draws no wall (frame + door only)
//   Build: piece-by-piece pieces of revolution (flat annuli with exact normals, cylinder walls with radial normals) at 192 segments, POLAR UVs so
//   the brushed steel (CC0 ambientCG Metal009) runs round the door; the face is dark-blue painted steel (CC0 Poly Haven blue_metal_plate
//   normal/roughness); the BERKSHIRE HATHAWAY INC. mark inlaid in brass across the upper field (canvas, v47_tex); 24 chrome locking bolts
//   in a brushed-steel bolt ring, thrown into 24 keepers on the frame; a six-spoke control wheel with a rim and knobs at the centre.
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { bevelBox } from "./mx";
import { pbr, pbrNR, preload } from "./v47_pbr";
import { markTex, MARK } from "./v47_tex";

export const D47 = {
  cy: 3.6, R: 3.0, bore: 2.88, wt: 1.6,          // centre height, rim radius, the bore through the wall, wall thickness
  pin: [3.55, 0.55],                               // the hinge pin (x, z) relative to the door's axis / the wall face
  ringIn: 2.45, ringOut: 2.96,                     // the brushed bolt ring; the painted field is inside ringIn
  zBack: 0.25, zRing: 0.74, zPaint: 0.8, zHub: 0.86, plug: -0.5,
  frame: 3.75,                                     // the frame plate's half-size
  markY: 1.56,                                     // the mark's centre above the axis
};
preload(["Metal009", "blue_metal_plate", "concrete_slab_wall"]);

// ── pieces of revolution with polar UVs (u round the axis in whole tiles, v radial / along z) ──────────────────────────────────
const SEG = 192, TILE = 0.9;
const nT = (r) => Math.max(1, Math.round((2 * Math.PI * r) / TILE));
const mk = (pos, nor, uv, idx) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g; };
const fixW = (g) => {
  const p = g.attributes.position, n = g.attributes.normal, I = g.index.array, A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), N = new THREE.Vector3();
  for (let t = 0; t < I.length; t += 3) { A.fromBufferAttribute(p, I[t]); B.fromBufferAttribute(p, I[t + 1]); C.fromBufferAttribute(p, I[t + 2]); B.sub(A); C.sub(A); B.cross(C); N.fromBufferAttribute(n, I[t]); if (B.dot(N) < 0) { const k = I[t + 1]; I[t + 1] = I[t + 2]; I[t + 2] = k; } }
  g.index.needsUpdate = true; return g;
};
const ann = (r0, r1, z, dir = 1, rU = (r0 + r1) / 2) => {
  const N = nT(rU), pos = [], nor = [], uv = [], idx = [];
  for (let j = 0; j <= SEG; j++) { const a = (j / SEG) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); for (const r of [r0, r1]) { pos.push(r * c, r * s, z); nor.push(0, 0, dir); uv.push((j / SEG) * N, r / TILE); } }
  for (let j = 0; j < SEG; j++) { const a = j * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  return fixW(mk(pos, nor, uv, idx));
};
const wall = (r0, z0, r1, z1, out = true) => {
  const N = nT(Math.max(r0, r1)), pos = [], nor = [], uv = [], idx = [];
  const dr = r1 - r0, dz = z1 - z0, L = Math.hypot(dr, dz) || 1;
  let nr = dz / L, nz = -dr / L; if ((out && nr < 0) || (!out && nr > 0)) { nr = -nr; nz = -nz; }
  for (let j = 0; j <= SEG; j++) { const a = (j / SEG) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); for (const [r, z, t] of [[r0, z0, 0], [r1, z1, 1]]) { pos.push(r * c, r * s, z); nor.push(nr * c, nr * s, nz); uv.push((j / SEG) * N, (t * L) / TILE); } }
  for (let j = 0; j < SEG; j++) { const a = j * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  return fixW(mk(pos, nor, uv, idx));
};
const merge = (l) => mergeGeometries(l);

let G = null;
const geos = () => {
  if (G) return G;
  const { R, ringIn, ringOut, zBack, zRing, zPaint, zHub, plug } = D47;
  G = {
    // the brushed steel: rim, chamfer, the bolt ring, the hub plate; the back and the plug
    steel: merge([
      wall(R, zBack, R, zRing - 0.04, true), wall(R, zRing - 0.04, ringOut, zRing, true), ann(ringIn, ringOut, zRing),
      wall(1.08, zPaint, 1.08, zHub, true), ann(0, 1.08, zHub, 1, 0.6),
      ann(2.76, R, zBack, -1), wall(2.76, zBack, 2.7, plug, true), ann(0, 2.7, plug, -1, 1.4),
    ]),
    // the dark-blue painted face: the step up from the ring, the field, and a turned groove near the hub
    paint: merge([wall(ringIn, zRing, ringIn, zPaint, true), ann(1.24, ringIn, zPaint), wall(1.24, zPaint, 1.24, zPaint - 0.02, false), ann(1.16, 1.24, zPaint - 0.02), wall(1.16, zPaint - 0.02, 1.16, zPaint, true), ann(1.08, 1.16, zPaint)]),
    bolt: (() => { const b = new THREE.CylinderGeometry(0.055, 0.055, 0.46, 48); b.rotateZ(Math.PI / 2); return b; })(),   // along x
    boltCap: (() => { const b = new THREE.SphereGeometry(0.055, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2); b.rotateZ(-Math.PI / 2); return b; })(),
    hex: new THREE.CylinderGeometry(0.045, 0.045, 0.03, 6),
    // the frame plate: 7.5 m square, an opening r 2.92, 10 cm thick, bevelled
    frame: (() => {
      const s = D47.frame, sh = new THREE.Shape(); sh.moveTo(-s, -s); sh.lineTo(s, -s); sh.lineTo(s, s); sh.lineTo(-s, s); sh.lineTo(-s, -s);
      const h = new THREE.Path(); h.absarc(0, 0, 2.92, 0, Math.PI * 2, true); sh.holes.push(h);
      const g = new THREE.ExtrudeGeometry(sh, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3, curveSegments: 192 });
      g.translate(0, 0, 0.004); return g;
    })(),
    bore: (() => { const b = new THREE.CylinderGeometry(D47.bore, D47.bore, D47.wt + 0.01, 192, 1, true); b.rotateX(Math.PI / 2); return b; })(),
  };
  return G;
};

let MM = null;
export const DOOR47_MATS = new Set();
export const doorMats = () => {
  if (MM) return MM;
  const steel = (tint, rough, extra = {}) => new THREE.MeshPhysicalMaterial({ ...pbr("Metal009", 1, 1), color: tint, roughness: rough, metalness: 0.92, envMapIntensity: 0.8, normalScale: new THREE.Vector2(0.5, 0.5), ...extra });
  MM = {
    steel: steel("#C4CEDC", 0.8, { clearcoat: 0.2, clearcoatRoughness: 0.35 }),
    frame: new THREE.MeshPhysicalMaterial({ ...pbr("Metal009", 4, 4), color: "#8E9DB4", roughness: 0.9, metalness: 0.85, envMapIntensity: 0.65 }),
    bore: new THREE.MeshStandardMaterial({ ...pbr("Metal009", 8, 2), color: "#7F8EA6", roughness: 0.95, metalness: 0.8, envMapIntensity: 0.5, side: THREE.BackSide }),
    paint: new THREE.MeshPhysicalMaterial({ ...pbrNR("blue_metal_plate", 3, 3), color: "#1A3560", roughness: 0.55, metalness: 0.35, clearcoat: 0.5, clearcoatRoughness: 0.25, envMapIntensity: 0.7 }),
    chrome: new THREE.MeshStandardMaterial({ color: "#E4EBF5", roughness: 0.14, metalness: 1.0, envMapIntensity: 1.1 }),
    knob: new THREE.MeshStandardMaterial({ ...pbr("Metal009", 0.5, 0.5), color: "#D6DEEA", roughness: 0.4, metalness: 1.0, envMapIntensity: 1.0 }),
    brass: new THREE.MeshStandardMaterial({ map: markTex(), alphaTest: 0.45, roughness: 0.3, metalness: 1.0, envMapIntensity: 1.2, color: "#FFFFFF" }),
    wallC: new THREE.MeshStandardMaterial({ ...pbr("concrete_slab_wall", 6, 3), color: "#3B4E6E", roughness: 1.0, metalness: 0.0, envMapIntensity: 0.3 }),
  };
  for (const m of Object.values(MM)) DOOR47_MATS.add(m);
  return MM;
};

// ── the bolts: 24 over the 296° away from the hinge (none within ±32° of +x, where the hinge column stands) ────────────────────
export const BOLT_A = Array.from({ length: 24 }, (_, i) => (32 + (i + 0.5) * (296 / 24)) * (Math.PI / 180));
const BOLT_R0 = 2.5, BOLT_THROW = 0.2;   // a withdrawn bolt spans r 2.5–2.96; thrown it reaches r 3.16 (into its keeper)

const DoorLeaf = ({ wheel, bolt }) => {
  const M = doorMats(), g = geos();
  const rb = BOLT_R0 + bolt * BOLT_THROW;
  return (
    <group>
      <mesh geometry={g.steel} material={M.steel} />
      <mesh geometry={g.paint} material={M.paint} />
      {/* the inlaid brass mark across the upper field (5 mm proud of the paint) */}
      <mesh position={[0, D47.markY, D47.zPaint + 0.005]} material={M.brass}><planeGeometry args={[MARK.w * 0.77, MARK.h * 0.77]} /></mesh>
      {/* the 24 locking bolts on the bolt ring, each between two guide blocks */}
      {BOLT_A.map((a, i) => (
        <group key={"b" + i} rotation={[0, 0, a]}>
          <mesh geometry={g.bolt} material={M.chrome} position={[rb + 0.23, 0, D47.zRing + 0.062]} />
          <mesh geometry={g.boltCap} material={M.chrome} position={[rb + 0.46, 0, D47.zRing + 0.062]} />
          {[-1, 1].map((s) => <mesh key={s} geometry={bevelBox(0.16, 0.05, 0.12, 0.01)} material={M.knob} position={[2.62, s * 0.09, D47.zRing + 0.062]} />)}
        </group>
      ))}
      {/* the control wheel: boss, six spokes, a rim ring, a knob at each spoke's end */}
      <group position={[0, 0, D47.zHub]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.07]} material={M.knob}><cylinderGeometry args={[0.26, 0.32, 0.14, 96]} /></mesh>
        {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + 0.2; return <mesh key={"hx" + i} geometry={g.hex} material={M.chrome} position={[0.78 * Math.cos(a), 0.78 * Math.sin(a), 0.02]} rotation={[Math.PI / 2, 0, 0]} />; })}
        <group rotation={[0, 0, wheel]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.24]} material={M.chrome}><cylinderGeometry args={[0.16, 0.2, 0.2, 96]} /></mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.355]} material={M.knob}><cylinderGeometry args={[0.1, 0.14, 0.03, 64]} /></mesh>
          <mesh position={[0, 0, 0.27]} material={M.chrome}><torusGeometry args={[1.02, 0.055, 24, 160]} /></mesh>
          {Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2; return (
            <group key={"s" + i} rotation={[0, 0, a]}>
              <mesh position={[0.6, 0, 0.27]} rotation={[0, 0, Math.PI / 2]} material={M.chrome}><cylinderGeometry args={[0.04, 0.055, 0.86, 32]} /></mesh>
              <mesh position={[1.14, 0, 0.27]} rotation={[0, 0, Math.PI / 2]} material={M.chrome}><cylinderGeometry args={[0.035, 0.035, 0.2, 32]} /></mesh>
              <mesh position={[1.3, 0, 0.27]} material={M.chrome}><sphereGeometry args={[0.085, 48, 24]} /></mesh>
            </group>
          ); })}
        </group>
      </group>
      {/* the two hinge arms from the rim to the pin, ending in knuckles */}
      {[-1.2, 1.2].map((y) => (
        <group key={"arm" + y}>
          <mesh geometry={bevelBox(D47.pin[0] - 2.55 + 0.1, 0.36, 0.3, 0.03)} material={M.steel} position={[(2.55 + D47.pin[0]) / 2 - 0.05, y, D47.pin[1]]} />
          <mesh position={[D47.pin[0], y, D47.pin[1]]} material={M.steel}><cylinderGeometry args={[0.22, 0.22, 0.7, 64]} /></mesh>
        </group>
      ))}
    </group>
  );
};

/** the door in its frame and wall. See the header for the props. */
export const VaultDoor47 = ({ deg = 0, wheel = 0, bolt = 0, wall: W = {} }) => {
  const M = doorMats(), g = geos();
  const th = (deg * Math.PI) / 180;
  const wallGeo = useMemo(() => {
    if (W === false) return null;
    const x0 = W.x0 ?? -15, x1 = W.x1 ?? 15, h = W.h ?? 13;
    const sh = new THREE.Shape(); sh.moveTo(x0, 0); sh.lineTo(x1, 0); sh.lineTo(x1, h); sh.lineTo(x0, h); sh.lineTo(x0, 0);
    const hole = new THREE.Path(); hole.absarc(0, D47.cy, D47.bore, 0, Math.PI * 2, true); sh.holes.push(hole);
    const geo = new THREE.ExtrudeGeometry(sh, { depth: D47.wt, bevelEnabled: false, curveSegments: 192 }); geo.translate(0, 0, -D47.wt);
    // world-scale UVs on the face (the concrete's board marks 1 repeat per 4 m)
    const p = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + (Math.abs(p.getZ(i) + D47.wt / 2) < D47.wt / 2 - 0.01 ? p.getZ(i) : 0)) / 24, p.getY(i) / 13);
    uv.needsUpdate = true;
    return geo;
  }, [W === false, W.x0, W.x1, W.h]);
  return (
    <group>
      {wallGeo && <mesh geometry={wallGeo} material={M.wallC} />}
      {wallGeo && <mesh geometry={g.bore} material={M.bore} position={[0, D47.cy, -D47.wt / 2]} />}
      <group position={[0, D47.cy, 0]}>
        <mesh geometry={g.frame} material={M.frame} />
        {/* hex bolts round the frame plate's edge */}
        {Array.from({ length: 36 }, (_, i) => {
          const side = Math.floor(i / 9), k = (i % 9) - 4, e = D47.frame - 0.16, t = k * 0.82;
          const [x, y] = side === 0 ? [t, e] : side === 1 ? [e, -t] : side === 2 ? [-t, -e] : [-e, t];
          return <mesh key={"fb" + i} geometry={g.hex} material={M.knob} position={[x, y, 0.135]} rotation={[Math.PI / 2, 0, 0]} />;
        })}
        {/* the 24 keepers the bolts throw into */}
        {BOLT_A.map((a, i) => (
          <group key={"kp" + i} rotation={[0, 0, a]}>
            <mesh geometry={bevelBox(0.3, 0.26, 0.74, 0.03)} material={M.frame} position={[3.2, 0, 0.124 + 0.37]} />
          </group>
        ))}
        {/* the hinge column: the fixed knuckles on their brackets, the pin through all, caps */}
        <mesh position={[D47.pin[0], 0, D47.pin[1]]} material={M.chrome}><cylinderGeometry args={[0.09, 0.09, 4.2, 48]} /></mesh>
        {[[-2.0, 0.55], [0, 1.6], [2.0, 0.55]].map(([y, len]) => (
          <group key={"kn" + y}>
            <mesh position={[D47.pin[0], y, D47.pin[1]]} material={M.frame}><cylinderGeometry args={[0.22, 0.22, len, 64]} /></mesh>
            <mesh geometry={bevelBox(0.4, len * 0.9, D47.pin[1] - 0.12, 0.03)} material={M.frame} position={[D47.pin[0] + 0.05, y, (D47.pin[1] + 0.12) / 2 + 0.01]} />
          </group>
        ))}
        {[-2.3, 2.3].map((y) => <mesh key={"cap" + y} position={[D47.pin[0], y, D47.pin[1]]} material={M.chrome}><cylinderGeometry args={[0.16, 0.16, 0.05, 48]} /></mesh>)}
        {/* the door, swung on the pin */}
        <group position={[D47.pin[0], 0, D47.pin[1]]} rotation={[0, th, 0]}>
          <group position={[-D47.pin[0], 0, -D47.pin[1]]}><DoorLeaf wheel={wheel} bolt={bolt} /></group>
        </group>
      </group>
    </group>
  );
};
