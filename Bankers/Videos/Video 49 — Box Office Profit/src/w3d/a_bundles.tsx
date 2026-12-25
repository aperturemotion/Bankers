// @ts-nocheck
// ★ V40 builder A — BLOCKS OF REAL BANDED $100 BUNDLES (hook staircase, line's scale pan). Each bundle is the real size (156 × 66 × 10.9 mm),
//   its faces the real $100 scan with the ABA mustard $10,000 strap printed across (a_tower faceTex), its sides 100 sheets of note paper with
//   the strap band on the long sides. Only what can be seen is instanced: every layer's outer ring + the top layer; a dark core fills the
//   inside (it casts the block's shadow and shows in the hairline gaps). Built ONCE per block size (no per-frame rebuilds).
//   <BundleBlock nx nz layers /> sits on y = 0, centred in x/z.  <Band text w d y h /> wraps a printed paper band round a block.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { BODY, FIGURE } from "./fonts3d";
import { BUN, faceTex, longSideTex, shortSideTex } from "./a_tower";

const BGEO = new THREE.BoxGeometry(BUN.w * 0.985, BUN.t * 0.95, BUN.d * 0.97);
let MM = null;
const mats = () => {
  if (MM) return MM;
  const ls = longSideTex(), ss = shortSideTex(), ft = faceTex();
  const long = new THREE.MeshStandardMaterial({ map: ls, roughness: 0.84, envMapIntensity: 0.3 });
  const short = new THREE.MeshStandardMaterial({ map: ss, roughness: 0.86, envMapIntensity: 0.3 });
  const face = new THREE.MeshStandardMaterial({ map: ft, roughness: 0.78, envMapIntensity: 0.45 });
  MM = { list: [short, short, face, face, long, long], core: new THREE.MeshStandardMaterial({ color: "#1F2A30", roughness: 0.9 }) };
  return MM;
};
export const blockSize = (nx, nz, layers) => ({ w: nx * BUN.w, d: nz * BUN.d, h: layers * BUN.t });
const cache = new Map();
const buildBlock = (nx, nz, layers, tint, seed) => {
  const key = `${nx}|${nz}|${layers}|${tint}|${seed}`;
  if (cache.has(key)) return cache.get(key);
  const M = mats(), S = blockSize(nx, nz, layers), items = [];
  for (let L = 0; L < layers; L++) for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) {
    const ring = a === 0 || a === nx - 1 || b === 0 || b === nz - 1;
    if (ring || L === layers - 1) items.push([L, a, b]);
  }
  const m = new THREE.InstancedMesh(BGEO, M.list, items.length);
  const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _V = new THREE.Vector3(), _S = new THREE.Vector3(1, 1, 1), _C = new THREE.Color();
  items.forEach(([L, a, b], k) => {
    const s = seed * 7919 + L * 997 + a * 31 + b;
    _V.set(-S.w / 2 + (a + 0.5) * BUN.w + (rnd(s) - 0.5) * 0.002, (L + 0.5) * BUN.t, -S.d / 2 + (b + 0.5) * BUN.d + (rnd(s + 7) - 0.5) * 0.0018);
    _Q.setFromEuler(_E.set(0, (rnd(s + 3) - 0.5) * 0.012, 0)); _M.compose(_V, _Q, _S); m.setMatrixAt(k, _M);
    _C.set(tint).multiplyScalar(0.9 + rnd(s + 11) * 0.12); m.setColorAt(k, _C);
  });
  m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
  m.castShadow = false; m.receiveShadow = true; m.frustumCulled = false; m.userData.noShadow = true;
  const core = new THREE.BoxGeometry(S.w - 0.05, S.h - 0.016, S.d - 0.05); core.translate(0, (S.h - 0.016) / 2 + 0.002, 0);
  const out = { m, core, S };
  cache.set(key, out);
  return out;
};
/** a block of bundles standing on y = 0 */
export const BundleBlock = ({ nx = 2, nz = 9, layers = 30, tint = "#C9D4E2", seed = 1, position = [0, 0, 0], rotation = [0, 0, 0] }) => {
  const B = useMemo(() => buildBlock(nx, nz, layers, tint, seed), [nx, nz, layers, tint, seed]);
  return (
    <group position={position} rotation={rotation}>
      <primitive object={B.m} />
      <mesh geometry={B.core} material={mats().core} />
    </group>
  );
};
// ── a printed paper band round a block (the bank's strap, writ large): Bankers-blue paper, white rules, the figure in Anton ─────────
const bandTex = (key, text, wpx, hpx, px) => canvasTex("a_bandx_" + key, wpx, hpx, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#2C5FA8"); g.addColorStop(0.5, "#3A72C2"); g.addColorStop(1, "#2C5FA8");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(255,255,255,${rnd(i) * 0.05})`; c.fillRect(rnd(i + 3) * w, rnd(i + 9) * h, 2 + rnd(i + 4) * 6, 1); }
  c.fillStyle = "#F4F8FF"; c.fillRect(0, h * 0.08, w, h * 0.025); c.fillRect(0, h * 0.895, w, h * 0.025);
  c.textAlign = "center"; c.textBaseline = "middle"; c.font = `400 ${px}px ${FIGURE}`; if ("letterSpacing" in c) c.letterSpacing = "4px";
  c.fillText(text, w / 2, h / 2 + px * 0.05); if ("letterSpacing" in c) c.letterSpacing = "0px";
});
/** a band (height h, 4 mm proud) round a w × d block at height y; the text faces +z (and repeats on the back); the sides plain blue */
export const Band = ({ text, w, d, y, h, px = 150, key2 = "b" }) => {
  const m = useMemo(() => {
    const t = bandTex(key2, text, 2048, Math.round((2048 * h) / (w + 0.01)), px);
    const face = new THREE.MeshStandardMaterial({ map: t, roughness: 0.6, emissive: new THREE.Color("#DCEBFF"), emissiveMap: t, emissiveIntensity: 0.12 });
    const side = new THREE.MeshStandardMaterial({ color: "#2F65B2", roughness: 0.6 });
    return [side, side, side, side, face, face];
  }, [text, w, d, h]);
  return <mesh position={[0, y, 0]} material={m}><boxGeometry args={[w + 0.008, h, d + 0.008]} /></mesh>;
};
