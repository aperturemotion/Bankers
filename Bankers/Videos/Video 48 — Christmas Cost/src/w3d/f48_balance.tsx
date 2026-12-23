// @ts-nocheck
// ★ V48 builder F — THE ANTIQUE BRASS BALANCE (grown from a_scale.tsx, rebuilt): a long walnut plinth with two drawers and a brass plate
//   PRICE INDEX, a turned and fluted column, a fork with the knife-edge pin, a pierced and bevelled beam with scroll ends, a needle standing up from
//   the boss before an engraved index arc, and two spun pans each hung in a brass stirrup (bow) from a short real chain.
//   Over the arc's left end stands a hinged enamel plate (+9.1%): folded back at rest, tripped upright when the needle reaches it.
//   Local coords: y 0 = the table's top; the beam turns about [0, BL.pivot, 0]; theta + = the LEFT pan down.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";
import { Parts, worldUV } from "./ceq_kit";
import { ShadeLayer, MovingBlob } from "./b_shade41";
import { pbr, grain, plain, tileTex } from "./f48_pbr";

export const BL = { base: 0.125, half: 0.45, hang: 0.42, bow: 0.285, R: 0.3, floor: -0.039, needle: 0.3, max: 22 * Math.PI / 180 };
const DROP = BL.half * Math.sin(BL.max);
BL.pivot = BL.base + 0.049 + DROP + BL.hang + 0.03;                         // at max the left pan touches the plinth's felt pad
export const panAt = (th, side) => [side * BL.half * Math.cos(th), BL.pivot + side * BL.half * Math.sin(th) - 0.03 - BL.hang, 0];   // side −1 left, +1 right: the pan's rim centre
export const PLATE9 = { w: 0.48, h: 0.1704, x: -0.2, y: 0.337 };           // hinge line (relative to the pivot)

