// @ts-nocheck
// ★ V48 builder C — THE TOYS AND THE JEWELRY of the shop window: sitting teddy bears (surface-net bodies under fur shells), a tinplate
//   steam train on its oval track, a velvet necklace bust with pearls, ring cones and an open ring box, a nutcracker, drum, letter blocks,
//   a dolls' house, boxed toys with printed lids. All in metres, standing on y = 0 of their own group.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { T, TN, S, PH, GL, BRASS, STEEL, sd, sdfGeo, rb, cyl, lathe, tube, at, merge, mat4, M, Inst, Fur, Bow, Blob, say, grainPx, satin } from "./c48_kit";

const one = new Map(); const memo = (k, fn) => { if (!one.has(k)) one.set(k, fn()); return one.get(k); };
const sph = (r, a = 28, b = 18) => memo(`s${r}|${a}`, () => new THREE.SphereGeometry(r, a, b));

// ── the bear: 0.34 m sitting ────────────────────────────────────────────────────────────────────────────────────────────────
const bearG = () => memo("bear", () => sdfGeo((p) => {
  const q = [Math.abs(p[0]), p[1], p[2]]; let d = sd.ell(p, [0, 0.105, 0], [0.078, 0.1, 0.068]);
  d = sd.smin(d, sd.ell(p, [0, 0.25, 0.008], [0.074, 0.068, 0.066]), 0.018);
  d = sd.smin(d, sd.ell(p, [0, 0.234, 0.066], [0.036, 0.029, 0.032]), 0.012);
  d = sd.smin(d, sd.ell(q, [0.062, 0.308, -0.002], [0.029, 0.03, 0.014]), 0.008);
  d = sd.smin(d, sd.cap(q, [0.066, 0.172, 0.012], [0.112, 0.088, 0.052], 0.026, 0.025), 0.012);
  d = sd.smin(d, sd.cap(q, [0.05, 0.036, 0.03], [0.082, 0.035, 0.125], 0.034, 0.033), 0.014);
  d = sd.smin(d, sd.ell(q, [0.086, 0.046, 0.146], [0.032, 0.044, 0.022]), 0.012);
  return Math.max(d, -p[1]);
}, [-0.17, -0.012, -0.09], [0.17, 0.352, 0.19], 0.0088));
export const Bear = ({ p, ry = 0, s = 1, color = "#C08A55", bow = "#B3202C" }) => (
  <group position={p} rotation={[0, ry, 0]} scale={[s, s, s]}>
    <Fur g={bearG()} color={color} />
    {[-1, 1].map((k) => <group key={k}>
      <M g={sph(0.0085)} m={PH("#120A06", { roughness: 0.08, clearcoat: 1, envMapIntensity: 2 })} p={[k * 0.028, 0.262, 0.074]} />
      <M g={sph(0.022)} m={T("curly_teddy_natural", 0.12, { color: "#EAD3B0" })} p={[k * 0.062, 0.309, 0.0135]} s={[0.92, 0.95, 0.42]} />
      <M g={sph(0.03)} m={TN("rough_linen", 0.1, "#E3C79C", { rough: 1 })} p={[k * 0.087, 0.045, 0.172]} s={[0.82, 1.1, 0.16]} r={[-0.06, 0, 0]} />
    </group>)}
    <M g={sph(0.0135)} m={PH("#22130C", { roughness: 0.35, clearcoat: 0.5 })} p={[0, 0.247, 0.105]} s={[1.15, 0.78, 0.7]} />
    <M g={memo("bsm", () => merge([tube([[0, 0.238, 0.109], [0, 0.226, 0.109]], 0.0013, 6, 6), tube([[-0.014, 0.2175, 0.103], [-0.006, 0.2195, 0.108], [0, 0.226, 0.109], [0.006, 0.2195, 0.108], [0.014, 0.2175, 0.103]], 0.0013, 20, 6)]))} m={S("#22130C", 0.8)} />
    <M g={memo("bscarf", () => new THREE.TorusGeometry(0.052, 0.0135, 14, 48).rotateX(Math.PI / 2 + 0.08))} m={TN("knitted_fleece", 0.06, bow, { rough: 1, ns: 1.6, env: 0.4 })} p={[0, 0.19, 0.006]} s={[1.12, 1, 1.05]} />
    <Bow p={[0, 0.18, 0.07]} r={[Math.PI / 2 - 0.25, 0, 0]} w={0.1} color={bow} />
    <Blob p={[0, 0.001, 0.04]} w={0.34} d={0.36} k={0.5} />
  </group>
);

