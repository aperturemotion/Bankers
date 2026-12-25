// @ts-nocheck
// ★ V49 build 2, builder D — "That leaves Disney with roughly $540 million."
import React from "react";
import * as THREE from "three";
import { WIN, wAt } from "./windows";
import { imgStep } from "./cameq_glide";
import { K, U, LANT, NOMIRROR, Air, ContactShade, Redraw } from "./d50_mat";
import { Castle } from "./d50_castle";
import { Sky, Lake, Bridge, Park, LAMPS, BR } from "./d50_park";
import { Film } from "./d50_film";
import { Fire, Halos } from "./d50_fire";
import { Flags } from "./d50_flags";
import { Guests } from "./d50_guests";

const O = [2000, 0, 0], W0 = WIN().castle, A = W0.start, E = W0.end, LAND = wAt("$540 million.", A);
const w = (p) => [O[0] + p[0] * K, O[1] + p[1] * K, O[2] + p[2] * K];
const sm = (t) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };
// ── camera: poses in castle metres, one path, a designed picture speed ────────────────────────────────────────────────────────────────────
export const KEYS = [
  { pos: [-10.0, 5.4, 41.0], target: [0.2, 12.2, 0], fov: 52 },
  { pos: [-5.4, 5.9, 32.4], target: [0.1, 11.2, 0], fov: 52 },
  { pos: [-1.7, 6.3, 23.5], target: [0, 10.2, 0], fov: 52 },   // ← here when the banner is home
  { pos: [-0.6, 6.0, 19.6], target: [0, 9.2, 0], fov: 52 },
  { pos: [0, 5.1, 12.8], target: [0, 6.8, 0], fov: 52 },
  { pos: [0, 4.0, 7.3], target: [0, 4.25, -4], fov: 52 },
];
/** one path through the poses at a designed picture speed: an even drift in, a slow hold while the figure is read, then one long swell through the gate */
const shots = (() => { let s = null; return () => (s ??= (() => { const V = KEYS.map((k) => [...w(k.pos), ...w(k.target), k.fov]), n = V.length, P = (v) => ({ pos: v.slice(0, 3), target: v.slice(3, 6), fov: v[6] }), T = [0]; for (let i = 1; i < n; i++) T.push(T[i - 1] + Math.sqrt(imgStep(P(V[i - 1]), P(V[i]))));
  const sl = V[0].map((_, j) => V.map((_, k) => { const a = Math.max(0, k - 1), b = Math.min(n - 1, k + 1); return (V[b][j] - V[a][j]) / (T[b] - T[a]); })), at = (u) => { let i = 0; while (i < n - 2 && u > T[i + 1]) i++; const h = T[i + 1] - T[i], t = (u - T[i]) / h, a = 2 * t ** 3 - 3 * t * t + 1, b = t ** 3 - 2 * t * t + t, c = -2 * t ** 3 + 3 * t * t, d = t ** 3 - t * t; return P(V[0].map((_, j) => a * V[i][j] + b * h * sl[j][i] + c * V[i + 1][j] + d * h * sl[j][i + 1])); };
  const M = 2400, C = [0]; let q = at(0); for (let i = 1; i <= M; i++) { const r = at((T[n - 1] * i) / M); C.push(C[i - 1] + imgStep(q, r)); q = r; } const len = (u) => C[Math.round((u / T[n - 1]) * M)], pose = (l) => { let lo = 0, hi = M; if (l >= C[M]) return at(T[n - 1]); while (hi - lo > 1) { const m = (lo + hi) >> 1; C[m] < l ? (lo = m) : (hi = m); } return at((T[n - 1] * (lo + (l - C[lo]) / Math.max(1e-9, C[hi] - C[lo]))) / M); };
  const F1 = LAND, F2 = E + 1, HOLD = 9.5, z0 = LAND + 0.02 * (E - LAND), z1 = LAND + 0.70 * (E - LAND), hump = (x) => (x < F1 ? Math.sin((Math.PI * (x - A)) / (F1 - A)) ** 2 : 0), ramp = (x) => sm((x - z0) / (z1 - z0)); let h1 = 0, r2 = 0; for (let f = A; f < F1; f++) h1 += hump(f + 0.5); for (let f = F1; f < F2; f++) r2 += ramp(f + 0.5);
  const k1 = (len(T[2]) - HOLD * (F1 - A)) / h1, k2 = (C[M] - len(T[2]) - HOLD * (F2 - F1)) / r2, out = []; let L = 0; if (typeof process !== "undefined" && process.env?.D50) console.log("in", len(T[2]).toFixed(0), "px, peak", (HOLD + k1).toFixed(1), "; out", (C[M] - len(T[2])).toFixed(0), "px, peak", (HOLD + k2).toFixed(1));
  for (let f = A; f <= E + 9; f++) { if (f > A) { const x = f - 0.5; L += HOLD + k1 * hump(x) + (x >= F1 ? k2 * ramp(x) : 0); } const k = pose(Math.min(L, C[M])), d = [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)]; out.push({ a: f === A ? f : f - 1, b: f, ...(f === A ? { cut: true } : {}), pos: k.pos.map((v, i) => v - d[i]), target: k.target, fov: k.fov, raw: true }); }
  return out; })()); })();
