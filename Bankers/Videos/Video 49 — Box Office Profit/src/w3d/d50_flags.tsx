// @ts-nocheck
// ★ V49 build 2, builder D — plain silk pennants on the spires, all in one evening wind (from the left). No emblem on them. Metres; everything from f.
import React, { useMemo } from "react";
import * as THREE from "three";
import { TOPS } from "./d50_castle";
import { MATS } from "./d50_mat";
const COL = ["#C7203E", "#7B3FC4", "#E8A92B"], NX = 16, NY = 4;
const One = ({ f, p, i }) => { const [x, y, z, L, c] = p, H = L * 0.36, g = useMemo(() => { const q = new THREE.PlaneGeometry(1, 1, NX, NY); return q; }, []); const t = f / 30, A = g.attributes.position, N = g.attributes.normal, a0 = 0.42 + 0.10 * Math.sin(t * 0.9 + i * 1.7); const at = (u, v) => { const tail = u > 0.70 ? (u - 0.70) / 0.30 : 0, amp = 0.17 * L * Math.pow(u, 0.8), w = Math.sin(u * 7.2 - t * 7.6 + i * 2.1 + v * 0.9), w2 = 0.35 * Math.sin(u * 12.5 - t * 11.3 + i); const vv = (v - 0.5) * (1 - 0.30 * u); return new THREE.Vector3(u * L * (1 - 0.30 * tail * (1 - Math.abs(v - 0.5) * 2)), vv * H - 0.10 * L * u * u + 0.10 * amp * w2, amp * (w + w2)); };
  for (let j = 0; j <= NY; j++) for (let k = 0; k <= NX; k++) { const n = j * (NX + 1) + k, u = k / NX, v = 1 - j / NY, a = at(u, v), b = at(u + 0.01, v), d = at(u, v + 0.01), nn = b.sub(a).cross(d.sub(a)).normalize(); A.setXYZ(n, a.x, a.y, a.z); N.setXYZ(n, nn.x, nn.y, nn.z); } A.needsUpdate = N.needsUpdate = true; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), L * 2);
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: COL[c], roughness: 0.55, sheen: 0.6, sheenRoughness: 0.4, sheenColor: new THREE.Color("#FFD9C0"), side: THREE.DoubleSide, emissive: COL[c], emissiveIntensity: 0.16 }), []);
  return <group position={[x, y, z]}><mesh position={[0, 0.72, 0]} material={MATS().gold}><cylinderGeometry args={[0.028, 0.04, 1.9, 8]} /></mesh><mesh position={[0, 1.70, 0]} material={MATS().gold}><sphereGeometry args={[0.085, 12, 8]} /></mesh><mesh geometry={g} material={m} position={[0.03, 1.60 - H / 2, 0]} rotation={[0, -a0, 0]} /></group>; };
export const Flags = ({ f }) => <group>{TOPS.map((p, i) => <One key={i} f={f} p={p} i={i} />)}</group>;
