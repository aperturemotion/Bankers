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
import { canvasTex, rnd } from "./kit";
import { SANS, line } from "./print_type";
// REV1 (Timur: "the casino machine … more detailed"): the lit TOPPER glass (JACKPOT, stars and rays — generic, no maker), its chrome frame
const topperTex = () => canvasTex("d_slot_topper", 512, 192, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#1A2E5A"); g.addColorStop(1, "#0E1A38"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2; c.strokeStyle = k % 2 ? "rgba(255,210,110,0.35)" : "rgba(120,170,255,0.3)"; c.lineWidth = 8; c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 + Math.cos(a) * w, h / 2 + Math.sin(a) * w); c.stroke(); }
  for (let i = 0; i < 18; i++) { const x = rnd(i * 3) * w, y = rnd(i * 5) * h; c.fillStyle = "#FFF0C0"; c.beginPath(); for (let q = 0; q < 10; q++) { const r = q % 2 ? 4 : 10, a = q / 10 * 6.283; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.fill(); }
  c.fillStyle = "rgba(10,16,34,0.75)"; c.fillRect(40, h / 2 - 46, w - 80, 92);
  line(c, "JACKPOT", w / 2, h / 2 + 30, { px: 84, w: 700, color: "#FFD27A", align: "center", fam: SANS, track: 10 });
});
const bellyTex = () => canvasTex("d_slot_belly", 512, 256, (c, w, h) => {
  c.fillStyle = "#14244A"; c.fillRect(0, 0, w, h);
  for (let r = 0; r < 6; r++) { c.strokeStyle = r % 2 ? "rgba(255,200,100,0.5)" : "rgba(120,180,255,0.45)"; c.lineWidth = 6; c.strokeRect(14 + r * 14, 14 + r * 14, w - 28 - r * 28, h - 28 - r * 28); }
  for (const [x, k] of [[w * 0.25, 0], [w * 0.5, 1], [w * 0.75, 2]]) { c.fillStyle = ["#E8C040", "#D83A3A", "#E8C040"][k]; c.beginPath(); c.arc(x, h / 2, 34, 0, 7); c.fill(); c.fillStyle = "#14244A"; line(c, ["BAR", "7", "BAR"][k], x, h / 2 + 14, { px: k === 1 ? 46 : 26, w: 700, color: "#14244A", align: "center", fam: SANS }); }
});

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
    const topper = new THREE.MeshStandardMaterial({ map: topperTex(), emissiveMap: topperTex(), emissive: new THREE.Color("#FFFFFF"), emissiveIntensity: 0.8, roughness: 0.2 });
    const belly = new THREE.MeshStandardMaterial({ map: bellyTex(), emissiveMap: bellyTex(), emissive: new THREE.Color("#FFFFFF"), emissiveIntensity: 0.6, roughness: 0.2 });
    const bulb = new THREE.MeshBasicMaterial({ color: "#FFE2A8", toneMapped: false });
    reel.emissive = new THREE.Color("#FFF2D8"); reel.emissiveMap = reel.map; reel.emissiveIntensity = 0.35;
    return { enamel, cream, chrome, dark, knob, reel, award, gold, glass, wood, dust, topper, belly, bulb };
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
        {/* the payout cup (a chrome half-bowl at the foot) */}
        <mesh position={[0, 0.05, fz + 0.05]} rotation-x={Math.PI} material={M.chrome}><sphereGeometry args={[0.075, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
        <mesh position={[0, 0.05, fz + 0.05]} rotation-x={-Math.PI / 2} material={M.dark}><circleGeometry args={[0.072, 18]} /></mesh>
        {/* the lit topper on the crown: a chrome-framed light box, its glass glowing (JACKPOT), a row of marquee bulbs */}
        <group position={[0, Hm * 0.92 + D * 0.5 + 0.09, -0.02]}>
          <mesh material={M.chrome}><boxGeometry args={[W + 0.02, 0.17, 0.2]} /></mesh>
          <mesh position={[0, 0, 0.1015]} material={M.topper}><planeGeometry args={[W - 0.03, 0.13]} /></mesh>
          {Array.from({ length: 9 }, (_, k) => <mesh key={k} position={[-W / 2 + 0.02 + k * (W - 0.04) / 8, 0.092, 0.08]} material={M.bulb}><sphereGeometry args={[0.009, 8, 6]} /></mesh>)}
        </group>
        {/* the lit belly glass over the cup (geometric art), the side chrome strips, the lights round the award card */}
        <mesh position={[0, 0.088, fz + 0.0205]} material={M.belly}><planeGeometry args={[0.3, 0.1]} /></mesh>
        {[-1, 1].map((sd) => <mesh key={"sc" + sd} position={[sd * (W / 2 + 0.002), Hm * 0.46, 0]} material={M.chrome}><boxGeometry args={[0.006, Hm * 0.88, 0.03]} /></mesh>)}
        {Array.from({ length: 7 }, (_, k) => <mesh key={"ab" + k} position={[-0.15 + k * 0.05, 0.635, fz + 0.034]} material={M.bulb}><sphereGeometry args={[0.007, 8, 6]} /></mesh>)}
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
