// @ts-nocheck
// ★ V40 rev 2 builder C — THE DEBT, on the garage bench under the corkboard (station `debt`: "In a partnership, every partner owes every
//   debt. The Steves had little to lose."). Timur: "fully change the scene to the voiceover, something connected to debt … keep that
//   transition [the $15,000 card] … after that … create some other visuals". Shared, unlimited personal liability, shown with real things:
//   · THREE PARTNER'S COPIES of the parts supplier's statement for the $15,000 (the pinned invoice's own form: ELECTRONIC PARTS ·
//     WHOLESALE · COMPONENTS), a carbon set — white, canary, pink — one per partner, typed STEVEN P. JOBS / STEPHEN G. WOZNIAK /
//     RONALD G. WAYNE (typed names only, as on the agreement), each owing the FULL AMOUNT $15,000.00.
//   · "every partner owes every debt." — a wooden-handled rubber stamp lifts off its ink pad and stamps each copy in turn (on "owes",
//     12 f later, on "debt."): EACH PARTNER LIABLE / FOR THE FULL DEBT in red ink (a true, generic statement of the law — FACTCHECK
//     "each partner personally liable for all debts"); then it goes back to its pad.
//   · "The Steves had little to lose." — what each partner could lose lies in front of his copy: the two Steves' wallets, open and empty,
//     a few coins beside them; Wayne's: his house key with a paper tag reading HOUSE, his car key, his checkbook (FACTCHECK: "a house, a
//     car, a checking account"). The camera's last glide drifts to Wayne's side; a hard cut to his house (builder D).
//   Garage-local coordinates (BENCH.top = 0.9). No people; nothing that could pass for a real record (no addresses, numbers, signatures).
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd, ease } from "./kit";
import { usePropFonts, HAND, SANSF } from "./c_tex";
import { line, rule, grain } from "./print_type";
import { SLIP, slipTex } from "./c_print";
const SLIP_RY = -0.035;   // = c_byteshop SLIP_REST yaw (not imported: c_byteshop imports c_garage, which imports this file)
import { WIN, wAt } from "./windows";

const TOP = 0.9;
const MONO = `"Liberation Mono", "Courier New", "DejaVu Sans Mono", monospace`;
const INK = "#1A2233";
export const COPIES = [
  { x: 0.9, z: -3.03, ry: 0.05, name: "STEVEN P. JOBS", tint: "#F6F3EA", n: 1 },
  { x: 1.065, z: -3.04, ry: -0.03, name: "STEPHEN G. WOZNIAK", tint: "#F3EBC4", n: 2 },
  { x: 1.23, z: -3.025, ry: 0.04, name: "RONALD G. WAYNE", tint: "#F2DEDD", n: 3 },
];
export const ROWC = [1.065, TOP + 0.01, -3.0];          // the middle of the row (copies + what each partner could lose)
export const WAYNEC = [1.27, TOP + 0.01, -2.915];       // Wayne's column: his copy, his keys, his checkbook
const PAD = { x: 0.87, z: -3.27, w: 0.11, d: 0.07, h: 0.017 };
// the $15,000 invoice itself (the order station's slip, the same yaw as on the Byte Shop counter): it lies at the back of the bench,
// above the row — the match cut from `order` lands on it top-down
export const INV = { x: 1.065, z: -3.25, ry: SLIP_RY };
export const onInv = (u, v) => { const lx = (u - 0.5) * SLIP.w, lz = (v - 0.5) * SLIP.h, a = INV.ry; return [INV.x + lx * Math.cos(a) + lz * Math.sin(a), TOP + 0.0007, INV.z - lx * Math.sin(a) + lz * Math.cos(a)]; };
const MARK = { w: 0.1, h: 0.034, dz: 0.052 };              // the stamp's impression on a copy (centre offset toward the near edge)
export const DEBT_T = () => { const s = WIN().debt.start, owes = wAt("owes", s), debt = wAt("debt", owes); return { strikes: [owes, Math.round((owes + debt) / 2), debt] }; };

