// @ts-nocheck
// ★ V45 v5 builder D — REAL PBR SURFACES (REBUILD48 "TEXTURES"): CC0 maps from Poly Haven / ambientCG in public/tex/<name>/
//   (<name>_diff_1k.jpg colour, <name>_nor_gl_1k.jpg OpenGL normal, <name>_rough_1k.jpg roughness; list in public/tex/SOURCES_D.md).
//   Loaded ONCE per map through three's TextureLoader + staticFile, the frame held with delayRender until every map has arrived
//   (module-level cache; the film renders in chunks and the Studio seeks at random, so nothing depends on load order).
//   pbr(name, repeat, opts) → a NEW MeshStandard/Physical material whose maps are clones (own repeat) sharing the loaded image.
import * as THREE from "three";
import { delayRender, continueRender, staticFile } from "remotion";

const loader = new THREE.TextureLoader();
const base = {};
const load = (name, kind) => {
  const k = name + "/" + kind;
  if (base[k]) return base[k];
  const h = delayRender("d46 pbr " + k, { timeoutInMilliseconds: 120000 });
  const t = loader.load(staticFile(`tex/${name}/${name}_${kind}_1k.jpg`), () => { t.needsUpdate = true; continueRender(h); },
    undefined, () => { console.error("d46 pbr FAIL " + k); continueRender(h); });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  if (kind === "diff") t.colorSpace = THREE.SRGBColorSpace;
  return (base[k] = t);
};
const rep = (t, r, rot = 0, off = [0, 0]) => { const c = t.clone(); c.repeat.set(r[0], r[1]); c.rotation = rot; c.offset.set(off[0], off[1]); c.needsUpdate = true; return c; };

/** a textured material. r = [repeat u, repeat v] (the face's size in metres / the map's real size); opts: color tint, rough (×), normal
 *  scale, physical extras (clearcoat …), rot (map rotation), off, metal, env */
export const pbr = (name, r = [1, 1], o = {}) => {
  const P = o.phys ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const m = new P({
    map: rep(load(name, "diff"), r, o.rot || 0, o.off), normalMap: rep(load(name, "nor_gl"), r, o.rot || 0, o.off),
    roughnessMap: rep(load(name, "rough"), r, o.rot || 0, o.off),
    color: o.color || "#FFFFFF", roughness: o.rough ?? 1, metalness: o.metal ?? 0, envMapIntensity: o.env ?? 0.6,
    ...(o.phys || {}), ...(o.extra || {}),
  });
  const ns = o.ns ?? 1; m.normalScale.set(ns, ns);
  return m;
};
/** just the normal map of a set (to add surface grain to an existing material) */
export const pbrNormal = (name, r = [1, 1]) => rep(load(name, "nor_gl"), r);
export const pbrRough = (name, r = [1, 1]) => rep(load(name, "rough"), r);
export const pbrDiff = (name, r = [1, 1]) => rep(load(name, "diff"), r);