// ── the train ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
// the stadium track: straights x −hx…hx at z = ±R, half circles of radius R at both ends. s in metres along it, starting at (−hx, +R) going +x
export const track = (s, hx, R) => {
  const L1 = 2 * hx, C = Math.PI * R, L = 2 * (L1 + C); let u = ((s % L) + L) % L;
  if (u < L1) return [-hx + u, R, 0]; u -= L1;
  if (u < C) { const a = u / R; return [hx + R * Math.sin(a), R * Math.cos(a), a]; } u -= C;
  if (u < L1) return [hx - u, -R, Math.PI]; u -= L1; const a = u / R; return [-hx - R * Math.sin(a), -R * Math.cos(a), Math.PI + a];
};
export const Track = ({ hx, R }) => {
  const G = useMemo(() => {
    const L = 2 * (2 * hx + Math.PI * R), rail = (o) => { const pts = []; for (let i = 0; i < 160; i++) { const [x, z, a] = track((i / 160) * L, hx, R); pts.push([x + o * Math.sin(a), 0.0085, z + o * Math.cos(a)]); } return tube(pts, 0.0022, 480, 6, true); };
    const sl = []; const n = Math.round(L / 0.026); for (let i = 0; i < n; i++) { const [x, z, a] = track((i / n) * L, hx, R); sl.push(mat4([x, 0.0032, z], [0, a, 0])); }
    return { rails: merge([rail(0.0185), rail(-0.0185)]), sl };
  }, []);
  return <group><M g={G.rails} m={STEEL()} /><Inst g={rb(0.009, 0.0062, 0.056, 0.0012)} m={T("smoked_walnut_veneer", 0.2, { color: "#8A6A4C" })} list={G.sl} /></group>;
};
const wheel = (r) => memo("wh" + r, () => { const l = [new THREE.TorusGeometry(r * 0.86, r * 0.14, 10, 36), at(cyl(r * 0.22, r * 0.22, 0.007, 16), [0, 0, 0], [Math.PI / 2, 0, 0])]; for (let i = 0; i < 8; i++) l.push(at(new THREE.BoxGeometry(r * 0.1, r * 0.8, 0.0025), [Math.sin(i * 0.785) * r * 0.45, Math.cos(i * 0.785) * r * 0.45, 0], [0, 0, -i * 0.785])); return merge(l); });
const tin = (c) => PH(c, { roughness: 0.28, metalness: 0.35, clearcoat: 0.9, clearcoatRoughness: 0.12, envMapIntensity: 1.3 });
const Wheels = ({ xs, r, roll, z = 0.0185 }) => xs.flatMap((x) => [-1, 1].map((k) => <M key={x + "_" + k} g={wheel(r)} m={tin("#A81E28")} p={[x, r + 0.0105, k * z]} r={[0, 0, -roll / r]} />));
const Loco = ({ roll }) => {
  const g = useMemo(() => ({
    green: merge([at(cyl(0.0195, 0.0195, 0.082, 40), [0.028, 0.05, 0], [0, 0, Math.PI / 2]), at(rb(0.044, 0.05, 0.05, 0.002), [-0.036, 0.055, 0])]),
    black: merge([at(rb(0.15, 0.007, 0.036, 0.001), [0, 0.0275, 0]), at(lathe([[0.0062, 0], [0.0062, 0.016], [0.0105, 0.028], [0.0112, 0.031], [0.0085, 0.031], [0.0085, 0.026]], 28), [0.055, 0.0685, 0]), at(rb(0.054, 0.004, 0.06, 0.0015), [-0.036, 0.083, 0]), at(new THREE.BoxGeometry(0.016, 0.02, 0.04), [0.078, 0.02, 0], [0, 0, 0.5])]),
    brass: merge([at(sph(0.0095), [0.03, 0.0705, 0]), at(sph(0.0085), [0.006, 0.071, 0]), ...[0.066, 0.022, -0.006].map((x) => at(new THREE.TorusGeometry(0.02, 0.0013, 8, 40), [x, 0.05, 0], [0, Math.PI / 2, 0])), at(cyl(0.0085, 0.0085, 0.008, 24), [0.072, 0.054, 0], [0, 0, Math.PI / 2])]),
    win: merge([at(new THREE.PlaneGeometry(0.022, 0.018), [-0.036, 0.064, 0.0256]), at(new THREE.PlaneGeometry(0.022, 0.018), [-0.036, 0.064, -0.0256], [0, Math.PI, 0])]),
  }), []);
  return <group><M g={g.green} m={tin("#17573B")} /><M g={g.black} m={tin("#15181D")} /><M g={g.brass} m={BRASS()} /><M g={g.win} m={GL("#FFC98A", 0.9)} /><M g={sph(0.0062)} m={GL("#FFE8B8", 1.8)} p={[0.0755, 0.054, 0]} />
    <Wheels xs={[-0.036, 0, 0.036]} r={0.0165} roll={roll} z={0.0235} /><Wheels xs={[0.063]} r={0.0095} roll={roll} z={0.0215} />
    {[-1, 1].map((k) => { const a = -roll / 0.0165; return <M key={k} g={rb(0.082, 0.0032, 0.002, 0.0008)} m={STEEL()} p={[0.0085 * Math.cos(a), 0.027 + 0.0085 * Math.sin(a), k * 0.0295]} />; })}</group>;
};
const Wagon = ({ roll, color, load }) => <group>
  <M g={rb(0.098, 0.006, 0.044, 0.001)} m={tin("#15181D")} p={[0, 0.0275, 0]} />
  {[-1, 1].map((k) => <M key={"a" + k} g={rb(0.094, 0.03, 0.002, 0.0008)} m={tin(color)} p={[0, 0.045, k * 0.0235]} />)}
  {[-1, 1].map((k) => <M key={"b" + k} g={rb(0.002, 0.03, 0.045, 0.0008)} m={tin(color)} p={[k * 0.047, 0.045, 0]} />)}
  <M g={rb(0.096, 0.0025, 0.0014, 0.0005)} m={BRASS()} p={[0, 0.054, 0.0252]} />
  <M g={rb(0.02, 0.003, 0.003, 0.001)} m={BRASS()} p={[0.058, 0.027, 0]} />
  <Wheels xs={[-0.03, 0.03]} r={0.0112} roll={roll} />
  {load === "blocks" ? [["#B3202C", -0.028, 0], ["#E0B048", 0, 0.1], ["#1F5FB8", 0.027, -0.12]].map(([c, x, r], i) => <M key={i} g={rb(0.023, 0.034, 0.026, 0.002)} m={TN("white_oak_veneer", 0.1, c, { rough: 0.6, ns: 0.3 })} p={[x, 0.0475, 0]} r={[0, r, 0]} />)
    : [["#24523A", "#E9D9A6", -0.025], ["#9E1C28", "#F2EDE0", 0.02]].map(([c, r, x], i) => <group key={i} position={[x, 0.0305, 0]}><M g={rb(0.036, 0.034, 0.034, 0.0015)} m={PH(c, { roughness: 0.4 })} p={[0, 0.017, 0]} /><M g={rb(0.0365, 0.0345, 0.006, 0.0005)} m={satin(r)} p={[0, 0.0173, 0]} /><M g={rb(0.006, 0.0345, 0.0345, 0.0005)} m={satin(r)} p={[0, 0.0173, 0]} /></group>)}
