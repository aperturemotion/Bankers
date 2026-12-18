// @ts-nocheck
// ★ V40 rev 1 builder E — CHRISTIE'S SALEROOM, the detail pass (Timur, 2026-11-30: "I like that you made it blue, but make it more detailed
//   and realistic … the chairs … the stand itself with the glass … the stand of the Christie's, more detailed … the background more
//   detailed"). Local coords of e_saleroom.tsx (back wall z BACK, side walls x ±5, ceiling 5.2, rostrum and lot in front of the back wall).
//   · THE CHAIR: a saleroom side chair — turned, tapered gilt legs with stretchers, an apron, a buttoned seat cushion with piping, a raked
//     back with its own upholstered pad, a shaped top rail (instanced, rows either side of the aisle)
//   · THE WALLS: wainscot panels under a dado rail, framed oil paintings (generic landscapes, a seascape, a still life — no artist, no
//     known work) in gilt frames with brass picture lights; a lighting truss with spot cans over the rostrum
//   · THE ROSTRUM: plinth and cornice mouldings, fluted pilasters at its front corners, a gooseneck microphone, the sale catalogue, a glass
//   · THE CASE: green-tinted glass edges, a stepped plinth, brushed-steel corner caps, a light under the case rim, a lock on the pedestal
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd, Glow } from "./kit";
import { LightWash, LightPool } from "./e_fx";

const SERIF = `"Liberation Serif", "Times New Roman", serif`;
const SANS = `"Liberation Sans", "Arial", sans-serif`;

// ── the chair ──────────────────────────────────────────────────────────────────────────────────────────────────────────
export const detailedChairGeos = () => {
  const T = (g, x, y, z, rx = 0, rz = 0) => { if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); g.translate(x, y, z); return g.toNonIndexed ? (g.index ? g.toNonIndexed() : g) : g; };
  const leg = (x, z) => T(new THREE.CylinderGeometry(0.019, 0.012, 0.43, 12), x, 0.215, z);
  const ring = (x, y, z) => T(new THREE.CylinderGeometry(0.023, 0.023, 0.025, 12), x, y, z);
  const frame = [
    leg(-0.2, -0.19), leg(0.2, -0.19), ring(-0.2, 0.36, -0.19), ring(0.2, 0.36, -0.19),
    // the back legs run on up as the back posts, raked
    T(new THREE.CylinderGeometry(0.016, 0.013, 0.95, 12), -0.2, 0.47, 0.2, -0.07), T(new THREE.CylinderGeometry(0.016, 0.013, 0.95, 12), 0.2, 0.47, 0.2, -0.07),
    // the apron (four rails under the seat) and the stretchers
    T(new THREE.BoxGeometry(0.42, 0.05, 0.022), 0, 0.405, -0.195), T(new THREE.BoxGeometry(0.42, 0.05, 0.022), 0, 0.405, 0.195),
    T(new THREE.BoxGeometry(0.022, 0.05, 0.38), -0.2, 0.405, 0), T(new THREE.BoxGeometry(0.022, 0.05, 0.38), 0.2, 0.405, 0),
    T(new THREE.CylinderGeometry(0.008, 0.008, 0.38, 8), -0.2, 0.15, 0, Math.PI / 2), T(new THREE.CylinderGeometry(0.008, 0.008, 0.38, 8), 0.2, 0.15, 0, Math.PI / 2),
    T(new THREE.CylinderGeometry(0.008, 0.008, 0.4, 8), 0, 0.15, 0, 0, Math.PI / 2),
    // the shaped top rail and a lower back rail
    T(new RoundedBoxGeometry(0.46, 0.065, 0.035, 2, 0.012), 0, 0.925, 0.232, -0.07), T(new THREE.BoxGeometry(0.4, 0.025, 0.02), 0, 0.54, 0.205, -0.07),
  ];
  const cloth = [
    T(new RoundedBoxGeometry(0.45, 0.075, 0.43, 3, 0.03), 0, 0.468, 0),
    T(new RoundedBoxGeometry(0.37, 0.31, 0.04, 3, 0.016), 0, 0.735, 0.214, -0.07),
  ];
  const piping = [   // the seat's piping (a thin cord round its top edge)
    T(new THREE.CylinderGeometry(0.005, 0.005, 0.43, 6), 0, 0.502, -0.212, 0, Math.PI / 2), T(new THREE.CylinderGeometry(0.005, 0.005, 0.43, 6), 0, 0.502, 0.212, 0, Math.PI / 2),
    T(new THREE.CylinderGeometry(0.005, 0.005, 0.41, 6), -0.222, 0.502, 0, Math.PI / 2), T(new THREE.CylinderGeometry(0.005, 0.005, 0.41, 6), 0.222, 0.502, 0, Math.PI / 2),
  ];
  // buttons on the back pad (tufting)
  const buttons = [];
  for (const [bx, by] of [[-0.09, 0.66], [0.09, 0.66], [0, 0.74], [-0.09, 0.82], [0.09, 0.82]]) buttons.push(T(new THREE.SphereGeometry(0.009, 8, 6), bx, by, 0.192 - (by - 0.47) * 0.07));
  const norm = (a) => a.map((g) => (g.index ? g.toNonIndexed() : g)).map((g) => { for (const n of Object.keys(g.attributes)) if (!["position", "normal", "uv"].includes(n)) g.deleteAttribute(n); return g; });
  return { wood: mergeGeometries(norm(frame)), cloth: mergeGeometries(norm(cloth)), trim: mergeGeometries(norm([...piping, ...buttons])) };
};