const brassTex = () => tileTex("brass", 1024, 0.5, (c, w, h) => {           // old polished brass: warm base, tarnish clouds, fine polish scratches, dark specks (tiles)
  c.fillStyle = "#CFA552"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { const x = rnd(i * 3) * w, y = rnd(i * 5 + 1) * h, r = 40 + 130 * rnd(i * 7); for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { const g = c.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); const d = rnd(i * 11) < 0.55; g.addColorStop(0, d ? "rgba(92,58,18,0.2)" : "rgba(255,226,150,0.16)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(x + ox - r, y + oy - r, 2 * r, 2 * r); } }
  for (let i = 0; i < 1500; i++) { const x = rnd(i * 2.3) * w, y = rnd(i * 4.1) * h, a = rnd(i) * 6.28, L = 8 + 40 * rnd(i * 3.3); c.strokeStyle = rnd(i * 9) < 0.5 ? "rgba(255,238,180,0.12)" : "rgba(80,48,12,0.13)"; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); c.stroke(); }
  for (let i = 0; i < 260; i++) { c.fillStyle = "rgba(62,38,12,0.22)"; c.beginPath(); c.arc(rnd(i * 13) * w, rnd(i * 17) * h, 0.8 + 2.4 * rnd(i * 19), 0, 7); c.fill(); }
});
export const brassM = () => grain("Metal009", 0.35, { color: "#FFFFFF", metal: 1, rough: 0.62, ns: 0.22, env: 1.5, map: brassTex() });
export const brassD = () => grain("Metal009", 0.35, { color: "#FFEFD2", metal: 1, rough: 0.6, ns: 0.35, env: 1.2, map: brassTex() });
const T_ = (c, s, x, y, px, wt, col, track = 0) => { c.font = `${wt} ${px}px ${BODY}`; c.fillStyle = col; c.textAlign = "center"; c.textBaseline = "alphabetic"; if ("letterSpacing" in c) c.letterSpacing = `${track}px`; c.fillText(s, x + track / 2, y); if ("letterSpacing" in c) c.letterSpacing = "0px"; };
const plateIdxTex = () => canvasTex("f48_priceindex", 2048, 372, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#E2BF72"); g.addColorStop(0.45, "#CFA552"); g.addColorStop(1, "#B98C3E"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1400; i++) { c.fillStyle = rnd(i) < 0.5 ? "rgba(255,240,190,0.10)" : "rgba(80,48,12,0.10)"; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 30 + 160 * rnd(i * 5), 1.5); }
  c.strokeStyle = "#3A260C"; c.lineWidth = 9; c.strokeRect(34, 34, w - 68, h - 68); c.lineWidth = 3; c.strokeRect(50, 50, w - 100, h - 100);
  T_(c, "PRICE INDEX", w / 2 + 3, 262, 214, 800, "rgba(255,238,184,0.75)", 22); T_(c, "PRICE INDEX", w / 2, 258, 214, 800, "#1C1206", 22);
});
const enamelTex = () => canvasTex("f48_enamel91", 2048, 686, (c, w, h) => {
  c.fillStyle = "#F4EEDD"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(120,96,52,${0.05 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 3, 3); }
  c.strokeStyle = "#0B1F3A"; c.lineWidth = 12; c.strokeRect(40, 40, w - 80, h - 80);
  T_(c, "+9.1%", w / 2, 566, 636, 800, "#0B1F3A", 4);
});
const arcTex = () => canvasTex("f48_arc", 2048, 1024, (c, w, h) => {        // planar print over the arc's box: x −0.2…0.2, y 0.15…0.35 (m, from the pivot)
  c.fillStyle = "#CFA552"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { c.fillStyle = rnd(i) < 0.5 ? "rgba(255,240,190,0.12)" : "rgba(80,48,12,0.12)"; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 60 * rnd(i * 5), 2); }
  const S = w / 0.4, P = (r, a) => [w / 2 + Math.sin(a) * r * S, h - (Math.cos(a) * r - 0.15) * S];
  c.strokeStyle = "#241605"; c.lineCap = "butt";
  for (let k = -32; k <= 32; k++) { const a = k * Math.PI / 180, L = k === 0 ? 0.03 : k % 10 === 0 ? 0.025 : k % 5 === 0 ? 0.019 : 0.011; c.lineWidth = k % 5 === 0 ? 7 : 3.5; const [x0, y0] = P(0.275, a), [x1, y1] = P(0.275 + L, a); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
  for (const r of [0.273, 0.306]) { c.lineWidth = 4; c.beginPath(); for (let k = -33; k <= 33; k++) { const [x, y] = P(r, k * Math.PI / 180); k === -33 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); }
});
const lathe = (pts, seg = 72) => { const g = new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg); const uv = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.5, p.getY(i) + 0.4 * Math.hypot(p.getX(i), p.getZ(i))); return g; };
const tube = (pts, r, seg = 80, rs = 14, closed = false) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), closed), seg, r, rs, closed);
let GEO = null;
const geos = () => {
  if (GEO) return GEO;
  const B = BL.base, pv = BL.pivot;
  const col = lathe([[0.0001, B], [0.078, B], [0.078, B + 0.012], [0.07, B + 0.018], [0.066, B + 0.03], [0.05, B + 0.04], [0.043, B + 0.062], [0.047, B + 0.075], [0.039, B + 0.088], [0.034, B + 0.11]]);
  const y0 = B + 0.11, y1 = pv - 0.2, shaft = new THREE.CylinderGeometry(0.0255, 0.032, y1 - y0, 128, 1, false); { const p = shaft.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), k = 1 - 0.085 * Math.pow(Math.abs(Math.sin(a * 8)), 0.7); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } shaft.translate(0, (y0 + y1) / 2, 0); shaft.computeVertexNormals(); worldUV(shaft); }
  const cap = lathe([[0.026, y1 - 0.004], [0.036, y1], [0.039, y1 + 0.01], [0.034, y1 + 0.02], [0.028, y1 + 0.028], [0.031, y1 + 0.045], [0.043, y1 + 0.07], [0.046, y1 + 0.084], [0.03, y1 + 0.094], [0.024, y1 + 0.11], [0.0001, y1 + 0.11]]);
  const pan = lathe([[0.0001, -0.045], [0.252, -0.045], [0.27, -0.036], [0.288, -0.016], [0.297, -0.001], [0.303, 0.002], [0.303, 0.007], [0.297, 0.008], [0.289, -0.004], [0.28, -0.018], [0.265, -0.032], [0.252, -0.039], [0.0001, -0.039]], 112);
  // the stirrup: up from two lugs on the rim, over in a bow to a crown ring
  const bw = []; for (let i = 0; i <= 28; i++) { const a = Math.PI * i / 28, x = Math.cos(a), y = Math.sin(a); bw.push([0.291 * Math.sign(x) * Math.pow(Math.abs(x), 0.8), 0.012 + (BL.bow - 0.03) * Math.pow(y, 0.72), 0]); }
  const bow = tube(bw, 0.0062, 160, 14), crown = new THREE.TorusGeometry(0.013, 0.0036, 12, 32); crown.translate(0, BL.bow - 0.006, 0);
  const knob = new THREE.SphereGeometry(0.012, 24, 16);
  const link = new THREE.TorusGeometry(0.0105, 0.0028, 10, 24); link.scale(0.82, 1.45, 1);
  // the beam: a pierced, bevelled casting (thick at the boss, slim at the ends), both arms
  const sh = new THREE.Shape(), H = BL.half - 0.012; sh.moveTo(-H, -0.011); sh.bezierCurveTo(-0.3, -0.014, -0.16, -0.03, 0, -0.034); sh.bezierCurveTo(0.16, -0.03, 0.3, -0.014, H, -0.011); sh.lineTo(H, 0.011); sh.bezierCurveTo(0.3, 0.02, 0.17, 0.05, 0.06, 0.056); sh.lineTo(-0.06, 0.056); sh.bezierCurveTo(-0.17, 0.05, -0.3, 0.02, -H, 0.011); sh.closePath();
  for (const s of [-1, 1]) for (const [a, b, h] of [[0.075, 0.185, 0.02], [0.205, 0.3, 0.0115], [0.316, 0.385, 0.0065]]) { const p = new THREE.Path(), m = (a + b) / 2, t = 0.006 + 0.004 * (0.4 - a); p.moveTo(s * a, t); p.quadraticCurveTo(s * m, t + h * 1.9, s * b, t * 0.6); p.quadraticCurveTo(s * m, t - h * 1.75, s * a, t); sh.holes.push(p); }
  const beam = new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.0035, bevelSegments: 3, curveSegments: 24 }); beam.translate(0, 0, -0.006); worldUV(beam);
  const boss = lathe([[0.0001, -0.017], [0.03, -0.017], [0.036, -0.012], [0.036, 0.012], [0.03, 0.017], [0.02, 0.019], [0.016, 0.024], [0.0001, 0.025]]); boss.rotateX(Math.PI / 2); boss.translate(0, 0.01, 0);
  const ring = new THREE.TorusGeometry(0.0145, 0.0045, 14, 36), fin = lathe([[0.0001, 0], [0.007, 0], [0.012, 0.008], [0.013, 0.016], [0.008, 0.026], [0.004, 0.031], [0.005, 0.036], [0.0001, 0.041]]);
  const nd = new THREE.Shape(); nd.moveTo(-0.0075, 0.03); nd.lineTo(-0.0035, 0.245); nd.lineTo(-0.012, 0.245); nd.lineTo(0, BL.needle); nd.lineTo(0.012, 0.245); nd.lineTo(0.0035, 0.245); nd.lineTo(0.0075, 0.03); nd.closePath();
  const needle = new THREE.ExtrudeGeometry(nd, { depth: 0.0025, bevelEnabled: true, bevelThickness: 0.0008, bevelSize: 0.0008, bevelSegments: 1 }); needle.translate(0, 0, 0.0265);
  // the index arc (r 0.268–0.312, ±34°) and its two scrolled brackets from the capital
  const A = 34 * Math.PI / 180, as = new THREE.Shape(); as.absarc(0, 0, 0.312, Math.PI / 2 - A, Math.PI / 2 + A, false); as.absarc(0, 0, 0.268, Math.PI / 2 + A, Math.PI / 2 - A, true); as.closePath();
  const arc = new THREE.ExtrudeGeometry(as, { depth: 0.005, bevelEnabled: true, bevelThickness: 0.0012, bevelSize: 0.0012, bevelSegments: 2, curveSegments: 48 }); { const p = arc.attributes.position, uv = arc.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 0.2) / 0.4, (p.getY(i) - 0.15) / 0.2); } arc.translate(0, 0, -0.004);
  const br = [-1, 1].map((s) => tube([[s * 0.012, -0.085, -0.036], [s * 0.06, -0.05, -0.043], [s * 0.125, 0.045, -0.045], [s * 0.172, 0.145, -0.03], [s * 0.163, 0.237, -0.008]], 0.0052, 64, 12));
  const curl = [-1, 1].map((s) => { const q = []; for (let i = 0; i < 26; i++) { const a = i * 0.36, r = 0.03 * (1 - i / 30); q.push([s * (0.095 + r * Math.cos(a)), 0.062 + r * Math.sin(a), -0.045]); } return tube(q, 0.0034, 90, 10); });
  const P = new Parts(), bw2 = 0.75, bd = 0.24;                             // the plinth
  P.box("wood", -bw2, bw2, 0.016, 0.108, -bd, bd, 0.004); P.box("mould", -bw2 - 0.018, bw2 + 0.018, 0.012, 0.03, -bd - 0.018, bd + 0.018, 0.007); P.box("mould", -bw2 - 0.01, bw2 + 0.01, 0.03, 0.038, -bd - 0.01, bd + 0.01, 0.003);
  P.box("mould", -bw2 - 0.012, bw2 + 0.012, 0.1, 0.109, -bd - 0.012, bd + 0.012, 0.004); P.box("top", -bw2 - 0.022, bw2 + 0.022, 0.108, B, -bd - 0.022, bd + 0.022, 0.006);
  for (const s of [-1, 1]) { P.box("top", s * 0.5 - 0.2, s * 0.5 + 0.2, 0.046, 0.094, bd + 0.0005, bd + 0.012, 0.004); }
  for (const x of [-0.68, 0.68]) for (const z of [-0.19, 0.19]) P.cyl("brass", x, 0, 0.0125, z, 0.024, 0.03, 32);
  for (const x of [-0.417, 0.417]) { P.cyl("felt", x, B, B + 0.004, 0, 0.132, 0.132, 96); const q = new THREE.TorusGeometry(0.136, 0.0052, 12, 112); q.rotateX(Math.PI / 2); q.translate(x, B + 0.001, 0); P.geo("brass", worldUV(q)); }
  P.box("brass", -0.232, 0.232, 0.032, 0.111, bd + 0.0005, bd + 0.0065, 0.002);
  const F = new Parts(); for (const s of [-1, 1]) F.box("d", -0.052, 0.052, -0.11, 0.03, s * 0.031 - 0.005, s * 0.031 + 0.005, 0.004);
  return (GEO = { col, shaft, cap, pan, bow, crown, knob, link, beam, boss, ring, fin, needle, arc, br, curl, P: P.build(), F: F.build() });
};
const WEIGHTS = [[-0.105, 0.05, 0.062, 0.115], [0.055, -0.095, 0.054, 0.1], [0.1, 0.045, 0.046, 0.085], [-0.005, 0.135, 0.037, 0.068], [-0.09, -0.115, 0.032, 0.058]];   // x, z, r, h: a graded set
const Weights = () => { const m = brassM(); const g = useMemo(() => WEIGHTS.map(([, , r, h]) => lathe([[0.0001, 0], [r - 0.002, 0], [r, 0.003], [r, h * 0.62], [r - 0.004, h * 0.66], [r * 0.5, h * 0.7], [r * 0.24, h * 0.75], [r * 0.22, h * 0.8], [r * 0.42, h * 0.87], [r * 0.44, h * 0.93], [r * 0.3, h * 0.99], [0.0001, h]], 64)), []);
  return <>{WEIGHTS.map(([x, z], i) => <mesh key={i} geometry={g[i]} material={m} position={[x, BL.floor + 0.0006, z]} />)}<ShadeLayer build={(s) => WEIGHTS.forEach(([x, z, r]) => s.floor("blob", [x + 0.008, BL.floor + 0.0014, z], r * 2.9, r * 2.9, 0, 0.6))} /></>; };
