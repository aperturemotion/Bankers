// @ts-nocheck
// ★ V47 rev 3 builder CP — THE PORCH'S HERO PARTS (Timur, 2026-12-22, on sec 22: "add a lot more detail to the house door, and the mailbox
//   … the high level of detailness … fix the christmas circle thing, so it actually hangs on the door, and the string doesn't overlap with
//   anything"). Built to the V41/V45 detail law:
//   · CpDoor — a painted six-part craftsman door: stiles, rails and a centre mullion with crisp eased edges, two RAISED-AND-FIELDED lower
//     panels (bevelled fields) inside a cove sticking, a four-lite glazed top with glazing beads and moulded muntins, a dentil shelf on two
//     corbels, a brass handleset (escutcheon with a beaded border and finials, a thumb-latch grip, a thumb piece), a brass deadbolt with a
//     keyway, a brass kick plate with screws, three ball-tipped hinges, a peephole; the paint is navy over wood grain with a wear map
//     (lighter rubbed edges, grime toward the bottom). The trim: reeded casings on plinth blocks, rosette corner blocks, a frieze with
//     brass house numbers, a stepped crown with snow, a lit doorbell, an oak threshold with a brass saddle.
//   · CpWreath — the wreath ring's back lies ON the door's muntins; a velvet ribbon loops round the ring's top and up over a brass
//     over-the-door hanger's hook. Ribbon, hook and strap sit 4–16 mm proud of the door face and cross nothing.
import React, { useMemo } from "react";
import * as THREE from "three";
import { B, Cyl, T, TN, S, planeG, FIG } from "./req_kit";
import { Needles } from "./r2eq_parts";
import { canvasTex, rnd } from "./kit";
import { bevelBox } from "./mx";

