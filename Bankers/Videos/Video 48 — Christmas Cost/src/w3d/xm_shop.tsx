// @ts-nocheck
// ★ V48 builder C — SHOP: "Gifts rose 4.3%."  A toy and jewelry shop window on a snowy evening, seen from the pavement through one big pane:
//   teddy bear, tinplate train running round its track, necklace bust, ring cones, nutcracker, dolls' house, boxed toys on lit shelves behind.
//   From the garland rail hangs a big cream price tag, its printed back (TOYS / JEWELRY) to the street at the cut (the receipt paper of the
//   station before); it turns on its twine and faces us on "4.3%": GIFTS / +4.3%. One glide: close on the tag → a gentle arc and pull-back.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { glide } from "./cameq_glide";
import { C48Redraw, T, TN, S, GL, BRASS, rb, boxes, cyl, tube, M, Garland, Gift, Bauble, say, grainPx, sm, snowM, Env, Spot } from "./c48_kit";
import { Track, Bust, RingCone, RingBox } from "./c48_toys";
import { Teddy, DrumStand, House, Carton, LBlock, Train2 } from "./c48r_toys";
import { Nut } from "./c48r_nut";
import { Snow } from "./c48_snow";

const O = [2000, 0, 0], W0 = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
export const TAG = { w: 0.34, h: 0.37, c: [0, 1.55, -0.12] };
const P0 = 1.10;                      // the display platform
const t43 = () => wAt("4.3%.", WIN().shop.start);
const NAVY = "#0B1F3A", SOLD = [-0.377, 0.330], SZ = -0.855;   // the two guards' places: x left, x right, depth
/** the big swing tag, print side s (0 back, 1 front) */
const tagTex = (s) => canvasTex("c48_tag" + s, 2048, 2228, (c, w, h) => {
  c.fillStyle = "#F5F0E4"; c.fillRect(0, 0, w, h); grainPx(c, w, h, 3 + s, 9000, 0.05);
  c.strokeStyle = "#B3202C"; c.lineWidth = 16; c.beginPath(); const i = 70, k = 340; c.moveTo(k + 30, i); c.lineTo(w - k - 30, i); c.lineTo(w - i, k + 10); c.lineTo(w - i, h - i); c.lineTo(i, h - i); c.lineTo(i, k + 10); c.closePath(); c.stroke();
  if (s) { say(c, "GIFTS", w / 2, 1010, 430, { w: 800, color: NAVY, track: 26 }); say(c, "+4.3%", w / 2, 1700, 640, { w: 900, color: NAVY, maxW: 1800 }); }
  else { say(c, "TOYS", w / 2, 1090, 380, { w: 800, color: NAVY, track: 30 }); c.fillStyle = "#B3202C"; c.fillRect(w / 2 - 230, 1210, 460, 14); say(c, "JEWELRY", w / 2, 1580, 330, { w: 800, color: NAVY, track: 18, maxW: 1700 }); }
});
// the tag's turn: its back to us at the cut, face-on on the word's first frame, then the twine's small damped untwist
export const tagYaw = (f) => { const e = t43() + 1, a = WIN().shop.start + 2, t = (f - a) / (e - a); if (t < 1) return Math.PI * (1 - sm(t)); const u = f - e; return 0.085 * Math.sin(u / 6.2) * Math.exp(-u / 22); };
const Tag = ({ f }) => {
  const G = useMemo(() => {
    const w = TAG.w / 2, h = TAG.h / 2, k = 0.052, r = 0.006, s = new THREE.Shape(); s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - k); s.lineTo(w - k, h); s.lineTo(-w + k, h); s.lineTo(-w, h - k); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h);
    const hole = new THREE.Path(); hole.absarc(0, h - 0.032, 0.008, 0, 6.2832, true); s.holes.push(hole);
    // each face carries its own print: u from the x the VIEWER of that face sees, so both sides read upright and unmirrored
    const face = () => { const g = new THREE.ShapeGeometry(s, 24), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, 0.5 + p.getX(i) / TAG.w, 0.5 + p.getY(i) / TAG.h); return g; };
    const front = face(), back = face(); back.rotateY(Math.PI);
    const body = new THREE.ExtrudeGeometry(s, { depth: 0.0022, bevelEnabled: false }); body.translate(0, 0, -0.0011);
    const tw = (q) => tube([[0, h - 0.028, 0.002 * q], [0.0035 * q, h + 0.03, 0.003 * q], [-0.0025 * q, h + 0.1, 0], [0.001 * q, 0.395, 0]], 0.0019, 40, 8);
    return { front, back, body, eye: new THREE.TorusGeometry(0.0105, 0.0028, 12, 36), tw: tw(1), tw2: tw(-1) };
  }, []);
  const m = useMemo(() => [1, 0].map((s) => new THREE.MeshStandardMaterial({ map: tagTex(s), roughness: 0.82, envMapIntensity: 0.5 })), []);
  return <group position={TAG.c} rotation={[0, tagYaw(f), 0]}>
    <M g={G.body} m={S("#E9E1CF", 0.9)} /><M g={G.front} m={m[0]} p={[0, 0, 0.0018]} /><M g={G.back} m={m[1]} p={[0, 0, -0.0018]} />
    {[1, -1].map((k) => <M key={k} g={G.eye} m={BRASS()} p={[0, TAG.h / 2 - 0.032, k * 0.002]} />)}
    <M g={G.tw} m={S("#B3202C", 0.85)} /><M g={G.tw2} m={S("#F3EDE0", 0.85)} />
  </group>;
};
// snow lying along a ledge: a soft lumpy bank, x0…x1, depth d (toward +z), height h
const bank = (x0, x1, d, h, seed) => { const nx = Math.round((x1 - x0) / 0.012), nz = 10, P = [], U = [], I = []; for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) { const x = x0 + ((x1 - x0) * i) / nx, v = j / nz, n = 0.72 + 0.28 * Math.sin(x * 11 + seed) * Math.sin(x * 4.3 + seed * 2) + 0.1 * Math.sin(x * 37 + seed), y = h * n * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(v * 2 - 1), 2.6)), 0.6); P.push(x, y, d * v * (0.94 + 0.08 * Math.sin(x * 23 + seed))); U.push(x, d * v); if (i < nx && j < nz) { const a = i * (nz + 1) + j; I.push(a, a + 1, a + nz + 1, a + 1, a + nz + 2, a + nz + 1); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; };
const frostTex = () => canvasTex("c48_frost", 1024, 1400, (c, w, h) => {
  c.clearRect(0, 0, w, h); const g0 = (x, y, r, a) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(228,238,252,${a})`); g.addColorStop(1, "rgba(228,238,252,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
  for (let i = 0; i < 16; i++) { g0(rnd(i) * w, h, 60 + 110 * rnd(i * 3), 0.4); g0(0, h - rnd(i * 5) * 420, 40 + 80 * rnd(i * 7), 0.35); g0(w, h - rnd(i * 9) * 420, 40 + 80 * rnd(i * 11), 0.35); } g0(0, 0, 170, 0.5); g0(w, 0, 170, 0.5);
  c.strokeStyle = "rgba(240,247,255,0.55)"; c.lineCap = "round"; const fern = (x, y, a, L, d) => { if (d > 3 || L < 5) return; const X = x + Math.cos(a) * L, Y = y + Math.sin(a) * L; c.lineWidth = Math.max(0.8, 2.6 - d * 0.6); c.beginPath(); c.moveTo(x, y); c.lineTo(X, Y); c.stroke(); for (let k = 1; k <= 5; k++) for (const s of [-1, 1]) fern(x + (X - x) * k / 6, y + (Y - y) * k / 6, a + s * 0.95, L * 0.36 * (1 - k * 0.1), d + 1); };
  for (let i = 0; i < 9; i++) { fern(rnd(i * 2.3) * 190, h, -1.57 + 0.9 * rnd(i) + 0.1, 90 + 130 * rnd(i * 4.4), 0); fern(w - rnd(i * 2.9) * 190, h, -1.57 - 0.9 * rnd(i * 1.7) - 0.1, 90 + 130 * rnd(i * 5.4), 0); }
});
const letters = () => canvasTex("c48_goldleaf", 2048, 300, (c, w, h) => { c.clearRect(0, 0, w, h); say(c, "TOYS & JEWELRY", w / 2, 205, 178, { w: 800, color: "#F1CF86", track: 26, maxW: 1950 }); });

const Front = () => {
  const G = useMemo(() => {
    const y0 = 1.09, y1 = 2.0, v = [-1.005, -0.335, 0.335, 1.005], fr = [];
    for (const x of v) fr.push([x, (y0 + y1) / 2, 0, 0.034, y1 - y0, 0.05]);
    fr.push([0, y1 + 0.017, 0, 2.05, 0.034, 0.05], [0, 2.34, 0, 2.05, 0.05, 0.05], ...v.map((x) => [x, 2.18, 0, 0.03, 0.3, 0.045]));
    fr.push([0, y0 - 0.03, 0.03, 2.35, 0.06, 0.17]);                                                   // the sill
    fr.push([-1.1, 1.5, 0.02, 0.16, 3, 0.12], [1.1, 1.5, 0.02, 0.16, 3, 0.12], [0, 2.5, 0.03, 2.4, 0.28, 0.14]);   // posts, the fascia
    fr.push([0, 0.98, 0.0, 2.05, 0.1, 0.06], [0, 0.15, 0.02, 2.05, 0.3, 0.1]); for (const x of v) fr.push([x, 0.6, 0.0, 0.09, 0.7, 0.07]); fr.push([0, 0.6, -0.03, 2.05, 0.75, 0.03]);
    return { frame: boxes(fr, 0.005), brick: boxes([[-2.2, 1.7, -0.1, 2.05, 3.4, 0.3], [2.2, 1.7, -0.1, 2.05, 3.4, 0.3], [0, 3.0, -0.1, 2.4, 0.75, 0.3]]), pave: boxes([[0, -0.05, 2.2, 9, 0.1, 4.6]]),
      s1: bank(-1.16, 1.16, 0.115, 0.034, 2), s2: bank(-1.0, 1.0, 0.026, 0.012, 5), s3: bank(-3.2, 3.2, 0.5, 0.11, 8), snow: boxes([[0, 0.004, 2.4, 9, 0.016, 4.2]]) };
  }, []);
  const gl = useMemo(() => ({ fr: new THREE.MeshBasicMaterial({ map: frostTex(), transparent: true, opacity: 0.8, depthWrite: false }), le: new THREE.MeshStandardMaterial({ map: letters(), alphaTest: 0.5, roughness: 0.3, metalness: 0.7, envMapIntensity: 1.6, emissive: "#C9963C", emissiveIntensity: 0.25 }) }), []);
  const snow = snowM(0.45);
  return <group>
    <M g={G.frame} m={TN("rough_wood", 0.7, "#173A6E", { rough: 0.62, ns: 0.35, env: 0.6 })} /><M g={G.brick} m={T("red_brick_03", 0.9, { color: "#B9B4BC", ns: 1.2 })} />
    <M g={G.pave} m={T("concrete_pavement", 1.6, { color: "#C4CCD8" })} /><M g={G.snow} m={snow} />
    <M g={G.s1} m={snow} p={[0, 1.0895, 0.0]} /><M g={G.s2} m={snow} p={[0, 2.0335, 0.0]} /><M g={G.s3} m={snow} p={[0, 0.005, 0.02]} />
    {[-0.67, 0, 0.67].map((x) => <mesh key={x} position={[x, 1.545, 0.004]} material={gl.fr} renderOrder={5} userData={{ noShadow: true }}><planeGeometry args={[0.634, 0.908]} /></mesh>)}
    <mesh position={[0, 2.18, 0.028]} material={gl.le} userData={{ noShadow: true }}><planeGeometry args={[1.6, 0.234]} /></mesh>
  </group>;
};
let _w = null; const roomG = () => (_w ??= boxes([[0, 1.35, -2.2, 3.6, 2.75, 0.04], [-1.8, 1.35, -1.15, 0.04, 2.75, 2.1], [1.8, 1.35, -1.15, 0.04, 2.75, 2.1], [0, 2.7, -1.15, 3.6, 0.04, 2.1], [0, 0, -1.15, 3.6, 0.04, 2.1]]));
// ★ rev 1: every thing in the window has its own clear place round the tag. The two soldiers stand on drums left and right of it like its guards; the bear sits
//   before the left drum, the necklace bust before the right one; the dolls' house stands inside the railway, under the tag; the cartons fill the shelf above it.
const SH = [0.55, 0.98, 1.40, 1.82, 2.27], SX = [-1.75, -0.585, 0.585, 1.75];
const Inside = ({ f }) => {
  const G = useMemo(() => {
    const sh = []; for (const y of SH) sh.push([0, y, -1.99, 3.5, 0.026, 0.34], [0, y - 0.004, -1.816, 3.5, 0.036, 0.012]); for (const x of SX) sh.push([x, 1.35, -1.99, 0.03, 2.7, 0.34]);
    return { shelves: boxes(sh, 0.003), plat: boxes([[0, P0 - 0.02, -0.52, 2.1, 0.04, 0.92], [0, P0 + 0.09, -1.14, 2.1, 0.18, 0.34], [0, P0 + 0.172, -0.966, 2.1, 0.018, 0.012]], 0.004), cloth: rb(2.1, 0.008, 0.9, 0.003), cloth2: rb(2.1, 0.008, 0.33, 0.003) };
  }, []);
  const felt = TN("rough_linen", 0.25, "#E9EDF4", { rough: 1, ns: 0.9, env: 0.5 });
  const s = 0.18 + 0.0085 * (f - WIN().shop.start), Y = P0 + 0.008, top = SH[3] + 0.014, mid = SH[2] + 0.014;
  return <group>
    <M g={roomG()} m={TN("floral_jacquard", 0.7, "#2A4A80", { rough: 1 })} ns /><M g={G.shelves} m={T("walnut_veneer", 0.9, { color: "#9A7350", rough: 0.7 })} />
    <M g={G.plat} m={T("walnut_veneer", 0.9, { color: "#8D6544", rough: 0.6 })} /><M g={G.cloth} m={felt} p={[0, P0 + 0.004, -0.52]} /><M g={G.cloth2} m={felt} p={[0, P0 + 0.184, -1.14]} />
    <Carton p={[-0.262, top, -1.89]} w={0.29} h={0.143} id="TRAINS" ry={0.03} /><Carton p={[0.155, top, -1.89]} w={0.29} h={0.136} id="BEARS" ry={-0.04} /><Carton p={[0.822, top, -1.89]} w={0.235} h={0.146} id="BLOCKS" ry={-0.03} /><Carton p={[-1.0, top, -1.89]} w={0.26} h={0.155} id="PUZZLE" ry={0.05} />
    <Carton p={[0.845, mid, -1.89]} w={0.21} h={0.29} id="KITE" ry={-0.05} /><Carton p={[-0.138, mid, -1.89]} w={0.215} h={0.30} id="TOP" ry={0.04} /><Carton p={[-1.0, mid, -1.89]} w={0.23} h={0.28} id="PUZZLE" ry={0.05} />
    <group position={[0, Y, 0]}>
      <group position={[0, 0, -0.55]}><Track hx={0.33} R={0.185} /><Train2 s={s} hx={0.33} R={0.185} /></group>
      <Teddy p={[-0.325, 0, -0.56]} ry={0.2} s={0.88} /><Bust p={[0.275, 0, -0.55]} ry={-0.22} s={0.92} /><House p={[0.0, 0, -0.548]} ry={0.03} />
      <LBlock p={[-0.150, 0, -0.243]} ry={0.22} f="A" col="#B3202C" side="star" top="tree" /><LBlock p={[-0.094, 0, -0.232]} ry={-0.10} f="B" col="#1F4E8C" side="heart" top="star" /><LBlock p={[-0.038, 0, -0.240]} ry={0.14} f="C" col="#24523A" side="tree" top="heart" />
      <RingBox p={[0.045, 0, -0.245]} ry={0.1} stone="#1D57C8" /><RingBox p={[0.125, 0, -0.238]} ry={-0.14} /><RingCone p={[0.192, 0, -0.245]} /><RingCone p={[0.236, 0, -0.262]} h={0.06} stone="#B3182C" />
      <DrumStand p={[SOLD[0], 0, SZ]} h={0.2} foot={0.085} shell="#B01C26" hoop="#17315F" /><DrumStand p={[SOLD[1], 0, SZ]} h={0.2} foot={0.085} shell="#EFE3CC" hoop="#8E1721" />
      <Nut p={[SOLD[0], 0.2865, SZ]} ry={0.14} look="red" /><Nut p={[SOLD[1], 0.2865, SZ]} ry={-0.10} look="blue" />
    </group>
    <group position={[0, P0 + 0.188, -1.14]}><Gift p={[-0.168, 0, 0]} s={[0.138, 0.125, 0.14]} kind="dots" ribbon="#F2EDE0" ry={0.1} /><Gift p={[-0.168, 0.129, 0]} s={[0.092, 0.07, 0.092]} kind="snow" ribbon="#F2EDE0" ry={-0.2} /><Gift p={[0.606, 0, 0]} s={[0.138, 0.18, 0.14]} kind="trees" ry={-0.1} /><Gift p={[-0.76, 0, 0]} s={[0.2, 0.2, 0.18]} kind="stars" ribbon="#E9D9A6" ry={0.1} /></group>
    <M g={cyl(0.009, 0.009, 2.06, 20)} m={BRASS()} p={[0, 1.947, -0.12]} r={[0, 0, Math.PI / 2]} />
    <Garland pts={[[-1.0, 1.95, -0.12], [-0.68, 1.905, -0.11], [-0.34, 1.95, -0.12], [0, 1.925, -0.13], [0.34, 1.95, -0.12], [0.68, 1.905, -0.11], [1.0, 1.95, -0.12]]} r={0.048} n={6200} lights={26} berries={16} baubles={6} ballR={0.021} seed={4} />
    {[-0.9, 0, 0.9].map((x) => <M key={x} g={cyl(0.034, 0.034, 0.03, 28)} m={GL("#FFE2B4", 1.7)} p={[x, 2.665, -0.75]} />)}
  </group>;
};

const Scene = ({ f }) => {
  const w = WIN().shop, on = f >= w.start - 8 && f <= w.end + 8;
  return <group>
    <C48Redraw /><Front /><Inside f={f} /><Tag f={f} />
    <Snow f={f} box={{ c: [0, 1.6, 0.72], s: [2.6, 2.6, 1.2] }} n={1100} size={0.0135} opacity={0.9} speed={0.42} near={[0.3, 0.75]} />
    <Env k={0.3} />
    {on && <Spot p={[-0.75, 2.6, -0.3]} to={[0.1, 1.1, -0.72]} i={17} angle={0.75} cast />}
    {on && <pointLight position={[0.55, 2.3, -1.25]} intensity={3} distance={4.5} decay={2} color="#FFC27E" />}
    {on && <pointLight position={[-0.95, 1.9, -1.45]} intensity={1.5} distance={3} decay={2} color="#FFB56A" />}
    {on && <Spot p={[0.35, 2.75, 1.0]} to={[0, 1.5, -0.12]} i={6.5} color="#FFE9CB" angle={0.33} pen={0.9} />}
  </group>;
};
const shots = () => {
  const w = WIN().shop, L = w.end - w.start;
  return glide([
    { pos: W0([-0.3, 1.66, 1.27]), target: W0([-0.004, 1.488, -0.12]), fov: 38 },
    { pos: W0([-0.14, 1.7, 1.45]), target: W0([-0.002, 1.483, -0.12]), fov: 38 },
    { pos: W0([0.05, 1.735, 1.64]), target: W0([0.0, 1.478, -0.12]), fov: 38 },
    { pos: W0([0.085, 1.74, 1.675]), target: W0([0.0, 1.477, -0.12]), fov: 38 },
  ], { a: w.start, e: w.end + 8, settle: { k: 2, f: w.start + Math.round(L * 0.8) }, v0: 0.5, ramp: [0.45, 0.55] });
};
export const ST = {
  id: "shop", origin: O, get from() { return WIN().shop.start - 8; }, get to() { return WIN().shop.end + 8; },
  light: { target: [0, 1.4, -0.1], shadowBox: 1.7, keyI: 0.75, fillI: 0.32, rimI: 0.4, key: [-2.6, 3.4, 5.5] },
  shots, Scene, sfx: () => [cueAt("ov_paper_flutter", WIN().shop.start + 3, 18, 0.16)],
};
