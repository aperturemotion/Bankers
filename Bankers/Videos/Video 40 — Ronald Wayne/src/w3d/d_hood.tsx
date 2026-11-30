// @ts-nocheck
// ★ V40 REV1 builder D — WAYNE'S NEIGHBOURHOOD (Timur: "make an actual background for the house, not just a blue plain screen"): the street
//   round the ranch house — more 1970s ranch houses with lit windows, garage doors and lawn trees, valley oaks and Monterey pines, mercury
//   street lamps down the kerb, and the Santa Clara Valley's hills as a ridge silhouette in the blue haze. Plus the BUSH builder used for
//   every shrub on the set (dense foliage clumps round an ellipsoid, varied greens, a darker core) and the LIVING ROOM seen through the
//   picture window (Timur: "make the interior of the house … more detailed": a 1970s room — shag carpet, a tweed sofa, a lit floor lamp,
//   a walnut console TV, a coffee table, a framed print, a fern, the drapes). Local frame = d_house's (front +z, metres).
import React, { useMemo } from "react";
import * as THREE from "three";
import { std, rnd, Glow, canvasTex } from "./kit";

// ── a dense shrub: ~n foliage clumps on and in an ellipsoid (rx, ry, rz), its base on the ground at (x, y0, z) ─────────────────────────
export const bush = (m, x, z, rx, ry, rz = rx * 0.85, seed = 1, y0 = 0, pal = ["#264A40", "#2E5448", "#1F3E36", "#365C4C", "#2A4C3E"]) => {
  const n = Math.round(30 + rx * ry * 90);
  m.ico("plant", [x, y0 + ry * 0.95, z], [rx * 0.82, ry * 0.85, rz * 0.82], "#1A342C");
  for (let k = 0; k < n; k++) {
    const u = rnd(seed * 31 + k * 3) * 2 - 1, a = rnd(seed * 17 + k * 7) * Math.PI * 2, r = Math.sqrt(1 - u * u), shell = 0.78 + rnd(seed + k * 11) * 0.3;
    const px = x + Math.cos(a) * r * rx * shell, py = y0 + ry + u * ry * shell * 0.95, pz = z + Math.sin(a) * r * rz * shell;
    if (py < y0 + 0.03) continue;
    const s = (0.12 + rnd(seed * 5 + k) * 0.1) * Math.min(1.6, Math.max(0.6, (rx + ry) * 0.8));
    const tint = pal[Math.floor(rnd(seed * 13 + k * 5) * pal.length)];
    m.ico("plant", [px, py, pz], [s, s * (0.75 + rnd(k + seed) * 0.4), s], u > 0.4 ? new THREE.Color(tint).offsetHSL(0, 0, 0.04).getStyle() : tint);
  }
};
// a valley oak: a short thick trunk forking into limbs, a broad lumpy crown of foliage masses
export const oak = (m, x, z, h, seed) => {
  m.cyl("wood", [x, h * 0.18, z], 0.22, h * 0.36, "#3A3028", { rt: 0.75, rb: 1, seg: 8 });
  for (let k = 0; k < 4; k++) { const a = seed + k * 1.6, l = h * 0.32; m.cyl("wood", [x + Math.cos(a) * l * 0.3, h * 0.42, z + Math.sin(a) * l * 0.3], 0.09, l, "#3A3028", { seg: 6, r: [Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6] }); }
  const cr = h * 0.42;
  for (let k = 0; k < 46; k++) {
    const a = rnd(seed * 7 + k) * Math.PI * 2, rr = cr * (0.25 + rnd(seed * 3 + k) * 0.8), yy = h * 0.62 + (rnd(seed * 11 + k) - 0.3) * h * 0.34;
    const s = cr * (0.2 + rnd(seed + k * 5) * 0.18);
    m.ico("plant", [x + Math.cos(a) * rr, yy, z + Math.sin(a) * rr], [s, s * 0.7, s], ["#22403A", "#2A4A40", "#1E3A34", "#2E5044"][k % 4]);
  }
};
// a Monterey pine: a tall trunk, tiers of dark irregular foliage pads
export const pine = (m, x, z, h, seed) => {
  m.cyl("wood", [x, h * 0.45, z], 0.2, h * 0.9, "#3A3028", { rt: 0.4, rb: 1, seg: 7 });
  for (let k = 0; k < 9; k++) {
    const t = k / 8, yy = h * (0.35 + t * 0.6), rr = h * 0.22 * (1 - t * 0.7);
    for (let q = 0; q < 6; q++) { const a = rnd(seed * 5 + k * 3 + q) * Math.PI * 2; m.ico("plant", [x + Math.cos(a) * rr * 0.7, yy + (rnd(q + k) - 0.5) * 0.4, z + Math.sin(a) * rr * 0.7], [rr * 0.45, rr * 0.2, rr * 0.45], ["#1C3632", "#22403A", "#183030"][(k + q) % 3]); }
  }
};
// a neighbour's ranch house: walls, a low gable, its picture window (lit or dark), a garage door, a lawn tree and a shrub row
export const ranch = (m, x, z, w, d, wall, back, seed) => {
  m.box("bb", [x, 1.4, z], [w, 2.8, d], wall, { metric: true });
  const th = Math.atan(0.27), run = d / 2 + 0.6;
  for (const sg of [1, -1]) m.box("shingle", [x, 2.8 + run * 0.27 / 2 + 0.05, z + sg * run / 2], [w + 1, 0.1, Math.hypot(run, run * 0.27)], "#C0C4CA", { metric: true, r: [sg * th, 0, 0] });
  const s = back ? -1 : 1, fz = z + s * (d / 2 + 0.01), ry = back ? Math.PI : 0;
  m.quad(rnd(seed) < 0.6 ? "room0" : "room1", [x - s * w * 0.18, 1.55, fz], 2.6, 1.3, "#FFFFFF", [0, 0, 1, 1], { ry });
  m.quad(rnd(seed + 1) < 0.5 ? "room1" : "darkwin", [x - s * w * 0.4, 1.6, fz], 1.2, 1.0, "#FFFFFF", [0, 0, 1, 1], { ry });
  m.box("paint", [x + s * w * 0.28, 1.05, fz + s * 0.005], [2.6, 2.1, 0.03], "#D6D0C2");
  for (let k = 0; k < 4; k++) m.box("paint", [x + s * w * 0.28, 0.3 + k * 0.52, fz + s * 0.025], [2.56, 0.02, 0.01], "#A8A296");
  m.box("concrete", [x + s * w * 0.28, 0.02, fz + s * 3.5], [2.8, 0.05, 7], "#9AA2AE", { metric: true });
  oak(m, x - s * w * 0.3, z + s * (d / 2 + 4.5), 7 + rnd(seed) * 2, seed);
  for (let k = 0; k < 4; k++) bush(m, x - s * w * 0.42 + s * k * 1.1, fz + s * 0.5, 0.45, 0.4, 0.35, seed * 10 + k);
};
export const buildHood = (m) => {
  // this side of the street (left and right of Wayne's lot), the far side, and a second row up the hill behind
  ranch(m, -27, -0.5, 14, 9, "#C9C0AE", false, 3); ranch(m, 28, -0.5, 15, 9, "#B8BEC6", false, 5);
  ranch(m, -48, -0.5, 13, 9, "#BDB6A6", false, 7); ranch(m, 50, -0.5, 14, 9, "#C4BCAC", false, 9);
  ranch(m, -8, 33, 16, 9, "#C2BAA8", true, 11); ranch(m, 18, 34, 14, 9, "#B4B0A4", true, 13); ranch(m, -32, 33, 15, 9, "#C8C2B4", true, 15); ranch(m, 40, 34, 14, 9, "#BAB4A8", true, 17);
  // trees: oaks and pines behind the roofline and down the street (their crowns are the silhouettes at the top of the arrival)
  [[-9, -14, 11, 21], [7, -17, 12, 23], [22, -13, 10, 25], [-22, -15, 12, 27], [36, -16, 11, 29], [-38, -14, 10, 31]].forEach(([x, z, h, s]) => oak(m, x, z, h, s));
  [[1, -22, 17, 41], [-16, -24, 18, 43], [16, -26, 19, 45], [30, -24, 16, 47], [-30, -26, 17, 49]].forEach(([x, z, h, s]) => pine(m, x, z, h, s));
  [[-18, 13.0, 8, 51], [34, 13.0, 7, 53], [-40, 13.2, 7.5, 55]].forEach(([x, z, h, s]) => oak(m, x, z, h, s));   // street trees on the parkway
};
// the hills: the Santa Clara Valley's foothills, a soft silhouette band beyond the fog (unfogged, a shade off the haze)
export const Hills = ({ R = 220, color = "#0F305E" }) => {
  const g = useMemo(() => {
    const pos = [], idx = [], N = 160;
    for (let i = 0; i <= N; i++) {
      const a = -0.05 * Math.PI - (i / N) * 0.9 * Math.PI, u = i / N;
      const h = 22 + 16 * Math.pow(Math.sin(u * Math.PI * 1.1 + 0.6), 2) + 7 * Math.sin(u * 19 + 2) * Math.sin(u * 5) + 3 * Math.sin(u * 47);
      pos.push(Math.cos(a) * R, -8, Math.sin(a) * R, Math.cos(a) * R, h, Math.sin(a) * R);
    }
    for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); return geo;
  }, [R]);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ color, fog: false, side: THREE.DoubleSide, depthWrite: false }), [color]);
  return <mesh geometry={g} material={mat} renderOrder={-1} userData={{ noShadow: true }} />;
};

