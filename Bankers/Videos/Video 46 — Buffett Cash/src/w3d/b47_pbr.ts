// @ts-nocheck
// ★ V46 builder B (copied from v46_pbr.ts; resolves each set's own file names) — REAL PBR MAPS (CC0, public/tex/<name>/{color,normal,rough}.jpg, listed in public/tex/SOURCES_V.md).
//   pbr(name, rx, ry) → { map, normalMap, roughnessMap }: per-use clones (own repeat/rotation; three r169 keeps a transform per map) of
//   one loaded image per file. The frame is held (delayRender) until every file is in; then every clone is flagged for upload, every
//   mounted canvas is invalidated (frameloop "demand" while rendering) and the frame is released two animation frames later, so the
//   screenshot always carries the maps.
import * as THREE from "three";
import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { staticFile, delayRender, continueRender } from "remotion";

// each CC0 set in public/tex keeps its downloaded file names: color/normal/rough.jpg, diff/nor/rough.jpg or <name>_diff_1k.jpg …
const STYLE = {
  Terrazzo013: "cnr", MetalPlates003: "cnr", concrete_slab_wall: "cnr", Metal009: "cnr", blue_metal_plate: "cnr", concrete_floor_worn_001: "cnr",
  marble014: "dnr", marble016: "dnr", marble020: "dnr", marble023: "dnr", white_plaster_02: "dnr", painted_plaster_wall: "dnr", white_oak_veneer: "dnr", herringbone_parquet: "dnr", plank_flooring_02: "dnr",
};
const fileOf = (name, kind) => {
  const st = STYLE[name] ?? "ph";
  if (st === "cnr") return { color: "color", normal: "normal", rough: "rough" }[kind] + ".jpg";
  if (st === "dnr") return { color: "diff", normal: "nor", rough: "rough" }[kind] + ".jpg";
  return `${name}_${{ color: "diff", normal: "nor_gl", rough: "rough" }[kind]}_1k.jpg`;
};
const base = new Map();          // "name/kind" → { tex, clones: [] }
const inval = new Set();
let pending = 0, handle = null;
const loader = typeof document !== "undefined" && typeof document.createElementNS === "function" && typeof requestAnimationFrame === "function" ? new THREE.TextureLoader() : null;

const settle = () => {
  for (const b of base.values()) for (const c of b.clones) c.needsUpdate = true;
  for (const f of inval) try { f(); } catch (e) {}
  const h = handle; handle = null;
  requestAnimationFrame(() => requestAnimationFrame(() => { for (const f of inval) try { f(); } catch (e) {} requestAnimationFrame(() => h !== null && continueRender(h)); }));
};
const load = (name, kind) => {
  const k = name + "/" + kind;
  if (base.has(k)) return base.get(k);
  const b = { tex: null, clones: [], ok: false };
  base.set(k, b);
  if (!loader) return b;
  if (pending === 0 && handle === null) handle = delayRender("pbr maps");
  pending++;
  const done = () => { b.ok = true; if (--pending === 0) settle(); };
  b.tex = loader.load(staticFile(`tex/${name}/${fileOf(name, kind)}`), () => { b.tex.needsUpdate = true; for (const c of b.clones) { c.image = b.tex.image; c.needsUpdate = true; } done(); },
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
