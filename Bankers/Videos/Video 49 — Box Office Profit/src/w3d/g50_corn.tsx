// @ts-nocheck
// ★ V49 build 2, builder G — THE POPCORN COLUMN: the film's ticket sales as popcorn behind glass, 4.32 m high at 4 m a billion ($1.08B). Glass drum with
//   bronze bands on a carved plinth, a leafy rim, a real heap of burst kernels on top (its crown is the figure's height), and the brass plate SOLD $1.08B.
import React, { useMemo } from "react";
import * as THREE from "three";
import { sd, sdfGeo } from "./c48_kit";
import { TN, S, PH, rb, boxUV, at, merge, mat4, M, Inst, memo, latheS, rnd, v3, own, relief, IVORY, GREENM, BRONZE, BRASS, GILT, carved, words, sweep, Bag, canvasTex } from "./g50_kit";
import { COL, Y, T as clock } from "./g50_lay";
import { Drape } from "./g50_drape";
const R = COL.r, RIM = 4.04;

// ── one burst kernel: a hull with lobes blown out of it, wrinkled; about 5 cm at size 1 (four shapes) ───────────────────────────────────────
export const kernelG = (v) => memo("g50ker" + v, () => {
  const q = (i) => rnd(v * 97 + i * 13.7), L = [[[0, 0, 0], 0.0115]], n = 7 + (v % 3); for (let i = 0; i < n; i++) { const y = 1 - (2 * (i + 0.5)) / n, a = i * 2.4 + q(i) * 1.1, s = Math.sqrt(1 - y * y), d = 0.0115 + 0.0045 * q(i + 20); L.push([[d * s * Math.cos(a), d * y * 0.85, d * s * Math.sin(a)], 0.0066 + 0.0052 * q(i + 40)]); }
  const w = (p, k, o) => Math.sin(p[0] * k + o) * Math.sin(p[1] * k * 1.13 + o * 2) * Math.sin(p[2] * k * 0.91 + o * 3);
  const g = sdfGeo((p) => { const z = [p[0] + 0.0026 * w(p, 260, 1 + v), p[1] + 0.0026 * w(p, 290, 2 + v), p[2] + 0.0026 * w(p, 270, 3 + v)]; let d = 1; for (const [c, r] of L) { const e = Math.hypot(z[0] - c[0], z[1] - c[1], z[2] - c[2]) - r; d = sd.smin(d, e, 0.0032); } return d; }, [-0.027, -0.027, -0.027], [0.027, 0.027, 0.027], 0.0086);
  const p = g.attributes.position, C = []; for (let i = 0; i < p.count; i++) { const l = Math.hypot(p.getX(i), p.getY(i), p.getZ(i)), t = Math.min(1, Math.max(0, (l - 0.0105) / 0.010)), h = v % 2 === 0 && p.getY(i) < -0.010 && Math.hypot(p.getX(i), p.getZ(i)) < 0.009 ? 1 : 0; C.push((0.86 + 0.14 * t) * (1 - 0.45 * h), (0.60 + 0.34 * t) * (1 - 0.65 * h), (0.30 + 0.48 * t) * (1 - 0.85 * h)); }
  g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); return g;
});
export const cornM = () => memo("g50kerM", () => { const m = TN("white_plaster_02", 0.05, "#FFFFFF", { rough: 0.85, ns: 0.8, env: 0.55, k: "g50k" }).clone(); m.vertexColors = true; m.color.setRGB(1.32, 1.22, 1.02); m.emissive = new THREE.Color("#FFD27A"); m.emissiveIntensity = 0.07; return m; });
/** kernels on a heap: list of [x, y, z, size, seed] */
export const Kernels = ({ list }) => { const S4 = useMemo(() => [0, 1, 2, 3].map((v) => { const l = list.filter((_, i) => i % 4 === v); return { v, m: l.map(([x, y, z, s, q]) => mat4([x, y, z], [rnd(q) * 6.28, rnd(q * 3) * 6.28, rnd(q * 7) * 6.28], [s, s * (0.9 + 0.2 * rnd(q * 5)), s])), c: l.map(([, , , , q]) => { const t = rnd(q * 11), k = 0.90 + 0.16 * rnd(q * 17); return new THREE.Color(k, k * (1 - 0.10 * t), k * (1 - 0.34 * t)); }) }; }), []); return <group>{S4.map((s) => <Inst key={s.v} g={kernelG(s.v)} m={cornM()} list={s.m} colors={s.c} />)}</group>; };
export const heapY = (r) => RIM - 0.045 + 0.300 * Math.pow(Math.max(0, 1 - Math.pow(r / (R + 0.02), 2)), 0.85);
const heap = () => { const o = []; let n = 0; const st = 0.066; for (let i = -18; i <= 18; i++) for (let j = -18; j <= 18; j++) { const x = (i + 0.5 * (j & 1)) * st + 0.024 * (rnd(n * 3.1) - 0.5), z = j * st * 0.88 + 0.024 * (rnd(n * 5.3) - 0.5), r = Math.hypot(x, z); n++; if (r > R + 0.015) continue; const s = 1.55 + 0.45 * rnd(n * 7.7); let y = heapY(r) + 0.030 * (rnd(n * 9.1) - 0.5); y = Math.min(y, Y.sold - 0.024 * s); o.push([x, y, z, s, n]); if (rnd(n * 2.7) < 0.28 && r < R - 0.03) o.push([x + 0.028, Math.min(y + 0.046, Y.sold - 0.024 * s), z + 0.02, s * 0.95, n + 5000]); }
  o.push([0, Y.sold - 0.040, 0, 1.75, 9999]); for (let k = 0; k < 26; k++) { const a = k * 2.4 + rnd(k), r = R + 0.075 + 0.03 * rnd(k * 3); o.push([r * Math.sin(a), RIM + 0.026, r * Math.cos(a), 1.35, 8000 + k]); } return o; };

