// @ts-nocheck
// ★ V40 rev 1 builder C — THE APPLE-1 on the garage bench (Timur: "when it says 'started Apple' put some visual on the table that represents
//   Apple … make sure it has an accent on the visual of the Apple"). The hand-built board (a generic re-creation, not a copy of the real
//   artwork: plain silkscreen type only): green PCB with four rows of TTL chips, the two 40-pin processors (6502, 6821), the 5 V regulators
//   on a finned heat sink, two big filter cans, tantalum and ceramic capacitors, a crystal, the edge connector; an ASCII keyboard on its
//   own board wired by a ribbon cable; a small 1970s portable TV wired to it as the monitor, showing the monitor prompt; a power
//   transformer; and beside it the hand-drawn schematic sheet (the paper the camera pushes into at the cut into `contract`).
//   Local coordinates of the garage set (BENCH.top = 0.9); the board's long side runs along z (toward the camera).
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, Glow } from "./kit";
import { usePropFonts, HAND } from "./c_tex";
import { line, rule, grain, SANS } from "./print_type";
import { LETTER } from "./p_props";

export const TOPY = 0.9;
export const A1 = { x: -0.02, z: -3.1, w: 0.235, d: 0.38, h: 0.0016, lift: 0.008 };   // board centre, size (x across, z along)
export const A1_TOP = TOPY + A1.lift + A1.h;
export const KB = { x: 0.17, z: -2.8, w: 0.31, d: 0.13 };
export const TV = { x: 0.43, z: -3.17, w: 0.4, h: 0.32, d: 0.34, ry: -0.32 };
export const SCHEM = { x: -0.19, z: -2.83, ry: 0.22 };   // the schematic sheet lying on the bench (its back edge just under the board)
export const SCHEM_C = [SCHEM.x, TOPY + 0.0006, SCHEM.z];
const MONO = `"Liberation Mono", "DejaVu Sans Mono", monospace`;