const Chain = ({ m }) => { const n = 7, L = BL.hang - BL.bow; return <>{Array.from({ length: n }, (_, i) => <mesh key={i} geometry={geos().link} material={m} position={[0, BL.bow + 0.012 + (i + 0.35) * ((L - 0.02) / n), 0]} rotation-y={(i % 2) * Math.PI / 2 + 0.25} />)}</>; };
/** <Balance theta flag left/> — flag 0 (folded back) … 1 (upright); left = what lies on the left pan (pan-local, floor at BL.floor) */
export const Balance = ({ theta, flag = 0, left }) => {
  const G = geos(), M = brassM(), D = brassD();
  const wood = pbr("american_walnut_veneer", 0.7, { color: "#A66A42", gain: 1.25, rough: 0.6, env: 0.6 }), woodD = pbr("smoked_walnut_veneer", 0.6, { color: "#C08A66", gain: 1.35, rough: 0.55, env: 0.6 });
  const W = { wood, mould: woodD, top: wood, brass: M, felt: grain("velour_velvet", 0.2, { color: "#1D4A38" }) };
  const idx = useMemo(() => new THREE.MeshStandardMaterial({ map: plateIdxTex(), roughness: 0.42, metalness: 0.55, envMapIntensity: 1.1 }), []);
  const en = useMemo(() => new THREE.MeshPhysicalMaterial({ map: enamelTex(), roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.12, envMapIntensity: 0.5 }), []);
  const arcM = useMemo(() => new THREE.MeshStandardMaterial({ map: arcTex(), roughness: 0.4, metalness: 0.75, envMapIntensity: 1.3 }), []);
  const steel = grain("Metal009", 0.1, { color: "#1B2A44", metal: 0.9, rough: 0.5, ns: 0.2, env: 1.2 });
  const flat = useMemo(() => new THREE.PlaneGeometry(0.452, 0.0745), []), enG = useMemo(() => new THREE.PlaneGeometry(PLATE9.w - 0.012, PLATE9.h - 0.012), []), back = useMemo(() => new RoundedBoxGeometry(PLATE9.w, PLATE9.h, 0.006, 3, 0.0025), []);
  const pL = panAt(theta, -1), pR = panAt(theta, 1), lift = pL[1] - 0.045 - BL.base;
  const pan = (p, kids) => (<group position={p}><mesh geometry={G.pan} material={M} /><mesh geometry={G.bow} material={M} /><mesh geometry={G.crown} material={D} />
    {[-1, 1].map((k) => <mesh key={k} geometry={G.knob} material={D} position={[k * 0.291, 0.008, 0]} />)}<Chain m={D} />{kids}</group>);
  return (<group>
    {Object.entries(G.P).map(([k, g]) => <mesh key={k} geometry={g} material={W[k]} />)}
    <mesh geometry={flat} material={idx} position={[0, 0.0715, 0.2472]} />
    {[-1, 1].flatMap((s) => [-1, 1].map((t) => <mesh key={s + "" + t} geometry={G.knob} material={D} scale={[0.3, 0.3, 0.16]} position={[s * 0.218, 0.0715 + t * 0.027, 0.2478]} />))}
    {[-0.5, 0.5].map((x) => <group key={x} position={[x, 0.07, 0.252]}><mesh rotation-x={Math.PI / 2} material={D}><cylinderGeometry args={[0.005, 0.009, 0.014, 20]} /></mesh><mesh geometry={G.knob} material={M} position={[0, 0, 0.014]} /></group>)}
    <ShadeLayer build={(s) => { s.floor("rect", [0, 0.0012, 0.01], 1.72, 0.66, 0, 0.75); s.floor("blob", [0, BL.base + 0.0015, 0], 0.26, 0.26, 0, 0.7); }} />
    <MovingBlob p={[pL[0], BL.base + 0.0052, 0.01]} w={0.7 - lift} d={0.5} k={0.3 + 0.35 * Math.max(0, 1 - lift / 0.18)} />
    <MovingBlob p={[pR[0], BL.base + 0.0052, 0.01]} w={0.6} d={0.46} k={0.3} />
    <mesh geometry={G.col} material={M} /><mesh geometry={G.shaft} material={M} /><mesh geometry={G.cap} material={M} />
    <group position={[0, BL.pivot, 0]}>
      <mesh geometry={G.F.d} material={D} />
      <mesh rotation-x={Math.PI / 2} position={[0, 0.01, 0]} material={steel}><cylinderGeometry args={[0.0085, 0.0085, 0.086, 24]} /></mesh>
      {G.br.map((g, i) => <mesh key={i} geometry={g} material={D} />)}{G.curl.map((g, i) => <mesh key={"c" + i} geometry={g} material={M} />)}
      <mesh geometry={G.arc} material={arcM} />
      {/* the plate's two posts, its hinge rod, the plate */}
      {[-0.05, -0.155].map((x) => <mesh key={x} material={D} position={[x, (Math.sqrt(0.302 * 0.302 - x * x) + PLATE9.y) / 2, -0.008]}><cylinderGeometry args={[0.0062, 0.0062, PLATE9.y - Math.sqrt(0.302 * 0.302 - x * x), 14]} /></mesh>)}
      <mesh material={D} position={[PLATE9.x, PLATE9.y, -0.008]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.0055, 0.0055, PLATE9.w * 0.94, 20]} /></mesh>
      {[-0.4, -0.05, -0.155].map((x) => <mesh key={x} material={M} position={[x, PLATE9.y, -0.008]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.0115, 0.0115, 0.034, 28]} /></mesh>)}
      <group position={[PLATE9.x, PLATE9.y, -0.008]} rotation-x={-(1 - flag) * 1.32}>
        <mesh geometry={back} material={M} position={[0, PLATE9.h / 2 + 0.004, 0.006]} /><mesh geometry={enG} material={en} position={[0, PLATE9.h / 2 + 0.004, 0.0094]} />
      </group>
      <group rotation-z={theta}>
        <mesh geometry={G.beam} material={M} /><mesh geometry={G.boss} material={D} /><mesh geometry={G.needle} material={steel} />
        {[-1, 1].map((s) => <group key={s}><mesh geometry={G.ring} material={D} position={[s * BL.half, -0.012, 0]} /><mesh geometry={G.fin} material={M} position={[s * (BL.half + 0.012), 0, 0]} rotation-z={-s * Math.PI / 2} /></group>)}
      </group>
    </group>
    {pan(pL, left)}{pan(pR, <Weights />)}
  </group>);
};
