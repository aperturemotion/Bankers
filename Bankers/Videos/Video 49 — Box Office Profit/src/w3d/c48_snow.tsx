// @ts-nocheck
// ★ V48 builder C: copied from req_snow.tsx; key renamed, the near fade is a parameter (near: [a, b] m).
// ★ V45 v5 builder N — FALLING SNOW with NO one-frame sparkle (Timur on v4's tower: "make sure that throughout the whole scene of the tower,
//   the snow is present and there's no glitches"). Started from t46_snow (every flake a pure function of the frame: a base point in a box,
//   a steady fall at its own speed with a slow sway, wrapped in y) and fixed the three things that flickered:
//   · a flake near the lens used to VANISH in one frame (moved to y −500 inside 2 m) → it now FADES out between 3.2 m and 1.4 m;
//   · the wrap from the bottom of the box to the top was a pop → flakes fade in over the top 8 % of the box and out over the bottom 6 %
//     (the box's bottom sits below the ground anyway);
//   · far flakes smaller than a pixel twinkled as they crossed pixel centres → a flake is never drawn under 1.8 px; below that its
//     brightness is scaled by its true area instead (a steady faint veil).
//   Additive (order-independent), fogged toward black (so the far veil sinks into the fog instead of glowing).
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { canvasTex, rnd } from "./kit";

const flakeTex = () => canvasTex("c48_flake", 64, 64, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.3, "rgba(255,255,255,0.8)"); g.addColorStop(0.65, "rgba(255,255,255,0.2)"); g.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
});
const VS = `
attribute float aFade; attribute float aSize;
uniform float uScale; uniform float uSize;
varying float vA; varying float vFogD;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float ps = uSize * aSize * uScale / max(0.01, -mv.z);
  float minPx = 1.8;
  vA = aFade * min(1.0, (ps * ps) / (minPx * minPx));
  gl_PointSize = max(ps, minPx);
  vFogD = -mv.z;
  gl_Position = projectionMatrix * mv;
}`;
const FS = `
uniform sampler2D uMap; uniform vec3 uColor; uniform float uOpacity; uniform float uFog;
varying float vA; varying float vFogD;
void main() {
  float t = texture2D(uMap, gl_PointCoord).a;
  float ff = exp(-uFog * uFog * vFogD * vFogD);
  gl_FragColor = vec4(uColor * t * vA * uOpacity * ff, 1.0);
}`;

// box: { c: [x, y, z] centre, s: [sx, sy, sz] size } in the station's local coords; n flakes; fog = the scene's fog density for the veil
export const Snow = ({ f, box = { c: [0, 8, 0], s: [30, 16, 30] }, n = 16000, size = 0.075, opacity = 0.85, fog = 0.012, color = "#DCE8FA", speed = 1, near: nr = [0.35, 0.8] }) => {
  const pts = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute("aFade", new THREE.Float32BufferAttribute(new Float32Array(n), 1));
    const sz = new Float32Array(n); for (let i = 0; i < n; i++) sz[i] = 0.6 + 0.8 * rnd(i * 13 + 4);
    g.setAttribute("aSize", new THREE.Float32BufferAttribute(sz, 1));
    const m = new THREE.ShaderMaterial({
      vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uMap: { value: flakeTex() }, uColor: { value: new THREE.Color(color) }, uOpacity: { value: opacity }, uScale: { value: 960 }, uSize: { value: size }, uFog: { value: fog } },
    });
    const o = new THREE.Points(g, m); o.frustumCulled = false; o.userData.noShadow = true; o.renderOrder = 4;
    return o;
  }, []);
  const { camera, gl } = useThree();
  const v2 = useMemo(() => new THREE.Vector2(), []);
  const place = () => {
    gl.getDrawingBufferSize(v2); pts.material.uniforms.uScale.value = v2.y / 2;
    // the flakes are in the group's local frame; the camera in world: bring the camera into local coords
    pts.updateWorldMatrix(true, false);
    const C = camera.position.clone().applyMatrix4(new THREE.Matrix4().copy(pts.matrixWorld).invert());
    const P = pts.geometry.attributes.position.array, A = pts.geometry.attributes.aFade.array;
    const [cx, cy, cz] = box.c, [sx, sy, sz] = box.s;
    for (let i = 0; i < n; i++) {
      const v = (0.03 + 0.025 * rnd(i * 3 + 1)) * speed;               // fall, metres per frame (0.9–1.65 m/s)
      const y = (((rnd(i * 3 + 2) * sy - v * f) % sy) + sy) % sy;
      const sw = 0.25 + 0.4 * rnd(i * 7 + 5), ph = rnd(i * 5 + 3) * 6.283, fr = 0.02 + 0.025 * rnd(i * 11 + 9);
      const xr = (rnd(i * 3) * sx + 0.01 * f) % sx, x = cx - sx / 2 + xr + sw * Math.sin(f * fr + ph);   // the drift wraps in the box (in a small box it had carried every flake out by f ~300), faded at both sides
      const yy = cy - sy / 2 + y;
      const z = cz - sz / 2 + rnd(i * 3 + 7) * sz + sw * 0.6 * Math.cos(f * fr * 0.8 + ph);
      P[i * 3] = x; P[i * 3 + 1] = yy; P[i * 3 + 2] = z;
      const d = Math.hypot(x - C.x, yy - C.y, z - C.z);
      const near = Math.min(1, Math.max(0, (d - nr[0]) / (nr[1] - nr[0]))), top = Math.min(1, (sy - y) / (0.08 * sy)), bot = Math.min(1, y / (0.06 * sy)) * Math.min(1, xr / (0.08 * sx), (sx - xr) / (0.08 * sx));
      A[i] = near * near * (3 - 2 * near) * top * bot;
    }
    pts.geometry.attributes.position.needsUpdate = true; pts.geometry.attributes.aFade.needsUpdate = true;
  };
  useFrame(place, -2);
  return <primitive object={pts} />;
};
