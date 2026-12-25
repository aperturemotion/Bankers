// @ts-nocheck
// ★★ FROZEN COPY for the LAST SCENE only (Timur 2026-12-25: "no matter what, we need to keep the last scene. It's awesome"). Never edit; the hook uses the a49_ files.
// ★ V49 builder A — shared kit of the hook: PBR maps (own loader, one redraw per batch), materials for merged geometry (vertex-tinted, metre UVs),
//   the Mesher of the town kit, small builders (rounded box, moulding, dentils), additive soft sprites, and the owner of fog and environment.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { delayRender, continueRender, staticFile } from "remotion";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd, FOG } from "./kit";
import { VOICE } from "../bnx/fonts";
import { Mesher, Lm } from "./town_parts";
export { Mesher, Lm, rnd, canvasTex };
export const FIG = VOICE;
const loader = new THREE.TextureLoader(); let redraw = null; const base = {}; let pending = 0; const held = [];
export const Redraw = () => { const advance = useThree((s) => s.advance); redraw = () => advance(performance.now(), true); return null; };
const settle = () => { if (--pending > 0) return; requestAnimationFrame(() => { try { redraw && redraw(); } catch (e) {} held.splice(0).forEach((h) => continueRender(h)); }); };
const load = (name, kind) => {
  const k = name + "/" + kind; if (base[k]) return base[k];
  const h = delayRender("a49 pbr " + k, { timeoutInMilliseconds: 230000 }); held.push(h); pending++;
  const t = loader.load(staticFile(`tex/${name}/${name}_${kind}_1k.jpg`), () => { t.needsUpdate = true; settle(); }, undefined, () => { console.error("a49 pbr FAIL " + k); settle(); });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (kind === "diff") t.colorSpace = THREE.SRGBColorSpace; return (base[k] = t);
};
/** one of our own maps by path (same batch redraw as the PBR sets) */
export const own = (path, srgb = false) => { if (base[path]) return base[path]; const h = delayRender("a49 map " + path, { timeoutInMilliseconds: 230000 }); held.push(h); pending++; const t = loader.load(staticFile(path), () => { t.needsUpdate = true; settle(); }, undefined, () => { console.error("a49 map FAIL " + path); settle(); }); t.anisotropy = 16; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return (base[path] = t); };
export const tx = (name, kind, tile, rot = 0) => { const c = load(name, kind).clone(); c.repeat.set(1 / tile, 1 / tile); c.rotation = rot; c.needsUpdate = true; return c; };
/** a PBR material for metre UVs; o.flat = keep only grain (normal + rough) under a plain colour */
export const P = (name, tile, o = {}) => { const m = new (o.phys ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial)({ map: o.flat ? null : tx(name, "diff", tile, o.rot), normalMap: tx(name, "nor_gl", tile, o.rot), roughnessMap: o.noRough ? null : tx(name, "rough", tile, o.rot), color: o.color ?? "#FFFFFF", roughness: o.rough ?? 1, metalness: o.metal ?? 0, vertexColors: o.vc ?? true, ...(o.phys || {}), ...(o.x || {}) }); m.normalScale.setScalar(o.ns ?? 1); return m; };
const E = (color, k = 1) => { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), vertexColors: true }); m.userData.cast = false; m.userData.recv = false; return m; };
let _M = null;
export const mats = () => (_M ??= {
  stone: P("sandstone_blocks_04", 2.4, { color: "#CDB48E", ns: 1.6 }), terra: P("beige_wall_001", 0.9, { color: "#C9A67C", ns: 1.8 }), granite: P("granite_tile", 1.6, { color: "#4A5262", rough: 0.55 }),
  brick: P("castle_brick_02_red", 2.6, { color: "#A88C84", ns: 1.4 }), brickD: P("dark_brick_wall", 1.7, { color: "#8C7A70", ns: 1.4 }), marble: P("marble_01", 1.6, { color: "#8E8274", rough: 0.35 }),
  brass: P("Metal009", 0.7, { flat: 1, color: "#C08F43", metal: 1, rough: 0.55, ns: 0.5 }), gilt: P("floral_jacquard", 0.9, { flat: 1, color: "#C8932F", metal: 0.95, rough: 0.62, ns: 2.2 }), giltS: P("Metal009", 0.5, { flat: 1, color: "#D09A38", metal: 0.95, rough: 0.6, ns: 0.5 }),
  navy: P("painted_plaster_wall", 1.3, { flat: 1, color: "#0E2A58", rough: 0.5, ns: 0.4 }), iron: P("painted_plaster_wall", 0.6, { flat: 1, color: "#1B2028", metal: 0.5, rough: 0.7, ns: 0.6 }), wood: P("smoked_walnut_veneer", 0.9, { color: "#6A3D26", rough: 0.6, rot: Math.PI / 2 }),
  plaster: P("painted_plaster_wall", 2, { color: "#BFB29C" }), glass: new THREE.MeshStandardMaterial({ color: "#0B1424", metalness: 0.4, roughness: 0.08, vertexColors: true }), warmwin: E("#FFFFFF", 0.62), rubber: new THREE.MeshStandardMaterial({ color: "#121419", roughness: 0.9, vertexColors: true }),
  velvet: P("velour_velvet", 0.6, { color: "#FFFFFF", ns: 1.4, rough: 0.95 }), lit: E("#FFFFFF", 1), carpet: P("Carpet012", 0.8, { flat: 1, color: "#FFFFFF", ns: 1.6 }), conc: P("concrete_floor_02", 2.2, { color: "#8D94A2" }),
});
const _rb = {}; export const rbG = (w, h, d, r = 0.01, seg = 2) => (_rb[`${w}|${h}|${d}|${r}|${seg}`] ??= new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2.01, h / 2.01, d / 2.01)));
/** rounded box into a mesher bucket, metre UVs */
export const rb = (m, mat, p, s, color = "#FFFFFF", o = {}) => m.add(mat, rbG(s[0], s[1], s[2], o.rad ?? 0.01, o.seg ?? 2), Lm(p, [1, 1, 1], o.r ?? [0, 0, 0]), color, { metric: true, ...(o.o || {}) });
/** a straight moulding along x: a stack of offsets [y0, y1, z depth] */
export const mould = (m, mat, x0, x1, y, z, prof, color = "#FFFFFF") => prof.forEach(([a, b, d]) => m.box(mat, [(x0 + x1) / 2, y + (a + b) / 2, z + d / 2], [x1 - x0 + 2 * d * 0.6, b - a, d], color, { metric: true }));
export const txt = (c, s, x, y, px, { w = 800, color = "#0B1F3A", align = "center", sx = 1, base = "alphabetic" } = {}) => { c.save(); c.translate(x, y); c.scale(sx, 1); c.font = `${w} ${px}px ${FIG}`; c.fillStyle = color; c.textAlign = align; c.textBaseline = base; c.fillText(s, 0, 0); c.restore(); };
/** font px whose text is `W` px wide */
export const fit = (c, s, W, w = 800) => { c.font = `${w} 100px ${FIG}`; return (100 * W) / c.measureText(s).width; };
export const softTex = () => canvasTex("a49_soft", 256, 256, (c, w) => { const g = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); for (let i = 0; i <= 16; i++) { const t = i / 16; g.addColorStop(t, `rgba(255,255,255,${Math.pow(1 - t, 2.4) * 0.98})`); } c.fillStyle = g; c.fillRect(0, 0, w, w); });
export const smokeTex = () => canvasTex("a49_smoke", 512, 512, (c, w) => { for (let i = 0; i < 90; i++) { const a = rnd(i * 3.1) * 6.28, d = Math.pow(rnd(i * 5.7), 0.7) * w * 0.3, x = w / 2 + d * Math.cos(a), y = w / 2 + d * Math.sin(a), r = 24 + 74 * rnd(i * 7.9), g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,255,255,${0.05 + 0.1 * rnd(i)})`); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); } });
export const addM = (o = {}) => new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false, ...o });
/** an additive quad; all glows and mists are additive, so their order never matters */
export const Add = ({ p, r = [0, 0, 0], s, map, color = "#FFFFFF", o = 1, order = 6, nm = false }) => { const m = useMemo(() => addM({ map }), [map]); m.color.set(color).multiplyScalar(Math.max(0, o)); return o <= 0.001 ? null : <mesh position={p} rotation={r} scale={[s[0], s[1], 1]} material={m} renderOrder={order} userData={{ noShadow: true, noMirror: nm }}><planeGeometry args={[1, 1]} /></mesh>; };
/** the one owner of the station's fog, sky colour and environment light; hands the house values back on the cut (Setup resets fog and sky itself every frame) */
export const Air = ({ on, color, density, sky, env }) => {
  const scene = useThree((s) => s.scene);
  const set = () => { if (on) { scene.fog = new THREE.FogExp2(color, density); scene.background = new THREE.Color(sky); scene.environmentIntensity = env; } };
  set(); if (!on) scene.environmentIntensity = 0.55; useFrame(set, -2);   // again right before every draw: a cold first frame must equal the same frame in sequence
  useEffect(() => () => { scene.environmentIntensity = 0.55; }, [scene]);
  return null;
};
