// @ts-nocheck
// ★ V49 HOOK v2 — electric sparks: lamps that burst as the penny passes (short bright streaks on ballistic paths, a flash at the source).
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { rnd, softTex, addM, Add } from "./a49_kit";
import { TM, LAMP, SG, lampFall, sst } from "./a51_lay";
const EV = [   // [frame, place, how many, speed, direction]
  { at: 1, p: [3.55, 7.3, 2.6], n: 40, v: 3.2, d: [0.5, 0.5, 0.6] }, { at: 9, p: [3.55, 5.2, 2.9], n: 34, v: 2.8, d: [0.6, 0.2, 0.7] },
  { at: (lampFall.hit ?? 30) + 1, p: [LAMP.x - 0.3, 4.1, LAMP.z], n: 60, v: 3.6, d: [-0.5, 0.35, 0.5] }, { at: TM.billion, p: [-SG.w / 2 - 0.2, SG.ct.y + 0.9, SG.z], n: 46, v: 5.5, d: [-0.35, 1, 0.5] }, { at: TM.billion + 1, p: [SG.w / 2 + 0.2, SG.ct.y + 0.9, SG.z], n: 46, v: 5.5, d: [0.35, 1, 0.5] },
];
const N = EV.reduce((a, e) => a + e.n, 0);
export const Sparks = ({ f }) => {
  const o = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 12), 3)); const u = new Float32Array(N * 8), ix = []; for (let i = 0; i < N; i++) { u.set([0, 0, 1, 0, 1, 1, 0, 1], i * 8); ix.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); } g.setAttribute("uv", new THREE.BufferAttribute(u, 2)); g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(N * 12), 3)); g.setIndex(ix); const e = new THREE.Mesh(g, addM({ map: softTex(), vertexColors: true })); e.frustumCulled = false; e.renderOrder = 8; e.userData = { noShadow: true }; return { e, g }; }, []);
  const P = o.g.attributes.position.array, C = o.g.attributes.color.array, cam = useThree((s) => s.camera).position; let j = 0;
  for (const [ei, e] of EV.entries()) for (let i = 0; i < e.n; i++, j++) { const r = (k) => rnd(ei * 311 + i * 7.3 + k * 3.7), t = (f - e.at - 2.5 * r(1)) / 30, life = 0.35 + 0.75 * r(2); let a = 0;
    if (t >= 0 && t < life) { const sp = e.v * (0.35 + 0.9 * r(3)), v = [e.d[0] + (r(4) - 0.5) * 1.5, e.d[1] + (r(5) - 0.4) * 1.3, e.d[2] + (r(6) - 0.5) * 1.5].map((x) => x * sp), pos = (T) => { const q = (1 - Math.exp(-1.3 * T)) / 1.3; return [e.p[0] + v[0] * q, e.p[1] + v[1] * q - 4.9 * T * T, e.p[2] + v[2] * q]; }, p = pos(t), b = pos(Math.max(0, t - 0.04)); if (p[1] > -0.12) { const dx = p[0] - b[0], dy = p[1] - b[1], dz = p[2] - b[2], cx = p[0] - cam.x, cy = p[1] - cam.y, cz = p[2] - cam.z; let sx = dy * cz - dz * cy, sy = dz * cx - dx * cz, sz = dx * cy - dy * cx; const l = Math.hypot(sx, sy, sz) || 1, w = 0.0011 * Math.hypot(cx, cy, cz) + 0.006; sx *= w / l; sy *= w / l; sz *= w / l; P.set([b[0] - sx, b[1] - sy, b[2] - sz, b[0] + sx, b[1] + sy, b[2] + sz, p[0] + sx, p[1] + sy, p[2] + sz, p[0] - sx, p[1] - sy, p[2] - sz], j * 12); a = 2.4 * (1 - sst(t, life * 0.45, life)); } }
    if (!a) P.fill(0, j * 12, j * 12 + 12); for (let k = 0; k < 4; k++) { C[j * 12 + k * 3] = a; C[j * 12 + k * 3 + 1] = a * 0.66; C[j * 12 + k * 3 + 2] = a * 0.28; } }
  o.g.attributes.position.needsUpdate = o.g.attributes.color.needsUpdate = true;
  return <><primitive object={o.e} />{EV.map((e, i) => { const t = f - e.at; return t < 0 || t > 12 ? null : <Add key={i} p={e.p} s={[3.4, 3.4, 1]} map={softTex()} color="#FFC070" o={0.9 * Math.exp(-t / 3.4)} order={8} />; })}</>;
};
