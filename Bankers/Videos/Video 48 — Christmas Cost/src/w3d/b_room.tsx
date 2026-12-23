// @ts-nocheck
// ★ V40 builder B — ATARI'S ENGINEERING FLOOR AT NIGHT (the set of `atari`, `contract` and `mark`; 1976). Metres, floor y 0, the back
//   wall's inside face at z = BACK, the camera side toward +z.
//   ★ rev 1 (Timur: "too zoomed in … should be further away … show more of the building … really detailed and really eye-catching"; the
//   arcade machines "a lot more detailed and realistic"): a big floor — Wayne's drafting table among three more, a ROW OF SIX UPRIGHT
//   CABINETS ON TEST along the back wall under the ATARI · ENGINEERING sign (side art in generic geometry, T-molding, a printed bezel round
//   a curved CRT under glass, marquee, control panel overlay with a joystick and buttons, a steel coin door with lit coin entries, kick
//   plate and levelers; the monitors show test screens — no game art), a test bench with oscilloscopes, a soldering station and a parts-bin
//   rack on the left wall, steel shelving of labelled cartons on the right, high windows and SKYLIGHTS onto the blue night.
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Sky, Glow, std, rnd, canvasTex } from "./kit";
import { vctTex, ceilTex, noiseTex, signTex, screenTex, marqueeTex, noticeTex, sideArtTex, bezelTex, panelTex, coinLabelTex, boxLabelTex } from "./b_tex";
import { ShadeLayer } from "./b_fakeshade";
import { SANS } from "./print_type";

export const BACK = -5.5, LEFT = -6.5, RIGHT = 6.5, FRONT = 6.6, CEIL = 3.9;
// the high window band in the back wall (mullions at the listed x) and the SKYLIGHTS (centre x, z; 1.8 m square, wells 0.35 deep)
export const WINS = [{ xs: [-5.5, -4.4, -3.3, -2.2, -1.1, 0, 1.1, 2.2, 3.3, 4.4, 5.5], y0: 3.08, y1: 3.72 }];
export const SKY_LIGHTS = [[0.9, 4.95], [-2.6, 1.2], [3.2, -1.6], [-2.6, -2.6]];
export const SKY_W = 1.8, SKY_TOP = CEIL + 0.35;
export const SIGN = { x: 0.3, y: 2.5, w: 2.6, h: 0.8125 };
export const CAB_ROW = [-2.15, -1.3, -0.45, 1.05, 1.9, 2.75];   // the six cabinets (x), against the back wall

export const useRoomMats = () => useMemo(() => ({
  floor: new THREE.MeshStandardMaterial({ map: vctTex([(RIGHT - LEFT) / 1.22, (FRONT - BACK) / 1.22]), roughness: 0.38, metalness: 0, color: "#9AA6B8", envMapIntensity: 0.3 }),
  wall: new THREE.MeshStandardMaterial({ map: noiseTex("blockwall", "#5E7090", 16, [10, 4]), roughness: 0.85, envMapIntensity: 0.12 }),
  ceil: new THREE.MeshStandardMaterial({ map: ceilTex([(RIGHT - LEFT) / 0.61, (FRONT - BACK) / 0.61]), roughness: 0.95, color: "#66748C", envMapIntensity: 0.1, side: THREE.DoubleSide }),
  grid: std("#C9D2DE", 0.5, 0.3), cove: std("#1F2A3A", 0.6, 0), alu: std("#B8C2CF", 0.35, 0.8), sill: std("#CBD3DE", 0.5, 0.1),
  well: std("#4A5A74", 0.9, 0),
  glass: new THREE.MeshPhysicalMaterial({ color: "#A9C6EC", transparent: true, opacity: 0.06, roughness: 0.04, metalness: 0, depthWrite: false, envMapIntensity: 1.0, side: THREE.DoubleSide }),
  troffer: new THREE.MeshStandardMaterial({ color: "#E8EEF8", emissive: "#CFE0FA", emissiveIntensity: 0.75, roughness: 0.4 }),
  trofferOff: std("#AEB9C8", 0.5, 0.2),
  ground: std("#22324A", 0.85, 0), bld: std("#122440", 0.9, 0), tree: std("#0D2038", 0.95, 0),
  lit: new THREE.MeshStandardMaterial({ color: "#FFD9A0", emissive: "#FFC985", emissiveIntensity: 1.6 }),
  steel: std("#5E6E84", 0.42, 0.55), steelDk: std("#2C3646", 0.45, 0.5), lam: std("#B9C2CC", 0.45, 0.05), black: std("#14171D", 0.5, 0.2),
  card: std("#9C7A52", 0.85, 0), cardDk: std("#7E6040", 0.85, 0), chrome: std("#D2DAE4", 0.18, 0.95),
}), []);

const Rod = ({ a, b, r = 0.004, m }) => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d);
  const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(d[0] / L, d[1] / L, d[2] / L)), [d[0], d[1], d[2]]);
  return <mesh material={m} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q}><cylinderGeometry args={[r, r, L, 8]} /></mesh>;
};