const FOGC = "#C48DB2", FOGD = 0.021;
export const HOME = LAND + 2;
const LAKE = A + 22;   // later the water has left the bottom of the picture: no mirror is drawn
const PINK = ["#FFC4DC", "#FF5E9E"], VIO = ["#E4CCFF", "#9A5CFF"], WHT = ["#FFFFFF", "#FFC890"], GLD = ["#FFF0C0", "#FFA42E"];
const BURSTS = [   // low round the towers, never over the top of the castle
  { at: A - 11, p: [-14, 40, -42], R: 8.5, n: 210, c: PINK, life: 1.35, sag: 1.6 }, { at: A - 3, p: [13.5, 38.5, -42], R: 9.0, n: 220, c: VIO, life: 1.4, sag: 1.6 }, { at: A + 8, p: [-8.5, 45, -46], R: 7.5, n: 190, c: WHT, life: 1.3, sag: 1.5 }, { at: A + 17, p: [17, 37, -40], R: 8.0, n: 200, c: PINK, life: 1.3, sag: 1.6 },
  { at: LAND - 14, p: [18.5, 39, -38], R: 9.0, n: 240, c: GLD, life: 1.6, sag: 2.0 }, { at: LAND - 10, p: [-15, 43, -40], R: 9.0, n: 240, c: GLD, life: 1.6, sag: 2.0 },
  { at: LAND - 3, p: [-6.0, 19.4, 3.2], R: 3.6, n: 120, g: 0.42, on: 2.6, c: GLD, life: 1.25, sag: 2.6 }, { at: LAND + 1, p: [6.1, 18.8, 3.4], R: 3.7, n: 120, g: 0.42, on: 2.6, c: GLD, life: 1.25, sag: 2.6 },   // two before the towers, left and right of the banner
];
/** the fireworks' light on the stone: rises in 4 frames, dies away slowly */
const flash = (f) => { const c = new THREE.Color(0, 0, 0), env = (t) => (t <= 0 ? 0 : Math.min(1, t / 4) * Math.exp(-t / 14)); BURSTS.forEach((b) => c.add(new THREE.Color(b.c[1]).multiplyScalar(0.13 * env(f - b.at)))); return c.add(new THREE.Color("#FF9A24").multiplyScalar(0.26 * sm((f - LAND + 1) / 7) * (1 - sm((f - LAND - 26) / 16)))); };
const camM = (f) => { const l = shots(), k = l[Math.max(0, Math.min(l.length - 1, f - A))]; return [0, 1, 2].map((i) => (k.pos[i] - O[i]) / K); };
const Scene = ({ f }) => { const on = f > A && f <= E; U.uF.value = f; U.uFlash.value.copy(flash(f)); U.uLit.value = 1.0 * sm((f - A + 14) / 44);
  return (
    <group>
      <Redraw /><Air on={on} color={FOGC} density={FOGD} /><ContactShade on={on} />
      <group scale={[K, K, K]}><Sky /><Lake f={f} on={on && f <= LAKE} fog={FOGC} density={FOGD} /><Castle /><Flags f={f} /><Bridge /><Park /><group ref={(g) => g && NOMIRROR.add(g)}><Guests f={f} /></group>
        <Film f={f} a={A} land={HOME} /><Fire f={f} bursts={BURSTS} cam={camM(f)} />
        <Halos cam={camM(f)} list={[...LANT.map((p, i) => ({ p, s: 4.6, f: 0.3, c: "#FF6A34", o: (i ? 0.30 : 0.42) * sm((f - A + 12) / 34) })), ...LAMPS.flatMap((z) => [-1, 1].map((q) => ({ p: [q * (BR.w + 0.3), 4.08, z + 4], s: 5.2, f: 0.5, c: "#FF5E30", o: 0.42 * sm((f - A + 12) / 34) })))]} />
      </group>
    </group>
  ); };
export const ST = {
  id: "castle", origin: O, from: A - 8, to: E + 8,
  light: { target: [0, 2.2, 0], shadowBox: 7.5, keyPos: [-13, 9.5, 9], keyI: 3.3, keyColor: "#FFC596", fillI: 0.80, rim: [9, 5, -10], rimI: 0.9 },
  shots, Scene, sfx: () => [
    { s: "n49_strip", at: A + 1, dur: LAND - A - 6, vol: 0.30 },           // the film running through the air
    { s: "ov_paper_flutter", at: A + 2, dur: 26, vol: 0.12 },              // its loose end flutters past the lens
    { s: "n49_canvas", at: HOME - 9, dur: 34, vol: 0.42 },                 // the banner drops off the roller and settles
    { s: "ee_whoosh_low_fast_whoosh", at: E - 33, dur: 33, vol: 0.12 },    // the last stretch into the gate, low and soft
  ],
};