// ── paintings ──────────────────────────────────────────────────────────────────────────────────────────────────────────
const paintTex = (i) => canvasTex(`e_sr_paint${i}`, 512, 640, (c, w, h) => {
  const k = i % 3, R = (n) => rnd(i * 97 + n);
  const dab = (x, y, s, col, a = 0.5) => { c.fillStyle = col; c.globalAlpha = a; c.beginPath(); c.ellipse(x, y, s, s * (0.4 + R(x) * 0.5), R(y) * 3, 0, Math.PI * 2); c.fill(); c.globalAlpha = 1; };
  if (k === 0) {   // a pastoral landscape: sky, clouds, far hills, a stand of trees, a meadow and a stream
    const g = c.createLinearGradient(0, 0, 0, h * 0.55); g.addColorStop(0, "#3E5F8E"); g.addColorStop(1, "#C9D6E2"); c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let n = 0; n < 40; n++) dab(R(n) * w, 40 + R(n + 1) * 160, 20 + R(n + 2) * 40, "#F2F0E8", 0.35);
    c.fillStyle = "#6F86A0"; c.beginPath(); c.moveTo(0, h * 0.5); for (let x = 0; x <= w; x += 16) c.lineTo(x, h * 0.48 - 30 * Math.sin(x / 80 + i)); c.lineTo(w, h); c.lineTo(0, h); c.fill();
    const mg = c.createLinearGradient(0, h * 0.52, 0, h); mg.addColorStop(0, "#5E7A4A"); mg.addColorStop(1, "#2E3E26"); c.fillStyle = mg; c.fillRect(0, h * 0.55, w, h * 0.45);
    for (let n = 0; n < 120; n++) dab(w * (0.15 + 0.3 * R(n + 7)), h * (0.3 + 0.25 * R(n + 8)), 10 + R(n + 9) * 22, n % 3 ? "#2F4A2E" : "#4E6B3E", 0.55);
    c.strokeStyle = "rgba(200,215,230,0.7)"; c.lineWidth = 9; c.beginPath(); c.moveTo(w * 0.9, h * 0.6); c.quadraticCurveTo(w * 0.5, h * 0.75, w * 0.3, h); c.stroke();
  } else if (k === 1) {   // a seascape: a sailing ship under a stormy sky
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#2B3E5C"); g.addColorStop(0.55, "#9FB2C4"); g.addColorStop(0.56, "#2F4A62"); g.addColorStop(1, "#14243A"); c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let n = 0; n < 50; n++) dab(R(n) * w, R(n + 3) * h * 0.5, 30 + R(n + 4) * 50, n % 2 ? "#5C6E86" : "#D6DCE2", 0.3);
    for (let n = 0; n < 80; n++) dab(R(n + 5) * w, h * (0.6 + 0.4 * R(n + 6)), 14 + R(n) * 20, "#E4ECF2", 0.25);
    c.fillStyle = "#2A221A"; c.beginPath(); c.moveTo(w * 0.35, h * 0.6); c.lineTo(w * 0.65, h * 0.6); c.lineTo(w * 0.6, h * 0.64); c.lineTo(w * 0.4, h * 0.64); c.fill();
    c.fillStyle = "#E8E2D4"; [[0.42, 0.35], [0.5, 0.3], [0.58, 0.36]].forEach(([x, y]) => { c.beginPath(); c.moveTo(w * x, h * y); c.lineTo(w * (x + 0.05), h * 0.58); c.lineTo(w * (x - 0.03), h * 0.58); c.fill(); });
  } else {   // a still life: a vase of flowers and fruit on a draped table, dark ground
    c.fillStyle = "#1E1A18"; c.fillRect(0, 0, w, h); const vg = c.createRadialGradient(w * 0.5, h * 0.4, 20, w * 0.5, h * 0.4, w * 0.7); vg.addColorStop(0, "rgba(90,70,50,0.6)"); vg.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = vg; c.fillRect(0, 0, w, h);
    c.fillStyle = "#3A4A66"; c.fillRect(0, h * 0.72, w, h * 0.28);
    c.fillStyle = "#6E7F92"; c.beginPath(); c.ellipse(w * 0.5, h * 0.62, 60, 90, 0, 0, Math.PI * 2); c.fill();
    for (let n = 0; n < 40; n++) dab(w * (0.3 + 0.4 * R(n)), h * (0.18 + 0.3 * R(n + 1)), 14 + R(n + 2) * 16, ["#E8E0D0", "#C8A060", "#8E3A3A", "#D8C8B0"][n % 4], 0.8);
    for (let n = 0; n < 6; n++) dab(w * (0.2 + 0.12 * n), h * 0.76, 22, n % 2 ? "#B88A3A" : "#7E2E2A", 0.95);
  }
  for (let n = 0; n < 2500; n++) { c.fillStyle = `rgba(${R(n) < 0.5 ? "0,0,0" : "255,255,255"},0.04)`; c.fillRect(R(n + 11) * w, R(n + 13) * h, 3, 1.5); }   // brush texture
  c.fillStyle = "rgba(255,220,160,0.06)"; c.fillRect(0, 0, w, h);   // the varnish's warmth
});
// [cx, cy, cz, w, h, ry]
export const PAINTINGS = (BACK) => [
  [-2.25, 2.75, BACK + 0.07, 1.0, 1.25, 0], [2.25, 2.75, BACK + 0.07, 1.0, 1.25, 0],
  [-3.95, 2.6, BACK + 0.07, 0.8, 1.0, 0], [3.95, 2.6, BACK + 0.07, 0.8, 1.0, 0],
  [-4.93, 2.6, -3.6, 1.4, 1.1, Math.PI / 2], [-4.93, 2.6, -0.8, 1.0, 1.3, Math.PI / 2], [4.93, 2.6, -3.6, 1.4, 1.1, -Math.PI / 2], [4.93, 2.6, -0.8, 1.0, 1.3, -Math.PI / 2],
];
export const Paintings = ({ BACK }) => {
  const m = useMemo(() => ({
    gilt: new THREE.MeshStandardMaterial({ color: "#C9A04E", roughness: 0.32, metalness: 0.85 }),
    liner: new THREE.MeshStandardMaterial({ color: "#E6DCC4", roughness: 0.7 }),
    canvas: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => new THREE.MeshStandardMaterial({ map: paintTex(i), roughness: 0.55 })),
    brass: new THREE.MeshStandardMaterial({ color: "#B8924A", roughness: 0.3, metalness: 0.9 }),
  }), []);
  return (
    <group>
      {PAINTINGS(BACK).map(([x, y, z, w, h, ry], i) => (
        <group key={i} position={[x, y, z]} rotation={[0, ry, 0]}>
          {/* the gilt frame: four mitred rails with a raised lip, the linen liner, the canvas */}
          <mesh material={m.gilt} position={[0, h / 2 + 0.06, 0.03]}><boxGeometry args={[w + 0.24, 0.12, 0.06]} /></mesh>
          <mesh material={m.gilt} position={[0, -h / 2 - 0.06, 0.03]}><boxGeometry args={[w + 0.24, 0.12, 0.06]} /></mesh>
          <mesh material={m.gilt} position={[-w / 2 - 0.06, 0, 0.03]}><boxGeometry args={[0.12, h, 0.06]} /></mesh>
          <mesh material={m.gilt} position={[w / 2 + 0.06, 0, 0.03]}><boxGeometry args={[0.12, h, 0.06]} /></mesh>
          {[[0, h / 2 + 0.012, w + 0.05, 0.02], [0, -h / 2 - 0.012, w + 0.05, 0.02], [-w / 2 - 0.012, 0, 0.02, h], [w / 2 + 0.012, 0, 0.02, h]].map(([lx, ly, lw, lh], k) => (
            <mesh key={k} material={m.liner} position={[lx, ly, 0.02]}><boxGeometry args={[lw, lh, 0.02]} /></mesh>
          ))}
          <mesh material={m.canvas[i]} position={[0, 0, 0.012]}><planeGeometry args={[w, h]} /></mesh>
          {/* the brass picture light over it */}
          <mesh material={m.brass} position={[0, h / 2 + 0.2, 0.16]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.03, 0.03, w * 0.6, 16]} /></mesh>
          <mesh material={m.brass} position={[0, h / 2 + 0.16, 0.08]} rotation={[0.9, 0, 0]}><cylinderGeometry args={[0.008, 0.008, 0.16, 8]} /></mesh>
          <Glow position={[0, h / 2 + 0.17, 0.17]} size={0.22} color="#FFD9A8" opacity={0.4} />
          <LightWash position={[0, h * 0.15, 0.03]} w={w * 1.2} h={h * 1.1} color="#FFE2C0" opacity={0.08} />
        </group>
      ))}
    </group>
  );
};

