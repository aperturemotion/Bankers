// @ts-nocheck
// ★ V48 builder D — THE DAY INTERSTATE (nothing of the night highway): a dead-straight eight-lane road between snow fields and rolling hills
//   under a pale winter sky, packed both ways, a concrete barrier down the middle, a steel truss gantry over the outbound lanes with its
//   electronic message board: HOLIDAY TRAFFIC until the word, then 121 MILLION / TRAVELERS. A farm, a power line, a REST AREA sign.
//   Revision 1 (builder E): the far trucks and the depth order of the far cars are in e48r_truck.tsx; the sign's print is its board's own face.
//   Local: d metres ahead = −z; o = metres right of the outbound carriageway's centre (its middle lane line).
import React, { useMemo } from "react";
import * as THREE from "three";
import { rnd } from "./kit";
import { bevelBox } from "./mx";
import { T, TN, B, Cyl, D48Redraw, boxG, cylG } from "./d48_pbr";
import { Air, mixMat, gridGeo, Ground, SkyDome, Firs, Pools, inst, M4, merge, roadKit, fbmT, snowMat, paintMat, lift } from "./d48_land";
import { Fleet, carMats, carGeo, PAINTS, LEN } from "./d48_car";
import { greenTex, say, ledOff, ledOn, LedFace } from "./d48_sign";
import { Trucks, layerMats } from "./e48r_truck";

const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const IC = (d) => ({ x: -46 * ss(110, 430, d), y: 33 * Math.pow(ss(75, 430, d), 1.1) });
const R = roadKit(IC);
const OUT = [-5.55, -1.85, 1.85, 5.55], IN = [-15.65, -19.35, -23.05, -26.75];
export const GAN = { d: 40, y: 7.05, w: 8.0, h: 2.86 };
const FOG = "#8DA8CA", V = 0.13;

export const build = () => {
  const cars = [], kinds = ["sedan", "suv", "hatch", "wagon", "pickup", "van", "suv", "sedan"];
  const fill = (L, dir, sd) => L.forEach((o, l) => { let d = -12 + 5 * rnd(l * 3 + sd), n = 0; while (d < 372) { const semi = rnd(l * 11 + n * 29 + sd) < 0.055 && d > 58, k = semi ? "semi" : kinds[Math.floor(rnd(l * 91 + n * 17 + sd) * 8)], len = LEN[k]; cars.push({ k, o: o + 0.3 * (rnd(l + n * 5 + sd) - 0.5), d: d + len / 2, dir, hi: dir > 0 ? d < 62 : d > 36 && d < 84 && l < 2, c: semi ? ["#1D3B66", "#D9DEE5", "#5B1A22", "#23456F"][l] : PAINTS[Math.floor(rnd(l * 37 + n * 7 + 3 + sd) * PAINTS.length)], snow: rnd(n * 3 + l + sd) > 0.62 }); d += len + 3.6 + 5.2 * rnd(l * 13 + n * 3 + sd); n++; } });
  fill(OUT, 1, 0); fill(IN, -1, 400);
  // the cars that come close to the camera get the close-up model, their own plate and paint; every few carry a tree or a roof box
  const near = ["#C6CDD6", "#8C1C24", "#15181D", "#1E4378", "#F0F2F4", "#3E5446", "#6A737F", "#27566F", "#B9BEC4", "#5A2530", "#D8D2C4", "#2C3036"], loads = ["tree", null, "box", null, "tree", null]; let n = 0, r = 0;
  cars.filter((c) => c.dir > 0 && c.k !== "semi" && c.d < 50 && c.d > -4).sort((a, b) => a.d - b.d).forEach((c) => { c.hi = 2; c.c = near[(n * 5) % near.length]; c.plate = n; if (["suv", "wagon", "hatch", "van"].includes(c.k)) c.load = loads[r++ % loads.length]; if (c.load) c.snow = false; n++; });
  cars.forEach((c) => { if (c.hi !== 2) c.hi = c.d > (c.dir > 0 ? 82 : 66) || c.d < -4 ? 0 : false; });   // far cars: a light model (never swapped)
  return cars;
};
const roadSnow = (o) => { let s = 0.92; for (const l of [...OUT, ...IN]) { const q = Math.abs(o - l); if (q < 1.86) s = Math.min(s, q > 1.45 ? 0.1 + (q - 1.45) * 0.4 : 0.06); } if (o > 7.3) s = Math.min(s, 0.12 + (o - 7.3) * 0.2); if (o < -28.5) s = Math.min(s, 0.12 + (-28.5 - o) * 0.2); if (o < -7.3 && o > -13.8) s = Math.min(s, 0.16 + 0.36 * ss(1.2, 0.2, Math.abs(o + 10.55))); return s; };
const landY = (o, d) => {
  const q = o > 0 ? o - 11.2 : -31.6 - o, n = fbmT(o / 60 + 70, d / 60 + 70, 512, 15, 4) - 0.5, m = fbmT(o / 2.2 + 90, d / 2.2 + 90, 512, 16, 3) - 0.5;
  // plowed berm, a shallow ditch, then open fields rolling up into hills
  return -0.12 + 0.75 * ss(0, 1.3, q) * (1 - 1.3 * ss(1.6, 5, q)) + 0.36 * m * ss(0.2, 2, q) * (1 - 0.6 * ss(6, 20, q)) + 0.055 * Math.max(0, q - 14) + 26 * n * ss(8, 90, q) + 24 * ss(60, 200, q);
};
const band = (os, d0, d1, step) => gridGeo(os.length - 1, Math.ceil((d1 - d0) / step), (i, j) => { const d = d0 + j * step, o = os[i]; return { p: R.at(d, o, landY(o, d)), uv: [o, d], s: 0.98 - 0.3 * ss(0.56, 0.7, fbmT(o / 14 + 20, d / 14 + 20, 512, 31, 3)) * ss(5, 12, Math.abs(o + 10) - 21) }; });
const rng = (a, b, n, p = 1) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * Math.pow(i / n, p));

