// @ts-nocheck
// ★ V46 builder G — REAL PBR MAPS (a copy of v46_pbr.ts with file names resolved per set) (CC0, public/tex/<name>/{color,normal,rough}.jpg, listed in public/tex/SOURCES_V.md).
//   pbr(name, rx, ry) → { map, normalMap, roughnessMap }: per-use clones (own repeat/rotation; three r169 keeps a transform per map) of
//   one loaded image per file. The frame is held (delayRender) until every file is in; then every clone is flagged for upload, every
//   mounted canvas is invalidated (frameloop "demand" while rendering) and the frame is released two animation frames later, so the
//   screenshot always carries the maps.
import * as THREE from "three";
import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { staticFile, delayRender, continueRender } from "remotion";

const base = new Map();   // (own cache: G's clones never touch another builder's textures)          // "name/kind" → { tex, clones: [] }
const inval = new Set();
let pending = 0, handle = null;
const loader = typeof document !== "undefined" && typeof document.createElementNS === "function" && typeof requestAnimationFrame === "function" ? new THREE.TextureLoader() : null;

const settle = () => {
  for (const b of base.values()) for (const c of b.clones) c.needsUpdate = true;
  for (const f of inval) try { f(); } catch (e) {}
  const h = handle; handle = null;
  requestAnimationFrame(() => requestAnimationFrame(() => { for (const f of inval) try { f(); } catch (e) {} requestAnimationFrame(() => h !== null && continueRender(h)); }));
};
// sets stored as color/normal/rough.jpg; the rest keep Poly Haven / ambientCG names (<name>_diff_1k.jpg …)
const SHORT = new Set(["MetalPlates003", "Metal009", "blue_metal_plate", "Terrazzo013", "concrete_floor_worn_001", "concrete_slab_wall"]);
const file = (name, kind) => SHORT.has(name) ? `tex/${name}/${kind}.jpg` : `tex/${name}/${name}_${kind === "color" ? "diff" : kind === "normal" ? "nor_gl" : "rough"}_1k.jpg`;
const load = (name, kind) => {
  const k = name + "/" + kind;
  if (base.has(k)) return base.get(k);
  const b = { tex: null, clones: [], ok: false };
  base.set(k, b);
  if (!loader) return b;
  if (pending === 0 && handle === null) handle = delayRender("pbr maps");
  pending++;
  const done = () => { b.ok = true; if (--pending === 0) settle(); };
  b.tex = loader.load(staticFile(file(name, kind)), () => { b.tex.needsUpdate = true; for (const c of b.clones) { c.image = b.tex.image; c.needsUpdate = true; } done(); },
    undefined, () => { console.error("PBR FAIL " + k); done(); });
  return b;
};
const clone = (name, kind, rx, ry, rot) => {
  const b = load(name, kind);
  const c = b.tex ? b.tex.clone() : new THREE.Texture();
  c.wrapS = c.wrapT = THREE.RepeatWrapping; c.anisotropy = 8;
  c.colorSpace = kind === "color" ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  c.repeat.set(rx, ry); c.rotation = rot; c.center.set(0.5, 0.5);
  if (b.ok) c.needsUpdate = true;
  b.clones.push(c);
  return c;
};
/** the three maps of a CC0 set, repeated rx × ry over the surface's 0..1 UVs (rot: radians) */
export const pbr = (name, rx = 1, ry = 1, rot = 0) => ({
  map: clone(name, "color", rx, ry, rot),
  normalMap: clone(name, "normal", rx, ry, rot),
  roughnessMap: clone(name, "rough", rx, ry, rot),
});
/** only the normal + roughness of a set (for a surface whose colour comes from elsewhere, e.g. a canvas) */
export const pbrNR = (name, rx = 1, ry = 1, rot = 0) => ({ normalMap: clone(name, "normal", rx, ry, rot), roughnessMap: clone(name, "rough", rx, ry, rot) });
/** start loading at import (the first render usually has them already) */
export const preload = (names) => { for (const n of names) for (const k of ["color", "normal", "rough"]) load(n, k); };
/** mount once inside the Canvas: lets the loader invalidate it when the maps arrive */
export const PbrSync = () => {
  const { invalidate } = useThree();
  useEffect(() => { inval.add(invalidate); return () => { inval.delete(invalidate); }; }, [invalidate]);
  return null;
};