// ── the brass plate, bent a little round the drum ────────────────────────────────────────────────────────────────────────────────────────────
const PR = 1.30, PW = 1.66, PH_ = 0.86, bend = (g) => { const q = g.clone(), p = q.attributes.position, n = q.attributes.normal; for (let i = 0; i < p.count; i++) { const a = p.getX(i) / PR, r = PR + p.getZ(i), s = Math.sin(a), c = Math.cos(a), nx = n.getX(i), nz = n.getZ(i); p.setXYZ(i, r * s, p.getY(i), r * c - PR); n.setXYZ(i, nx * c + nz * s, n.getY(i), -nx * s + nz * c); } return q; };
const plateT = () => canvasTex("g50_plate", 2048, 1060, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#E9BE6E"); g.addColorStop(0.45, "#F3CE82"); g.addColorStop(1, "#D9A650"); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { c.strokeStyle = `rgba(${rnd(i) < 0.5 ? "120,74,24" : "255,240,200"},${0.10 * rnd(i * 3)})`; c.lineWidth = 1 + rnd(i * 5); const y = rnd(i * 7) * h, x = rnd(i * 11) * w, l = 60 + 420 * rnd(i * 13); c.beginPath(); c.moveTo(x, y); c.lineTo(x + l, y + 3 * (rnd(i * 17) - 0.5)); c.stroke(); }
  c.strokeStyle = "rgba(92,54,16,0.85)"; c.lineWidth = 7; c.strokeRect(70, 70, w - 140, h - 140); c.lineWidth = 2.5; c.strokeRect(88, 88, w - 176, h - 176); for (const s of [0, 1]) for (const t of [0, 1]) { c.save(); c.translate(s ? w - 150 : 150, t ? h - 150 : 150); c.scale(s ? -1 : 1, t ? -1 : 1); c.strokeStyle = "rgba(92,54,16,0.8)"; c.lineWidth = 5; for (let k = 0; k < 3; k++) { c.beginPath(); for (let i = 0; i <= 40; i++) { const a = (i / 40) * 5.2 + k * 0.6, r = 44 - i; c.lineTo(20 + k * 46 + r * Math.cos(a), 8 + r * Math.sin(a)); } c.stroke(); } c.restore(); } });
