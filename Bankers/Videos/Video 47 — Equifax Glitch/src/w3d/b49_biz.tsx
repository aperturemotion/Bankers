// @ts-nocheck
// ★ V46 v2 builder B (2026-12-21) — THREE BUSINESSES as clean white architectural scale models (honest2: "instead of owning businesses"):
//   a store, a factory with its chimney, an office tower. Fern-like: matte white card, one soft window-band print, a light-grey roof cap;
//   no trees, no walnut, no brass. Each can GROW (g 0..1): its storeys rise out of the board one after another.
//   Local frame of a model: the board top at y 0, +z toward the viewer.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex } from "./kit";
import { clamp01 } from "./clean46";

const bandTex = (kind) => canvasTex("b49_band_" + kind, 256, 128, (c, w, h) => {
  c.fillStyle = "#f2f1ec"; c.fillRect(0, 0, w, h);
  const [y0, y1] = kind === "store" ? [0.2, 0.86] : kind === "plant" ? [0.22, 0.44] : [0.24, 0.8];
  c.fillStyle = "#7d8c9e"; c.fillRect(0, h * y0, w, h * (y1 - y0));
  c.fillStyle = "#f2f1ec"; const n = kind === "store" ? 2 : 4; for (let k = 0; k <= n; k++) c.fillRect((k / n) * w - 4, h * y0, 8, h * (y1 - y0));
});
let M = null;
const mats = () => M || (M = {
  card: new THREE.MeshStandardMaterial({ color: "#f2f1ec", roughness: 0.85 }),
  roof: new THREE.MeshStandardMaterial({ color: "#cfd1d4", roughness: 0.75 }),
  board: new THREE.MeshStandardMaterial({ color: "#e4e3df", roughness: 0.9 }),
});
const winMat = (kind, rx) => { const t = bandTex(kind).clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, 1); t.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 }); };
/** a block of `floors` storeys, each fh tall; the top n (float) storeys are risen, the rest wait inside the board */
const Block = ({ x = 0, z = 0, w, d, fh, floors, n = floors, kind }) => {
  const m = mats();
  const mm = useMemo(() => { const fx = winMat(kind, Math.max(1, Math.round(w / 0.12))), fz = winMat(kind, Math.max(1, Math.round(d / 0.12))); return [fz, fz, m.roof, m.roof, fx, fx]; }, [kind, w, d]);
  const geo = useMemo(() => new THREE.BoxGeometry(w, fh * 0.998, d), [w, fh, d]);
  const nn = Math.max(0, Math.min(floors, n)), sink = (floors - nn) * fh, out = [];
  for (let k = 0; k < floors; k++) { const y = k * fh - sink; if (y + fh < 0.0005) continue; out.push(<mesh key={k} geometry={geo} material={mm} position={[x, y + fh / 2, z]} />); }
  const top = floors * fh - sink;
  return <group>{out}{top > 0.004 && <mesh material={m.roof} position={[x, top + 0.007, z]}><boxGeometry args={[w + 0.014, 0.014, d + 0.014]} /></mesh>}</group>;
};
// the board each model stands on is part of the shared base (honest place); the models clip at y 0 by sinking into it
export const Store = ({ g }) => <Block w={0.62} d={0.42} fh={0.11} floors={3} n={3 * clamp01(g)} kind="store" />;
export const Factory = ({ g }) => {
  const m = mats(), gg = clamp01(g);
  const ch = 0.62 * clamp01((gg - 0.35) / 0.65);
  return (
    <group>
      <Block x={-0.06} w={0.66} d={0.44} fh={0.13} floors={2} n={2 * clamp01(gg / 0.6)} kind="plant" />
      {ch > 0.005 && <mesh material={m.card} position={[0.36, ch / 2, -0.1]}><cylinderGeometry args={[0.035, 0.05, ch, 48]} /></mesh>}
    </group>
  );
};
export const Tower = ({ g }) => <Block w={0.34} d={0.34} fh={0.075} floors={12} n={12 * clamp01(g)} kind="office" />;