// ── the shell: floor, walls, ceiling grid with troffers, the high windows, the skylight wells ──────────────────────────────────────
const Shell = ({ M }) => {
  const W = RIGHT - LEFT, D = FRONT - BACK;
  const wallBox = (x0, x1, y0, y1, key) => <mesh key={key} position={[(x0 + x1) / 2, (y0 + y1) / 2, BACK - 0.1]} material={M.wall}><boxGeometry args={[x1 - x0, y1 - y0, 0.2]} /></mesh>;
  const w = WINS[0], x0 = w.xs[0], x1 = w.xs[w.xs.length - 1];
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[(LEFT + RIGHT) / 2, 0, (BACK + FRONT) / 2]} material={M.floor}><planeGeometry args={[W, D]} /></mesh>
      {wallBox(LEFT, x0, 0, CEIL, "a")}{wallBox(x1, RIGHT, 0, CEIL, "b")}{wallBox(x0, x1, 0, w.y0, "c")}{wallBox(x0, x1, w.y1, CEIL, "d")}
      <mesh position={[LEFT - 0.1, CEIL / 2, (BACK + FRONT) / 2]} material={M.wall} userData={{ noShadow: true }}><boxGeometry args={[0.2, CEIL, D]} /></mesh>
      <mesh position={[RIGHT + 0.1, CEIL / 2, (BACK + FRONT) / 2]} material={M.wall} userData={{ noShadow: true }}><boxGeometry args={[0.2, CEIL, D]} /></mesh>
      <mesh position={[(LEFT + RIGHT) / 2, CEIL / 2, FRONT + 0.1]} material={M.wall} userData={{ noShadow: true }}><boxGeometry args={[W, CEIL, 0.2]} /></mesh>
      <Ceiling M={M} />
      <mesh position={[(LEFT + RIGHT) / 2, 0.05, BACK + 0.006]} material={M.cove}><boxGeometry args={[W, 0.1, 0.012]} /></mesh>
      <mesh position={[(x0 + x1) / 2, w.y0 + 0.012, BACK + 0.05]} material={M.sill}><boxGeometry args={[x1 - x0 + 0.08, 0.024, 0.16]} /></mesh>
      {w.xs.map((x, i) => <mesh key={i} position={[x, (w.y0 + w.y1) / 2, BACK - 0.06]} material={M.alu}><boxGeometry args={[0.05, w.y1 - w.y0, 0.1]} /></mesh>)}
      {[w.y0 + 0.025, w.y1 - 0.025].map((y, i) => <mesh key={"r" + i} position={[(x0 + x1) / 2, y, BACK - 0.06]} material={M.alu}><boxGeometry args={[x1 - x0, 0.05, 0.1]} /></mesh>)}
      <mesh position={[(x0 + x1) / 2, (w.y0 + w.y1) / 2, BACK - 0.08]} material={M.glass} userData={{ noShadow: true }}><planeGeometry args={[x1 - x0, w.y1 - w.y0]} /></mesh>
    </group>
  );
};
// the suspended ceiling: tiles (with the skylight openings cut out), the T-grid, troffers (one row lit, cool and dim), the skylight wells
const Ceiling = ({ M }) => {
  const tiles = useMemo(() => {
    const s = new THREE.Shape(); s.moveTo(LEFT, BACK); s.lineTo(RIGHT, BACK); s.lineTo(RIGHT, FRONT); s.lineTo(LEFT, FRONT); s.lineTo(LEFT, BACK);
    SKY_LIGHTS.forEach(([x, z]) => { const h = new THREE.Path(), a = SKY_W / 2; h.moveTo(x - a, z - a); h.lineTo(x - a, z + a); h.lineTo(x + a, z + a); h.lineTo(x + a, z - a); h.lineTo(x - a, z - a); s.holes.push(h); });
    const g = new THREE.ShapeGeometry(s); g.rotateX(Math.PI / 2);   // shape (x, y) → (x, 0, y)
    const uv = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.getX(i) - LEFT) / (RIGHT - LEFT), (p.getZ(i) - BACK) / (FRONT - BACK));
    g.translate(0, CEIL, 0); return g;
  }, []);
  const grid = useMemo(() => {
    const parts = [];
    const inSky = (x, z) => SKY_LIGHTS.some(([sx, sz]) => Math.abs(sx - x) < SKY_W / 2 + 0.02 && Math.abs(sz - z) < SKY_W / 2 + 0.02);
    for (let x = LEFT; x <= RIGHT + 1e-6; x += 0.61) for (let z = BACK; z < FRONT - 0.3; z += 0.61) { if (inSky(x, z + 0.305)) continue; const g = new THREE.BoxGeometry(0.024, 0.012, 0.61); g.translate(x, CEIL - 0.008, z + 0.305); parts.push(g.toNonIndexed()); }
    for (let z = BACK; z <= FRONT + 1e-6; z += 0.61) for (let x = LEFT; x < RIGHT - 0.3; x += 0.61) { if (inSky(x + 0.305, z)) continue; const g = new THREE.BoxGeometry(0.61, 0.012, 0.024); g.translate(x + 0.305, CEIL - 0.008, z); parts.push(g.toNonIndexed()); }
    return mergeGeometries(parts);
  }, []);
  const tro = [];
  for (const z of [-3.6, -0.6, 2.4]) for (const x of [-4.6, -1.6, 1.6, 4.6]) if (!SKY_LIGHTS.some(([sx, sz]) => Math.abs(sx - x) < 1.3 && Math.abs(sz - z) < 1.6)) tro.push([x, z, z === -3.6]);
  return (
    <group>
      <mesh geometry={tiles} material={M.ceil} userData={{ noShadow: true }} />
      <mesh geometry={grid} material={M.grid} userData={{ noShadow: true }} />
      {tro.map(([x, z, on], i) => (
        <group key={i} position={[x, CEIL - 0.016, z]}>
          <mesh rotation-x={Math.PI / 2} material={on ? M.troffer : M.trofferOff} userData={{ noShadow: true }}><planeGeometry args={[0.58, 1.18]} /></mesh>
          <mesh position={[0, -0.006, 0]} material={M.alu} userData={{ noShadow: true }}><boxGeometry args={[0.6, 0.01, 0.02]} /></mesh>
        </group>
      ))}
      {SKY_LIGHTS.map(([x, z], i) => (
        <group key={"s" + i} position={[x, CEIL, z]}>
          {[SKY_W / 2, -SKY_W / 2].map((dz, k) => <mesh key={k} position={[0, 0.175, dz]} material={M.well} userData={{ noShadow: true }}><boxGeometry args={[SKY_W + 0.02, 0.35, 0.02]} /></mesh>)}
          {[SKY_W / 2, -SKY_W / 2].map((dx, k) => <mesh key={"x" + k} position={[dx, 0.175, 0]} material={M.well} userData={{ noShadow: true }}><boxGeometry args={[0.02, 0.35, SKY_W]} /></mesh>)}
          <mesh position={[0, 0.355, 0]} rotation-x={-Math.PI / 2} material={M.glass} userData={{ noShadow: true }}><planeGeometry args={[SKY_W, SKY_W]} /></mesh>
        </group>
      ))}
    </group>
  );
};

