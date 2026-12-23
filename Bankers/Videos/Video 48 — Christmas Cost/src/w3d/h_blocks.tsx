// @ts-nocheck
// ★ V41 builder H — THE DOMINO LINE's blocks (h_chain.ts has the path, the dates and the physics):
//   · NEAR blocks 0 … NN−1 (the ones the camera ever comes close to): each its own meshes — the note stack (a rounded box: 6 mm radius
//     on every edge, the $100 face front and back, the cut note edges on the sides and top), its own gold strap (2 mm proud all round,
//     a true band with sharp paper edges, its own date), the outermost note's top curling off the back face; real shadow-map shadows;
//   · FAR blocks NN … 2949: two InstancedMeshes (the same stack and band, 1 segment of rounding; the strap's date from a 92-cell
//     atlas chosen per instance); no shadow-map shadows (outside the key's tight box) — instead a soft projected shadow per block
//     (a parallelogram along the key's direction, following the block's tilt) and a contact dark under its foot. ONE level of detail
//     per block for the whole film (never a pop);
//   · the GOLD block (DEC 31 · 2034) on its black-marble plinth with brass cap and plaque edge, under a small warm spot.
//   Every block's pose is h_chain.blockMatrix(i, θ_i(f)) — the same numbers the checks prove.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { BLK, STRAP, T_C, N_DAYS, GOLD_BLK, anglesAt, blockMatrix, rest, pathAt, TAB, SIM, dateOf } from "./h_chain";
import { noteFaceTex, edgeSideTex, edgeTopTex, strapTex, atlasTex, ATLAS, SB, goldFaceTex, goldBumpTex, marbleTex, softRectTex, blobTex, stoneTex } from "./h_tex";

export const NN = 28;                                     // near (fully detailed, shadow-casting) blocks
// the key (the station's light; h_blocks projects the far blocks' soft shadows along the same direction)
// ★ rev 1b (rule 20, the close shots f0–90): the key comes from the upper LEFT and a little BEHIND the first blocks, so block 0 and
//   its neighbours throw their shadows forward-right onto the pale marble runner — the camera's side of the line, where every shot sees
//   them (from the front-left they fell behind the line and were hidden). The straps facing the lens are lit by the soft frontal fill.
//   (One shadow-casting light only: a second shadowed light — spot or directional — went fully black on SwiftShader.)
export const HKEY = { target: [0.35, 0.3, -4.1], key: [-5.4, 7.2, -3.6], box: 4.7 };
const L = (() => { const k = HKEY.key, n = Math.hypot(k[0], k[1], k[2]); return [-k[0] / n, -k[1] / n, -k[2] / n]; })();
// the gold block stands a little apart (0.55 m after block 2949) on its plinth
export const GOLD_AT = (() => { const p = pathAt(2949 * BLK.d + 0.55); return { x: p.x, z: p.z, yaw: Math.atan2(-p.hx, -p.hz) }; })();
// ── geometry ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const bodyGeo = (seg) => { const g = new RoundedBoxGeometry(BLK.W, BLK.H, BLK.T, seg, BLK.r); g.translate(0, BLK.H / 2, 0); return g; };
/** the strap: a closed band round the stack (outer rounded rectangle ws × tsz, corner radius rs), height h at centre y; the side wall's
 *  u runs along the perimeter as h_tex.SB lays it out; the top and bottom rims close it 1 mm inside the stack (never seen) */