</group>;
export const Train = ({ s, hx, R }) => [0, 1, 2, 3].map((i) => {
  const [x, z, a] = track(s - (i === 0 ? 0 : 0.03 + i * 0.118), hx, R);
  return <group key={i} position={[x, 0, z]} rotation={[0, a, 0]}>{i === 0 ? <Loco roll={s} /> : <Wagon roll={s} color={["", "#17573B", "#1F4E8C", "#A81E28"][i]} load={i === 2 ? "blocks" : "gifts"} />}</group>;
});

// ── jewelry ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const gemG = () => memo("gem", () => { const g = lathe([[0, -0.6], [1, 0.1], [0.98, 0.16], [0.6, 0.42], [0, 0.42]], 8).toNonIndexed(); g.computeVertexNormals(); return g; });
const gem = () => PH("#F4FAFF", { roughness: 0.02, metalness: 0.1, clearcoat: 1, envMapIntensity: 3.2, flatShading: true, emissive: "#BFD8FF", emissiveIntensity: 0.18 });
const gold = () => PH("#E2B45C", { roughness: 0.16, metalness: 1, envMapIntensity: 2 });
export const Ring = ({ p, r = [0, 0, 0], s = 1, stone = null }) => <group position={p} rotation={r} scale={[s, s, s]}>
  <M g={memo("ringt", () => new THREE.TorusGeometry(0.0095, 0.0012, 14, 56))} m={gold()} />
  <M g={gemG()} m={stone ? PH(stone, { roughness: 0.04, clearcoat: 1, envMapIntensity: 2.6, flatShading: true }) : gem()} p={[0, 0.0137, 0]} s={[0.0042, 0.0042, 0.0042]} />
  {[0, 1, 2, 3].map((i) => <M key={i} g={cyl(0.0005, 0.0005, 0.005, 6)} m={gold()} p={[0.0033 * Math.cos(i * 1.57 + 0.78), 0.0125, 0.0033 * Math.sin(i * 1.57 + 0.78)]} />)}
