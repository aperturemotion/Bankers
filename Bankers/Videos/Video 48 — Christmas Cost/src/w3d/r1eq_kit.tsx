// @ts-nocheck
// ★ V47 rev 2 R1 — a CLONE of req_kit.tsx (R2 owns that file): PBR loader, metre-UV boxes, Blob, print helpers. Kept identical in behaviour.
//   pbr()     real CC0 PBR maps (Poly Haven / ambientCG, public/tex/<name>/<name>_{diff,nor_gl,rough}_1k.jpg; SOURCES_Req.md), loaded once,
//             the frame held with delayRender until each map is in (copied from d46_pbr.ts, keys renamed).
//   T(name, tile, o)  a textured material for geometry whose UVs are in METRES (boxG / planeG): one map repeat = `tile` metres.
//   boxG / planeG     box / plane geometry with metre UVs on every face (so a texture keeps its real-world size on any box).
//   B                 a textured box; Blob  a soft contact shadow (an unlit dark radial quad lying on a surface).
import React, { useMemo } from "react";
import * as THREE from "three";
import { delayRender, continueRender, staticFile } from "remotion";
import { canvasTex } from "./kit";
import { useThree } from "@react-three/fiber";
import { VOICE } from "../bnx/fonts";

export const FIG = VOICE;   // Figtree (the Bankers print face) for every canvas print

const loader = new THREE.TextureLoader();
let redraw = null;
/** mount inside each R station: lets a late texture redraw the canvas (r3f advance: useFrame hooks + render) */
export const R1Redraw = () => {
  const advance = useThree((st) => st.advance);
  redraw = () => advance(performance.now(), true);
  return null;
};
const base = {};
// one redraw for a whole batch of arriving maps (a redraw per map on SwiftShader made a cold still wait > 120 s and time out)
let pending = 0; const held = [];
const settle = () => { if (--pending > 0) return; requestAnimationFrame(() => { try { redraw && redraw(); } catch (e) {} held.splice(0).forEach((h) => continueRender(h)); }); };
const load = (name, kind) => {
  const k = name + "/" + kind;
  if (base[k]) return base[k];
  const h = delayRender("r1eq pbr " + k, { timeoutInMilliseconds: 230000 });
  held.push(h); pending++;
  // after the maps arrive the canvas is drawn once more BEFORE the frame is released (Remotion's canvas does not redraw on its own, so a
  // still showed the pre-load draw: every PBR surface black and mirror-smooth)
  const t = loader.load(staticFile(`tex/${name}/${name}_${kind}_1k.jpg`), () => { t.needsUpdate = true; settle(); },
    undefined, () => { console.error("r1eq pbr FAIL " + k); settle(); });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  if (kind === "diff") t.colorSpace = THREE.SRGBColorSpace;
  return (base[k] = t);
};
const rep = (t, r, rot = 0) => { const c = t.clone(); c.repeat.set(r[0], r[1]); c.rotation = rot; c.needsUpdate = true; return c; };
export const pbr = (name, r = [1, 1], o = {}) => {
  const P = o.phys ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const m = new P({
    map: rep(load(name, "diff"), r, o.rot || 0), normalMap: rep(load(name, "nor_gl"), r, o.rot || 0), roughnessMap: rep(load(name, "rough"), r, o.rot || 0),
    color: o.color || "#FFFFFF", roughness: o.rough ?? 1, metalness: o.metal ?? 0, envMapIntensity: o.env ?? 0.6, ...(o.phys || {}), ...(o.extra || {}),
  });
  const ns = o.ns ?? 1; m.normalScale.set(ns, ns);
  return m;
};
const matCache = new Map();
/** a material for metre-UV geometry: one map tile = `tile` metres (cached per name+tile+options) */
export const T = (name, tile = 1, o = {}) => {
  const k = name + "|" + tile + "|" + JSON.stringify(o);
  if (!matCache.has(k)) matCache.set(k, pbr(name, [1 / tile, 1 / tile], o));
  return matCache.get(k);
};
/** a plain material with a borrowed normal/roughness map (a painted surface that still has grain) */
export const TN = (name, tile, color, o = {}) => {
  const k = "N|" + name + "|" + tile + "|" + color + "|" + JSON.stringify(o);
  if (!matCache.has(k)) {
    const m = new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? 0.8, metalness: o.metal ?? 0, normalMap: rep(load(name, "nor_gl"), [1 / tile, 1 / tile], o.rot || 0),
      roughnessMap: o.noRough ? null : rep(load(name, "rough"), [1 / tile, 1 / tile], o.rot || 0), envMapIntensity: o.env ?? 0.6 });
    m.normalScale.set(o.ns ?? 1, o.ns ?? 1);
    matCache.set(k, m);
  }
  return matCache.get(k);
};
export const S = (color, rough = 0.6, metal = 0, extra = {}) => {
  const k = "S|" + color + "|" + rough + "|" + metal + "|" + JSON.stringify(extra);
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra }));
  return matCache.get(k);
};

