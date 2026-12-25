// @ts-nocheck
// ★ V49 builder C — "Then come the bills. Disney hasn't said what the movie cost." THE BUDGET DOOR, late at night: low over the carpet, the view pushes toward a
//   locked door while envelopes shoot out from under it, one, then another, then a flood; BUDGET in brass, an empty number plate under it, green light in the
//   keyhole; it goes on into the keyhole until the light fills the picture. The bills' physics: scratchpad/c49_sim.mjs (Rapier), baked in c49_bills.ts.
import React, { useMemo } from "react";
import * as THREE from "three";
import { WIN, wAt } from "./windows";
import { imgStep } from "./cameq_glide";
import { C49Redraw, Air, Spot, sm } from "./c49_kit";
import { canvasTex } from "./kit";
import { DustMotes, Shaft } from "./mx";
import { Hall, KH, GREEN } from "./h50_hall";
import { Bills } from "./h50_bills";
import { useH50, Key } from "./h50_kit";
import { BILLS } from "./c49_bills";

const O = [2000, 0, 400], W0 = WIN().corridor, A = W0.start, E = W0.end, THEN = wAt("Then", A);
const w = (p) => [O[0] + p[0], O[1] + p[1], O[2] + p[2]];
// the push: poses by the camera's distance from the door (joined smoothly over the logarithm of it), travelled at a designed picture speed: slow over the
// carpet while the bills shoot out, faster and faster from "hasn't" on, into the keyhole
const TAB = [   // z, camera x y, aim x y (on the door)
  [2.50, -0.50, 0.60, -0.11, 0.08], [2.20, -0.41, 0.64, -0.05, 0.20], [1.62, -0.22, 0.70, 0.04, 0.50], [1.20, -0.01, 0.76, 0.11, 0.72], [0.80, 0.14, 0.79, 0.19, 0.82],
  [0.48, 0.255, 0.80, 0.265, 0.815], [0.30, 0.310, 0.80, 0.314, 0.803], [0.21, 0.331, 0.80, 0.332, 0.80], [0.150, KH.x, KH.y, KH.x, KH.y],
];
const U = TAB.map((r) => -Math.log(r[0] - KH.z)), SL = [1, 2, 3, 4].map((c) => TAB.map((_, i) => { const a = Math.max(0, i - 1), b = Math.min(TAB.length - 1, i + 1); return (TAB[b][c] - TAB[a][c]) / (U[b] - U[a]); }));
const poseU = (u) => { let i = 0; while (i < U.length - 2 && u > U[i + 1]) i++; const h = U[i + 1] - U[i], t = (u - U[i]) / h, a = 2 * t ** 3 - 3 * t * t + 1, b = t ** 3 - 2 * t * t + t, c = -2 * t ** 3 + 3 * t * t, d = t ** 3 - t * t, v = [1, 2, 3, 4].map((k, j) => a * TAB[i][k] + b * h * SL[j][i] + c * TAB[i + 1][k] + d * h * SL[j][i + 1]); return { pos: w([v[0], v[1], KH.z + Math.exp(-u)]), target: w([v[2], v[3], 0]), fov: 66 }; };
const V0 = 3.2, RISE = [0.31, 0.55];      // px a frame at the start (scaled with the rest); the swell, in fractions of the window
const shots = () => {
  const M = 1600, P = Array.from({ length: M + 1 }, (_, i) => poseU(U[0] + ((U[U.length - 1] - U[0]) * i) / M)), C = [0]; for (let i = 1; i <= M; i++) C.push(C[i - 1] + imgStep(P[i - 1], P[i]));
  const n = E - A + 1, inc = (V1) => Array.from({ length: n }, (_, k) => V0 + (V1 - V0) * sm(((k + 0.5) / n - RISE[0]) / (RISE[1] - RISE[0]))), S = (a) => a.reduce((x, y) => x + y, 0);
  const z0 = S(inc(V0)), V1 = V0 + ((C[M] - z0) / (S(inc(V0 + 1)) - z0)), st = inc(V1), out = []; let L = 0;
  for (let f = A; f <= E + 9; f++) {
    if (f > A) L += st[Math.min(n - 1, f - A - 1)]; let lo = 0, hi = M; const l = Math.min(L, C[M]); while (hi - lo > 1) { const m = (lo + hi) >> 1; C[m] < l ? (lo = m) : (hi = m); }
    const u = U[0] + ((U[U.length - 1] - U[0]) * (lo + (l - C[lo]) / Math.max(1e-9, C[hi] - C[lo]))) / M, k = poseU(u), d = [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
    out.push({ a: f === A ? f : f - 1, b: f, ...(f === A ? { cut: true } : {}), pos: k.pos.map((v, i) => v - d[i]), target: k.target, fov: k.fov, raw: true });
  }
  return out;
};
const bloomT = () => canvasTex("c49_bloom", 512, 512, (c, W) => { const g = c.createRadialGradient(256, 256, 0, 256, 256, 256); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.16, "rgba(255,255,255,0.62)"); g.addColorStop(0.42, "rgba(255,255,255,0.2)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, W, W); });
const Scene = ({ f }) => {
  const A5 = useH50(), t = ((f - THEN) * 98) / (E - THEN), fill = sm((f - (E - 15)) / 14);
  return (
    <group>
      <C49Redraw /><Air on={f > A && f <= E} density={0.05} color="#071F1E" env={0.2} />
      {A5 && <><Hall A={A5} /><Bills A={A5} t={t} /></>}
      <Key p={[-1.1, 2.55, 2.3]} to={[0.05, 0.85, 0.1]} i={30} color="#CFF3E4" angle={0.60} pen={0.9} dist={8} />
      {/* a raking light from high on the left, close to the door's wall: it draws the carving */}
      <Spot p={[-0.72, 2.45, 0.62]} to={[0.08, 0.55, 0]} i={5.5} color="#FFD9A4" angle={0.55} pen={1} dist={4} />
      <Spot p={[-0.35, 2.3, -1.2]} to={[-1.05, 0.5, -2.5]} i={8} color="#DDF3EA" angle={0.62} pen={1} dist={5} />
      <Spot p={[-0.9, 2.5, 2.2]} to={[0.05, 0, 0.75]} i={24} color="#E6FBEF" angle={0.5} pen={1} dist={6} />
      <pointLight position={[-1.25, 1.95, -5.9]} color="#FFB766" intensity={4.2} distance={6} decay={2} />
      {/* the keyhole's light: a halo on the brass, a thin beam with dust in it, and at the end the light that takes the picture */}
      <mesh position={[KH.x, KH.y, 0.0105]} userData={{ noShadow: true }} renderOrder={8}><planeGeometry args={[0.34, 0.34]} /><meshBasicMaterial map={bloomT()} color={GREEN} transparent opacity={0.5} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} fog={false} /></mesh>
      <Shaft position={[KH.x - 0.10, KH.y - 0.13, 0.62]} r0={0.012} r1={0.15} h={1.25} rotation={[-Math.PI / 2 - 0.21, 0, 0.16]} color="#8FE59E" opacity={0.05 * (1 - sm((f - (E - 52)) / 24))} />
      <DustMotes f={f} position={[0.05, 0.75, 0.9]} box={[1.3, 1.1, 1.5]} n={70} size={0.006} color="#BFF5CC" opacity={0.35} />
      {fill > 0 && [0, 1, 2].map((i) => <mesh key={i} position={[KH.x, KH.y, 0.0118 + i * 0.0009]} userData={{ noShadow: true }} renderOrder={9 + i}><planeGeometry args={[0.1 + 1.5 * fill, 0.1 + 1.5 * fill]} /><meshBasicMaterial map={bloomT()} color="#86DF98" transparent opacity={Math.min(1, 1.25 * fill)} depthWrite={false} depthTest={false} toneMapped={false} fog={false} /></mesh>)}
    </group>
  );
};
export const ST = {
  id: "corridor", origin: O, from: A - 8, to: E + 8,
  light: { target: [-0.3, 0.6, 0], shadowBox: 4, keyPos: [-3, 6, 5], keyI: 0.22, keyColor: "#8FD8C4", fillI: 0.42, rim: [3, 4, 5], rimI: 0.12 },
  shots,
  Scene,
  sfx: () => [
    // every envelope of the first five has its slide, on the frame it comes out from under the door; of the flood every third one, softer
    ...BILLS.map((b, i) => ({ b, i })).filter(({ i }) => i < 5 || i % 3 === 2).map(({ b, i }) => ({ s: "n49_env" + (1 + (i % 3)), at: Math.round(THEN + ((b[0] + 1) * (E - THEN)) / 98), vol: i < 5 ? 0.42 : 0.26 })),
    { s: "ee_whoosh_low_fast_whoosh", at: E - 30, dur: 30, vol: 0.12 },                          // the last stretch into the keyhole, low and soft
  ],
};