const strapGeo = (cseg = 6) => {
  const { ws, tsz, rs, P } = SB, hw = ws / 2, ht = tsz / 2, y0 = STRAP.y - STRAP.h / 2, y1 = STRAP.y + STRAP.h / 2;
  // perimeter points (x, z, nx, nz, s) clockwise from above, from (−hw, 0) heading +z
  const pts = [];
  const push = (x, z, nx, nz) => { const q = pts[pts.length - 1]; const s = q ? q[4] + Math.hypot(x - q[0], z - q[1]) : 0; pts.push([x, z, nx, nz, s]); };
  const corner = (cx, cz, a0) => { for (let k = 0; k <= cseg; k++) { const a = a0 - (k / cseg) * (Math.PI / 2); push(cx + rs * Math.cos(a), cz + rs * Math.sin(a), Math.cos(a), Math.sin(a)); } };
  push(-hw, 0, -1, 0); push(-hw, ht - rs, -1, 0);
  corner(-hw + rs, ht - rs, Math.PI);                 // to (−hw+rs, ht)
  push(hw - rs, ht, 0, 1);
  corner(hw - rs, ht - rs, Math.PI / 2);              // to (hw, ht−rs)
  push(hw, -ht + rs, 1, 0);
  corner(hw - rs, -ht + rs, 0);                       // to (hw−rs, −ht)
  push(-hw + rs, -ht, 0, -1);
  corner(-hw + rs, -ht + rs, -Math.PI / 2);           // to (−hw, −ht+rs)
  push(-hw, 0, -1, 0);
  const S = pts[pts.length - 1][4];
  const pos = [], nor = [], uv = [], idx = [];
  for (const p of pts) { for (const y of [y0, y1]) { pos.push(p[0], y, p[1]); nor.push(p[2], 0, p[3]); uv.push(p[4] / S, y === y0 ? 0 : 1); } }
  for (let i = 0; i < pts.length - 1; i++) { const a = i * 2, b = a + 2; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const side = new THREE.BufferGeometry();
  side.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); side.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); side.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  side.setIndex(idx);
  // rims: from the band's outer edge to 1 mm inside the stack's face
  const inset = BLK.ts + 0.001;
  const rim = (y, up) => {
    const P2 = [], N2 = [], U2 = [], I2 = [];
    pts.forEach((p) => { P2.push(p[0], y, p[1], p[0] - p[2] * inset, y, p[1] - p[3] * inset); N2.push(0, up, 0, 0, up, 0); U2.push(p[4] / S, up > 0 ? 1 : 0, p[4] / S, up > 0 ? 1 : 0); });
    for (let i = 0; i < pts.length - 1; i++) { const a = i * 2, b = a + 2; if (up > 0) I2.push(a, a + 1, b, b, a + 1, b + 1); else I2.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P2, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N2, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U2, 2)); g.setIndex(I2);
    return g;
  };
  return mergeGeometries([side.toNonIndexed(), rim(y1, 1).toNonIndexed(), rim(y0, -1).toNonIndexed()]);
};
// the outermost note's top curling off the back face (≤ 3.4 mm at its top corners; inside the hull's margin where any block can touch)
export const CURL = { h: 0.035, z0: 0.0006, z1: 0.0028, zc: 0.0008 };
const curlGeo = () => {
  const w = BLK.W - 2 * BLK.r - 0.002, g = new THREE.PlaneGeometry(w, CURL.h, 12, 8);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i) + BLK.H - CURL.h / 2 - 0.0035, t = (y - (BLK.H - CURL.h - 0.0035)) / CURL.h;
    const z = BLK.T / 2 + CURL.z0 + CURL.z1 * t * t + CURL.zc * Math.pow(Math.abs(2 * x / BLK.W), 2) * t;
    p.setXYZ(i, x, y, z); uv.setXY(i, 0.5 + x / BLK.W, y / BLK.H);
  }
  g.computeVertexNormals(); return g;
};
// ── materials (shared) ────────────────────────────────────────────────────────────────────────────────────────────────────────
let MT = null;
const mats = () => {
  if (MT) return MT;
  const face = new THREE.MeshStandardMaterial({ map: noteFaceTex(), color: "#FFFFFF", roughness: 0.72, metalness: 0, envMapIntensity: 0.36 });
  const side = new THREE.MeshStandardMaterial({ map: edgeSideTex(), color: "#FFFFFF", roughness: 0.88, envMapIntensity: 0.35 });
  const top = new THREE.MeshStandardMaterial({ map: edgeTopTex(), color: "#FFFFFF", roughness: 0.88, envMapIntensity: 0.35 });
  const bottom = new THREE.MeshStandardMaterial({ map: edgeTopTex(), color: "#9AA69A", roughness: 0.9 });
  const curl = new THREE.MeshStandardMaterial({ map: noteFaceTex(), color: "#FFFFFF", roughness: 0.7, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, envMapIntensity: 0.5 });
  const strapM = (map) => new THREE.MeshStandardMaterial({ map, color: "#FFFFFF", roughness: 0.4, metalness: 0.42, envMapIntensity: 1.05 });
  // the far straps: one atlas, the cell per instance (aCell). The 95 dated cells go to the far blocks that ever come near enough to read:
  // the lane just past the near ones and the ends of the last five rows of the field (nearest the gold block); every other far block's
  // strap carries an unstamped date box (it is never closer than ~13 m, deep in the fog) — no block ever shows a wrong date
  const cellIdx = cellIndex();
  const atlas = atlasTex(cellIdx);
  const strapFar = strapM(atlas);
  strapFar.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aCell;")
      .replace("#include <uv_vertex>", `#include <uv_vertex>\n#ifdef USE_MAP\n vMapUv = vec2((mod(aCell, ${ATLAS.cols}.0) + vMapUv.x) / ${ATLAS.cols}.0, 1.0 - (floor(aCell / ${ATLAS.cols}.0) + 1.0 - vMapUv.y) / ${ATLAS.rows}.0);\n#endif`);
  };
  strapFar.customProgramCacheKey = () => "h_strap_atlas";
  const shadowM = (map, k) => new THREE.MeshBasicMaterial({ map, color: "#000000", transparent: true, opacity: k, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  MT = { face, side, top, bottom, curl, strapM, strapFar, cellIdx, body: [side, side, top, bottom, face, face],
    proj: shadowM(softRectTex(), 0.5), projNear: shadowM(softRectTex(), 0.34), contact: shadowM(blobTex(), 0.55) };
  return MT;
};
let CELLS = null;
const cellIndex = () => {
  if (CELLS) return CELLS.list;
  const list = []; for (let i = NN; i < NN + 16; i++) list.push(i);
  const cand = []; for (let i = 200; i < N_DAYS; i++) { const r = rest(i); if (r.z > -14.2 && r.x < 6.8) cand.push([Math.hypot(r.x - 1, r.z + 7), i]); }
  cand.sort((a, b) => a[0] - b[0]); for (const [, i] of cand) if (list.length < ATLAS.cols * ATLAS.rows - 1) list.push(i);
  list.push(-1);                                    // the last cell: the unstamped date box
  const map = new Map(); list.forEach((i, k) => map.set(i, k));
  CELLS = { list, map }; return list;
};
const cellOf = (i) => { cellIndex(); return CELLS.map.has(i) ? CELLS.map.get(i) : ATLAS.cols * ATLAS.rows - 1; };
// ── the projected soft shadow and the contact dark of block i at angle th (into m: a 4×4 column-major affine of a unit XZ quad) ──
const _m = new Float32Array(16);
const projShadow = (i, th, out) => {
  const m = blockMatrix(i, th, _m);
  const ex = [m[0], m[1], m[2]];                                          // the block's x axis (horizontal)
  const bx = m[12] + m[8] * 0, bz = m[14];                                 // base centre (the block's origin, on the floor when upright)
  const tx = m[4] * BLK.H + m[12], ty = m[5] * BLK.H + m[13], tz = m[6] * BLK.H + m[14];   // top centre
  const t = -ty / L[1], px = tx + L[0] * t, pz = tz + L[2] * t;           // projected along the key onto the floor
  const vx = px - bx, vz = pz - bz, wq = BLK.W + 0.05;
  // the quad's local z runs from the base (−0.5, pulled back by half the thickness) to the projected top (+0.5)
  const fx = -m[8], fz = -m[10], fl = Math.hypot(fx, fz) || 1;           // forward (horizontal)
  const b0x = bx - (fx / fl) * BLK.T * 0.6, b0z = bz - (fz / fl) * BLK.T * 0.6;
  const Vx = px - b0x, Vz = pz - b0z;
  out[0] = ex[0] * wq; out[1] = 0; out[2] = ex[2] * wq; out[3] = 0;
  out[4] = 0; out[5] = 1; out[6] = 0; out[7] = 0;
  out[8] = Vx; out[9] = 0; out[10] = Vz; out[11] = 0;
  out[12] = b0x + Vx / 2; out[13] = 0.0075; out[14] = b0z + Vz / 2; out[15] = 1;
  return out;
};
const contactShadow = (i, th, out) => {
  const r = rest(i), c = Math.cos(r.yaw), s = Math.sin(r.yaw);
  const fall = Math.min(1, th / (Math.PI / 2));
  const depth = BLK.T * (1 - 0.8 * fall) + 0.05, off = -(BLK.T / 2) * fall;   // the foot narrows to the pivot edge as it tips
  const w = BLK.W + 0.06;
  // local x → (c, −s), local z → (s, c) (three's rotation-y)
  out[0] = c * w; out[1] = 0; out[2] = -s * w; out[3] = 0;
  out[4] = 0; out[5] = 1; out[6] = 0; out[7] = 0;
  out[8] = s * depth; out[9] = 0; out[10] = c * depth; out[11] = 0;
  out[12] = r.x + s * off; out[13] = 0.0082; out[14] = r.z + c * off; out[15] = 1;
  return out;
};
const unitQuad = () => { const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); return g; };
// the highest block index the wave reaches before the station unmounts (every block up to it is re-posed every frame)
const MAXF = Math.min(N_DAYS - 1, TAB.front[SIM.frames] + 2);

