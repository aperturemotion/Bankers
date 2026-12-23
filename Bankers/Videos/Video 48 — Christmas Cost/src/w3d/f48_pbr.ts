// @ts-nocheck
// ★ V48 builder F — real CC0 PBR surfaces (Poly Haven / ambientCG, public/tex; sources in SOURCES_*.md of V41–V47) for the study and the hall.
//   One loader: every map starts loading when the module is evaluated, one redraw for a whole batch before the held frame is released
//   (CLAUDE.md V47: a redraw per map starved SwiftShader). pbr() = colour + normal + roughness; grain() = own colour, real normal + roughness.
//   Repeat [1/m, 1/m] goes with ceq_kit's metre UVs (Parts / worldUV).
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { delayRender, continueRender, staticFile } from "remotion";
import { canvasTex } from "./kit";

const SHORT = new Set(["herringbone_parquet", "white_oak_veneer", "white_plaster_02", "marble016", "marble014", "marble020", "marble023", "plank_flooring_02"]);
const file = (n, k) => (SHORT.has(n) ? `tex/${n}/${k === "nor_gl" ? "nor" : k}.jpg` : `tex/${n}/${n}_${k}_1k.jpg`);
const loader = new THREE.TextureLoader();
let redraw = null;
/** mount once in each station: the canvas is drawn again after late maps arrive, before the frame is released */
export const F48Redraw = () => { const advance = useThree((s) => s.advance); redraw = () => advance(performance.now(), true); return null; };
const base = {}, held = []; let pending = 0;
const settle = () => { if (--pending > 0) return; requestAnimationFrame(() => { try { redraw && redraw(); } catch (e) {} held.splice(0).forEach((h) => continueRender(h)); }); };
const load = (name, kind) => {
  const k = name + "/" + kind;
  if (base[k]) return base[k];
  const rec = { t: null, ok: false, clones: [] };
  held.push(delayRender("f48 pbr " + k, { timeoutInMilliseconds: 240000 })); pending++;
  rec.t = loader.load(staticFile(file(name, kind)), () => { rec.ok = true; rec.t.needsUpdate = true; rec.clones.splice(0).forEach((c) => { c.needsUpdate = true; }); settle(); },
    undefined, () => { console.error("f48 pbr FAIL " + k); settle(); });
  rec.t.wrapS = rec.t.wrapT = THREE.RepeatWrapping; rec.t.anisotropy = 8;
  if (kind === "diff") rec.t.colorSpace = THREE.SRGBColorSpace;
  return (base[k] = rec);
};
const rep = (rec, r, rot = 0) => { const c = rec.t.clone(); c.repeat.set(r[0], r[1]); c.rotation = rot; if (rec.ok) c.needsUpdate = true; else rec.clones.push(c); return c; };
const ALL = ["american_walnut_veneer", "smoked_walnut_veneer", "herringbone_parquet", "marble016", "bark_brown_02", "snow_02", "brown_leather", "Metal009", "dark_brick_wall",
  "velour_velvet", "wood_table_001", "painted_plaster_wall", "rough_linen", "Fabric030", "fine_grained_wood", "grey_roof_01", "Carpet012", "plank_flooring_04"];
if (typeof window !== "undefined" && typeof document !== "undefined" && typeof document.createElementNS === "function") for (const n of ALL) for (const k of ["diff", "nor_gl", "rough"]) load(n, k);
const cache = new Map();
const make = (name, m, o, withMap) => {
  const ck = (withMap ? "p" : "g") + name + "|" + m + "|" + JSON.stringify(o);
  if (cache.has(ck)) return cache.get(ck);
  const r = Array.isArray(m) ? m : [1 / m, 1 / m];
  const P = o.phys ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const ph = { ...(o.phys || {}) }; if (typeof ph.sheenColor === "string") ph.sheenColor = new THREE.Color(ph.sheenColor);
  const mat = new P({ ...(withMap ? { map: rep(load(name, "diff"), r, o.rot || 0) } : {}), normalMap: rep(load(name, "nor_gl"), r, o.rot || 0), roughnessMap: rep(load(name, "rough"), r, o.rot || 0),
    color: o.color || "#FFFFFF", roughness: o.rough ?? 1, metalness: o.metal ?? 0, envMapIntensity: o.env ?? 0.6, side: o.two ? THREE.DoubleSide : THREE.FrontSide, ...ph });
  const ns = o.ns ?? 1; mat.normalScale.set(ns, ns); if (o.gain) mat.color.multiplyScalar(o.gain);   // gain: lifts a dark scan
  if (o.map) { mat.map = o.map; }
  cache.set(ck + (o.map ? o.map.uuid : ""), mat);
  return mat;
};
/** one map tile = m metres (or [ru, rv] repeats for 0–1 UVs) */
export const pbr = (name, m = 1, o = {}) => make(name, m, o, true);
export const grain = (name, m = 1, o = {}) => { const { map, ...rest } = o; if (!map) return make(name, m, rest, false); const c = make(name, m, { ...rest, _k: map.uuid }, false); c.map = map; return c; };
export const plain = (color, rough = 0.6, metal = 0, extra = {}) => { const k = "s" + color + rough + "|" + metal + JSON.stringify(extra); if (!cache.has(k)) cache.set(k, new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra })); return cache.get(k); };
/** a repeating canvas print: one tile = m metres on metre UVs */
export const tileTex = (key, px, m, draw) => { const t = canvasTex("f48_" + key, px, px, draw); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / m, 1 / m); return t; };