// ── the walls' panelling and the lighting truss ────────────────────────────────────────────────────────────────────────
export const WallDetail = ({ BACK, H = 5.2 }) => {
  const m = useMemo(() => ({ trim: new THREE.MeshStandardMaterial({ color: "#2A3E64", roughness: 0.45 }), panel: new THREE.MeshStandardMaterial({ color: "#1F3358", roughness: 0.6 }),
    truss: new THREE.MeshStandardMaterial({ color: "#14181F", roughness: 0.5, metalness: 0.6 }), can: new THREE.MeshStandardMaterial({ color: "#1C222C", roughness: 0.4, metalness: 0.5 }),
    lens: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#EAF2FF", emissiveIntensity: 1.6 }) }), []);
  const panels = [];
  for (let x = -4.6; x < 4.6; x += 0.92) panels.push(x + 0.46);
  return (
    <group>
      {/* the back wall's dado rail and wainscot panels (between the pilasters; the dais covers their feet in the middle) */}
      <mesh material={m.trim} position={[0, 0.95, BACK + 0.03]}><boxGeometry args={[10, 0.06, 0.06]} /></mesh>
      {panels.map((x, i) => <mesh key={i} material={m.panel} position={[x, 0.52, BACK + 0.018]}><boxGeometry args={[0.78, 0.66, 0.025]} /></mesh>)}
      {[-1, 1].map((s) => (
        <group key={"sw" + s}>
          <mesh material={m.trim} position={[s * 4.97, 0.95, 0]}><boxGeometry args={[0.06, 0.06, 16]} /></mesh>
          {Array.from({ length: 16 }, (_, k) => <mesh key={k} material={m.panel} position={[s * 4.985, 0.52, -7.5 + k * 1.0 + 0.5]}><boxGeometry args={[0.025, 0.66, 0.84]} /></mesh>)}
        </group>
      ))}
      {/* the lighting truss over the rostrum, its spot cans aimed down at the lot and the rostrum */}
      <group position={[0, 4.2, BACK + 1.9]}>
        {[[-0.13, 0.13], [0.13, 0.13], [-0.13, -0.13], [0.13, -0.13]].map(([y, z], i) => <mesh key={i} material={m.truss} position={[0, y, z]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.018, 0.018, 7, 8]} /></mesh>)}
        {Array.from({ length: 24 }, (_, k) => <mesh key={"d" + k} material={m.truss} position={[-3.4 + k * 0.296, 0, (k % 2 ? 1 : -1) * 0.13]} rotation={[0, 0, (k % 2 ? 1 : -1) * 0.6]}><cylinderGeometry args={[0.008, 0.008, 0.3, 6]} /></mesh>)}
        {[-2.4, -1.2, 0, 1.2, 2.4].map((x, i) => (
          <group key={"c" + i} position={[x, -0.32, 0.15]} rotation={[-0.9, 0, 0]}>
            <mesh material={m.can}><cylinderGeometry args={[0.09, 0.075, 0.26, 16]} /></mesh>
            <mesh material={m.lens} position={[0, -0.132, 0]} rotation={[Math.PI / 2, 0, 0]}><circleGeometry args={[0.07, 16]} /></mesh>
            <mesh material={m.truss} position={[0, 0.18, 0]}><boxGeometry args={[0.02, 0.14, 0.2]} /></mesh>
          </group>
        ))}
      </group>
    </group>
  );
};

// ── the rostrum's extra parts (in the rostrum's own frame: centred, floor y 0, front face at +d/2) ─────────────────────
const catTex = () => canvasTex("e_sr_cat", 512, 680, (c, w, h) => {
  c.fillStyle = "#0E1A30"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#C9A55A"; c.fillRect(30, 30, w - 60, 3); c.fillRect(30, h - 33, w - 60, 3);
  c.font = `400 54px ${SERIF}`; c.fillStyle = "#F2F5FA"; c.textAlign = "center"; if ("letterSpacing" in c) c.letterSpacing = "8px"; c.fillText("CHRISTIE'S", w / 2, 120); if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.font = `700 44px ${SERIF}`; c.fillText("WE THE PEOPLE:", w / 2, 330); c.fillText("AMERICA AT 250", w / 2, 390);
  c.font = `400 30px ${SANS}`; c.fillStyle = "#B3CEEF"; c.fillText("NEW YORK", w / 2, 560); c.fillText("23 JANUARY 2026", w / 2, 604);
});
export const RostrumExtras = ({ w, d, h }) => {
  const m = useMemo(() => ({
    wood: new THREE.MeshPhysicalMaterial({ color: "#5A2C1C", roughness: 0.35, clearcoat: 0.7 }), brass: new THREE.MeshStandardMaterial({ color: "#C8A050", roughness: 0.28, metalness: 0.9 }),
    black: new THREE.MeshStandardMaterial({ color: "#121418", roughness: 0.4, metalness: 0.4 }), foam: new THREE.MeshStandardMaterial({ color: "#1A1C22", roughness: 0.95 }),
    cat: [null, null, new THREE.MeshStandardMaterial({ map: catTex(), roughness: 0.6 }), null, null, null].map((x) => x ?? new THREE.MeshStandardMaterial({ color: "#EDE8DC" })),
    glass: new THREE.MeshPhysicalMaterial({ color: "#E8F2FF", roughness: 0.03, transparent: true, opacity: 0.25, depthWrite: false }), water: new THREE.MeshPhysicalMaterial({ color: "#BFD6F2", transparent: true, opacity: 0.3, depthWrite: false }),
  }), []);
  return (
    <group>
      {/* the plinth moulding and the cornice step (each a few cm proud of the body) */}
      <mesh material={m.wood} position={[0, 0.13, 0]}><boxGeometry args={[w + 0.05, 0.07, d + 0.05]} /></mesh>
      <mesh material={m.wood} position={[0, h - 0.06, 0.02]}><boxGeometry args={[w + 0.035, 0.05, d + 0.075]} /></mesh>
      <mesh material={m.brass} position={[0, 1.04, d / 2 + 0.008]}><boxGeometry args={[w - 0.02, 0.012, 0.012]} /></mesh>
      <mesh material={m.brass} position={[0, 0.76, d / 2 + 0.008]}><boxGeometry args={[w - 0.02, 0.012, 0.012]} /></mesh>
      {/* fluted pilasters at the front corners (a shaft of flutes, a base and a capital) */}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * (w / 2 - 0.03), 0, d / 2 + 0.02]}>
          <mesh material={m.wood} position={[0, 0.2, 0]}><boxGeometry args={[0.1, 0.08, 0.05]} /></mesh>
          {[-0.03, -0.01, 0.01, 0.03].map((fx, k) => <mesh key={k} material={m.wood} position={[fx, 0.62, 0.004]}><cylinderGeometry args={[0.0085, 0.0085, 0.78, 8]} /></mesh>)}
          <mesh material={m.wood} position={[0, 0.62, -0.012]}><boxGeometry args={[0.085, 0.78, 0.02]} /></mesh>
          <mesh material={m.wood} position={[0, 1.035, 0]}><boxGeometry args={[0.1, 0.05, 0.05]} /></mesh>
        </group>
      ))}
      {/* on the desk: the catalogue, a glass of water, the gooseneck microphone */}
      <mesh material={m.cat} position={[0.05, h + 0.0775, -0.08]} rotation={[0.22, 0, 0]}><boxGeometry args={[0.21, 0.012, 0.28]} /></mesh>
      <group position={[-0.5, h + 0.04, 0.05]}>
        <mesh material={m.glass} position={[0, 0.06, 0]}><cylinderGeometry args={[0.032, 0.028, 0.12, 20, 1, true]} /></mesh>
        <mesh material={m.water} position={[0, 0.045, 0]}><cylinderGeometry args={[0.03, 0.027, 0.08, 20]} /></mesh>
      </group>
      <group position={[0.2, h + 0.04, 0.12]}>
        <mesh material={m.black} position={[0, 0.012, 0]}><cylinderGeometry args={[0.04, 0.045, 0.024, 20]} /></mesh>
        {Array.from({ length: 6 }, (_, k) => { const a = k * 0.16, r = 0.05; return <mesh key={k} material={m.black} position={[0, 0.05 + k * 0.045 * Math.cos(a), -k * 0.045 * Math.sin(a)]} rotation={[-a, 0, 0]}><cylinderGeometry args={[0.006, 0.006, 0.05, 8]} /></mesh>; })}
        <mesh material={m.foam} position={[0, 0.3, -0.13]} rotation={[-1.0, 0, 0]}><cylinderGeometry args={[0.013, 0.016, 0.07, 12]} /></mesh>
      </group>
    </group>
  );
};