// ── outside: a parking lot, a low industrial park, trees, a mercury street lamp, the stars — all inside the fog ─────────────────────
const Stars = () => {
  const g = useMemo(() => {
    const p = [];
    for (let i = 0; i < 900; i++) { const az = rnd(i * 3 + 1) * Math.PI * 2, el = 0.2 + Math.pow(rnd(i * 7 + 2), 0.8) * 1.35, R = 300; p.push(R * Math.cos(el) * Math.sin(az), R * Math.sin(el), R * Math.cos(el) * Math.cos(az)); }
    const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); return b;
  }, []);
  return <points geometry={g}><pointsMaterial color="#C8D8F2" size={1.7} sizeAttenuation={false} fog={false} transparent opacity={0.75} depthWrite={false} /></points>;
};
const Outside = ({ M }) => {
  const blds = useMemo(() => [[-14, -26, 22, 5, 10], [10, -30, 18, 6, 12], [26, -40, 26, 7, 14], [-30, -44, 24, 8, 12], [0, -55, 30, 9, 16]], []);
  const trees = useMemo(() => Array.from({ length: 16 }, (_, i) => [-24 + i * 3.4 + Math.sin(i * 7) * 1.2, -17 - Math.abs(Math.sin(i * 3)) * 3, 3.5 + Math.abs(Math.sin(i * 5)) * 2.5]), []);
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.02, BACK - 40]} material={M.ground} userData={{ noShadow: true }}><planeGeometry args={[160, 76]} /></mesh>
      {blds.map(([x, z, w, h, d], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, h / 2, 0]} material={M.bld} userData={{ noShadow: true }}><boxGeometry args={[w, h, d]} /></mesh>
          {Array.from({ length: 6 }, (_, j) => (j + i) % 3 !== 1 && <mesh key={j} position={[-w / 2 + (j + 0.7) * w / 6.4, h * 0.55, d / 2 + 0.02]} material={M.lit} userData={{ noShadow: true }}><planeGeometry args={[0.9, 0.5]} /></mesh>)}
        </group>
      ))}
      {trees.map(([x, z, h], i) => <mesh key={i} position={[x, h / 2, z]} material={M.tree} userData={{ noShadow: true }}><coneGeometry args={[h * 0.32, h, 9]} /></mesh>)}
      <group position={[4.5, 0, BACK - 9]}>
        <mesh position={[0, 3.6, 0]} userData={{ noShadow: true }}><cylinderGeometry args={[0.06, 0.09, 7.2, 10]} /><meshStandardMaterial color="#1C2838" roughness={0.6} metalness={0.4} /></mesh>
        <mesh position={[-0.95, 7.0, 0]} userData={{ noShadow: true }}><boxGeometry args={[0.5, 0.1, 0.24]} /><meshStandardMaterial color="#E6F0FF" emissive="#D6E6FF" emissiveIntensity={2.2} /></mesh>
        <Glow position={[-0.95, 6.9, 0]} size={3.2} color="#CFE0FF" opacity={0.5} />
      </group>
      <Stars />
      <Sky zenith="#020C20" mid="#082856" horizon="#3A6CB0" glowAt={0.5} radius={380} />
    </group>
  );
};

