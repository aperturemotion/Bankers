// @ts-nocheck
// ★ V49 builder G — THE RUNNING TRACK: eight terracotta lanes and the bend, edging, infield, verge, the low stand, fence, floodlights, hurdles
//   (set out and nested), a coach's bench with a kit bag, trees and hazy hills. Everything is a thing found beside a real track.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { T, TN, TP, S, rb, cyl, tube, at, merge, mat4, M, Inst, Blob, say, boxes, boxUV, lathe } from "./c48_kit";
import { memo } from "./c48r_kit";
import { trackMat, grassMat, ribbon, Flat, Blades, Trees, Hills, bar, ALU, DARKST, paint, concrete, TB, Z1, onTrack } from "./g49_kit";
import { STALL } from "./g49_lay";
const K = [-1, 1];
const inStall = (x, z) => { const c = Math.cos(STALL.ry), s = Math.sin(STALL.ry), dx = x - STALL.p[0], dz = z - STALL.p[2], u = dx * c - dz * s, w = dx * s + dz * c; return Math.abs(u) < 1.0 && w > -0.85 && w < 0.62; };

const Grounds = ({ f }) => {
  const g = useMemo(() => ({
    track: ribbon(-7.99, 1.95, -22, 150, 8, 2, 0), out: ribbon(2.07, 130, -40, 150, 30, 4, -0.035), inn: ribbon(-44.3, -8.06, -40, 150, 16, 4, -0.035),
    kerbR: merge([ribbon(1.95, 2.07, -22, 150, 1, 2, 0.014), ...[1.95, 2.07].map((o, i) => { const q = ribbon(o, o + 0.0001, -22, 150, 1, 2, 0), p = q.attributes.position, n = q.attributes.normal; for (let k = 0; k < p.count; k++) { p.setY(k, k % 2 ? 0.014 : -0.05); n.setXYZ(k, i ? 1 : -1, 0, 0); } return q; })]),
  }), []);
  const kerb = useMemo(() => { const l = []; for (let s = -20; s < 118; s += 2) { const [x0, z0] = onTrack(-8.02, s), [x1, z1] = onTrack(-8.02, s + 1.985); l.push(at(rb(0.055, 0.052, Math.hypot(x1 - x0, z1 - z0), 0.012), [(x0 + x1) / 2, 0.026, (z0 + z1) / 2], [0, Math.atan2(x1 - x0, z1 - z0), 0])); } return merge(l); }, []);
  const tufts = useMemo(() => { const l = [], add = (n, x0, x1, z0, z1, h, sd) => { for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * rnd(i * 2.17 + sd), z = z0 + (z1 - z0) * rnd(i * 3.71 + sd); if (!inStall(x, z)) l.push([x, z, h * (0.75 + 0.6 * rnd(i * 5.9 + sd))]); } }; add(9500, 2.10, 6.4, -1.5, 6.4, 0.9, 1); add(5200, 2.10, 9.4, -14, -1.5, 1.25, 2); add(900, 2.08, 2.22, -34, 6.4, 1.1, 3); add(3000, 2.1, 9.4, -34, -14, 2.0, 4); add(1500, -11.5, -8.1, -60, -26, 2.2, 5); return l; }, []);
  const cement = concrete(0.8);
  return <group><Flat g={g.track} m={trackMat()} /><Flat g={g.out} m={grassMat()} /><Flat g={g.inn} m={grassMat()} /><Flat g={g.kerbR} m={cement} /><M g={kerb} m={paint("#ECEDEA")} /><Blades list={tufts} f={f} /></group>;
};

