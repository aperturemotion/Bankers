// @ts-nocheck
// ★ V47 HOOK (builder MAP) — THE COUNT: 4,000,000 / SCORES, extruded Figtree (clean46 Text3D, as Figure42 that Timur approved Dec 21), set
//   in 3-D space high over the curve of the earth, lit white with a soft cool glow that washes the atmosphere under it. It is held in the
//   camera's frame (so once it lands it is perfectly still and sharp while the planet drifts below it). No box, no line, no card.
//   Counts up from "and data" with the spreading red, lands on "4 million" (94) and holds to the cut (147). No number before it starts.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { Text3D } from "./clean46";
import { canvasTex } from "./kit";
import { W } from "./meq_geo";

export const C0 = 72, C1 = W.million;   // count 72 → 94 (starts once the globe is in view, on a dark sky)
const fmt = (v) => Math.round(v).toLocaleString("en-US");
export const countAt = (f) => { const x = Math.max(0, Math.min(1, (f - C0) / (C1 - C0))); const e = x * x * (3 - 2 * x); return f >= C1 ? 4000000 : Math.max(1000, Math.round((4000000 * Math.pow(e, 1.15)) / 1000) * 1000 + (f * 7919) % 997); };
const glowTex = () => canvasTex("meq_count_glow", 512, 256, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.35, "rgba(255,255,255,0.45)"); g.addColorStop(0.7, "rgba(255,255,255,0.1)"); g.addColorStop(1, "rgba(255,255,255,0)");
  c.save(); c.scale(1, h / w); c.fillStyle = g; c.fillRect(0, 0, w, w); c.restore();
});
const qv = new THREE.Vector3(), qx = new THREE.Vector3(), qy = new THREE.Vector3(), qz = new THREE.Vector3();
export const Counter = ({ f, yNum = 330, ySub = 470 }) => {
  const { camera } = useThree();
  // ★ a FRESH array every frame: the camera mutates its own quaternion in place, so passing that object made R3F see the same prop and
  //   never re-apply it in a sequential render (the figure kept its mount-time rotation while the camera turned; MP4 frames 94–119 tilted).
  const tex = useMemo(glowTex, []);
  if (f < C0) return null;
  const D = 10, fov = camera.fov * Math.PI / 180, u = (2 * D * Math.tan(fov / 2)) / 1920;   // world units per px at the counter's depth
  const a = Math.max(0, Math.min(1, (f - C0) / 4)), aa = a * a * (3 - 2 * a);   // the figures come in whole (a part-transparent extruded figure reads grey); they rise into place and the glow swells
  const rise = (1 - aa) * 24;                                // eases up 24 px into place over its first 6 f, then still
  camera.updateMatrixWorld(true);
  camera.matrixWorld.extractBasis(qx, qy, qz);
  const centre = qv.copy(camera.position).addScaledVector(qz, -D);
  const pos = (ypx) => { const p = centre.clone().addScaledVector(qy, (960 - ypx - rise) * u); return [p.x, p.y, p.z]; };
  if (f <= C0) return null;   // nothing on screen before the count starts
  const val = fmt(countAt(f));
  const size = 122 * u;                                       // "4,000,000" ≈ 890 px wide (7.3 em), cap ≈ 115 px at 1920
  return (
    <group>
      <mesh position={pos(yNum + 40)} quaternion={camera.quaternion.toArray()} renderOrder={20} userData={{ noShadow: true }}>
        <planeGeometry args={[1150 * u, 620 * u]} />
        <meshBasicMaterial map={tex} color="#7FA8FF" transparent opacity={0.16 * aa} depthWrite={false} depthTest={false} blending={THREE.AdditiveBlending} fog={false} toneMapped={false} />
      </mesh>
      <group position={pos(yNum)} quaternion={camera.quaternion.toArray()}>
        <group rotation={[-0.08, 0, 0]} renderOrder={21}>
          <Text3D text={val} size={size} depth={size * 0.16} bevel={size * 0.012} weight={800} color="#FFFFFF" emissive="#E8F0FF" emissiveIntensity={0.78}
            metalness={0.05} roughness={0.42} castShadow={false} />
        </group>
      </group>
      <group position={pos(ySub)} quaternion={camera.quaternion.toArray()}>
        <group rotation={[-0.08, 0, 0]} renderOrder={21}>
          <Text3D text="SCORES" size={size * 0.36} depth={size * 0.06} bevel={0} weight={700} color="#DCE8FA" emissive="#C9DCF8" emissiveIntensity={0.7}
            metalness={0.05} roughness={0.5} castShadow={false} />
        </group>
      </group>
    </group>
  );
};
