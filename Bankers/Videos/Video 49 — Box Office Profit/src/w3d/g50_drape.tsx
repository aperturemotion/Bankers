// @ts-nocheck
// ★ V49 build 2, builder G — a small theatre curtain: two halves of red velvet with a gold hem on a brass rod, drawn apart to the sides (k 0 shut, 1 open).
//   It keeps a figure covered until the voice says it, so nothing but cloth passes behind the captions. Local: hangs from y = 0 down to −h, front = +z.
import React, { useMemo } from "react";
import * as THREE from "three";
import { TN, M, memo, tube, boxUV, merge, at, BRASS, GILT } from "./g50_kit";
const sm = (t) => { const x = Math.max(0, Math.min(1, t)); return x * x * x * (x * (x * 6 - 15) + 10); };
const velM = () => memo("g50drM", () => { const m = TN("velour_velvet", 0.5, "#8E1722", { rough: 0.92, ns: 1.2, env: 0.55, k: "g50d" }).clone(); m.side = THREE.DoubleSide; return m; });
const NU = 150, NV = 16;
const half = (s, o, t, v0, v1, nv, lift) => {
  const { w, h, bunch, folds, a0, a1, R } = o, P = [], U = [], I = [];
  for (let j = 0; j <= nv; j++) { const v = v0 + ((v1 - v0) * j) / nv, k = sm((t - 0.16 * v) / 0.84), span = w / 2 + 0.012 + (bunch - w / 2 - 0.012) * k, a = (a0 + (a1 - a0) * k) * (0.55 + 0.45 * Math.min(1, v * 2.4));
    for (let i = 0; i <= NU; i++) { const u = i / NU, ph = 2 * Math.PI * folds * u + 0.7 * Math.sin(u * 9 + s) + s, x = s * (w / 2 - span * u) + 0.25 * a * Math.cos(ph) * Math.min(1, 6 * (1 - u)), z = a * (1 + Math.sin(ph)) + (s > 0 ? 0.006 : 0) + lift, y = -h * v + 0.006 * h * Math.sin(ph) * v; if (R) { const q = x / R; P.push((R + z) * Math.sin(q), y, (R + z) * Math.cos(q) - R); } else P.push(x, y, z); U.push(u * (w / 2) / 0.5, (v * h) / 0.5); } }
  for (let j = 0; j < nv; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + 1, c = a + NU + 1, d = c + 1; I.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; };
export const Drape = ({ p, k, w, h, bunch, folds = 7, a0 = 0.02, a1 = 0.045, R = 0, rod = 0.012 }) => {
  const o = { w, h, bunch, folds, a0, a1, R }, t = Math.round(Math.max(0, Math.min(1, k)) * 1000) / 1000;
  const g = useMemo(() => [-1, 1].map((s) => ({ c: half(s, o, t, 0, 0.945, NV, 0), h: half(s, o, t, 0.94, 1, 2, 0.003) })), [t]);
  React.useEffect(() => () => g.forEach((q) => { q.c.dispose(); q.h.dispose(); }), [g]);
  const rg = useMemo(() => { const L = w / 2 + 0.05, pt = (x) => (R ? [(R + a0) * Math.sin(x / R), 0.008, (R + a0) * Math.cos(x / R) - R] : [x, 0.008, a0]), l = [tube(Array.from({ length: 25 }, (_, i) => pt(-L + (2 * L * i) / 24)), rod, 60, 12)]; for (const x of [-L, L]) l.push(at(new THREE.SphereGeometry(rod * 2.1, 18, 12), pt(x))); return merge(l.map((q) => boxUV(q))); }, []);
  return <group position={p}><M g={rg} m={BRASS()} />{g.map((q, i) => <group key={i}><mesh geometry={q.c} material={velM()} frustumCulled={false} /><mesh geometry={q.h} material={memo("g50drH", () => { const m = GILT().clone(); m.side = THREE.DoubleSide; return m; })} frustumCulled={false} /></group>)}</group>;
};
