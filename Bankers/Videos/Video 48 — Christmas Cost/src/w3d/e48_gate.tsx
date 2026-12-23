// @ts-nocheck
// ★ V48 builder E — THE GATE LOUNGE: a carpeted gate at dusk in falling snow. Through the big aluminium-framed glazing the narrow-body stands
//   nose-in at its jet bridge while the hydrant dispenser fuels the right wing (the hose hangs from the wing: the hand-over to the pump hose);
//   baggage carts, cones, chocks, the opposite pier with its lit gates. The gate screen hangs from the ceiling on two drop rods.
//   Local: lounge floor y = 0, apron y = −4.5, glass at z = GZ, the camera looks −z.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { B, Cyl, Blob, T, TN, S, planeG } from "./req_kit";
import { Snow } from "./req_snow";
import { V, Pl, Print, Tube, Bar, line, planeIcon, screenMat, glassM, snowM, Garland, Poinsettia, bankG, lathe } from "./e48_kit";
import { Airliner, PL } from "./e48_plane";
import { Suitcase } from "./e48_bag";

export const GZ = -4.4, AP = -4.5;
export const SCR = { w: 1.28, h: 0.72, c: [0, 2.3, -2.6] };
export const PLANE = { p: [0.15, AP + PL.GROUND, -13.6], ry: (80 * Math.PI) / 180 };
/** a point of the aeroplane (its local axes) in the gate's local coords */
export const onPlane = (x, y, z) => { const c = Math.cos(PLANE.ry), s = Math.sin(PLANE.ry); return [PLANE.p[0] + x * c + z * s, PLANE.p[1] + y, PLANE.p[2] - x * s + z * c]; };

// ── the gate screen: step 0 = AIRFARE alone; 1…5 AIRFARE rises to its line; 6…8 the figure wipes up into place
export const SCR_STEPS = 8;
const gateScreen = (k) => canvasTex("e48_gate_scr3_" + k, 2560, 1440, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0A3A78"); g.addColorStop(1, "#052450"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "#031A3A"; c.fillRect(0, 0, w, 210);
  planeIcon(c, 150, 105, 130, Math.PI / 2, "#FFC97A");
  line(c, "GATE", 260, 142, 76, { align: "left", w: 800 });
  line(c, "NOW BOARDING", w - 100, 142, 76, { align: "right", w: 700, color: "#FFC97A" });
  c.fillStyle = "#2C6FC4"; c.fillRect(0, 210, w, 8);
  const e = Math.min(1, k / 5), s = e * e * (3 - 2 * e);
  line(c, "AIRFARE", w / 2, 990 + (570 - 990) * s, 330 + (218 - 330) * s, { w: 800, max: 2200, track: 0.03 });
  if (k > 5) { const q = (k - 5) / 3; c.save(); c.beginPath(); c.rect(0, 1290 - 640 * q, w, 640 * q); c.clip(); line(c, "+29.7%", w / 2, 1225 + 90 * (1 - q), 470, { w: 900, color: "#FFFFFF", max: 2300 }); c.restore(); }
});
const Screen = ({ k, m }) => {
  const mats = useMemo(() => [...Array(SCR_STEPS + 1)].map((_, i) => screenMat(gateScreen(i), 0.95)), []);
  const { w, h, c } = SCR, by = c[1] + h / 2;
  return (
    <group>
      <V s={[w + 0.05, h + 0.05, 0.05]} p={[c[0], c[1], c[2] - 0.032]} m={m.black} bev={0.012} />
      {[[w + 0.05, 0.025, 0, h / 2 + 0.0125], [w + 0.05, 0.025, 0, -h / 2 - 0.0125], [0.025, h, -w / 2 - 0.0125, 0], [0.025, h, w / 2 + 0.0125, 0]].map(([a, b, x, y], i) => <V key={i} s={[a, b, 0.018]} p={[c[0] + x, c[1] + y, c[2] + 0.001]} m={m.black} bev={0.004} />)}
      <Print w={w} h={h} p={[c[0], c[1], c[2]]} m={mats[k]} />
      <V s={[0.5, 0.3, 0.05]} p={[c[0], c[1], c[2] - 0.08]} m={m.dark} />
      {[-0.42, 0.42].map((x) => <group key={x}><Cyl p={[c[0] + x, (by + 4.6) / 2, c[2] - 0.06]} r0={0.016} h={4.6 - by + 0.3} m={m.alu} /><Cyl p={[c[0] + x, 4.56, c[2] - 0.06]} r0={0.06} h={0.05} m={m.alu} /><V s={[0.07, 0.26, 0.03]} p={[c[0] + x, by - 0.13, c[2] - 0.072]} m={m.alu} /></group>)}
    </group>
  );
};

