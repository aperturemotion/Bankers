// @ts-nocheck
// ★ V45 v5 builder L — REAL PBR SURFACES (REBUILD48 "TEXTURES"): CC0 Poly Haven maps in public/tex/<name>/ (diff / nor_gl / rough, 1k;
//   listed in public/tex/SOURCES_L.md). Each map is loaded ONCE (module cache) through three's TextureLoader + staticFile, the frame held
//   with delayRender until it has arrived. Materials get CLONES (own repeat) of the loaded map; every clone made before the image arrived
//   is flagged for re-upload when it does (a clone shares the image but keeps its own version counter).
import * as THREE from "three";
import { delayRender, continueRender, staticFile } from "remotion";
import { useThree } from "@react-three/fiber";
// ★ the world draws ON DEMAND (one invalidate per frame): a map that arrives after that draw asks for one more draw, and the frame is
//   released two animation frames after it (integrator's note, after builder W's w46_pbr.ts) — else a still shows flat surfaces
let INV = null;
export const useL46Invalidate = () => { const { invalidate } = useThree(); INV = invalidate; };
const done = (h) => { try { INV && INV(); } catch (e) {} requestAnimationFrame(() => requestAnimationFrame(() => { try { INV && INV(); } catch (e) {} requestAnimationFrame(() => continueRender(h)); })); };

const loader = new THREE.TextureLoader();
const base = {};
const load = (name, kind) => {
  const k = name + "/" + kind;
  if (base[k]) return base[k];
  const rec = { tex: null, clones: [], done: false };
  const h = delayRender("l46 pbr " + k, { timeoutInMilliseconds: 120000 });
  rec.tex = loader.load(staticFile(`tex/${name}/${name}_${kind}_1k.jpg`), () => {
    rec.done = true; rec.tex.needsUpdate = true; rec.clones.forEach((c) => (c.needsUpdate = true)); done(h);
  }, undefined, () => { console.error("l46 pbr FAIL " + k); done(h); });
  rec.tex.wrapS = rec.tex.wrapT = THREE.RepeatWrapping; rec.tex.anisotropy = 8;
  if (kind === "diff") rec.tex.colorSpace = THREE.SRGBColorSpace;
  return (base[k] = rec);
};
const rep = (rec, r, rot = 0) => {
  const c = rec.tex.clone(); c.repeat.set(r[0], r[1]); c.rotation = rot; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.anisotropy = 8;
  if (rec.done) c.needsUpdate = true;
  rec.clones.push(c);
  return c;
};
// start every load at module time (so the first frame already waits for them)
export const L46_TEX = ["sparse_grass", "withered_grass", "coast_sand_01", "concrete_floor_02", "asphalt_02"];
if (typeof document !== "undefined" && typeof document.createElementNS === "function") L46_TEX.forEach((n) => ["diff", "nor_gl", "rough"].forEach((k) => load(n, k)));

/** a textured material. r = [repeat u, repeat v]; o: color tint, rough (×), metal, ns (normal scale), env, rot, extra */
const matCache = new Map();
export const lpbr = (name, r = [1, 1], o = {}) => {
  const key = name + JSON.stringify(r) + JSON.stringify(o);
  if (matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({
    map: rep(load(name, "diff"), r, o.rot || 0), normalMap: rep(load(name, "nor_gl"), r, o.rot || 0),
    roughnessMap: rep(load(name, "rough"), r, o.rot || 0),
    color: o.color || "#FFFFFF", roughness: o.rough ?? 1, metalness: o.metal ?? 0, envMapIntensity: o.env ?? 0.5, ...(o.extra || {}),
  });
  const ns = o.ns ?? 1; m.normalScale.set(ns, ns);
  matCache.set(key, m);
  return m;
};
