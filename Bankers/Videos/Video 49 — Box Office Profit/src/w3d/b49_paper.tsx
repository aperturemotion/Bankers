// @ts-nocheck
// ★ V49 builder B — THE ENDLESS TICKET: the printed strip (its road and its printing are b49_lay.ts). Every panel is its own piece of paper between two
//   rows of perforations: real holes and punched half moons at the tear line, a cupped cross section, small waves that run with the paper. Front and
//   back have their own print. Beyond the doorway the paper goes into the dark (vertex colours).
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { FIG, T, TN } from "./c48_kit";
import { lineAt, paperAt, heroX, STRIP_H, PANEL, HERO, S_FLAT, HW, AT, sOfX } from "./b49_lay";

const A = PANEL / STRIP_H;   // 1.643
const INK = "#10264D", RED = "#A8131F", CREAM = "#F7F0DF";
const t0 = (c, s, x, y, px, { w = 800, color = INK, align = "center", track = 0, max = 1e9 } = {}) => {
  c.font = `${w} ${px}px ${FIG}`; if ("letterSpacing" in c) c.letterSpacing = "0px"; let W = c.measureText(s).width + track * (s.length - 1); if (W > max) { px *= max / W; track *= max / W; c.font = `${w} ${px}px ${FIG}`; }
  if ("letterSpacing" in c) c.letterSpacing = `${track}px`; c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic"; c.fillText(s, x + (align === "center" ? track / 2 : 0), y); if ("letterSpacing" in c) c.letterSpacing = "0px"; return px;
};
const stock = (c, w, h, seed, base = CREAM) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 5200; i++) { const a = rnd(seed + i * 1.1), b = rnd(seed + i * 2.3), q = rnd(seed + i * 5.7); c.strokeStyle = q < 0.5 ? `rgba(120,96,60,${0.05 + 0.07 * q})` : `rgba(255,255,255,${0.22 * q})`; c.lineWidth = 0.8 + q; c.beginPath(); c.moveTo(a * w, b * h); c.lineTo(a * w + (q - 0.5) * 26, b * h + (rnd(i * 3.3) - 0.5) * 12); c.stroke(); }
};
const wet = (c, w, h, seed, n) => {   // rain spots: a darker ring in the stock, a pale middle, a small light on the bead
  for (let i = 0; i < n; i++) { const x = rnd(seed + i * 3.7) * w, y = rnd(seed + i * 9.1) * h, r = (0.0022 + 0.0050 * rnd(seed + i * 1.9) ** 2) * w; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(120,120,140,0.10)"); g.addColorStop(0.8, "rgba(70,72,100,0.26)"); g.addColorStop(1, "rgba(70,72,100,0)"); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = "rgba(255,255,255,0.75)"; c.beginPath(); c.arc(x - r * 0.3, y - r * 0.35, r * 0.16, 0, 7); c.fill(); }
};
const holes = (c, w, h) => {   // the tear lines at both ends: half moons at the corners, a row of slots between them
  const m = w / PANEL; c.save(); c.globalCompositeOperation = "destination-out"; c.fillStyle = "#000";
  for (const x of [0, w]) { for (const y of [0, h]) { c.beginPath(); c.arc(x, y, 0.0125 * m, 0, 7); c.fill(); } for (let y = 0.021; y < STRIP_H - 0.018; y += 0.0098) { c.beginPath(); c.arc(x, y * m, 0.0021 * m, 0, 7); c.fill(); } }
  c.restore();
};
const bars = (c, x, y, w, h, seed, vertical = false) => { c.fillStyle = INK; let u = 0, i = 0; const L = vertical ? h : w, un = L / 95; while (u < L - 4 * un) { const b = un * (1 + Math.floor(rnd(seed + i) * 3)), g = un * (1 + Math.floor(rnd(seed + i * 7.7 + 3) * 2.4)); if (vertical) c.fillRect(x, y + u, w, b); else c.fillRect(x + u, y, b, h); u += b + g; i++; } };
export const titleTex = (v = 0) => canvasTex("b49_title" + v, 1792, 1091, (c, w, h) => {
  const seed = 11 + v * 37; stock(c, w, h, seed);
  // the header and the foot bands run edge to edge, so the strip reads as one endless print
  c.fillStyle = v ? RED : INK; c.fillRect(0, h * 0.062, w, h * 0.125); c.fillRect(0, h * 0.905, w, h * 0.022);
  t0(c, "MOVIE TICKET", w * 0.055, h * 0.155, h * 0.082, { color: "#FFF6E4", align: "left", track: 4 }); t0(c, "ADMIT ONE", w * 0.945, h * 0.155, h * 0.082, { color: "#FFF6E4", align: "right" });
  t0(c, "AVENGERS:", w * 0.45, h * 0.455, h * 0.29, { w: 900, max: w * 0.77 }); t0(c, "DOOMSDAY", w * 0.45, h * 0.735, h * 0.29, { w: 900, max: w * 0.77 });
  t0(c, "KEEP THIS TICKET", w * 0.065, h * 0.862, h * 0.062, { align: "left", w: 700, color: "#33456B" }); t0(c, "SCREEN ENTRANCE", w * 0.835, h * 0.862, h * 0.062, { align: "right", w: 700, color: "#33456B" });
  c.strokeStyle = "#8792AC"; c.lineWidth = 3; c.setLineDash([12, 10]); c.beginPath(); c.moveTo(w * 0.868, h * 0.215); c.lineTo(w * 0.868, h * 0.88); c.stroke(); c.setLineDash([]);
  bars(c, w * 0.895, h * 0.235, w * 0.068, h * 0.62, seed, true);
  wet(c, w, h, seed + 5, 46); holes(c, w, h);
});
export const heroTex = () => canvasTex("b49_hero", 2560, 1558, (c, w, h) => {
  stock(c, w, h, 91, "#FBF5E6"); c.fillStyle = INK; c.fillRect(0, h * 0.062, w, h * 0.142); c.fillRect(0, h * 0.905, w, h * 0.022);
  t0(c, "WORLDWIDE TICKET SALES", w * 0.5, h * 0.162, h * 0.098, { color: "#FFF6E4", track: 6, max: w * 0.88 });
  t0(c, "$1.08B", w * 0.5, h * 0.590, h * 0.45, { w: 900, max: w * 0.88, color: RED });
  t0(c, "DEC 21, 2026", w * 0.5, h * 0.842, h * 0.250, { w: 800, max: w * 0.92 });
  wet(c, w, h, 17, 34); holes(c, w, h);
});
const backTex = () => canvasTex("b49_back", 1024, 623, (c, w, h) => {
  stock(c, w, h, 53, "#EFE6D2"); c.translate(w, 0); c.scale(-1, 1); for (let r = 0; r < 5; r++) for (let k = 0; k < 2; k++) t0(c, "ADMIT ONE", w * (0.27 + 0.46 * k), h * (0.24 + r * 0.155), h * 0.085, { w: 700, color: "#6E86B4", track: 3 });
  c.fillStyle = "#9FB0CE"; c.fillRect(0, h * 0.062, w, h * 0.022); c.fillRect(0, h * 0.905, w, h * 0.022); holes(c, w, h);
});
let _M = null;
const mats = () => {
  if (_M) return _M; const nor = T("white_plaster_02", 0.35), mk = (map, side) => {
    const m = new THREE.MeshStandardMaterial({ map, side, vertexColors: true, roughness: 0.52, metalness: 0, alphaTest: 0.5, normalMap: nor.normalMap, normalScale: new THREE.Vector2(0.16, 0.16), emissive: "#FFFFFF", emissiveMap: map, emissiveIntensity: 0.07 });
    m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance *= vColor.rgb;"); }; m.customProgramCacheKey = () => "b49paper"; m.shadowSide = THREE.DoubleSide; return m; };
  return (_M = { title: [mk(titleTex(0), THREE.FrontSide), mk(titleTex(1), THREE.FrontSide)], hero: mk(heroTex(), THREE.FrontSide), back: (() => { const m = mk(backTex(), THREE.BackSide); m.emissiveIntensity = 0.42; return m; })() });
};
const NS = 46, NV = 8, V3 = THREE.Vector3;
const make = () => { const g = new THREE.BufferGeometry(), n = (NS + 1) * (NV + 1); for (const [k, s] of [["position", 3], ["normal", 3], ["uv", 2], ["color", 3]]) g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(n * s), s)); const I = []; for (let i = 0; i < NS; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j, b = a + NV + 1; I.push(a, b, b + 1, a, b + 1, a + 1); } g.setIndex(I); g.boundingSphere = new THREE.Sphere(new V3(0, 1.4, 0), 9); return g; };
const Z = new V3(0, 0, -1), a0 = new V3(), a1 = new V3(), Tn = new V3(), W = new V3(), N = new V3(), Q = new V3();
/** the point of the strip at length s (material place m), across v in −0.5 … 0.5 */
const pt = (s, m, v, f, calm, out) => {
  const e = 0.004, q = lineAt(s); a0.set(...lineAt(Math.max(0, s - e)).p); a1.set(...lineAt(s + e).p); Tn.copy(a1).sub(a0).normalize();
  W.copy(Z).multiplyScalar(Math.cos(q.tw * Math.PI / 2)); W.y += Math.sin(q.tw * Math.PI / 2); W.addScaledVector(Tn, -W.dot(Tn)).normalize(); N.crossVectors(Tn, W);
  const g = Math.min(1, s / 0.25), tip = Math.max(0, 1 - m / 0.42);
  let d = g * calm * (0.0065 * Math.sin(8.5 * s - 0.42 * f) + 0.0035 * Math.sin(19 * s - 0.71 * f + 1)) + 0.075 * tip * tip * g * Math.sin(0.62 * f - 6 * m);
  d += g * (0.010 * (1 - 4 * v * v)) + g * calm * 0.006 * v * 2 * Math.sin(6.2 * s - 0.33 * f + 2);   // cupped across, the edges flicker a little
  return out.set(...q.p).addScaledVector(W, v * STRIP_H).addScaledVector(N, d);
};
const pp = new V3(), pa = new V3(), pb = new V3(), pc = new V3(), pd = new V3();
const fill = (g, k, P, f, calm) => {
  // material place m = distance from the leading end; panel k runs m = k·PANEL … (k+1)·PANEL; reading goes with the travel, so u = 0 is the END of the panel nearer the kiosk
  const p = g.attributes.position.array, n = g.attributes.normal.array, u = g.attributes.uv.array, c = g.attributes.color.array; let q = 0;
  const m1 = Math.min((k + 1) * PANEL, P), m0 = k * PANEL;
  for (let i = 0; i <= NS; i++) { const m = m1 + (m0 - m1) * (i / NS), s = P - m, uu = 1 - (m - m0) / PANEL;
    for (let j = 0; j <= NV; j++, q++) { const v = j / NV - 0.5, h = 0.006; pt(s, m, v, f, calm, pp); pt(s + h, m - h, v, f, calm, pa); pt(Math.max(0, s - h), m + h, v, f, calm, pb); pt(s, m, v + 0.03, f, calm, pc); pt(s, m, v - 0.03, f, calm, pd); pa.sub(pb); pc.sub(pd); Q.crossVectors(pa, pc).normalize();
      p[q * 3] = pp.x; p[q * 3 + 1] = pp.y; p[q * 3 + 2] = pp.z; n[q * 3] = Q.x; n[q * 3 + 1] = Q.y; n[q * 3 + 2] = Q.z; u[q * 2] = uu; u[q * 2 + 1] = j / NV;
      const x = Math.max(0, Math.min(1, (pp.x - HW - 0.12) / 0.46)), dk = 1 - x * x * (3 - 2 * x), l = 0.012 + 0.988 * dk * dk; c[q * 3] = l; c[q * 3 + 1] = l; c[q * 3 + 2] = l; } }
  for (const a of ["position", "normal", "uv", "color"]) g.attributes[a].needsUpdate = true;
};
export const Ticket = ({ f }) => {
  const pool = useMemo(() => Array.from({ length: 15 }, make), []), M = mats(), P = paperAt(f), { big } = AT();
  const near = Math.max(0, 1 - Math.abs(f - big - 24) / 46), calm = 1 - 0.55 * near;
  const kMax = Math.floor((P - 1e-6) / PANEL), k0 = Math.max(0, Math.floor((P - sOfX(3.7)) / PANEL)), L = [];
  for (let k = k0; k <= kMax; k++) L.push(k);
  return <group>{L.slice(0, 15).map((k) => { const g = pool[k % 15]; fill(g, k, P, f, calm); const m = k === HERO ? M.hero : M.title[k % 2]; return <group key={k}><mesh geometry={g} material={m} frustumCulled={false} /><mesh geometry={g} material={M.back} frustumCulled={false} /></group>; })}</group>;
};