// ── beam seating (seen from behind): leather seats on an aluminium beam
const Seats = ({ p, ry = 0, n = 4, m }) => (
  <group position={p} rotation={[0, ry, 0]}>
    <V s={[n * 0.6, 0.06, 0.08]} p={[0, 0.36, 0]} m={m.alu} />
    {[-1, 1].map((sd) => <group key={sd} position={[sd * (n * 0.3 - 0.35), 0, 0]}><V s={[0.05, 0.36, 0.06]} p={[0, 0.18, 0]} m={m.alu} /><V s={[0.07, 0.035, 0.62]} p={[0, 0.018, 0]} m={m.alu} bev={0.015} /></group>)}
    {[...Array(n)].map((_, i) => { const x = (i - (n - 1) / 2) * 0.6; return (
      <group key={i} position={[x, 0, 0]}>
        <V s={[0.53, 0.075, 0.5]} p={[0, 0.43, -0.1]} r={[0.06, 0, 0]} m={m.leather} bev={0.03} />
        <V s={[0.53, 0.52, 0.06]} p={[0, 0.7, 0.18]} r={[0.2, 0, 0]} m={m.leather} bev={0.028} />
        <V s={[0.47, 0.44, 0.012]} p={[0, 0.7, 0.216]} r={[0.2, 0, 0]} m={m.back} bev={0.005} />{[-0.12, 0, 0.12].map((q) => <V key={q} s={[0.43, 0.004, 0.006]} p={[0, 0.7 + q * 0.98, 0.2225 + q * 0.2]} r={[0.2, 0, 0]} m={m.black} bev={0.001} />)}
        <V s={[0.06, 0.2, 0.03]} p={[0, 0.44, 0.13]} m={m.alu} />
      </group>); })}
    {[...Array(n + 1)].map((_, i) => { const x = (i - n / 2) * 0.6; return <group key={i} position={[x, 0, 0]}><V s={[0.03, 0.24, 0.035]} p={[0, 0.5, 0.05]} m={m.alu} /><V s={[0.045, 0.025, 0.34]} p={[0, 0.63, -0.04]} m={m.black} bev={0.01} /></group>; })}
  </group>
);
// ── the gate desk: walnut front, a navy panel with GATE
const Desk = ({ p, ry, m }) => {
  const sign = canvasTex("e48_gdesk", 1536, 512, (c, w, h) => { c.fillStyle = "#0B2C57"; c.fillRect(0, 0, w, h); planeIcon(c, 330, h / 2, 250, 0, "#EAF1FA"); line(c, "GATE", 560, h / 2 + 92, 184, { align: "left", w: 800, color: "#EAF1FA", max: 860 }); });
  const sm = useMemo(() => new THREE.MeshStandardMaterial({ map: sign, roughness: 0.4, emissive: "#FFFFFF", emissiveMap: sign, emissiveIntensity: 0.35 }), [sign]);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <V s={[1.3, 0.98, 0.55]} p={[0, 0.51, 0]} m={m.wood} bev={0.01} /><V s={[1.24, 0.06, 0.5]} p={[0, 0.035, 0]} m={m.dark} />
      <V s={[1.4, 0.045, 0.66]} p={[0, 1.03, 0]} m={m.stone} bev={0.012} />
      <V s={[0.98, 0.34, 0.02]} p={[0, 0.66, 0.286]} m={m.alu} /><Print w={0.94} h={0.3133} p={[0, 0.66, 0.302]} m={sm} />
    </group>
  );
};

