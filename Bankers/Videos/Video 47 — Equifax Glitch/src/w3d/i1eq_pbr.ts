// @ts-nocheck
// ★ V47 builder I — REAL PBR SURFACES for THE SCORE AT HOME (office / kitchen / living room). CC0 maps from Poly Haven / ambientCG in
//   public/tex/<name>/ (sources in public/tex/SOURCES_Ieq.md). Copied from d46_pbr.ts's pattern: each map loaded ONCE (module cache) through
//   TextureLoader + staticFile, the frame held with delayRender until it has arrived; pbr() returns a NEW material whose maps are clones
//   (own repeat) sharing the loaded image. SRGB colour map, anisotropy 8, repeat in real-world metres.
import * as THREE from "three";
import { delayRender, continueRender, staticFile } from "remotion";

// folders whose files are named diff.jpg / nor.jpg / rough.jpg (older downloads) instead of <name>_<kind>_1k.jpg
const SHORT = new Set(["herringbone_parquet", "white_oak_veneer", "white_plaster_02", "marble016", "marble014", "marble020", "marble023", "plank_flooring_02"]);
const file = (name, kind) => SHORT.has(name) ? `tex/${name}/${kind === "nor_gl" ? "nor" : kind}.jpg` : `tex/${name}/${name}_${kind}_1k.jpg`;
const loader = new THREE.TextureLoader();
const base = {};
const load = (name, kind) => {
  const k = name + "/" + kind;
  if (base[k]) return base[k];
  const rec = { t: null, ok: false, clones: [] };
  const h = delayRender("i1eq pbr " + k, { timeoutInMilliseconds: 240000 });
  rec.t = loader.load(staticFile(file(name, kind)), () => { rec.ok = true; rec.t.needsUpdate = true; rec.clones.forEach((c) => { c.needsUpdate = true; }); rec.clones.length = 0; continueRender(h); },
    undefined, () => { console.error("i1eq pbr FAIL " + k); continueRender(h); });
  rec.t.wrapS = rec.t.wrapT = THREE.RepeatWrapping; rec.t.anisotropy = 8;
  if (kind === "diff") rec.t.colorSpace = THREE.SRGBColorSpace;
  return (base[k] = rec);
};
// a clone with its own repeat sharing the image; marked for upload only once the image is there (no "no image data" spam, no black clone)
const rep = (rec, r, rot = 0) => { const c = rec.t.clone(); c.repeat.set(r[0], r[1]); c.rotation = rot; c.center.set(0.5, 0.5); if (rec.ok) c.needsUpdate = true; else rec.clones.push(c); return c; };
// ★ every map this builder uses starts loading when the module is first evaluated — in parallel with the fonts, before the world mounts and
//   SwiftShader starts drawing (loading them at mount took ~20 s a map behind the frame loop and timed the stills out)
const ALL = ["bark_brown_02", "white_planks_clean", "red_brick_03", "grey_roof_01", "asphalt_02", "concrete_pavement", "leafy_grass", "laminate_floor_02", "wood_table_001", "herringbone_parquet", "painted_plaster_wall", "white_plaster_02", "white_oak_veneer", "Carpet016", "rough_linen", "walnut_veneer", "Metal009",
  "brown_leather", "Fabric030", "concrete_floor_02", "interior_tiles", "sparse_grass", "rough_wood", "marble016", "grey_oak_veneer_01", "Carpet012", "american_walnut_veneer"];
if (typeof window !== "undefined" && typeof document !== "undefined" && typeof document.createElementNS === "function") for (const n of ALL) for (const k of ["diff", "nor_gl", "rough"]) load(n, k);
const cache = new Map();
/** pbr(name, [repeat u, v], { color, rough, metal, ns, env, rot, phys, extra, key }) → a textured MeshStandard/Physical material (cached by args) */
export const pbr = (name, r = [1, 1], o = {}) => {
  const ck = name + JSON.stringify(r) + JSON.stringify(o);
  if (cache.has(ck)) return cache.get(ck);
  const P = o.phys ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const m = new P({
    map: rep(load(name, "diff"), r, o.rot || 0), normalMap: rep(load(name, "nor_gl"), r, o.rot || 0), roughnessMap: rep(load(name, "rough"), r, o.rot || 0),
    color: o.color || "#FFFFFF", roughness: o.rough ?? 1, metalness: o.metal ?? 0, envMapIntensity: o.env ?? 0.6,
    ...(o.phys || {}), ...(o.extra || {}),
  });
  const ns = o.ns ?? 1; m.normalScale.set(ns, ns);
  cache.set(ck, m);
  return m;
};
/** a plain (untextured-colour) material that still carries a real normal + roughness map for surface grain (paint on wood, enamel …) */
export const grain = (name, r = [1, 1], o = {}) => {
  const ck = "g" + name + JSON.stringify(r) + JSON.stringify(o);
  if (cache.has(ck)) return cache.get(ck);
  const P = o.phys ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const m = new P({ color: o.color || "#FFFFFF", normalMap: rep(load(name, "nor_gl"), r, o.rot || 0), roughnessMap: rep(load(name, "rough"), r, o.rot || 0),
    roughness: o.rough ?? 1, metalness: o.metal ?? 0, envMapIntensity: o.env ?? 0.6, ...(o.phys || {}), ...(o.extra || {}) });
  const ns = o.ns ?? 0.6; m.normalScale.set(ns, ns);
  cache.set(ck, m);
  return m;
};