// ── the LIVING ROOM behind the picture window (x −1.45 … 2.95, z 0.6 … 3.8, floor 0.19) ────────────────────────────────────────────
const shagTex = () => canvasTex("dh_shag", 256, 256, (c, w, h) => { c.fillStyle = "#7A5A34"; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "40,26,12" : "190,150,90"},${0.2 + rnd(i + 1) * 0.3})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 3); } });
const tweedTex = () => canvasTex("dh_tweed", 256, 256, (c, w, h) => { c.fillStyle = "#6A7A52"; c.fillRect(0, 0, w, h); for (let i = 0; i < 12000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "30,36,20" : "200,190,140"},${0.15 + rnd(i + 1) * 0.2})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); } });
const printTex = () => canvasTex("dh_print", 256, 200, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#E8B070"); g.addColorStop(0.6, "#C87040"); g.addColorStop(1, "#5A3A2A"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = "#3A2A22"; c.beginPath(); c.moveTo(0, h * 0.75); c.lineTo(w * 0.3, h * 0.45); c.lineTo(w * 0.55, h * 0.65); c.lineTo(w * 0.8, h * 0.4); c.lineTo(w, h * 0.6); c.lineTo(w, h); c.lineTo(0, h); c.fill(); c.fillStyle = "#FFE0A0"; c.beginPath(); c.arc(w * 0.62, h * 0.3, 18, 0, 7); c.fill(); });
export const LivingRoom = () => {
  const M = useMemo(() => ({
    wall: std("#C8B898", 0.9), ceil: std("#B8AE9A", 0.95), shag: new THREE.MeshStandardMaterial({ map: shagTex(), roughness: 1 }), tweed: new THREE.MeshStandardMaterial({ map: tweedTex(), roughness: 0.95 }),
    walnut: std("#4A3020", 0.45), screen: new THREE.MeshStandardMaterial({ color: "#20303E", emissive: "#3A5A7A", emissiveIntensity: 0.35, roughness: 0.15 }),
    shade: new THREE.MeshStandardMaterial({ color: "#F0DDB0", emissive: "#FFB868", emissiveIntensity: 0.7, side: THREE.DoubleSide, roughness: 0.9 }), brass: std("#B8944A", 0.35, 0.9),
    print: new THREE.MeshStandardMaterial({ map: printTex(), roughness: 0.6 }), frame: std("#2A2018", 0.5), drape: std("#B89A62", 0.95), fern: std("#2E5A3A", 0.9), pot: std("#8A5A3A", 0.8),
  }), []);
  const drape = useMemo(() => { const g = new THREE.PlaneGeometry(0.5, 2.1, 20, 2); const P = g.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, Math.sin(P.getX(i) * 40) * 0.03); g.computeVertexNormals(); return g; }, []);
  return (
    <group>
      {/* the room's shell (inner faces), the shag carpet, the ceiling */}
      <mesh position={[0.75, 1.4, 0.59]} material={M.wall}><boxGeometry args={[4.5, 2.5, 0.02]} /></mesh>
      <mesh position={[-1.46, 1.4, 2.2]} material={M.wall}><boxGeometry args={[0.02, 2.5, 3.2]} /></mesh>
      <mesh position={[2.97, 1.4, 2.2]} material={M.wall}><boxGeometry args={[0.02, 2.5, 3.2]} /></mesh>
      <mesh position={[0.75, 2.61, 2.2]} material={M.ceil}><boxGeometry args={[4.5, 0.02, 3.2]} /></mesh>
      <mesh position={[0.75, 0.185, 2.2]} material={M.shag}><boxGeometry args={[4.5, 0.02, 3.2]} /></mesh>
      {/* the sofa against the back wall: base, seat cushions, back cushions, arms, tapered legs */}
      <group position={[0.9, 0.195, 1.05]}>
        <mesh position={[0, 0.22, 0]} material={M.tweed}><boxGeometry args={[2.2, 0.24, 0.8]} /></mesh>
        {[-0.7, 0, 0.7].map((x) => <mesh key={x} position={[x, 0.39, 0.04]} material={M.tweed}><boxGeometry args={[0.68, 0.12, 0.66]} /></mesh>)}
        {[-0.7, 0, 0.7].map((x) => <mesh key={"b" + x} position={[x, 0.62, -0.3]} rotation-x={-0.12} material={M.tweed}><boxGeometry args={[0.68, 0.46, 0.16]} /></mesh>)}
        {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 1.13, 0.42, 0]} material={M.tweed}><boxGeometry args={[0.14, 0.46, 0.8]} /></mesh>)}
        {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([a, b]) => <mesh key={a + "" + b} position={[a * 1.05, 0.05, b * 0.32]} material={M.walnut}><cylinderGeometry args={[0.02, 0.012, 0.1, 6]} /></mesh>)}
      </group>
      {/* the framed print over the sofa */}
      <mesh position={[0.9, 1.65, 0.605]} material={M.frame}><boxGeometry args={[1.0, 0.72, 0.03]} /></mesh>
      <mesh position={[0.9, 1.65, 0.622]} material={M.print}><planeGeometry args={[0.9, 0.62]} /></mesh>
      {/* the coffee table (walnut, a magazine on it), the console TV on the left wall, the fern in the corner */}
      <mesh position={[0.9, 0.42, 2.2]} material={M.walnut}><boxGeometry args={[1.2, 0.05, 0.6]} /></mesh>
      {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([a, b]) => <mesh key={"t" + a + b} position={[0.9 + a * 0.52, 0.3, 2.2 + b * 0.24]} material={M.walnut}><boxGeometry args={[0.04, 0.22, 0.04]} /></mesh>)}
      <group position={[-1.15, 0.19, 2.3]} rotation-y={Math.PI / 2}>
        <mesh position={[0, 0.38, 0]} material={M.walnut}><boxGeometry args={[1.3, 0.68, 0.5]} /></mesh>
        <mesh position={[-0.2, 0.42, 0.252]} material={M.screen}><planeGeometry args={[0.62, 0.46]} /></mesh>
        {[0.32, 0.48].map((x) => <mesh key={x} position={[x, 0.5, 0.26]} rotation-x={Math.PI / 2} material={M.brass}><cylinderGeometry args={[0.03, 0.03, 0.02, 14]} /></mesh>)}
      </group>
      <group position={[-1.2, 0.19, 0.85]}>
        <mesh position={[0, 0.15, 0]} material={M.pot}><cylinderGeometry args={[0.16, 0.12, 0.3, 14]} /></mesh>
        {Array.from({ length: 10 }, (_, k) => { const a = k / 10 * 6.28; return <mesh key={k} position={[Math.cos(a) * 0.22, 0.5, Math.sin(a) * 0.22]} rotation={[Math.sin(a) * 0.9, 0, -Math.cos(a) * 0.9]} material={M.fern}><boxGeometry args={[0.07, 0.55, 0.01]} /></mesh>; })}
      </group>
      {/* the floor lamp (lit) at the sofa's end, its brass pole and drum shade */}
      <group position={[-0.5, 0.19, 1.15]}>
        <mesh position={[0, 0.015, 0]} material={M.brass}><cylinderGeometry args={[0.15, 0.17, 0.03, 18]} /></mesh>
        <mesh position={[0, 0.75, 0]} material={M.brass}><cylinderGeometry args={[0.012, 0.012, 1.5, 8]} /></mesh>
        <mesh position={[0, 1.5, 0]} material={M.shade}><cylinderGeometry args={[0.2, 0.25, 0.3, 24, 1, true]} /></mesh>
        <Glow position={[0, 1.45, 0]} size={1.0} color="#FFB868" opacity={0.4} />
        <pointLight position={[0, 1.42, 0.2]} color="#FFC48A" intensity={2.4} distance={3.0} decay={2} />
      </group>
      {/* the drapes, open, either side of the window inside */}
      {[-1.15, 2.15].map((x) => <mesh key={x} geometry={drape} position={[x, 1.32, 3.7]} material={M.drape} />)}
    </group>
  );
};