// ── the low stand: five concrete steps with timber benches on steel brackets, stairs with a yellow nosing, rails, a back screen ───────────
const STAND = { x: 9.6, z0: -70, z1: 5, run: 0.86, rise: 0.36, y0: 0.72, n: 5 };
const Stand = () => {
  const { x, z0, z1, run, rise, y0, n } = STAND, L = z1 - z0, zc = (z0 + z1) / 2;
  const g = useMemo(() => {
    const step = [], slat = [], brk = [], rail = [], st = [], nose = [], post = [], bays = [z1 - 9, z1 - 25, z1 - 41, z1 - 57];
    for (let i = 0; i < n; i++) step.push([x + (i + 0.5) * run, (y0 + i * rise) / 2, zc, run, y0 + i * rise, L]);
    step.push([x + n * run + 0.15, (y0 + n * rise + 0.75) / 2, zc, 0.3, y0 + n * rise + 0.75, L]);
    const segs = []; let b = z1; for (const s of bays) { segs.push([b, s + 0.65]); b = s - 0.65; } segs.push([b, z0]);
    for (let i = 0; i < n; i++) { const y = y0 + i * rise, X = x + i * run + 0.34; for (const [a, c] of segs) { const l = a - c - 0.06, m = (a + c) / 2; for (const o of [0, 0.155]) slat.push(at(rb(0.135, 0.036, l, 0.006), [X + o, y + 0.43, m])); for (let q = 0; q <= Math.floor(l / 1.6); q++) { const z = a - 0.25 - q * 1.6; if (z < c + 0.1) break; brk.push(at(rb(0.05, 0.40, 0.05, 0.004), [X + 0.08, y + 0.2, z]), at(rb(0.31, 0.03, 0.05, 0.004), [X + 0.08, y + 0.405, z]), at(rb(0.16, 0.012, 0.14, 0.003), [X + 0.08, y + 0.007, z])); } }
      for (const s of bays) { st.push([x + (i + 0.25) * run, y0 + i * rise + rise / 4 - 0.0, s, run * 0.5, rise / 2, 1.2]); nose.push(at(rb(0.055, 0.008, 1.2, 0.002), [x + i * run + 0.03, y + 0.005, s])); } }
    for (const [a, c] of segs) { const X = x + 0.06; for (const y of [0.52, 1.02]) rail.push(bar([X, y0 + y, a - 0.06], [X, y0 + y, c + 0.06], 0.021, 10)); for (let q = 0; q <= Math.round((a - c) / 2); q++) { const z = a - 0.06 - ((a - c - 0.12) * q) / Math.round((a - c) / 2); rail.push(bar([X, y0, z], [X, y0 + 1.02, z], 0.021, 10)); } }
    for (const s of bays) for (const k of K) rail.push(tube([[x + 0.05, y0 + 0.95, s + k * 0.62], [x + n * run - 0.1, y0 + (n - 0.1) * rise + 0.95, s + k * 0.62]], 0.021, 4, 10), bar([x + 0.9, y0 + rise, s + k * 0.62], [x + 0.9, y0 + rise * 0.95 + 0.98, s + k * 0.62], 0.02), bar([x + 3.0, y0 + 3 * rise, s + k * 0.62], [x + 3.0, y0 + 3.4 * rise + 0.98, s + k * 0.62], 0.02));
    for (let z = z1; z >= z0; z -= 3) post.push(bar([x + n * run + 0.15, y0 + n * rise + 0.7, z], [x + n * run + 0.15, y0 + n * rise + 2.35, z], 0.03)); for (const y of [0.85, 1.6, 2.32]) post.push(bar([x + n * run + 0.15, y0 + n * rise + y, z0], [x + n * run + 0.15, y0 + n * rise + y, z1], 0.022));
    return { step: boxes(step), st: boxes(st), slat: merge(slat), brk: merge(brk), rail: merge(rail), nose: merge(nose), post: merge(post) };
  }, []);
  const fas = canvasTex("g49_fascia", 4096, 128, (c, w, h) => { c.fillStyle = "#23508F"; c.fillRect(0, 0, w, h); c.fillStyle = "#F2EFE6"; c.fillRect(0, 0, w, 9); c.fillRect(0, h - 9, w, 9); for (const [i, t] of ["STAND A", "HOME STRAIGHT", "STAND B", "HOME STRAIGHT"].entries()) say(c, t, 512 + i * 1024, 90, 76, { w: 800, color: "#F2EFE6", track: 8 }); });
  const con = concrete(2.2), wood = T("wood_floor", 1.6, { color: "#E9C79C", rough: 0.9, k: "g49" });
  return <group><M g={g.step} m={con} /><M g={g.st} m={con} /><M g={g.slat} m={wood} /><M g={g.brk} m={DARKST()} /><M g={g.rail} m={paint("#2C5C9F")} /><M g={g.nose} m={paint("#E2B23A")} /><M g={g.post} m={paint("#3B4E68")} />
    <mesh position={[x - 0.012, 0.36, zc]} rotation={[0, -Math.PI / 2, 0]} material={memo("g49_fasM", () => { const t = fas.clone(); t.wrapS = THREE.RepeatWrapping; t.repeat.set(L / 23, 1); t.needsUpdate = true; const m = TN("painted_plaster_wall", 1.5, "#FFFFFF", { rough: 0.9, ns: 0.6, k: "g49fas" }); m.map = t; m.needsUpdate = true; return m; })}><planeGeometry args={[L, 0.72]} /></mesh>
  </group>;
};
const Fence = () => { const g = useMemo(() => { const l = []; for (let z = 5; z > -66; z -= 2.2) l.push(at(rb(0.09, 1.12, 0.09, 0.01), [8.3, 0.52, z]), at(rb(0.11, 0.025, 0.11, 0.006), [8.3, 1.09, z])); for (const y of [0.42, 0.92]) l.push(at(rb(0.035, 0.11, 71.4, 0.006), [8.24, y, -30.5])); return merge(l); }, []); return <M g={g} m={TN("white_planks_clean", 0.7, "#EFEBE2", { rough: 0.85, ns: 0.6 })} />; };