// ── the partner's copy (0.127 × 0.2 m, the slip's form) ──────────────────────────────────────────────────────────────────────
const PX = { w: 1016, h: 1600 };
const copyTex = (ready, p) => canvasTex("c40_pcopy_" + p.n + (ready ? 1 : 0), PX.w, PX.h, (c, w, h) => {
  c.fillStyle = p.tint; c.fillRect(0, 0, w, h);
  grain(c, w, h, 6000, (i) => rnd(i + 701 + p.n * 13), "120,100,60", 0.02, 0.05, 1.6);
  if (!ready) return;
  const R = "#24345C";
  line(c, "ELECTRONIC PARTS", w / 2, 116, { px: 66, w: 800, fam: SANSF, color: R, align: "center", track: 4 });
  line(c, "WHOLESALE  ·  COMPONENTS", w / 2, 172, { px: 30, w: 700, fam: SANSF, color: R, align: "center", track: 6 });
  rule(c, 60, 206, w - 60, 4, R);
  c.fillStyle = R; c.fillRect(60, 230, w - 120, 84);
  line(c, "STATEMENT  ·  PARTNER'S COPY", w / 2, 288, { px: 40, w: 800, fam: SANSF, color: p.tint, align: "center", track: 3 });
  line(c, "ACCOUNT", 60, 390, { px: 28, w: 700, fam: SANSF, color: R }); rule(c, 210, 394, w - 60, 2, R);
  line(c, "APPLE COMPUTER COMPANY", 228, 382, { px: 38, w: 400, fam: MONO, color: INK });
  line(c, "A PARTNERSHIP", 228, 432, { px: 32, w: 400, fam: MONO, color: INK });
  // the partner, big
  line(c, "PARTNER", 60, 520, { px: 30, w: 700, fam: SANSF, color: R, track: 4 });
  c.strokeStyle = R; c.lineWidth = 3; c.strokeRect(60, 540, w - 120, 120);
  let px = 64; c.font = `700 ${px}px ${MONO}`; while (c.measureText(p.name).width > w - 170) { px -= 2; c.font = `700 ${px}px ${MONO}`; }
  line(c, p.name, w / 2, 600 + px * 0.36, { px, w: 700, fam: MONO, color: INK, align: "center" });
  line(c, "FOR", 60, 730, { px: 28, w: 700, fam: SANSF, color: R }); rule(c, 140, 734, w - 60, 2, R);
  line(c, "PARTS FOR 50 COMPUTERS", 160, 722, { px: 36, w: 400, fam: MONO, color: INK });
  // the full amount, boxed
  line(c, "AMOUNT OWED  ·  IN FULL", 80, 820, { px: 34, w: 800, fam: SANSF, color: R, track: 2 });
  c.fillStyle = "rgba(255,255,255,0.55)"; c.fillRect(60, 846, w - 120, 190); c.strokeStyle = R; c.lineWidth = 6; c.strokeRect(60, 846, w - 120, 190);
  line(c, "$15,000.00", w / 2, 988, { px: 136, w: 700, fam: MONO, color: INK, align: "center" });
  // (the clear band 1080–1420 takes the stamp)
  rule(c, 60, 1470, w - 60, 2, R);
  line(c, `PARTNER'S COPY  ${p.n} OF 3`, w / 2, h - 60, { px: 26, w: 700, fam: SANSF, color: R, align: "center", track: 8 });
});
// the rubber stamp's impression: red ink, double border, two lines; worn, uneven ink
const markTex = (ready) => canvasTex("c40_stampmark_" + (ready ? 1 : 0), 1000, 340, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  if (!ready) return;
  const RED = "rgba(184,34,40,0.9)";
  c.strokeStyle = RED; c.lineWidth = 14; c.strokeRect(12, 12, w - 24, h - 24); c.lineWidth = 5; c.strokeRect(34, 34, w - 68, h - 68);
  c.fillStyle = RED; c.textAlign = "center"; c.textBaseline = "alphabetic";
  const fit = (t, px0, y) => { let px = px0; c.font = `900 ${px}px ${SANSF}`; while (c.measureText(t).width > w - 120) { px -= 2; c.font = `900 ${px}px ${SANSF}`; } c.fillText(t, w / 2, y); };
  fit("EACH PARTNER LIABLE", 100, 158); fit("FOR THE FULL DEBT", 92, 270);
  // the ink's unevenness: speckled gaps and a lighter corner
  c.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(0,0,0,${0.25 + rnd(i + 3) * 0.6})`; c.fillRect(rnd(i) * w, rnd(i + 1) * h, 2 + rnd(i + 2) * 5, 2 + rnd(i + 4) * 3); }
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.75, "rgba(0,0,0,0.05)"); g.addColorStop(1, "rgba(0,0,0,0.4)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.globalCompositeOperation = "source-over";
});
// the stamp's rubber face seen from below is never shown; its handle's label (on the mount's top edge) shows the same legend small
const mountTex = (ready) => canvasTex("c40_stampmount_" + (ready ? 1 : 0), 600, 220, (c, w, h) => {
  c.fillStyle = "#E9E2CE"; c.fillRect(0, 0, w, h);
  if (!ready) return;
  c.fillStyle = "#B8222A"; c.textAlign = "center"; c.font = `800 46px ${SANSF}`; c.fillText("EACH PARTNER LIABLE", w / 2, 95); c.font = `800 42px ${SANSF}`; c.fillText("FOR THE FULL DEBT", w / 2, 160);
});
const leatherTex = (key, base, inner) => canvasTex("c40_leather_" + key, 512, 512, (c, w, h) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "255,240,220"},${0.03 + rnd(i + 1) * 0.06})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  c.strokeStyle = "rgba(230,210,180,0.55)"; c.lineWidth = 3; c.setLineDash([10, 8]); c.strokeRect(18, 18, w - 36, h - 36); c.setLineDash([]);
  if (inner) {   // card slots on the inner leaf (stepped pockets, each with a curved thumb notch), empty
    for (let k = 0; k < 3; k++) { const y = 140 + k * 100; c.fillStyle = "rgba(0,0,0,0.28)"; c.fillRect(30, y, w - 60, 8); c.strokeStyle = "rgba(230,210,180,0.45)"; c.setLineDash([8, 7]); c.beginPath(); c.moveTo(30, y + 18); c.lineTo(w - 30, y + 18); c.stroke(); c.setLineDash([]); c.fillStyle = "rgba(0,0,0,0.22)"; c.beginPath(); c.arc(w / 2, y, 26, 0, Math.PI); c.fill(); }
  }
});
const tagTex = (ready) => canvasTex("c40_keytag_" + (ready ? 1 : 0), 256, 256, (c, w, h) => {
  c.fillStyle = "#F2EEDF"; c.beginPath(); c.arc(w / 2, h / 2, w / 2, 0, 7); c.fill();
  c.fillStyle = "rgba(0,0,0,0.05)"; for (let i = 0; i < 800; i++) c.fillRect(rnd(i) * w, rnd(i + 1) * h, 2, 2);
  c.strokeStyle = "#B8B2A0"; c.lineWidth = 3; c.beginPath(); c.arc(w / 2, 46, 14, 0, 7); c.stroke();
  if (!ready) return;
  c.fillStyle = "rgba(24,40,96,0.92)"; c.font = `700 76px "${HAND}"`; c.textAlign = "center"; c.fillText("HOUSE", w / 2, 160);
});
const checkbookTex = (ready) => canvasTex("c40_checkbook_" + (ready ? 1 : 0), 1024, 480, (c, w, h) => {
  c.fillStyle = "#1E3354"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "200,220,255"},${0.03 + rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  c.strokeStyle = "rgba(160,180,210,0.35)"; c.lineWidth = 3; c.strokeRect(22, 22, w - 44, h - 44);
  if (!ready) return;
  c.fillStyle = "rgba(196,206,222,0.85)"; c.textAlign = "center"; c.font = `700 70px ${SANSF}`; if ("letterSpacing" in c) c.letterSpacing = "18px";
  c.fillText("CHECKS", w / 2, h / 2 + 24); if ("letterSpacing" in c) c.letterSpacing = "0px";
});

// ── geometry ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
const std = (o) => new THREE.MeshStandardMaterial(o);
const keyShape = (car) => {
  const s = new THREE.Shape();
  if (!car) {   // a house key: round bow, a shoulder, a blade with its cuts along the top edge
    s.absarc(0, 0, 0.0125, 0.35, Math.PI * 2 - 0.35, false);
    s.lineTo(0.016, -0.0046); s.lineTo(0.052, -0.0046); s.lineTo(0.056, -0.001);
    [0.052, 0.048, 0.044, 0.04, 0.036, 0.032, 0.028, 0.024, 0.02].forEach((x, i) => s.lineTo(x, 0.0032 + (i % 2 ? 0.0016 : 0) + rnd(i + 40) * 0.001));
    s.lineTo(0.0155, 0.0042);
  } else {      // a car key: the steel blade only (its head is a rubber moulding)
    s.moveTo(0.012, -0.004); s.lineTo(0.05, -0.004); s.lineTo(0.054, 0.0);
    [0.05, 0.046, 0.042, 0.038, 0.034, 0.03, 0.026, 0.022].forEach((x, i) => s.lineTo(x, 0.0034 + (i % 2 ? 0.0012 : 0)));
    s.lineTo(0.012, 0.004); s.lineTo(0.012, -0.004);
  }
  if (!car) { const hole = new THREE.Path(); hole.absarc(-0.004, 0, 0.0034, 0, Math.PI * 2, true); s.holes.push(hole); }
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.0018, bevelEnabled: true, bevelThickness: 0.0003, bevelSize: 0.0003, bevelSegments: 1, curveSegments: 18 });
  g.rotateX(-Math.PI / 2); return g;   // lying flat (thickness up)
};

// ── the stamp's path: it rests on the pad, lifts, stamps each copy on its beat, returns to the pad ─────────────────────────────
const copyPt = (p, dz) => [p.x + Math.sin(p.ry) * dz, p.z + Math.cos(p.ry) * dz];
const stampAt = (f) => {
  const T = DEBT_T(), K = [];
  const padY = PAD.h + 0.0005, paper = 0.0006, hover = 0.05;
  K.push([T.strikes[0] - 20, PAD.x, padY, PAD.z, COPIES[0].ry]);
  K.push([T.strikes[0] - 15, PAD.x, padY + hover, PAD.z, COPIES[0].ry]);
  T.strikes.forEach((F, i) => { const p = COPIES[i], [x, z] = copyPt(p, MARK.dz);
    K.push([F - 3, x, paper + 0.012, z, p.ry]); K.push([F, x, paper, z, p.ry]); K.push([F + 2, x, paper, z, p.ry]); K.push([F + 4, x, paper + hover * 0.6, z, p.ry]); });
  const L = T.strikes[2];
  K.push([L + 18, PAD.x, padY + hover, PAD.z, COPIES[0].ry]); K.push([L + 23, PAD.x, padY, PAD.z, COPIES[0].ry]);
  if (f <= K[0][0]) return K[0].slice(1);
  for (let i = 1; i < K.length; i++) if (f <= K[i][0]) { const a = K[i - 1], b = K[i], e = ease(f, a[0], b[0]); return [1, 2, 3, 4].map((j) => a[j] + (b[j] - a[j]) * e); }
  return K[K.length - 1].slice(1);
};

const Copies = ({ f }) => {
  const ready = usePropFonts();
  const mats = useMemo(() => COPIES.map((p) => { const t = std({ map: copyTex(ready, p), roughness: 0.85 }); const e = std({ color: p.tint, roughness: 0.9 }); return [e, e, t, e, e, e]; }), [ready]);
  const mark = useMemo(() => new THREE.MeshStandardMaterial({ map: markTex(ready), transparent: true, depthWrite: false, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), [ready]);
  const T = DEBT_T();
  return <>{COPIES.map((p, i) => (
    <group key={i} position={[p.x, TOP + 0.0003, p.z]} rotation={[0, p.ry, 0]}>
      <mesh material={mats[i]} castShadow receiveShadow><boxGeometry args={[SLIP.w, 0.0005, SLIP.h]} /></mesh>
      {/* the copies under it (a carbon set is three sheets; their edges peek out) */}
      <mesh position={[0.0012, -0.0002, 0.0014]} receiveShadow><boxGeometry args={[SLIP.w, 0.0003, SLIP.h]} /><meshStandardMaterial color="#E4DDC8" roughness={0.9} /></mesh>
      {f >= T.strikes[i] && <mesh material={mark} position={[0, 0.0012, MARK.dz]} rotation={[-Math.PI / 2, 0, 0.02 - i * 0.025]} renderOrder={2}><planeGeometry args={[MARK.w, MARK.h]} /></mesh>}
    </group>))}</>;
};
const Stamp = ({ f }) => {
  const ready = usePropFonts();
  const [x, y, z, ry] = stampAt(f);
  const wood = useMemo(() => std({ color: "#7A4E2C", roughness: 0.45 }), []);
  const lab = useMemo(() => std({ map: mountTex(ready), roughness: 0.7 }), [ready]);
  const rub = useMemo(() => std({ color: "#5A1A1E", roughness: 0.8 }), []);
  return (
    <group position={[x, TOP + y, z]} rotation={[0, ry, 0]}>
      <mesh position={[0, 0.002, 0]} material={rub} castShadow><boxGeometry args={[MARK.w + 0.004, 0.004, MARK.h + 0.004]} /></mesh>
      <mesh position={[0, 0.0095, 0]} material={wood} castShadow receiveShadow><boxGeometry args={[MARK.w + 0.008, 0.011, MARK.h + 0.008]} /></mesh>
      <mesh position={[0, 0.026, 0]} material={wood} castShadow><cylinderGeometry args={[0.007, 0.011, 0.024, 16]} /></mesh>
      <mesh position={[0, 0.048, 0]} material={wood} castShadow><sphereGeometry args={[0.017, 20, 14]} /></mesh>
    </group>
  );
};
const InkPad = () => (
  <group position={[PAD.x, TOP, PAD.z]}>
    <mesh position={[0, PAD.h / 2, 0]} castShadow receiveShadow><boxGeometry args={[PAD.w, PAD.h, PAD.d]} /><meshStandardMaterial color="#2C3A52" metalness={0.5} roughness={0.4} /></mesh>
    <mesh position={[0, PAD.h + 0.0003, 0]}><boxGeometry args={[PAD.w - 0.01, 0.0006, PAD.d - 0.01]} /><meshStandardMaterial color="#7A1A20" roughness={0.95} /></mesh>
    {/* its hinged lid, thrown open behind it, leaning on the wall */}
    <mesh position={[0, PAD.h + 0.03, -PAD.d / 2 - 0.006]} rotation={[-0.25, 0, 0]} castShadow><boxGeometry args={[PAD.w, 0.06, 0.004]} /><meshStandardMaterial color="#2C3A52" metalness={0.5} roughness={0.4} /></mesh>
  </group>
);
// an open bifold wallet (empty), the fold along x, lying in front of a Steve's copy; a few coins beside it
const Wallet = ({ p, coins }) => {
  const out = useMemo(() => std({ map: leatherTex("out", "#4A2E1E", false), roughness: 0.6 }), []);
  const inn = useMemo(() => std({ map: leatherTex("in", "#3E2618", true), roughness: 0.65 }), []);
  const inn2 = useMemo(() => std({ map: leatherTex("in2", "#3E2618", false), roughness: 0.65 }), []);
  const L = 0.076, W = 0.096, t = 0.0045, tilt = 0.07;
  const leaf = useMemo(() => new RoundedBoxGeometry(W, t, L, 2, 0.0035), []);
  const copper = useMemo(() => std({ color: "#B87348", metalness: 0.85, roughness: 0.35 }), []);
  const silver = useMemo(() => std({ color: "#C8CDD4", metalness: 0.9, roughness: 0.3 }), []);
  return (
    <group>
      <group position={[p[0], TOP + 0.0055, p[1]]} rotation={[0, p[2], 0]}>
        {/* the far leaf (the bill pocket, empty) and the near leaf (empty card slots), tipped up a little from the fold */}
        <group rotation={[-tilt, 0, 0]}><mesh geometry={leaf} position={[0, t / 2, -L / 2 - 0.003]} material={[out, out, inn2, out, out, out]} castShadow receiveShadow /></group>
        <group rotation={[tilt, 0, 0]}><mesh geometry={leaf} position={[0, t / 2, L / 2 + 0.003]} material={[out, out, inn, out, out, out]} castShadow receiveShadow /></group>
        <mesh position={[0, 0.0012, 0]} rotation={[0, 0, Math.PI / 2]} material={out} castShadow><cylinderGeometry args={[0.0042, 0.0042, W, 14]} /></mesh>
      </group>
      {coins.map(([x, z, cu], i) => <mesh key={i} position={[x, TOP + 0.0008, z]} material={cu ? copper : silver} castShadow receiveShadow><cylinderGeometry args={[cu ? 0.0095 : 0.0089, cu ? 0.0095 : 0.0089, 0.0015, 28]} /></mesh>)}
    </group>
  );
};
// Wayne's: the house key (brass) with its HOUSE tag, the car key (steel blade, black head), the ring; his checkbook
const WaynesThings = () => {
  const ready = usePropFonts();
  const brass = useMemo(() => std({ color: "#C9A65A", metalness: 0.9, roughness: 0.3 }), []);
  const steel = useMemo(() => std({ color: "#BFC6CF", metalness: 0.9, roughness: 0.28 }), []);
  const houseG = useMemo(() => keyShape(false), []), carG = useMemo(() => keyShape(true), []);
  const tag = useMemo(() => std({ map: tagTex(ready), roughness: 0.85 }), [ready]);
  const cb = useMemo(() => std({ map: checkbookTex(ready), roughness: 0.55 }), [ready]);
  const vinyl = useMemo(() => std({ color: "#1E3354", roughness: 0.55 }), []);
  const R = [1.2, -2.885];   // the ring's centre
  return (
    <group>
      <mesh position={[R[0], TOP + 0.0012, R[1]]} rotation={[Math.PI / 2, 0, 0]} material={steel} castShadow><torusGeometry args={[0.014, 0.0011, 8, 36]} /></mesh>
      {/* the house key: its bow's hole on the ring, the blade pointing back-right */}
      <group position={[R[0] + 0.011, TOP + 0.0001, R[1] + 0.006]} rotation={[0, -0.45, 0]}><mesh geometry={houseG} material={brass} position={[0.004, 0, 0]} castShadow receiveShadow /></group>
      {/* the car key: a black rubber head on the ring, the steel blade pointing forward-right */}
      <group position={[R[0] - 0.01, TOP + 0.0001, R[1] + 0.01]} rotation={[0, -2.2, 0]}>
        <mesh position={[0.006, 0.0026, 0]} castShadow receiveShadow><boxGeometry args={[0.022, 0.005, 0.02]} /><meshStandardMaterial color="#17191D" roughness={0.6} /></mesh>
        <mesh geometry={carG} material={steel} position={[0.004, 0.0008, 0]} castShadow receiveShadow />
      </group>
      {/* the paper tag on its string loop, HOUSE in pen */}
      <mesh position={[R[0] + 0.002, TOP + 0.0004, R[1] + 0.05]} rotation={[-Math.PI / 2, 0, 0.1]} material={tag} receiveShadow castShadow><circleGeometry args={[0.019, 36]} /></mesh>
      <mesh position={[R[0] + 0.002, TOP + 0.0006, R[1] + 0.05]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.019, 0.0008, 6, 40]} /><meshStandardMaterial color="#9AA2AC" metalness={0.8} roughness={0.35} /></mesh>
      <mesh position={[R[0] + 0.001, TOP + 0.0008, R[1] + 0.025]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.0005, 0.0005, 0.022, 4]} /><meshStandardMaterial color="#E8E2D0" roughness={0.9} /></mesh>
      {/* the checkbook: a vinyl cover, the cheque pad's edges showing */}
      <group position={[1.37, TOP, -2.845]} rotation={[0, 0.25, 0]}>
        <mesh position={[0, 0.0045, 0]} material={[vinyl, vinyl, cb, vinyl, vinyl, vinyl]} castShadow receiveShadow><boxGeometry args={[0.158, 0.0016, 0.074]} /></mesh>
        <mesh position={[0, 0.0023, 0]} castShadow receiveShadow><boxGeometry args={[0.152, 0.0028, 0.069]} /><meshStandardMaterial color="#DCE3EC" roughness={0.9} /></mesh>
        <mesh position={[0, 0.0005, 0]} material={vinyl} receiveShadow><boxGeometry args={[0.158, 0.001, 0.074]} /></mesh>
      </group>
    </group>
  );
};
const Invoice = () => {
  const ready = usePropFonts();
  const mats = useMemo(() => { const t = std({ map: slipTex(ready), roughness: 0.85 }); const e = std({ color: "#E8E0C4", roughness: 0.9 }); return [e, e, t, e, e, e]; }, [ready]);
  return <mesh position={[INV.x, TOP + 0.0004, INV.z]} rotation={[0, INV.ry, 0]} material={mats} castShadow receiveShadow><boxGeometry args={[SLIP.w, 0.0006, SLIP.h]} /></mesh>;
};
/** the debt desk: the three copies, the stamp and its pad, what each partner could lose */
export const DebtDesk = ({ f }) => (
  <group>
    <Copies f={f} /><InkPad /><Stamp f={f} />
    <Invoice />
    <Wallet p={[0.9, -2.85, 0.08]} coins={[[0.968, -2.79, 1], [0.962, -2.818, 0]]} />
    <Wallet p={[1.065, -2.855, -0.06]} coins={[[1.128, -2.8, 1]]} />
    <WaynesThings />
  </group>
);
