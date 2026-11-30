// @ts-nocheck
// ★ V40 builder D — the DUSTY OLD UPRIGHT SLOT MACHINE in Wayne's garage ("had already lost a slot machine company"): a generic
//   1950s–60s three-reel mechanical upright (no maker's name, no real casting artwork) on its walnut stand. The cast front in a
//   teal-blue enamel with chrome trim: the AWARDS card behind glass at the top, the three reels (cherry, bar, bell …) in their
//   bezel, the jackpot window with its coins, the payout cup, the coin entry on top, the pull handle on the right side with its
//   black ball knob, ribbed lower casting. A film of dust on every top surface (finger-swipes through it), dulled enamel.
//   Local frame: the stand's foot at y = 0, the front +z, centred on x. SLOT.h = the machine's top.
import React, { useMemo } from "react";
import * as THREE from "three";
import { reelTex, awardTex, dustMap, woodMap } from "./d_tex";

export const SLOT = { standH: 0.78, w: 0.4, d: 0.38, h: 0.66, top: 0.78 + 0.66 };

export const SlotMachine = ({ reelSpin = 0 }) => {
  const M = useMemo(() => {
    const enamel = new THREE.MeshStandardMaterial({ color: "#2F5E7E", roughness: 0.55, metalness: 0.25 });
    const cream = new THREE.MeshStandardMaterial({ color: "#D8CDB0", roughness: 0.6, metalness: 0.1 });
    const chrome = new THREE.MeshStandardMaterial({ color: "#D8DEE6", metalness: 1, roughness: 0.28, envMapIntensity: 1.2 });
    const dark = new THREE.MeshStandardMaterial({ color: "#101318", roughness: 0.7 });
    const knob = new THREE.MeshStandardMaterial({ color: "#16181C", roughness: 0.25, metalness: 0.1 });
    const reel = new THREE.MeshStandardMaterial({ map: reelTex(), roughness: 0.6 });
    const award = new THREE.MeshStandardMaterial({ map: awardTex(), roughness: 0.7 });
    const gold = new THREE.MeshStandardMaterial({ color: "#C9A24A", metalness: 0.9, roughness: 0.35 });
    const glass = new THREE.MeshStandardMaterial({ color: "#C8D8EA", roughness: 0.05, metalness: 0.4, transparent: true, opacity: 0.14, depthWrite: false, envMapIntensity: 1.6 });
    const wood = new THREE.MeshStandardMaterial({ map: woodMap(), color: "#6A4A34", roughness: 0.55 });
    const dust = new THREE.MeshStandardMaterial({ map: dustMap(), color: "#CFCBC2", roughness: 1, transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    return { enamel, cream, chrome, dark, knob, reel, award, gold, glass, wood, dust };
  }, []);
  const { standH: SH, w: W, d: D, h: Hm } = SLOT, fz = D / 2;   // the machine's front face at z = fz
  const y0 = SH;   // the machine's base
  return (
    <group>
      {/* the walnut stand: a cabinet with a recessed kick, a door seam, its top lip */}
      <mesh position={[0, 0.05, -0.01]} material={M.dark}><boxGeometry args={[0.46, 0.1, 0.38]} /></mesh>
      <mesh position={[0, 0.1 + (SH - 0.13) / 2, 0]} material={M.wood}><boxGeometry args={[0.5, SH - 0.13, 0.42]} /></mesh>
      <mesh position={[0, SH - 0.015, 0]} material={M.wood}><boxGeometry args={[0.54, 0.03, 0.46]} /></mesh>
      <mesh position={[0, 0.42, 0.2105]} material={M.dark}><boxGeometry args={[0.004, 0.5, 0.002]} /></mesh>
      <mesh position={[0.03, 0.5, 0.213]} material={M.chrome}><sphereGeometry args={[0.009, 10, 8]} /></mesh>
      <mesh position={[0, SH + 0.0005, 0.005]} rotation-x={-Math.PI / 2} material={M.dust}><planeGeometry args={[0.53, 0.45]} /></mesh>
      <group position={[0, y0, 0]}>
        {/* the body (enamel), its rounded crown */}
        <mesh position={[0, Hm * 0.46, 0]} material={M.enamel}><boxGeometry args={[W, Hm * 0.92, D]} /></mesh>
        <mesh position={[0, Hm * 0.92, 0]} rotation-z={Math.PI / 2} material={M.enamel}><cylinderGeometry args={[D * 0.5, D * 0.5, W, 20, 1, false, 0, Math.PI]} /></mesh>
        <mesh position={[0, Hm * 0.92, 0]} rotation-z={Math.PI / 2} material={M.enamel}><cylinderGeometry args={[D * 0.5 - 0.001, D * 0.5 - 0.001, W - 0.002, 20, 1, false, Math.PI, Math.PI]} /></mesh>
        {/* the front casting: proud of the body by 2 cm round the reel window (cut out of it), chrome edge rails */}
        <mesh position={[0, 0.15, fz + 0.01]} material={M.enamel}><boxGeometry args={[W - 0.02, 0.3, 0.02]} /></mesh>
        <mesh position={[0, 0.517, fz + 0.01]} material={M.enamel}><boxGeometry args={[W - 0.02, 0.154, 0.02]} /></mesh>
        {[-1, 1].map((sd) => <mesh key={"c" + sd} position={[sd * 0.17, 0.37, fz + 0.01]} material={M.enamel}><boxGeometry args={[0.04, 0.14, 0.02]} /></mesh>)}
        {[-1, 1].map((sd) => <mesh key={sd} position={[sd * (W / 2 - 0.008), Hm * 0.46, fz + 0.022]} material={M.chrome}><boxGeometry args={[0.012, Hm * 0.9, 0.012]} /></mesh>)}
        {/* the AWARDS card behind glass, its chrome frame */}
        <mesh position={[0, 0.535, fz + 0.0205]} material={M.award}><planeGeometry args={[0.32, 0.16]} /></mesh>
        <mesh position={[0, 0.535, fz + 0.03]} material={M.glass}><planeGeometry args={[0.32, 0.16]} /></mesh>
        {[[0, 0.618, 0.34, 0.012], [0, 0.452, 0.34, 0.012]].map(([x, y, w, h], i) => <mesh key={i} position={[x, y, fz + 0.026]} material={M.chrome}><boxGeometry args={[w, h, 0.012]} /></mesh>)}
        {[-1, 1].map((sd) => <mesh key={"v" + sd} position={[sd * 0.166, 0.535, fz + 0.026]} material={M.chrome}><boxGeometry args={[0.012, 0.178, 0.012]} /></mesh>)}
        {/* the reel window: a dark recess, three reels on their shaft, the chrome bezel, the glass */}
        {[-0.095, 0, 0.095].map((x, i) => (
          <mesh key={x} position={[x, 0.37, fz + 0.018 - 0.092]} rotation={[reelSpin * (1 + i * 0.3) + i * 1.9 + 0.3, 0, Math.PI / 2]} material={M.reel}><cylinderGeometry args={[0.092, 0.092, 0.082, 32, 1, true]} /></mesh>
        ))}
        {[[0, 0.432, 0.31, 0.016], [0, 0.308, 0.31, 0.016]].map(([x, y, w, h], i) => <mesh key={"b" + i} position={[x, y, fz + 0.026]} material={M.chrome}><boxGeometry args={[w, h, 0.016]} /></mesh>)}
        {[-1, 1].map((sd) => <mesh key={"bv" + sd} position={[sd * 0.15, 0.37, fz + 0.026]} material={M.chrome}><boxGeometry args={[0.016, 0.14, 0.016]} /></mesh>)}
        {[-0.0475, 0.0475].map((x) => <mesh key={x} position={[x, 0.37, fz + 0.022]} material={M.chrome}><boxGeometry args={[0.006, 0.11, 0.006]} /></mesh>)}
        <mesh position={[0, 0.37, fz + 0.031]} material={M.glass}><planeGeometry args={[0.29, 0.11]} /></mesh>
        {/* the cream band under the reels, the jackpot window (coins piled behind its glass), the ribbed lower casting */}
        <mesh position={[0, 0.27, fz + 0.022]} material={M.cream}><boxGeometry args={[W - 0.04, 0.04, 0.006]} /></mesh>
        <mesh position={[0, 0.19, fz + 0.021]} material={M.dark}><boxGeometry args={[0.16, 0.08, 0.002]} /></mesh>
        {Array.from({ length: 9 }, (_, k) => <mesh key={k} position={[-0.06 + (k % 5) * 0.03, 0.163 + Math.floor(k / 5) * 0.012, fz + 0.008]} rotation-x={Math.PI / 2 - 0.3} material={M.gold}><cylinderGeometry args={[0.012, 0.012, 0.0025, 14]} /></mesh>)}
        <mesh position={[0, 0.19, fz + 0.025]} material={M.glass}><planeGeometry args={[0.16, 0.08]} /></mesh>
        {[[0, 0.232, 0.18, 0.01], [0, 0.148, 0.18, 0.01]].map(([x, y, w, h], i) => <mesh key={"j" + i} position={[x, y, fz + 0.026]} material={M.chrome}><boxGeometry args={[w, h, 0.01]} /></mesh>)}
        {Array.from({ length: 6 }, (_, k) => <mesh key={"r" + k} position={[0, 0.03 + k * 0.016, fz + 0.022]} material={M.enamel}><boxGeometry args={[W - 0.05, 0.007, 0.008]} /></mesh>)}
        {/* the payout cup (a chrome half-bowl at the foot) */}
        <mesh position={[0, 0.05, fz + 0.05]} rotation-x={Math.PI} material={M.chrome}><sphereGeometry args={[0.075, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
        <mesh position={[0, 0.05, fz + 0.05]} rotation-x={-Math.PI / 2} material={M.dark}><circleGeometry args={[0.072, 18]} /></mesh>
        {/* the coin entry on the crown */}
        <mesh position={[0, Hm * 0.92 + D * 0.5 - 0.004, 0.05]} material={M.chrome}><boxGeometry args={[0.12, 0.012, 0.07]} /></mesh>
        <mesh position={[0, Hm * 0.92 + D * 0.5 + 0.0025, 0.05]} material={M.dark}><boxGeometry args={[0.04, 0.002, 0.004]} /></mesh>
        {/* the pull handle (right side): the chrome hub, the arm out and up, the black ball knob */}
        <group position={[W / 2, 0.34, 0.02]}>
          <mesh rotation-z={Math.PI / 2} position={[0.015, 0, 0]} material={M.chrome}><cylinderGeometry args={[0.045, 0.05, 0.03, 20]} /></mesh>
          <mesh position={[0.05, 0, 0]} rotation-z={Math.PI / 2} material={M.chrome}><cylinderGeometry args={[0.012, 0.012, 0.06, 10]} /></mesh>
          <mesh position={[0.08, 0.13, 0]} rotation-z={-0.12} material={M.chrome}><cylinderGeometry args={[0.011, 0.011, 0.27, 10]} /></mesh>
          <mesh position={[0.096, 0.275, 0]} material={M.knob}><sphereGeometry args={[0.032, 18, 14]} /></mesh>
        </group>
        {/* dust on the crown, the shoulders, the reel bezel's top rail and the cup */}
        <mesh position={[0, Hm * 0.92 + D * 0.5 + 0.0008, 0]} rotation-x={-Math.PI / 2} material={M.dust}><planeGeometry args={[W - 0.01, D * 0.6]} /></mesh>
        <mesh position={[0, 0.4415, fz + 0.027]} rotation-x={-Math.PI / 2} material={M.dust}><planeGeometry args={[0.3, 0.014]} /></mesh>
        <mesh position={[0, 0.6245, fz + 0.026]} rotation-x={-Math.PI / 2} material={M.dust}><planeGeometry args={[0.33, 0.012]} /></mesh>
      </group>
    </group>
  );
};
