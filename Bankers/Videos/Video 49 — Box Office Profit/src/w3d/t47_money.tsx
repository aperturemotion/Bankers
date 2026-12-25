// @ts-nocheck
// ★ V46 builder T — THE BRICK: banded $100 bundles (the real $100 scan, public/bill100.png) squared into one brick, with a Treasury-seal
//   paper strap round its middle. The bundle faces carry the plain ABA mustard band (NO print on it: only the note's own print shows,
//   so no figure appears before the voice says it). One InstancedMesh per stack (only its outer shell), built once per size.
import React, { useMemo } from "react";
import * as THREE from "three";
import { delayRender, continueRender } from "remotion";
import { aud } from "../bnx/aud";
import { FONTS_READY } from "../bnx/fonts";
import { rnd } from "./kit";
import { BUN, longSideTex, shortSideTex, STRAP } from "./a_tower";
import { strapTex } from "./t47_tex";

export { BUN };
const faceCanvas = typeof document !== "undefined" ? document.createElement("canvas") : null;
const FACE = { tex: null, ready: false };
const drawFace = (img) => {
  const c = faceCanvas; c.width = 1024; c.height = 432;
  const g = c.getContext("2d"), w = c.width, h = c.height;
  g.fillStyle = "#E9ECE6"; g.fillRect(0, 0, w, h);
  try { g.drawImage(img, 0, 0, w, h); } catch (e) {}
  const sw = w * 0.22, sx = (w - sw) / 2;
  const gr = g.createLinearGradient(sx, 0, sx + sw, 0); gr.addColorStop(0, STRAP.c0); gr.addColorStop(0.5, STRAP.c1); gr.addColorStop(1, STRAP.c0);
  g.fillStyle = gr; g.fillRect(sx, 0, sw, h);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${rnd(i) * 0.07})`; g.fillRect(sx + rnd(i + 3) * sw, rnd(i + 9) * h, 1, 2 + rnd(i + 4) * 5); }
  g.fillStyle = "rgba(255,255,240,0.75)"; g.fillRect(sx + 7, 0, 3, h); g.fillRect(sx + sw - 10, 0, 3, h);
  const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, "rgba(0,0,0,0.12)"); v.addColorStop(0.08, "rgba(0,0,0,0)"); v.addColorStop(0.92, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,0.14)");
  g.fillStyle = v; g.fillRect(0, 0, w, h);
};
if (faceCanvas) {
  const img = new Image();
  const hd = delayRender("t47 bill100");
  const done = () => FONTS_READY.then(() => { drawFace(img); FACE.ready = true; if (FACE.tex) { FACE.tex.image = faceCanvas; FACE.tex.needsUpdate = true; } continueRender(hd); });
  img.onload = done; img.onerror = done;
  img.src = aud("bill100.png");
}
const faceTex = () => {
  if (!FACE.tex) {
    const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
    if (FACE.ready) { t.image = faceCanvas; t.needsUpdate = true; }
    FACE.tex = t;
  }
  return FACE.tex;
};
let MM = null;
export const moneyMats = () => {
  if (MM) return MM;
  const long = new THREE.MeshStandardMaterial({ map: longSideTex(), roughness: 0.84, envMapIntensity: 0.3 });
  const short = new THREE.MeshStandardMaterial({ map: shortSideTex(), roughness: 0.86, envMapIntensity: 0.3 });
  const face = new THREE.MeshStandardMaterial({ map: faceTex(), roughness: 0.78, envMapIntensity: 0.45 });
  const st = strapTex();
  const strap = new THREE.MeshStandardMaterial({ map: st, roughness: 0.8, envMapIntensity: 0.35 });
  const strapEdge = new THREE.MeshStandardMaterial({ color: "#DCD4BC", roughness: 0.85 });
  MM = { bundle: [short, short, face, face, long, long], core: new THREE.MeshStandardMaterial({ color: "#2A3330", roughness: 0.9 }), strap, strapEdge };
  return MM;
};
const BGEO = new THREE.BoxGeometry(BUN.w * 0.985, BUN.t * 0.95, BUN.d * 0.97);
const STACKS = new Map();
/** an nx × nz × nl stack of bundles (x = the notes' long side), its underside at y = 0, centred in x/z; the outer shell only */
export const stackMesh = (nx, nz, nl, seed = 1, tint = "#C2CDD9") => {
  const key = [nx, nz, nl, seed, tint].join("|");
  if (STACKS.has(key)) return STACKS.get(key);
  const M = moneyMats(), items = [];
  for (let l = 0; l < nl; l++) for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) {
    if (l !== nl - 1 && l !== 0 && a > 0 && a < nx - 1 && b > 0 && b < nz - 1) continue;
    items.push([a, l, b]);
  }
  const m = new THREE.InstancedMesh(BGEO, M.bundle, items.length);
  const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _V = new THREE.Vector3(), _S = new THREE.Vector3(1, 1, 1), _C = new THREE.Color();
  items.forEach(([a, l, b], n) => {
    const s = seed * 7919 + l * 997 + a * 31 + b;
    _V.set(-nx * BUN.w / 2 + (a + 0.5) * BUN.w + (rnd(s) - 0.5) * 0.0018, (l + 0.5) * BUN.t, -nz * BUN.d / 2 + (b + 0.5) * BUN.d + (rnd(s + 7) - 0.5) * 0.0016);
    _Q.setFromEuler(_E.set(0, (rnd(s + 3) - 0.5) * 0.008, 0)); _M.compose(_V, _Q, _S); m.setMatrixAt(n, _M);
    _C.set(tint).multiplyScalar(0.9 + rnd(s + 11) * 0.1); m.setColorAt(n, _C);
  });
  m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
  m.frustumCulled = false;
  STACKS.set(key, m);
  return m;
};
/** THE BRICK: 4 × 5 bundles × 22 layers (0.624 × 0.24 × 0.33 m), the Treasury strap over its middle (across the top, down the
 *  front and back). Its underside at y = 0. */
export const BRICK = { nx: 4, nz: 5, nl: 22, w: 4 * BUN.w, d: 5 * BUN.d, h: 22 * BUN.t };
export const Brick = ({ seed = 3 }) => {
  const M = moneyMats();
  const mesh = useMemo(() => stackMesh(BRICK.nx, BRICK.nz, BRICK.nl, seed).clone(), [seed]);
  const g = useMemo(() => {
    // the strap: a box 6 mm proud of the brick on top, front and back (its sides are the strap's cut edges); the strap texture's
    // middle third lies on the top face, the outer thirds wrap the front (−z) and back (+z)
    const sw = 0.17, t = 0.006;
    const top = new THREE.BoxGeometry(sw, t, BRICK.d + 2 * t);
    const side = new THREE.BoxGeometry(sw, BRICK.h + t, t);
    // UVs: top face → v 1/3..2/3; front face (+z of the front piece faces the reader? no: the front piece's −z face) → v 0..1/3
    const setV = (geo, v0, v1) => { const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, v0 + uv.getY(i) * (v1 - v0)); uv.needsUpdate = true; };
    setV(top, 1 / 3, 2 / 3); setV(side, 0, 1 / 3);
    const core = new THREE.BoxGeometry(BRICK.w - 0.03, BRICK.h - 0.024, BRICK.d - 0.03);
    return { top, side, core, sw, t };
  }, []);
  const sm = [M.strapEdge, M.strapEdge, M.strap, M.strapEdge, M.strap, M.strap];
  return (
    <group>
      <primitive object={mesh} />
      <mesh geometry={g.core} material={M.core} position={[0, BRICK.h / 2, 0]} />
      <mesh geometry={g.top} material={sm} position={[0, BRICK.h + g.t / 2 + 0.001, 0]} />
      <mesh geometry={g.side} material={sm} position={[0, (BRICK.h + g.t) / 2, -BRICK.d / 2 - g.t / 2 - 0.001]} />
      <mesh geometry={g.side} material={sm} position={[0, (BRICK.h + g.t) / 2, BRICK.d / 2 + g.t / 2 + 0.001]} rotation-y={Math.PI} />
    </group>
  );
};