const Plate = ({ f }) => { const g = useMemo(() => memo("g50plateG", () => { const box = new THREE.BoxGeometry(PW, PH_, 0.03, 60, 1, 1), fr = [], P = [[0.0, 0], [0.02, 0.006], [0.050, 0.030], [0.046, 0.055], [0.018, 0.075]]; const long = (L, m, n) => { const N = 60; for (let i = 0; i < N; i++) { const a = -L / 2 + (L * i) / N, b = -L / 2 + (L * (i + 1)) / N, s = sweep(P, a, b, 1, true), u = s.attributes.uv; for (let q = 0; q < u.count; q++) u.setX(q, ((i + u.getX(q)) / N) * n); fr.push(s.applyMatrix4(m)); } };
    long(PW, mat4([0, -PH_ / 2, 0.012]), 20); long(PW, mat4([0, PH_ / 2, 0.012], [0, 0, Math.PI]), 20); for (const s of [-1, 1]) fr.push(sweep(P, -PH_ / 2, PH_ / 2, 10, true).applyMatrix4(mat4([(s * PW) / 2, 0, 0.012], [0, 0, (s * Math.PI) / 2]))); for (const x of [-1, 1]) for (const y of [-1, 1]) fr.push(at(carved("panel", 0.13, 0.13, 0.02, { nx: 40, ny: 40, wrap: false }), [x * (PW / 2 - 0.045), y * (PH_ / 2 - 0.045), 0.052]));
    return { box: bend(face0(PW, PH_)), back: bend(box.toNonIndexed()), fr: bend(merge(fr)), a: bend(words("SOLD", 0.150, 0.022, { bevel: 0.004, track: 0.06 })).translate(0, 0, 0), b: bend(words("$1.08B", 0.318, 0.026, { bevel: 0.005 })) }; }), []);
  const ink = useMemo(() => TN("Metal009", 0.2, "#2E170A", { metal: 0.55, rough: 0.75, ns: 0.2, env: 0.9 }), []), pm = useMemo(() => new THREE.MeshStandardMaterial({ map: plateT(), emissive: "#FFC97A", emissiveMap: plateT(), emissiveIntensity: 0.14, metalness: 0.30, roughness: 0.46, envMapIntensity: 1.1 }), []);
  return <group position={[COL.x, 3.36, COL.z + R + 0.085]}><M g={g.back} m={BRASS()} p={[0, 0, -0.004]} /><M g={g.box} m={pm} p={[0, 0, 0.0175]} /><M g={g.fr} m={relief("leaf", "gilt")} /><M g={g.a} m={ink} p={[0, 0.165, 0.018]} /><M g={g.b} m={ink} p={[0, -0.255, 0.018]} /><Drape p={[0, 0.485, 0.098]} k={(f - (clock().fig - 2)) / 12} w={1.80} h={0.965} bunch={0.15} folds={7} a0={0.014} a1={0.030} R={PR + 0.09} /></group>; };
const face0 = (w, h) => new THREE.PlaneGeometry(w, h, 60, 1);