// ── textures ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// the board's face (u across x, v along z from the far edge): mask, traces, pads, silkscreen outlines and plain-type references
const PX = { w: 1180, h: 1900 };
const pcbFace = (ready) => canvasTex("c40_a1pcb_" + (ready ? 1 : 0), PX.w, PX.h, (c, w, h) => {
  c.fillStyle = "#1C5A38"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 12000, (i) => rnd(i + 91), "8,36,18", 0.03, 0.06, 2);
  c.strokeStyle = "rgba(150,205,150,0.5)"; c.lineWidth = 5; c.lineCap = "round";
  for (let k = 0; k < 26; k++) { const x = 70 + k * 40; c.beginPath(); c.moveTo(x, 120); c.lineTo(x, h - 140); c.stroke(); }   // the bus runs
  for (let k = 0; k < 70; k++) { const y = 140 + rnd(k) * (h - 300), x = 80 + rnd(k + 5) * (w - 300); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 60 + rnd(k + 2) * 220, y); c.lineTo(x + 60 + rnd(k + 2) * 220, y + 30 + rnd(k + 3) * 60); c.stroke(); }
  c.fillStyle = "rgba(238,242,232,0.9)"; c.font = `700 40px ${SANS}`; c.textAlign = "left";
  c.fillText("APPLE COMPUTER 1", 70, 92);
  c.font = `600 22px ${SANS}`;
  for (let r = 0; r < 6; r++) for (let k = 0; k < 4; k++) c.fillText(String.fromCharCode(65 + r) + (k + 1), 120 + k * 250, 300 + r * 240);
  // edge-connector fingers along the near edge
  for (let k = 0; k < 22; k++) { c.fillStyle = "#C9A85A"; c.fillRect(80 + k * 46, h - 96, 30, 80); }
  for (const [x, y] of [[40, 40], [w - 40, 40], [40, h - 40], [w - 40, h - 40]]) { c.fillStyle = "#C9D2C4"; c.beginPath(); c.arc(x, y, 20, 0, 7); c.fill(); c.fillStyle = "#0E1A10"; c.beginPath(); c.arc(x, y, 10, 0, 7); c.fill(); }
});
const cpuTex = (ready, label) => canvasTex("c40_cpu_" + label + (ready ? 1 : 0), 512, 128, (c, w, h) => {
  c.fillStyle = "#1A1C22"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#C9CCD2"; c.font = `700 46px ${SANS}`; c.textAlign = "center"; c.fillText(label, w / 2, 62);
  c.font = `500 26px ${SANS}`; c.fillText("7614", w / 2, 102);
  c.fillStyle = "#2E3138"; c.beginPath(); c.arc(30, 64, 12, 0, 7); c.fill();
});
// the TV's screen: the monitor's backslash prompt and a cursor, white on black (the Apple-1's own look)
const screenTex = () => canvasTex("c40_a1screen", 512, 400, (c, w, h) => {
  c.fillStyle = "#070B10"; c.fillRect(0, 0, w, h);
  c.font = `700 30px ${MONO}`; c.fillStyle = "#E8F0FF"; c.shadowColor = "rgba(200,220,255,0.8)"; c.shadowBlur = 6; c.textAlign = "left";
  ["\\", "0.F", "", "0000: 00 00 00 00", "0008: 00 00 00 00", "\\", "@"].forEach((t, i) => c.fillText(t, 40, 60 + i * 44));
  c.shadowBlur = 0;
  for (let y = 0; y < h; y += 3) { c.fillStyle = "rgba(0,0,0,0.18)"; c.fillRect(0, y, w, 1); }   // scan lines
});
const keyLegends = (ready) => canvasTex("c40_a1keys_" + (ready ? 1 : 0), 1024, 448, (c, w, h) => {
  c.fillStyle = "#2A2E36"; c.fillRect(0, 0, w, h);
  KEYS.forEach((k) => { const x = k.u * w, y = k.v * h, kw = k.s * w - 6, kh = KEYP.v * h - 6;
    c.fillStyle = k.dark ? "#4A505C" : "#D9D4C4"; c.fillRect(x - kw / 2, y - kh / 2, kw, kh);
    c.fillStyle = k.dark ? "#E6E8EC" : "#1E2430"; c.font = `700 ${k.t.length > 1 ? 18 : 30}px ${SANS}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(k.t, x, y + 1); });
});
// the hand-drawn schematic sheet: graph paper, IC boxes with pin numbers, resistors, the clock crystal, buses, hand lettering
const schemTex = (ready) => canvasTex("c40_schem_" + (ready ? 1 : 0), 1400, 1808, (c, w, h) => {
  c.fillStyle = "#F3F2EA"; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 28) { c.fillStyle = x % 140 === 0 ? "rgba(90,140,190,0.35)" : "rgba(90,140,190,0.16)"; c.fillRect(x, 0, 2, h); }
  for (let y = 0; y < h; y += 28) { c.fillStyle = y % 140 === 0 ? "rgba(90,140,190,0.35)" : "rgba(90,140,190,0.16)"; c.fillRect(0, y, w, 2); }
  grain(c, w, h, 5000, (i) => rnd(i + 33), "110,100,80", 0.02, 0.04, 1.5);
  if (!ready) return;
  const P = "rgba(26,34,70,0.92)";
  c.strokeStyle = P; c.fillStyle = P; c.lineWidth = 4; c.lineCap = "round"; c.lineJoin = "round";
  const hand = (t, x, y, px = 44, al = "left") => { c.font = `700 ${px}px "${HAND}"`; c.textAlign = al; c.fillText(t, x, y); };
  hand("VIDEO TERMINAL SECTION", 120, 150, 70); c.beginPath(); c.moveTo(120, 170); c.lineTo(820, 166); c.stroke();
  hand("sheet 2 of 4", w - 120, 150, 40, "right");
  const chip = (x, y, wd, ht, name, pins) => {
    c.strokeRect(x, y, wd, ht); hand(name, x + wd / 2, y + ht / 2 + 14, 46, "center");
    for (let i = 0; i < pins; i++) { const py = y + 30 + i * ((ht - 60) / (pins - 1)); c.beginPath(); c.moveTo(x - 40, py); c.lineTo(x, py); c.stroke(); c.beginPath(); c.moveTo(x + wd, py); c.lineTo(x + wd + 40, py); c.stroke(); hand(String(i + 1), x - 44, py - 6, 24, "right"); hand(String(2 * pins - i), x + wd + 44, py - 6, 24, "left"); }
  };
  chip(220, 320, 220, 460, "6502", 10); chip(820, 320, 220, 380, "6821", 8); chip(220, 980, 200, 260, "2504", 6); chip(820, 960, 200, 300, "74157", 6);
  // buses and wires between them
  c.beginPath(); c.moveTo(480, 400); c.lineTo(780, 400); c.moveTo(480, 440); c.lineTo(780, 440); c.moveTo(480, 480); c.lineTo(780, 480); c.stroke();
  hand("D0–D7", 560, 380, 34); hand("A0–A15", 520, 640, 34);
  c.beginPath(); c.moveTo(480, 660); c.lineTo(700, 660); c.lineTo(700, 1000); c.lineTo(780, 1000); c.stroke();
  // a resistor zig-zag to +5V, a capacitor to GND
  const zig = (x, y) => { c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 6; k++) c.lineTo(x + (k % 2 ? -18 : 18), y + 14 + k * 14); c.lineTo(x, y + 100); c.stroke(); };
  zig(1180, 1000); hand("1K", 1210, 1060, 34); c.beginPath(); c.moveTo(1180, 1000); c.lineTo(1180, 940); c.stroke(); hand("+5V", 1150, 920, 36);
  c.beginPath(); c.moveTo(1060, 1100); c.lineTo(1180, 1100); c.moveTo(1150, 1160); c.lineTo(1210, 1160); c.moveTo(1150, 1176); c.lineTo(1210, 1176); c.moveTo(1180, 1176); c.lineTo(1180, 1230); c.moveTo(1150, 1230); c.lineTo(1210, 1230); c.moveTo(1160, 1244); c.lineTo(1200, 1244); c.stroke(); hand("GND", 1220, 1250, 32);
  // the crystal
  c.strokeRect(220, 1380, 60, 110); c.beginPath(); c.moveTo(200, 1370); c.lineTo(300, 1370); c.moveTo(200, 1500); c.lineTo(300, 1500); c.stroke(); hand("XTAL", 320, 1450, 38);
  hand("CLK  →  phase 0", 420, 1450, 40);
  hand("to TV: video out (RF modulator)", 120, 1640, 46); c.beginPath(); c.moveTo(860, 1625); c.lineTo(1100, 1625); c.lineTo(1080, 1610); c.moveTo(1100, 1625); c.lineTo(1080, 1640); c.stroke();
});

// the keyboard's key layout (u, v in the legends texture; s = key width in u)
const KEYP = { u: 0.066, v: 0.2 };
const KEYS = (() => {
  const rows = [["1234567890-=", 0.07], ["QWERTYUIOP", 0.1], ["ASDFGHJKL;", 0.12], ["ZXCVBNM,./", 0.15]], out = [];
  rows.forEach(([s, x0], r) => s.split("").forEach((ch, i) => out.push({ t: ch, u: x0 + i * KEYP.u + KEYP.u / 2, v: 0.14 + r * KEYP.v, s: KEYP.u })));
  out.push({ t: "RETURN", u: 0.86, v: 0.54, s: 0.13, dark: true }); out.push({ t: "SHIFT", u: 0.08, v: 0.74, s: 0.12, dark: true }); out.push({ t: "CTRL", u: 0.045, v: 0.54, s: 0.07, dark: true });
  out.push({ t: "", u: 0.5, v: 0.92, s: 0.46 });
  return out;
})();

// ── the board ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3();
const Inst = ({ geo, mat, list }) => {   // list: [x, y, z, sx, sy, sz, ry]
  const mesh = useMemo(() => {
    const m = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((o, i) => { _q.setFromEuler(new THREE.Euler(0, o[6] ?? 0, 0)); m.setMatrixAt(i, _m.compose(_p.set(o[0], o[1], o[2]), _q, _s.set(o[3], o[4], o[5]))); });
    m.instanceMatrix.needsUpdate = true; m.castShadow = true; m.receiveShadow = true; return m;
  }, []);
  return <primitive object={mesh} />;
};
const BOX = new THREE.BoxGeometry(1, 1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 16);
const Board = () => {
  const ready = usePropFonts();
  const face = useMemo(() => pcbFace(ready), [ready]);
  const mats = useMemo(() => { const t = new THREE.MeshStandardMaterial({ map: face, roughness: 0.42, metalness: 0.08 }); const e = new THREE.MeshStandardMaterial({ color: "#B9B48E", roughness: 0.8 }); return [e, e, t, e, e, e]; }, [face]);
  const chipMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#16181D", roughness: 0.45 }), []);
  const pinMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#C8CDD4", roughness: 0.3, metalness: 0.9 }), []);
  const cpu = useMemo(() => [cpuTex(ready, "6502"), cpuTex(ready, "6821")].map((t) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.45 })), [ready]);
  const y0 = A1.h / 2;
  // TTL chips in rows across the board (local: x across, z along; z<0 = far end)
  const chips = [], pins = [];
  for (let r = 0; r < 5; r++) for (let k = 0; k < 4; k++) {
    if (r === 0 && k > 1) continue;
    const L = r % 2 ? 0.02 : 0.024, x = -0.075 + k * 0.05, z = -0.11 + r * 0.06;
    chips.push([x, y0 + 0.0035, z, 0.0072, 0.004, L]);
    pins.push([x - 0.0045, y0 + 0.0012, z, 0.0016, 0.0024, L - 0.002], [x + 0.0045, y0 + 0.0012, z, 0.0016, 0.0024, L - 0.002]);
  }
  // capacitors: little blue/yellow ceramics beside every chip
  const caps = [];
  for (let r = 0; r < 5; r++) for (let k = 0; k < 4; k++) caps.push([-0.098 + k * 0.05, y0 + 0.004, -0.122 + r * 0.06, 0.0022, 0.008, 0.0022]);
  return (
    <group position={[A1.x, TOPY + A1.lift + A1.h / 2, A1.z]}>
      <mesh material={mats}><boxGeometry args={[A1.w, A1.h, A1.d]} /></mesh>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <mesh key={i} position={[a * (A1.w / 2 - 0.012), -0.0045, b * (A1.d / 2 - 0.012)]}><cylinderGeometry args={[0.005, 0.005, 0.0074, 8]} /><meshStandardMaterial color="#1A1A1E" /></mesh>)}
      <Inst geo={BOX} mat={chipMat} list={chips} />
      <Inst geo={BOX} mat={pinMat} list={pins} />
      <Inst geo={CYL} mat={useMemo(() => new THREE.MeshStandardMaterial({ color: "#3C6FB5", roughness: 0.4 }), [])} list={caps} />
      {/* the two 40-pin parts, labelled on their tops */}
      {[[-0.045, 0.12, 0], [0.045, 0.12, 1]].map(([x, z, i]) => (
        <group key={i} position={[x, y0 + 0.004, z]}>
          <mesh material={[chipMat, chipMat, cpu[i], chipMat, chipMat, chipMat]} rotation={[0, Math.PI / 2, 0]}><boxGeometry args={[0.052, 0.0045, 0.0152]} /></mesh>
          {[-1, 1].map((s) => <mesh key={s} position={[s * 0.0085, -0.0024, 0]} material={pinMat}><boxGeometry args={[0.0016, 0.0026, 0.05]} /></mesh>)}
        </group>))}
      {/* the regulators on their finned heat sink, the two filter cans, the crystal, tantalums */}
      <group position={[0.088, y0, -0.15]}>
        <mesh position={[0, 0.006, 0]}><boxGeometry args={[0.034, 0.012, 0.06]} /><meshStandardMaterial color="#9AA4B0" metalness={0.75} roughness={0.35} /></mesh>
        {Array.from({ length: 6 }, (_, k) => <mesh key={k} position={[-0.014 + k * 0.0056, 0.024, 0]}><boxGeometry args={[0.0018, 0.026, 0.058]} /><meshStandardMaterial color="#AEB7C2" metalness={0.75} roughness={0.35} /></mesh>)}
        {[-0.016, 0.016].map((z) => <mesh key={z} position={[-0.024, 0.012, z]}><boxGeometry args={[0.01, 0.016, 0.0045]} /><meshStandardMaterial color="#16181D" /></mesh>)}
      </group>
      {[[-0.085, -0.15], [-0.045, -0.155]].map(([x, z], i) => (
        <group key={i} position={[x, y0 + 0.017, z]}>
          <mesh><cylinderGeometry args={[0.016, 0.016, 0.034, 24]} /><meshStandardMaterial color="#B8C2CE" metalness={0.6} roughness={0.35} /></mesh>
          <mesh position={[0, 0.0172, 0]}><cylinderGeometry args={[0.014, 0.014, 0.0008, 24]} /><meshStandardMaterial color="#2A3242" /></mesh>
        </group>))}
      <mesh position={[0.0, y0 + 0.003, 0.17]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.0035, 0.0035, 0.011, 12]} /><meshStandardMaterial color="#C8CDD4" metalness={0.85} roughness={0.25} /></mesh>
      {[[0.1, 0.0], [0.1, 0.06], [-0.105, 0.03]].map(([x, z], i) => <mesh key={i} position={[x, y0 + 0.004, z]}><sphereGeometry args={[0.0035, 10, 8]} /><meshStandardMaterial color="#C9A23A" roughness={0.35} /></mesh>)}
    </group>
  );
};
const Keyboard = () => {
  const ready = usePropFonts();
  const tex = useMemo(() => keyLegends(ready), [ready]);
  // every key cap is a box whose UVs are a planar projection of the board's top (so each cap shows its legend)
  const geo = useMemo(() => {
    const parts = [];
    KEYS.forEach((k) => {
      const g = new THREE.BoxGeometry(k.s * KB.w - 0.003, 0.009, KEYP.v * KB.d - 0.003);
      g.translate((k.u - 0.5) * KB.w, 0.0045, (k.v - 0.5) * KB.d);
      const P = g.attributes.position, U = g.attributes.uv;
      for (let i = 0; i < P.count; i++) U.setXY(i, P.getX(i) / KB.w + 0.5, 0.5 - P.getZ(i) / KB.d);
      parts.push(g);
    });
    const n = parts.reduce((a, g) => a + g.attributes.position.count, 0), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), idx = [];
    let o = 0; parts.forEach((g) => { pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); uv.set(g.attributes.uv.array, o * 2); for (let i = 0; i < g.index.count; i++) idx.push(g.index.getX(i) + o); o += g.attributes.position.count; });
    const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.BufferAttribute(pos, 3)); G.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); G.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); G.setIndex(idx); return G;
  }, []);
  return (
    <group position={[KB.x, TOPY, KB.z]} rotation={[0, -0.06, 0]}>
      <mesh position={[0, 0.006, 0]}><boxGeometry args={[KB.w + 0.02, 0.012, KB.d + 0.02]} /><meshStandardMaterial color="#1C5A38" roughness={0.5} /></mesh>
      <mesh geometry={geo} position={[0, 0.012, 0]}><meshStandardMaterial map={tex} roughness={0.45} /></mesh>
    </group>
  );
};
// a cable as a tube through points
const Cable = ({ pts, r = 0.004, color = "#1A1E26", flat = false }) => {
  const geo = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 64, r, flat ? 3 : 7), []);
  return <mesh geometry={geo} scale={flat ? [1, 0.25, 1] : [1, 1, 1]}><meshStandardMaterial color={color} roughness={0.55} /></mesh>;
};
// the portable TV (woodgrain-vinyl cabinet, silver bezel, curved CRT face, dials, a speaker grille, rabbit-ear antenna)
const Television = () => {
  const scr = useMemo(screenTex, []);
  const grille = useMemo(() => canvasTex("c40_grille", 128, 256, (c, w, h) => { c.fillStyle = "#2A2C30"; c.fillRect(0, 0, w, h); for (let y = 4; y < h; y += 8) for (let x = 4; x < w; x += 8) { c.fillStyle = "#0C0D10"; c.beginPath(); c.arc(x, y, 2.2, 0, 7); c.fill(); } }), []);
  const wood = useMemo(() => canvasTex("c40_tvwood", 512, 256, (c, w, h) => { c.fillStyle = "#5A3E28"; c.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { c.strokeStyle = `rgba(30,18,8,${0.1 + rnd(i) * 0.25})`; c.lineWidth = 1 + rnd(i + 1) * 2; c.beginPath(); const y = rnd(i + 2) * h; c.moveTo(0, y); for (let x = 0; x <= w; x += 16) c.lineTo(x, y + 4 * Math.sin(x / 40 + i)); c.stroke(); } }), []);
  const { w, h, d } = TV;
  const cab = useMemo(() => new THREE.MeshStandardMaterial({ map: wood, roughness: 0.5 }), [wood]);
  const face = useMemo(() => new THREE.MeshStandardMaterial({ color: "#B8BEC6", metalness: 0.6, roughness: 0.35 }), []);
  // a curved CRT face: a shallow sphere cap
  const crt = useMemo(() => { const g = new THREE.SphereGeometry(0.42, 32, 16, -0.33, 0.66, Math.PI / 2 - 0.25, 0.5); return g; }, []);
  return (
    <group position={[TV.x, TOPY + h / 2 + 0.012, TV.z]} rotation={[0, TV.ry, 0]}>
      <mesh material={[cab, cab, cab, cab, face, cab]}><boxGeometry args={[w, h, d]} /></mesh>
      {/* the recessed screen: bezel ring, the curved glass with the text, a dark surround */}
      <mesh position={[-0.05, 0.0, d / 2 + 0.001]}><planeGeometry args={[0.27, 0.22]} /><meshStandardMaterial color="#101216" roughness={0.6} /></mesh>
      <mesh geometry={crt} position={[-0.05, 0.0, d / 2 - 0.394]} rotation={[0, Math.PI / 2, 0]}><meshBasicMaterial map={scr} toneMapped={false} /></mesh>
      <mesh position={[0.15, -0.06, d / 2 + 0.002]}><planeGeometry args={[0.075, 0.13]} /><meshStandardMaterial map={grille} roughness={0.7} /></mesh>
      {[0.07, 0.11].map((y) => <mesh key={y} position={[0.15, y - 0.02, d / 2 + 0.012]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.018, 0.02, 0.022, 20]} /><meshStandardMaterial color="#20242C" roughness={0.35} /></mesh>)}
      <mesh position={[0, -h / 2 - 0.006, 0]}><boxGeometry args={[w - 0.04, 0.012, d - 0.04]} /><meshStandardMaterial color="#15171B" /></mesh>
      {/* carry handle and the rabbit ears */}
      <mesh position={[0, h / 2 + 0.012, 0]}><boxGeometry args={[0.18, 0.012, 0.03]} /><meshStandardMaterial color="#1A1C20" /></mesh>
      {[-0.5, 0.55].map((a, i) => <mesh key={i} position={[0.06 + Math.sin(a) * 0.12, h / 2 + 0.12, -0.08]} rotation={[0, 0, -a]}><cylinderGeometry args={[0.0018, 0.0022, 0.26, 6]} /><meshStandardMaterial color="#C8CDD4" metalness={0.9} roughness={0.25} /></mesh>)}
      <mesh position={[0.06, h / 2 + 0.006, -0.08]}><sphereGeometry args={[0.014, 12, 8]} /><meshStandardMaterial color="#1A1C20" /></mesh>
    </group>
  );
};
const Transformer = () => (
  <group position={[-0.3, TOPY, -3.24]}>
    <mesh position={[0, 0.04, 0]}><boxGeometry args={[0.1, 0.08, 0.085]} /><meshStandardMaterial color="#2A2E36" metalness={0.4} roughness={0.5} /></mesh>
    <mesh position={[0, 0.04, 0]}><boxGeometry args={[0.06, 0.07, 0.092]} /><meshStandardMaterial color="#8E6A3A" roughness={0.6} /></mesh>
    {[-1, 1].map((s) => <mesh key={s} position={[s * 0.06, 0.004, 0]}><boxGeometry args={[0.02, 0.004, 0.1]} /><meshStandardMaterial color="#2A2E36" metalness={0.5} /></mesh>)}
  </group>
);
const Schematic = () => {
  const ready = usePropFonts();
  const tex = useMemo(() => schemTex(ready), [ready]);
  const mats = useMemo(() => { const t = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }); const e = new THREE.MeshStandardMaterial({ color: "#E8E6DC" }); return [e, e, t, e, e, e]; }, [tex]);
  return <mesh position={[SCHEM.x, TOPY + 0.0006, SCHEM.z]} rotation={[0, SCHEM.ry, 0]} material={mats}><boxGeometry args={[LETTER.w, 0.0004, LETTER.h]} /></mesh>;
};
/** the whole Apple-1 corner of the bench */
export const Apple1Bench = () => (
  <group>
    <Board /><Keyboard /><Television /><Transformer /><Schematic />
    {/* the ribbon cable keyboard → board, the video lead board → TV, the transformer's leads, the mains cord off the bench */}
    <Cable flat r={0.012} color="#9AA2AE" pts={[[KB.x - 0.08, TOPY + 0.01, KB.z - 0.06], [KB.x - 0.09, TOPY + 0.006, KB.z - 0.1], [0.07, TOPY + 0.012, -2.94], [0.06, TOPY + 0.014, -2.93]]} />
    <Cable r={0.0035} color="#1E2430" pts={[[0.09, TOPY + 0.012, -3.27], [0.16, TOPY + 0.006, -3.3], [0.27, TOPY + 0.006, -3.33], [0.33, TOPY + 0.1, -3.3]]} />
    <Cable r={0.003} color="#B83A3A" pts={[[-0.25, TOPY + 0.03, -3.24], [-0.18, TOPY + 0.004, -3.22], [-0.11, TOPY + 0.004, -3.25], [-0.07, TOPY + 0.012, -3.26]]} />
    <Cable r={0.003} color="#1E2430" pts={[[-0.25, TOPY + 0.03, -3.25], [-0.18, TOPY + 0.004, -3.27], [-0.11, TOPY + 0.004, -3.29], [-0.07, TOPY + 0.012, -3.28]]} />
    <Cable r={0.004} color="#1A1C20" pts={[[-0.35, TOPY + 0.03, -3.24], [-0.42, TOPY + 0.004, -3.3], [-0.5, TOPY + 0.004, -3.36], [-0.55, TOPY - 0.08, -3.38], [-0.56, 0.5, -3.37]]} />
    {/* the TV's own glow on the bench */}
    <pointLight position={[TV.x - 0.12, TOPY + 0.17, TV.z + 0.3]} intensity={0.25} distance={0.9} decay={2} color="#CFE0FF" />
  </group>
);
