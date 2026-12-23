// @ts-nocheck
// ★ V48 builder D — THE FILLING STATION AT NIGHT: one real fuel dispenser close (steel cabinet, lit GAS header, the mechanical roller display,
//   grade buttons, card reader with its keypad, receipt slot, the nozzle in its holster on its black hose), on its concrete island under the
//   canopy's square lamps; behind it a car at the next pump and the lit food mart in falling snow. The rollers start BLANK and turn up +22.2%.
//   Local: the dispenser stands at [0, 0.15, 0], its face toward +z; the island runs along x.
import React, { useMemo } from "react";
import * as THREE from "three";
import { rnd, canvasTex, smoother } from "./kit";
import { bevelBox } from "./mx";
import { T, TN, B, Cyl, Blob, D48Redraw, boxG } from "./d48_pbr";
import { Air, mixMat, gridGeo, Ground, SkyDome, Firs, Glows, Spot, inst, M4, merge, fbmT, snowMat } from "./d48_land";
import { Fleet, carMats } from "./d48_car";
import { Snow } from "./d48_snow";
import { say } from "./d48_sign";

const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const FOG = "#0B2A55";
const W = 0.98, D = 0.56, FZ = D / 2, Y0 = 0.15, TOP = 2.3;      // the cabinet
export const DISP = { y: 1.735, h: 0.232, w: 0.744 };              // the roller window
// ── prints
const grime = (c, w, h, n = 260, a = 0.05) => { for (let i = 0; i < n; i++) { c.fillStyle = `rgba(20,28,40,${a * rnd(i + 3)})`; const s = 4 + 40 * rnd(i); c.beginPath(); c.ellipse(rnd(i * 3) * w, rnd(i * 5) * h, s, s * 0.3, rnd(i), 0, 6.3); c.fill(); } };
const headT = () => canvasTex("d48_gas", 2048, 560, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0A58BC"); g.addColorStop(1, "#003C90"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = "#FFFFFF"; c.fillRect(0, h - 44, w, 14); c.fillRect(0, 30, w, 14); say(c, "GAS", w / 2, h * 0.5, 290, { track: 0.09 }); });
const CELLS = [["", "", "+"], ["", "0", "1", "2"], ["", "0", "1", "2"], ["", "", "."], ["", "0", "1", "2"], ["", "", "%"]], CW = [0.122, 0.124, 0.124, 0.05, 0.124, 0.172];
const drumT = (i) => canvasTex("d48_drum" + i, Math.round(CW[i] * 4000), 6 * 640, (c, w, h) => {
  c.fillStyle = "#FFF4DC"; c.fillRect(0, 0, w, h); for (let k = 0; k < 500; k++) { c.fillStyle = `rgba(120,95,55,${0.03 + 0.04 * rnd(k)})`; c.fillRect(rnd(k * 3) * w, rnd(k * 7) * h, 2 + 30 * rnd(k), 1.5); }
  CELLS[i].forEach((s, k) => { if (s) say(c, s, w / 2, (k + 0.5) * 640 + (s === "." ? 0 : 0), 470, { color: "#0B1E3A", maxW: s === "." ? 1e9 : w * 0.9 }); });
});
const stickT = (key, w, h, draw) => canvasTex("d48_st_" + key, w, h, draw);
const instrT = () => stickT("instr", 1024, 1024, (c, w, h) => { c.fillStyle = "#F3F6FA"; c.fillRect(0, 0, w, h); c.fillStyle = "#0D4A9A"; c.fillRect(0, 0, w, 210); say(c, "HOW TO FUEL", w / 2, 108, 78, { maxW: 860 }); ["Insert card or pay inside", "Lift the nozzle", "Select your grade", "Squeeze to begin fueling"].forEach((s, i) => { const y = 330 + i * 170; c.fillStyle = "#0D4A9A"; c.beginPath(); c.moveTo(70, y - 34); c.lineTo(120, y); c.lineTo(70, y + 34); c.closePath(); c.fill(); say(c, s, 160, y, 50, { color: "#12294D", w: 700, align: "left", maxW: 800 }); }); grime(c, w, h); });
const warnT = () => stickT("warn2", 2048, 280, (c, w, h) => { c.fillStyle = "#F6F7F8"; c.fillRect(0, 0, w, h); c.fillStyle = "#B4232A"; c.fillRect(0, 0, 640, h); say(c, "WARNING", 320, h / 2, 88, { maxW: 540 }); say(c, "NO SMOKING", 1010, h / 2, 78, { color: "#1A2230", maxW: 620 }); say(c, "TURN OFF ENGINE", 1690, h / 2, 78, { color: "#1A2230", w: 700, maxW: 620 }); });
const btnT = (s, col) => stickT("b_" + s, 768, 384, (c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(255,255,255,0.85)"; c.lineWidth = 12; c.strokeRect(24, 24, w - 48, h - 48); say(c, s, w / 2, h * 0.4, 86, { maxW: 640 }); say(c, "PUSH", w / 2, h * 0.75, 44, { w: 700 }); });
const scrT = () => stickT("scr", 1024, 600, (c, w, h) => { c.fillStyle = "#0A2C5C"; c.fillRect(0, 0, w, h); c.fillStyle = "#1767C6"; c.fillRect(0, 0, w, 120); say(c, "WELCOME", w / 2, 62, 58); say(c, "PLEASE INSERT CARD", w / 2, 280, 60, { maxW: 900 }); say(c, "or pay inside", w / 2, 390, 44, { w: 600, color: "#BFD8F7" }); c.fillStyle = "#2E8BEA"; c.beginPath(); c.roundRect(300, 460, 424, 96, 20); c.fill(); say(c, "HELP", w / 2, 508, 44, { w: 700 }); });
const keysT = () => stickT("keys", 512, 640, (c, w, h) => { c.fillStyle = "#20252C"; c.fillRect(0, 0, w, h); ["1", "2", "3", "4", "5", "6", "7", "8", "9", "CLR", "0", "OK"].forEach((s, i) => { const x = 22 + (i % 3) * 162, y = 20 + Math.floor(i / 3) * 154; c.fillStyle = s === "OK" ? "#2C8A55" : s === "CLR" ? "#B78A1E" : "#AEB8C4"; c.beginPath(); c.roundRect(x, y, 144, 134, 14); c.fill(); say(c, s, x + 72, y + 67, s.length > 1 ? 36 : 56, { color: s.length > 1 ? "#FFFFFF" : "#141A22" }); }); });
const martT = () => stickT("mart", 2048, 256, (c, w, h) => { c.clearRect(0, 0, w, h); say(c, "FOOD MART", w / 2, h / 2, 170, { track: 0.06 }); });
const openT = () => stickT("open", 512, 256, (c, w, h) => { c.fillStyle = "#0A0F18"; c.fillRect(0, 0, w, h); c.strokeStyle = "#4DA0FF"; c.lineWidth = 12; c.strokeRect(20, 20, w - 40, h - 40); say(c, "OPEN", w / 2, h / 2, 110, { color: "#FF6A5A" }); });
const iceT = () => stickT("ice", 512, 512, (c, w, h) => { c.fillStyle = "#E6EFF8"; c.fillRect(0, 0, w, h); c.fillStyle = "#1767C6"; c.fillRect(0, 60, w, 220); say(c, "ICE", w / 2, 170, 140); grime(c, w, h); });

const Print = ({ tex, w, h, p, r = [0, 0, 0], lit = 0, rough = 0.5 }) => { const m = useMemo(() => new THREE.MeshStandardMaterial({ map: tex, roughness: rough, ...(lit ? { emissive: "#FFFFFF", emissiveMap: tex, emissiveIntensity: lit } : {}) }), []); return <mesh position={p} rotation={r} material={m}><planeGeometry args={[w, h]} /></mesh>; };
const tubeG = (pts, r, n = 90, s = 18) => { const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, "centripetal"), g = new THREE.TubeGeometry(c, n, r, s), L = c.getLength(), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * L, uv.getY(i) * r * 6.3); return g; };
const ext = (pts, d, b) => { const s = new THREE.Shape(); s.moveTo(...pts[0]); s.splineThru(pts.slice(1).concat([pts[0]]).map((p) => new THREE.Vector2(...p))); const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 5, curveSegments: 40 }); g.translate(0, 0, -d / 2 + b); return g; };