const Land = () => {
  const G = useMemo(() => {
    const asphalt = mixMat("clean_asphalt", 3.4, "snow_02", 2.8, { color: "#B4BECB", wet: 0.55, nk: 0.1, snow: "#D9E2EC" }), snow = mixMat("withered_grass", 2.4, "snow_02", 3.4, { nk: 0.05, snow: "#F0F5FC", color: "#B8AE98" });
    const paint = paintMat("#FFFFFF"), yellow = paintMat("#E8B93C"), conc = T("concrete_floor_worn_001", 1.6, { color: "#C9CED4" });
    // the Jersey barrier: one profile swept down the median
    const J = [[-0.31, 0], [-0.31, 0.08], [-0.17, 0.3], [-0.09, 0.95], [0.09, 0.95], [0.17, 0.3], [0.31, 0.08], [0.31, 0]];
    const jb = gridGeo(7, 110, (i, j) => { const d = -14 + j * 4; return { p: R.at(d, -10.55 + J[i][0], J[i][1]), uv: [d, i * 0.35] }; });
    const js = gridGeo(4, 220, (i, j) => { const d = -14 + j * 2, k = [[-0.1, 0.945], [-0.07, 1.0], [0, 1.03], [0.07, 1.0], [0.1, 0.945]][i]; return { p: R.at(d, -10.55 + k[0], k[1] + 0.02 * (rnd(j) - 0.5)), uv: [k[0], d], s: 1 }; });
    return { asphalt, snow, paint, yellow, conc, jb, js, road: [R.ribbon(-14, 90, 2, -10.7, 11.6, 48, 0, roadSnow), R.ribbon(90, 426, 4, -10.7, 11.6, 48, 0, roadSnow), R.ribbon(-14, 426, 4, -32, -10.4, 48, 0, roadSnow)],
      land: [band(rng(11, 60, 50, 1.6), -14, 120, 1.5), band(rng(11, 60, 26, 1.6), 120, 426, 4), band(rng(60, 330, 34, 1.3), -14, 426, 8), band(rng(-90, -31.4, 34, 0.6), -14, 426, 4), band(rng(-330, -90, 30, 0.8), -14, 426, 8)],
      marks: [...[-3.7, 0, 3.7, -17.5, -21.2, -24.9].map((o) => R.dashes(-12, 330, o, 0.15, 3, 12, lift)), R.dashes(-12, 330, 7.45, 0.15, 40, 40, lift), R.dashes(-12, 330, -28.65, 0.15, 40, 40, lift)], yel: [R.dashes(-12, 330, -7.45, 0.15, 40, 40, lift), R.dashes(-12, 330, -13.75, 0.15, 40, 40, lift)] };
  }, []);
  return (<group>{G.road.map((g, i) => <Ground key={i} geo={g} mat={G.asphalt} />)}{G.land.map((g, i) => <Ground key={"l" + i} geo={g} mat={G.snow} />)}{G.marks.map((g, i) => <Ground key={"m" + i} geo={g} mat={G.paint} />)}{G.yel.map((g, i) => <Ground key={"y" + i} geo={g} mat={G.yellow} />)}
    <mesh geometry={G.jb} material={G.conc} frustumCulled={false} /><Ground geo={G.js} mat={G.snow} /></group>);
};
const tube = (a, b, r, seg = 10) => { const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b).sub(A), L = D.length(), g = new THREE.CylinderGeometry(r, r, L, seg, 1); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * r * 6.3, uv.getY(i) * L); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize())); g.translate(...A.addScaledVector(D, L / 2).toArray()); return g; };
const PX = 2048, PY = 732;
const offT = () => ledOff("d48_is_off", PX, PY, 16);
const pageA = () => ledOn("d48_is_a", PX, PY, 16, (c, w, h, col) => { say(c, "HOLIDAY", w / 2, h * 0.29, 176, { color: col, w: 700, track: 0.02 }); say(c, "TRAFFIC", w / 2, h * 0.72, 176, { color: col, w: 700, track: 0.02 }); });
const pageB = () => ledOn("d48_is_b", PX, PY, 16, (c, w, h, col) => { say(c, "121 MILLION", w / 2, h * 0.32, 262, { color: col, w: 800, maxW: w * 0.95 }); say(c, "TRAVELERS", w / 2, h * 0.765, 150, { color: col, w: 700, track: 0.04 }); });
const Gantry = ({ a, b }) => {
  const m = useMemo(() => ({ steel: T("Metal009", 0.8, { color: "#B9C2CC", rough: 0.55, metal: 0.7 }), dark: TN("Metal009", 0.8, "#23282F", { rough: 0.55, metal: 0.4 }), black: TN("Metal009", 0.8, "#0E1115", { rough: 0.6, metal: 0.3 }), conc: T("concrete_floor_worn_001", 1.4, { color: "#C2C8CF" }), grate: T("DiamondPlate008A", 0.6, { color: "#AEB6C0", metal: 0.6, rough: 0.6 }), snow: snowMat(1.3) }), []);
  const G = useMemo(() => {
    const x0 = -10.55, x1 = 12.6, y0 = 6.25, y1 = 7.85, z0 = -2.6, z1 = -1.2, gs = [], n = 14;
    for (const y of [y0, y1]) for (const z of [z0, z1]) gs.push(tube([x0, y, z], [x1, y, z], 0.085, 14));
    for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n, xn = x0 + ((x1 - x0) * (i + 1)) / n; for (const z of [z0, z1]) { gs.push(tube([x, y0, z], [x, y1, z], 0.045)); if (i < n) gs.push(tube(i % 2 ? [x, y0, z] : [x, y1, z], i % 2 ? [xn, y1, z] : [xn, y0, z], 0.04)); } for (const y of [y0, y1]) { gs.push(tube([x, y, z0], [x, y, z1], 0.04)); if (i < n) gs.push(tube([x, y, i % 2 ? z0 : z1], [xn, y, i % 2 ? z1 : z0], 0.032)); } }
    for (const x of [x0, x1]) for (const z of [z0, z1]) gs.push(tube([x, x === x0 ? 1.0 : 0.3, z], [x, 8.15, z], 0.16, 20));
    for (const x of [x0, x1]) for (const y of [2.4, 4.4]) gs.push(tube([x, y, z0], [x, y, z1], 0.06), tube([x, y, z0], [x, y + 1.9, z1], 0.045));
    // hangers to the board, the service catwalk's rail
    for (const x of [-3.4, -1.1, 1.1, 3.4]) for (const y of [y0, y1]) gs.push(tube([x, y, z1], [x, y, -0.9], 0.05));
    for (let x = -4; x <= 4.01; x += 1.0) gs.push(tube([x, 5.5, 0.55], [x, 5.5, -1.2], 0.03));
    return { g: merge(gs) };
  }, []);
  return (
    <group position={[0, 0, -GAN.d]}>
      <mesh geometry={G.g} material={m.steel} />
      <mesh position={[-10.55, 0.55, -1.9]} geometry={bevelBox(1.0, 1.15, 2.6, 0.06)} material={m.conc} /><mesh position={[12.6, 0.2, -1.9]} geometry={bevelBox(1.3, 0.9, 2.8, 0.06)} material={m.conc} />
      {/* the message board: a weatherproof cabinet, its black face inside a visor frame, vents and a door on its side */}
      <mesh position={[0, GAN.y, -0.48]} geometry={bevelBox(GAN.w + 0.24, GAN.h + 0.24, 0.92, 0.05)} material={m.dark} />
      <B p={[0, GAN.y, -0.012]} s={[GAN.w, GAN.h, 0.02]} m={m.black} />
      <group position={[0, GAN.y, 0.006]}><LedFace w={GAN.w - 0.2} h={(GAN.w - 0.2) * PY / PX} off={offT()} pages={[{ tex: pageA(), k: a }, { tex: pageB(), k: b }]} gain={2.1} /></group>
      <B p={[0, GAN.y + GAN.h / 2 + 0.06, 0.12]} s={[GAN.w + 0.24, 0.05, 0.3]} m={m.dark} />{[-1, 1].map((s) => <B key={s} p={[s * (GAN.w / 2 + 0.09), GAN.y, 0.07]} s={[0.05, GAN.h + 0.16, 0.2]} m={m.dark} />)}
      <mesh position={[0, GAN.y + GAN.h / 2 + 0.17, -0.3]} geometry={bevelBox(GAN.w + 0.16, 0.13, 1.05, 0.055)} material={m.snow} userData={{ noShadow: true }} />
      <B p={[0, 5.47, -0.4]} s={[8.3, 0.03, 0.75]} m={m.grate} />
      <mesh position={[1, 7.96, -1.2]} geometry={bevelBox(22.6, 0.07, 0.17, 0.03)} material={m.snow} userData={{ noShadow: true }} /><mesh position={[1, 7.96, -2.6]} geometry={bevelBox(22.6, 0.07, 0.17, 0.03)} material={m.snow} userData={{ noShadow: true }} />
    </group>
  );
};
// the farm on the right-hand rise, the power line, the REST AREA sign on the verge
const Farm = () => {
  const m = useMemo(() => ({ wall: T("white_planks_clean", 2.2, { color: "#7F2F2B" }), trim: T("white_planks_clean", 1.5, { color: "#E8ECF0" }), stone: T("concrete_block_wall", 1.6, { color: "#A9AFB6" }), snow: snowMat(2.4), silo: TN("box_profile_metal_sheet", 1.6, "#B4BECA", { metal: 0.3, rough: 0.6 }), wood: T("bark_brown_02", 1, { color: "#8A7F74" }), dark: TN("Metal009", 0.8, "#2A3038", { rough: 0.7 }) }), []);
  const G = useMemo(() => { const gable = (w, h, hr, L) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(w * 0.3, h + hr * 0.62); s.lineTo(0, h + hr); s.lineTo(-w * 0.3, h + hr * 0.62); s.lineTo(-w / 2, h); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: L, bevelEnabled: false }); }; const wires = [], P = []; for (let d = -10; d < 400; d += 44) P.push(d);
    for (let i = 0; i + 1 < P.length; i++) for (const x of [-1.0, 0, 1.0]) { const pa = R.at(P[i], 29 + x, landY(29, P[i]) + 9.45), pb = R.at(P[i + 1], 29 + x, landY(29, P[i + 1]) + 9.45), pts = []; for (let k = 0; k <= 10; k++) { const t = k / 10; pts.push(new THREE.Vector3(pa[0] + (pb[0] - pa[0]) * t, pa[1] + (pb[1] - pa[1]) * t - 1.1 * 4 * t * (1 - t), pa[2] + (pb[2] - pa[2]) * t)); } wires.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, Math.max(0.022, 0.00024 * (P[i] + 45)), 5)); }
    return { barn: gable(11, 5, 4.6, 17), P, wires: merge(wires) }; }, []);
  const roof = [[5.5, 5, 3.3, 7.85], [3.3, 7.85, 0, 9.6]], fd = 222, fo = 48 /* its nearest wall 4 m behind the power line, so no wire runs into it */, fy = Math.min(landY(34, 210), landY(39, 207), landY(44, 205)) - 0.25 /* sits by the ground at its front */, F = R.at(fd, fo, fy);
  // REST AREA: the print is the board's own face (nothing laid on it, so nothing to flicker), 27 m past the gantry, seen whole UNDER its truss
  const rs = R.at(67, 13.2, 0), rl = useMemo(() => { const w = 3.4, h = 2.1, r = 0.16, q = new THREE.Shape(); q.absarc(w / 2 - r, h / 2 - r, r, 0, Math.PI / 2); q.absarc(-w / 2 + r, h / 2 - r, r, Math.PI / 2, Math.PI); q.absarc(-w / 2 + r, -h / 2 + r, r, Math.PI, 1.5 * Math.PI); q.absarc(w / 2 - r, -h / 2 + r, r, 1.5 * Math.PI, 2 * Math.PI); const g = new THREE.ExtrudeGeometry(q, { depth: 0.06, bevelEnabled: false, curveSegments: 10 }), uv = g.attributes.uv, P = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, P.getX(i) / w + 0.5, P.getY(i) / h + 0.5); return g; }, []);
  const rt = useMemo(() => new THREE.MeshStandardMaterial({ map: canvasT(), roughness: 0.5 }), []);
  return (
    <group>
      <group position={F} rotation={[0, -0.35, 0]}>
        <mesh geometry={G.barn} material={m.wall} /><B p={[0, -0.9, 8.5]} s={[11.2, 3.2, 17.2]} m={m.stone} />
        {roof.map(([x0, y0, x1, y1], i) => [1, -1].map((s) => { const L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0); return <mesh key={i + "" + s} position={[(s * (x0 + x1)) / 2, (y0 + y1) / 2 + 0.16, 8.5]} rotation={[0, 0, s * (a - Math.PI)]} geometry={bevelBox(L + 0.3, 0.26, 18, 0.08)} material={m.snow} />; }))}
        <B p={[0, 2.1, 17.1]} s={[4.4, 4.2, 0.3]} m={m.trim} /><B p={[0, 2.1, 17.3]} s={[3.8, 3.7, 0.3]} m={m.wall} /><B p={[0, 2.1, 17.5]} s={[0.24, 3.8, 0.3]} m={m.trim} />{[1, -1].map((q) => <B key={q} p={[q * 0.95, 2.1, 17.5]} s={[0.2, 4.0, 0.3]} r={[0, 0, q * 0.42]} m={m.trim} />)}<B p={[0, 6.7, 17.1]} s={[1.6, 1.8, 0.3]} m={m.trim} /><B p={[0, 6.7, 17.3]} s={[1.2, 1.4, 0.3]} m={m.dark} />
        <Cyl p={[-9, 5, 5]} r0={2.5} h={15} m={m.silo} /><mesh position={[-9, 12.4, 5]} material={m.snow}><sphereGeometry args={[2.56, 40, 20, 0, 6.3, 0, 1.57]} /></mesh>
      </group>
      {G.P.map((d) => { const p = R.at(d, 29, landY(29, d)); return <group key={d} position={p}><Cyl p={[0, 4.7, 0]} r0={0.17} r1={0.12} h={10.4} m={m.wood} seg={16} /><B p={[0, 9.15, 0]} s={[2.4, 0.14, 0.12]} m={m.wood} />{[-1, 0, 1].map((x) => <Cyl key={x} p={[x, 9.33, 0]} r0={0.05} h={0.2} m={m.dark} seg={12} />)}</group>; })}
      <mesh geometry={G.wires} material={m.dark} frustumCulled={false} userData={{ noShadow: true }} />
      <group position={rs}><mesh position={[0, 2.05, 0]} geometry={rl} material={[rt, m.silo]} />{[-1.05, 1.05].map((x) => <B key={x} p={[x, 1.4, -0.32]} s={[0.16, 3.2, 0.16]} m={m.wood} />)}{[1.35, 2.75].map((y) => <B key={y} p={[0, y, -0.14]} s={[2.9, 0.12, 0.12]} m={m.silo} />)}</group>
    </group>
  );
};
const canvasT = () => greenTex("e48r_rest", 1024, 632, (c, w, h) => { c.strokeStyle = "#F4F8F5"; c.lineWidth = 20; c.beginPath(); c.roundRect(26, 26, w - 52, h - 52, 40); c.stroke(); say(c, "REST", w / 2, h * 0.31, 192, { w: 800, track: 0.03 }); say(c, "AREA", w / 2, h * 0.7, 192, { w: 800, track: 0.03 }); });
const Traffic = ({ f }) => {
  const [cars, trucks] = useMemo(() => { const a = build(); return [a.filter((c) => c.k !== "semi"), a.filter((c) => c.k === "semi")]; }, []), snow = useMemo(() => snowMat(1.4), []), mats = useMemo(() => layerMats(carMats(false, snow, true)), []);
  const at = (c) => { const p = R.pose(c.d + c.dir * V * (c.dir > 0 ? 1 : 0.8) * f, c.o, 0.004); return c.dir > 0 ? { ...p, roll: V * f } : { p: p.p, ry: p.ry + Math.PI, rx: -p.rx, roll: 0.8 * V * f }; };
  const P = cars.map(at), Q = trucks.map(at);
  return <group><Fleet cars={cars} pose={(i) => P[i]} mats={mats} /><Trucks trucks={trucks} pose={(i) => Q[i]} snow={snow} env={mats.paint.envMap} /></group>;
};
const Woods = () => {
  const L = useMemo(() => { const a = []; let i = 0; while (a.length < 400 && i < 9000) { i++; const right = rnd(i * 5) > 0.5, d = 30 + 390 * rnd(i * 5 + 1), q = 14 + 230 * Math.pow(rnd(i * 5 + 2), 1.2), o = right ? 11 + q : -31.6 - q, k = fbmT(o / 38 + 9, d / 38 + 9, 512, 44, 3); if (k < 0.54 || (right && Math.abs(o - 29) < 3.5) || (right && d > 165 && d < 236 && o < 70)) continue; a.push({ p: R.at(d, o, landY(o, d) - 0.3), h: 7 + 8 * rnd(i * 5 + 3), w: 0.95 + 0.3 * rnd(i) }); } return a; }, []);
  return <Firs list={L} whorls={13} per={7} tint="#E4ECF4" cast={false} />;
};
export const InterstateSet = ({ f, on, a, b }) => (
  <group>
    <D48Redraw />
    <Air on={on} density={0.0043} color={FOG} env={0.62} />
    <SkyDome id="is2" top="#2B5E9E" mid="#6F9ACA" foot={FOG} cloud="#DCE7F3" cloudA={1} />
    <Land /><Gantry a={a} b={b} /><Farm /><Woods /><Traffic f={f} />
  </group>
);
