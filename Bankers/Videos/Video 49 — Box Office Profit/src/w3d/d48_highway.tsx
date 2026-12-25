// @ts-nocheck
// ★ V48 builder D — THE NIGHT HIGHWAY from an overpass: three lanes of holiday traffic, a river of red tail lamps bending right through snowy
//   firs and climbing the far hill, the other carriageway's white lamps beyond the median, and close on the right the green roadside sign
//   on its two steel posts, TRAVEL printed, its electronic insert lighting +21% on the word.
//   Local: the camera's overpass at d 0; d metres ahead = −z; o = metres right of the road's reference line.
import React, { useMemo } from "react";
import * as THREE from "three";
import { rnd } from "./kit";
import { bevelBox } from "./mx";
import { T, TN, B, D48Redraw, boxG, cylG } from "./d48_pbr";
import { Air, mixMat, gridGeo, Ground, SkyDome, Firs, Glows, Pools, Spot, inst, M4, merge, roadKit, fbmT, snowMat, paintMat, lift } from "./d48_land";
import { Fleet, carMats, carGeo, PAINTS, LEN } from "./d48_car";
import { Snow } from "./d48_snow";
import { greenTex, say, ledOff, ledOn, LedFace } from "./d48_sign";

const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const HC = (d) => ({ x: d <= 0 ? 0 : d * d / 1150 - 62 * ss(150, 400, d), y: 40 * Math.pow(ss(40, 420, d), 1.15) });
export const R = roadKit(HC);
const LANES = [-10.25, -6.55, -2.85], OPP = [-19.6, -23.3, -27];
export const SIGN = { d: 18, o: 4.7, w: 5.0, h: 3.7, y: 5.05 };
const FOG = "#0B2A55";
const V = 0.17;   // metres a frame: heavy traffic, still moving

export const build = () => {
  const cars = [], kinds = ["sedan", "suv", "suv", "sedan", "pickup", "van", "suv", "sedan"];
  LANES.forEach((o, l) => { let d = [9.5, 13.5, 14.2][l], n = 0; while (d < 345) { const semi = (l === 2 && n === 7) || (l === 1 && n === 13) || (l === 2 && n === 17), k = semi ? "semi" : l === 2 && n === 0 ? "sedan" : l === 1 && n === 0 ? "suv" : kinds[Math.floor(rnd(l * 91 + n * 17) * 8)]; const L = LEN[k]; cars.push({ k, o: o + 0.25 * (rnd(l + n * 5) - 0.5), d: d + L / 2, dir: 1, hi: d < 48, c: semi ? ["#1D3B66", "#D9DEE5", "#5B1A22"][l] : PAINTS[Math.floor(rnd(l * 37 + n * 7 + 3) * PAINTS.length)], snow: rnd(n * 3 + l) > 0.25 }); d += L + 4.6 + 4.2 * rnd(l * 13 + n * 3); n++; } });
  OPP.forEach((o, l) => { let d = 30 + l * 9, n = 0; while (d < 330) { const k = kinds[Math.floor(rnd(l * 71 + n * 23 + 5) * 8)]; cars.push({ k, o, d, dir: -1, hi: false, c: PAINTS[Math.floor(rnd(l * 3 + n * 11) * PAINTS.length)] }); d += 15 + 22 * rnd(l * 7 + n * 19); n++; } });
  cars.forEach((c) => { if (!c.hi && c.d > 105) c.hi = 0; });   // far cars: a light model (never swapped)
  return cars;
};
const roadSnow = (o) => { let s = 0.95; for (const l of [...LANES, ...OPP]) { const q = Math.abs(o - l); if (q < 1.85) s = Math.min(s, q > 1.35 ? 0.2 + (q - 1.35) * 0.55 : Math.abs(q - 0.8) < 0.42 ? 0.08 : 0.27); } if (o > -1 && o < 2.6) s = Math.min(s, 0.3 + (o + 1) * 0.24); if (o < -12.1 && o > -17.7) s = Math.max(0.3, Math.min(s, 0.3 + Math.min(-12.1 - o, o + 17.7) * 0.4)); return s; };
const landY = (o, d) => {
  const n = fbmT(o / 9 + 50, d / 9 + 50, 512, 5, 4) - 0.5, m = fbmT(o / 1.7 + 90, d / 1.7 + 90, 512, 6, 3) - 0.5;
  if (o > 2) { const q = o - 2; return -0.12 + 1.0 * ss(0, 1.5, q) * (1 - 0.45 * ss(1.8, 4.5, q)) + 0.3 * Math.max(0, q - 5) * (1 + 0.5 * n) + 0.42 * m * ss(0.2, 2, q) + 1.6 * n * ss(3, 12, q); }
  if (o < -29) { const q = -29 - o; return -0.12 + 0.9 * ss(0, 1.6, q) * (1 - 0.5 * ss(2, 5, q)) + 0.17 * Math.max(0, q - 5) * (1 + n) + 0.42 * m * ss(0.2, 2, q) + 1.8 * n * ss(3, 14, q); }
  const q = Math.min(-13 - o, o + 17); return -0.1 + 0.75 * ss(0, 1.4, q) + 0.35 * m;
};
const band = (os, d0, d1, step) => gridGeo(os.length - 1, Math.ceil((d1 - d0) / step), (i, j) => { const d = d0 + j * step, o = os[i]; return { p: R.at(d, o, landY(o, d)), uv: [o, d], s: 1 }; });
const rng = (a, b, n, p = 1) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * Math.pow(i / n, p));

