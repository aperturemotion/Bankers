// @ts-nocheck
// ★ V45 v5, builder W — REAL PBR MAPS (CC0, Poly Haven / ambientCG, public/tex/<name>/{diff,nor,rough}.jpg; SOURCES_W.md).
//   pbr(name, rx, ry)        → { map, normalMap, roughnessMap } repeated rx × ry over a 0…1 UV (the frame is held until each file is in)
//   imgTex(key, path)        → a plain sRGB photo texture (the window view, the calendar photo)
//   compTex(key, w, h, paths, draw) → a canvas composited from loaded photos (+ house-font print, drawn only once the fonts are in)
//   Every texture is cached per key at module level; nothing is redrawn per frame.
import "./kit";
import * as THREE from "three";
import { staticFile, delayRender, continueRender } from "remotion";
import { FONTS_READY } from "../bnx/fonts";
import { useThree } from "@react-three/fiber";

// ★ the world draws ON DEMAND (ThreeCanvas invalidates once per frame): a map that arrives after that draw must ask for one more draw,
//   and the frame is released only after it (two animation frames later) — else the still shows the surfaces without their maps
let INV = null;
export const useW46Invalidate = () => { const { invalidate } = useThree(); INV = invalidate; };
const done = (h) => { try { INV && INV(); } catch (e) {} requestAnimationFrame(() => requestAnimationFrame(() => { try { INV && INV(); } catch (e) {} requestAnimationFrame(() => continueRender(h)); })); };
const C = new Map();
const load = (path, srgb, rx, ry, rot = 0, off = [0, 0]) => {
  const key = path + "|" + rx + "|" + ry + "|" + rot + "|" + off[0] + "|" + off[1];
  if (C.has(key)) return C.get(key);
  const h = delayRender("w46 tex " + key);
  const t = new THREE.TextureLoader().load(staticFile(path), () => done(h), undefined, () => done(h));
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.rotation = rot; t.offset.set(off[0], off[1]); t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  C.set(key, t);
  return t;
};
export const pbr = (name, rx = 1, ry = 1, rot = 0, off = [0, 0]) => ({
  map: load(`tex/${name}/diff.jpg`, true, rx, ry, rot, off),
  normalMap: load(`tex/${name}/nor.jpg`, false, rx, ry, rot, off),
  roughnessMap: load(`tex/${name}/rough.jpg`, false, rx, ry, rot, off),
});
/** a MeshStandardMaterial with the full map set; `extra` (roughness, color, normalScale …) on top */
export const pbrMat = (name, rx = 1, ry = 1, extra = {}, rot = 0, off = [0, 0]) => {
  const m = new THREE.MeshStandardMaterial({ ...pbr(name, rx, ry, rot, off), ...extra });
  if (extra.normalScale !== undefined && !(extra.normalScale instanceof THREE.Vector2)) m.normalScale = new THREE.Vector2(extra.normalScale, extra.normalScale);
  return m;
};
export const imgTex = (path, srgb = true) => load(path, srgb, 1, 1);

// ── composited canvas textures (photos drawn into a canvas, then print) ────────────────────────────────────────────────
const IMG = new Map();
const img = (path) => {
  if (IMG.has(path)) return IMG.get(path);
  const p = new Promise((res) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => res(im); im.onerror = () => res(null); im.src = staticFile(path); });
  IMG.set(path, p);
  return p;
};
const CT = new Map();
export const compTex = (key, w, h, paths, draw, srgb = true) => {
  if (CT.has(key)) return CT.get(key);
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  const hd = delayRender("w46 comp " + key);
  // kit.tsx's own FONTS_READY.then (registered first, at its import) has flagged the fonts as in before this runs
  Promise.all([FONTS_READY.catch(() => null), ...paths.map(img)]).then(([, ...ims]) => {
    const x = c.getContext("2d");
    try { draw(x, w, h, ims); } catch (e) { console.error("w46 comp " + key, e); }
    t.needsUpdate = true;
    done(hd);
  });
  CT.set(key, t);
  return t;
};
