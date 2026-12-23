// @ts-nocheck
// ★ V47 rev 2 builder D2 (clone of deq_pbr.ts with more sets) — REAL PBR SURFACES for the data path (corridor, server room, branch, data hall, dev desk). CC0 maps already in
//   public/tex/ (Poly Haven / ambientCG; listed in public/tex/SOURCES_Deq.md). Loaded ONCE per map (module cache) through three's
//   TextureLoader + staticFile, each frame held with delayRender until its maps have arrived (the film renders in chunks on several
//   machines: nothing depends on load order). pbr(name, repeat, opts) → a NEW material whose maps are clones with their own repeat.
import * as THREE from "three";
import { delayRender, continueRender, staticFile } from "remotion";
import { useThree } from "@react-three/fiber";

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
  concrete_floor_worn_001: ["color.jpg", "normal.jpg", "rough.jpg"],
};
// every other set in public/tex uses the Poly Haven / ambientCG naming <name>_diff_1k.jpg, _nor_gl_1k.jpg, _rough_1k.jpg
const files = (name) => FILES[name] ?? [`${name}_diff_1k.jpg`, `${name}_nor_gl_1k.jpg`, `${name}_rough_1k.jpg`];
const loader = new THREE.TextureLoader();
const base = {};  // own caches (never shares a material object with deq_pbr's users)
// Remotion's canvas does not redraw on its own when a map arrives late: the canvas is drawn once more BEFORE the frame is released
// (same pattern as req_kit.tsx), one redraw per batch of arriving maps.
let redraw = null;
/** mount inside each D2 station Scene */
export const D2Redraw = () => {
  const advance = useThree((st) => st.advance);
  redraw = () => advance(performance.now(), true);
  return null;
};
let pending = 0; const held = [];
const settle = () => { if (--pending > 0) return; requestAnimationFrame(() => { try { redraw && redraw(); } catch (e) {} held.splice(0).forEach((h) => continueRender(h)); }); };
const load = (name, i) => {
  const k = name + "/" + i;
  if (base[k]) return base[k];
  const file = files(name)[i];
  const h = delayRender("d2eq pbr " + k, { timeoutInMilliseconds: 230000 });
  held.push(h); pending++;
  const t = loader.load(staticFile(`tex/${name}/${file}`), () => { t.needsUpdate = true; settle(); },
    undefined, () => { console.error("d2eq pbr FAIL " + k); settle(); });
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
  const m = new P({
    map: rep(load(name, 0), r, o.rot || 0), normalMap: rep(load(name, 1), r, o.rot || 0), roughnessMap: rep(load(name, 2), r, o.rot || 0),
    color: o.color || "#FFFFFF", roughness: o.rough ?? 1, metalness: o.metal ?? 0, envMapIntensity: o.env ?? 0.6,
    ...(o.phys || {}),
  });
  const ns = o.ns ?? 1; m.normalScale.set(ns, ns);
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
export const warm = (names) => typeof document !== "undefined" && typeof document.createElementNS === "function" && names.forEach((n) => [0, 1, 2].forEach((i) => load(n, i)));