const Land = () => {
  const G = useMemo(() => {
    const asphalt = mixMat("asphalt_02", 3.2, "asphalt_snow", 3.5, { color: "#6F7A8A", wet: 0.35, nk: 0.09 }), snow = mixMat("forrest_ground_01", 3, "snow_02", 2.6, { nk: 0.07, snow: "#F2F6FC" });
    const paint = paintMat("#F2F4F6");
    const near = R.ribbon(-14, 90, 1, -12.8, 2.9, 46, 0, roadSnow), far = R.ribbon(90, 410, 4, -12.8, 2.9, 32, 0, roadSnow), opp = R.ribbon(-14, 410, 4, -30, -17, 32, 0, roadSnow);
    return { asphalt, snow, paint, road: [near, far, opp],
      land: [band(rng(2.0, 34, 60, 1.35), -14, 100, 0.8), band(rng(2.0, 34, 24, 1.35), 100, 412, 4), band(rng(34, 190, 22, 1.4), -14, 412, 6), band(rng(-190, -29.0, 40, 0.6), -14, 412, 5), band(rng(-17.2, -12.6, 10), -14, 412, 2)],
      marks: [R.dashes(-10, 300, -8.4, 0.13, 3, 12, lift), R.dashes(-10, 300, -4.7, 0.13, 3, 12, lift), R.dashes(-10, 300, -1.0, 0.13, 40, 40, lift), R.dashes(-10, 300, -12.1, 0.13, 40, 40, lift)] };
  }, []);
  return (<group>{G.road.map((g, i) => <Ground key={i} geo={g} mat={G.asphalt} />)}{G.land.map((g, i) => <Ground key={"l" + i} geo={g} mat={G.snow} />)}{G.marks.map((g, i) => <Ground key={"m" + i} geo={g} mat={G.paint} />)}</group>);
};
// the W-beam guard rail on its posts, the median lamp standards with their arms and heads
const Furniture = () => {
  const objs = useMemo(() => {
    const steel = T("Metal009", 0.8, { color: "#AEB8C4", rough: 0.55, metal: 0.75 }), dark = TN("Metal009", 0.8, "#59636F", { rough: 0.6, metal: 0.6 }), snow = snowMat(1.2);
    const W = [[0, -0.155], [0.05, -0.12], [0.085, -0.085], [0.05, -0.05], [0.005, -0.015], [0.005, 0.015], [0.05, 0.05], [0.085, 0.085], [0.05, 0.12], [0, 0.155]];
    const rail = (o, sd, d0, d1) => gridGeo(W.length - 1, Math.ceil((d1 - d0) / 4), (i, j) => { const d = d0 + j * 4; return { p: R.at(d, o - sd * W[i][0], 0.68 + W[i][1]), uv: [d, i * 0.05] }; });
    const out = [], m2 = steel.clone(); m2.side = THREE.DoubleSide;
    for (const [o, s] of [[2.25, 1], [-13.0, -1], [-16.8, 1]]) { const me = new THREE.Mesh(rail(o, s, -10, 230), m2); me.frustumCulled = false; out.push(me); const ms = [], sn = []; for (let d = -9; d < 230; d += 2) { ms.push(R.M(d, o + s * 0.12, 0.38)); sn.push(R.M(d + 1, o, 0.845)); } out.push(inst(boxG(0.1, 0.86, 0.14), dark, ms), inst(bevelBox(0.12, 0.05, 2.0, 0.022), snow, sn, { noShadow: true })); }
    const po = [], ar = [], hd = [], le = [], bs = []; for (let d = 34; d < 400; d += 38) for (const s of [1, -1]) { if (s === 1) { po.push(R.M(d, -14.9, 5.2)); bs.push(R.M(d, -14.9, 0.4)); } ar.push(R.M(d, -14.9 + s * 1.25, 10.25)); hd.push(R.M(d, -14.9 + s * 2.6, 10.27)); le.push(R.M(d, -14.9 + s * 2.62, 10.205)); }
    const lens = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.1, 1.65) });
    const lm = inst(boxG(0.6, 0.02, 0.24), lens, le, { noShadow: true });
    out.push(inst(cylG(0.11, 0.07, 10.4, 16), steel, po), inst(boxG(2.5, 0.07, 0.07), steel, ar), inst(bevelBox(0.8, 0.1, 0.34, 0.04), dark, hd), lm, inst(cylG(0.32, 0.32, 0.9, 20), T("concrete_floor_worn_001", 1), bs), inst(bevelBox(0.78, 0.07, 0.32, 0.03), snow, hd.map((m) => m.clone().multiply(M4([0, 0.07, 0]))), { noShadow: true }));
    return out;
  }, []);
  return <group>{objs.map((o, i) => <primitive key={i} object={o} />)}</group>;
};
const signTex = () => greenTex("d48_travel", 2048, 1516, (c, w) => { say(c, "TRAVEL", w / 2, 330, 300, { track: 0.03, maxW: 1640 }); });
const offT = () => ledOff("d48_hw_off", 2048, 960, 16), onT = () => ledOn("d48_hw_on", 2048, 960, 16, (c, w, h, col) => { say(c, "+21%", w / 2, h / 2, 640, { color: col, maxW: 1820 }); });
const Sign = ({ k }) => {
  const m = useMemo(() => { const t = signTex(); return { green: new THREE.MeshStandardMaterial({ map: t, emissive: "#FFFFFF", emissiveMap: t, emissiveIntensity: 0.34, roughness: 0.42 }), alu: T("Metal009", 1, { color: "#B7C0CB", rough: 0.6, metal: 0.7 }), post: T("Metal009", 0.6, { color: "#98A3AF", rough: 0.7, metal: 0.6 }), snow: snowMat(0.9), dark: TN("Metal009", 0.7, "#1B2027", { rough: 0.6, metal: 0.4 }) }; }, []);
  const { w, h, y } = SIGN, P = R.pose(SIGN.d, SIGN.o), foot = 0.2;
  const cap = useMemo(() => { const g = new THREE.BoxGeometry(w + 0.06, 0.14, 0.2, 60, 3, 4), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) { const x = p.getX(i); p.setY(i, 0.02 + 0.07 * (0.7 + 0.5 * fbmT(x * 1.3 + 30, 3, 256, 2, 3)) * Math.min(1, (w / 2 + 0.03 - Math.abs(x)) / 0.12) * (1 - Math.pow(Math.abs(p.getZ(i)) / 0.13, 3) * 0.6)); } g.computeVertexNormals(); return g; }, []);
  return (
    <group position={P.p} rotation={[0, -0.02, 0]}>
      {/* the W-section posts standing in the snow bank */}
      {[-1.45, 1.45].map((x) => { const top = y - h / 2 + 0.05, c = (top + foot) / 2, L = top - foot; return (<group key={x}><B p={[x, c, -0.24]} s={[0.018, L, 0.2]} m={m.post} /><B p={[x, c, -0.14]} s={[0.17, L, 0.016]} m={m.post} /><B p={[x, c, -0.34]} s={[0.17, L, 0.016]} m={m.post} /></group>); })}
      {[-1.4, 0, 1.4].map((dy) => <B key={dy} p={[0, y + dy, -0.085]} s={[w - 0.3, 0.09, 0.09]} m={m.alu} />)}
      <B p={[0, y, -0.02]} s={[w, h, 0.036]} m={m.alu} />
      <mesh position={[0, y, 0.004]} material={m.green} userData={{ noShadow: true }}><planeGeometry args={[w, h]} /></mesh>
      {/* the electronic insert: its housing stands 7 cm proud of the green, the face inside its frame */}
      <mesh position={[0, y - 0.56, 0.045]} geometry={bevelBox(4.5, 2.14, 0.08, 0.03)} material={m.dark} />
      <group position={[0, y - 0.56, 0.092]}><LedFace w={4.27} h={2.0} off={offT()} pages={[{ tex: onT(), k }]} gain={2.3} /></group>
      <mesh position={[0, y + h / 2 + 0.05, -0.02]} geometry={cap} material={m.snow} />
      {/* two sign lamps on their arms under the panel */}
      {[-1.3, 1.3].map((x) => (<group key={x}><B p={[x, y - h / 2 - 0.05, 0.36]} s={[0.05, 0.05, 0.85]} m={m.post} /><mesh position={[x, y - h / 2 + 0.0, 0.82]} rotation={[-0.5, 0, 0]} geometry={bevelBox(0.62, 0.09, 0.2, 0.03)} material={m.dark} /><mesh position={[x, y - h / 2 + 0.052, 0.8]} rotation={[-0.5, 0, 0]} userData={{ noShadow: true }}><boxGeometry args={[0.54, 0.012, 0.13]} /><meshBasicMaterial color={[1.8, 1.75, 1.6]} /></mesh></group>))}
    </group>
  );
};
const Traffic = ({ f }) => {
  const cars = useMemo(build, []), mats = useMemo(() => carMats(true, snowMat(1.4)), []);
  const D = (c) => c.d + c.dir * V * (c.dir > 0 ? 1 : 1.6) * f;
  const P = cars.map((c) => { const p = R.pose(D(c), c.o, 0.004); return c.dir > 0 ? { ...p, roll: V * f } : { p: p.p, ry: p.ry + Math.PI, rx: -p.rx, roll: V * f }; });
  const lamps = [], pools = [], red = new THREE.Color(0.55, 0.035, 0.02), white = new THREE.Color(0.3, 0.28, 0.24), v = new THREE.Vector3();
  cars.forEach((c, i) => {
    const G = carGeo(c.k, !!c.hi), M = M4(P[i].p, [P[i].rx, P[i].ry, 0]), zt = (c.k === "semi" ? 10.1 : G.L / 2 + 0.03), zn = -(c.k === "semi" ? 9.0 : G.L / 2 - 0.1);
    for (const s of [1, -1]) {
      if (c.dir > 0) { v.set(s * G.tailX, G.tailY, zt).applyMatrix4(M); lamps.push({ p: [v.x, v.y, v.z], s: 1.35, c: [1.5, 0.1, 0.05] }); }
      else { v.set(s * 0.68, 0.75, zn - 0.15).applyMatrix4(M); lamps.push({ p: [v.x, v.y, v.z], s: 1.7, c: [1.0, 0.95, 0.86] }); }
    }
    pools.push({ m: M.clone().multiply(M4([0, 0.02, zt], [0, 0, 0], [2.5, 1, 5.5])), c: c.dir > 0 ? red : new THREE.Color(0, 0, 0) });
    pools.push({ m: M.clone().multiply(M4([0, 0.022, zn], [0, Math.PI, 0], [3.0, 1, 13])), c: white });
  });
  for (let d = 34; d < 400; d += 38) for (const s of [1, -1]) lamps.push({ p: R.at(d, -14.9 + s * 2.62, 10.15), s: 3.4, c: [1.0, 0.8, 0.52] });
  return (<><Fleet cars={cars} pose={(i) => P[i]} mats={mats} /><Pools list={pools} /><Glows lamps={lamps} fog={0.0035} /></>);
};
const Woods = () => {
  const L = useMemo(() => {
    const near = [], mid = [], far = [];
    for (let i = 0; i < 620; i++) { const right = rnd(i * 5) > 0.34, d = 4 + 400 * Math.pow(rnd(i * 5 + 1), 0.9), o = right ? 9.5 + 70 * Math.pow(rnd(i * 5 + 2), 1.5) : -37 - 80 * Math.pow(rnd(i * 5 + 2), 1.5); const h = 7 + 9 * rnd(i * 5 + 3); if (right && d < 26 && o < 13) continue; (d < 50 && right ? near : d < 110 ? mid : far).push({ p: R.at(d, o, landY(o, d) - 0.25), h, w: 0.92 + 0.3 * rnd(i + 8) }); }
    return { near, mid, far };
  }, []);
  return (<><Firs list={L.near} whorls={34} per={12} tint="#DDE6F0" /><Firs list={L.mid} whorls={19} per={9} tint="#D8E2EE" /><Firs list={L.far} whorls={11} per={6} tint="#D8E2EE" cast={false} /></>);
};
export const HighwaySet = ({ f, on, k }) => (
  <group>
    <D48Redraw />
    <Air on={on} density={0.0052} color={FOG} env={0.17} />
    <SkyDome id="hw" top="#03102A" mid="#0A2A58" foot={FOG} cloud="#27466F" cloudA={0.55} stars={0} glow={[0.75, 0.35, "#8A6A52", 0.4]} />
    <Land /><Furniture /><Woods />
    <Traffic f={f} />
    <Sign k={k} />
    <Snow f={f} box={{ c: [4, 8, -24], s: [44, 22, 52] }} n={14000} size={0.062} opacity={0.95} fog={0.016} />
    {/* the median lamps' light on the near road, and the sign's own lamps */}
    {[34, 72].map((d) => <Spot key={d} position={R.at(d, -12.3, 10.1)} target={R.at(d, -7, 0)} color="#FFCF94" intensity={260} distance={34} angle={1.05} penumbra={0.9} decay={1.7} />)}
    <Spot position={R.at(8, -4, 10.5)} target={R.at(14, -3, 0)} color="#FFCF94" intensity={190} distance={34} angle={0.95} penumbra={1} decay={1.7} />
    <Spot position={[SIGN.o, 1.6, -SIGN.d + 3.4]} target={[SIGN.o, SIGN.y, -SIGN.d]} color="#FFF1D8" intensity={30} distance={12} angle={0.9} penumbra={0.9} decay={1.6} />
  </group>
);