// ── the ATARI · ENGINEERING wall sign (rev 2, Timur: "make the atari name visual on the wall more detailed and eye-catching"): a real
//   illuminated sign — dimensional CHANNEL LETTERS (plain capitals built as shapes, no logo artwork) with lit white acrylic faces,
//   polished returns and a halo glow on a brushed-navy backer with a lit blue edge, ENGINEERING on a lit strip under them, chrome
//   stand-offs, two wall-washers over it. ─────────────────────────────────────────────────────────────────────────────────────────────
const LH = 0.45, LS = 0.07 * 1.25;   // letter height, stroke
const letterShapes = () => {
  const k = 1.25, P = (pts) => { const sh = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? sh.lineTo(x * k, y * k) : sh.moveTo(x * k, y * k))); return sh; };
  const A = () => { const sh = P([[0, 0], [0.085, 0], [0.104, 0.08], [0.196, 0.08], [0.215, 0], [0.3, 0], [0.19, 0.36], [0.11, 0.36]]);
    const h = new THREE.Path(); [[0.122, 0.142], [0.178, 0.142], [0.15, 0.255]].forEach(([x, y], i) => (i ? h.lineTo(x * k, y * k) : h.moveTo(x * k, y * k))); sh.holes.push(h); return { sh, w: 0.3 * k }; };
  const T = () => ({ sh: P([[0.095, 0], [0.165, 0], [0.165, 0.29], [0.26, 0.29], [0.26, 0.36], [0, 0.36], [0, 0.29], [0.095, 0.29]]), w: 0.26 * k });
  const I = () => ({ sh: P([[0, 0], [0.07, 0], [0.07, 0.36], [0, 0.36]]), w: 0.07 * k });
  const R = () => { const sh = new THREE.Shape(), m = (x, y) => [x * k, y * k];
    sh.moveTo(...m(0, 0)); sh.lineTo(...m(0.07, 0)); sh.lineTo(...m(0.07, 0.15)); sh.lineTo(...m(0.115, 0.15)); sh.lineTo(...m(0.2, 0)); sh.lineTo(...m(0.285, 0)); sh.lineTo(...m(0.198, 0.157));
    sh.absarc(0.16 * k, 0.255 * k, 0.105 * k, -1.2, Math.PI / 2, false); sh.lineTo(...m(0, 0.36)); sh.lineTo(...m(0, 0));
    const h = new THREE.Path(); h.moveTo(...m(0.07, 0.205)); h.lineTo(...m(0.16, 0.205)); h.absarc(0.16 * k, 0.255 * k, 0.05 * k, -Math.PI / 2, Math.PI / 2, false); h.lineTo(...m(0.07, 0.305)); h.lineTo(...m(0.07, 0.205)); sh.holes.push(h);
    return { sh, w: 0.285 * k }; };
  const L = [A(), T(), A(), R(), I()], gap = 0.05 * k; let x = 0; const out = [];
  L.forEach((l) => { out.push({ ...l, x }); x += l.w + gap; });
  const total = x - gap; out.forEach((o) => (o.x -= total / 2));
  return out;
};
const backerTex = () => canvasTex("b40_sign_backer", 2048, 640, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#14345F"); g.addColorStop(1, "#0B2448"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,255,255" : "0,0,0"},${0.02 + rnd(i + 1) * 0.04})`; c.fillRect(0, rnd(i + 2) * h, w, 1); }   // brushed grain
  // the ENGINEERING strip: a lit band with real lettering and two rules
  c.fillStyle = "rgba(10,30,60,0.9)"; c.fillRect(300, 470, w - 600, 110);
  c.fillStyle = "#BFD8F7"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `700 74px ${SANS}`; if ("letterSpacing" in c) c.letterSpacing = "34px"; c.fillText("ENGINEERING", w / 2 + 17, 527); if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.fillStyle = "#7FB4F2"; c.fillRect(300, 470, w - 600, 4); c.fillRect(300, 576, w - 600, 4);
});
const WallSign = ({ M }) => {
  const G = useMemo(() => letterShapes().map((l) => ({ x: l.x, g: new THREE.ExtrudeGeometry(l.sh, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.003, bevelSegments: 2, curveSegments: 18 }) })), []);
  const mats = useMemo(() => ({
    backer: new THREE.MeshStandardMaterial({ map: backerTex(), emissiveMap: backerTex(), emissive: "#FFFFFF", emissiveIntensity: 0.18, roughness: 0.38, metalness: 0.55 }),
    face: new THREE.MeshStandardMaterial({ color: "#F4F8FF", emissive: "#DCEBFF", emissiveIntensity: 0.85, roughness: 0.3 }),
    ret: new THREE.MeshStandardMaterial({ color: "#B9C6D8", roughness: 0.22, metalness: 0.92 }),
    edge: new THREE.MeshStandardMaterial({ color: "#7FB4F2", emissive: "#5EA2F0", emissiveIntensity: 1.6, roughness: 0.4 }),
    frame: new THREE.MeshStandardMaterial({ color: "#C5CFDC", roughness: 0.25, metalness: 0.9 }),
  }), []);
  const W = SIGN.w, H = SIGN.h, base = -0.12;   // the letters' baseline on the backer (backer-local)
  return (
    <group position={[SIGN.x, SIGN.y, BACK + 0.02]}>
      {/* the backer: brushed navy, a polished frame, a lit blue edge line inset all round */}
      <mesh material={mats.backer} position={[0, 0, 0.015]}><boxGeometry args={[W, H, 0.025]} /></mesh>
      {[[0, H / 2 + 0.012, W + 0.05, 0.024], [0, -H / 2 - 0.012, W + 0.05, 0.024]].map(([x, y, w, h], i) => <mesh key={"fh" + i} material={mats.frame} position={[x, y, 0.017]}><boxGeometry args={[w, h, 0.034]} /></mesh>)}
      {[-1, 1].map((sx) => <mesh key={"fv" + sx} material={mats.frame} position={[sx * (W / 2 + 0.012), 0, 0.017]}><boxGeometry args={[0.024, H, 0.034]} /></mesh>)}
      {[[0, H / 2 - 0.045, W - 0.09, 0.008], [0, -H / 2 + 0.045, W - 0.09, 0.008]].map(([x, y, w, h], i) => <mesh key={"eh" + i} material={mats.edge} position={[x, y, 0.0285]}><boxGeometry args={[w, h, 0.003]} /></mesh>)}
      {[-1, 1].map((sx) => <mesh key={"ev" + sx} material={mats.edge} position={[sx * (W / 2 - 0.045), 0, 0.0285]}><boxGeometry args={[0.008, H - 0.09, 0.003]} /></mesh>)}
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <mesh key={i} position={[a * (W / 2 - 0.075), b * (H / 2 - 0.075), 0.034]} rotation-x={Math.PI / 2} material={M.chrome}><cylinderGeometry args={[0.014, 0.014, 0.014, 16]} /></mesh>)}
      {/* the channel letters: 3 cm off the backer on short stand-offs, lit faces, polished returns, a halo glow behind each */}
      {G.map(({ x, g }, i) => (
        <group key={"L" + i} position={[x, base, 0.058]}>
          <mesh geometry={g} material={[mats.face, mats.ret]} castShadow />
          <Glow position={[0.14, LH / 2, -0.035]} size={0.8} color="#8EBBFF" opacity={0.34} />
        </group>
      ))}
      {[-0.7, -0.2, 0.3, 0.75].map((x, i) => <mesh key={"so" + i} position={[x, base + 0.03, 0.043]} rotation-x={Math.PI / 2} material={M.chrome}><cylinderGeometry args={[0.006, 0.006, 0.03, 10]} /></mesh>)}
      {[-0.8, 0.8].map((x, i) => (
        <group key={"l" + i} position={[x, SIGN.h / 2 + 0.16, 0.25]}>
          <mesh material={M.black} rotation-x={0.6}><cylinderGeometry args={[0.05, 0.07, 0.14, 16, 1, true]} /></mesh>
          <Rod a={[0, 0.03, -0.02]} b={[0, 0.03, -0.25]} r={0.008} m={M.black} />
        </group>
      ))}
    </group>
  );
};

