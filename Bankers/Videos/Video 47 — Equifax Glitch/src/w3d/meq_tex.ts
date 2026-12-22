// @ts-nocheck
// ★ V47 HOOK (builder MAP) — the map textures (public/tex/map, SOURCES_MAP.md): loaded ONCE per tab, the frame held (delayRender) until
//   every one is in, then ONE extra draw two animation frames later (the world draws on demand; a map arriving after the draw would
//   otherwise leave the still without it). Data maps (elevation, water, network distance) stay linear; nothing here is sRGB-decoded
//   except where `srgb` is asked.
import * as THREE from "three";
import { staticFile, delayRender, continueRender } from "remotion";
import { useThree } from "@react-three/fiber";

let INV = null;
export const useMeqInvalidate = () => { const { invalidate } = useThree(); INV = invalidate; };
let pending = 0; const holds = [];
const release = () => {
  if (pending > 0) return;
  const hs = holds.splice(0);
  try { INV && INV(); } catch (e) {}
  requestAnimationFrame(() => requestAnimationFrame(() => { try { INV && INV(); } catch (e) {} requestAnimationFrame(() => hs.forEach((h) => continueRender(h))); }));
};
const cache = new Map();
export const mapTex = (file, { srgb = false, mip = true, wrap = false, nearest = false } = {}) => {
  if (cache.has(file)) return cache.get(file);
  const h = delayRender("meq map " + file, { timeoutInMilliseconds: 240000 });
  holds.push(h); pending++;
  const t = new THREE.TextureLoader().load(staticFile("tex/map/" + file), () => { pending--; release(); }, undefined, () => { console.error("meq map fail " + file); pending--; release(); });
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = t.wrapT = wrap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.generateMipmaps = mip && !nearest;
  t.minFilter = nearest ? THREE.NearestFilter : mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
  t.magFilter = nearest ? THREE.NearestFilter : THREE.LinearFilter;
  t.anisotropy = 8;
  cache.set(file, t);
  return t;
};