</group>;
/** a ring cone: cream leather cone on a brass foot with a ring resting where the cone fits it */
export const RingCone = ({ p, h = 0.075, stone }) => { const R0 = 0.0145, y = h * (1 - 0.0088 / R0); return <group position={p}>
  <M g={memo("cone" + h, () => lathe([[0, 0], [R0 + 0.004, 0], [R0 + 0.004, 0.006], [R0, 0.008], [R0 * 0.5, h * 0.55], [0.002, h - 0.001], [0, h]], 40))} m={TN("brown_leather", 0.12, "#EFE6D6", { rough: 0.8, ns: 0.4 })} />
  <M g={cyl(R0 + 0.0052, R0 + 0.0058, 0.004, 40)} m={BRASS()} p={[0, 0.002, 0]} />
  <Ring p={[0, y, 0]} r={[Math.PI / 2 - 0.12, 0, 0]} stone={stone} /><Blob p={[0, 0.001, 0]} w={0.06} k={0.5} /></group>; };
export const RingBox = ({ p, ry = 0, s = 1, stone }) => <group position={p} rotation={[0, ry, 0]} scale={[s, s, s]}>
  <M g={rb(0.056, 0.026, 0.05, 0.005, 3)} m={TN("velour_velvet", 0.1, "#17325F", { rough: 0.95, env: 0.7 })} p={[0, 0.013, 0]} />
  <M g={rb(0.049, 0.006, 0.043, 0.003, 3)} m={satin("#F4EEE2")} p={[0, 0.0262, 0]} />
  <group position={[0, 0.027, -0.025]} rotation={[-0.32, 0, 0]}><M g={rb(0.056, 0.05, 0.02, 0.005, 3)} m={TN("velour_velvet", 0.1, "#17325F", { rough: 0.95, env: 0.7 })} p={[0, 0.026, -0.011]} /><M g={rb(0.047, 0.041, 0.003, 0.0012)} m={satin("#F4EEE2")} p={[0, 0.026, -0.0002]} /></group>
  <Ring p={[0, 0.0335, 0]} s={1.15} stone={stone} /><Blob p={[0, 0.001, 0]} w={0.1} k={0.5} /></group>;