// ── the far blocks (instanced) and every block's fake shadows ──────────────────────────────────────────────────────────────────
let FAR = null;
const far = () => {
  if (FAR) return FAR;
  const M = mats(), n = N_DAYS - NN;
  const body = new THREE.InstancedMesh(bodyGeo(1), M.body, n);
  const sg = strapGeo(3); const cell = new Float32Array(n);
  for (let k = 0; k < n; k++) cell[k] = cellOf(NN + k);
  sg.setAttribute("aCell", new THREE.InstancedBufferAttribute(cell, 1));
  const strap = new THREE.InstancedMesh(sg, M.strapFar, n);
  const proj = new THREE.InstancedMesh(unitQuad(), M.proj, n);
  const contact = new THREE.InstancedMesh(unitQuad(), M.contact, N_DAYS);
  // the near blocks' real shadow-map shadow only removes the key's light; on the glossy dark marble the mirror still shows through it,
  // so a lighter soft projected dark goes under them too (it darkens the reflection as a real shadow on polished stone does)
  const projNear = new THREE.InstancedMesh(unitQuad(), M.projNear, NN);
  const mm = new THREE.Matrix4(), col = new THREE.Color();
  for (let k = 0; k < n; k++) {
    const i = NN + k;
    mm.fromArray(blockMatrix(i, 0, _m)); body.setMatrixAt(k, mm); strap.setMatrixAt(k, mm);
    const v = 0.93 + (((i * 2654435761) >>> 0) % 1000) / 1000 * 0.1; col.setRGB(v, v, v * 0.985); body.setColorAt(k, col);
    mm.fromArray(projShadow(i, 0, new Float32Array(16))); proj.setMatrixAt(k, mm);
  }
  for (let i = 0; i < N_DAYS; i++) { mm.fromArray(contactShadow(i, 0, new Float32Array(16))); contact.setMatrixAt(i, mm); }
  for (const o of [body, strap]) { o.frustumCulled = false; o.userData.noShadow = true; o.castShadow = false; o.receiveShadow = false; }
  for (const o of [proj, contact, projNear]) { o.frustumCulled = false; o.userData.noShadow = true; o.renderOrder = 2; }
  FAR = { body, strap, proj, contact, projNear };
  return FAR;
};
const _M4 = new THREE.Matrix4(), _Q = new Float32Array(16);
/** re-pose every block the wave can reach at frame f (deterministic: the whole reachable range every frame) */
const poseFar = (f) => {
  const F = far(), a = anglesAt(f);
  for (let i = 0; i <= MAXF; i++) {
    const th = i < a.length ? a[i] : 0;
    if (i >= NN) {
      _M4.fromArray(blockMatrix(i, th, _Q)); F.body.setMatrixAt(i - NN, _M4); F.strap.setMatrixAt(i - NN, _M4);
      _M4.fromArray(projShadow(i, th, _Q)); F.proj.setMatrixAt(i - NN, _M4);
    } else { _M4.fromArray(projShadow(i, th, _Q)); F.projNear.setMatrixAt(i, _M4); }
    _M4.fromArray(contactShadow(i, th, _Q)); F.contact.setMatrixAt(i, _M4);
  }
  for (const o of [F.body, F.strap, F.proj, F.contact, F.projNear]) o.instanceMatrix.needsUpdate = true;
};