// ── an upright arcade cabinet (generic) ───────────────────────────────────────────────────────────────────────────────────────────
const PROFILE = [[40, 0], [740, 0], [740, 1780], [270, 1780], [205, 1755], [205, 1560], [265, 1530], [310, 1490], [235, 1075], [65, 1000], [25, 965], [25, 900], [65, 880], [65, 60], [40, 40]];
const CAB_W = 0.64;
const segPose = (p0, p1, out = 0.004) => {
  const [A, B] = p0[1] < p1[1] ? [p0, p1] : [p1, p0];
  const ay = A[1] / 1000, az = -A[0] / 1000, by = B[1] / 1000, bz = -B[0] / 1000;
  const th = Math.atan2(bz - az, by - ay), L = Math.hypot(bz - az, by - ay);
  const ny = -Math.sin(th), nz = Math.cos(th);
  return { pos: [0, (ay + by) / 2 + ny * out, (az + bz) / 2 + nz * out], rotX: th, L };
};
// the T-molding: a round bead along the profile on both side edges (one merged geometry per cabinet)
const tMolding = () => {
  const parts = [];
  for (let i = 0; i < PROFILE.length; i++) {
    const p = PROFILE[i], q = PROFILE[(i + 1) % PROFILE.length];
    const a = new THREE.Vector3(0, p[1] / 1000, -p[0] / 1000), b = new THREE.Vector3(0, q[1] / 1000, -q[0] / 1000), L = a.distanceTo(b);
    if (L < 1e-3) continue;
    [-1, 1].forEach((sd) => {
      const g = new THREE.CylinderGeometry(0.0055, 0.0055, L + 0.004, 8, 1);
      g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()));
      g.translate(sd * (CAB_W / 2 + 0.001), (a.y + b.y) / 2, (a.z + b.z) / 2); parts.push(g.toNonIndexed());
    });
  }
  return mergeGeometries(parts);
};
// a gently curved CRT face (a subdivided plane bulging toward the viewer)
const crtGeo = (w, h, bulge) => { const g = new THREE.PlaneGeometry(w, h, 16, 16), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / (w / 2), v = p.getY(i) / (h / 2); p.setZ(i, bulge * (1 - 0.5 * (u * u + v * v))); } g.computeVertexNormals(); return g; };
export const Cabinet = ({ position, ry = 0, screen = 0, art = 0, glow = true }) => {
  const G = useMemo(() => {
    const s = new THREE.Shape(); PROFILE.forEach(([d, y], i) => (i ? s.lineTo(d / 1000, y / 1000) : s.moveTo(d / 1000, y / 1000)));
    const g = new THREE.ExtrudeGeometry(s, { depth: CAB_W, bevelEnabled: false });
    g.rotateY(Math.PI / 2); g.translate(-CAB_W / 2, 0, 0); g.computeVertexNormals();
    return { body: g, mold: tMolding() };
  }, []);
  const scr = segPose([310, 1490], [235, 1075], 0.0), mq = segPose([205, 1755], [205, 1560], 0.004), cp = segPose([65, 1000], [235, 1075], 0.0), sp = segPose([265, 1530], [310, 1490], 0.003);
  const crt = useMemo(() => crtGeo(CAB_W - 0.2, scr.L - 0.13, 0.014), []);
  const M = useMemo(() => {
    const side = sideArtTex(art).clone(); side.wrapS = side.wrapT = THREE.ClampToEdgeWrapping; side.repeat.set(1 / 0.78, 1 / 1.82); side.offset.set(-0.02, 0); side.needsUpdate = true;
    const scrT = screenTex(screen), bz = bezelTex(art), pn = panelTex(art), mqT = marqueeTex(art % 2);
    return {
      side: new THREE.MeshStandardMaterial({ map: side, roughness: 0.45, side: THREE.DoubleSide }),
      front: std("#111722", 0.55, 0.1, { side: THREE.DoubleSide }),
      mold: std(art % 2 ? "#C9D2DE" : "#1A1D24", art % 2 ? 0.25 : 0.4, art % 2 ? 0.85 : 0.1),
      crt: new THREE.MeshStandardMaterial({ map: scrT, emissiveMap: scrT, emissive: "#C6DBFF", emissiveIntensity: 1.25, roughness: 0.2 }),
      bezel: new THREE.MeshStandardMaterial({ map: bz, alphaTest: 0.5, roughness: 0.5 }),
      glass: new THREE.MeshPhysicalMaterial({ color: "#B9D2F2", transparent: true, opacity: 0.12, roughness: 0.02, depthWrite: false, envMapIntensity: 1.4 }),
      marq: new THREE.MeshStandardMaterial({ map: mqT, emissiveMap: mqT, emissive: "#FFFFFF", emissiveIntensity: 1.0, roughness: 0.3 }),
      panel: new THREE.MeshStandardMaterial({ map: pn, roughness: 0.35 }),
      grille: std("#0A0C10", 0.7, 0.3), steel: std("#A6B0BC", 0.32, 0.85), steelIn: std("#7D8896", 0.4, 0.8),
      coinLamp: new THREE.MeshStandardMaterial({ color: "#FFB45A", emissive: "#FF9A3A", emissiveIntensity: 2.0 }),
      btn: std(art % 2 ? "#E8EEF8" : "#F0A23A", 0.3, 0.1), knob: std("#0E1218", 0.35, 0.2), stick: std("#AAB4C0", 0.25, 0.9),
      label: new THREE.MeshStandardMaterial({ map: coinLabelTex(), roughness: 0.4 }),
    };
  }, [screen, art]);
  return (
    <group position={position} rotation-y={ry}>
      <mesh geometry={G.body} material={[M.side, M.front]} />
      <mesh geometry={G.mold} material={M.mold} />
      {/* the monitor: the curved CRT, the printed bezel card in front of it, the glass over both */}
      <group position={scr.pos} rotation-x={scr.rotX}>
        <mesh geometry={crt} material={M.crt} position={[0, 0.01, -0.004]} />
        <mesh material={M.bezel} position={[0, 0, 0.006]}><planeGeometry args={[CAB_W - 0.03, scr.L - 0.01]} /></mesh>
        <mesh material={M.glass} position={[0, 0, 0.014]} userData={{ noShadow: true }}><planeGeometry args={[CAB_W - 0.04, scr.L - 0.02]} /></mesh>
      </group>
      {glow && <Glow position={[scr.pos[0], scr.pos[1], scr.pos[2] + 0.14]} size={0.85} color="#9CC2FF" opacity={0.2} />}
      {/* the speaker grille panel under the marquee */}
      <mesh material={M.grille} position={sp.pos} rotation-x={sp.rotX}><planeGeometry args={[CAB_W - 0.08, sp.L - 0.01]} /></mesh>
      {/* the marquee and its chrome retainer strips */}
      <mesh material={M.marq} position={mq.pos} rotation-x={mq.rotX}><planeGeometry args={[CAB_W - 0.04, mq.L - 0.03]} /></mesh>
      {[1, -1].map((sd) => <mesh key={sd} material={M.steel} position={[0, mq.pos[1] + sd * (mq.L / 2 - 0.008), mq.pos[2] + 0.005]}><boxGeometry args={[CAB_W - 0.02, 0.012, 0.008]} /></mesh>)}
      {/* the control panel: its printed overlay, a joystick (dust washer, shaft, ball), two buttons in bezels */}
      <group position={cp.pos} rotation-x={cp.rotX + Math.PI / 2}>
        <mesh material={M.panel} position={[0, 0.0012, 0]} rotation-x={-Math.PI / 2}><planeGeometry args={[CAB_W - 0.02, cp.L - 0.02]} /></mesh>
        <mesh material={M.knob} position={[-0.17, 0.004, 0]}><cylinderGeometry args={[0.03, 0.03, 0.005, 24]} /></mesh>
        <mesh material={M.stick} position={[-0.17, 0.04, 0]}><cylinderGeometry args={[0.005, 0.006, 0.07, 10]} /></mesh>
        <mesh material={M.knob} position={[-0.17, 0.082, 0]}><sphereGeometry args={[0.019, 18, 12]} /></mesh>
        {[0.07, 0.17].map((x, i) => <group key={i} position={[x, 0, 0]}><mesh material={M.steel} position={[0, 0.004, 0]}><cylinderGeometry args={[0.021, 0.021, 0.005, 22]} /></mesh><mesh material={M.btn} position={[0, 0.011, 0]}><cylinderGeometry args={[0.015, 0.016, 0.01, 20]} /></mesh></group>)}
      </group>
      {/* the coin door: frame, inner door, two lit coin entries with return buttons, the lock, the label */}
      <group position={[0, 0.5, -0.059]}>
        <mesh material={M.steel}><boxGeometry args={[0.31, 0.4, 0.008]} /></mesh>
        <mesh material={M.steelIn} position={[0, -0.01, 0.007]}><boxGeometry args={[0.27, 0.34, 0.006]} /></mesh>
        {[-0.065, 0.065].map((x, i) => (
          <group key={i} position={[x, 0.07, 0.013]}>
            <mesh material={M.knob}><boxGeometry args={[0.07, 0.11, 0.006]} /></mesh>
            <mesh material={M.coinLamp} position={[0, 0.02, 0.0045]}><boxGeometry args={[0.006, 0.032, 0.003]} /></mesh>
            <mesh material={M.steel} position={[0, -0.03, 0.006]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.011, 0.011, 0.006, 16]} /></mesh>
          </group>
        ))}
        <mesh material={M.label} position={[0, -0.075, 0.0108]}><planeGeometry args={[0.12, 0.06]} /></mesh>
        <mesh material={M.stick} position={[0.1, -0.13, 0.013]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.009, 0.009, 0.008, 14]} /></mesh>
      </group>
      {/* the kick plate and four levelers */}
      <mesh material={M.steel} position={[0, 0.035, -0.036]}><boxGeometry args={[CAB_W - 0.02, 0.06, 0.004]} /></mesh>
      {[[-1, -0.08], [1, -0.08], [-1, -0.68], [1, -0.68]].map(([a, z], i) => <mesh key={i} material={M.knob} position={[a * (CAB_W / 2 - 0.05), -0.004, z]}><cylinderGeometry args={[0.02, 0.022, 0.008, 12]} /></mesh>)}
    </group>
  );
};

