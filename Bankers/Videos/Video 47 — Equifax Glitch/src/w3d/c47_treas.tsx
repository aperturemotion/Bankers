// @ts-nocheck
// ★ V46 builder C — THE US TREASURY FRONT at the far end of the bay, in the fog (after the Treasury Building in Washington: a rusticated
//   stone base, a portico of eight Ionic columns, entablature with "US TREASURY" cut in the frieze, a pediment with the bronze Treasury
//   seal). Two loading doors in its base take the outbound conveyors in and give the return line out. Floodlit warm from below.
//   Local frame: the front's face at x = 0 facing −x, centred on z = ZC; it is placed at TREAS.x by the set.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex } from "./kit";
import { bevelBox } from "./mx";
import { cpbr } from "./c47_pbr";
import { drawSeal } from "./c47_tex";
import { FIGURE } from "./fonts3d";

export const ZC = 7.6;
const BASE_H = 2.8, COL_H = 7.2, COL_R = 0.48, NCOL = 8, PITCH = 2.7;
let M = null;
const mats = () => {
  if (M) return M;
  M = {
    stone: cpbr("Marble012", [0.35, 0.35], { color: "#E6E1D6", rough: 1, env: 0.5, extra: { emissive: new THREE.Color("#5A4426"), emissiveIntensity: 0.25 } }),
    stoneDark: cpbr("Marble012", [0.35, 0.35], { color: "#BDB6A8", rough: 1, env: 0.4, extra: { emissive: new THREE.Color("#3A2C18"), emissiveIntensity: 0.18 } }),
    bronze: cpbr("Metal009", [1, 1], { color: "#8A6A3A", metal: 0.9, rough: 0.45, env: 0.9 }),
    black: new THREE.MeshStandardMaterial({ color: "#05080E", roughness: 1 }),
  };
  return M;
};
const sealTex = () => canvasTex("c47_tseal", 1024, 1024, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "#B48A4E"); g.addColorStop(1, "#6E5028");
  c.fillStyle = g; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 4, 0, Math.PI * 2); c.fill();
  drawSeal(c, w / 2, h / 2, w * 0.47, "#3A2810");
});
const friezeTex = () => canvasTex("c47_tfrieze", 2048, 256, (c, w, h) => {
  c.clearRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.font = `400 170px ${FIGURE}`;
  if ("letterSpacing" in c) c.letterSpacing = "40px";
  c.fillStyle = "rgba(255,240,210,0.35)"; c.fillText("US TREASURY", w / 2 + 3, h / 2 + 5);
  c.fillStyle = "#4A3A22"; c.fillText("US TREASURY", w / 2, h / 2);
});

const Column = ({ z }) => {
  const K = mats();
  return (
    <group position={[-1.3, BASE_H, z]}>
      <mesh material={K.stone} position={[0, 0.12, 0]} geometry={bevelBox(1.25, 0.24, 1.25, 0.02, 2)} />
      <mesh material={K.stone} position={[0, 0.32, 0]}><torusGeometry args={[COL_R + 0.06, 0.08, 16, 64]} /></mesh>
      <mesh material={K.stone} position={[0, 0.32 + COL_H / 2, 0]}><cylinderGeometry args={[COL_R * 0.88, COL_R, COL_H, 48]} /></mesh>
      {/* the Ionic capital: echinus, the scroll pair (volutes) and the abacus */}
      <mesh material={K.stone} position={[0, 0.36 + COL_H, 0]}><cylinderGeometry args={[COL_R * 1.02, COL_R * 0.9, 0.16, 48]} /></mesh>
      {[-1, 1].map((k) => <mesh key={k} material={K.stone} position={[0, 0.5 + COL_H, k * 0.52]}><cylinderGeometry args={[0.2, 0.2, 0.9, 32]} /></mesh>)}
      {[-1, 1].map((k) => <mesh key={"v" + k} material={K.stone} position={[0, 0.5 + COL_H, k * 0.52]} rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[0.14, 0.04, 12, 40]} /></mesh>)}
      <mesh material={K.stone} position={[0, 0.5 + COL_H, 0]} geometry={bevelBox(0.95, 0.3, 0.8, 0.03, 2)} />
      <mesh material={K.stone} position={[0, 0.72 + COL_H, 0]} geometry={bevelBox(1.25, 0.14, 1.45, 0.02, 2)} />
    </group>
  );
};