// ── floodlight masts ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Masts = () => { const g = useMemo(() => { const st = [], hd = [], gl = []; for (const [x, z, r] of [[-46, -58, 2.2], [13, -104, -2.6]]) { st.push(at(cyl(0.11, 0.20, 17, 16), [x, 8.45, z]), at(cyl(0.34, 0.34, 0.06, 20), [x, 0.0, z])); const R = (p, q) => at(q, [x + p[0] * Math.cos(r) + p[2] * Math.sin(r), p[1], z - p[0] * Math.sin(r) + p[2] * Math.cos(r)], [0, r, 0]); for (const y of [15.6, 16.7]) st.push(R([0, y, 0.18], rb(3.4, 0.08, 0.08, 0.01))); for (let i = 0; i < 4; i++) for (const y of [15.6, 16.7]) { hd.push(R([(i - 1.5) * 0.85, y + 0.02, 0.34], at(rb(0.62, 0.5, 0.2, 0.05), [0, 0, 0], [0.42, 0, 0]))); gl.push(R([(i - 1.5) * 0.85, y - 0.03, 0.452], at(rb(0.54, 0.42, 0.02, 0.01), [0, 0, 0], [0.42, 0, 0]))); } } return { st: merge(st), hd: merge(hd), gl: merge(gl) }; }, []); return <group><M g={g.st} m={ALU()} /><M g={g.hd} m={DARKST()} /><M g={g.gl} m={S("#DCE6F0", 0.12, 0.3)} /></group>; };

// ── hurdles: a striped board on two uprights with long feet; they nest into each other when put away ──────────────────────────────────────
const hBoard = () => canvasTex("g49_hurdle", 1024, 64, (c, w, h) => { c.fillStyle = "#F4F1E8"; c.fillRect(0, 0, w, h); c.fillStyle = "#1F4E96"; for (const x of [0, w - 190]) c.fillRect(x, 0, 190, h); c.fillRect(w / 2 - 60, 0, 120, h); for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(120,95,70,${0.16 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h, 2 + 16 * rnd(i * 7), 1.5); } });
const hurdleG = () => memo("g49_hurdleG", () => ({ tube: merge([...K.flatMap((k) => [bar([k * 0.52, 0.03, 0], [k * 0.52, 0.98, 0], 0.016, 10), at(rb(0.04, 0.03, 0.68, 0.01), [k * 0.52, 0.02, 0.32]), bar([k * 0.52, 0.05, 0.34], [k * 0.52, 0.42, 0.01], 0.008, 8)]), bar([-0.52, 0.34, 0], [0.52, 0.34, 0], 0.013)]), wt: merge(K.map((k) => at(rb(0.06, 0.05, 0.13, 0.012), [k * 0.52, 0.048, 0.56]))), board: (() => { const g = new THREE.BoxGeometry(1.18, 0.07, 0.024); g.translate(0, 0.985, 0.022); return g; })() }));
const Hurdles = () => {
  const L = useMemo(() => { const l = []; for (const [z, lanes] of [[-29, [0, 1, 2, 3, 4]], [-38, [0, 1, 2, 3, 4, 7]], [-47, [0, 1, 2, 3, 4, 7]]]) for (const i of lanes) l.push(mat4([-7.32 + i * 1.22, 0.004, z], [0, Math.PI + 0.03 * (rnd(i + z) - 0.5), 0])); for (let i = 0; i < 9; i++) l.push(mat4([3.75 + 0.012 * rnd(i), -0.02, -14.2 - i * 0.135], [0, 0.10, 0])); for (let i = 0; i < 7; i++) l.push(mat4([-4.3 + 0.01 * rnd(i), 0.004, -17.4 - i * 0.135], [0, -0.14, 0])); return l; }, []), g = hurdleG();
  return <group><Inst g={g.tube} m={ALU()} list={L} /><Inst g={g.wt} m={DARKST()} list={L} /><Inst g={g.board} m={TP(hBoard(), "painted_plaster_wall", 0.8, { rough: 0.6, ns: 0.2, env: 0.8 })} list={L} /></group>;
};