const geoCache = new Map();
/** a box whose UVs are in metres on every face (BoxGeometry face order: +x −x +y −y +z −z) */
export const boxG = (w, h, d) => {
  const k = `b${w}|${h}|${d}`;
  if (geoCache.has(k)) return geoCache.get(k);
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv;
  const span = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let face = 0; face < 6; face++) for (let i = 0; i < 4; i++) { const j = face * 4 + i; uv.setXY(j, uv.getX(j) * span[face][0], uv.getY(j) * span[face][1]); }
  uv.needsUpdate = true;
  geoCache.set(k, g);
  return g;
};
export const planeG = (w, h) => {
  const k = `p${w}|${h}`;
  if (geoCache.has(k)) return geoCache.get(k);
  const g = new THREE.PlaneGeometry(w, h);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w, uv.getY(i) * h);
  uv.needsUpdate = true;
  geoCache.set(k, g);
  return g;
};
/** a cylinder with metre UVs around (circumference) and along (height) */
export const cylG = (r0, r1, h, seg = 48, open = false) => {
  const k = `c${r0}|${r1}|${h}|${seg}|${open}`;
  if (geoCache.has(k)) return geoCache.get(k);
  const g = new THREE.CylinderGeometry(r0, r1, h, seg, 1, open);
  const uv = g.attributes.uv, C = 2 * Math.PI * Math.max(r0, r1);
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * C, uv.getY(i) * h);
  uv.needsUpdate = true;
  geoCache.set(k, g);
  return g;
};
export const B = ({ p = [0, 0, 0], s, m, r = [0, 0, 0], ns = false }) => (
  <mesh position={p} rotation={r} geometry={boxG(s[0], s[1], s[2])} material={m} userData={ns ? { noShadow: true } : undefined} />
);
export const Cyl = ({ p = [0, 0, 0], r0, r1 = r0, h, m, rot = [0, 0, 0], seg = 48 }) => (
  <mesh position={p} rotation={rot} geometry={cylG(r0, r1, h, seg)} material={m} />
);

// a soft contact shadow lying on a surface (y up): w × d metres, k = darkness. Unlit, transparent, never casts.
const blobTex = () => canvasTex("r1eq_blob", 256, 256, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.45, "rgba(0,0,0,0.65)"); g.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
});
export const Blob = ({ p, w, d, k = 0.45, ry = 0 }) => {
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: blobTex(), transparent: true, opacity: k, depthWrite: false, color: "#000000" }), [k]);
  return <mesh position={p} rotation={[-Math.PI / 2, 0, ry]} geometry={planeG(w, d)} material={mat} userData={{ noShadow: true }} renderOrder={2} />;
};

// a printed paper sheet lying flat (face up, its print's top toward −z): w × l metres, thin real thickness, an off-white edge
export const Sheet = ({ tex, w, l, p = [0, 0, 0], ry = 0, th = 0.0006, rough = 0.85 }) => {
  const mats = useMemo(() => {
    const edge = S("#E9EAE6", 0.9);
    const top = new THREE.MeshStandardMaterial({ map: tex, roughness: rough, metalness: 0 });
    return [edge, edge, top, edge, edge, edge];
  }, [tex]);
  // BoxGeometry +y face UV: u along +x, v along −z → the canvas top lands at −z
  return <mesh position={p} rotation={[0, ry, 0]} geometry={useMemo(() => new THREE.BoxGeometry(w, th, l), [w, l, th])} material={mats} />;
};

