// @ts-nocheck
// ★ V48 builder E — THE CHECK-IN COUNTER of a small timber-lined terminal: a walnut slat desk with a stone top, the bag scale and its belt running to
//   the hatch in the wall, the tagged suitcase on it, the boarding-pass printer whose pass slides down onto its tray, the counter screen on its pole,
//   the agent's side, the bag belt behind with cases passing, garland, poinsettia, queue posts. Desk front at z = 0, floor y = 0, camera looks −z.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, clamp01, smoother } from "./kit";
import { B, Cyl, Blob, T, TN, S } from "./req_kit";
import { V, Pl, Print, Tube, Bar, line, rr, planeIcon, screenMat, Garland, Poinsettia, BakedRedraw } from "./e48_kit";
import { Suitcase, LeatherCase } from "./e48_bag";
import { Monitor2, Keyboard2 } from "./d2eq_parts";
import { OfficeChair } from "./deq_parts";

export const SCR = { w: 0.7, h: 0.6, c: [-0.1, 1.74, -0.3] };
export const PASS = { c: [0.05, 1.205, -0.08] };
export const LANE = 0.98;

// ── the counter screen: k 0 = the flight; 1…3 $1,000 ROUND TRIP wipes in; 4…6 +14%
export const CK_STEPS = 6;
const W = 2240, H = 1920;
const ckScreen = (k) => canvasTex("e48_ck_scr5_" + k, W, H, (c) => {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#F3F7FC"); g.addColorStop(1, "#DCE7F5"); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = "#0B3468"; c.fillRect(0, 0, W, 290); planeIcon(c, 190, 145, 170, Math.PI / 2, "#FFC97A"); line(c, "AAA BOOKINGS", 330, 192, 122, { align: "left", w: 800, max: 1780 });
  const wipe = (q, y0, y1, fn) => { if (q <= 0) return; c.save(); c.beginPath(); c.rect(0, y1 - (y1 - y0) * q, W, (y1 - y0) * q); c.clip(); fn(); c.restore(); };
  const a = clamp01(k / 3), b = clamp01((k - 3) / 3);
  if (a < 1) { // the there-and-back route, waiting for the price
    c.save(); c.beginPath(); c.rect(0, 290, W, 1060 * (1 - a) + 40); c.clip();
    c.strokeStyle = "#2C6FC4"; c.lineWidth = 16; c.setLineDash([44, 30]); c.beginPath(); c.moveTo(420, 860); c.quadraticCurveTo(W / 2, 420, W - 420, 860); c.stroke(); c.beginPath(); c.moveTo(W - 420, 940); c.quadraticCurveTo(W / 2, 1380, 420, 940); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#0B3468"; [420, W - 420].forEach((x) => { c.beginPath(); c.arc(x, 900, 54, 0, 7); c.fill(); });
    planeIcon(c, W / 2, 640, 220, Math.PI / 2, "#0B3468"); planeIcon(c, W / 2, 1160, 220, -Math.PI / 2, "#0B3468"); c.restore();
  }
  const dy = 290 * (1 - b * b * (3 - 2 * b));
  wipe(a, 330 + dy, 1190 + dy, () => { line(c, "$1,000", W / 2, 870 + dy + 60 * (1 - a), 450, { w: 900, color: "#0B2C57", max: 2020 }); line(c, "ROUND TRIP", W / 2, 1120 + dy + 60 * (1 - a), 142, { w: 800, color: "#0B2C57", max: 1700, track: 0.05 }); });
  if (b > 0) { const y = 1255 + 90 * (1 - b); c.save(); c.globalAlpha = 1; c.beginPath(); c.rect(0, 1240, W, 600); c.clip(); c.fillStyle = "#0B3468"; rr(c, 330, y, W - 660, 540, 56); c.fill(); line(c, "+14%", W / 2, y + 270 + 175, 350, { w: 900, color: "#FFC97A", max: 1400 }); c.restore(); }
});
const passTex = () => canvasTex("e48_pass5", 2436, 996, (c, w, h) => {
  const I = "#10192A";
  c.fillStyle = "#FBFAF6"; c.fillRect(0, 0, w, h); c.fillStyle = "#12417E"; c.fillRect(0, 0, w, 220); planeIcon(c, 140, 110, 150, Math.PI / 2, "#FFFFFF"); line(c, "BOARDING PASS", 270, 158, 100, { align: "left", w: 800, max: 1450 });
  line(c, "CHICAGO", 80, 476, 150, { align: "left", w: 800, color: I, max: 760 }); planeIcon(c, 960, 402, 150, Math.PI / 2, "#2C6FC4"); line(c, "DENVER", 1090, 476, 150, { align: "left", w: 800, color: I, max: 640 });
  line(c, "ROUND TRIP", 80, 752, 128, { align: "left", w: 800, color: "#12417E", max: 1100 });
  c.fillStyle = "#12417E"; c.fillRect(0, 866, 1790, 130); line(c, "HOLIDAY TRAVEL", 80, 962, 66, { align: "left", w: 700 });
  c.strokeStyle = "#9AA5B5"; c.lineWidth = 6; c.setLineDash([18, 16]); c.beginPath(); c.moveTo(1790, 220); c.lineTo(1790, h); c.stroke(); c.setLineDash([]);
  // the scan code: a stacked barcode, and the stub's own line
  c.fillStyle = I; for (let r = 0; r < 26; r++) for (let q = 0; q < 50; q++) if (q < 2 || q > 47 || rnd(r * 61 + q) > 0.5) c.fillRect(1862 + q * 10, 300 + r * 16, 10, 16);
  line(c, "DENVER", 2112, 900, 100, { w: 800, color: I, max: 500 });
});
const wallSign = () => canvasTex("e48_cksign2", 2048, 384, (c, w, h) => { c.fillStyle = "#0B2C57"; c.fillRect(0, 0, w, h); planeIcon(c, 330, h / 2, 230, Math.PI / 4, "#FFE9C4"); line(c, "CHECK-IN", 560, h / 2 + 88, 176, { align: "left", w: 800, color: "#FFF4DE", max: 1300 }); });
const posterTex = () => canvasTex("e48_ckposter", 1024, 1448, (c, w, h) => {
  let g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#1B4A86"); g.addColorStop(0.45, "#8DB4DE"); g.addColorStop(0.62, "#F3D9B4"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const ridge = (y0, amp, col, sd) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 8) c.lineTo(x, y0 - amp * Math.abs(Math.sin(x / 170 + sd)) - amp * 0.35 * Math.abs(Math.sin(x / 61 + sd * 2)) - amp * 0.1 * Math.sin(x / 17)); c.lineTo(w, h); c.fill(); };
  ridge(800, 330, "#5F86B8", 0.4); ridge(860, 260, "#DCE8F6", 1.3); ridge(960, 160, "#A9C1DE", 2.2); ridge(1060, 90, "#F2F6FB", 0.2);
  for (let i = 0; i < 46; i++) { const x = rnd(i * 3) * w, y = 1010 + 130 * rnd(i * 5), s = 46 + 60 * rnd(i * 7); c.fillStyle = i % 2 ? "#1D3B3A" : "#274C46"; for (let q = 0; q < 4; q++) { c.beginPath(); c.moveTo(x, y - s * (1.5 - q * 0.33)); c.lineTo(x - s * (0.16 + q * 0.1), y - s * (0.95 - q * 0.33)); c.lineTo(x + s * (0.16 + q * 0.1), y - s * (0.95 - q * 0.33)); c.fill(); } }
  c.fillStyle = "#0B2C57"; c.fillRect(0, 1190, w, h - 1190); line(c, "HOME FOR", w / 2, 1295, 66, { w: 800 }); line(c, "THE HOLIDAYS", w / 2, 1395, 66, { w: 800, max: 900 });
});