// ── the coach's things on the verge: a plank bench, a kit bag, a folded towel, two bottles, a stack of cones ─────────────────────────────
const Bench = () => {
  const g = useMemo(() => ({ slats: merge([0, 1, 2].map((i) => at(rb(1.5, 0.04, 0.115, 0.008), [0, 0.45, -0.13 + i * 0.13]))), legs: merge(K.flatMap((k) => [bar([k * 0.6, 0, -0.16], [k * 0.6, 0.42, -0.10], 0.018), bar([k * 0.6, 0, 0.16], [k * 0.6, 0.42, 0.10], 0.018), bar([k * 0.6, 0.42, -0.19], [k * 0.6, 0.42, 0.19], 0.018)])),
    bag: (() => { const q = new THREE.CapsuleGeometry(0.15, 0.34, 10, 28); q.rotateZ(Math.PI / 2); const p = q.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setY(i, y * (y < 0 ? 0.82 : 0.94 - 0.10 * Math.cos(x * 7)) + 0.006 * Math.sin(x * 38)); } q.computeVertexNormals(); return boxUV(q); })(),
    trim: merge([...K.map((k) => tube([[k * 0.12, -0.10, 0.125], [k * 0.12, 0.06, 0.14], [k * 0.09, 0.17, 0.09], [0, 0.235, 0.03 * k], [-k * 0.02, 0.24, 0]], 0.0085, 24, 6)), at(rb(0.40, 0.006, 0.014, 0.002), [0, 0.142, 0])]),
    towel: merge([0, 1, 2].map((i) => at(rb(0.34 - i * 0.006, 0.018, 0.24, 0.008), [0, 0.009 + i * 0.0185, 0]))), bot: lathe([[0, 0], [0.034, 0], [0.036, 0.01], [0.036, 0.13], [0.030, 0.15], [0.014, 0.165], [0.014, 0.18], [0, 0.18]], 28), cap: cyl(0.017, 0.017, 0.022, 20),
    cone: lathe([[0.012, 0.05], [0.02, 0.052], [0.085, 0.006], [0.095, 0.004], [0.095, 0], [0.080, 0.0], [0.014, 0.045]], 32) }), []);
  return <group position={[3.7, -0.035, -9.2]} rotation={[0, -0.35, 0]}><M g={g.slats} m={T("wood_floor", 1.2, { color: "#E3B98A", rough: 0.85, k: "g49b" })} /><M g={g.legs} m={DARKST()} />
    <group position={[-0.34, 0.60, 0]} rotation={[0, 0.12, 0]}><M g={g.bag} m={TN("fabric_pattern_07", 0.12, "#24549B", { rough: 0.9, ns: 0.9 })} /><M g={g.trim} m={TN("rough_linen", 0.05, "#E9E6DD", { rough: 0.9 })} /></group>
    <M g={g.towel} m={TN("curly_teddy_natural", 0.14, "#F1ECE1", { rough: 1, ns: 0.7 })} p={[0.24, 0.471, 0]} r={[0, 0.2, 0]} />{[[0.54, "#3E7CC2"], [0.64, "#E8E6DF"]].map(([x, c], i) => <group key={i} position={[x, 0.471, 0.03 - i * 0.07]}><M g={g.bot} m={S(c, 0.35)} /><M g={g.cap} m={S("#1E2B3C", 0.5)} p={[0, 0.186, 0]} /></group>)}
    <Inst g={g.cone} m={S("#E9772B", 0.6)} list={Array.from({ length: 9 }, (_, i) => mat4([1.15 + 0.004 * rnd(i), 0.012 + i * 0.017, 0.1], [0.02 * (rnd(i * 3) - 0.5), i, 0]))} /></group>;
};
const TREES = (() => { const l = []; for (let i = 0; i < 17; i++) l.push([18.5 + 5.5 * rnd(i * 3 + 1), -78 + i * 5.1 + 2 * rnd(i), 8 + 5 * rnd(i * 7), 6 * rnd(i * 5)]); for (let i = 0; i < 9; i++) l.push([27 + 8 * rnd(i * 13), -74 + i * 9, 11 + 5 * rnd(i * 17), 6 * rnd(i * 19)]); for (let i = 0; i < 26; i++) l.push([-52 + i * 3.1 + 4 * rnd(i * 11), -121 - 14 * rnd(i * 23) - 8 * (i % 2), 8 + 8 * rnd(i * 29), 6 * rnd(i * 31)]);
  // shrubs along the foot of the trees (the same crowns, sunk to the ground)
  for (let i = 0; i < 40; i++) { const h = 4.6 + 2.6 * rnd(i * 37); l.push([-54 + i * 2.15 + 1.2 * rnd(i * 41), -117.5 - 3 * rnd(i * 43), h, 6 * rnd(i * 47), -0.36 * h]); } for (let i = 0; i < 22; i++) { const h = 5 + 2.4 * rnd(i * 53); l.push([16.4 + 1.6 * rnd(i * 59), -80 + i * 4.0, h, 6 * rnd(i * 61), -0.36 * h]); } return l; })();
export const Place = ({ f }) => <group><Grounds f={f} /><Stand /><Fence /><Masts /><Hurdles /><Bench /><Trees list={TREES} /><Hills /></group>;