// ── the test bench on the left wall ─────────────────────────────────────────────────────────────────────────────────────────────
const scopeFace = (k) => {
  const c = document.createElement("canvas"); c.width = 512; c.height = 320; const x = c.getContext("2d");
  x.fillStyle = "#2A3240"; x.fillRect(0, 0, 512, 320); x.fillStyle = "#05140F"; x.fillRect(24, 24, 280, 220);
  x.strokeStyle = "rgba(120,200,190,0.35)"; x.lineWidth = 1.5; for (let i = 1; i < 10; i++) { x.beginPath(); x.moveTo(24 + i * 28, 24); x.lineTo(24 + i * 28, 244); x.stroke(); } for (let j = 1; j < 8; j++) { x.beginPath(); x.moveTo(24, 24 + j * 27.5); x.lineTo(304, 24 + j * 27.5); x.stroke(); }
  x.strokeStyle = "#9FF0E0"; x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= 280; i += 2) { const y = 134 + (k ? (i % 56 < 28 ? -40 : 40) : 50 * Math.sin(i / 22)); i ? x.lineTo(24 + i, y) : x.moveTo(24, y); } x.stroke();
  for (let i = 0; i < 6; i++) { const cx = 350 + (i % 2) * 90, cy = 60 + Math.floor(i / 2) * 80; x.fillStyle = "#11151C"; x.beginPath(); x.arc(cx, cy, 26, 0, Math.PI * 2); x.fill(); x.strokeStyle = "#C9D2DE"; x.lineWidth = 3; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + 16, cy - 14); x.stroke(); }
  x.fillStyle = "#C9D2DE"; x.font = "700 20px 'Liberation Sans', sans-serif"; x.fillText(k ? "SIGNAL GENERATOR" : "OSCILLOSCOPE", 24, 290); x.fillText("VOLTS/DIV", 330, 290);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};