const bustF = (p) => { const q = [Math.abs(p[0]), p[1], p[2]]; let d = sd.cap(p, [0, 0.14, -0.012], [0, 0.262, -0.02], 0.041, 0.033);
  d = sd.smin(d, sd.ell(p, [0, 0.085, 0], [0.098, 0.075, 0.05]), 0.045); return sd.smin(d, sd.ell(q, [0.075, 0.118, -0.006], [0.036, 0.032, 0.036]), 0.03); };
const bustG = () => memo("bust", () => sdfGeo((p) => Math.max(bustF(p), 0.024 - p[1], p[1] - 0.268 - 0.25 * p[2]), [-0.13, 0.012, -0.07], [0.13, 0.285, 0.07], 0.006));
const nkPts = (a, b, dip) => { const o = []; for (let i = 0; i <= 40; i++) { const t = (i / 40) * Math.PI; o.push([-a * Math.cos(t), b - dip * Math.sin(t)]); } return o; };
export const Bust = ({ p, ry = 0, s = 1 }) => {
  const L = useMemo(() => {   // the pearls and the chain are laid ON the velvet: each point comes in along z until it touches the form
    const lay = (pts, gap) => pts.map(([x, y]) => { let z = 0.09; while (z > -0.03 && bustF([x, y, z]) > gap) z -= 0.0005; return [x, y, z]; });
    const c1 = new THREE.CatmullRomCurve3(lay(nkPts(0.036, 0.196, 0.062), 0.0042).map((q) => new THREE.Vector3(...q))), n = Math.round(c1.getLength() / 0.0086);
    const pearls = c1.getSpacedPoints(n).map((q) => mat4([q.x, q.y, q.z])), ch = lay(nkPts(0.036, 0.205, 0.112), 0.0016);
    return { pearls, chain: tube(ch, 0.0011, 120, 8), end: ch[20] };
  }, []);
  return <group position={p} rotation={[0, ry, 0]} scale={[s, s, s]}>
    <M g={bustG()} m={TN("velour_velvet", 0.16, "#1B3A70", { rough: 1, env: 0.6, ns: 0.6 })} /><M g={rb(0.17, 0.024, 0.09, 0.006, 3)} m={T("walnut_veneer", 0.4, { color: "#8D6544", rough: 0.7 })} p={[0, 0.012, 0]} />
    <Inst g={sph(0.0043, 20, 14)} m={PH("#F5EEE4", { roughness: 0.2, clearcoat: 1, envMapIntensity: 1.4 })} list={L.pearls} />
    <M g={L.chain} m={gold()} /><M g={gemG()} m={PH("#1D57C8", { roughness: 0.03, clearcoat: 1, envMapIntensity: 3, flatShading: true })} p={[L.end[0], L.end[1] - 0.011, L.end[2] + 0.005]} r={[Math.PI / 2 - 0.2, 0, 0]} s={[0.009, 0.007, 0.011]} />
    <M g={memo("pdr", () => new THREE.TorusGeometry(0.0105, 0.0012, 10, 40))} m={gold()} p={[L.end[0], L.end[1] - 0.011, L.end[2] + 0.005]} r={[-0.2, 0, 0]} /><Blob p={[0, 0.001, 0]} w={0.24} d={0.16} k={0.5} /></group>;
};