// ── outside ──────────────────────────────────────────────────────────────────────────────────────
const JetBridge = ({ m }) => {
  // from the terminal's right-hand corner to the port front door; two telescoping corrugated tunnels, the cab and its canopy, the drive column
  const door = onPlane(4.6, -0.35, PL.R);
  const a = [7.6, -0.1, -6.2], cab = [door[0] + 1.75, door[1] - 0.05, door[2] + 0.35];
  const d = [cab[0] - a[0], cab[1] - a[1], cab[2] - a[2]], l = Math.hypot(...d), yaw = Math.atan2(-d[0], -d[2]), pit = Math.asin(d[1] / l);
  const at = (t) => [a[0] + d[0] * t, a[1] + d[1] * t, a[2] + d[2] * t];
  const tun = (t0, t1, w, h, mt) => { const c = at((t0 + t1) / 2), L = l * (t1 - t0), nR = Math.max(2, Math.round(L / 1.5)); return (
    <group position={c} rotation={[pit, yaw, 0, "YXZ"]}>
      <B s={[w, h, L]} m={mt} />
      {[-1, 1].map((s) => <group key={s}><B s={[0.12, 0.14, L + 0.02]} p={[s * w / 2, h / 2, 0]} m={m.steel} /><B s={[0.12, 0.16, L + 0.02]} p={[s * w / 2, -h / 2, 0]} m={m.steel} />
        {[...Array(nR)].map((_, i) => <B key={i} s={[0.06, h, 0.07]} p={[s * (w / 2 + 0.02), 0, -L / 2 + 0.1 + (i / (nR - 1)) * (L - 0.2)]} m={m.steel} />)}
        <B s={[0.03, 0.62, L * 0.86]} p={[s * (w / 2 + 0.012), 0.32, 0]} m={m.lit} /></group>)}
      <B s={[w + 0.05, 0.09, L]} p={[0, h / 2 + 0.1, 0]} m={m.snow} />
      <B s={[w + 0.14, h + 0.16, 0.16]} p={[0, 0, L / 2 - 0.08]} m={m.steel} /><B s={[w + 0.14, h + 0.16, 0.16]} p={[0, 0, -L / 2 + 0.08]} m={m.steel} />
    </group>); };
  const col = at(0.74);
  return (
    <group>
      {tun(0, 0.6, 2.3, 2.5, m.corr)}{tun(0.52, 0.97, 2.02, 2.24, m.corr)}
      {/* the cab, turned square to the fuselage, and the pleated canopy against the skin */}
      <group position={cab} rotation={[0, PLANE.ry, 0]}>
        <B s={[2.9, 2.75, 2.1]} p={[0, 0.02, 0.35]} m={m.white} /><B s={[3.0, 0.12, 2.2]} p={[0, 1.46, 0.35]} m={m.snow} />
        <B s={[0.04, 0.9, 1.3]} p={[-1.47, 0.35, 0.4]} m={m.lit} />
        {[0, 1, 2, 3, 4].map((i) => <group key={i} position={[0, 0.05, -0.78 - i * 0.14]}><B s={[2.5 - 0.03 * (i % 2), 0.12, 0.1]} p={[0, 1.24, 0]} m={m.canvas} />{[-1, 1].map((s) => <B key={s} s={[0.12, 2.5, 0.1]} p={[s * (1.22 - 0.02 * (i % 2)), 0, 0]} m={m.canvas} />)}<B s={[2.5, 0.1, 0.1]} p={[0, -1.24, 0]} m={m.steel} /></group>)}
      </group>
      {/* the drive column: two legs, the bogie with its tyres */}
      <group position={[col[0], 0, col[2]]} rotation={[0, yaw, 0]}>
        {[-1.35, 1.35].map((x) => <B key={x} s={[0.26, col[1] - AP + 0.7, 0.26]} p={[x, (col[1] + AP) / 2 + 0.3, 0]} m={m.steel} />)}
        <B s={[3.1, 0.3, 0.42]} p={[0, AP + 0.75, 0]} m={m.yellow} /><B s={[3.0, 0.24, 0.3]} p={[0, col[1] - 1.45, 0]} m={m.steel} />
        {[-0.6, 0.6].map((x) => <Cyl key={x} p={[x, AP + 0.5, 0]} r0={0.5} h={0.34} rot={[0, 0, Math.PI / 2]} m={m.tyre} />)}
        {[-0.6, 0.6].map((x) => <Cyl key={x} p={[x, AP + 0.5, 0]} r0={0.24} h={0.36} rot={[0, 0, Math.PI / 2]} m={m.white} />)}
      </group>
      {/* the rotunda and its pier */}
      <Cyl p={[a[0], a[1], a[2] + 0.6]} r0={1.75} h={2.9} m={m.white} /><Cyl p={[a[0], (AP + a[1] - 1.4) / 2, a[2] + 0.6]} r0={0.5} h={a[1] - 1.4 - AP} m={m.steel} />
    </group>
  );
};
const wheelG = (r, w) => lathe([[r * 0.45, -w / 2], [r * 0.9, -w / 2], [r, -w * 0.32], [r, w * 0.32], [r * 0.9, w / 2], [r * 0.45, w / 2]], 32);
const Wh = ({ p, r = 0.4, w = 0.24, m }) => <group position={p} rotation={[0, 0, Math.PI / 2]}><mesh geometry={useMemo(() => wheelG(r, w), [])} material={m.tyre} /><mesh geometry={useMemo(() => new THREE.CylinderGeometry(r * 0.5, r * 0.5, w * 0.7, 24), [])} material={m.alu} /></group>;
/** where the hose leaves the wing, in local coords */
export const COUPLING = onPlane(16.9, -0.5, -10.9);
const FuelTruck = ({ m }) => {
  const [cx, cy, cz] = COUPLING;
  const label = canvasTex("e48_fuel", 1024, 256, (c, w, h) => { c.fillStyle = "#12417E"; c.fillRect(0, 0, w, h); line(c, "JET FUEL", w / 2, 178, 108, { w: 800, max: 900 }); });
  const lm = useMemo(() => new THREE.MeshStandardMaterial({ map: label, roughness: 0.45 }), [label]);
  const reel = useMemo(() => new THREE.TorusGeometry(0.34, 0.06, 14, 40), []);
  const T0 = [cx - 3.1, AP, cz + 1.7];                          // the truck stands ahead of the wing, side on to the terminal
  return (
    <group>
      <group position={T0} rotation={[0, 0.12, 0]}>
        <V s={[5.2, 0.22, 1.7]} p={[0, 0.72, 0]} m={m.dark} />
        <V s={[1.45, 1.5, 2.0]} p={[-1.95, 1.42, 0]} m={m.white} bev={0.12} /><V s={[1.0, 0.62, 2.03]} p={[-1.98, 1.78, 0]} m={m.dkglass} bev={0.05} /><V s={[1.6, 0.1, 2.06]} p={[-1.95, 2.21, 0]} m={m.snow} bev={0.04} />
        <V s={[3.35, 1.15, 1.95]} p={[0.75, 1.4, 0]} m={m.navy} bev={0.05} /><Print w={2.0} h={0.5} p={[0.95, 1.5, 0.99]} m={lm} />
        <V s={[3.3, 0.07, 1.9]} p={[0.75, 2.02, 0]} m={m.snow} bev={0.03} /><V s={[3.36, 0.16, 0.02]} p={[0.75, 0.92, 0.985]} m={m.yellow} />
        {[-1.95, 1.4].map((x) => [-0.85, 0.85].map((z) => <group key={x + "" + z} position={[x, 0.46, z]} rotation={[0, Math.PI / 2, 0]}><Wh p={[0, 0, 0]} r={0.46} w={0.28} m={m} /></group>))}
        <mesh position={[-0.6, 1.35, 1.03]} geometry={reel} material={m.hose} /><Cyl p={[-0.6, 1.35, 1.0]} r0={0.27} h={0.06} rot={[Math.PI / 2, 0, 0]} m={m.alu} />
        <Cyl p={[-1.95, 2.34, 0.4]} r0={0.07} h={0.16} m={m.amber} />
      </group>
      {/* the lift platform under the coupling, with its rails */}
      <group position={[cx + 0.35, AP, cz - 1.0]}>
        <V s={[1.5, 0.08, 1.2]} p={[0, 1.15, 0]} m={m.yellow} />{[-0.65, 0.65].map((x) => [-0.5, 0.5].map((z) => <Bar key={x + "" + z} a={[x, 0.05, z]} b={[-x, 1.12, z]} r={0.035} m={m.steel} />))}<V s={[1.6, 0.1, 1.3]} p={[0, 0.12, 0]} m={m.dark} />
        {[-0.7, 0, 0.7].map((x) => <Bar key={x} a={[x, 1.15, 0.56]} b={[x, 2.1, 0.56]} r={0.022} m={m.yellow} />)}{[1.65, 2.1].map((y) => <Bar key={y} a={[-0.7, y, 0.56]} b={[0.7, y, 0.56]} r={0.022} m={m.yellow} />)}
      </group>
      {/* the coupling and the two black hoses hanging from the wing, looping back to the truck */}
      {[0, 0.42].map((dx, i) => <group key={i}><Cyl p={[cx + dx, cy + 0.02, cz]} r0={0.1} h={0.26} m={m.alu} /><Tube pts={[[cx + dx, cy - 0.1, cz], [cx + dx + 0.02, cy - 0.9, cz + 0.05], [cx + dx - 0.05, cy - 2.0, cz + 0.2], [cx + dx - 0.35, AP + 0.55, cz + 0.55], [cx + dx - 0.95, AP + 0.5, cz + 0.95], [cx + dx - 1.4, AP + 0.95, cz + 1.2]]} r={0.1} m={m.hose} seg={70} />
        {[0.3, 0.9, 1.5].map((q) => <Cyl key={q} p={[cx + dx + 0.01, cy - q, cz + 0.03 + 0.04 * q]} r0={0.112} h={0.1} m={m.yellow} />)}</group>)}
      <Blob p={[T0[0], AP + 0.03, T0[2]]} w={6.6} d={3.2} k={0.6} />
    </group>
  );
};
const BagCart = ({ p, ry, m, seed }) => (
  <group position={p} rotation={[0, ry, 0]}>
    <V s={[2.9, 0.12, 1.5]} p={[0, 0.55, 0]} m={m.steel} /><V s={[2.9, 0.07, 1.56]} p={[0, 2.05, 0]} m={m.navy} /><V s={[2.86, 0.06, 1.52]} p={[0, 2.12, 0]} m={m.snow} bev={0.03} />
    {[-1.4, 1.4].map((x) => [-0.7, 0.7].map((z) => <V key={x + "" + z} s={[0.06, 1.5, 0.06]} p={[x, 1.3, z]} m={m.steel} />))}
    <V s={[2.8, 1.35, 0.03]} p={[0, 1.33, -0.71]} m={m.navy} />
    {[-1.0, 1.0].map((x) => [-0.62, 0.62].map((z) => <group key={x + "" + z} position={[x, 0.26, z]} rotation={[0, Math.PI / 2, 0]}><Wh p={[0, 0, 0]} r={0.26} w={0.16} m={m} /></group>))}
    {[...Array(6)].map((_, i) => { const w = 0.68 + 0.14 * rnd(i + seed), col = ["#1E3E6B", "#6E2430", "#2B2F36", "#4D5B3C", "#7A5230", "#33566E"][Math.floor(rnd(i * 3 + seed) * 6)]; return <V key={i} s={[w, 0.42, 0.62]} p={[-0.93 + (i % 3) * 0.93, 0.83 + Math.floor(i / 3) * 0.43, 0.25 - 0.1 * rnd(i * 5)]} m={TN("Fabric030", 0.3, col, { rough: 0.8 })} bev={0.07} />; })}
    <Bar a={[1.45, 0.45, 0]} b={[2.2, 0.36, 0]} r={0.035} m={m.steel} />
  </group>
);
const Cone = ({ p, m }) => <group position={p}><V s={[0.42, 0.04, 0.42]} p={[0, 0.02, 0]} m={m.rubber} /><mesh position={[0, 0.4, 0]} geometry={useMemo(() => new THREE.CylinderGeometry(0.03, 0.15, 0.72, 28), [])} material={m.orange} /><mesh position={[0, 0.46, 0]} geometry={useMemo(() => new THREE.CylinderGeometry(0.075, 0.108, 0.16, 28), [])} material={m.reflect} /></group>;

