// @ts-nocheck
// ★ V49 build 2, builder G — THE LIFT the camera rides in: the carved marble edge of the top landing (the first picture), the bronze cage's posts and
//   carved beams that pass the lens, and the ground floor's bronze gate, two leaves of scrollwork that slide apart as the cab lands.
import React, { useMemo } from "react";
import * as THREE from "three";
import { rb, boxUV, at, merge, mat4, M, memo, latheS, taper, relief, IVORY, GREENM, BRONZE, BRASS, GILT, sweep, face, carved, Bag, v3 } from "./g50_kit";
import { LIFT, T as clock, poseAt } from "./g50_lay";
const ZG = LIFT.gate, sm = (t) => { const x = Math.max(0, Math.min(1, t)); return x * x * x * (x * (x * 6 - 15) + 10); };
export const SLAB = 11.20;                                 // underside of the top landing
const scroll = (cx, cy, r, turns, a0, dir, r1 = 0.18, z = 0) => { const p = []; for (let i = 0; i <= 26 * turns; i++) { const t = i / (26 * turns), q = r * Math.pow(r1, t), a = a0 + dir * turns * 2 * Math.PI * t; p.push([cx + q * Math.cos(a), cy + q * Math.sin(a), z]); } return p; };
/** one gate leaf, 0.63 × 2.30, hinge side at x = 0, meeting edge at x = w */
const leafG = () => memo("g50gate", () => {
  const w = 0.625, h = 2.26, F = [], G = [], R = [], bar = (x0, y0, x1, y1, r = 0.011) => { const g = new THREE.CylinderGeometry(r, r, Math.hypot(x1 - x0, y1 - y0), 14, 1); g.rotateZ(-Math.atan2(x1 - x0, y1 - y0)); g.translate((x0 + x1) / 2, (y0 + y1) / 2, 0); return boxUV(g); }, cord = (p, r = 0.0088, flat = 1) => { const g = taper(p, (t) => r * (1.12 - 0.42 * t), Math.max(10, Math.round(p.length * 0.65)), 6); if (flat !== 1) g.scale(1, 1, flat); return g; };
  F.push(at(boxUV(rb(0.042, h, 0.040, 0.007)), [0.021, h / 2, 0]), at(boxUV(rb(0.042, h, 0.040, 0.007)), [w - 0.021, h / 2, 0])); for (const [y, t] of [[0.03, 0.06], [0.60, 0.044], [0.90, 0.036], [1.86, 0.036], [h - 0.022, 0.044]]) F.push(at(boxUV(rb(w - 0.06, t, 0.036, 0.007)), [w / 2, y, 0]));
  R.push(carved("frieze", w - 0.075, 0.50, 0.026, { reps: 0.5, nx: 118, ny: 80 }).translate(w / 2, 0.33, 0.002)); F.push(at(boxUV(rb(w - 0.07, 0.51, 0.008, 0.001)), [w / 2, 0.33, -0.004]));
  R.push(at(face(w - 0.08, 0.036, 3, 1), [w / 2, 0.60, 0.0186]), at(face(w - 0.08, 0.032, 3, 1), [w / 2, 1.86, 0.0186]), at(face(w - 0.08, 0.036, 3, 1), [w / 2, h - 0.022, 0.0186]));
  for (const x of [0.021, w - 0.021]) R.push(at(carved("leaf", 0.036, 0.09, 0.008, { nx: 24, ny: 40 }), [x, 0.66, 0.020]), at(carved("leaf", 0.036, 0.09, 0.008, { nx: 24, ny: 40 }), [x, 1.40, 0.020]), at(carved("leaf", 0.036, 0.09, 0.008, { nx: 24, ny: 40 }), [x, 2.12, 0.020]));
  // the band of rings, the lyre of scrolls, the row of spears on top
  for (let i = 0; i < 4; i++) { const cx = 0.042 + ((i + 0.5) * (w - 0.084)) / 4, g = new THREE.TorusGeometry(0.062, 0.0085, 8, 28); G.push(boxUV(g.translate(cx, 0.75, 0))); R.push(at(carved("panel", 0.052, 0.052, 0.012, { nx: 26, ny: 26, wrap: false }), [cx, 0.75, 0.0])); F.push(bar(cx, 0.625, cx, 0.690, 0.007), bar(cx, 0.812, cx, 0.882, 0.007)); }
  const cx = w / 2; for (const s of [-1, 1]) { G.push(cord(scroll(cx + s * 0.128, 1.060, 0.118, 1.45, s > 0 ? Math.PI * 0.98 : 0.02 * Math.PI, -s)), cord(scroll(cx + s * 0.128, 1.685, 0.118, 1.45, s > 0 ? Math.PI * 1.02 : -0.02 * Math.PI, s)), cord([[cx + s * 0.010, 1.055, 0], [cx + s * 0.035, 1.18, 0], [cx + s * 0.115, 1.30, 0], [cx + s * 0.150, 1.375, 0], [cx + s * 0.115, 1.45, 0], [cx + s * 0.035, 1.57, 0], [cx + s * 0.010, 1.69, 0]], 0.0105), cord(scroll(cx + s * 0.205, 1.375, 0.052, 1.3, s > 0 ? Math.PI : 0, s, 0.25), 0.007), cord([[cx + s * 0.232, 0.92, 0], [cx + s * 0.262, 1.10, 0], [cx + s * 0.262, 1.65, 0], [cx + s * 0.232, 1.84, 0]], 0.0065));
    for (const [px, py, r, sc] of [[0.150, 1.20, -0.9, 1], [0.150, 1.55, -2.2, 1], [0.060, 1.30, 0.6, 0.8], [0.060, 1.45, 2.5, 0.8]]) R.push(at(carved("leaf", 0.062 * sc, 0.105 * sc, 0.016, { nx: 34, ny: 40, bend: (x, y, z) => { const t = y / (0.105 * sc) + 0.5, k = Math.sin(Math.PI * Math.min(0.97, 0.12 + 0.85 * t)); return [x * k, y, z * k - 0.05 * t * t * 0.3]; } }), [cx + s * px, py, 0.004], [0, 0, s * r])); }
  R.push(at(carved("panel", 0.12, 0.12, 0.024, { nx: 50, ny: 50, wrap: false, bend: (x, y, z) => { const q = Math.min(1, 0.060 / Math.max(1e-5, Math.hypot(x, y))); return [x * q, y * q, z]; } }), [cx, 1.375, 0.004])); F.push(bar(cx, 0.90, cx, 1.86, 0.0095));
  for (let i = 0; i < 5; i++) { const x = 0.042 + ((i + 0.5) * (w - 0.084)) / 5; F.push(bar(x, 1.87, x, 2.14, 0.0075)); G.push(at(latheS([[0, 0], [0.010, 0.006], [0.017, 0.028], [0.010, 0.060], [0.0, 0.098]], 20, 14), [x, 2.125, 0], [0, 0, 0], [1, 1, 0.6])); for (const s of [-1, 1]) G.push(cord(scroll(x + s * 0.026, 1.945, 0.024, 1.1, s > 0 ? Math.PI : 0, -s, 0.3), 0.0045)); }
  F.push(at(boxUV(rb(0.030, 0.20, 0.012, 0.004)), [w - 0.021, 1.12, 0.026])); G.push(at(latheS([[0, 0], [0.012, 0.004], [0.010, 0.020], [0.020, 0.036], [0.022, 0.048], [0.0, 0.060]], 24, 20), [w - 0.021, 1.12, 0.030], [Math.PI / 2, 0, 0]));
  return { f: merge(F), g: merge(G), r: merge(R) };
});
export const gateOpen = (f) => { const t = clock(); return sm((f - (t.and + 1)) / (t.leaves - 4 - (t.and + 1))); };
const PW_ = 0.628, GB = () => BRASS(0.3);
/** a telescopic gate, as lifts have: two panels a side; the inner one runs twice as far and tucks in behind the outer one */
const Gate = ({ f }) => { const g = leafG(), k = gateOpen(f) * (PW_ + 0.03); return <group position={[LIFT.x, 0.02, ZG]}>{[-1, 1].flatMap((s) => [0, 1].map((o) => <group key={s + "" + o} position={[s * (0.004 + o * PW_ + k * (o ? 1 : 2)) + (s < 0 ? 0 : 0), 0, o ? 0 : -0.075]} scale={[s, 1, 1]}><M g={g.f} m={dbl(GB(), "a")} /><M g={g.g} m={dbl(GILT(), "b")} /><M g={g.r} m={dbl(relief("leaf", "gilt"), "c")} /></group>))}</group>; };
const dbl = (m, k) => memo("g50dbl" + k, () => { const q = m.clone(); q.side = THREE.DoubleSide; return q; });
/** a carved bronze beam across the cage with a hanging leaf and two scroll brackets */
const beam = (add, y) => { const z = LIFT.top; add(BRONZE("#8A5A30"), at(boxUV(rb(1.6, 0.150, 0.075, 0.008)), [0, y, z])); add(relief("guil", "gilt"), at(carved("guil", 1.6, 0.112, 0.014, { reps: 4, nx: 420, ny: 30 }), [0, y, z + 0.036])); for (const s of [-1, 1]) add(relief("bead", "gilt"), at(sweep([[0.036, 0], [0.052, 0.006], [0.052, 0.017], [0.036, 0.024]], -0.8, 0.8, 26, true), [0, y + (s > 0 ? 0.074 : -0.098), z])); };
export const Lift = ({ f }) => <group>
  <Bag k="lift" fill={(add) => {
    // the top landing's edge: line, eggs, beads, the scroll frieze cut in real relief, a leaf moulding, the slab
    const y = SLAB, z = LIFT.top - 0.02; add(BRASS(), sweep([[-0.30, 0], [0.060, 0], [0.060, 0.030], [0.02, 0.034]], -1.6, 1.6).translate(0, y, z)); add(relief("egg", "iv"), at(carved("egg", 1.354, 0.130, 0.022, { fine: true, reps: 11, nx: 420, ny: 30, bend: (x, yy, q) => { const t = yy / 0.13 + 0.5; return [x, yy, q + 0.020 + 0.055 * Math.sin(t * 1.45)]; } }), [0, y + 0.099, z])); add(relief("bead", "gilt"), at(carved("bead", 1.318, 0.032, 0.010, { fine: true, reps: 14, nx: 420, ny: 10 }), [0, y + 0.182, z + 0.078])); add(relief("frieze", "iv", 1.1), at(carved("frieze", 1.50, 0.50, 0.032, { fine: true, reps: 1, u0: 0.5, nx: 270, ny: 90 }), [-0.087, y + 0.452, z + 0.040])); add(relief("bead", "gilt"), at(carved("bead", 1.318, 0.032, 0.010, { fine: true, reps: 14, nx: 420, ny: 10 }), [0, y + 0.722, z + 0.056])); add(relief("leaf", "iv"), at(sweep([[0.05, 0], [0.07, 0.02], [0.13, 0.08], [0.15, 0.10]], -1.6, 1.6, 40, true), [0, y + 0.74, z])); add(IVORY(0.8), at(boxUV(rb(3.2, 1.0, 0.30, 0.006)), [0, y + 0.53, z - 0.112])); add(IVORY(0.8), at(boxUV(rb(3.2, 0.5, 0.60, 0.006)), [0, y + 1.09, z - 0.15]));
    beam(add, 6.86);
    // no head over the gate: the cab sinks in the open, so the gate rises into the picture
  }} />
  <Gate f={f} />
</group>;