export const CP_DOOR = { w: 0.94, h: 2.08, glass: [1.33, 1.95] };
// door paint: navy over the grain, with a wear map (rubbed lighter edges on the stiles near the lock, grime low down)
const wearTex = () => canvasTex("cp_doorwear_v1", 512, 1024, (c, w, h) => {
  c.fillStyle = "#FFFFFF"; c.fillRect(0, 0, w, h);
  const g = c.createLinearGradient(0, h, 0, h * 0.7); g.addColorStop(0, "rgba(120,110,100,0.55)"); g.addColorStop(1, "rgba(120,110,100,0)"); c.fillStyle = g; c.fillRect(0, h * 0.7, w, h * 0.3);
  for (let i = 0; i < 900; i++) { const x = rnd(i * 3) * w, y = rnd(i * 7) * h; c.fillStyle = `rgba(${rnd(i) > 0.5 ? "255,255,255" : "90,90,100"},${0.05 + 0.08 * rnd(i * 11)})`; c.fillRect(x, y, 1 + rnd(i * 5) * 3, 1 + rnd(i * 13) * 14); }
  // rubbed paint round the lock and the handle (a hand's reach)
  const r = c.createRadialGradient(w * 0.93, h * 0.53, 4, w * 0.93, h * 0.53, 120); r.addColorStop(0, "rgba(255,255,255,0)"); r.addColorStop(1, "rgba(255,255,255,0)");
  for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(255,250,240,${0.1 + 0.1 * rnd(i * 17)})`; c.fillRect(w * 0.86 + rnd(i * 19) * w * 0.12, h * 0.44 + rnd(i * 23) * h * 0.2, 1 + rnd(i) * 2, 2 + rnd(i * 29) * 8); }
});
const useDoorMats = () => useMemo(() => {
  const paint = TN("fine_grained_wood", 0.45, "#1C3C6C", { rough: 0.4, ns: 0.75 }).clone();
  paint.map = wearTex(); paint.map.colorSpace = THREE.SRGBColorSpace;
  return {
    paint,
    paintN: TN("fine_grained_wood", 0.45, "#1C3C6C", { rough: 0.4, ns: 0.75 }),
    brass: TN("Metal009", 0.25, "#C9A158", { rough: 0.28, metal: 0.95, ns: 0.25, env: 1.2 }),
    brassDark: TN("Metal009", 0.25, "#8A6A34", { rough: 0.4, metal: 0.9, ns: 0.3 }),
    trim: TN("fine_grained_wood", 0.8, "#E4E7E9", { rough: 0.48, ns: 0.5 }),
    oak: T("wood_table_001", 0.5, { color: "#C9A27E", rough: 0.55 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#D8E4F0", roughness: 0.03, metalness: 0, transparent: true, opacity: 0.22, depthWrite: false, envMapIntensity: 1.5 }),
    dark: S("#101215", 0.6, 0.2),
    snow: T("snow_02", 1.0, { color: "#EEF3FA", rough: 0.85 }),
  };
}, []);

// a raised-and-fielded panel: a flat field with bevelled sides (extruded rectangle with a wide shallow bevel), metre UVs
const fieldG = (w, h, rise = 0.007, bev = 0.042) => {
  const s = new THREE.Shape(); const a = w / 2 - bev, b = h / 2 - bev;
  s.moveTo(-a, -b); s.lineTo(a, -b); s.lineTo(a, b); s.lineTo(-a, b); s.lineTo(-a, -b);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.004, bevelEnabled: true, bevelThickness: rise, bevelSize: bev, bevelSegments: 2, curveSegments: 4 });
  return g;
};
const rodX = (x0, x1, y, z, r, m, key) => <mesh key={key} position={[(x0 + x1) / 2, y, z]} rotation={[0, 0, Math.PI / 2]} geometry={useMemo(() => new THREE.CylinderGeometry(r, r, x1 - x0, 12), [r, x0, x1])} material={m} />;
const Rod = ({ a, b, r, m }) => {   // a cylinder from point a to point b
  const g = useMemo(() => { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); return new THREE.CylinderGeometry(r, r, L, 12); }, [a, b, r]);
  const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize()), [a, b]);
  return <mesh position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} geometry={g} material={m} />;
};
const Screw = ({ p, m, r = 0.0045 }) => <group position={p}>
  <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 0.4]} geometry={useMemo(() => new THREE.SphereGeometry(r, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2), [r])} material={m} />
  <B p={[0, 0, r * 0.42]} s={[r * 1.5, r * 0.25, 0.0008]} m={S("#2A2116", 0.6)} />
</group>;

/** the door slab and its hardware, in the door's local frame: x across (−w/2 … w/2), y up from the floor, its face at z = 0.025 */
export const CpDoor = ({ interiorLight = true }) => {
  const M = useDoorMats();
  const { w, h } = CP_DOOR, [g0, g1] = CP_DOOR.glass;
  const SW = 0.13, TRH = 0.13, BR = 0.27, LR0 = 1.13, MUL = 0.1, FZ = 0.0, FD = 0.025;   // stile width, rails, mullion; the frame's back/face
  const pw = (w - 2 * SW - MUL) / 2, ph = LR0 - BR;
  const field = useMemo(() => fieldG(pw - 0.02, ph - 0.02), [pw, ph]);
  const lite = [w - 2 * SW, g1 - g0];
  const dentils = useMemo(() => [...Array(15)].map((_, i) => -0.32 + i * (0.64 / 14)), []);
  const knob = useMemo(() => new THREE.SphereGeometry(0.008, 16, 12), []);
  return (
    <group>
      {/* the slab behind the panels and the frame members (stiles, rails, mullion) with eased edges */}
      <B p={[0, (BR + LR0) / 2, -0.008]} s={[w - 0.02, LR0 - BR + 0.02, 0.012]} m={M.paintN} />
      {[[-w / 2 + SW / 2, h / 2, SW, h], [w / 2 - SW / 2, h / 2, SW, h], [0, h - TRH / 2, w - 2 * SW + 0.004, TRH], [0, (LR0 + g0) / 2, w - 2 * SW + 0.004, g0 - LR0], [0, BR / 2, w - 2 * SW + 0.004, BR], [0, (BR + LR0) / 2, MUL, LR0 - BR + 0.004]].map(([x, y, sw, sh], i) =>
        <mesh key={i} position={[x, y, FZ + FD / 2 - 0.0125]} geometry={bevelBox(sw, sh, FD + 0.025, 0.004, 2)} material={M.paint} />)}
      {/* the raised-and-fielded panels and their cove sticking */}
      {[-1, 1].map((s) => { const cx = s * (MUL / 2 + pw / 2), cy = (BR + LR0) / 2; return <group key={s}>
        <B p={[cx, cy, -0.001]} s={[pw, ph, 0.004]} m={M.paintN} />
        <mesh position={[cx, cy, 0.004]} geometry={field} material={M.paint} />
        {rodX(cx - pw / 2, cx + pw / 2, cy + ph / 2 - 0.006, 0.006, 0.0065, M.paintN, "t")}
        {rodX(cx - pw / 2, cx + pw / 2, cy - ph / 2 + 0.006, 0.006, 0.0065, M.paintN, "b")}
        <Rod a={[cx - pw / 2 + 0.006, cy - ph / 2, 0.006]} b={[cx - pw / 2 + 0.006, cy + ph / 2, 0.006]} r={0.0065} m={M.paintN} />
        <Rod a={[cx + pw / 2 - 0.006, cy - ph / 2, 0.006]} b={[cx + pw / 2 - 0.006, cy + ph / 2, 0.006]} r={0.0065} m={M.paintN} />
      </group>; })}
      {/* the glazed top: four lites, glazing beads, moulded muntins; the warm hall behind */}
      <mesh position={[0, (g0 + g1) / 2, 0.0]} geometry={planeG(lite[0], lite[1])} material={M.glass} renderOrder={3} userData={{ noShadow: true }} />
      <mesh position={[0, (g0 + g1) / 2, 0.012]} geometry={bevelBox(0.034, lite[1], 0.026, 0.009, 3)} material={M.paint} />
      <mesh position={[0, (g0 + g1) / 2, 0.012]} geometry={bevelBox(lite[0], 0.034, 0.026, 0.009, 3)} material={M.paint} />
      {rodX(-lite[0] / 2, lite[0] / 2, g1 - 0.007, 0.006, 0.0075, M.paintN, "gt")}
      {rodX(-lite[0] / 2, lite[0] / 2, g0 + 0.007, 0.006, 0.0075, M.paintN, "gb")}
      <Rod a={[-lite[0] / 2 + 0.007, g0, 0.006]} b={[-lite[0] / 2 + 0.007, g1, 0.006]} r={0.0075} m={M.paintN} />
      <Rod a={[lite[0] / 2 - 0.007, g0, 0.006]} b={[lite[0] / 2 - 0.007, g1, 0.006]} r={0.0075} m={M.paintN} />
      {/* the dentil shelf on two corbels under the lites */}
      <mesh position={[0, g0 - 0.03, 0.05]} geometry={bevelBox(lite[0] + 0.06, 0.028, 0.055, 0.006, 2)} material={M.paint} />
      {dentils.map((x, i) => <mesh key={i} position={[x, g0 - 0.058, 0.038]} geometry={bevelBox(0.022, 0.028, 0.03, 0.003, 1)} material={M.paint} />)}
      {[-1, 1].map((s) => <mesh key={s} position={[s * (lite[0] / 2 + 0.005), g0 - 0.085, 0.035]} scale={[1, 1.6, 1]} geometry={useMemo(() => new THREE.SphereGeometry(0.022, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), [])} rotation={[Math.PI, 0, 0]} material={M.paint} />)}
      {/* the handleset: escutcheon with a beaded border and finials, the thumb-latch grip and thumb piece */}
      <group position={[w / 2 - SW / 2, 0.98, FD]}>
        <mesh position={[0, 0, 0.004]} geometry={bevelBox(0.068, 0.34, 0.008, 0.014, 3)} material={M.brass} />
        <mesh position={[0, 0, 0.0085]} geometry={bevelBox(0.05, 0.3, 0.004, 0.01, 3)} material={M.brassDark} />
        <mesh position={[0, 0, 0.0105]} geometry={bevelBox(0.044, 0.29, 0.004, 0.01, 3)} material={M.brass} />
        {[-1, 1].map((s) => <mesh key={s} position={[0, s * 0.178, 0.006]} geometry={knob} material={M.brass} />)}
        {[-1, 1].map((s) => <Cyl key={s} p={[0, s * 0.07, 0.022]} r0={0.011} r1={0.009} h={0.024} rot={[Math.PI / 2, 0, 0]} m={M.brass} seg={24} />)}
        <mesh position={[0, 0, 0.035]} rotation={[0, Math.PI / 2, 0]} geometry={useMemo(() => new THREE.TorusGeometry(0.07, 0.0085, 14, 40, Math.PI), [])} material={M.brass} />
        <mesh position={[0, 0.098, 0.022]} rotation={[-0.35, 0, 0]} geometry={bevelBox(0.016, 0.01, 0.034, 0.003, 2)} material={M.brass} />
      </group>
      {/* the deadbolt: rose, cylinder, keyway */}
      <group position={[w / 2 - SW / 2, 1.24, FD]}>
        <Cyl p={[0, 0, 0.004]} r0={0.031} h={0.008} rot={[Math.PI / 2, 0, 0]} m={M.brass} seg={40} />
        <Cyl p={[0, 0, 0.012]} r0={0.0175} r1={0.019} h={0.012} rot={[Math.PI / 2, 0, 0]} m={M.brass} seg={32} />
        <B p={[0, 0.002, 0.0185]} s={[0.0022, 0.013, 0.001]} m={M.dark} />
        <mesh position={[0, -0.006, 0.0185]} geometry={useMemo(() => new THREE.CircleGeometry(0.0028, 16), [])} material={M.dark} />
      </group>
      {/* the peephole in the top rail */}
      <Cyl p={[0, h - TRH / 2, FD + 0.003]} r0={0.009} h={0.006} rot={[Math.PI / 2, 0, 0]} m={M.brass} seg={24} />
      <mesh position={[0, h - TRH / 2, FD + 0.0062]} geometry={useMemo(() => new THREE.CircleGeometry(0.005, 20), [])} material={S("#0B1420", 0.05, 0.1)} />
      {/* the brass kick plate with its screws */}
      <mesh position={[0, 0.125, FD + 0.0013]} geometry={bevelBox(w - 0.07, 0.21, 0.0026, 0.0012, 1)} material={M.brass} />
      {[[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 1], [0, -1]].map(([a, b], i) => <Screw key={i} p={[a * (w / 2 - 0.06), 0.125 + b * 0.085, FD + 0.0027]} m={M.brass} />)}
      {/* three ball-tipped hinges on the hinge edge */}
      {[0.24, 1.04, 1.84].map((y, i) => <group key={i} position={[-w / 2 + 0.004, y, FD - 0.002]}>
        <B p={[0.012, 0, 0]} s={[0.026, 0.1, 0.003]} m={M.brass} />
        <Cyl p={[-0.003, 0, 0.004]} r0={0.0065} h={0.1} m={M.brass} seg={20} />
        {[-1, 1].map((s) => <mesh key={s} position={[-0.003, s * 0.054, 0.004]} geometry={knob} scale={0.8} material={M.brass} />)}
      </group>)}
      {/* the hall seen through the lites: a warm plaster wall, a framed print, a pendant glow */}
      {interiorLight && <group>
        <mesh position={[0, 1.65, -0.9]} geometry={planeG(1.6, 1.3)} material={T("painted_plaster_wall", 1.2, { color: "#E8D2B4" })} />
        <mesh position={[-0.12, 1.62, -0.89]} geometry={bevelBox(0.3, 0.38, 0.02, 0.004, 1)} material={T("wood_table_001", 0.3, { color: "#B08A62", rough: 0.5 })} />
        <mesh position={[-0.12, 1.62, -0.878]} geometry={useMemo(() => new THREE.PlaneGeometry(0.24, 0.32), [])} material={useMemo(() => new THREE.MeshStandardMaterial({ map: hallPrintTex(), roughness: 0.8 }), [])} />
        <mesh position={[0.24, 1.98, -0.6]} geometry={useMemo(() => new THREE.SphereGeometry(0.07, 24, 12), [])}><meshBasicMaterial color="#FFF1D6" toneMapped={false} /></mesh>
        <pointLight position={[0.2, 1.9, -0.5]} intensity={1.2} distance={2} decay={2} color="#FFD9A8" />
      </group>}
    </group>
  );
};
// a framed print in the hall: a winter landscape (snowy hills, pines, a navy sky) painted on canvas
const hallPrintTex = () => canvasTex("cp_hallprint_v1", 256, 340, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h * 0.6); g.addColorStop(0, "#22406E"); g.addColorStop(1, "#8FA9C8"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "#E9EEF4"; c.beginPath(); c.moveTo(0, h * 0.62); c.quadraticCurveTo(w * 0.4, h * 0.48, w, h * 0.6); c.lineTo(w, h); c.lineTo(0, h); c.fill();
  c.fillStyle = "#1F3A2C"; for (let i = 0; i < 7; i++) { const x = 20 + i * 34 + rnd(i) * 10, b = h * 0.62 + rnd(i * 3) * 30, t = 60 + rnd(i * 5) * 40; c.beginPath(); c.moveTo(x, b - t); c.lineTo(x - 14, b); c.lineTo(x + 14, b); c.fill(); }
  c.fillStyle = "#F4E9C8"; c.beginPath(); c.arc(w * 0.72, h * 0.18, 12, 0, 7); c.fill();
  c.strokeStyle = "#F1EBDD"; c.lineWidth = 14; c.strokeRect(0, 0, w, h);
});

// brass house numbers 1247 on a frieze (canvas colour + bump: raised numerals with a shadow)
const numTex = () => canvasTex("cp_housenum_v2", 1024, 200, (c, w, h) => {
  c.fillStyle = "#1C3C6C"; c.fillRect(0, 0, w, h);
  c.strokeStyle = "#C9A158"; c.lineWidth = 8; c.strokeRect(14, 14, w - 28, h - 28);
  c.font = `700 132px ${FIG}`; c.textAlign = "center"; c.textBaseline = "middle"; if ("letterSpacing" in c) c.letterSpacing = "26px";
  c.fillStyle = "rgba(20,14,6,0.55)"; c.fillText("1247", w / 2 + 6, h / 2 + 8);
  const g = c.createLinearGradient(0, 20, 0, 140); g.addColorStop(0, "#F3D893"); g.addColorStop(0.5, "#C99B46"); g.addColorStop(1, "#8E6A2C"); c.fillStyle = g; c.fillText("1247", w / 2, h / 2);
});

/** the trim round the opening (world-local porch coords: the opening's centre x, the porch floor PF, the siding face z ≈ 0.03) */
export const CpDoorTrim = ({ x = 0, PF, cas = 0.11 }) => {
  const M = useDoorMats();
  const { w, h } = CP_DOOR;
  const num = useMemo(() => new THREE.MeshStandardMaterial({ map: numTex(), roughness: 0.4, metalness: 0.35, bumpMap: numTex(), bumpScale: 1.5 }), []);
  const xs = [x - w / 2 - cas / 2, x + w / 2 + cas / 2];
  return (
    <group>
      {xs.map((cx, i) => <group key={i}>
        {/* the reeded casing on a plinth block, a rosette corner block on top */}
        <mesh position={[cx, PF + 0.13 + (h - 0.13) / 2, 0.03]} geometry={bevelBox(cas, h - 0.13, 0.05, 0.006, 2)} material={M.trim} />
        {[-0.033, -0.011, 0.011, 0.033].map((dx, j) => <Rod key={j} a={[cx + dx, PF + 0.24, 0.055]} b={[cx + dx, PF + h - 0.03, 0.055]} r={0.0075} m={M.trim} />)}
        <mesh position={[cx, PF + 0.11, 0.034]} geometry={bevelBox(cas + 0.02, 0.22, 0.066, 0.008, 2)} material={M.trim} />
        <mesh position={[cx, PF + h + 0.065, 0.036]} geometry={bevelBox(cas + 0.02, cas + 0.02, 0.07, 0.008, 2)} material={M.trim} />
        <mesh position={[cx, PF + h + 0.065, 0.072]} rotation={[Math.PI / 2, 0, 0]} geometry={useMemo(() => new THREE.TorusGeometry(0.035, 0.008, 12, 40), [])} material={M.trim} />
        <mesh position={[cx, PF + h + 0.065, 0.07]} geometry={useMemo(() => new THREE.SphereGeometry(0.016, 20, 12), [])} scale={[1, 1, 0.6]} material={M.trim} />
      </group>)}
      {/* the frieze between the rosettes with the house numbers, then a stepped crown and its snow */}
      <mesh position={[x, PF + h + 0.065, 0.03]} geometry={bevelBox(w + 0.004, cas + 0.02, 0.05, 0.004, 2)} material={M.trim} />
      {/* a navy house-number plaque with brass numerals on the frieze */}
      <mesh position={[x, PF + h + 0.066, 0.058]} geometry={bevelBox(0.4, 0.082, 0.008, 0.003, 2)} material={M.paintN} />
      <mesh position={[x, PF + h + 0.066, 0.0625]} geometry={useMemo(() => new THREE.PlaneGeometry(0.39, 0.076), [])} material={num} />
      <mesh position={[x, PF + h + 0.145, 0.045]} geometry={bevelBox(w + 2 * cas + 0.06, 0.03, 0.08, 0.008, 2)} material={M.trim} />
      <mesh position={[x, PF + h + 0.172, 0.055]} geometry={bevelBox(w + 2 * cas + 0.12, 0.026, 0.1, 0.01, 3)} material={M.trim} />
      {/* the lit doorbell on the latch-side casing */}
      <group position={[xs[1], PF + 1.22, 0.058]}>
        <mesh geometry={bevelBox(0.034, 0.07, 0.008, 0.006, 2)} material={M.brass} />
        <Cyl p={[0, 0, 0.006]} r0={0.009} h={0.006} rot={[Math.PI / 2, 0, 0]} m={M.brass} seg={24} />
        <mesh position={[0, 0, 0.0095]} geometry={useMemo(() => new THREE.CircleGeometry(0.0065, 24), [])}><meshBasicMaterial color="#FFD49A" toneMapped={false} /></mesh>
      </group>
      {/* the oak threshold with a brass saddle */}
      <mesh position={[x, PF + 0.012, 0.0]} geometry={bevelBox(w + 0.06, 0.024, 0.14, 0.005, 2)} material={M.oak} />
      <mesh position={[x, PF + 0.026, -0.02]} geometry={bevelBox(w + 0.02, 0.006, 0.07, 0.002, 1)} material={M.brass} />
      {[-0.015, 0.0, 0.015].map((dz, i) => <B key={i} p={[x, PF + 0.0292, -0.02 + dz]} s={[w + 0.0, 0.0008, 0.002]} m={M.brassDark} />)}
    </group>
  );
};

// ── THE WREATH (≈ 56 cm across), hung: its ring's back lies on the door (z = zBack), the bow at the bottom, a velvet ribbon tied round the
//    ring's top and looped up over the hook of a brass over-the-door hanger (the strap comes down from the door's top edge).
const PineCone = ({ p, r = [0, 0, 0], s = 1 }) => {
  const mesh = useMemo(() => {
    const g = new THREE.SphereGeometry(0.0075, 8, 6); g.scale(1, 0.45, 1.25);
    const o = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: "#6B4426", roughness: 0.85 }), 72), m = new THREE.Matrix4(), c = new THREE.Color();
    for (let i = 0; i < 72; i++) {
      const t = i / 72, a = i * 2.39996, y = -0.03 + t * 0.06, rad = 0.016 * Math.sin(Math.PI * (0.15 + 0.85 * t)) + 0.004;
      m.compose(new THREE.Vector3(Math.cos(a) * rad, y, Math.sin(a) * rad), new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.7, -a + Math.PI / 2, 0, "YXZ")), new THREE.Vector3(1, 1, 1));
      o.setMatrixAt(i, m); c.set(rnd(i) > 0.5 ? "#7A5030" : "#5A3820"); o.setColorAt(i, c);
    }
    return o;
  }, []);
  return <group position={p} rotation={r} scale={s}><primitive object={mesh} /><mesh geometry={useMemo(() => new THREE.CylinderGeometry(0.004, 0.009, 0.06, 12), [])} material={S("#4A3018", 0.9)} /></group>;
};
// a flat ribbon along a path of points (width w), its face toward +z
const ribbonG = (pts, w) => {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
  const n = 40, pos = [], idx = [], uv = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, p = curve.getPoint(t), tg = curve.getTangent(t), side = new THREE.Vector3().crossVectors(tg, new THREE.Vector3(0, 0, 1)).normalize().multiplyScalar(w / 2);
    pos.push(p.x - side.x, p.y - side.y, p.z - side.z, p.x + side.x, p.y + side.y, p.z + side.z); uv.push(0, t, 1, t);
    if (i < n) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
};
export const CpWreath = ({ p, R = 0.2, zBack, hookY, strapTop, bow = "#7C1F2B" }) => {
  // p = [x, y] of the ring's centre; the ring (tube 0.03) has its back on zBack
  const z0 = zBack + 0.03;   // the ring's centre plane
  const pts = useMemo(() => {
    const out = []; let i = 0;
    for (const [rr, zz, n, tilt] of [[R - 0.045, 0.01, 90, -0.35], [R, 0.03, 120, 0], [R + 0.045, 0.01, 90, 0.35], [R, 0.055, 70, 0.0]]) {
      for (let j = 0; j < n; j++, i++) {
        const a = (j / n) * Math.PI * 2 + rnd(i) * 0.08, rad = rr + (rnd(i * 3) - 0.5) * 0.02;
        if (Math.abs(a - Math.PI / 2) < 0.12 && zz > 0.02) continue;   // a small gap at the top where the ribbon ties round the ring
        const tan = [-Math.sin(a), Math.cos(a)], o = [Math.cos(a), Math.sin(a)];
        out.push([Math.cos(a) * rad, Math.sin(a) * rad, zz + rnd(i * 7) * 0.012, tan[0] + o[0] * tilt + (rnd(i * 5) - 0.5) * 0.6, tan[1] + o[1] * tilt + (rnd(i * 9) - 0.5) * 0.6, 0.35 + rnd(i * 11) * 0.3]);
      }
    }
    return out;
  }, [R]);
  const berries = useMemo(() => {
    const g = new THREE.SphereGeometry(0.0065, 12, 8), o = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: "#8E1B22", roughness: 0.3 }), 60), m = new THREE.Matrix4();
    for (let i = 0; i < 60; i++) { const cl = Math.floor(i / 6), a = cl * 0.63 + 0.4 + (rnd(i) - 0.5) * 0.1, rad = R + (rnd(i * 3) - 0.5) * 0.06; m.makeTranslation(Math.cos(a) * rad + (rnd(i * 5) - 0.5) * 0.02, Math.sin(a) * rad + (rnd(i * 7) - 0.5) * 0.02, 0.06 + rnd(i * 2) * 0.01); o.setMatrixAt(i, m); }
    return o;
  }, [R]);
  const velvet = useMemo(() => new THREE.MeshPhysicalMaterial({ color: bow, roughness: 0.65, sheen: 1, sheenColor: new THREE.Color("#E07080"), sheenRoughness: 0.4, side: THREE.DoubleSide, normalMap: T("Fabric030", 0.05).normalMap, normalScale: new THREE.Vector2(0.4, 0.4) }), [bow]);
  const loop = useMemo(() => { const g = new THREE.TorusGeometry(0.042, 0.012, 16, 48); g.scale(1.3, 0.75, 0.45); return g; }, []);
  const brass = useMemo(() => TN("Metal009", 0.25, "#B89048", { rough: 0.32, metal: 0.95, ns: 0.25 }), []);
  // the hanger (wreath-local): a 22 mm strap down the door face from the top edge, a hook curling out at hookY
  const hy = hookY - p[1], sy = strapTop - p[1], zs = zBack - z0;   // strap on the door face (zBack is the muntin face; the rail face is close)
  const rib = useMemo(() => {
    const top = R + 0.03, zr = 0.0;
    const strand = (s) => ribbonG([[s * 0.012, top - 0.012, zr + 0.032], [s * 0.016, top + 0.02, zr + 0.03], [s * 0.012, (top + hy) / 2 + 0.01, zs + 0.03], [s * 0.004, hy + 0.012, zs + 0.03], [0, hy + 0.022, zs + 0.024]], 0.024);
    return [strand(-1), strand(1)];
  }, [R, hy, zs]);
  return (
    <group position={[p[0], p[1], z0]}>
      <mesh geometry={useMemo(() => new THREE.TorusGeometry(R, 0.03, 16, 96), [R])} material={S("#3A2C1E", 0.9)} />
      <Needles pts={pts} per={12} seed={3} />
      <primitive object={berries} />
      {[0.35, 1.3, 2.25, 3.2, 4.1, 5.2].map((a, i) => <PineCone key={i} p={[Math.cos(a) * (R + 0.01), Math.sin(a) * (R + 0.01), 0.06]} r={[0.4, 0.2, a + 1.2]} s={1.0 + 0.2 * rnd(i)} />)}
      {/* the ribbon: wrapped round the ring's top (a band), two strands up to the hook, over it */}
      <mesh position={[0, R, 0]} rotation={[0, Math.PI / 2, 0]} geometry={useMemo(() => new THREE.TorusGeometry(0.034, 0.005, 10, 32), [])} scale={[1, 1, 3.2]} material={velvet} />
      {rib.map((g, i) => <mesh key={i} geometry={g} material={velvet} />)}
      {/* the over-the-door hanger: a brass strap from the door's top edge down the rail, its hook */}
      <mesh position={[0, (sy + hy) / 2, zs + 0.002]} geometry={bevelBox(0.022, sy - hy, 0.003, 0.001, 1)} material={brass} />
      <mesh position={[0, hy + 0.012, zs + 0.012]} rotation={[0, Math.PI / 2, 0]} geometry={useMemo(() => new THREE.TorusGeometry(0.012, 0.0035, 10, 24, Math.PI), [])} material={brass} />
      <mesh position={[0, hy + 0.012, zs + 0.024]} geometry={useMemo(() => new THREE.SphereGeometry(0.0045, 12, 8), [])} material={brass} />
      {/* the bow at the bottom: two loops, a knot, two tails cut in a V */}
      <group position={[0, -R + 0.005, 0.08]}>
        <mesh geometry={loop} material={velvet} position={[-0.05, 0.012, 0]} rotation={[0, 0.25, 0.15]} />
        <mesh geometry={loop} material={velvet} position={[0.05, 0.012, 0]} rotation={[0, -0.25, -0.15]} />
        <mesh geometry={useMemo(() => new THREE.SphereGeometry(0.019, 24, 16), [])} scale={[1.1, 1, 0.7]} material={velvet} />
        {[-1, 1].map((sd) => {
          const sh = new THREE.Shape(); sh.moveTo(-0.014, 0); sh.lineTo(0.014, 0); sh.lineTo(0.016, -0.13); sh.lineTo(0, -0.115); sh.lineTo(-0.016, -0.13); sh.lineTo(-0.014, 0);
          return <mesh key={sd} position={[sd * 0.012, -0.01, -0.004]} rotation={[0.1, sd * 0.25, sd * 0.28]} geometry={useMemo(() => new THREE.ExtrudeGeometry(sh, { depth: 0.003, bevelEnabled: false }), [])} material={velvet} />;
        })}
      </group>
    </group>
  );
};
