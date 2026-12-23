// @ts-nocheck
// ★ V45 REBUILD builder T — FALLING SNOW over Times Square (December). Instanced flakes as one THREE.Points cloud: every flake's
//   position is a pure function of the frame (a base point in the box, a steady fall at its own speed with a slow sideways sway, wrapped
//   in y) — nothing is carried between frames. Size-attenuated, so flakes near the lens are large and soft and the far ones are a fine
//   veil (the parallax of a real snowfall when the camera moves). Additive (order-independent), lit-looking by the screen's blue-white.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { canvasTex, rnd } from "./kit";

const flakeTex = () => canvasTex("t46_flake", 64, 64, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.35, "rgba(255,255,255,0.75)"); g.addColorStop(0.7, "rgba(255,255,255,0.18)"); g.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
});
// box: { c: [x, y, z] centre, s: [sx, sy, sz] size } in the station's local coords; n flakes
export const Snow = ({ f, box = { c: [16, 14, 16], s: [40, 30, 40] }, n = 16000, size = 0.13, opacity = 0.9 }) => {
  const pts = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
    const m = new THREE.PointsMaterial({ map: flakeTex(), size, sizeAttenuation: true, color: "#DCE8FA", transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, fog: true });
    const o = new THREE.Points(g, m); o.frustumCulled = false; o.userData.noShadow = true; o.renderOrder = 4;
    return o;
  }, []);
  const { camera } = useThree();
  const C = camera.position;   // (the camera is a pure function of the frame too) flakes within 2 m of the lens are left out: no giant blobs
  const P = pts.geometry.attributes.position.array;
  const [cx, cy, cz] = box.c, [sx, sy, sz] = box.s;
  for (let i = 0; i < n; i++) {
    const v = 0.045 + 0.035 * rnd(i * 3 + 1);               // fall, metres per frame (1.3–2.4 m/s)
    const y = (((rnd(i * 3 + 2) * sy - v * f) % sy) + sy) % sy;
    const sw = 0.35 + 0.5 * rnd(i * 7 + 5), ph = rnd(i * 5 + 3) * 6.283, fr = 0.02 + 0.025 * rnd(i * 11 + 9);
    P[i * 3] = cx - sx / 2 + rnd(i * 3) * sx + sw * Math.sin(f * fr + ph) + 0.012 * f;   // a light drift with the wind
    P[i * 3 + 1] = cy - sy / 2 + y;
    P[i * 3 + 2] = cz - sz / 2 + rnd(i * 3 + 7) * sz + sw * 0.6 * Math.cos(f * fr * 0.8 + ph);
    if (Math.hypot(P[i * 3] - C.x, P[i * 3 + 1] - C.y, P[i * 3 + 2] - C.z) < 2.0) P[i * 3 + 1] = -500;
  }
  pts.geometry.attributes.position.needsUpdate = true;
  return <primitive object={pts} />;
};
