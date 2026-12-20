// @ts-nocheck
// ★ V46 builder C (copied from a46_pbr.ts) — REAL PBR SURFACES (REBUILD48 "TEXTURES"): CC0 maps from Poly Haven / ambientCG in public/tex/<name>/
//   (<name>_diff_1k.jpg colour, <name>_nor_gl_1k.jpg OpenGL normal, <name>_rough_1k.jpg roughness; list in public/tex/SOURCES_A.md).
//   Each map is loaded ONCE (module cache) through three's TextureLoader + staticFile; the frame is held with delayRender until it has
//   arrived. apbr(name, repeat, opts) → a NEW material whose maps are clones (own repeat/rotation) that share the loaded image.
//   opts.gray: the colour map is desaturated once on load (a red cladding sheet becomes neutral steel that the tint colours).
import * as THREE from "three";
import { delayRender, continueRender, staticFile } from "remotion";
import { useThree } from "@react-three/fiber";

// ★ the world draws on demand: a map that arrives after a frame was drawn would never show (flat grey). On load every clone of the map is
//   flagged for upload, the canvas is invalidated, and the frame is held until two animation frames after that draw (integrator's note).
let INV = null;
export const useC47Invalidate = () => { const { invalidate } = useThree(); INV = invalidate; };
const CL = {};   // key → clones made from that map (each has its own version, so each must be flagged)
const done = (k, h) => {
  for (const c of CL[k] || []) c.needsUpdate = true;
  try { INV && INV(); } catch (e) {}
  if (typeof requestAnimationFrame === "undefined") { continueRender(h); return; }
  requestAnimationFrame(() => requestAnimationFrame(() => { try { INV && INV(); } catch (e) {} requestAnimationFrame(() => continueRender(h)); }));
};

const loader = new THREE.TextureLoader();
const base = {};
const load = (name, kind, gray = false) => {
  const k = name + "/" + kind + (gray ? "/g" : "");
  if (base[k]) return base[k];
  const h = delayRender("c47 pbr " + k, { timeoutInMilliseconds: 120000 });
  const t = loader.load(staticFile(`tex/${name}/${name}_${kind}_1k.jpg`), () => {
    if (gray && typeof document !== "undefined") {
      const img = t.image, c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
      const x = c.getContext("2d"); x.drawImage(img, 0, 0);
      const d = x.getImageData(0, 0, c.width, c.height), p = d.data;
      for (let i = 0; i < p.length; i += 4) { const l = 0.3 * p[i] + 0.59 * p[i + 1] + 0.11 * p[i + 2]; const v = Math.min(255, 40 + l * 1.25); p[i] = p[i + 1] = p[i + 2] = v; }
      x.putImageData(d, 0, 0); t.image = c;
    }
    t.needsUpdate = true; done(k, h);
  }, undefined, () => { console.error("c47 pbr FAIL " + k); done(k, h); });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  if (kind === "diff") t.colorSpace = THREE.SRGBColorSpace;
  t.userData.k = k; CL[k] = CL[k] || [];
  return (base[k] = t);
};
const rep = (t, r, rot = 0, off = [0, 0]) => { const c = t.clone(); CL[t.userData.k]?.push(c); c.repeat.set(r[0], r[1]); c.rotation = rot; c.offset.set(off[0], off[1]); c.needsUpdate = true; return c; };

/** r = [repeat u, repeat v] (face size in metres / the map's real size). o: color, rough, metal, ns (normal scale), env, rot, off, gray,
 *  phys (MeshPhysicalMaterial extras), extra (other material params) */
export const cpbr = (name, r = [1, 1], o = {}) => {
  const P = o.phys ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const m = new P({
    map: rep(load(name, "diff", o.gray), r, o.rot || 0, o.off), normalMap: rep(load(name, "nor_gl"), r, o.rot || 0, o.off),
    roughnessMap: rep(load(name, "rough"), r, o.rot || 0, o.off),
    color: o.color || "#FFFFFF", roughness: o.rough ?? 1, metalness: o.metal ?? 0, envMapIntensity: o.env ?? 0.6,
    ...(o.phys || {}), ...(o.extra || {}),
  });
  const ns = o.ns ?? 1; m.normalScale.set(ns, ns);
  return m;
};
export const cnormal = (name, r = [1, 1], rot = 0) => rep(load(name, "nor_gl"), r, rot);
export const crough = (name, r = [1, 1], rot = 0) => rep(load(name, "rough"), r, rot);
