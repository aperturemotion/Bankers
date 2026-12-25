// @ts-nocheck
// ★ V46 BuffettCash, builder V — the ONE place shared by hook / inflow / dec1 / abel / question (origin [0,0,0]): the vault hall, the
//   round door (v47_door), the vault and its money (v47_hall). Each station's Scene draws it only in its own span (the hook until 139, the
//   inflow 140–253, dec1 from its cut 254), with its own practical lights; the door, the bolts, the wheel, the band, the stream, the counter
//   and the brass plates are pure functions of the frame.
import React from "react";
import * as THREE from "three";
import { WIN, wAt } from "./windows";
import { ease, clamp01 } from "./kit";
import { VaultDoor47, D47, DOOR47_MATS } from "./v47_door";
import { VaultWorld, HALL_MATS, BLOCK, BAND_Y } from "./v47_hall";
import { PbrSync } from "./v47_pbr";
import { useEnvFix } from "./e45_envfix";
import { COUNTER_MATS } from "./v47_counter";
import { bevelBox } from "./mx";
import { brassPlateTex, engraveTex } from "./v47_tex";

// ── timings (film frames, from the words) ──────────────────────────────────────────────────────────────────────────────────
export const TV = () => {
  const W = WIN();
  const b352 = wAt("$352 billion", 0), pile = wAt("pile", b352), pays = wAt("pays", 130), m42 = wAt("$42 million", pays);
  const dec = wAt("December 1.", 250), greg = wAt("Greg", 530), jan = wAt("January,", greg), decides = wAt("decides", jan);
  return { W, b352, pile, pays, m42, dec, greg, jan, decides };
};
// the hook's door: already swinging at frame 0 (≈ 59°, clear of the conveyor), 110° by frame 50; peak 1.33°/f
export const hookDeg = (f) => 30 + 80 * ease(f, -40, 50);
// the counter: $0M from "pays", $42M on "$42 million", held
export const counterAt = (f) => { const t = TV(); return f < t.pays ? 0 : Math.round(42 * ease(f, t.pays, t.m42)); };
// abel: the wheel turns 130° from "decides" (peak 5.3°/f) and the bolts withdraw with it
export const abelWheel = (f) => { const t = TV(); return (-130 * Math.PI / 180) * ease(f, t.decides, t.decides + 46); };
export const abelBolt = (f) => { const t = TV(); return 1 - ease(f, t.decides + 4, t.decides + 46); };

const EnvFix = () => { useEnvFix([...DOOR47_MATS, ...HALL_MATS, ...COUNTER_MATS]); return null; };

// ── a brass plate on stand-offs on the door's face (door-local: the face at D47.zPaint), engraving lines fading in one by one ───
const plateMat = new Map();
const PlateOnDoor = ({ id, x, y, w, h, lines, inks }) => {
  const key = id + w + "x" + h;
  if (!plateMat.has(key)) {
    const pw = 2048, ph = Math.round((2048 * h) / w);
    plateMat.set(key, {
      plate: new THREE.MeshStandardMaterial({ map: brassPlateTex(key, 1024, Math.round(1024 * h / w)), roughness: 0.32, metalness: 1.0, envMapIntensity: 1.0 }),
      inks: lines.map((L, i) => new THREE.MeshStandardMaterial({ map: engraveTex(key + "_" + i, pw, ph, [L]), transparent: true, depthWrite: false, roughness: 0.6, metalness: 0.4 })),
      edge: new THREE.MeshStandardMaterial({ color: "#A07A36", roughness: 0.35, metalness: 1.0 }),
    });
  }
  const M = plateMat.get(key);
  const z = D47.zPaint + 0.16;
  return (
    <group position={[x, D47.cy + y, 0]}>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => <mesh key={i} position={[sx * (w / 2 - 0.08), sy * (h / 2 - 0.08), D47.zPaint + 0.07]} rotation={[Math.PI / 2, 0, 0]} material={M.edge}><cylinderGeometry args={[0.03, 0.03, 0.14, 24]} /></mesh>)}
      <mesh geometry={bevelBox(w, h, 0.03, 0.008)} material={[M.edge, M.edge, M.edge, M.edge, M.plate, M.edge]} position={[0, 0, z]} />
      {M.inks.map((m, i) => inks[i] > 0.001 && <mesh key={i} position={[0, 0, z + 0.0155 + i * 0.0002]} material={m} material-opacity={inks[i]} renderOrder={6}><planeGeometry args={[w, h]} /></mesh>)}
    </group>
  );
};
export const DEC_PLATE = { x: 0, y: -1.75, w: 2.0, h: 0.62 };
export const ABEL_PLATE = { x: 0, y: -1.9, w: 2.4, h: 0.9 };