// ── the case's extra parts (in the case's own frame: x, z at its centre, floor y 0) ─────────────────────────────────────
export const VitrineExtras = ({ w, d, h, top }) => {
  const m = useMemo(() => ({
    lacquer: new THREE.MeshPhysicalMaterial({ color: "#0F1F3D", roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1 }),
    edge: new THREE.MeshStandardMaterial({ color: "#86B8AE", roughness: 0.08, transparent: true, opacity: 0.55, depthWrite: false }),
    steel: new THREE.MeshStandardMaterial({ color: "#C4CEDC", roughness: 0.18, metalness: 0.95 }),
    strip: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#E4EEFF", emissiveIntensity: 1.5 }),
  }), []);
  const e = 0.006;
  return (
    <group>
      {/* the stepped plinth */}
      <mesh material={m.lacquer} position={[0, 0.09, 0]}><boxGeometry args={[w + 0.12, 0.05, d + 0.12]} /></mesh>
      {/* green-tinted polished glass edges along the top's rim */}
      {[-1, 1].map((s) => <mesh key={"a" + s} material={m.edge} position={[0, top + h - 0.004, s * (d / 2 - 0.015)]}><boxGeometry args={[w - 0.04, e, e]} /></mesh>)}
      {[-1, 1].map((s) => <mesh key={"b" + s} material={m.edge} position={[s * (w / 2 - 0.015), top + h - 0.004, 0]}><boxGeometry args={[e, e, d - 0.04]} /></mesh>)}
      {/* brushed-steel corner caps at the top corners */}
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz], i) => <mesh key={i} material={m.steel} position={[sx * (w / 2 - 0.004), top + h - 0.008, sz * (d / 2 - 0.004)]}><boxGeometry args={[0.022, 0.022, 0.022]} /></mesh>)}
      {/* the light under the case rim (a strip at the back of the case floor) and the lock on the pedestal front */}
      <mesh material={m.strip} position={[0, top + 0.026, -d / 2 + 0.03]}><boxGeometry args={[w - 0.08, 0.006, 0.01]} /></mesh>
      <Glow position={[0, top + 0.05, -d / 2 + 0.04]} size={0.5} color="#DCEBFF" opacity={0.18} />
      <mesh material={m.steel} position={[0, top - 0.32, (d - 0.04) / 2 + 0.004]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.012, 0.012, 0.008, 16]} /></mesh>
    </group>
  );
};
