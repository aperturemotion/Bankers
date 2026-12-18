// @ts-nocheck
// ★ V45 builder E — the Exchange's COUNTING ROOM (lesson): a closed, panelled, steel-blue room. A navy-marble floor of large slabs with
//   brass inlay; a wainscoted back wall with pilasters, a dado, a picture rail and a cornice; a long marble-topped counting bench against
//   it (panelled doors, brass pulls) that carries the machine; the pile's plinth stands free in front of it under a can light whose
//   cone of haze and dust is the room's "always alive" element. Local coordinates: the lens is at +z, the back wall at z −1.32.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { bevelBox, DustMotes, Shaft } from "./mx";
import { CertStack45, brass, LOOK } from "./p45_props";
import { benchTex, paintTex } from "./e45_tex";

export const ROOM = { wallZ: -1.32, sideX: 2.7, benchY: 0.85, benchZ: -0.86, benchW: 2.3, benchD: 0.8, pileZ: 1.25, h: 3.6 };
const floorTex = () => canvasTex("e45_floor", 1024, 1024, (c, w, h) => {
  const n = 2, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const dark = (i + j) % 2 === 0, x = i * s, y = j * s;
    const g = c.createLinearGradient(x, y, x + s, y + s); g.addColorStop(0, dark ? "#0D2242" : "#16335F"); g.addColorStop(1, dark ? "#081A36" : "#112A52");
    c.fillStyle = g; c.fillRect(x, y, s, s);
    c.save(); c.beginPath(); c.rect(x, y, s, s); c.clip();
    for (let v = 0; v < 9; v++) {
      const q = i * 31 + j * 17 + v * 7; c.strokeStyle = `rgba(200,214,236,${0.05 + rnd(q) * (v < 2 ? 0.2 : 0.08)})`; c.lineWidth = 0.6 + rnd(q + 1) * (v < 2 ? 2.2 : 1);
      let px = x + rnd(q + 2) * s, py = y + rnd(q + 3) * s; const a = rnd(q + 4) * 6.28; c.beginPath(); c.moveTo(px, py);
      for (let k = 0; k < 40; k++) { px += Math.cos(a + (rnd(q * 3 + k) - 0.5) * 1.4) * 16; py += Math.sin(a + (rnd(q * 5 + k) - 0.5) * 1.4) * 16; c.lineTo(px, py); }
      c.stroke();
    }
    c.restore();
    c.strokeStyle = "rgba(2,8,18,0.9)"; c.lineWidth = 3; c.strokeRect(x + 1.5, y + 1.5, s - 3, s - 3);
  }
  for (let i = 0; i < 16000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "190,208,235"},${rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
});
// one raised-and-fielded panel: a frame and a bevelled field (painted)
const Panel = ({ x, y, w, h, z, M, ry = 0, px }) => (
  <group position={px ?? [x, y, z]} rotation={[0, ry, 0]}>
    <mesh geometry={bevelBox(w, h, 0.022, 0.008)} material={M.trim} position={[0, 0, 0.011]} />
    <mesh geometry={bevelBox(w - 0.11, h - 0.11, 0.02, 0.01)} material={M.wall2} position={[0, 0, 0.03]} />
  </group>
);
export const Room = ({ f }) => {
  const M = useMemo(() => {
    const ft = floorTex().clone(); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(5, 5); ft.needsUpdate = true;
    const pt = paintTex().clone(); pt.wrapS = pt.wrapT = THREE.RepeatWrapping; pt.repeat.set(3, 3); pt.needsUpdate = true;
    const bt = benchTex().clone(); bt.wrapS = bt.wrapT = THREE.RepeatWrapping; bt.repeat.set(2, 0.7); bt.needsUpdate = true;
    return {
      floor: new THREE.MeshPhysicalMaterial({ map: ft, roughness: 0.2, metalness: 0.05, clearcoat: 0.6, clearcoatRoughness: 0.12 }),
      wall: new THREE.MeshStandardMaterial({ color: "#12305C", roughness: 0.78, bumpMap: pt, bumpScale: 0.6 }),
      wall2: new THREE.MeshStandardMaterial({ color: "#173A6E", roughness: 0.7, bumpMap: pt, bumpScale: 0.6 }),
      trim: new THREE.MeshStandardMaterial({ color: "#0E2850", roughness: 0.62 }),
      pil: new THREE.MeshStandardMaterial({ color: "#1B4279", roughness: 0.6 }),
      cab: new THREE.MeshPhysicalMaterial({ color: "#0B2248", roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.3 }),
      cab2: new THREE.MeshPhysicalMaterial({ color: "#10305F", roughness: 0.4, clearcoat: 0.5, clearcoatRoughness: 0.3 }),
      stone: new THREE.MeshPhysicalMaterial({ map: bt, roughness: 0.22, clearcoat: 0.7, clearcoatRoughness: 0.1 }),
      kick: new THREE.MeshStandardMaterial({ color: "#040912", roughness: 0.6 }),
    };
  }, []);
  const B = brass(0.3), R = ROOM, wz = R.wallZ;
  const spotT = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0, 0.45, R.pileZ); return o; }, []);
  const pulls = useMemo(() => new THREE.TorusGeometry(0.026, 0.0045, 12, 40, Math.PI), []);
  const pilX = [-2.05, -0.92, 0.92, 2.05];
  const bays = [[-1.485, 0.99], [0, 1.6], [1.485, 0.99]];
  return (
    <group>
      {/* the floor and its brass inlay (strips standing 3 mm proud of the marble) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 1.6]} material={M.floor}><planeGeometry args={[2 * R.sideX + 0.4, 6.4]} /></mesh>
      {[[0, R.pileZ - 0.86, 1.9, 0.022], [0, R.pileZ + 0.86, 1.9, 0.022]].map(([x, z, w, d], i) => <mesh key={"ih" + i} geometry={bevelBox(w, 0.004, d, 0.001)} material={B} position={[x, 0.002, z]} />)}
      {[-1, 1].map((sx) => <mesh key={"iv" + sx} geometry={bevelBox(0.022, 0.004, 1.698, 0.001)} material={B} position={[sx * 0.939, 0.002, R.pileZ]} />)}
      {[-1, 1].map((sx) => <mesh key={"il" + sx} geometry={bevelBox(0.014, 0.004, 5.2, 0.001)} material={B} position={[sx * 1.62, 0.002, 1.5]} />)}

      {/* the back wall: skirting, wainscot panels, dado, tall panels, picture rail, frieze, cornice; four pilasters */}
      <mesh position={[0, R.h / 2, wz]} material={M.wall}><planeGeometry args={[2 * R.sideX + 0.4, R.h]} /></mesh>
      <mesh geometry={bevelBox(2 * R.sideX, 0.16, 0.05, 0.012)} material={M.trim} position={[0, 0.08, wz + 0.025]} />
      <mesh geometry={bevelBox(2 * R.sideX, 0.012, 0.056, 0.004)} material={B} position={[0, 0.166, wz + 0.028]} />
      <mesh geometry={bevelBox(2 * R.sideX, 0.07, 0.06, 0.02)} material={M.trim} position={[0, 1.02, wz + 0.03]} />
      <mesh geometry={bevelBox(2 * R.sideX, 0.05, 0.05, 0.016)} material={M.trim} position={[0, 2.86, wz + 0.025]} />
      <mesh geometry={bevelBox(2 * R.sideX, 0.01, 0.054, 0.003)} material={B} position={[0, 2.895, wz + 0.027]} />
      <mesh geometry={bevelBox(2 * R.sideX, 0.2, 0.16, 0.04)} material={M.pil} position={[0, 3.42, wz + 0.08]} />
      <mesh geometry={bevelBox(2 * R.sideX, 0.06, 0.1, 0.02)} material={M.trim} position={[0, 3.27, wz + 0.05]} />
      {bays.map(([x, w], i) => <group key={"bay" + i}>
        <Panel x={x} y={0.6} w={w} h={0.66} z={wz} M={M} />
        <Panel x={x} y={1.93} w={w} h={1.62} z={wz} M={M} />
        <Panel x={x} y={3.07} w={w} h={0.2} z={wz} M={M} />
      </group>)}
      {pilX.map((x, i) => <group key={"pil" + i} position={[x, 0, wz]}>
        <mesh geometry={bevelBox(0.26, 0.22, 0.12, 0.012)} material={M.pil} position={[0, 0.11, 0.06]} />
        <mesh geometry={bevelBox(0.2, 2.92, 0.08, 0.012)} material={M.pil} position={[0, 1.68, 0.04]} />
        {[-0.05, 0, 0.05].map((dx) => <mesh key={dx} geometry={bevelBox(0.022, 2.5, 0.012, 0.005)} material={M.trim} position={[dx, 1.7, 0.083]} />)}
        <mesh geometry={bevelBox(0.27, 0.1, 0.13, 0.02)} material={M.pil} position={[0, 3.19, 0.065]} />
        <mesh geometry={bevelBox(0.25, 0.018, 0.11, 0.006)} material={B} position={[0, 3.13, 0.055]} />
        <mesh geometry={bevelBox(0.25, 0.018, 0.11, 0.006)} material={B} position={[0, 0.235, 0.055]} />
      </group>)}
      {/* the side walls (plain wainscot: they close the room and fall into the fog) */}
      {[-1, 1].map((sx) => <group key={"side" + sx} position={[sx * R.sideX, 0, 0]} rotation={[0, -sx * Math.PI / 2, 0]}>
        <mesh position={[1.6 * sx, R.h / 2, 0]} material={M.wall}><planeGeometry args={[6.4, R.h]} /></mesh>
        <mesh geometry={bevelBox(6.4, 0.16, 0.05, 0.012)} material={M.trim} position={[1.6 * sx, 0.08, 0.025]} />
        <mesh geometry={bevelBox(6.4, 0.07, 0.06, 0.02)} material={M.trim} position={[1.6 * sx, 1.02, 0.03]} />
        <mesh geometry={bevelBox(6.4, 0.2, 0.16, 0.04)} material={M.pil} position={[1.6 * sx, 3.42, 0.08]} />
        {[-0.2, 1.4, 3.0].map((u) => <group key={u}><Panel px={[sx * (u - 0.3), 0.6, 0]} w={1.4} h={0.66} M={M} /><Panel px={[sx * (u - 0.3), 1.93, 0]} w={1.4} h={1.62} M={M} /></group>)}
      </group>)}

      {/* the counting bench: a marble top on a panelled cabinet (four doors, brass pulls), a recessed kick */}
      <group position={[0, 0, R.benchZ]}>
        <mesh geometry={bevelBox(R.benchW - 0.1, 0.09, R.benchD - 0.1, 0.004)} material={M.kick} position={[0, 0.045, 0]} />
        <mesh geometry={bevelBox(R.benchW - 0.04, R.benchY - 0.14, R.benchD - 0.05, 0.008)} material={M.cab} position={[0, 0.09 + (R.benchY - 0.14) / 2, -0.005]} />
        {[-0.84, -0.28, 0.28, 0.84].map((x, i) => <group key={"dr" + i} position={[x, 0.445, (R.benchD - 0.05) / 2 - 0.005]}>
          <mesh geometry={bevelBox(0.52, 0.62, 0.02, 0.008)} material={M.cab2} position={[0, 0, 0.01]} />
          <mesh geometry={bevelBox(0.4, 0.5, 0.016, 0.01)} material={M.cab} position={[0, 0, 0.026]} />
          <mesh geometry={pulls} material={B} position={[(i % 2 ? -1 : 1) * 0.2, 0.05, 0.036]} rotation={[Math.PI / 2, 0, Math.PI / 2]} />
        </group>)}
        <mesh geometry={bevelBox(R.benchW - 0.02, 0.016, R.benchD - 0.03, 0.005)} material={B} position={[0, R.benchY - 0.058, 0]} />
        <mesh geometry={bevelBox(R.benchW, 0.05, R.benchD, 0.01)} material={M.stone} position={[0, R.benchY - 0.025, 0]} />
        {/* what the clerks left on the bench: two squared stacks of certificates */}
        <CertStack45 co="spacex" sheets={500} position={[-0.98, R.benchY, 0.08]} rotation={[0, 0.5, 0]} seed={3} />
        <CertStack45 co="tesla" sheets={180} position={[0.98, R.benchY, 0.1]} rotation={[0, -0.42, 0]} seed={5} />
      </group>

      {/* the can light over the pile: a pale pool (a real spot), its cone of haze, and the dust that never stops drifting in it */}
      <primitive object={spotT} />
      <spotLight position={[0, 3.5, R.pileZ + 0.1]} target={spotT} color="#E4EDFF" intensity={12} angle={0.3} penumbra={0.9} decay={2} distance={6} />
      <Shaft position={[0, 2.1, R.pileZ]} r0={0.1} r1={0.86} h={3.0} opacity={0.05} />
      <DustMotes f={f} position={[0, 1.5, R.pileZ]} box={[1.3, 2.2, 1.2]} n={120} size={0.011} opacity={0.5} seed={45} />
      <DustMotes f={f} position={[0.1, 1.7, -0.2]} box={[2.0, 1.8, 0.9]} n={70} size={0.009} opacity={0.32} seed={7} />
    </group>
  );
};