export const Corn = ({ f }) => {
  const L = useMemo(heap, []);
  const cm = useMemo(() => { const cl = (p, s) => { const t = own(p, s).clone(); t.repeat.set(3.4, 2.33); t.needsUpdate = true; own(p, s).userData.k = 1; return t; }; const m = new THREE.MeshStandardMaterial({ map: own("tex/g50/corn_c.jpg", true), normalMap: own("tex/g50/corn_n.jpg"), roughness: 0.8, envMapIntensity: 0.65, emissive: "#FFC873", emissiveMap: own("tex/g50/corn_c.jpg", true), emissiveIntensity: 0.42 }); m.normalScale.set(1.2, 1.2); m.color.setRGB(1.38, 1.24, 1.0); return m; }, []);
  const g = memo("g50cornG", () => { const c = new THREE.CylinderGeometry(R - 0.022, R - 0.022, RIM - 0.62, 96, 1, true), u = c.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 3, u.getY(i) * 2.1); c.translate(0, (RIM + 0.62) / 2, 0); return c; });
  const glass = memo("g50glassG", () => { const c = new THREE.CylinderGeometry(R, R, RIM - 0.62, 96, 1, true); c.translate(0, (RIM + 0.62) / 2, 0); return c; });
  const ringP = (r) => [[r - 0.004, -0.06], [r + 0.030, -0.058], [r + 0.034, -0.044], [r + 0.022, -0.036], [r + 0.026, 0], [r + 0.022, 0.036], [r + 0.034, 0.044], [r + 0.030, 0.058], [r - 0.004, 0.06]];
  const lob = (name, h, dep, reps, y, r0, lean = 0) => carved(name, 1, h, dep, { reps, nx: name === "leaf" ? 620 : 560, ny: name === "leaf" ? 44 : 24, bend: (x, yy, z) => { const a = x * 2 * Math.PI, t = yy / h + 0.5, q = r0 + lean * t * t + z; return [q * Math.sin(a), y + yy, q * Math.cos(a)]; } });
  return <group>
    <group position={[COL.x, 0, COL.z]}>
      <M g={g} m={cm} /><M g={memo("g50bed", () => { const q = latheS(Array.from({ length: 13 }, (_, i) => { const r = ((R - 0.03) * (12 - i)) / 12; return [r, heapY(r) - 0.045]; }), 24, 72); q.computeVertexNormals(); return q; })} m={memo("g50bedM", () => S("#E8D09A", 0.95))} /><Kernels list={L} />
      <mesh geometry={glass} material={memo("g50glassM", () => new THREE.MeshPhysicalMaterial({ color: "#EAF4F0", transparent: true, opacity: 0.16, roughness: 0.03, metalness: 0, envMapIntensity: 2.4, clearcoat: 1, clearcoatRoughness: 0.02, depthWrite: false }))} userData={{ noShadow: true }} renderOrder={4} />
      <Bag k="cornbody" fill={(add) => {
        add(GREENM(), latheS([[0, 0], [1.16, 0], [1.18, 0.02], [1.18, 0.12], [1.15, 0.15]], 30, 80)); add(IVORY(0.9), latheS([[1.15, 0.15], [1.10, 0.17], [1.10, 0.22], [1.02, 0.25], [0.94, 0.27], [0.94, 0.50], [0.98, 0.52], [1.00, 0.56], [0.96, 0.60], [0.70, 0.62]], 50, 80)); add(relief("frieze", "iv", 1.1), lob("frieze", 0.235, 0.022, 9, 0.385, 0.940)); add(relief("bead", "gilt"), lob("bead", 0.036, 0.012, 58, 0.245, 1.01));
        add(BRONZE(), latheS([[R - 0.03, 0.60], [R + 0.075, 0.602], [R + 0.080, 0.625], [R + 0.045, 0.645], [R + 0.040, 0.70], [R + 0.010, 0.72]], 24, 80));
        for (const y of [1.48, 2.32]) { add(BRONZE("#B5793C", 0.4), latheS(ringP(R).map(([r, q]) => [r, q + y]), 30, 80)); add(relief("guil", "gilt"), lob("guil", 0.066, 0.009, 14, y, R + 0.024)); }
        add(BRONZE("#B5793C", 0.4), latheS([[R - 0.02, 3.86], [R + 0.035, 3.862], [R + 0.040, 3.88], [R + 0.02, 3.89], [R + 0.03, 3.98], [R + 0.075, RIM - 0.02], [R + 0.095, RIM], [R + 0.085, RIM + 0.012], [R + 0.01, RIM + 0.006], [R - 0.02, RIM - 0.02]], 40, 80)); add(relief("leaf", "gilt"), lob("leaf", 0.15, 0.022, 30, 3.955, R + 0.022, 0.045));
        for (let k = 0; k < 8; k++) { const a = ((k + 0.5) / 8) * 2 * Math.PI; add(BRONZE(), at(boxUV(rb(0.026, 3.2, 0.020, 0.006)), [(R + 0.012) * Math.sin(a), 2.26, (R + 0.012) * Math.cos(a)], [0, a, 0])); }
      }} />
    </group>
    <Plate f={f} />
  </group>;
};