const Bench = ({ M }) => {
  const mats = useMemo(() => [0, 1].map((k) => { const t = scopeFace(k); return new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: "#FFFFFF", emissiveIntensity: 0.35, roughness: 0.4 }); }), []);
  const pcb = useMemo(() => std("#1E5A3C", 0.5, 0.1), []), chip = useMemo(() => std("#111318", 0.4, 0.2), []), bins = useMemo(() => std("#2E6FC8", 0.5, 0.05), []);
  const z0 = -3.6, L = 4.4, X = LEFT + 0.42;
  return (
    <group>
      <mesh material={M.lam} position={[X, 0.9, z0 + L / 2]}><boxGeometry args={[0.76, 0.04, L]} /></mesh>
      {[0.05, L - 0.05].map((z, i) => [0.05, 0.7].map((dx, j) => <mesh key={i + "-" + j} material={M.steelDk} position={[X - 0.38 + dx, 0.44, z0 + z]}><boxGeometry args={[0.04, 0.88, 0.04]} /></mesh>))}
      <mesh material={M.steelDk} position={[X, 0.18, z0 + L / 2]}><boxGeometry args={[0.7, 0.02, L - 0.1]} /></mesh>
      {[[z0 + 0.6, 0], [z0 + 1.35, 1], [z0 + 3.2, 0]].map(([z, k], i) => (
        <group key={i} position={[X + 0.02, 0.92, z]}>
          <mesh material={M.steel} position={[-0.05, 0.13, 0]}><boxGeometry args={[0.42, 0.26, 0.4]} /></mesh>
          <mesh material={mats[k]} position={[0.1615, 0.13, 0]} rotation-y={Math.PI / 2}><planeGeometry args={[0.38, 0.24]} /></mesh>
          {[-1, 1].map((s) => <mesh key={s} material={M.black} position={[-0.05, 0.27, s * 0.12]}><boxGeometry args={[0.36, 0.02, 0.03]} /></mesh>)}
        </group>
      ))}
      <group position={[X + 0.12, 0.96, z0 + 2.3]} rotation-z={0.5}>
        <mesh material={pcb}><boxGeometry args={[0.3, 0.003, 0.4]} /></mesh>
        {Array.from({ length: 24 }, (_, i) => <mesh key={i} material={chip} position={[-0.1 + (i % 4) * 0.065, 0.0045, -0.15 + Math.floor(i / 4) * 0.055]}><boxGeometry args={[0.045, 0.006, 0.016]} /></mesh>)}
      </group>
      <mesh material={M.steelDk} position={[X + 0.2, 0.94, z0 + 2.9]}><cylinderGeometry args={[0.05, 0.06, 0.04, 16]} /></mesh>
      <Rod a={[X + 0.2, 0.96, z0 + 2.9]} b={[X + 0.12, 1.12, z0 + 3.0]} r={0.008} m={M.black} />
      <group position={[LEFT + 0.12, 1.55, z0 + L / 2]}>
        <mesh material={M.steelDk}><boxGeometry args={[0.2, 0.7, 2.4]} /></mesh>
        {Array.from({ length: 60 }, (_, i) => <mesh key={i} material={bins} position={[0.105, -0.28 + Math.floor(i / 12) * 0.14, -1.1 + (i % 12) * 0.2]}><boxGeometry args={[0.012, 0.1, 0.16]} /></mesh>)}
      </group>
      <mesh position={[X, 1.95, z0 + L / 2]} userData={{ noShadow: true }}><boxGeometry args={[0.12, 0.03, 2.4]} /><meshStandardMaterial color="#E8F0FF" emissive="#D6E4FA" emissiveIntensity={1.4} /></mesh>
      <pointLight position={[X + 0.2, 1.7, z0 + L / 2]} intensity={1.4} distance={3.5} decay={2} color="#CFE0FA" />
    </group>
  );
};
// ── steel shelving on the right wall: four shelves of labelled cartons ─────────────────────────────────────────────────────────────
const LABELS = ["COIN DOOR ASSY", "MONITOR 19 IN.", "HARNESS", "CONTROL PANEL", "T-MOLDING", "MARQUEE", "POWER SUPPLY", "SPEAKER"];
const Shelving = ({ M }) => {
  const lm = useMemo(() => LABELS.map((t) => new THREE.MeshStandardMaterial({ map: boxLabelTex(t), roughness: 0.7 })), []);
  const X = RIGHT - 0.32, z0 = -4.4;
  return (
    <group>
      {[0, 1].map((u) => (
        <group key={u} position={[X, 0, z0 + u * 2.0]}>
          {[-0.9, 0.9].map((z) => [-0.25, 0.25].map((x) => <mesh key={z + "/" + x} material={M.steelDk} position={[x, 1.0, z]}><boxGeometry args={[0.035, 2.0, 0.035]} /></mesh>))}
          {[0.12, 0.62, 1.12, 1.62].map((y, i) => (
            <group key={i} position={[0, y, 0]}>
              <mesh material={M.steel}><boxGeometry args={[0.55, 0.02, 1.85]} /></mesh>
              {[-0.6, 0, 0.6].map((z, j) => { const k = (u * 12 + i * 3 + j) % LABELS.length, hh = 0.3 + rnd(k + u * 9 + i) * 0.12; return (
                <group key={j} position={[0, 0.01 + hh / 2, z]}>
                  <mesh material={(i + j) % 2 ? M.card : M.cardDk}><boxGeometry args={[0.46, hh, 0.5]} /></mesh>
                  <mesh material={lm[k]} position={[-0.2355, 0, 0]} rotation-y={-Math.PI / 2}><planeGeometry args={[0.3, 0.15]} /></mesh>
                </group>
              ); })}
            </group>
          ))}
        </group>
      ))}
    </group>
  );
};
const Pinboard = () => {
  const cork = useMemo(() => new THREE.MeshStandardMaterial({ map: noiseTex("cork", "#8A6A48", 40, [2, 1]), roughness: 0.95 }), []);
  const s0 = useMemo(() => new THREE.MeshStandardMaterial({ map: noticeTex(0), roughness: 0.85 }), []);
  const s1 = useMemo(() => new THREE.MeshStandardMaterial({ map: noticeTex(1), roughness: 0.85 }), []);
  return (
    <group position={[-3.6, 1.6, BACK + 0.01]}>
      <mesh material={cork} position={[0, 0, 0.012]}><boxGeometry args={[0.9, 0.6, 0.02]} /></mesh>
      <mesh position={[0, 0, 0.006]}><boxGeometry args={[0.94, 0.64, 0.012]} /><meshStandardMaterial color="#6E5A42" roughness={0.6} /></mesh>
      <mesh material={s0} position={[-0.2, 0.01, 0.028]} rotation-z={0.03}><boxGeometry args={[0.24, 0.31, 0.0008]} /></mesh>
      <mesh material={s1} position={[0.2, -0.02, 0.028]} rotation-z={-0.04}><boxGeometry args={[0.24, 0.31, 0.0008]} /></mesh>
    </group>
  );
};