export const Treasury = ({ doors = [[5.3, 8.7], [10.3, 12.1]] }) => {
  const K = mats();
  const span = (NCOL - 1) * PITCH + 3.2, z0 = ZC - span / 2;
  const topY = BASE_H + COL_H + 0.79;
  const ped = useMemo(() => {
    const s = new THREE.Shape(); s.moveTo(-span / 2, 0); s.lineTo(span / 2, 0); s.lineTo(0, 3.0); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 1.4, bevelEnabled: false }); g.rotateY(Math.PI / 2); return g;
  }, [span]);
  const seal = useMemo(sealTex, []), frieze = useMemo(friezeTex, []);
  const tgt = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0, 7, ZC); return o; }, []);
  // the base: solid stone with two dark door openings (A/B at z 5.3–8.7, R at 10.3–12.1)
  const ds = [...doors].sort((a, b) => a[0] - b[0]);
  const piers = [[z0 - 1, ds[0][0]], ...ds.slice(1).map((d, i) => [ds[i][1], d[0]]), [ds[ds.length - 1][1], z0 + span + 1]];
  return (
    <group>
      {piers.map(([a, b]) => <mesh key={a} material={K.stoneDark} position={[1.5, BASE_H / 2, (a + b) / 2]} geometry={bevelBox(3, BASE_H, b - a, 0.02, 2)} />)}
      {ds.map(([a, b]) => (
        <group key={a}>
          <mesh material={K.stoneDark} position={[1.5, 2.4 + (BASE_H - 2.4) / 2, (a + b) / 2]} geometry={bevelBox(3, BASE_H - 2.4, b - a, 0.02, 2)} />
          <mesh material={K.black} position={[2.9, 1.2, (a + b) / 2]}><boxGeometry args={[0.1, 2.4, b - a]} /></mesh>
          {/* bronze door leaves folded back against the jambs */}
          {[a + 0.06, b - 0.06].map((z) => <mesh key={z} material={K.bronze} position={[0.6, 1.15, z]} geometry={bevelBox(1.1, 2.3, 0.08, 0.01, 2)} />)}
        </group>
      ))}
      {/* the rustication's joints: a cornice band on the base */}
      <mesh material={K.stone} position={[-0.05, BASE_H - 0.1, ZC]} geometry={bevelBox(0.3, 0.2, span + 2.2, 0.02, 2)} />
      {Array.from({ length: NCOL }, (_, i) => <Column key={i} z={z0 + 1.6 + i * PITCH} />)}
      {/* the cella wall behind the columns, with a tall bronze door */}
      <mesh material={K.stoneDark} position={[1.6, BASE_H + COL_H / 2 + 0.4, ZC]} geometry={bevelBox(1, COL_H + 0.8, span, 0.02, 2)} />
      <mesh material={K.bronze} position={[1.08, BASE_H + 2.4, ZC]} geometry={bevelBox(0.06, 4.6, 2.6, 0.01, 2)} />
      {/* entablature: architrave, frieze (with the cut letters), cornice */}
      <mesh material={K.stone} position={[-0.9, topY + 0.3, ZC]} geometry={bevelBox(2.2, 0.6, span + 0.4, 0.02, 2)} />
      <mesh material={K.stone} position={[-0.85, topY + 0.95, ZC]} geometry={bevelBox(2.1, 0.7, span + 0.4, 0.02, 2)} />
      <mesh position={[-1.91, topY + 0.95, ZC]} rotation={[0, -Math.PI / 2, 0]} renderOrder={5}><planeGeometry args={[span * 0.6, span * 0.6 / 8]} /><meshStandardMaterial map={frieze} transparent roughness={0.9} depthWrite={false} /></mesh>
      <mesh material={K.stone} position={[-1.05, topY + 1.45, ZC]} geometry={bevelBox(2.6, 0.3, span + 0.9, 0.03, 2)} />
      {/* the pediment and the seal in its tympanum */}
      <mesh geometry={ped} material={K.stone} position={[-1.5, topY + 1.6, ZC]} />
      <mesh position={[-1.56, topY + 2.55, ZC]} rotation={[0, -Math.PI / 2, 0]}><circleGeometry args={[0.95, 96]} /><meshStandardMaterial map={seal} metalness={0.7} roughness={0.45} /></mesh>
      {/* the floodlights at its foot */}
      <primitive object={tgt} />
      <spotLight position={[-7, 0.6, ZC]} target={tgt} color="#FFD9A8" intensity={160} angle={0.9} penumbra={0.8} decay={2} distance={40} />
    </group>
  );
};