// the opposite pier: a real curtain wall, gate rooms lit behind it
const pierTex = () => canvasTex("e48_pier_v1", 2048, 512, (c, w, h) => {
  c.fillStyle = "#20324E"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 16; i++) {
    const x = i * 128 + 8, on = rnd(i * 7 + 2); const g = c.createLinearGradient(0, 110, 0, 380); g.addColorStop(0, on > 0.25 ? "#FFDDA6" : "#53709B"); g.addColorStop(1, on > 0.25 ? "#B98A4E" : "#2A4470"); c.fillStyle = g; c.fillRect(x, 110, 112, 270);
    c.fillStyle = "rgba(255,246,224,0.95)"; for (let q = 0; q < 3; q++) c.fillRect(x + 8 + q * 36, 128, 24, 5);
    c.fillStyle = "rgba(24,28,38,0.88)"; for (let q = 0; q < 5; q++) if (rnd(i * 31 + q) > 0.35) { const px = x + 10 + q * 20 + 6 * rnd(q + i), hh = 58 + 16 * rnd(q * 3 + i); c.beginPath(); c.arc(px + 7, 380 - hh, 7, 0, 7); c.fill(); c.beginPath(); c.roundRect(px, 380 - hh + 8, 15, hh - 8, 5); c.fill(); }
    c.fillStyle = "#101B2C"; c.fillRect(x + 6, 330, 58, 50);
  }
  c.fillStyle = "#0E1B30"; for (let i = 0; i <= 16; i++) c.fillRect(i * 128 - 5, 90, 12, 300); c.fillRect(0, 92, w, 16); c.fillRect(0, 380, w, 14); c.fillRect(0, 236, w, 6);
  c.fillStyle = "#33496B"; c.fillRect(0, 394, w, 118); c.fillStyle = "rgba(10,20,36,0.5)"; for (let i = 0; i < 32; i++) c.fillRect(i * 64, 394, 3, 118);
  c.fillStyle = "#D8E3F2"; c.fillRect(0, 70, w, 18);
});

