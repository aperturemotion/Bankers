// @ts-nocheck
// ★ V49 builder B — THE WALK (AND THE RUN) AS MATHS (no three.js, no files): where a person, its feet and its umbrella are at film frame f. Shared by
//   the drawing (b50_walkers.tsx), the wet floor (b50_floor.tsx) and the offline check (scratchpad/b50_check.ts).
//   A person p = { v: variant key (b50_who.ts), x, z: where it stands at frame p.f0 (default 0), head: heading, 0 = along −z, + = turning to +x (rad),
//     pace: m/s, ph: 0…1 phase of the step at f0, k: body scale, mir: mirrored left ↔ right }
//   or, on a road of your own: { v, path: (f) => ({ x, z, ry, d }), ph, k }: ry = turn about y (the person's own front is +z), d = metres run so far.
//     Without d the legs run at the clip's own speed (natural(v) · k m/s from frame f0): move the path at exactly that speed.
//   The gait runs by DISTANCE: one cycle of legs = stride · k metres of ground. That is why the planted foot cannot slide, at any pace.
import { WALK } from "./b50_data";
export const FPS = 30;
const fr = (x) => x - Math.floor(x);
/** the captured speed of a variant, m/s (body scale 1) */
export const natural = (v) => WALK[v].stride / WALK[v].D;
const paceOf = (p) => p.pace ?? natural(p.v) * (p.k || 1);
export const dist = (p, f) => { if (p.path) { const q = p.path(f); if (q.d !== undefined) return q.d; } return (paceOf(p) * (f - (p.f0 || 0))) / FPS; };
const turns = (p, f) => (p.ph || 0) + dist(p, f) / (WALK[p.v].stride * (p.k || 1));
export const phase = (p, f) => fr(turns(p, f));
/** the person's root on the ground and its turn about y (its own front is +z) */
export const rootAt = (p, f) => { if (p.path) { const q = p.path(f); return { x: q.x, z: q.z, ry: q.ry }; } const d = dist(p, f), h = p.head || 0; return { x: p.x + Math.sin(h) * d, z: p.z - Math.cos(h) * d, ry: Math.PI - h }; };
/** a point of the person's own frame → the ground plan */
export const toStreet = (p, r, q) => { const k = p.k || 1, x = q[0] * k * (p.mir ? -1 : 1), z = q[2] * k, c = Math.cos(r.ry), s = Math.sin(r.ry); return [r.x + c * x + s * z, q[1] * k, r.z - s * x + c * z]; };
const lerpT = (T, ph) => { const n = T.length, u = ph * n, i = Math.floor(u) % n, j = (i + 1) % n, q = u - Math.floor(u); return T[i].map((a, k) => a + (T[j][k] - a) * q); };
/** both feet: [[x, height of the sole, z], [x, y, z]] */
export const feetAt = (p, f) => { const a = lerpT(WALK[p.v].feet, phase(p, f)), r = rootAt(p, f); return [toStreet(p, r, [a[0], a[2], a[1]]), toStreet(p, r, [a[3], a[5], a[4]])]; };
/** the umbrella: { apex, axis }, or null */
export const umbAt = (p, f) => { const U = WALK[p.v].umb; if (!U || !p.umb) return null; const a = lerpT(U, phase(p, f)), r = rootAt(p, f), A = toStreet(p, r, [a[0], a[1], a[2]]), B = toStreet(p, r, [a[0] + a[3], a[1] + a[4], a[2] + a[5]]), k = p.k || 1; return { apex: A, axis: B.map((v, i) => (v - A[i]) / k) }; };
/** the footfalls (heel strikes) of the last n frames: [x, z, age in frames, side, count] */
export const fallsAt = (p, f, n) => { const W = WALK[p.v], out = []; W.strike.forEach((s, side) => { for (let a = 0; a < n; a++) { const u1 = turns(p, f - a) - s, u0 = turns(p, f - a - 1) - s; if (Math.floor(u1) <= Math.floor(u0)) continue; const age = a + (u1 - Math.floor(u1)) / Math.max(1e-6, u1 - u0); if (age >= n) break; const q = feetAt(p, f - age + 0.9)[side]; out.push([q[0], q[2], age, side, Math.floor(u1)]); break; } }); return out; };
export const smooth = (t) => { const x = Math.max(0, Math.min(1, t)); return x * x * x * (x * (x * 6 - 15) + 10); };
const rn = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
/** where the head turns to: [yaw, pitch] in radians. p.look = [[from frame, frames held, yaw (+ = to its right), pitch], …] or, by itself, now and then a slow
 *  look at a sign or a neighbour (p.look = [] : straight ahead) */
export const lookAt = (p, f) => { const sd = p.seed ?? 1; let y = 0.05 * Math.sin(f / 41 + sd * 2.1), x = 0.025 * Math.sin(f / 33 + sd * 1.3); if (p.look) for (const [a, d, yw, pt] of p.look) { const e = smooth((f - a) / 13) * (1 - smooth((f - a - d) / 15)); y += e * yw; x += e * (pt || 0); } else for (let c = Math.floor(f / 120) - 1; c <= Math.floor(f / 120); c++) { const r = rn(sd * 7.3 + c * 3.1); if (r > 0.72) continue; const a = c * 120 + 12 + 60 * rn(sd * 3.7 + c * 5.9), d = 16 + 26 * rn(sd + c), e = smooth((f - a) / 13) * (1 - smooth((f - a - d) / 15)); y += e * (rn(sd * 1.9 + c * 9.7) < 0.5 ? -1 : 1) * (0.30 + 0.38 * rn(sd * 5.1 + c)); x -= e * 0.10 * rn(sd * 2.2 + c * 4.4); } return [y, x]; };
/** the widest the figure gets, for a plan: a circle round the middle of its clothes */
export const bodyR = (p) => { const w = WALK[p.v].wide; return Math.max(w[0], (w[1] - w[2]) / 2) * (p.k || 1); };
