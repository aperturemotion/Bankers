// @ts-nocheck
// ★ V47 rev 2 builder B — REAL PBR SURFACES for the lender branch (clone of deq_pbr with more sets). CC0 maps already in
//   public/tex/ (Poly Haven / ambientCG; listed in public/tex/SOURCES_Deq.md). Loaded ONCE per map (module cache) through three's
//   TextureLoader + staticFile, each frame held with delayRender until its maps have arrived (the film renders in chunks on several
//   machines: nothing depends on load order). pbr(name, repeat, opts) → a NEW material whose maps are clones with their own repeat.
import * as THREE from "three";
import { delayRender, continueRender, staticFile } from "remotion";

// the file names of each set (two naming schemes live in public/tex)
const FILES = {
  Carpet012: ["Carpet012_diff_1k.jpg", "Carpet012_nor_gl_1k.jpg", "Carpet012_rough_1k.jpg"],
  Carpet016: ["Carpet016_diff_1k.jpg", "Carpet016_nor_gl_1k.jpg", "Carpet016_rough_1k.jpg"],
  Fabric030: ["Fabric030_diff_1k.jpg", "Fabric030_nor_gl_1k.jpg", "Fabric030_rough_1k.jpg"],
  Metal009: ["Metal009_diff_1k.jpg", "Metal009_nor_gl_1k.jpg", "Metal009_rough_1k.jpg"],
  MetalPlates003: ["color.jpg", "normal.jpg", "rough.jpg"],
  Terrazzo013: ["color.jpg", "normal.jpg", "rough.jpg"],
  painted_plaster_wall: ["painted_plaster_wall_diff_1k.jpg", "painted_plaster_wall_nor_gl_1k.jpg", "painted_plaster_wall_rough_1k.jpg"],
  white_plaster_02: ["diff.jpg", "nor.jpg", "rough.jpg"],
  concrete_floor_02: ["concrete_floor_02_diff_1k.jpg", "concrete_floor_02_nor_gl_1k.jpg", "concrete_floor_02_rough_1k.jpg"],
  concrete_slab_wall: ["color.jpg", "normal.jpg", "rough.jpg"],
  grey_oak_veneer_01: ["grey_oak_veneer_01_diff_1k.jpg", "grey_oak_veneer_01_nor_gl_1k.jpg", "grey_oak_veneer_01_rough_1k.jpg"],
  walnut_veneer: ["walnut_veneer_diff_1k.jpg", "walnut_veneer_nor_gl_1k.jpg", "walnut_veneer_rough_1k.jpg"],
  white_oak_veneer: ["diff.jpg", "nor.jpg", "rough.jpg"],
  blue_metal_plate: ["blue_metal_plate_diff_1k.jpg", "blue_metal_plate_nor_gl_1k.jpg", "blue_metal_plate_rough_1k.jpg"],
  box_profile_metal_sheet: ["box_profile_metal_sheet_diff_1k.jpg", "box_profile_metal_sheet_nor_gl_1k.jpg", "box_profile_metal_sheet_rough_1k.jpg"],
  brown_leather: ["brown_leather_diff_1k.jpg", "brown_leather_nor_gl_1k.jpg", "brown_leather_rough_1k.jpg"],
  granite_tile: ["granite_tile_diff_1k.jpg", "granite_tile_nor_gl_1k.jpg", "granite_tile_rough_1k.jpg"],
  herringbone_parquet: ["diff.jpg", "nor.jpg", "rough.jpg"],
  american_walnut_veneer: ["american_walnut_veneer_diff_1k.jpg", "american_walnut_veneer_nor_gl_1k.jpg", "american_walnut_veneer_rough_1k.jpg"],
  smoked_walnut_veneer: ["smoked_walnut_veneer_diff_1k.jpg", "smoked_walnut_veneer_nor_gl_1k.jpg", "smoked_walnut_veneer_rough_1k.jpg"],
  OfficeCeiling001: ["OfficeCeiling001_diff_1k.jpg", "OfficeCeiling001_nor_gl_1k.jpg", "OfficeCeiling001_rough_1k.jpg"],
  rough_linen: ["rough_linen_diff_1k.jpg", "rough_linen_nor_gl_1k.jpg", "rough_linen_rough_1k.jpg"],
  brown_brick_02: ["brown_brick_02_diff_1k.jpg", "brown_brick_02_nor_gl_1k.jpg", "brown_brick_02_rough_1k.jpg"],
  red_brick_03: ["red_brick_03_diff_1k.jpg", "red_brick_03_nor_gl_1k.jpg", "red_brick_03_rough_1k.jpg"],
  concrete_pavement: ["concrete_pavement_diff_1k.jpg", "concrete_pavement_nor_gl_1k.jpg", "concrete_pavement_rough_1k.jpg"],
  asphalt_02: ["asphalt_02_diff_1k.jpg", "asphalt_02_nor_gl_1k.jpg", "asphalt_02_rough_1k.jpg"],
  leafy_grass: ["leafy_grass_diff_1k.jpg", "leafy_grass_nor_gl_1k.jpg", "leafy_grass_rough_1k.jpg"],
  marble016: ["diff.jpg", "nor.jpg", "rough.jpg"],
  beige_wall_001: ["beige_wall_001_diff_1k.jpg", "beige_wall_001_nor_gl_1k.jpg", "beige_wall_001_rough_1k.jpg"],
  rough_wood: ["rough_wood_diff_1k.jpg", "rough_wood_nor_gl_1k.jpg", "rough_wood_rough_1k.jpg"],
};
const loader = new THREE.TextureLoader();
const base = {};
const load = (name, i) => {
  const k = name + "/" + i;
  if (base[k]) return base[k];
  const file = FILES[name][i];
  const h = delayRender("beq pbr " + k, { timeoutInMilliseconds: 120000 });
  const t = loader.load(staticFile(`tex/${name}/${file}`), () => { t.needsUpdate = true; continueRender(h); },
    undefined, () => { console.error("beq pbr FAIL " + k); continueRender(h); });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  if (i === 0) t.colorSpace = THREE.SRGBColorSpace;
  return (base[k] = t);
};
const rep = (t, r, rot = 0) => { const c = t.clone(); c.repeat.set(r[0], r[1]); c.rotation = rot; c.needsUpdate = true; return c; };
const mcache = new Map();
/** a textured material (cached by its arguments). r = repeats; o: color tint, rough (×), metal, ns (normal scale), env, rot, phys extras */
export const pbr = (name, r = [1, 1], o = {}) => {
  const key = name + JSON.stringify(r) + JSON.stringify(o);
  if (mcache.has(key)) return mcache.get(key);
  const P = o.phys ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  // o.lite: the colour map only (distant street surfaces; keeps the GPU texture count down — SwiftShader dropped maps past ~50 sets)
  const m = new P({
    map: rep(load(name, 0), r, o.rot || 0), ...(o.lite ? {} : { normalMap: rep(load(name, 1), r, o.rot || 0), roughnessMap: rep(load(name, 2), r, o.rot || 0) }),
    color: o.color || "#FFFFFF", roughness: o.rough ?? 1, metalness: o.metal ?? 0, envMapIntensity: o.env ?? 0.6,
    ...(o.phys || {}),
  });
  const ns = o.ns ?? 1; if (m.normalScale) m.normalScale.set(ns, ns);
  mcache.set(key, m);
  return m;
};
/** a plain material with only the normal + roughness grain of a set (paint over metal, a dyed fabric) */
export const grain = (name, r, color, o = {}) => {
  const key = "g" + name + JSON.stringify(r) + color + JSON.stringify(o);
  if (mcache.has(key)) return mcache.get(key);
  const m = new THREE.MeshStandardMaterial({ color, normalMap: rep(load(name, 1), r), roughnessMap: rep(load(name, 2), r), roughness: o.rough ?? 1, metalness: o.metal ?? 0, envMapIntensity: o.env ?? 0.6 });
  const ns = o.ns ?? 1; m.normalScale.set(ns, ns);
  mcache.set(key, m);
  return m;
};
/** load every map now (from a station's module scope), so the first frame already holds them */
export const warm = (names) => names.forEach((n) => [0, 1, 2].forEach((i) => load(n, i)));
