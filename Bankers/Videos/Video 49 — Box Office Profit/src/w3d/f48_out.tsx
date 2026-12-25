// @ts-nocheck
// ★ V48 builder F — THE NIGHT OUTSIDE a window: a snowed-in front garden (drifted snow, firs with snow on their boughs, a picket fence, a street lamp,
//   the neighbour's lap-sided house with a snowy roof and lit, mullioned windows) and falling snow. Real geometry, so it moves behind the panes.
import React, { useMemo } from "react";
import * as THREE from "three";
import { rnd, canvasTex, Glow } from "./kit";
import { Parts } from "./ceq_kit";
import { pbr, grain, plain } from "./f48_pbr";
import { Snow } from "./req_snow";

// a fir: tiers of drooping boughs round a trunk (instanced flattened cones), each bough carrying snow
const Firs = ({ list }) => {
  const { a, b } = useMemo(() => {
    // one bough: a main stem of needles and side twigs, flattened, along +z
    const bough = (fat, up) => { const P = new Parts(), c = (r, l, a, z) => { const q = new THREE.ConeGeometry(r * fat, l, 5, 1); q.scale(1, 1, 0.42); q.translate(0, l / 2, 0); q.rotateX(Math.PI / 2); q.rotateY(a); q.translate(0, up, z); P.geo("m", q); }; c(0.062, 1, 0, 0); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) c(0.05, 0.36 * (1 - i * 0.11), s * 0.82, 0.12 + i * 0.135); return P.build().m; };
    const g = bough(1, 0), s = bough(0.86, 0.022);
    const M = [], S = [], C = [];
    list.forEach(([x, z, h, seed]) => {
      const T = Math.round(11 + h * 1.9);
      for (let t = 0; t < T; t++) {
        const u = t / (T - 1), y = h * (0.1 + 0.88 * u), L = h * 0.29 * Math.pow(1 - u, 0.85) + 0.1, n = Math.max(6, Math.round(13 * (1 - u) + 6));
        for (let i = 0; i < n; i++) {
          const an = (i / n) * 6.283 + rnd(seed + t * 7) * 6 + (rnd(seed + t * 31 + i) - 0.5) * 0.3, dr = 0.32 + 0.22 * rnd(seed + i * 3 + t) - 0.35 * u;
          const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(dr, an, 0, "YXZ")), k = L * (0.8 + 0.35 * rnd(seed * 3 + t * 11 + i));
          const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(L * 0.8 + 0.1, L * 0.8 + 0.1, k)); M.push(m);
          if (rnd(seed + t * 5 + i * 13) < 0.72) S.push(m); C.push(rnd(seed + i + t * 3));
        }
      }
    });
    const a = new THREE.InstancedMesh(g, grain("Carpet012", [3, 3], { color: "#FFFFFF", ns: 1.2 }), M.length), b = new THREE.InstancedMesh(s, pbr("snow_02", [1, 1], { color: "#C6D6EE" }), S.length), c = new THREE.Color();
    M.forEach((m, i) => { a.setMatrixAt(i, m); a.setColorAt(i, c.set(["#16301F", "#1D3B28", "#122719"][Math.floor(C[i] * 3)])); }); S.forEach((m, i) => b.setMatrixAt(i, m));
    a.frustumCulled = b.frustumCulled = false; a.userData.noShadow = b.userData.noShadow = true;
    return { a, b };
  }, []);
  return <><primitive object={a} /><primitive object={b} />{list.map(([x, z, h], i) => <mesh key={i} position={[x, h * 0.1, z]} material={pbr("bark_brown_02", [2, 1], { color: "#8A7A70" })} userData={{ noShadow: true }}><cylinderGeometry args={[0.05, 0.09, h * 0.3, 12]} /></mesh>)}</>;
};
const litTex = () => canvasTex("f48_litwin", 512, 640, (c, w, h) => {   // a neighbour's lit room: wall, curtains, a lamp, the top of a tree
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#C98F4A"); g.addColorStop(0.6, "#F2C27A"); g.addColorStop(1, "#8A5A2C"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "#23402B"; c.beginPath(); c.moveTo(330, 170); c.lineTo(450, 640); c.lineTo(210, 640); c.closePath(); c.fill();
  for (let i = 0; i < 40; i++) { const y = 230 + rnd(i) * 390, hw = ((y - 170) / 470) * 105; c.fillStyle = ["#FFE7A8", "#FF6A4D", "#FFF6DA"][i % 3]; c.beginPath(); c.arc(330 + (rnd(i * 3) - 0.5) * 2 * hw, y, 6, 0, 7); c.fill(); }
  for (const s of [0, 1]) for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? "#E8D9BE" : "#CDB993"; c.fillRect(s ? w - 14 - i * 14 : i * 14, 0, 14, h); }
});
const House = ({ p, ry = 0, wall = "#6B7F9C" }) => {
  const G = useMemo(() => {
    const P = new Parts(); const W = 3.4, D = 2.6, H = 3.1;
    for (let y = 0.35; y < H; y += 0.15) P.box("wall", -W, W, y, y + 0.146, D - 0.03 + 0.014 * 1, D + 0.012);
    P.box("wallB", -W, W, 0, H, -D, D - 0.03); P.box("base", -W - 0.03, W + 0.03, 0, 0.36, -D, D + 0.03);
    for (const x of [-W, W]) P.box("trim", x - 0.07, x + 0.07, 0.36, H, D - 0.02, D + 0.04);
    P.box("trim", -W - 0.25, W + 0.25, H, H + 0.14, D + 0.02, D + 0.34);
    for (const x of [-2.2, 0.0, 2.2]) { P.box("trim", x - 0.62, x - 0.5, 0.95, 2.45, D, D + 0.05); P.box("trim", x + 0.5, x + 0.62, 0.95, 2.45, D, D + 0.05); P.box("trim", x - 0.66, x + 0.66, 2.45, 2.58, D, D + 0.06); P.box("trim", x - 0.68, x + 0.68, 0.86, 0.95, D, D + 0.1);
      P.box("trim", x - 0.025, x + 0.025, 0.95, 2.45, D + 0.02, D + 0.045); P.box("trim", x - 0.5, x + 0.5, 1.68, 1.74, D + 0.02, D + 0.045); P.box("snow", x - 0.68, x + 0.68, 0.95, 1.0, D + 0.03, D + 0.11, 0.02); }
    return P.build();
  }, []);
  const roof = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-3.05, 0); s.lineTo(0, 1.95); s.lineTo(3.05, 0); s.lineTo(3.05, 0.2); s.lineTo(0, 2.2); s.lineTo(-3.05, 0.2); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 7.4, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 3 }); g.translate(0, 0, -3.7); g.rotateY(Math.PI / 2); return g; }, []);
  const lit = useMemo(() => new THREE.MeshBasicMaterial({ map: litTex(), color: "#E8C48E", transparent: true }), []);
  const M = { wall: grain("fine_grained_wood", 0.9, { color: wall, rough: 0.7 }), wallB: grain("fine_grained_wood", 0.9, { color: wall }), base: pbr("dark_brick_wall", 1, {}), trim: grain("fine_grained_wood", 0.8, { color: "#DDE4EC", rough: 0.6 }), snow: pbr("snow_02", 1, { color: "#DCE8FA" }) };
  return (<group position={p} rotation-y={ry}>
    {Object.entries(G).map(([k, g]) => <mesh key={k} geometry={g} material={M[k]} userData={{ noShadow: true }} />)}
    <mesh geometry={roof} material={pbr("snow_02", 1.4, { color: "#CBDAF0" })} position={[0, 3.1, 0]} userData={{ noShadow: true }} />
    {[-2.2, 0, 2.2].map((x) => <mesh key={x} position={[x, 1.7, 2.6165]} renderOrder={1} material={lit} userData={{ noShadow: true }}><planeGeometry args={[1, 1.5]} /></mesh>)}
  </group>);
};
/** z: the garden starts at local z = 0 and runs to −z; y 0 = its ground */
export const NightGarden = ({ f, p = [0, 0, 0], w = 16, firs, house = [1.5, 0, -13], lamp = [-1.4, -5.2], snowN = 2600, snowBox, night = 0.3, f0 = 0 }) => {
  const ground = useMemo(() => { const g = new THREE.PlaneGeometry(w * 2, 30, 90, 80); g.rotateX(-Math.PI / 2); g.translate(0, 0, -15); const q = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < q.count; i++) { const x = q.getX(i), z = q.getZ(i); q.setY(i, 0.09 * Math.sin(x * 0.9 + z * 0.4) + 0.06 * Math.sin(x * 2.1 - z * 1.3) + 0.12 * Math.exp(-Math.pow((z + 4.1) / 0.5, 2))); uv.setXY(i, x, z); } g.computeVertexNormals(); return g; }, []);
  const fence = useMemo(() => { const P = new Parts(); for (let x = -w * 0.7; x < w * 0.7; x += 0.17) { P.box("m", x, x + 0.09, 0, 0.92 + 0.02 * rnd(x * 9), -4.12, -4.09, 0.006); P.box("s", x - 0.004, x + 0.094, 0.92, 0.965, -4.13, -4.08, 0.015); } for (const y of [0.25, 0.66]) P.box("m", -w * 0.7, w * 0.7, y, y + 0.07, -4.17, -4.12); return P.build(); }, []);
  const snow = pbr("snow_02", 1.6, { color: "#BFD0EA", rough: 0.9 });
  const veil = useMemo(() => new THREE.MeshBasicMaterial({ color: "#050E22", transparent: true, opacity: night, depthWrite: false, fog: false }), []);
  return (<group position={p}>
    {/* the night itself: darkens what the room's lights reach out there; lamps, lit windows and falling snow are drawn after it */}
    <mesh position={[0, 3, -0.02]} material={veil} renderOrder={-2} userData={{ noShadow: true }}><planeGeometry args={[14, 9]} /></mesh>
    <mesh geometry={ground} material={snow} userData={{ noShadow: true }} />
    <mesh geometry={fence.m} material={grain("fine_grained_wood", 0.7, { color: "#AFC0D6", rough: 0.7 })} userData={{ noShadow: true }} />
    <mesh geometry={fence.s} material={snow} userData={{ noShadow: true }} />
    <Firs list={firs} />
    <House p={house} />
    <group position={[lamp[0], 0, lamp[1]]}>
      <mesh position={[0, 1.2, 0]} material={grain("Metal009", [4, 4], { color: "#20262E", rough: 0.6, metal: 0.4 })} userData={{ noShadow: true }}><cylinderGeometry args={[0.035, 0.06, 2.4, 20]} /></mesh>
      <mesh position={[0, 2.54, 0]} renderOrder={1} userData={{ noShadow: true }}><cylinderGeometry args={[0.13, 0.085, 0.27, 6]} /><meshBasicMaterial color="#FFDFA6" toneMapped={false} transparent /></mesh>
      <mesh position={[0, 2.74, 0]} material={snow} userData={{ noShadow: true }}><coneGeometry args={[0.19, 0.14, 6]} /></mesh>
      <mesh position={[0, 2.4, 0]} material={plain("#20262E", 0.5, 0.4)} userData={{ noShadow: true }}><cylinderGeometry args={[0.1, 0.05, 0.05, 6]} /></mesh>
      <Glow position={[0, 2.54, 0]} size={1.7} color="#FFC987" opacity={0.4} />
    </group>
    <Snow f={f - f0} n={snowN} size={0.05} fog={0.03} opacity={0.8} box={snowBox ?? { c: [0, 2, -5.2], s: [12, 5.5, 9.5] }} />
  </group>);
};