const Desk = ({ x0, x1, m, garland = true }) => {
  const w = x1 - x0, cx = (x0 + x1) / 2, n = Math.floor(w / 0.062);
  const slats = useMemo(() => [...Array(n)].map((_, i) => x0 + (i + 0.5) * (w / n)), []);
  return (
    <group>
      <B s={[w, 0.96, 0.6]} p={[cx, 0.56, -0.33]} m={m.wdark} /><V s={[w - 0.04, 0.09, 0.56]} p={[cx, 0.045, -0.33]} m={m.dark} />
      {slats.map((x, i) => <V key={i} s={[0.034, 0.93, 0.03]} p={[x, 0.565, -0.014]} m={m.wood} bev={0.006} />)}
      <V s={[w + 0.06, 0.05, 0.72]} p={[cx, 1.085, -0.31]} m={m.stone} bev={0.012} /><V s={[w + 0.02, 0.02, 0.03]} p={[cx, 1.045, 0.012]} m={m.brass} bev={0.006} />
      {garland && <Garland x0={x0 + 0.03} x1={x1 - 0.03} y={1.0} z={0.02} n={3} sag={0.13} seed={7} dens={60} len={1.05} />}
      <Blob p={[cx, 0.008, -0.2]} w={w + 0.6} d={1.3} k={0.55} />
    </group>
  );
};
const Printer = ({ out, m }) => {
  const t = passTex(); const pm = useMemo(() => new THREE.MeshStandardMaterial({ map: t, roughness: 0.62, emissive: "#FFFFFF", emissiveMap: t, emissiveIntensity: 0.12 }), [t]);
  const lab = canvasTex("e48_prlab", 1024, 192, (c, w, h) => { c.fillStyle = "#1A212B"; c.fillRect(0, 0, w, h); line(c, "BOARDING PASSES", w / 2, 124, 60, { w: 700, color: "#DCE8F8", max: 920 }); });
  const lm = useMemo(() => new THREE.MeshStandardMaterial({ map: lab, roughness: 0.5 }), [lab]);
  // the tray plane leans back; the pass comes out of the slot and runs down it to the lip (only the part below the slot exists)
  const PW = 0.36, PH = 0.147, y1 = 0.1645, q = Math.max(0.02, out);
  const pg = useMemo(() => { const g = new THREE.PlaneGeometry(PW, PH * q), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * q); g.translate(0, y1 - (PH * q) / 2, 0); return g; }, [q]);
  return (
    <group position={[PASS.c[0], 1.112, PASS.c[2]]}>
      <V s={[0.42, 0.05, 0.22]} p={[0, 0.026, -0.05]} m={m.dark} bev={0.012} />{[-0.17, 0.17].map((x) => <Cyl key={x} p={[x, 0.002, 0.03]} r0={0.012} h={0.004} m={m.black} />)}
      <group position={[0, 0.045, 0.0]} rotation={[-0.42, 0, 0]}>
        <V s={[0.4, 0.25, 0.05]} p={[0, 0.125, -0.04]} m={m.dark} bev={0.012} />
        <V s={[0.384, 0.168, 0.006]} p={[0, 0.087, -0.012]} m={m.alu} bev={0.002} /><V s={[0.384, 0.014, 0.024]} p={[0, 0.008, -0.001]} m={m.alu} bev={0.004} />{[-0.189, 0.189].map((x) => <V key={x} s={[0.006, 0.15, 0.012]} p={[x, 0.09, -0.006]} m={m.alu} bev={0.002} />)}
        <mesh position={[0, 0, -0.0045]} geometry={pg} material={pm} />
        <V s={[0.4, 0.082, 0.05]} p={[0, 0.208, 0.022]} m={m.dark} bev={0.012} /><Print w={0.24} h={0.045} p={[-0.05, 0.209, 0.0525]} m={lm} />
        <V s={[0.372, 0.006, 0.008]} p={[0, 0.168, 0.043]} m={m.black} bev={0.002} />
        <mesh position={[0.165, 0.209, 0.0476]} userData={{ noShadow: true }}><boxGeometry args={[0.014, 0.005, 0.002]} /><meshBasicMaterial color="#7FE3A0" toneMapped={false} /></mesh>
      </group>
    </group>
  );
};
const Lane = ({ m, bagZ }) => {
  const ok = canvasTex("e48_bagok2", 1024, 512, (c, w, h) => { c.fillStyle = "#061A12"; c.fillRect(0, 0, w, h); line(c, "BAG OK", w / 2, 320, 170, { w: 800, color: "#8CF0B4", max: 900 }); });
  const om = useMemo(() => screenMat(ok, 0.9), [ok]);
  return (
    <group position={[LANE, 0, 0]}>
      <B s={[0.78, 0.22, 2.5]} p={[0, 0.17, -1.12]} m={m.steel} /><V s={[0.72, 0.07, 2.44]} p={[0, 0.036, -1.12]} m={m.dark} />
      {[-0.375, 0.375].map((x) => <V key={x} s={[0.05, 0.07, 2.5]} p={[x, 0.305, -1.12]} m={m.alu} bev={0.012} />)}
      <B s={[0.7, 0.03, 0.98]} p={[0, 0.295, -0.4]} m={m.rubber} /><B s={[0.68, 0.03, 1.4]} p={[0, 0.295, -1.62]} m={m.rubber} /><Cyl p={[0, 0.292, 0.1]} r0={0.016} h={0.69} rot={[0, 0, Math.PI / 2]} m={m.alu} /><Cyl p={[0, 0.294, -0.905]} r0={0.014} h={0.69} rot={[0, 0, Math.PI / 2]} m={m.alu} />
      <V s={[0.78, 0.05, 0.03]} p={[0, 0.24, 0.142]} m={m.yellow} bev={0.01} />
      {/* the scale's display on its post */}
      <Cyl p={[0.46, 0.5, 0.02]} r0={0.02} h={1.0} m={m.alu} /><V s={[0.2, 0.12, 0.035]} p={[0.46, 1.03, 0.02]} r={[-0.25, 0, 0]} m={m.dark} bev={0.01} /><Print w={0.17} h={0.085} p={[0.46, 1.0345, 0.0385]} r={[-0.25, 0, 0]} m={om} />
      <group position={[0, 0.311, bagZ]} rotation={[0, 0.1, 0]}><LeatherCase /></group>
      <Blob p={[0, 0.3135, bagZ]} w={0.92} d={0.44} k={0.75} />
    </group>
  );
};
const Post = ({ p, m }) => <group position={p}><Cyl p={[0, 0.02, 0]} r0={0.16} r1={0.17} h={0.04} m={m.brass} /><Cyl p={[0, 0.5, 0]} r0={0.028} h={0.94} m={m.brass} /><Cyl p={[0, 0.94, 0]} r0={0.04} h={0.1} m={m.dark} /><mesh position={[0, 1.0, 0]} geometry={useMemo(() => new THREE.SphereGeometry(0.036, 24, 16), [])} material={m.brass} /></group>;

