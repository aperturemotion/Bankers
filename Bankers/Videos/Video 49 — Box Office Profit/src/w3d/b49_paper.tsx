// @ts-nocheck
// ★ V49 builder B, rebuilt by builder C (rev 2) — THE ENDLESS TICKET: the printed strip (its road and its printing are b49_lay.ts; its first turn out of the machine is c50_lay.ts).
//   Real ticket stock: long fibres and flecks, a fine security net under the print, micro lines, a hot-foil band that mirrors the neon, ink that lies on the paper, punched half
//   moons and pin perforations with torn fibre between them, a small fold at every tear line, cupped edges. The paper is still where the rollers hold it and only swings free of them.
//   Front and back have their own print. Beyond the doorway the paper goes into the dark (vertex colours).
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { FIG } from "./c48_kit";
import { lineAt, paperAt, heroX, STRIP_H, PANEL, HERO, S_FLAT, HW, AT, sOfX } from "./b49_lay";
import { yawAt, freeAt } from "./c50_lay";
import { ENVT, heightOf, nrm, once } from "./c50_kit";

const A = PANEL / STRIP_H;   // 1.643
const INK = "#10264D", RED = "#A8131F", CREAM = "#F7F0DF";
const t0 = (c, s, x, y, px, { w = 800, color = INK, align = "center", track = 0, max = 1e9 } = {}) => {
  c.font = `${w} ${px}px ${FIG}`; if ("letterSpacing" in c) c.letterSpacing = "0px"; let W = c.measureText(s).width + track * (s.length - 1); if (W > max) { px *= max / W; track *= max / W; c.font = `${w} ${px}px ${FIG}`; }
  if ("letterSpacing" in c) c.letterSpacing = `${track}px`; c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic"; c.fillText(s, x + (align === "center" ? track / 2 : 0), y); if ("letterSpacing" in c) c.letterSpacing = "0px"; return px;
};
const FOIL = [0.945, 0.985];   // the foil band along the lower edge, as parts of the height
const stock = (c, w, h, seed, base = CREAM, net = ["168,186,222", "226,168,160"]) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) { const x = rnd(seed + i * 3.1) * w, y = rnd(seed + i * 7.3) * h, r = w * (0.06 + 0.12 * rnd(i * 2.2)), g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, i % 2 ? "rgba(150,120,70,0.07)" : "rgba(255,255,255,0.20)"); g.addColorStop(1, "rgba(150,120,70,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  // the security net: two families of fine waves that cross
  for (let k = 0; k < 2; k++) { c.strokeStyle = `rgba(${net[k]},0.42)`; c.lineWidth = w / 1500; for (let j = -4; j < 40; j++) { c.beginPath(); for (let i = 0; i <= 90; i++) { const x = w * i / 90, y = h * (j / 34) + h * 0.045 * Math.sin(i * 0.21 + (k ? 1.9 : 0) + j * 0.10) * (k ? -1 : 1) + (k ? h * 0.012 : 0); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } }
  for (let i = 0; i < 6400; i++) { const a = rnd(seed + i * 1.1), b = rnd(seed + i * 2.3), q = rnd(seed + i * 5.7), L = 8 + 34 * rnd(i * 4.9), t = (rnd(i * 3.3) - 0.5) * 2.4; c.strokeStyle = q < 0.5 ? `rgba(112,88,52,${0.06 + 0.12 * q})` : `rgba(255,255,255,${0.32 * q})`; c.lineWidth = 0.7 + q; c.beginPath(); c.moveTo(a * w, b * h); c.quadraticCurveTo(a * w + L * 0.5, b * h + t * L * 0.3, a * w + L, b * h + t * L * 0.16); c.stroke(); }
  for (let i = 0; i < 90; i++) { c.fillStyle = ["rgba(40,70,140,0.45)", "rgba(170,40,46,0.42)", "rgba(110,86,50,0.5)"][i % 3]; c.save(); c.translate(rnd(seed + i * 9.7) * w, rnd(seed + i * 6.1) * h); c.rotate(rnd(i) * 3); c.fillRect(0, 0, 5 + 12 * rnd(i * 2), 1.4); c.restore(); }
};
const foil = (c, w, h) => {   // hot foil: silver that breaks into colour, stamped with the running words
  const g = c.createLinearGradient(0, 0, w, 0); for (let i = 0; i <= 24; i++) g.addColorStop(i / 24, ["#F4F6FF", "#B9F0F6", "#F8CDEB", "#FFE9AE", "#C9D4FF"][i % 5]); c.fillStyle = g; c.fillRect(0, h * FOIL[0], w, h * (FOIL[1] - FOIL[0]));
  c.fillStyle = "rgba(40,48,90,0.85)"; c.font = `800 ${h * 0.0245}px ${FIG}`; c.textAlign = "left"; c.textBaseline = "alphabetic"; const s = "ADMIT ONE    MOVIE TICKET    "; const W = c.measureText(s).width; for (let x = w * 0.01; x < w; x += W) c.fillText(s, x, h * (FOIL[0] + 0.0295));
};
const micro = (c, w, h, y) => { c.fillStyle = "rgba(16,38,77,0.75)"; c.font = `700 ${h * 0.0145}px ${FIG}`; c.textAlign = "left"; c.textBaseline = "alphabetic"; const s = "AVENGERS: DOOMSDAY  ADMIT ONE  "; const W = c.measureText(s).width; for (let x = 0; x < w; x += W) c.fillText(s, x, h * y); };
const edges = (c, w, h) => { for (const [y0, y1] of [[0, h * 0.012], [h, h * 0.988]]) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, "rgba(96,78,56,0.55)"); g.addColorStop(0.25, "rgba(255,255,255,0.30)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, Math.min(y0, y1), w, h * 0.012); } for (const x of [0, w]) { const g = c.createLinearGradient(x, 0, x ? w - h * 0.03 : h * 0.03, 0); g.addColorStop(0, "rgba(90,74,60,0.30)"); g.addColorStop(1, "rgba(90,74,60,0)"); c.fillStyle = g; c.fillRect(x ? w - h * 0.03 : 0, 0, h * 0.03, h); } };
/** gloss of the ink and the foil: g = roughness, b = metal */
const ormTex = (k, src) => canvasTex("b50_orm" + k, 896, 545, (c, w, h) => { c.fillStyle = "rgb(255,222,0)"; c.fillRect(0, 0, w, h); c.fillStyle = "rgb(255,96,0)"; c.fillRect(0, h * 0.062, w, h * (k === "h" ? 0.142 : 0.125)); c.fillRect(0, h * 0.905, w, h * 0.022); if (k === "b") { c.fillStyle = "rgb(255,70,0)"; c.fillRect(0, h * 0.70, w, h * 0.135); } else { c.fillStyle = "rgb(255,62,235)"; c.fillRect(0, h * FOIL[0], w, h * (FOIL[1] - FOIL[0])); } });
/** the paper's own skin: fibres, a slow cockle from the wet, creases, the foil and the bands pressed in */
const skin = () => once("b50_skin", () => { const w = 1024, h = 623, H = heightOf(w, h, (x) => { x.fillStyle = "#777"; x.fillRect(0, 0, w, h); for (let i = 0; i < 5200; i++) { const a = rnd(i * 1.1) * w, b = rnd(i * 2.3) * h, L = 6 + 22 * rnd(i * 4.9), t = (rnd(i * 3.3) - 0.5) * 2; x.strokeStyle = rnd(i * 7) < 0.5 ? "rgba(255,255,255,0.13)" : "rgba(0,0,0,0.13)"; x.lineWidth = 0.8 + rnd(i); x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + L * 0.5, b + t * L * 0.3, a + L, b + t * L * 0.2); x.stroke(); } for (let i = 0; i < 7; i++) { const a = rnd(i * 13) * w, b = rnd(i * 17) * h; x.strokeStyle = "rgba(255,255,255,0.20)"; x.lineWidth = 2; x.beginPath(); x.moveTo(a, b); x.lineTo(a + 150 * (rnd(i * 3) - 0.5), b + 110 * (rnd(i * 5) - 0.5)); x.stroke(); } x.fillStyle = "rgba(0,0,0,0.30)"; x.fillRect(0, h * FOIL[0], w, h * (FOIL[1] - FOIL[0])); }); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) H[j * w + i] += 0.5 * Math.sin(i * 0.023 + 1.7 * Math.sin(j * 0.012)) * Math.sin(j * 0.019 + 1.1) * 0.9; return nrm(H, w, h, 1.5, false); });
const wet = (c, w, h, seed, n) => {   // rain spots: a darker ring in the stock, a pale middle, a small light on the bead
  for (let i = 0; i < n; i++) { const x = rnd(seed + i * 3.7) * w, y = rnd(seed + i * 9.1) * h, r = (0.0022 + 0.0050 * rnd(seed + i * 1.9) ** 2) * w; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(120,120,140,0.10)"); g.addColorStop(0.8, "rgba(70,72,100,0.26)"); g.addColorStop(1, "rgba(70,72,100,0)"); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = "rgba(255,255,255,0.75)"; c.beginPath(); c.arc(x - r * 0.3, y - r * 0.35, r * 0.16, 0, 7); c.fill(); }
};
const holes = (c, w, h) => {   // the tear lines at both ends: half moons at the corners, a row of slots between them
  const m = w / PANEL; c.save(); c.globalCompositeOperation = "destination-out"; c.fillStyle = "#000";
  for (const x of [0, w]) { for (const y of [0, h]) { c.beginPath(); c.arc(x, y, 0.0125 * m, 0, 7); c.fill(); } for (let y = 0.021; y < STRIP_H - 0.018; y += 0.0098) { c.beginPath(); c.arc(x, y * m, 0.0021 * m, 0, 7); c.fill(); } }
  c.restore();
  for (const x of [0, w]) for (let i = 0; i < 70; i++) { const y = rnd(i * 3.7 + x) * h, L = 2 + 7 * rnd(i * 5.3); c.strokeStyle = `rgba(255,252,244,${0.5 + 0.4 * rnd(i)})`; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (x ? -L : L), y + (rnd(i * 9) - 0.5) * 6); c.stroke(); }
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
  micro(c, w, h, 0.0485); micro(c, w, h, 0.208); foil(c, w, h); edges(c, w, h); wet(c, w, h, seed + 5, 46); holes(c, w, h);
});
export const heroTex = () => canvasTex("b49_hero", 2560, 1558, (c, w, h) => {
  stock(c, w, h, 91, "#FBF5E6"); c.fillStyle = INK; c.fillRect(0, h * 0.062, w, h * 0.142); c.fillRect(0, h * 0.905, w, h * 0.022);
  t0(c, "WORLDWIDE TICKET SALES", w * 0.5, h * 0.162, h * 0.098, { color: "#FFF6E4", track: 6, max: w * 0.88 });
  t0(c, "$1.08B", w * 0.5, h * 0.590, h * 0.45, { w: 900, max: w * 0.88, color: RED });
  t0(c, "DEC 21, 2026", w * 0.5, h * 0.848, h * 0.266, { w: 800, track: -10, max: w * 0.95 });
  micro(c, w, h, 0.0485); micro(c, w, h, 0.2235); foil(c, w, h); edges(c, w, h); wet(c, w, h, 17, 34); holes(c, w, h);
});
const backTex = () => canvasTex("b50_back", 1280, 779, (c, w, h) => {   // the back: house rules in small type, the words in pale blue, the dark magnetic stripe
  stock(c, w, h, 53, "#F1E8D4", ["150,176,220", "150,176,220"]); c.save(); c.translate(w, 0); c.scale(-1, 1);
  c.fillStyle = "#8EA4CC"; c.fillRect(0, h * 0.062, w, h * 0.10); t0(c, "MOVIE TICKET", w * 0.05, h * 0.137, h * 0.074, { color: "#FFF6E4", align: "left" }); t0(c, "ADMIT ONE", w * 0.95, h * 0.137, h * 0.074, { color: "#FFF6E4", align: "right" });
  t0(c, "ADMIT ONE", w * 0.5, h * 0.42, h * 0.225, { w: 900, color: "#6C86B8", max: w * 0.86, track: 6 }); t0(c, "KEEP THIS TICKET UNTIL THE END OF THE FILM", w * 0.5, h * 0.53, h * 0.056, { w: 700, color: "#50689A", max: w * 0.88 }); t0(c, "PLEASE TURN OFF YOUR PHONE", w * 0.5, h * 0.612, h * 0.056, { w: 700, color: "#50689A", max: w * 0.88 });
  const g = c.createLinearGradient(0, h * 0.70, 0, h * 0.835); g.addColorStop(0, "#2A211E"); g.addColorStop(0.5, "#40332E"); g.addColorStop(1, "#231B19"); c.fillStyle = g; c.fillRect(0, h * 0.70, w, h * 0.135); for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,255,255,${0.10 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, h * (0.70 + 0.134 * rnd(i * 5)), 60 + 260 * rnd(i * 7), 1); }
  c.fillStyle = "#8EA4CC"; c.fillRect(0, h * 0.905, w, h * 0.022); c.restore(); edges(c, w, h); wet(c, w, h, 71, 40); holes(c, w, h);
});
let _M = null;
const mats = () => {
  if (_M) return _M; const mk = (map, side, k = "t") => {
    const m = new THREE.MeshStandardMaterial({ map, side, vertexColors: true, roughness: 1, metalness: 1, roughnessMap: ormTex(k), metalnessMap: ormTex(k), alphaTest: 0.5, normalMap: skin(), normalScale: new THREE.Vector2(0.42, 0.42), envMap: ENVT(), envMapIntensity: 0.26, emissive: "#FFFFFF", emissiveMap: map, emissiveIntensity: 0.07 });
    m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance *= vColor.rgb;"); }; m.customProgramCacheKey = () => "b49paper"; m.shadowSide = THREE.DoubleSide; return m; };
  return (_M = { title: [mk(titleTex(0), THREE.FrontSide), mk(titleTex(1), THREE.FrontSide)], hero: mk(heroTex(), THREE.FrontSide, "h"), back: (() => { const m = mk(backTex(), THREE.BackSide, "b"); m.emissiveIntensity = 0.42; return m; })() });
};
const NS = 56, NV = 10, V3 = THREE.Vector3;
const make = () => { const g = new THREE.BufferGeometry(), n = (NS + 1) * (NV + 1); for (const [k, s] of [["position", 3], ["normal", 3], ["uv", 2], ["color", 3]]) g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(n * s), s)); const I = []; for (let i = 0; i < NS; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j, b = a + NV + 1; I.push(a, b, b + 1, a, b + 1, a + 1); } g.setIndex(I); g.boundingSphere = new THREE.Sphere(new V3(0, 1.4, 0), 9); return g; };
const Z = new V3(0, 0, -1), a0 = new V3(), a1 = new V3(), Tn = new V3(), W = new V3(), N = new V3(), Q = new V3();
const smo = (t) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };
/** the point of the strip at length s (material place m), across v in −0.5 … 0.5 */
const pt = (s, m, v, f, calm, out) => {
  const e = 0.004, q = lineAt(s), y = yawAt(s); a0.set(...lineAt(Math.max(0, s - e)).p); a1.set(...lineAt(s + e).p); Tn.copy(a1).sub(a0).normalize();
  W.set(Math.sin(y), 0, -Math.cos(y)).multiplyScalar(Math.cos(q.tw * Math.PI / 2)); W.y += Math.sin(q.tw * Math.PI / 2); W.addScaledVector(Tn, -W.dot(Tn)).normalize(); N.crossVectors(Tn, W);
  const g = freeAt(s) * (0.62 + 0.38 * smo((s - 0.45) / 0.4)), tip = Math.max(0, 1 - m / 0.42), u = m / PANEL, fold = Math.abs(u - Math.round(u)) * PANEL, V = Math.abs(2 * v);   // g = 0 in the rollers' grip
  let d = g * calm * (0.0065 * Math.sin(8.5 * s - 0.42 * f) + 0.0035 * Math.sin(19 * s - 0.71 * f + 1)) + 0.075 * tip * tip * g * Math.sin(0.62 * f - 6 * m);
  d += g * (0.009 * (1 - V * V) + 0.0045 * V * V * V * Math.sin(3.1 * u + 1.2 * Math.sign(v))) + g * calm * 0.006 * v * 2 * Math.sin(6.2 * s - 0.33 * f + 2);   // cupped across; the long edges curl a little, each its own way
  d += g * (0.0030 * Math.exp(-fold / 0.016) - 0.0016) * (Math.round(u) % 2 ? 1 : -1);   // a small fold at every tear line, as the roll left it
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
/** the strip's surface point, for scratchpad/c50_check.ts */
export const stripPoint = (s, v, f) => { const { big } = AT(), near = Math.max(0, 1 - Math.abs(f - big - 24) / 46), P = paperAt(f); return pt(s, P - s, v, f, 1 - 0.55 * near, new V3()).toArray(); };