// ── the other toys ──────────────────────────────────────────────────────────────────────────────────────────────────────────
const enamel = (c) => PH(c, { roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.18, envMapIntensity: 1 });
export const Nutcracker = ({ p, ry = 0, s = 1, coat = "#A81E28" }) => {
  const g = memo("nut", () => { const L = merge, two = [-1, 1]; return {
    base: rb(0.13, 0.03, 0.1, 0.004), boots: L(two.flatMap((k) => [at(cyl(0.019, 0.021, 0.07, 28), [k * 0.026, 0.065, 0]), at(sph(0.021), [k * 0.026, 0.039, 0.013], [0, 0, 0], [1, 0.55, 1.5])])),
    legs: L(two.map((k) => at(cyl(0.017, 0.017, 0.06, 28), [k * 0.026, 0.129, 0]))),
    coat: L([at(lathe([[0, 0], [0.056, 0], [0.05, 0.02], [0.044, 0.05], [0.05, 0.09], [0.053, 0.105], [0.04, 0.114], [0, 0.114]], 40), [0, 0.15, 0], [0, 0, 0], [1, 1, 0.8]), ...two.map((k) => at(cyl(0.0155, 0.0145, 0.1, 24), [k * 0.066, 0.21, 0], [0, 0, k * 0.1]))]),
    gold: L([...two.map((k) => at(sph(0.021), [k * 0.061, 0.262, 0], [0, 0, 0], [1, 0.42, 1])), ...[0, 1, 2].map((i) => at(sph(0.0055), [0, 0.182 + i * 0.026, 0.0385 + i * 0.0015])), at(cyl(0.0465, 0.0465, 0.009, 40), [0, 0.2, 0], [0, 0, 0], [1, 1, 0.82]), at(cyl(0.0355, 0.0355, 0.008, 40), [0, 0.352, 0]), at(cyl(0.0305, 0.0305, 0.006, 40), [0, 0.415, 0]), at(sph(0.011), [0, 0.424, 0])]),
    face: L([at(cyl(0.032, 0.03, 0.066, 40), [0, 0.312, 0]), at(sph(0.007), [0, 0.32, 0.034], [0, 0, 0], [0.9, 1.2, 1.3]), ...two.map((k) => at(sph(0.0155), [k * 0.071, 0.155, 0]))]),
    hair: L([at(cyl(0.0335, 0.036, 0.05, 32), [0, 0.312, -0.008]), at(rb(0.036, 0.034, 0.012, 0.005), [0, 0.283, 0.03]), ...two.map((k) => at(sph(0.0085), [k * 0.011, 0.306, 0.0335], [0, 0, -k * 0.5], [1.5, 0.45, 0.5])), ...two.map((k) => at(sph(0.006), [k * 0.013, 0.338, 0.031], [0, 0, k * 0.25], [1.3, 0.35, 0.5]))]),
    hat: L([at(cyl(0.0305, 0.034, 0.064, 40), [0, 0.383, 0]), ...two.map((k) => at(sph(0.0036), [k * 0.013, 0.329, 0.0312]))]) }; });
  return <group position={p} rotation={[0, ry, 0]} scale={[s, s, s]}><M g={g.base} m={enamel("#17573B")} p={[0, 0.015, 0]} /><M g={g.boots} m={enamel("#14161B")} /><M g={g.legs} m={enamel("#F2ECDE")} /><M g={g.coat} m={enamel(coat)} /><M g={g.gold} m={BRASS()} /><M g={g.face} m={enamel("#E9B98E")} /><M g={g.hair} m={T("curly_teddy_natural", 0.08, { color: "#F7F2E8", ns: 1.4 })} /><M g={g.hat} m={enamel("#17213A")} /><Blob p={[0, 0.001, 0]} w={0.2} d={0.17} k={0.5} /></group>;
};
export const Drum = ({ p, r = 0.075, h = 0.1, sticks = true }) => { const g = useMemo(() => { const c = [], R = r + 0.0035, pt = (a, y) => [R * Math.cos(a), h * y, R * Math.sin(a)]; for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283, b = ((i + 0.5) / 16) * 6.283, d = ((i + 1) / 16) * 6.283; c.push(tube([pt(a, 0.87), pt((a + b) / 2, 0.5), pt(b, 0.13)], 0.0014, 6, 5), tube([pt(b, 0.13), pt((d + b) / 2, 0.5), pt(d, 0.87)], 0.0014, 6, 5)); } return merge(c); }, []);
  return <group position={p}><M g={cyl(r, r, h, 56)} m={enamel("#A81E28")} p={[0, h / 2, 0]} />{[0.07, 0.93].map((k) => <M key={k} g={cyl(r + 0.005, r + 0.005, h * 0.13, 56)} m={enamel("#17325F")} p={[0, h * k, 0]} />)}<M g={cyl(r - 0.002, r - 0.002, 0.003, 56)} m={TN("brown_leather", 0.2, "#F1E7D2", { rough: 0.7, ns: 0.3 })} p={[0, h + 0.0005, 0]} /><M g={g} m={S("#EFE6CF", 0.8)} />{sticks && [-1, 1].map((k) => <M key={k} g={cyl(0.0035, 0.0045, 0.15, 14)} m={T("white_oak_veneer", 0.2, { color: "#D9B88A" })} p={[0, h + 0.0065 + (k > 0 ? 0.008 : 0), 0.01]} r={[0, k * 0.5, Math.PI / 2]} />)}<Blob p={[0, 0.001, 0]} w={r * 2.8} k={0.5} /></group>; };
