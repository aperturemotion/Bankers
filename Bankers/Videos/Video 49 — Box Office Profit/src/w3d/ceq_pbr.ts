// @ts-nocheck
// ★ V47 builder C — REAL PBR MAPS (CC0 Poly Haven / ambientCG, public/tex/<name>/…; SOURCES_Ceq.md). One loader for the three file-name
//   styles already in public/tex ( <n>_diff_1k.jpg / color.jpg / diff.jpg ). Each image is loaded ONCE (module cache); every use is a
//   clone with its own repeat. The frame is held (delayRender) until every file is in; then every clone is re-uploaded, the canvas is
//   invalidated (on-demand frameloop) and the frame released two animation frames later, so a still always carries its maps.
import * as THREE from "three";
import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { staticFile, delayRender, continueRender } from "remotion";

const STYLE_B = new Set(["MetalPlates003", "concrete_slab_wall", "Metal009"]);              // color/normal/rough.jpg
const STYLE_C = new Set(["herringbone_parquet", "marble014", "marble016", "marble020", "marble023", "plank_flooring_02", "white_oak_veneer", "white_plaster_02"]);   // diff/nor/rough.jpg
const file = (n, kind) => {
  if (STYLE_B.has(n)) return `tex/${n}/${{ diff: "color", nor: "normal", rough: "rough" }[kind]}.jpg`;
  if (STYLE_C.has(n)) return `tex/${n}/${{ diff: "diff", nor: "nor", rough: "rough" }[kind]}.jpg`;
  return `tex/${n}/${n}_${{ diff: "diff", nor: "nor_gl", rough: "rough" }[kind]}_1k.jpg`;
};
const base = new Map();
const inval = new Set();
let pending = 0, handle = null;
const loader = typeof document !== "undefined" && typeof requestAnimationFrame === "function" ? new THREE.TextureLoader() : null;
const settle = () => {
  for (const b of base.values()) for (const c of b.clones) { c.image = b.tex.image; c.needsUpdate = true; }
  for (const f of inval) try { f(); } catch (e) {}
  const h = handle; handle = null;
  requestAnimationFrame(() => requestAnimationFrame(() => { for (const f of inval) try { f(); } catch (e) {} requestAnimationFrame(() => h !== null && continueRender(h)); }));
};
const load = (n, kind) => {
  const k = n + "/" + kind;
  if (base.has(k)) return base.get(k);
  const b = { tex: null, clones: [], ok: false };
  base.set(k, b);
  if (!loader) return b;
  if (pending === 0 && handle === null) handle = delayRender("ceq pbr maps", { timeoutInMilliseconds: 120000 });
  pending++;
  const done = () => { b.ok = true; if (--pending === 0) settle(); };
  setTimeout(() => { if (!b.ok) console.error("CEQ PBR SLOW " + k + " pending=" + pending); }, 15000);
  b.tex = loader.load(staticFile(file(n, kind)), () => done(), undefined, () => { console.error("CEQ PBR FAIL " + k); done(); });
  return b;
};
const clone = (n, kind, rx, ry, rot) => {
  const b = load(n, kind);
  const c = b.tex ? b.tex.clone() : new THREE.Texture();
  c.wrapS = c.wrapT = THREE.RepeatWrapping; c.anisotropy = 8;
  c.colorSpace = kind === "diff" ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  c.repeat.set(rx, ry); c.rotation = rot; c.center.set(0.5, 0.5);
  if (b.ok) c.needsUpdate = true;
  b.clones.push(c);
  return c;
};
/** a textured material: name, [repeat u, v] over the face's 0..1 UVs, opts { color, rough, metal, ns (normal scale), env, phys, rot, noDiff } */
export const pbrMat = (n, r = [1, 1], o = {}) => {
  const P = o.phys ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const m = new P({
    ...(o.noDiff ? {} : { map: clone(n, "diff", r[0], r[1], o.rot || 0) }),
    normalMap: clone(n, "nor", r[0], r[1], o.rot || 0), roughnessMap: clone(n, "rough", r[0], r[1], o.rot || 0),
    color: o.color || "#FFFFFF", roughness: o.rough ?? 1, metalness: o.metal ?? 0, envMapIntensity: o.env ?? 0.7,
    ...(o.phys || {}), ...(o.extra || {}),
  });
  const ns = o.ns ?? 1; m.normalScale.set(ns, ns);
  return m;
};
/** mount once inside each station Scene: lets the loader invalidate the canvas when maps arrive */
export const CeqPbrSync = () => {
  const { invalidate } = useThree();
  useEffect(() => { inval.add(invalidate); return () => { inval.delete(invalidate); }; }, [invalidate]);
  return null;
};