// ── lights per mode ────────────────────────────────────────────────────────────────────────────────────────────────────────
const tgt = (p) => { const o = new THREE.Object3D(); o.position.set(...p); return o; };
const T_BAND = tgt([0.75, BAND_Y, BLOCK.z]), T_DOOR = tgt([0, D47.cy - 0.6, 0.8]), T_PLATE = tgt([0, D47.cy - 1.3, 0.8]);
const OpenLights = () => (
  <group>
    {/* the hall: two warm lamps' worth near the door */}
    <pointLight position={[-5.4, 5.0, 1.2]} color="#FFC890" intensity={34} distance={22} decay={2} />
    <pointLight position={[5.4, 5.0, 1.2]} color="#FFC890" intensity={30} distance={22} decay={2} />
    {/* the vault: warm light from the pendants over the rows; a spot on the front block's band */}
    <pointLight position={[-3.8, 4.6, -6]} color="#FFD2A0" intensity={26} distance={14} decay={2} />
    <pointLight position={[2.8, 4.6, -9]} color="#FFD2A0" intensity={22} distance={14} decay={2} />
    <pointLight position={[-3.8, 4.6, -16]} color="#FFD2A0" intensity={22} distance={14} decay={2} />
    <pointLight position={[-1.0, 4.4, -12]} color="#FFD2A0" intensity={18} distance={12} decay={2} />
    <primitive object={T_BAND} />
    <spotLight position={[0.8, 6.2, -1.9]} target={T_BAND} color="#FFE2BE" intensity={90} angle={0.55} penumbra={0.6} decay={2} distance={0} />
  </group>
);
const DecLights = () => (
  <group>
    <primitive object={T_DOOR} />
    <spotLight position={[-3.2, 7.6, 6.5]} target={T_DOOR} color="#FFCF96" intensity={160} angle={0.42} penumbra={0.85} decay={2} distance={0} />
  </group>
);
const AbelLights = () => (
  <group>
    <primitive object={T_PLATE} />
    <spotLight position={[-2.6, 7.2, 6.2]} target={T_PLATE} color="#FFD6A4" intensity={190} angle={0.5} penumbra={0.8} decay={2} distance={0} />
    <pointLight position={[3.5, 5.5, 4]} color="#FFC890" intensity={14} distance={14} decay={2} />
  </group>
);

/** mode: hook | inflow | dec1 | abel | question */
export const VScene = ({ f, mode }) => {
  const t = TV();
  const open = mode === "hook" || mode === "inflow" || mode === "question";
  const deg = mode === "hook" ? hookDeg(f) : open ? 110 : 0;
  const wheel = mode === "abel" ? abelWheel(f) : 0;
  const bolt = mode === "abel" ? abelBolt(f) : mode === "dec1" ? 1 : 0;
  const band = mode === "hook" ? ease(f, t.b352 - 5, t.b352 + 1) : open ? 1 : 0;
  const stream = mode === "hook" || mode === "inflow";
  const counter = mode === "hook" || mode === "inflow" ? counterAt(f) : mode === "question" ? 42 : null;
  return (
    <group>
      <PbrSync />
      <EnvFix />
      <VaultDoor47 deg={deg} wheel={wheel} bolt={bolt} />
      <VaultWorld f={f} band={band} stream={stream} counter={counter} lamps={open} conveyor={mode !== "dec1" && mode !== "abel"} />
      {open && <OpenLights />}
      {mode === "dec1" && <DecLights />}
      {mode === "abel" && <AbelLights />}
      {mode === "dec1" && <PlateOnDoor id="dec" {...DEC_PLATE} lines={[{ t: "DEC 1, 2026", size: 0.56, y: 0.53, font: "fig", track: 0.05 }]} inks={[ease(f, t.dec - 3, t.dec + 3)]} />}
      {mode === "abel" && <PlateOnDoor id="abel" {...ABEL_PLATE}
        lines={[{ t: "GREG ABEL", size: 0.3, y: 0.27, font: "fig", track: 0.05 }, { t: "CEO", size: 0.25, y: 0.58, font: "fig", track: 0.08 }, { t: "SINCE JAN 1, 2026", size: 0.13, y: 0.83, font: "body", track: 0.12 }]}
        inks={[ease(f, t.greg - 3, t.greg + 3), ease(f, t.greg - 3, t.greg + 3), ease(f, t.jan - 3, t.jan + 3)]} />}
    </group>
  );
};