const blockT = (ch, col) => canvasTex("c48_block" + ch + col, 512, 512, (c, w, h) => { c.fillStyle = "#E6CFA4"; c.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(140,95,45,${0.12 * rnd(i)})`; c.fillRect(0, rnd(i * 2.2) * h, w, 1 + 3 * rnd(i * 3.1)); } c.strokeStyle = col; c.lineWidth = 26; c.strokeRect(38, 38, w - 76, h - 76); say(c, ch, w / 2, h / 2 + 112, 320, { w: 900, color: col }); });
export const Block = ({ p, ry = 0, s = 0.055, ch = "A", col = "#1F5FB8" }) => <group position={[p[0], p[1] + s / 2, p[2]]} rotation={[0, ry, 0]}><M g={memo("blk" + s, () => new THREE.BoxGeometry(s, s, s))} m={memo("bm" + ch + col, () => new THREE.MeshStandardMaterial({ map: blockT(ch, col), roughness: 0.6 }))} /></group>;
/** a dolls' house: clapboard front with lit windows, a shingled roof, a chimney */
export const DollHouse = ({ p, ry = 0, s = 1 }) => {
  const g = useMemo(() => { const sh = new THREE.Shape(); sh.moveTo(-0.13, 0); sh.lineTo(0.13, 0); sh.lineTo(0.13, 0.2); sh.lineTo(0, 0.31); sh.lineTo(-0.13, 0.2); const w = new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: false }); w.translate(0, 0, -0.08); return { w, roof: rb(0.19, 0.008, 0.185, 0.002) }; }, []);
  const wins = [[-0.07, 0.055], [0.07, 0.055], [-0.07, 0.145], [0, 0.145], [0.07, 0.145]];
  return <group position={p} rotation={[0, ry, 0]} scale={[s, s, s]}><M g={g.w} m={TN("white_planks_clean", 0.25, "#9DB8D8", { rough: 0.7, ns: 1 })} />
    {[-1, 1].map((k) => <M key={k} g={g.roof} m={T("grey_roof_01", 0.12, { color: "#B4707A" })} p={[k * 0.073, 0.2585, 0]} r={[0, 0, -k * 0.702]} />)}<M g={rb(0.03, 0.08, 0.03, 0.002)} m={T("red_brick_03", 0.12, {})} p={[0.07, 0.3, -0.03]} />
    {wins.map(([x, y], i) => <group key={i} position={[x, y, 0.081]}><M g={rb(0.044, 0.052, 0.005, 0.001)} m={enamel("#F6F2E8")} /><M g={rb(0.034, 0.042, 0.002, 0.0005)} m={GL("#FFC77E", 0.95)} p={[0, 0, 0.0022]} /><M g={rb(0.003, 0.042, 0.002, 0.0005)} m={enamel("#F6F2E8")} p={[0, 0, 0.0042]} /><M g={rb(0.034, 0.003, 0.002, 0.0005)} m={enamel("#F6F2E8")} p={[0, 0, 0.0042]} /></group>)}
    <M g={rb(0.04, 0.078, 0.006, 0.001)} m={enamel("#A81E28")} p={[0, 0.039, 0.082]} /><M g={sph(0.003)} m={BRASS()} p={[0.013, 0.038, 0.087]} /><Blob p={[0, 0.001, 0]} w={0.4} d={0.3} k={0.5} /></group>;
};
// boxed toys on the shelves: printed lids, one word each
const KINDS = [["TOYS", "#A81E28", "#F6E7C4"], ["PUZZLE", "#1F4E8C", "#FFFFFF"], ["BLOCKS", "#E0B048", "#17325F"], ["DOLLS", "#C76E84", "#FFFFFF"], ["GAMES", "#24523A", "#F6E7C4"], ["TRAINS", "#17325F", "#F0C870"], ["BEARS", "#8A5A34", "#FBEFD8"], ["KITES", "#4D8ED9", "#FFFFFF"]];
const boxT = (i) => canvasTex("c48_toybox" + i, 1024, 768, (c, w, h) => { const [t, a, b] = KINDS[i]; c.fillStyle = a; c.fillRect(0, 0, w, h); c.fillStyle = b; c.globalAlpha = 0.16; for (let k = 0; k < 14; k++) { c.beginPath(); c.arc(rnd(k + i * 9) * w, rnd(k * 3 + i) * h, 30 + 70 * rnd(k * 7), 0, 7); c.fill(); } c.globalAlpha = 1; c.strokeStyle = b; c.lineWidth = 16; c.strokeRect(34, 34, w - 68, h - 68); say(c, t, w / 2, 250, 190, { w: 900, color: b, maxW: w - 160 });
  c.fillStyle = b; if (i % 3 === 0) { c.beginPath(); for (let k = 0; k < 10; k++) { const q = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 70 : 165; c.lineTo(w / 2 + r * Math.cos(q), 510 + r * Math.sin(q)); } c.fill(); } else if (i % 3 === 1) { for (let k = 0; k < 4; k++) { c.beginPath(); c.roundRect(w / 2 - 190 + (k % 2) * 200, 340 + Math.floor(k / 2) * 170, 180, 150, 22); c.fill(); } } else { c.fillRect(w / 2 - 210, 440, 420, 130); c.fillRect(w / 2 - 210, 350, 150, 100); for (const [q, r] of [[a, 52], [b, 40]]) { c.fillStyle = q; for (const x of [-140, 0, 140]) { c.beginPath(); c.arc(w / 2 + x, 590, r, 0, 7); c.fill(); } } }
  grainPx(c, w, h, i, 3000, 0.06); });
export const ToyBox = ({ p, w = 0.26, h = 0.19, d = 0.1, i = 0, ry = 0 }) => { const g = memo(`tb${w}|${h}|${d}`, () => new THREE.BoxGeometry(w, h, d)); const m = memo("tbm" + i, () => { const side = S(KINDS[i % 8][1], 0.55); return [side, side, side, side, new THREE.MeshStandardMaterial({ map: boxT(i % 8), roughness: 0.5 }), side]; }); return <M g={g} m={m} p={[p[0], p[1] + h / 2, p[2]]} r={[0, ry, 0]} />; };