export const CheckinSet = ({ f, f0, k, out, bagZ }) => {
  const m = useMemo(() => ({
    wood: T("walnut_veneer", 0.9, { color: "#A08E80", rough: 0.62 }), wdark: T("american_walnut_veneer", 1, { color: "#4A3A30", rough: 0.8 }), panel: T("smoked_walnut_veneer", 1.4, { color: "#8E6C52", rough: 0.7 }), stone: T("Marble012", 0.7, { color: "#E9E4DA", rough: 0.42 }),
    brass: TN("Metal009", 0.3, "#C2994F", { rough: 0.3, metal: 0.9, ns: 0.3 }), alu: TN("Metal009", 0.3, "#AEB7C2", { rough: 0.32, metal: 0.9 }), steel: TN("Metal009", 0.6, "#8C96A3", { rough: 0.4, metal: 0.85 }), dark: TN("Metal009", 0.4, "#1B2129", { rough: 0.52, metal: 0.4 }), black: S("#07080B", 0.5),
    rubber: TN("Fabric030", 0.09, "#1D2025", { rough: 0.88, ns: 1.3 }), yellow: TN("Metal009", 0.4, "#D9A92C", { rough: 0.5, metal: 0.1 }), floor: T("marble_01", 1.8, { color: "#CDBFAF", rough: 0.55 }), ceil: T("plank_flooring_04", 1.6, { color: "#C99C78" }), plaster: T("painted_plaster_wall", 1.6, { color: "#CDBBA4" }),
    belt: TN("Fabric030", 0.05, "#1B4A86", { rough: 0.8 }), rug: T("Carpet012", 0.7, { color: "#8FA6D0" }), lamp: new THREE.MeshBasicMaterial({ color: "#FFE9C6", toneMapped: false }), strip: TN("Fabric030", 0.2, "#23272D", { rough: 0.7 }),
  }), []);
  const mats = useMemo(() => [...Array(CK_STEPS + 1)].map((_, i) => { const q = screenMat(ckScreen(i), 0.8); return q; }), []);
  const sign = wallSign(), sm = useMemo(() => new THREE.MeshStandardMaterial({ map: sign, roughness: 0.95, emissive: "#FFFFFF", emissiveMap: sign, emissiveIntensity: 0.55 }), [sign]);
  const poster = posterTex(), pm = useMemo(() => new THREE.MeshStandardMaterial({ map: poster, roughness: 0.5 }), [poster]);
  const { w, h, c } = SCR, ZW = -2.75;
  const slats = useMemo(() => { const o = new THREE.InstancedMesh(new THREE.BoxGeometry(0.045, 3.4, 0.035), m.wood, 120), M4 = new THREE.Matrix4(); for (let i = 0; i < 120; i++) { const x = -5.4 + i * 0.09, cut = Math.abs(x + 0.13) < 0.62; /* behind the wall sign the slats stop at its lower edge (a slat seen edge-on draws through a print 5 cm in front) */ M4.makeScale(1, cut ? 2.72 / 3.4 : 1, 1).setPosition(x, cut ? 1.36 : 1.7, ZW + 0.02); o.setMatrixAt(i, M4); } o.frustumCulled = false; return o; }, []);
  const bags = [["#7A2A33", 0.62], ["#2C3440", 0.7], ["#3D6B58", 0.56], ["#B07A3A", 0.6], ["#23508F", 0.68]];
  return (
    <group>
      <BakedRedraw />
      <Pl w={14} h={12} p={[0, 0, 2]} r={[-Math.PI / 2, 0, 0]} m={m.floor} ns={false} /><Pl w={3.4} h={1.6} p={[0, 0.006, 1.25]} r={[-Math.PI / 2, 0, 0]} m={m.rug} ns={false} />
      <Pl w={14} h={12} p={[0, 3.4, 2]} r={[Math.PI / 2, 0, 0]} m={m.ceil} />
      <Pl w={14} h={3.4} p={[0, 1.7, ZW]} m={m.wdark} ns={false} /><primitive object={slats} />
      {[-5.5, 5.5].map((x) => <Pl key={x} w={12} h={3.4} p={[x, 1.7, 2]} r={[0, x < 0 ? Math.PI / 2 : -Math.PI / 2, 0]} m={m.plaster} ns={false} />)}
      {/* downlights in the timber ceiling */}
      {[-2.4, -0.8, 0.8, 2.4].map((x) => [-1.9, 0.4].map((z) => <group key={x + "" + z} position={[x, 3.39, z]}><Cyl p={[0, 0, 0]} r0={0.085} h={0.03} m={m.brass} /><mesh position={[0, -0.018, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.lamp} userData={{ noShadow: true }}><circleGeometry args={[0.062, 32]} /></mesh></group>))}
      {/* the lit CHECK-IN sign on the slats, garland over it */}
      <V s={[1.3, 0.28, 0.09]} p={[-0.13, 2.845, ZW + 0.09]} m={m.brass} bev={0.012} /><Print w={1.24} h={0.2325} p={[-0.13, 2.845, ZW + 0.142]} m={sm} /><Garland x0={-1.5} x1={1.2} y={3.18} z={ZW + 0.14} n={4} sag={0.13} seed={3} />
      <V s={[0.78, 1.08, 0.04]} p={[-1.35, 1.72, ZW + 0.065]} m={m.brass} bev={0.012} /><Print w={0.71} h={1.004} p={[-1.35, 1.72, ZW + 0.091]} m={pm} />
      {/* the bag belt along the wall, cases riding to the left */}
      <B s={[11, 0.4, 0.62]} p={[0, 0.2, ZW + 0.42]} m={m.steel} /><B s={[11, 0.03, 0.54]} p={[0, 0.415, ZW + 0.42]} m={m.rubber} />{[-0.29, 0.29].map((z) => <V key={z} s={[11, 0.05, 0.04]} p={[0, 0.43, ZW + 0.42 + z]} m={m.alu} bev={0.01} />)}
      {bags.map(([col, bh], i) => { const x = ((((4.6 - i * 1.95 - 0.0085 * (f - f0)) + 5.2) % 9.75) + 9.75) % 9.75 - 5.2; return <group key={i} position={[x, 0.431, ZW + 0.42]} rotation={[0, 0.12 * Math.sin(i * 3), 0]}><Suitcase color={col} h={bh} tag={false} /></group>; })}
      {/* the hatch at the lane's end with its rubber strips */}
      <Desk x0={-1.05} x1={0.5} m={m} /><Desk x0={-4.1} x1={-2.4} m={m} garland={false} /><Desk x0={1.62} x1={3.3} m={m} garland={false} />
      <Lane m={m} bagZ={bagZ} />
      {/* the counter screen on its pole */}
      <Cyl p={[c[0], 1.118, c[2] - 0.06]} r0={0.085} h={0.016} m={m.alu} /><Cyl p={[c[0], 1.4, c[2] - 0.06]} r0={0.02} h={0.58} m={m.alu} />
      <V s={[w + 0.045, h + 0.045, 0.034]} p={[c[0], c[1], c[2] - 0.022]} m={m.dark} bev={0.012} />{[[w + 0.045, 0.0225, 0, h / 2 + 0.01125], [w + 0.045, 0.0225, 0, -h / 2 - 0.01125], [0.0225, h, -w / 2 - 0.01125, 0], [0.0225, h, w / 2 + 0.01125, 0]].map(([a, b, x, y], i) => <V key={i} s={[a, b, 0.014]} p={[c[0] + x, c[1] + y, c[2] + 0.002]} m={m.black} bev={0.004} />)}
      <Print w={w} h={h} p={c} m={mats[k]} />
      <Printer out={out} m={m} />
      {/* on the desk: a poinsettia, the agent's monitor (its back), a keyboard, a stack of tags; the agent's chair behind */}
      <Poinsettia p={[-0.5, 1.112, -0.13]} s={0.92} seed={5} />
      <group position={[-3.2, 1.11, -0.4]}><Monitor2 ry={Math.PI} w={0.5} h={0.3} screen={m.black} /></group><group position={[2.4, 1.11, -0.4]}><Monitor2 ry={Math.PI} w={0.5} h={0.3} screen={m.black} /></group>
      <Keyboard2 p={[-0.8, 1.11, -0.5]} ry={Math.PI} /><OfficeChair p={[-0.35, 0, -1.25]} ry={0.4} />
      {/* the queue: brass posts and navy tapes */}
      {[[-1.35, 0, 0.75], [-1.35, 0, 1.9], [1.75, 0, 0.8]].map((p, i) => <Post key={i} p={p} m={m} />)}
      <mesh position={[-1.35, 0.94, 1.325]} rotation={[0, Math.PI / 2, 0]} material={m.belt}><boxGeometry args={[1.1, 0.05, 0.003]} /></mesh>
    </group>
  );
};