/** the whole floor (the drafting tables and Wayne's desk are placed by the stations) */
export const Room = () => {
  const M = useRoomMats();
  return (
    <group>
      <Shell M={M} />
      <Outside M={M} />
      <WallSign M={M} />
      <Pinboard />
      {CAB_ROW.map((x, i) => <Cabinet key={i} position={[x, 0, BACK + 0.82]} ry={(i - 2.5) * -0.015} screen={[0, 3, 1, 3, 0, 2][i]} art={i} glow={i !== 3} />)}
      <Bench M={M} />
      <Shelving M={M} />
      {/* the night's light: one cool troffer row at the back (emissive + two soft lights), the monitors' spill */}
      {[-1.6, 1.6].map((x, i) => <pointLight key={i} position={[x, CEIL - 0.3, -3.6]} intensity={2.2} distance={6} decay={2} color="#CFE0FA" />)}
      <pointLight position={[0.3, 1.3, BACK + 2.0]} intensity={1.2} distance={4} decay={2} color="#9CC2FF" />
      <ShadeLayer build={(s) => {
        CAB_ROW.forEach((x) => s.floor("rect", [x, 0.002, BACK + 0.45], 0.78, 0.92, 0, 0.5));
        s.edge([(LEFT + RIGHT) / 2, 0.002, BACK + 0.012], [1, 0, 0], [0, 0, 1], RIGHT - LEFT, 0.4, 0.35);
        s.edge([LEFT + 0.012, 0.002, (BACK + FRONT) / 2], [0, 0, 1], [1, 0, 0], FRONT - BACK, 0.4, 0.3);
        s.edge([RIGHT - 0.012, 0.002, (BACK + FRONT) / 2], [0, 0, 1], [-1, 0, 0], FRONT - BACK, 0.4, 0.3);
        s.floor("rect", [LEFT + 0.42, 0.002, -1.4], 0.9, 4.5, 0, 0.45);
        s.floor("rect", [RIGHT - 0.32, 0.002, -3.4], 0.7, 4.2, 0, 0.45);
      }} />
    </group>
  );
};