// ── a near block ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
let NEAR = null;
const nearRes = () => {
  if (NEAR) return NEAR;
  const M = mats();
  NEAR = { body: bodyGeo(3), strap: strapGeo(8), curl: curlGeo(), straps: Array.from({ length: NN }, (_, i) => M.strapM(strapTex(i, i < 4))) };
  return NEAR;
};
const NearBlock = ({ i, th }) => {
  const R = nearRes(), M = mats();
  // ★ a NEW Matrix4 every render: R3F diffs props by reference, so a memoised matrix mutated in place was never re-applied — the near
  //   blocks kept their mount-time pose in the sequential MP4 render (rev-1 sweep: frame 117 still ≠ MP4) while fresh stills were right.
  const m = new THREE.Matrix4().fromArray(blockMatrix(i, th, new Float32Array(16)));
  return (
    <group matrixAutoUpdate={false} matrix={m}>
      <mesh geometry={R.body} material={M.body} castShadow receiveShadow />
      <mesh geometry={R.strap} material={R.straps[i]} castShadow receiveShadow />
      <mesh geometry={R.curl} material={M.curl} castShadow={false} receiveShadow />
    </group>
  );
};

// ── the gold block on its plinth ───────────────────────────────────────────────────────────────────────────────────────────────
let GR = null;
const goldRes = () => {
  if (GR) return GR;
  const G = GOLD_BLK;
  const gold = new THREE.MeshPhysicalMaterial({ color: "#E9BE5E", metalness: 1, roughness: 0.24, clearcoat: 0.4, clearcoatRoughness: 0.2, envMapIntensity: 1.25 });
  const goldFace = new THREE.MeshPhysicalMaterial({ map: goldFaceTex(), bumpMap: goldBumpTex(), bumpScale: 2.2, color: "#FFFFFF", metalness: 0.92, roughness: 0.26, clearcoat: 0.3, envMapIntensity: 1.2 });
  const body = new RoundedBoxGeometry(G.W, G.H, G.T, 3, 0.008); body.translate(0, G.H / 2, 0);
  const mt = marbleTex().clone(); mt.wrapS = mt.wrapT = THREE.RepeatWrapping; mt.repeat.set(0.35, 0.35); mt.needsUpdate = true;
  const st2 = stoneTex().clone(); st2.wrapS = st2.wrapT = THREE.RepeatWrapping; st2.repeat.set(1.5, 1.5); st2.needsUpdate = true;
  const stone = new THREE.MeshPhysicalMaterial({ map: st2, color: "#76839C", roughness: 0.22, clearcoat: 0.8, clearcoatRoughness: 0.08, envMapIntensity: 0.8 });
  const brass = new THREE.MeshStandardMaterial({ color: "#C89B4C", metalness: 0.92, roughness: 0.3, envMapIntensity: 1.15 });
  const kick = new THREE.MeshStandardMaterial({ color: "#070B14", roughness: 0.55 });
  GR = { gold, goldFace, body, stone, brass, kick, mats: [gold, gold, gold, gold, goldFace, goldFace] };
  return GR;
};
export const PLINTH_TOP = GOLD_BLK.plinthH + 0.022;
const GoldBlock = ({ on }) => {
  const R = goldRes(), G = GOLD_BLK;
  const tgt = useMemo(() => new THREE.Object3D(), []);
  const pw = G.plinthW, pd = G.plinthD, ph = G.plinthH;
  return (
    <group position={[GOLD_AT.x, 0, GOLD_AT.z]} rotation-y={GOLD_AT.yaw}>
      {/* the plinth: a recessed black kick, the polished marble body, a brass band, the brass cap plate */}
      <mesh position={[0, 0.03, 0]} material={R.kick}><boxGeometry args={[pw - 0.06, 0.06, pd - 0.06]} /></mesh>
      <mesh position={[0, 0.055 + (ph - 0.075) / 2, 0]} material={R.stone}><boxGeometry args={[pw, ph - 0.075, pd]} /></mesh>
      <mesh position={[0, ph - 0.012, 0]} material={R.brass}><boxGeometry args={[pw + 0.012, 0.024, pd + 0.012]} /></mesh>
      <mesh position={[0, 0.072, 0]} material={R.brass}><boxGeometry args={[pw + 0.008, 0.012, pd + 0.008]} /></mesh>
      <mesh position={[0, ph + 0.011, 0]} material={R.brass}><boxGeometry args={[pw - 0.08, 0.022, pd - 0.08]} /></mesh>
      {/* the gold block, standing on the cap (its face to the line's end, toward the camera) */}
      <group position={[0, PLINTH_TOP, 0]}><mesh geometry={R.body} material={R.mats} castShadow receiveShadow /></group>
      <primitive object={tgt} position={[0, PLINTH_TOP + G.H * 0.55, 0]} />
      <spotLight position={[0.35, PLINTH_TOP + 2.4, -0.9]} target={tgt} color="#FFB56A" intensity={on ? 16 : 0} distance={4.0} angle={0.24} penumbra={0.7} decay={1.4} />
    </group>
  );
};

/** <Blocks f /> — the whole line at film frame f (local coords) */
// a soft frontal fill for the straps (no shadow; on only while the hook's camera is here — it must never light the next station)
const FrontFill = ({ on }) => {
  const tgt = useMemo(() => { const t = new THREE.Object3D(); t.position.set(0.2, 0.3, -4); return t; }, []);
  return <><primitive object={tgt} /><directionalLight position={[2.2, 3.4, 6.0]} target={tgt} color="#D2E2FA" intensity={on ? 1.45 : 0} /></>;
};
export const Blocks = ({ f, lightsOn = true }) => {
  const F = far(), a = anglesAt(f);
  poseFar(f);
  return (
    <group>
      {Array.from({ length: NN }, (_, i) => <NearBlock key={i} i={i} th={i < a.length ? a[i] : 0} />)}
      <primitive object={F.body} />
      <primitive object={F.strap} />
      <primitive object={F.proj} />
      <primitive object={F.contact} />
      <primitive object={F.projNear} />
      <GoldBlock on={lightsOn} />
      <FrontFill on={lightsOn} />
    </group>
  );
};
export const goldCentre = () => [GOLD_AT.x, PLINTH_TOP + GOLD_BLK.H / 2, GOLD_AT.z];