// ── the nozzle: axis along +x to the spout's tip; the hose screws in at x −0.17; the guard hangs on −y
const Nozzle = ({ m }) => {
  const G = useMemo(() => ({
    body: ext([[-0.165, 0.02], [-0.1, 0.03], [-0.02, 0.046], [0.045, 0.04], [0.07, 0.018], [0.066, -0.016], [0.03, -0.034], [-0.03, -0.03], [-0.1, -0.018], [-0.165, -0.02]], 0.058, 0.02),
    spout: tubeG([[0.05, 0.004, 0], [0.12, 0.004, 0], [0.17, -0.006, 0], [0.215, -0.035, 0], [0.245, -0.075, 0]], 0.0125, 60, 20),
    spring: merge([...Array(9)].map((_, i) => { const g = new THREE.TorusGeometry(0.0155, 0.0028, 8, 24); g.rotateY(Math.PI / 2); g.translate(0.078 + i * 0.0062, 0.004, 0); return g; })),
    guard: tubeG([[0.045, -0.026, 0], [0.04, -0.072, 0], [0.0, -0.098, 0], [-0.07, -0.096, 0], [-0.128, -0.07, 0], [-0.146, -0.02, 0]], 0.0085, 60, 14),
    lever: tubeG([[0.02, -0.03, 0], [-0.015, -0.052, 0], [-0.06, -0.06, 0], [-0.112, -0.052, 0]], 0.0075, 40, 12), collar: new THREE.CylinderGeometry(0.036, 0.03, 0.03, 32).rotateZ(Math.PI / 2),
  }), []);
  return (<group><mesh geometry={G.body} material={m.vinyl} /><mesh geometry={G.collar} material={m.rubber} position={[0.075, 0.004, 0]} /><mesh geometry={G.spout} material={m.alu} /><mesh geometry={G.spring} material={m.steel} /><mesh geometry={G.guard} material={m.vinyl} /><mesh geometry={G.lever} material={m.steel} />
    <Cyl p={[-0.19, 0, 0]} r0={0.021} h={0.05} rot={[0, 0, Math.PI / 2]} m={m.steel} seg={8} /></group>);
};
const Rollers = ({ f, land }) => {
  const R = 0.2;
  // each drum is its own strip: slot k's middle lies k·60° below the front at rest, its print upright; turning the drum by −k·60° brings it up
  const geos = useMemo(() => CW.map((w) => { const N = 96, P = [], U = [], No = [], I = [], h = (w - 0.007) / 2; for (let i = 0; i <= N; i++) { const yc = i / N, a = -(yc - 1 / 12) * Math.PI * 2, y = Math.sin(a), z = Math.cos(a); for (const s of [-1, 1]) { P.push(s * h, R * y, R * z); No.push(0, y, z); U.push(s < 0 ? 0 : 1, 1 - yc); } if (i < N) { const q = i * 2; I.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(No, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return g; }), []);
  const mats = useMemo(() => CW.map((_, i) => new THREE.MeshStandardMaterial({ map: drumT(i), emissive: "#FFD39A", emissiveMap: drumT(i), emissiveIntensity: 0.5, roughness: 0.55 })), []);
  const tot = CW.reduce((a, b) => a + b, 0); let x = -tot / 2; const n = land.b - land.a;
  return (<group position={[0, DISP.y, FZ - R - 0.012]}>{CW.map((w, i) => { const cx = x + w / 2; x += w; const last = CELLS[i].length - 1, st = land.a + i * 0.055 * n, en = land.b - (5 - i) * 0.05 * n, t = smoother((f - st) / (en - st)), slot = last * t; return <group key={i} position={[cx, 0, 0]} rotation={[-slot * (Math.PI / 3), 0, 0]}><mesh geometry={geos[i]} material={mats[i]} /></group>; })}</group>);
};
const Dispenser = ({ f, land, simple = false }) => {
  const m = useMemo(mats, []);
  const face = useMemo(() => { const w2 = W / 2 - 0.012, a = DISP, th = 0.02, z = FZ - th / 2, y1 = 1.96, y0 = 1.5, parts = []; const bx = (w, h, x, y) => { const g = new THREE.BoxGeometry(w, h, th); g.translate(x, y, z); parts.push(g); }; bx(w2 * 2, y1 - (a.y + a.h / 2), 0, (y1 + a.y + a.h / 2) / 2); bx(w2 * 2, a.y - a.h / 2 - y0, 0, (y0 + a.y - a.h / 2) / 2); for (const s of [1, -1]) bx(w2 - a.w / 2, a.h, (s * (w2 + a.w / 2)) / 2, a.y); return merge(parts); }, []);
  const hose = useMemo(() => tubeG([[-0.122, 0.796, FZ + 0.058], [-0.1, 0.7, FZ + 0.075], [-0.06, 0.48, FZ + 0.15], [0.12, 0.36, FZ + 0.17], [0.36, 0.42, FZ + 0.14], [0.53, 0.72, FZ + 0.06], [0.565, 1.15, 0.2], [0.555, 1.6, 0.14], [0.545, 1.98, 0.1]], 0.0165, 220, 22), []);
  return (
    <group>
      {/* the cabinet: a painted steel frame, brushed doors below, blue side panels, a cap */}
      <mesh position={[0, (Y0 + 1.5) / 2, 0]} geometry={bevelBox(W, 1.5 - Y0, D, 0.018)} material={m.frame} />
      <mesh position={[0, 1.73, -0.13]} geometry={bevelBox(W, 0.48, D - 0.26, 0.012)} material={m.frame} />{[1, -1].map((s) => <B key={s} p={[s * (W / 2 - 0.008), 1.73, 0.13]} s={[0.016, 0.48, 0.3]} m={m.blue} />)}
      <mesh geometry={face} material={m.bezel} /><B p={[0, DISP.y, -0.15]} s={[W - 0.04, 0.44, 0.02]} m={m.black} />
      {/* the header: a lit sign box in a dark frame */}
      <mesh position={[0, 2.125, 0]} geometry={bevelBox(W + 0.07, 0.33, D + 0.05, 0.022)} material={m.dark} /><Print tex={headT()} w={W + 0.0} h={(W * 560) / 2048} p={[0, 2.125, FZ + 0.031]} lit={0.5} />
      <mesh position={[0, TOP + 0.004, 0]} geometry={bevelBox(W + 0.1, 0.035, D + 0.08, 0.014)} material={m.frame} />
      {/* the roller window: a chrome surround, the drums behind */}
      {[[0, DISP.y + DISP.h / 2 + 0.008, DISP.w + 0.034, 0.016], [0, DISP.y - DISP.h / 2 - 0.008, DISP.w + 0.034, 0.016]].map(([x, y, w, h], i) => <mesh key={i} position={[x, y, FZ + 0.007]} geometry={bevelBox(w, h, 0.022, 0.006)} material={m.steel} />)}{[1, -1].map((s) => <mesh key={s} position={[s * (DISP.w / 2 + 0.009), DISP.y, FZ + 0.007]} geometry={bevelBox(0.016, DISP.h, 0.022, 0.006)} material={m.steel} />)}
      <Rollers f={f} land={land} />
      {/* the working panel: grade buttons, the card reader's screen, slot and keypad, the receipt slot, the instructions */}
      <mesh position={[0, 1.27, FZ + 0.004]} geometry={bevelBox(W - 0.06, 0.4, 0.02, 0.008)} material={m.bezel} />
      {[["REGULAR", "#0B5FC4"], ["PLUS", "#3B4654"], ["PREMIUM", "#9C7A2A"]].map(([s, c], i) => (<group key={s} position={[-0.355 + i * 0.158, 1.39, FZ + 0.014]}><mesh geometry={bevelBox(0.146, 0.076, 0.02, 0.006)} material={m.dark} /><Print tex={btnT(s, c)} w={0.134} h={0.067} p={[0, 0, 0.0115]} lit={0.28} /></group>))}
      <group position={[0.3, 1.27, FZ + 0.014]}><mesh geometry={bevelBox(0.27, 0.35, 0.03, 0.01)} material={m.dark} /><Print tex={scrT()} w={0.2} h={0.117} p={[0, 0.095, 0.0165]} lit={0.75} /><Print tex={keysT()} w={0.106} h={0.1325} p={[-0.055, -0.07, 0.0165]} lit={0.12} /><mesh position={[0.066, -0.035, 0.018]} geometry={bevelBox(0.092, 0.03, 0.03, 0.006)} material={m.steel} /><B p={[0.066, -0.035, 0.034]} s={[0.07, 0.005, 0.004]} m={m.black} /><mesh position={[0.066, -0.11, 0.016]} geometry={bevelBox(0.092, 0.055, 0.012, 0.004)} material={m.steel} /><B p={[0.066, -0.116, 0.023]} s={[0.066, 0.007, 0.004]} m={m.black} /><mesh position={[0.066, -0.128, 0.034]} rotation={[0.5, 0, 0]} material={m.paper}><boxGeometry args={[0.056, 0.036, 0.0008]} /></mesh></group>
      <Print tex={instrT()} w={0.2} h={0.2} p={[-0.02, 1.215, FZ + 0.0155]} />
      {/* the holster: a hooded pocket; the nozzle's spout goes up into it */}
      <mesh position={[-0.27, 1.21, FZ + 0.055]} geometry={bevelBox(0.17, 0.19, 0.11, 0.02)} material={m.dark} /><B p={[-0.27, 1.02, FZ + 0.004]} s={[0.24, 0.4, 0.012]} m={m.black} /><mesh position={[-0.165, 0.9, FZ + 0.035]} geometry={bevelBox(0.09, 0.02, 0.09, 0.006)} material={m.steel} />
      <group position={[-0.19, 1.0, FZ + 0.058]} rotation={[0, 0, Math.PI / 2 + 0.32]}><Nozzle m={m} /></group>
      <mesh geometry={hose} material={m.rubber} /><Cyl p={[0.545, 2.02, 0.1]} r0={0.026} h={0.09} m={m.steel} seg={8} /><mesh position={[0.52, 2.09, 0.1]} geometry={bevelBox(0.1, 0.08, 0.08, 0.02)} material={m.dark} /><Cyl p={[0.5635, 1.25, 0.192]} r0={0.024} h={0.09} m={m.steel} seg={24} />
      {/* the lower doors: brushed steel, their seams, locks, vents and stickers; bolts at the foot */}
      {[1, -1].map((s) => <mesh key={s} position={[s * 0.236, 0.62, FZ + 0.004]} geometry={bevelBox(0.45, 0.82, 0.016, 0.006)} material={m.brushed} />)}
      {[...Array(6)].map((_, i) => <B key={i} p={[0.236, 0.3 + i * 0.022, FZ + 0.014]} s={[0.28, 0.008, 0.006]} m={m.black} />)}<Cyl p={[0.045, 0.72, FZ + 0.016]} r0={0.013} h={0.012} rot={[Math.PI / 2, 0, 0]} m={m.steel} seg={24} /><Cyl p={[-0.045, 0.72, FZ + 0.016]} r0={0.013} h={0.012} rot={[Math.PI / 2, 0, 0]} m={m.steel} seg={24} />
      {/* the warning strip sits under the display, well above the caption band */}<Print tex={warnT()} w={0.5} h={0.0684} p={[0, 1.553, FZ + 0.006]} />
      <B p={[0, 0.17, 0]} s={[W + 0.04, 0.04, D + 0.04]} m={m.black} />
    </group>
  );
};
const mats = () => ({
  frame: TN("Metal009", 0.5, "#D3DAE3", { rough: 0.5, metal: 0.25 }), blue: T("blue_metal_plate", 0.9, { color: "#5E8FD0", rough: 0.6, metal: 0.3 }), brushed: T("Metal009", 0.45, { color: "#CBD4DF", rough: 0.6, metal: 0.35 }), bezel: TN("Metal009", 0.4, "#1C2A40", { rough: 0.5, metal: 0.35 }), dark: TN("Metal009", 0.4, "#12181F", { rough: 0.55, metal: 0.3 }), black: TN("Metal009", 0.4, "#07090C", { rough: 0.8 }),
  steel: T("Metal009", 0.3, { color: "#DDE3EA", rough: 0.38, metal: 0.95 }), alu: T("Metal009", 0.2, { color: "#C9CFD6", rough: 0.5, metal: 0.9 }), rubber: TN("asphalt_02", 0.12, "#14161A", { rough: 0.85, ns: 0.35 }), vinyl: TN("brown_leather", 0.1, "#0C3F8A", { rough: 0.6, ns: 0.4 }), paper: T("rough_linen", 0.3, { color: "#FFFFFF" }),
});
const PumpSimple = ({ p }) => { const m = useMemo(mats, []); return (<group position={p}><mesh position={[0, 0.85, 0]} geometry={bevelBox(W, 1.4, D, 0.02)} material={m.brushed} /><mesh position={[0, 1.75, 0]} geometry={bevelBox(W, 0.42, D, 0.02)} material={m.bezel} /><mesh position={[0, 2.125, 0]} geometry={bevelBox(W + 0.07, 0.33, D + 0.05, 0.022)} material={m.dark} /><Print tex={headT()} w={W} h={(W * 560) / 2048} p={[0, 2.125, FZ + 0.031]} lit={0.85} /><Print tex={scrT()} w={0.3} h={0.17} p={[0.22, 1.74, FZ + 0.004]} lit={0.6} /><Print tex={instrT()} w={0.26} h={0.26} p={[-0.2, 1.74, FZ + 0.004]} /></group>); };

const Yard = () => {
  const m = useMemo(() => ({ kerb: T("concrete_pavement", 1.6, { color: "#B9C2CE" }), conc: T("concrete_floor_worn_001", 1.4, { color: "#AEB6C1" }), yellow: TN("Metal009", 0.6, "#D9A81F", { rough: 0.5, metal: 0.2 }), white: TN("box_profile_metal_sheet", 1.2, "#C7D2E0", { rough: 0.6, metal: 0.1 }), col: TN("Metal009", 0.8, "#C9D3E0", { rough: 0.5, metal: 0.3 }), blue: T("blue_metal_plate", 1.2, { color: "#4C86D6", rough: 0.55, metal: 0.25 }), snow: snowMat(1.5), dark: TN("Metal009", 0.5, "#1A2129", { rough: 0.6, metal: 0.3 }), brick: T("red_brick_03", 1.7, { color: "#A8A4A8" }), frame: TN("Metal009", 0.8, "#39434F", { rough: 0.5, metal: 0.5 }), tile: T("interior_tiles", 0.9, { color: "#E6E9EC" }), wall: T("painted_plaster_wall", 2, { color: "#E9E2D2" }), shelf: TN("Metal009", 0.8, "#DCE1E7", { rough: 0.5, metal: 0.3 }), glass: new THREE.MeshStandardMaterial({ color: "#9FC0E6", roughness: 0.06, metalness: 0.2, transparent: true, opacity: 0.1, depthWrite: false }), bag: T("hessian_230", 0.4, { color: "#33404F" }), }), []);
  const G = useMemo(() => {
    const mix = mixMat("clean_asphalt", 3.4, "snow_02", 2.6, { color: "#8C97A6", wet: 0.32, nk: 0.16, snow: "#EAF1FA" });
    const tr = (x, z) => { const a = Math.min(Math.abs(z + 2.0), Math.abs(z + 3.6), Math.abs(z - 2.1), Math.abs(z - 3.7)); return ss(0.42, 0.16, a); };
    const g = gridGeo(110, 100, (i, j) => { const x = -24 + (48 * i) / 110, z = 12 - (46 * j) / 100, under = ss(-7.2, -9.6, z), out = Math.max(under, ss(8.4, 10.6, Math.abs(x))); return { p: [x, 0.03 * out * fbmT(x, z + 60, 256, 9, 3), z], uv: [x, -z], s: Math.max(0.33 - 0.3 * tr(x, z), out * (0.86 - (z > -13 && z < -8 ? 0.35 * ss(0.5, 0.2, Math.min(Math.abs(z + 10), Math.abs(z + 11.6))) : 0))) }; });
    // goods on the mart's shelves, bulbs along its eave
    const cols = ["#C94B3B", "#2E6FC0", "#E2B23A", "#3E8E5A", "#F0EDE4", "#8A4BA0", "#E07B32", "#1F4C86"], boxes = [], cl = [];
    for (let r = 0; r < 2; r++) for (let s = 0; s < 4; s++) for (let i = 0; i < 70; i++) { const w = 0.1 + 0.1 * rnd(i + s * 90 + r * 700), h = 0.16 + 0.18 * rnd(i * 3 + s * 7 + r * 5); boxes.push(M4([-8.6 + i * 0.25, 0.52 + s * 0.46 + h / 2, -18.4 - r * 2.3], [0, 0, 0], [w, h, 0.16])); cl.push(cols[Math.floor(rnd(i * 5 + s * 13 + r * 3) * 8)]); }
    const goods = inst(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 0.5 }), boxes, { noShadow: true }); cl.forEach((c, i) => goods.setColorAt(i, new THREE.Color(c)));
    const bm = []; for (let i = 0; i < 74; i++) bm.push(M4([-9.1 + i * 0.25, 3.5 - 0.05 * Math.abs(Math.sin(i * 0.785)), -15.62])); const bulbs = inst(new THREE.SphereGeometry(0.032, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.6, 0.85) }), bm, { noShadow: true });
    const lm = []; for (let x = -7; x <= 7.1; x += 2.8) for (const z of [2.6, -0.2, -3.0, -5.8]) lm.push(M4([x, 4.385, z]));
    const lamps = inst(boxG(0.62, 0.03, 0.62), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.7, 2.9) }), lm, { noShadow: true }), rims = inst(bevelBox(0.76, 0.05, 0.76, 0.012), T("Metal009", 0.8, { color: "#DDE4EC", rough: 0.5 }), lm.map((q) => q.clone().multiply(M4([0, 0.022, 0]))), { noShadow: true });
    return { mix, g, goods, bulbs, lamps, rims, lampP: lm.map((q) => new THREE.Vector3().setFromMatrixPosition(q)) };
  }, []);
  const u = (x) => tubeG([[x, 0, 0.5], [x, 0.85, 0.5], [x, 0.98, 0.38], [x, 0.98, -0.38], [x, 0.85, -0.5], [x, 0, -0.5]], 0.055, 80, 20);
  const ug = useMemo(() => [u(-2.05), u(2.05)], []);
  return (
    <group>
      <Ground geo={G.g} mat={G.mix} />
      {[0, -5.6].map((z) => (<group key={z} position={[0, 0, z]}><mesh position={[0, 0.075, 0]} geometry={bevelBox(6.4, 0.15, 1.2, 0.03)} material={m.kerb} />{ug.map((g, i) => <mesh key={i} geometry={g} material={m.yellow} position={[i ? 0.6 : -0.6, 0.12, 0]} />)}{[-2.0, 2.0].map((x) => (<group key={x}><mesh position={[x * 0.93, 2.3, 0]} geometry={bevelBox(0.3, 4.3, 0.3, 0.03)} material={m.col} /><mesh position={[x * 0.93, 0.62, 0]} geometry={bevelBox(0.34, 0.95, 0.34, 0.03)} material={m.blue} /></group>))}</group>))}
      <PumpSimple p={[0, 0, -5.6]} />
      {/* on the island: the windshield bucket with its squeegee, a bin */}
      <group position={[1.12, 0.15, 0.12]}><mesh position={[0, 0.34, 0]} geometry={bevelBox(0.34, 0.68, 0.34, 0.03)} material={m.dark} /><mesh position={[0, 0.7, 0]} geometry={bevelBox(0.38, 0.06, 0.38, 0.02)} material={m.blue} /><B p={[0, 0.72, 0.08]} s={[0.22, 0.03, 0.14]} m={m.dark} /></group>
      <group position={[-1.15, 0.15, 0.1]}><mesh position={[0, 0.17, 0]} geometry={bevelBox(0.3, 0.34, 0.24, 0.03)} material={m.blue} /><Cyl p={[0.05, 0.5, 0.02]} r0={0.011} h={0.6} rot={[0.1, 0, -0.16]} m={m.yellow} seg={14} /><B p={[0.1, 0.8, 0.05]} s={[0.24, 0.035, 0.05]} m={m.dark} /></group>
      {/* the canopy: a panelled steel ceiling with its square lamps, the blue fascia under snow (it does not shade the key: its lamps ARE the key) */}
      <mesh position={[0, 4.52, -1.6]} geometry={boxG(18.2, 0.2, 11.4)} material={m.white} userData={{ noShadow: true }} /><primitive object={G.lamps} /><primitive object={G.rims} />
      {[-7.35, 4.15].map((z) => <mesh key={z} position={[0, 4.85, z]} geometry={boxG(18.4, 0.9, 0.12)} material={m.blue} userData={{ noShadow: true }} />)}
      {/* the food mart: brick piers and sill, framed glass, the lit shop with stocked gondolas, its sign, the ice chest, OPEN */}
      <group userData={{}}><B p={[0, 1.95, -22]} s={[19, 3.9, 0.2]} m={m.wall} ns /><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -18.9]} material={m.tile} userData={{ noShadow: true }}><planeGeometry args={[19, 6]} /></mesh><B p={[0, 3.55, -18.9]} s={[19, 0.06, 6.2]} m={m.wall} ns />
        {[-9.3, -3.1, 3.1, 9.3].map((x) => <B key={x} p={[x, 1.75, -15.9]} s={[0.7, 3.5, 0.4]} m={m.brick} />)}{[-6.2, 6.2].map((x) => (<group key={x}><B p={[x, 0.3, -15.9]} s={[5.5, 0.6, 0.36]} m={m.brick} /><B p={[x, 0.63, -15.88]} s={[5.6, 0.07, 0.46]} m={m.kerb} />{[-2.7, -0.9, 0.9, 2.7].map((q) => <B key={q} p={[x + q, 1.85, -15.9]} s={[0.07, 2.4, 0.1]} m={m.frame} />)}<B p={[x, 3.06, -15.9]} s={[5.5, 0.09, 0.1]} m={m.frame} /></group>))}
        {[-2.7, -0.03, 2.7].map((x) => <B key={x} p={[x, 1.5, -15.9]} s={[0.09, 3, 0.1]} m={m.frame} />)}<B p={[0, 2.35, -15.9]} s={[5.5, 0.09, 0.1]} m={m.frame} /><B p={[-0.16, 1.1, -15.8]} s={[0.03, 0.7, 0.05]} m={m.shelf} /><B p={[0.12, 1.1, -15.8]} s={[0.03, 0.7, 0.05]} m={m.shelf} />
        <mesh position={[0, 1.7, -15.9]} material={m.glass} userData={{ noShadow: true }}><planeGeometry args={[18.6, 3]} /></mesh>
        <B p={[0, 4.0, -15.75]} s={[19.6, 1.15, 0.7]} m={m.blue} /><mesh position={[0, 4.68, -18.6]} geometry={bevelBox(19.8, 0.32, 6.9, 0.12)} material={m.snow} userData={{ noShadow: true }} /><mesh position={[0, 4.02, -15.385]} userData={{ noShadow: true }}><planeGeometry args={[6.4, 0.8]} /><meshBasicMaterial map={martT()} transparent color={[1.5, 1.5, 1.5]} depthWrite={false} /></mesh>
        {[0, 1].map((r) => <group key={r}>{[0, 1, 2, 3].map((s) => <B key={s} p={[0, 0.5 + s * 0.46, -18.4 - r * 2.3]} s={[17.6, 0.035, 0.42]} m={m.shelf} ns />)}<B p={[0, 1.2, -18.62 - r * 2.3]} s={[17.6, 2.3, 0.04]} m={m.shelf} ns /></group>)}<primitive object={G.goods} /><primitive object={G.bulbs} />
        <Print tex={openT()} w={0.9} h={0.45} p={[-3.75, 2.3, -15.8]} lit={1.3} /><group position={[4.4, 0.05, -15.1]}><mesh position={[0, 0.95, 0]} geometry={bevelBox(1.5, 1.8, 0.8, 0.04)} material={m.col} /><Print tex={iceT()} w={1.3} h={1.3} p={[0, 1.05, 0.405]} lit={0.25} /><mesh position={[0, 1.9, 0]} geometry={bevelBox(1.5, 0.1, 0.8, 0.04)} material={m.snow} /></group>
      </group>
      <Glows fog={0.012} lamps={G.lampP.map((v) => ({ p: [v.x, v.y - 0.03, v.z], s: 1.5, c: [0.42, 0.46, 0.55] }))} />
    </group>
  );
};
const Cars = () => {
  const mt = useMemo(() => carMats(true, snowMat(1.4)), []);
  const cars = useMemo(() => [{ k: "sedan", hi: true, c: "#C5CCD5" }, { k: "suv", hi: true, c: "#23456F" }, { k: "pickup", hi: true, c: "#5E6671" }], []);
  const P = [{ p: [-3.15, 0.004, -2.9], ry: Math.PI / 2 }, { p: [4.6, 0.004, -8.6], ry: -Math.PI / 2 }, { p: [-5.2, 0.004, -12.9], ry: 0.02 }];
  return <Fleet cars={cars} pose={(i) => P[i]} mats={mt} />;
};
const Woods = () => { const L = useMemo(() => { const a = []; for (let i = 0; i < 70; i++) a.push({ p: [-34 + 68 * rnd(i * 3), -0.2, -26 - 18 * rnd(i * 3 + 1)], h: 9 + 7 * rnd(i * 3 + 2), w: 1.05 }); return a; }, []); return <Firs list={L} whorls={13} per={7} tint="#C9D6E6" cast={false} />; };
export const PumpSet = ({ f, on, land }) => (
  <group>
    <D48Redraw />
    <Air on={on} density={0.014} color={FOG} env={0.26} />
    <SkyDome id="pu" top="#03102A" mid="#0A2A58" foot={FOG} cloud="#27466F" cloudA={0.5} />
    <Yard /><Cars /><Woods />
    <Dispenser f={f} land={land} />
    <Blob p={[0, 0.156, 0.05]} w={1.7} d={1.15} k={0.5} />
    <Snow f={f} box={{ c: [0, 5, -17.5], s: [34, 12, 19] }} n={9000} size={0.06} opacity={0.95} fog={0.02} />
    <Spot position={[-0.8, 4.2, 2.9]} target={[0, 1.4, 0.2]} color="#E4EEFF" intensity={34} distance={9} angle={0.75} penumbra={0.8} decay={1.6} />
    <pointLight position={[0, 1.75, 0.62]} color="#FFC27A" intensity={0.55} distance={1.8} decay={1.8} />
    <pointLight position={[0, 3.0, -17.4]} color="#FFDDA8" intensity={46} distance={15} decay={1.5} />
  </group>
);
