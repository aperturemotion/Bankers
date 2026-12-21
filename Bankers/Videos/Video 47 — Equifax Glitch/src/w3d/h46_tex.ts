// @ts-nocheck
// ★ V45 v5 builder H — REAL PBR MAPS (CC0, Poly Haven / ambientCG; public/tex/SOURCES_H.md). One loader: every (file, repeat) is a
//   THREE.Texture loaded through staticFile() with its own delayRender, cached at module level; the colour map is sRGB, the others
//   linear; wrap = repeat, anisotropy 8. pbrMat(name, rep, extra) → a MeshStandardMaterial with map + normalMap + roughnessMap.
import * as THREE from "three";
import { staticFile, delayRender, continueRender } from "remotion";
import { useThree } from "@react-three/fiber";

// ★ the world draws ON DEMAND (one invalidate per frame): a map that arrives after that draw asks for one more draw, and the frame is
//   released only two animation frames after it (same fix as builder W's w46_pbr.ts) — else surfaces render without their maps
let INV = null;
export const useH46Invalidate = () => { const { invalidate } = useThree(); INV = invalidate; };
const done = (h) => { try { INV && INV(); } catch (e) {} requestAnimationFrame(() => requestAnimationFrame(() => { try { INV && INV(); } catch (e) {} requestAnimationFrame(() => continueRender(h)); })); };

const cache = new Map();
const loader = typeof window !== "undefined" ? new THREE.TextureLoader() : null;
export const h46Tex = (name, kind, rep = [1, 1], off = [0, 0], file = null) => {
  const key = `${name}|${kind}|${rep[0]},${rep[1]}|${off[0]},${off[1]}`;
  if (cache.has(key)) return cache.get(key);
  const url = staticFile(`tex/${name}/${file ?? `${name}_${kind}_1k.jpg`}`);
  const h = delayRender("h46 tex " + key, { timeoutInMilliseconds: 120000 });
  const t = loader.load(url, () => { t.needsUpdate = true; done(h); }, undefined, () => { console.error("H46TEX missing " + url); done(h); });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rep[0], rep[1]); t.offset.set(off[0], off[1]);
  t.anisotropy = 8;
  t.colorSpace = kind === "diff" ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  cache.set(key, t);
  return t;
};
const mats = new Map();
/** a cached MeshStandardMaterial with the three real maps; extra: { color, normalScale, roughness, metalness, envMapIntensity, noMap, ... } */
export const pbrMat = (name, rep = [1, 1], extra = {}, key = "") => {
  const k = `${name}|${rep}|${key}|${JSON.stringify(extra)}`;
  if (mats.has(k)) return mats.get(k);
  const { noMap, normalScale = 1, off = [0, 0], ...rest } = extra;
  const m = new THREE.MeshStandardMaterial({
    map: noMap ? null : h46Tex(name, "diff", rep, off),
    normalMap: h46Tex(name, "nor_gl", rep, off),
    roughnessMap: h46Tex(name, "rough", rep, off),
    roughness: 1, metalness: 0, ...rest,
  });
  m.normalScale = new THREE.Vector2(normalScale, normalScale);
  mats.set(k, m);
  return m;
};