export const GateSet = ({ f, k, f0 }) => {
  const m = useMemo(() => ({
    alu: TN("Metal009", 0.5, "#A9B4C2", { rough: 0.38, metal: 0.85 }), frame: TN("Metal009", 0.6, "#5D6B7E", { rough: 0.42, metal: 0.75 }), dark: TN("Metal009", 0.5, "#1C222B", { rough: 0.5, metal: 0.5 }), black: S("#0B0D11", 0.4, 0.1),
    back: TN("brown_leather", 0.3, "#2C3A54", { rough: 0.6, ns: 1.4 }), coat: TN("Fabric030", 0.25, "#8A6A48", { rough: 0.95 }), leather: TN("brown_leather", 0.35, "#1B2434", { rough: 0.62, ns: 1.2 }), wood: T("walnut_veneer", 1.0, { color: "#A8795A", rough: 0.7 }), stone: T("Marble012", 0.8, { color: "#DADFE8", rough: 0.5 }),
    carpet: T("Carpet012", 0.9, { color: "#7F95BD" }), tile: T("granite_tile", 1.2, { color: "#B4BECC", rough: 0.75 }), ceil: T("OfficeCeiling001", 3.6, { color: "#C6D0DE" }), plaster: T("painted_plaster_wall", 1.6, { color: "#B6C2D2" }),
    apron: T("concrete_floor_02", 5, { color: "#6E7C92", rough: 0.85 }), snow: snowM(2.2, "#DCE6F5"), corr: TN("box_profile_metal_sheet", 1.6, "#C3CCD8", { rough: 0.55, metal: 0.25 }),
    steel: TN("Metal009", 0.8, "#66748A", { rough: 0.5, metal: 0.6 }), white: TN("Metal009", 1.0, "#DDE4EC", { rough: 0.45, metal: 0.1, ns: 0.4 }), navy: TN("Metal009", 1.0, "#17427C", { rough: 0.45, metal: 0.15, ns: 0.4 }),
    yellow: TN("Metal009", 0.7, "#D9A92C", { rough: 0.5, metal: 0.15 }), hose: TN("Fabric030", 0.12, "#15171B", { rough: 0.7 }), tyre: TN("Fabric030", 0.2, "#17191D", { rough: 0.95 }), rubber: S("#17181A", 0.9), canvas: TN("Fabric030", 0.3, "#2A3546", { rough: 0.9 }),
    orange: TN("Fabric030", 0.4, "#E0581E", { rough: 0.6, ns: 0.2 }), reflect: S("#E8EEF5", 0.35, 0.1), amber: new THREE.MeshStandardMaterial({ color: "#FFB23A", emissive: "#FF9A1E", emissiveIntensity: 1.4 }),
    lit: new THREE.MeshStandardMaterial({ color: "#2A2118", roughness: 0.3, emissive: "#F2C487", emissiveIntensity: 0.75 }), dkglass: S("#0C1420", 0.08, 0.2), paintY: TN("concrete_floor_02", 2, "#C99B2A", { rough: 0.9 }), paintW: TN("concrete_floor_02", 2, "#B9C4D4", { rough: 0.9 }),
    lamp: new THREE.MeshBasicMaterial({ color: "#FFF1D8", toneMapped: false }), glass: glassM("#BFD4EE", 0.07),
  }), []);
  const pier = pierTex(); const pm = useMemo(() => { const t = pier.clone(); t.wrapS = THREE.RepeatWrapping; t.repeat.set(2, 1); t.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.4, emissive: "#FFFFFF", emissiveMap: t, emissiveIntensity: 0.7 }); }, [pier]);
  const dome = canvasTex("e48_dome2", 2048, 1024, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0C2B58"); g.addColorStop(0.3, "#1D437A"); g.addColorStop(0.5, "#3A659F"); g.addColorStop(1, "#3A659F"); c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 520; i++) { const x = rnd(i * 3 + 1) * w, y = h * (0.12 + 0.37 * rnd(i * 5 + 2)), L = 40 + 150 * rnd(i * 7), t = 10 + 26 * rnd(i * 11), A = 0.03 + 0.09 * rnd(i * 13), rgb = rnd(i * 17) > 0.4 ? "120,154,200" : "14,40,82"; const q = c.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${rgb},${A})`); q.addColorStop(1, `rgba(${rgb},0)`); c.save(); c.translate(x, y); c.scale(L, t); c.fillStyle = q; c.fillRect(-1, -1, 2, 2); c.restore(); } });
  const domeM = useMemo(() => new THREE.MeshBasicMaterial({ map: dome, side: THREE.BackSide, fog: false, depthWrite: false }), [dome]);
  const banks = useMemo(() => [bankG(70, 3.4, 1.15, 2, 14, 180), bankG(26, 2.2, 0.55, 5, 10, 90)], []);
  const patches = useMemo(() => [...Array(16)].map((_, i) => ({ p: [-15 + 30 * rnd(i * 3 + 1), AP + 0.006 + i * 0.0006, -9 - 34 * rnd(i * 5 + 2)], g: bankG(2 + 5 * rnd(i), 1.2 + 2.4 * rnd(i * 7), 0.05, i * 3 + 1, 12, 24), r: rnd(i * 11) * 3 })), []);
  const nose = onPlane(4.4, 0, 0), dir = [-Math.cos(PLANE.ry), Math.sin(PLANE.ry)];
  const mull = [-6.98, -4.08, -1.18, 1.72, 4.62, 6.98];
  return (
    <group>
      {/* ── the lounge */}
      <Pl w={14} h={1.6} p={[0, 0, GZ + 0.86]} r={[-Math.PI / 2, 0, 0]} m={m.tile} ns={false} /><Pl w={14} h={10} p={[0, 0.002, GZ + 1.66 + 5]} r={[-Math.PI / 2, 0, 0]} m={m.carpet} ns={false} /><V s={[14, 0.012, 0.03]} p={[0, 0.004, GZ + 1.66]} m={m.alu} />
      <Pl w={14} h={11} p={[0, 4.6, GZ + 5.4]} r={[Math.PI / 2, 0, 0]} m={m.ceil} />
      {[-3.1, -0.9, 1.3, 3.5].map((x) => <group key={x}><V s={[0.16, 0.05, 7]} p={[x, 4.585, GZ + 4.4]} m={m.frame} ns /><mesh position={[x, 4.55, GZ + 4.4]} userData={{ noShadow: true }} material={m.lamp}><boxGeometry args={[0.11, 0.012, 6.9]} /></mesh></group>)}
      {[-7, 7].map((x) => <B key={x} s={[0.2, 4.6, 11]} p={[x, 2.3, GZ + 5.4]} m={m.plaster} />)}
      {/* ── the glazing: sill, mullions with their caps, transoms, handrail, glass panes */}
      <B s={[14, 0.2, 0.34]} p={[0, 0.1, GZ]} m={m.frame} /><B s={[14, 0.3, 0.36]} p={[0, 4.46, GZ]} m={m.frame} />
      {mull.map((x) => <group key={x}><V s={[0.075, 4.3, 0.2]} p={[x, 2.25, GZ]} m={m.frame} bev={0.01} /><V s={[0.05, 4.3, 0.02]} p={[x, 2.25, GZ + 0.112]} m={m.alu} bev={0.004} /></group>)}
      <V s={[14, 0.07, 0.15]} p={[0, 3.36, GZ]} m={m.frame} />
      <mesh position={[0, 2.3, GZ - 0.01]} material={m.glass} userData={{ noShadow: true }} renderOrder={3}><planeGeometry args={[14, 4.2]} /></mesh>
      {[0, 1, 2, 3, 4].map((i) => <B key={i} s={[(mull[i + 1] - mull[i]) - 0.12, 0.05 + 0.02 * rnd(i), 0.09]} p={[(mull[i] + mull[i + 1]) / 2, 0.23, GZ - 0.13]} m={m.snow} />)}
      <Garland x0={-6.98} x1={7.52} y={3.3} z={GZ + 0.13} n={5} sag={0.2} seed={4} />
      <Screen k={k} m={m} />
      <Seats p={[-0.95, 0, GZ + 1.02]} m={m} n={4} /><Seats p={[-4.0, 0, GZ + 1.02]} m={m} n={4} />
      <V s={[0.42, 0.09, 0.34]} p={[-0.05, 0.53, GZ + 0.9]} r={[0.06, 0.1, 0]} m={m.coat} bev={0.04} /><V s={[0.4, 0.07, 0.3]} p={[-0.04, 0.6, GZ + 0.9]} r={[0.06, -0.08, 0.03]} m={m.coat} bev={0.034} />
      <Desk p={[1.32, 0, GZ + 1.75]} ry={-0.32} m={m} /><Poinsettia p={[1.02, 1.055, GZ + 1.68]} s={1.05} seed={2} />
      <group position={[0.52, 0, GZ + 1.15]} rotation={[0, 0.5, 0]}><Suitcase color="#8E2B33" h={0.56} tag={false} handle={0.3} /></group>
      {/* ── the apron */}
      <Pl w={160} h={110} p={[0, AP, GZ - 55]} r={[-Math.PI / 2, 0, 0]} m={m.apron} ns={false} />
      <mesh position={[nose[0] + dir[0] * -6, AP + 0.012, nose[2] + dir[1] * -6]} rotation={[-Math.PI / 2, 0, PLANE.ry - Math.PI / 2]} geometry={planeG(0.2, 30)} material={m.paintY} />
      <mesh position={[nose[0], AP + 0.018, nose[2]]} rotation={[-Math.PI / 2, 0, PLANE.ry - Math.PI / 2]} geometry={planeG(2.4, 0.2)} material={m.paintY} />
      <mesh position={[-9, AP + 0.012, -26]} rotation={[-Math.PI / 2, 0, 0.3]} geometry={planeG(0.18, 40)} material={m.paintW} />
      {patches.map((q, i) => <mesh key={i} position={q.p} rotation={[0, q.r, 0]} geometry={q.g} material={m.snow} />)}
      <mesh position={[0, AP, -58]} rotation={[0, Math.PI / 2, 0]} geometry={banks[0]} material={m.snow} /><mesh position={[-10.5, AP, -20]} rotation={[0, 0.25, 0]} geometry={banks[1]} material={m.snow} />
      <Airliner p={PLANE.p} ry={PLANE.ry} lit={0.95} />
      <Blob p={[onPlane(14, 0, 0)[0], AP + 0.025, onPlane(14, 0, 0)[2]]} w={6} d={34} k={0.55} ry={PLANE.ry - Math.PI / 2} />
      {[-0.55, 0.55].map((d) => { const q = onPlane(4.4 + d, 0, 0); return <V key={d} s={[0.7, 0.16, 0.2]} p={[q[0], AP + 0.09, q[2]]} r={[0, PLANE.ry - Math.PI / 2, 0]} m={m.yellow} bev={0.03} />; })}
      <JetBridge m={m} /><FuelTruck m={m} />
      <BagCart p={[-5.6, AP, -19.5]} ry={0.35} m={m} seed={3} /><BagCart p={[-9.0, AP, -18.1]} ry={0.35} m={m} seed={11} />
      {[onPlane(9.2, 0, -8.2), onPlane(3.0, 0, -3.6), onPlane(-1.6, 0, 0.2), onPlane(14, 0, -10.6)].map((q, i) => <Cone key={i} p={[q[0], AP, q[2]]} m={m} />)}
      {/* ── the opposite pier, its roof under snow, light masts, two parked neighbours */}
      <mesh position={[0, AP + 5.2, -74]} geometry={useMemo(() => new THREE.PlaneGeometry(150, 11), [])} material={pm} userData={{ noShadow: true }} /><B s={[150, 0.7, 10]} p={[0, AP + 11, -78]} m={m.snow} ns />
      <Airliner p={[-24, AP + PL.GROUND, -44]} ry={-1.9} lit={0.8} /><Airliner p={[27, AP + PL.GROUND, -50]} ry={-1.35} lit={0.8} />
      {[-17, 13, 38].map((x) => <group key={x} position={[x, AP, -66]}><Cyl p={[0, 9, 0]} r0={0.14} r1={0.26} h={18} m={m.steel} /><V s={[3.2, 0.3, 0.5]} p={[0, 18, 0]} m={m.steel} />{[-1.2, -0.4, 0.4, 1.2].map((d) => <mesh key={d} position={[d, 17.95, 0.3]} material={m.lamp} userData={{ noShadow: true }}><boxGeometry args={[0.5, 0.36, 0.12]} /></mesh>)}</group>)}
      <mesh material={domeM} position={[0, 0, -20]} renderOrder={-5} userData={{ noShadow: true }}><sphereGeometry args={[260, 32, 24]} /></mesh>
      <Snow f={f - f0 + 400} box={{ c: [-2, 2.5, -25], s: [44, 14, 40] }} n={11000} size={0.07} opacity={0.85} fog={0.014} />
    </group>
  );
};