// ── print helpers (canvas, Figtree) ──────────────────────────────────────────────────────────────
export const txt = (c, s, x, y, px, { w = 800, color = "#0B1F3A", align = "center", track = 0, base = "alphabetic" } = {}) => {
  c.font = `${w} ${px}px ${FIG}`; c.fillStyle = color; c.textAlign = align; c.textBaseline = base;
  if ("letterSpacing" in c) c.letterSpacing = `${track}px`;
  c.fillText(s, x, y);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
};
// unreadable small print: real-looking word shapes drawn tiny then blurred (generic dressing, never a figure)
const WORDS = ["Applicant", "information", "employment", "address", "property", "current", "monthly", "income", "assets", "liabilities", "signature", "date", "details", "coverage", "policy", "premium", "vehicle", "driver", "home", "contact", "account", "statement", "notice", "class", "member", "please", "review", "complete", "section", "below"];
export const smallPrint = (c, x, y, w, lines, { px = 22, lh = 34, color = "rgba(30,40,55,0.8)", blur = 1.4, seed = 1 } = {}) => {
  c.save(); c.filter = `blur(${Math.max(blur, px * 0.22)}px)`; c.font = `500 ${px}px ${FIG}`; c.fillStyle = color; c.textAlign = "left"; c.textBaseline = "alphabetic";
  for (let i = 0; i < lines; i++) {
    let s = "", k = 0; const target = w * (i === lines - 1 ? 0.55 : 0.92 + 0.08 * Math.sin(seed + i));
    while (c.measureText(s).width < target && k < 40) { s += WORDS[Math.floor(Math.abs(Math.sin((seed * 31 + i * 7 + k) * 12.9898) * 43758.5) % WORDS.length)] + " "; k++; }
    c.fillText(s.trim(), x, y + i * lh);
  }
  c.restore();
};
// paper grain (faint fibres and tone) over a whole sheet
export const paperGrain = (c, w, h, seed = 3, a = 0.035) => {
  for (let i = 0; i < 1400; i++) {
    const r1 = Math.abs(Math.sin((seed + i) * 12.9898) * 43758.5) % 1, r2 = Math.abs(Math.sin((seed + i) * 78.233) * 12345.6) % 1, r3 = Math.abs(Math.sin((seed + i) * 3.7) * 999.1) % 1;
    c.fillStyle = `rgba(90,95,105,${a * r3})`; c.fillRect(r1 * w, r2 * h, 1 + 3 * r3, 1);
  }
};

// ── world-UV boxes merged into one geometry (walls cut around openings keep one continuous texture) ─────────────────────
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
/** a box at (cx, cy, cz), size (w, h, d), its UVs = world metres (±z faces: x,y; ±x faces: z,y; ±y faces: x,z) */
export const wbox = (cx, cy, cz, w, h, d) => {
  const g = new THREE.BoxGeometry(w, h, d); g.translate(cx, cy, cz);
  const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i));
    if (ax > 0.5) uv.setXY(i, p.getZ(i) * Math.sign(n.getX(i)), p.getY(i));
    else if (ay > 0.5) uv.setXY(i, p.getX(i), -p.getZ(i));
    else uv.setXY(i, p.getX(i) * Math.sign(n.getZ(i)), p.getY(i));
  }
  uv.needsUpdate = true;
  return g;
};
/** a wall slab in the xy plane (front face at z = zf, thickness th going −z) from x0..x1, y0..y1 with rectangular holes {x0,x1,y0,y1} */
export const holeWall = (x0, x1, y0, y1, zf, th, holes = []) => {
  const xs = [...new Set([x0, x1, ...holes.flatMap((h) => [h.x0, h.x1])])].filter((x) => x >= x0 && x <= x1).sort((a, b) => a - b);
  const parts = [];
  for (let i = 0; i + 1 < xs.length; i++) {
    const a = xs[i], b = xs[i + 1]; if (b - a < 1e-4) continue;
    const cut = holes.filter((h) => h.x0 <= a + 1e-6 && h.x1 >= b - 1e-6).map((h) => [h.y0, h.y1]).sort((p, q) => p[0] - q[0]);
    let y = y0;
    for (const [c, d] of cut) { if (c > y + 1e-4) parts.push(wbox((a + b) / 2, (y + c) / 2, zf - th / 2, b - a, c - y, th)); y = Math.max(y, d); }
    if (y1 > y + 1e-4) parts.push(wbox((a + b) / 2, (y + y1) / 2, zf - th / 2, b - a, y1 - y, th));
  }
  return mergeGeometries(parts);
};
export const mergeBoxes = (list) => mergeGeometries(list.map((b) => wbox(...b)));
