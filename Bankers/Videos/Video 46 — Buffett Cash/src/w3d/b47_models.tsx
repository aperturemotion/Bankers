// @ts-nocheck
// ★ V46 builder B — ARCHITECTURAL SCALE MODELS ON MUSEUM PLINTHS (honest1, honest2). The classic white-card presentation model: white
//   card buildings with window bands, grey board roads, flocked green lawns and lollipop trees, steel rails on sleepers, painted
//   freight cars; each on a walnut-veneer plinth (CC0 american_walnut_veneer) with a brushed-brass kick and lip (CC0 Metal009).
//   Floors are separate storeys, so a building can GROW: new storeys rise out of the board (the ones below its surface are inside
//   the plinth, unseen) — the "owning businesses" growth of honest2.
//   Local frame of a model: its board's top at y 0 (the plinth below), x across, +z toward the viewer.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd, clamp01 } from "./kit";
import { pbr, preload } from "./b47_pbr";

preload(["american_walnut_veneer", "Metal009", "asphalt_02"]);
// ── materials ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const windowTex = (kind) => canvasTex("b47_win_" + kind, 512, 128, (c, w, h) => {
  // one storey of facade: white card, a band of glazing with mullions (office: ribbon glazing; store: shop glass; plant: high strip)
  c.fillStyle = "#F4F3EF"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(120,120,110,${rnd(i + 3) * 0.05})`; c.fillRect(rnd(i) * w, rnd(i + 1) * h, 2, 2); }
  const [y0, y1, n] = kind === "office" ? [0.22, 0.86, 8] : kind === "store" ? [0.18, 0.9, 4] : kind === "plant" ? [0.18, 0.42, 6] : [0.3, 0.8, 6];
  c.fillStyle = "#5B7393"; c.fillRect(0, h * y0, w, h * (y1 - y0));
  const g = c.createLinearGradient(0, h * y0, 0, h * y1); g.addColorStop(0, "rgba(220,235,255,0.35)"); g.addColorStop(1, "rgba(20,40,70,0.25)");
  c.fillStyle = g; c.fillRect(0, h * y0, w, h * (y1 - y0));
  c.fillStyle = "#EDECE7"; for (let k = 0; k <= n; k++) c.fillRect((k / n) * w - 3, h * y0, 6, h * (y1 - y0));
  c.fillStyle = "rgba(0,0,0,0.12)"; c.fillRect(0, h - 3, w, 3);
});
const boardTex = (key, draw) => canvasTex("b47_board_" + key, 2048, 2048, (c, w, h) => {
  c.fillStyle = "#E6E4DD"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 20000; i++) { c.fillStyle = `rgba(110,105,95,${rnd(i + 9) * 0.05})`; c.fillRect(rnd(i) * w, rnd(i + 1) * h, 2, 2); }
  draw(c, w, h);
  c.strokeStyle = "rgba(60,60,60,0.5)"; c.lineWidth = 6; c.strokeRect(10, 10, w - 20, h - 20);
});
let MM = null;
export const modelMats = () => {
  if (MM) return MM;
  const walnut = pbr("american_walnut_veneer", 1.5, 1);
  MM = {
    card: new THREE.MeshStandardMaterial({ color: "#F3F2EE", roughness: 0.82 }),
    roof: new THREE.MeshStandardMaterial({ color: "#D9DADB", roughness: 0.7 }),
    glassRoof: new THREE.MeshStandardMaterial({ color: "#8FA6C2", roughness: 0.25, metalness: 0.2 }),
    plinth: new THREE.MeshStandardMaterial({ ...walnut, color: "#9C7656", roughness: 0.55 }),
    brass: new THREE.MeshStandardMaterial({ ...pbr("Metal009", 2, 0.3), color: "#C9A55A", metalness: 0.95, roughness: 0.3 }),
    rail: new THREE.MeshStandardMaterial({ color: "#8E949B", metalness: 0.9, roughness: 0.35 }),
    sleeper: new THREE.MeshStandardMaterial({ color: "#6B5A49", roughness: 0.9 }),
    ballast: new THREE.MeshStandardMaterial({ ...pbr("asphalt_02", 1, 6), color: "#A8A49C", roughness: 0.95 }),
    tree: new THREE.MeshStandardMaterial({ color: "#6F9A5C", roughness: 0.9 }),
    trunk: new THREE.MeshStandardMaterial({ color: "#7A6650", roughness: 0.9 }),
    carBlue: new THREE.MeshStandardMaterial({ color: "#2F5FA8", roughness: 0.6 }),
    carRust: new THREE.MeshStandardMaterial({ color: "#8C4A32", roughness: 0.7 }),
    carGrey: new THREE.MeshStandardMaterial({ color: "#9AA0A6", roughness: 0.6 }),
    dark: new THREE.MeshStandardMaterial({ color: "#3B4048", roughness: 0.7 }),
  };
  return MM;
};
const winMat = (kind, rx, ry) => {
  const t = windowTex(kind).clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.needsUpdate = true;
  return new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 });
};
// ── pieces ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
/** a block of `floors` storeys (each fh tall), footprint w × d, window kind; grows: the visible top at `n` storeys (float) */
export const Storeys = ({ x = 0, z = 0, w, d, fh, floors, n = floors, kind = "office", roof = true, cap = 0.012 }) => {
  const M = modelMats();
  const mats = useMemo(() => {
    const fx = winMat(kind, Math.max(1, Math.round(w / 0.09)), 1), fz = winMat(kind, Math.max(1, Math.round(d / 0.09)), 1);
    return [fz, fz, M.roof, M.roof, fx, fx];
  }, [kind, w, d]);
  const geo = useMemo(() => new THREE.BoxGeometry(w, fh * 0.999, d), [w, fh, d]);
  const nn = Math.max(0, Math.min(floors, n));
  const sink = (floors - nn) * fh;   // the storeys not yet risen are below the board
  const out = [];
  for (let k = 0; k < floors; k++) {
    const y = k * fh - sink;
    if (y + fh < -0.001) continue;
    out.push(<mesh key={k} geometry={geo} material={mats} position={[x, y + fh / 2, z]} />);
  }
  const top = floors * fh - sink;
  return (
    <group>
      {out}
      {roof && top > 0.004 && <mesh material={M.roof} position={[x, top + cap / 2, z]}><boxGeometry args={[w + 0.012, cap, d + 0.012]} /></mesh>}
    </group>
  );
};
const Tree = ({ x, z, s = 1 }) => {
  const M = modelMats();
  return (
    <group position={[x, 0, z]} scale={s}>
      <mesh material={M.trunk} position={[0, 0.03, 0]}><cylinderGeometry args={[0.005, 0.006, 0.06, 8]} /></mesh>
      <mesh material={M.tree} position={[0, 0.08, 0]}><sphereGeometry args={[0.04, 16, 12]} /></mesh>
    </group>
  );
};
/** a straight track along x from x0 to x1 at z: ballast bed, sleepers, two steel rails (standard gauge at the model's scale) */
export const Track = ({ x0, x1, z, g = 0.028 }) => {
  const M = modelMats(), L = x1 - x0, cx = (x0 + x1) / 2, n = Math.floor(L / 0.03);
  const sl = useMemo(() => {
    const geo = new THREE.BoxGeometry(0.008, 0.004, g * 1.9), m = new THREE.InstancedMesh(geo, M.sleeper, n);
    for (let i = 0; i < n; i++) m.setMatrixAt(i, new THREE.Matrix4().makeTranslation(x0 + (i + 0.5) * (L / n), 0.008, z));
    m.instanceMatrix.needsUpdate = true; return m;
  }, [x0, x1, z, g]);
  return (
    <group>
      <mesh material={M.ballast} position={[cx, 0.003, z]}><boxGeometry args={[L, 0.006, g * 2.6]} /></mesh>
      <primitive object={sl} />
      {[-1, 1].map((k) => <mesh key={k} material={M.rail} position={[cx, 0.0125, z + (k * g) / 2]}><boxGeometry args={[L, 0.005, 0.003]} /></mesh>)}
    </group>
  );
};
/** a freight car on the track: a box car or a covered hopper, on two trucks */
const Car = ({ x, z, kind = 0 }) => {
  const M = modelMats(), mat = [M.carRust, M.carBlue, M.carGrey][kind % 3];
  return (
    <group position={[x, 0.015, z]}>
      {[-1, 1].map((k) => <mesh key={k} material={M.dark} position={[k * 0.06, 0.008, 0]}><boxGeometry args={[0.03, 0.014, 0.03]} /></mesh>)}
      <mesh material={M.dark} position={[0, 0.017, 0]}><boxGeometry args={[0.17, 0.006, 0.034]} /></mesh>
      <mesh material={mat} position={[0, 0.042, 0]}><boxGeometry args={[0.16, 0.044, 0.036]} /></mesh>
      <mesh material={M.roof} position={[0, 0.0655, 0]}><boxGeometry args={[0.162, 0.003, 0.038]} /></mesh>
    </group>
  );
};
/** a saw-tooth roofed factory hall: n bays along x, each a north-light (a sloped roof with a glazed vertical face) */
const SawHall = ({ x, z, w, d, h, n }) => {
  const M = modelMats();
  const bay = w / n;
  const walls = useMemo(() => [winMat("plant", Math.round(d / 0.09), 1), winMat("plant", Math.round(d / 0.09), 1), M.roof, M.roof, winMat("plant", Math.round(w / 0.09), 1), winMat("plant", Math.round(w / 0.09), 1)], [w, d]);
  const tooth = useMemo(() => {
    // a triangular prism along z: vertical glazed face at its +x end, the slope falling to −x
    const s = new THREE.Shape(); s.moveTo(-bay / 2, 0); s.lineTo(bay / 2, 0); s.lineTo(bay / 2, bay * 0.42); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g;
  }, [bay, d]);
  return (
    <group position={[x, 0, z]}>
      <mesh material={walls} position={[0, h / 2, 0]}><boxGeometry args={[w, h, d]} /></mesh>
      {Array.from({ length: n }, (_, i) => (
        <group key={i} position={[-w / 2 + bay * (i + 0.5), h, 0]}>
          <mesh geometry={tooth} material={M.roof} />
          <mesh material={M.glassRoof} position={[bay / 2 + 0.002, bay * 0.2, 0]}><boxGeometry args={[0.003, bay * 0.36, d * 0.96]} /></mesh>
        </group>
      ))}
    </group>
  );
};
const Chimney = ({ x, z, h }) => {
  const M = modelMats();
  return (
    <group position={[x, 0, z]}>
      <mesh material={M.card} position={[0, h / 2, 0]}><cylinderGeometry args={[0.03, 0.045, h, 48]} /></mesh>
      {[0.3, 0.6, 0.9].map((k) => <mesh key={k} material={M.roof} position={[0, h * k, 0]}><cylinderGeometry args={[0.035 - k * 0.012 + 0.012, 0.035 - k * 0.012 + 0.012, 0.01, 48]} /></mesh>)}
    </group>
  );
};
// ── the plinth: walnut veneer, a brass lip round the top and a brass kick at the foot ─────────────────────────────────────────────
export const Plinth = ({ w, d, h }) => {
  const M = modelMats();
  const g = useMemo(() => new RoundedBoxGeometry(w, h - 0.1, d, 3, 0.01), [w, h, d]);
  return (
    <group>
      <mesh material={M.brass} position={[0, 0.04, 0]}><boxGeometry args={[w - 0.04, 0.08, d - 0.04]} /></mesh>
      <mesh geometry={g} material={M.plinth} position={[0, 0.08 + (h - 0.1) / 2, 0]} />
      <mesh material={M.brass} position={[0, h - 0.01, 0]}><boxGeometry args={[w + 0.02, 0.02, d + 0.02]} /></mesh>
    </group>
  );
};
const Board = ({ w, d, tex }) => {
  const M = modelMats();
  const mats = useMemo(() => { const top = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }); return [M.card, M.card, top, M.card, M.card, M.card]; }, [tex]);
  return <mesh material={mats} position={[0, -0.015, 0]}><boxGeometry args={[w, 0.03, d]} /></mesh>;
};
// ── THE BIG ONE (honest1): a factory with rail sidings and a warehouse — board 3.6 × 2.4 m on a 0.9-m plinth ────────────────────
export const BIG = { w: 3.6, d: 2.4, h: 0.9 };
const bigBoard = () => boardTex("big", (c, w, h) => {
  // lawns, the yard (grey), the access road with its centre line, car park bays
  c.fillStyle = "#9DB88A"; c.fillRect(0, 0, w, h * 0.16); c.fillRect(0, h * 0.86, w * 0.35, h * 0.14);
  c.fillStyle = "#C9C7C1"; c.fillRect(0, h * 0.16, w, h * 0.5);
  c.fillStyle = "#8D8F93"; c.fillRect(0, h * 0.74, w, h * 0.1);
  c.fillStyle = "#F2F2EE"; for (let x = 20; x < w; x += 90) c.fillRect(x, h * 0.788, 50, 6);
  c.strokeStyle = "#F2F2EE"; c.lineWidth = 4; for (let x = w * 0.4; x < w * 0.95; x += 46) { c.beginPath(); c.moveTo(x, h * 0.86); c.lineTo(x, h * 0.95); c.stroke(); }
});
export const BigFactory = () => {
  const tex = useMemo(() => bigBoard(), []);
  const W = BIG.w, D = BIG.d;
  // board coordinates: x across (−1.8..1.8), z (−1.2 back .. +1.2 front); canvas y 0 = back
  const zc = (v) => -D / 2 + v * D;
  return (
    <group>
      <Board w={W} d={D} tex={tex} />
      {/* the main saw-tooth hall, its office block and the chimney */}
      <SawHall x={-0.35} z={zc(0.42)} w={1.9} d={0.9} h={0.2} n={7} />
      <Storeys x={0.95} z={zc(0.55)} w={0.55} d={0.32} fh={0.07} floors={4} kind="office" />
      <Chimney x={-1.45} z={zc(0.24)} h={0.7} />
      {/* the warehouse: a long box with loading doors on the rail side */}
      <Storeys x={0.55} z={zc(0.24)} w={1.7} d={0.26} fh={0.16} floors={1} kind="ware" />
      {/* the rail sidings along the back: three tracks, freight cars on two */}
      <Track x0={-1.78} x1={1.78} z={zc(0.05)} />
      <Track x0={-1.78} x1={1.78} z={zc(0.11)} />
      <Track x0={-0.6} x1={1.78} z={zc(0.17)} />
      {[-1.4, -1.2, -1.0, -0.8, 0.2, 0.4, 0.6].map((x, i) => <Car key={"a" + i} x={x} z={zc(0.05)} kind={i} />)}
      {[0.9, 1.1, 1.3].map((x, i) => <Car key={"b" + i} x={x} z={zc(0.11)} kind={i + 1} />)}
      {/* trees along the road and the lawn */}
      {Array.from({ length: 14 }, (_, i) => <Tree key={"t" + i} x={-1.7 + i * 0.26} z={zc(0.7)} s={0.9 + rnd(i) * 0.3} />)}
      {Array.from({ length: 6 }, (_, i) => <Tree key={"u" + i} x={-1.65 + (i % 3) * 0.22} z={zc(0.9) + Math.floor(i / 3) * 0.12} s={1 + rnd(i + 5) * 0.3} />)}
      {/* trucks in the yard */}
      {[0, 1, 2].map((i) => <group key={"k" + i} position={[-0.9 + i * 0.5, 0, zc(0.62)]}><mesh material={modelMats().carGrey} position={[0, 0.025, 0]}><boxGeometry args={[0.2, 0.05, 0.05]} /></mesh><mesh material={modelMats().carBlue} position={[0.125, 0.02, 0]}><boxGeometry args={[0.05, 0.04, 0.05]} /></mesh></group>)}
    </group>
  );
};
// ── THE ROW (honest2): four businesses, each board 1.2 × 1.0 m on a 0.9-m plinth; `g` = 0..1 its growth ───────────────────────────
export const SMALL = { w: 1.2, d: 1.0, h: 0.9 };
const smallBoard = (k) => boardTex("s" + k, (c, w, h) => {
  c.fillStyle = "#9DB88A"; c.fillRect(0, h * 0.84, w, h * 0.16);
  c.fillStyle = "#8D8F93"; c.fillRect(0, h * 0.7, w, h * 0.12);
  c.fillStyle = "#F2F2EE"; for (let x = 20; x < w; x += 90) c.fillRect(x, h * 0.755, 50, 7);
  if (k === 0) { c.strokeStyle = "#F2F2EE"; c.lineWidth = 5; for (let x = 120; x < w - 100; x += 70) { c.beginPath(); c.moveTo(x, h * 0.5); c.lineTo(x, h * 0.66); c.stroke(); } }
});
const lerpN = (a, b, g) => a + (b - a) * clamp01(g);
export const Store = ({ g }) => (
  <group>
    <Board w={SMALL.w} d={SMALL.d} tex={useMemo(() => smallBoard(0), [])} />
    <Storeys x={0} z={-0.18} w={0.8} d={0.42} fh={0.085} floors={5} n={lerpN(2, 5, g)} kind="store" />
    {[-0.45, -0.25, 0.25, 0.45].map((x, i) => <Tree key={i} x={x} z={0.42} />)}
  </group>
);
export const Plant = ({ g }) => (
  <group>
    <Board w={SMALL.w} d={SMALL.d} tex={useMemo(() => smallBoard(1), [])} />
    <Storeys x={-0.12} z={-0.15} w={0.7} d={0.46} fh={0.09} floors={4} n={lerpN(1, 4, g)} kind="plant" />
    <Chimney x={0.38} z={-0.28} h={0.42} />
    {[-0.45, 0.0, 0.45].map((x, i) => <Tree key={i} x={x} z={0.42} />)}
  </group>
);
export const Tower = ({ g }) => (
  <group>
    <Board w={SMALL.w} d={SMALL.d} tex={useMemo(() => smallBoard(2), [])} />
    <Storeys x={0} z={-0.12} w={0.36} d={0.36} fh={0.055} floors={26} n={lerpN(11, 26, g)} kind="office" />
    <Storeys x={0} z={-0.12} w={0.62} d={0.5} fh={0.06} floors={1} kind="store" />
    {[-0.45, 0.45].map((x, i) => <Tree key={i} x={x} z={0.42} />)}
  </group>
);
export const Depot = ({ g }) => (
  <group>
    <Board w={SMALL.w} d={SMALL.d} tex={useMemo(() => smallBoard(3), [])} />
    <Track x0={-0.58} x1={0.58} z={-0.38} />
    <Track x0={-0.58} x1={0.58} z={-0.30} />
    {[-0.36, -0.18, 0.0].map((x, i) => <Car key={i} x={x} z={-0.38} kind={i} />)}
    <Storeys x={0.05} z={-0.05} w={0.86} d={0.22} fh={0.08} floors={4} n={lerpN(1, 4, g)} kind="ware" />
    {/* the platform canopy on slim posts */}
    <mesh material={modelMats().roof} position={[0, 0.07, -0.205]}><boxGeometry args={[1.0, 0.006, 0.1]} /></mesh>
    {[-0.45, -0.15, 0.15, 0.45].map((x) => <mesh key={x} material={modelMats().rail} position={[x, 0.034, -0.205]}><cylinderGeometry args={[0.004, 0.004, 0.068, 12]} /></mesh>)}
    {[-0.3, 0.3].map((x, i) => <Tree key={i} x={x} z={0.42} />)}
  </group>
);
