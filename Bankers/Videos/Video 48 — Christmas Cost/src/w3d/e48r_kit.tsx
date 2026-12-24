// @ts-nocheck
// ★ V48 revision 1, builder E — helpers of the check-in counter's new things: the loader of this revision's own baked maps (one redraw a batch),
//   raised letters cut from Figtree's own outlines, a mitred picture-frame moulding, ribbons.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { delayRender, continueRender, staticFile } from "remotion";
import { canvasTex } from "./kit";
import { GLYPH } from "./e48r_glyphs";

const cache = {}, loader = new THREE.TextureLoader(); let redraw = null, pending = 0; const held = [];
const settle = () => { if (--pending > 0) return; requestAnimationFrame(() => { try { redraw && redraw(); } catch (e) {} held.splice(0).forEach((h) => continueRender(h)); }); };
/** a baked map of this revision (public/tex/e48r_baked, made by scratchpad/e48r_map.py and e48r_leaf.py); the frame waits for it */
export const rmap = (file, { srgb = false, wrap = false, rep = null } = {}) => (cache[file + (rep ?? "")] ??= (() => {
  held.push(delayRender("e48r map " + file, { timeoutInMilliseconds: 230000 })); pending++;
  const t = loader.load(staticFile("tex/e48r_baked/" + file), () => { t.needsUpdate = true; settle(); }, undefined, () => { console.error("e48r map FAIL " + file); settle(); });
  if (srgb) t.colorSpace = THREE.SRGBColorSpace; if (wrap || rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(rep[0], rep[1]); t.anisotropy = 16; return t;
})());
/** mount once in the place that uses them */
export const RedrawR = () => { const advance = useThree((st) => st.advance); redraw = () => advance(performance.now(), true); return null; };

// ── raised letters: Figtree 800 outlines, extruded, bevelled ─────────────────────────────────────────────────────────────────
const area = (c) => { let a = 0; for (let i = 0; i < c.length; i += 2) { const j = (i + 2) % c.length; a += c[i] * c[j + 1] - c[j] * c[i + 1]; } return a / 2; };
const inside = (p, c) => { let q = false; for (let i = 0, j = c.length - 2; i < c.length; j = i, i += 2) if ((c[i + 1] > p[1]) !== (c[j + 1] > p[1]) && p[0] < ((c[j] - c[i]) * (p[1] - c[i + 1])) / (c[j + 1] - c[i + 1]) + c[i]) q = !q; return q; };
const pathOf = (c, k, dx, P) => { for (let i = 0; i < c.length; i += 2) P[i ? "lineTo" : "moveTo"]((c[i] + dx) * k, c[i + 1] * k); P.closePath(); return P; };
/** width in em of a line of text */
export const textW = (s, track = 0) => [...s].reduce((a, ch) => a + GLYPH[ch].w + track, -track);
/** shapes of a line, centred on x = 0, its baseline at y = 0, caps `cap` metres high */
export const textShapes = (s, cap, track = 0) => {
  const k = cap / 0.7, out = []; let x = -textW(s, track) / 2;
  for (const ch of s) { const G = GLYPH[ch], solid = G.c.filter((c) => area(c) < 0), holes = G.c.filter((c) => area(c) >= 0); for (const c of solid) { const sh = pathOf(c, k, x, new THREE.Shape()); for (const h of holes) if (inside([h[0], h[1]], c)) sh.holes.push(pathOf(h, k, x, new THREE.Path())); out.push(sh); } x += G.w + track; }
  return out;
};
/** lid (group 0) and returns with their bevel (group 1); depth along +z, its back at z = 0 */
export const textGeo = (s, cap, { track = 0, depth = 0.012, bev = 0.0014 } = {}) => {
  const g = new THREE.ExtrudeGeometry(textShapes(s, cap, track), { depth: depth - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev * 0.8, bevelOffset: -bev * 0.4, bevelSegments: 2, curveSegments: 4 }); g.translate(0, 0, bev); return g;
};
export const Letters = ({ s, cap, track, depth, bev, p = [0, 0, 0], face, side, ns = false }) => (
  <mesh position={p} geometry={useMemo(() => textGeo(s, cap, { track, depth, bev }), [s, cap, track, depth])} material={useMemo(() => [face, side], [face, side])} userData={ns ? { noShadow: true } : undefined} />
);

/** a mitred rectangular moulding, outer size w × h: polylines of [d (in from the outer edge), z]; each polyline is one smooth run, creases between runs. UVs in metres, the grain runs along every side */
export const frameGeo = (w, h, runs) => {
  const gs = [], C = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  for (const run of runs) for (let s = 0; s < 4; s++) {
    const a = C[s], b = C[(s + 1) % 4], P = [], U = [], I = [], n = 2; let v = 0;
    run.forEach(([d, z], i) => { if (i) v += Math.hypot(d - run[i - 1][0], z - run[i - 1][1]); for (const [q, c] of [[0, a], [1, b]]) { const x = c[0] * (w / 2 - d), y = c[1] * (h / 2 - d); P.push(x, y, z); U.push(v + s * 0.37, (s % 2 ? y : x) + s * 1.3); } });
    for (let i = 0; i + 1 < run.length; i++) { const k = i * n; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); gs.push(g.toNonIndexed());
  }
  return mergeGeometries(gs);
};
export const arcRun = (cx, cz, r, a0, a1, n = 8) => [...Array(n + 1)].map((_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [cx + r * Math.cos(a), cz + r * Math.sin(a)]; });

/** a ribbon: a strip of width w(t) swept along pts, its width along `wd(t)`; both sides drawn by the material. UV: u across, v in metres */
export const ribbonGeo = (pts, w, wd, seg = 40) => {
  const c = new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))), P = [], U = [], I = [], L = c.getLength(), v = new THREE.Vector3(), nu = 6;
  for (let i = 0; i <= seg; i++) { const t = i / seg, p = c.getPointAt(t), k = typeof w === "function" ? w(t) : w; v.set(...(typeof wd === "function" ? wd(t) : wd)).normalize(); for (let j = 0; j <= nu; j++) { const q = j / nu - 0.5; P.push(p.x + v.x * k * q, p.y + v.y * k * q, p.z + v.z * k * q); U.push(j / nu, t * L); } }
  for (let i = 0; i < seg; i++) for (let j = 0; j < nu; j++) { const a = i * (nu + 1) + j; I.push(a, a + 1, a + nu + 1, a + 1, a + nu + 2, a + nu + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
};
/** a soft contact shadow lying on a surface (its texture always spans the whole sheet) */
const softTex = () => canvasTex("e48r_soft", 256, 256, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.42, "rgba(0,0,0,0.8)"); g.addColorStop(0.7, "rgba(0,0,0,0.26)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
export const Soft = ({ p, w, d, k = 0.5 }) => <mesh position={p} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2} userData={{ noShadow: true }} material={useMemo(() => new THREE.MeshBasicMaterial({ map: softTex(), color: "#000000", transparent: true, opacity: k, depthWrite: false }), [k])}><planeGeometry args={[w, d]} /></mesh>;
