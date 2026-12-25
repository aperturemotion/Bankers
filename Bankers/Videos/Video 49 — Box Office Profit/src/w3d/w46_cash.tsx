// @ts-nocheck
// ★ V45 v5, builder W — copied from v46_cash.tsx (builder V's) for the FAIR hall: pallets now carry the real pine map (plank_flooring_02,
//   CC0), a column's section tags are optional (labels), module caches renamed. Original notes:
// ★ V46 rebuild, builder V — THE CASH: real $100 bundles (the scan with the ABA mustard $10,000 strap, a_tower's BUN/face/sides),
//   strapped into bricks of 2 × 5 bundles × 10 high, on real wooden block pallets (1.2 × 1.0 m).
//   · <Pallet />            the pallet (seven top boards, three stringers, nine blocks, three bottom boards), underside at y 0
//   · <CashPile />          LESSON / LINE: a stepped pile of bricks on a pallet, a loose brick thrown askew on top, loose bundles on a ledge
//   · <CashColumn sections /> FAIR: a 3 × 3-brick stack on a pallet, `sections` = bundle-layer counts from the bottom; a corrugated tier
//                           sheet between two sections; a pallet label on the front of each section
//   ONE InstancedMesh per load (only the outer shell of bundles exists; a dark core fills the inside), built once (module cache).
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { rnd } from "./kit";
import { bevelBox } from "./mx";
import { BUN, faceTex, longSideTex, shortSideTex } from "./a_tower";
import { tagTex, TAG, boardTex } from "./v46_tex";
import { pbr } from "./w46_pbr";

export const PALLET = { w: 1.2, d: 1.0, h: 0.144 };
export const BRK = { w: 2 * BUN.w, d: 5 * BUN.d, h: 10 * BUN.t, gx: 0.004, gz: 0.004 };   // 0.312 × 0.33 × 0.109
export const STACK = { nx: 3, nz: 3, w: 3 * BRK.w + 2 * BRK.gx, d: 3 * BRK.d + 2 * BRK.gz };   // 0.944 × 0.998
export const TIER = 0.008;                                                                      // a tier sheet's thickness

let MM = null;
const mats = () => {
  if (MM) return MM;
  const long = new THREE.MeshStandardMaterial({ map: longSideTex(), roughness: 0.84 });
  const short = new THREE.MeshStandardMaterial({ map: shortSideTex(), roughness: 0.86 });
  const face = new THREE.MeshStandardMaterial({ map: faceTex(), roughness: 0.76 });
  MM = {
    bundle: [short, short, face, face, long, long],
    core: new THREE.MeshStandardMaterial({ color: "#1E2733", roughness: 0.9 }),
    pine: new THREE.MeshStandardMaterial({ ...pbr("plank_flooring_02", 0.7, 0.12), roughness: 1 }),
    pineEnd: new THREE.MeshStandardMaterial({ ...pbr("plank_flooring_02", 0.15, 0.12, 0, [0.31, 0.5]), roughness: 1, color: "#C8B79A" }),
    board: new THREE.MeshStandardMaterial({ color: "#8A7254", roughness: 0.92 }),
    boardEdge: new THREE.MeshStandardMaterial({ map: boardTex(), roughness: 0.92 }),
    paper: new THREE.MeshStandardMaterial({ color: "#E6E8E3", roughness: 0.9 }),
    tape: new THREE.MeshStandardMaterial({ color: "#C9CCC4", roughness: 0.35, metalness: 0.0 }),
  };
  for (const [k, m] of Object.entries(MM)) for (const q of [].concat(m)) { q.envMapIntensity = k === "tape" ? 0.5 : 0.28; q.userData.envBase = q.envMapIntensity; ENV_MATS.add(q); CASH_MATS.add(q); }
  return MM;
};
/** every material of the cash, for useEnvFix (so their own envMapIntensity counts: the dim state stays dim) */
export const ENV_MATS = new Set();
/** the cash's own materials (bundles, pallets, tags): FAIR scales their env light with its lamps (deterministic from f, set every render) */
export const CASH_MATS = new Set();
let CASH_K = 1;
export const setCashEnv = (k) => { CASH_K = k; mats(); for (const m of CASH_MATS) m.envMapIntensity = (m.userData.envBase ?? 0.28) * k; };
const BGEO = new THREE.BoxGeometry(BUN.w * 0.985, BUN.t * 0.95, BUN.d * 0.97);
/** items: [x, y, z, yaw, seed] (bundle centres) → one InstancedMesh */
const instanced = (items) => {
  const M = mats();
  const m = new THREE.InstancedMesh(BGEO, M.bundle, items.length);
  const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _V = new THREE.Vector3(), _S = new THREE.Vector3(1, 1, 1), _C = new THREE.Color();
  items.forEach(([x, y, z, yaw, s], n) => {
    _V.set(x, y, z); _Q.setFromEuler(_E.set(0, yaw, 0)); _M.compose(_V, _Q, _S); m.setMatrixAt(n, _M);
    _C.set("#BCC8D6").multiplyScalar(0.86 + rnd(s + 11) * 0.14); m.setColorAt(n, _C);
  });
  m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
  m.frustumCulled = false;
  return m;
};
// one brick's 100 bundles (a brick is only 2 wide, so every bundle is on its shell), in the brick's own frame (centre of its base)
const brickItems = (bx, by, bz, yaw, seed, out) => {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  for (let l = 0; l < 10; l++) for (let a = 0; a < 2; a++) for (let b = 0; b < 5; b++) {
    const k = seed * 131 + l * 17 + a * 5 + b;
    const lx = (a - 0.5) * BUN.w + (rnd(k) - 0.5) * 0.0016, lz = (b - 2) * BUN.d + (rnd(k + 7) - 0.5) * 0.0014;
    out.push([bx + c * lx + s * lz, by + (l + 0.5) * BUN.t, bz - s * lx + c * lz, yaw + (rnd(k + 3) - 0.5) * 0.008, k]);
  }
};

// ── the pallet ──────────────────────────────────────────────────────────────────────────────────────────────────────────
let PG = null;
const palletGeo = () => (PG ??= {
  top: new RoundedBoxGeometry(PALLET.w, 0.022, 0.1, 2, 0.004),
  cross: new RoundedBoxGeometry(0.1, 0.022, PALLET.d, 2, 0.004),
  block: new RoundedBoxGeometry(0.145, 0.078, 0.1, 2, 0.006),
  bottom: new RoundedBoxGeometry(PALLET.w, 0.022, 0.1, 2, 0.004),
});
export const Pallet = ({ seed = 0 }) => {
  const M = mats(), G = palletGeo(), out = [];
  for (let k = 0; k < 7; k++) out.push(<mesh key={"t" + k} geometry={G.top} material={M.pine} position={[0, 0.133, -PALLET.d / 2 + 0.05 + k * ((PALLET.d - 0.1) / 6)]} rotation={[0, 0, (rnd(k + 3 + seed) - 0.5) * 0.004]} />);
  [-1, 0, 1].forEach((i) => out.push(<mesh key={"c" + i} geometry={G.cross} material={M.pine} position={[i * (PALLET.w / 2 - 0.05), 0.111, 0]} />));
  [-1, 0, 1].forEach((i) => [-1, 0, 1].forEach((j) => out.push(<mesh key={"b" + i + j} geometry={G.block} material={M.pineEnd} position={[i * (PALLET.w / 2 - 0.0725), 0.061, j * (PALLET.d / 2 - 0.05)]} />)));
  [-1, 0, 1].forEach((j) => out.push(<mesh key={"u" + j} geometry={G.bottom} material={M.pine} position={[0, 0.011, j * (PALLET.d / 2 - 0.05)]} />));
  return <group>{out}</group>;
};

// ── the pile (LESSON, LINE) ─────────────────────────────────────────────────────────────────────────────────────────────
// brick cells: [level, x (brick centre), z (brick centre), yaw]; spacing 0.322 × 0.338 (8-mm gaps, so ±1° of yaw never touches)
const PX = 0.322, PZ = 0.338;
export const PILE_BRICKS = (() => {
  const out = [], j = (i) => (rnd(i * 3.3 + 1) - 0.5) * 0.034;   // ±1° of yaw
  let i = 0;
  for (let L = 0; L < 2; L++) for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) out.push([L, a * PX, b * PZ, j(i++)]);
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 0; b++) out.push([2, a * PX, b * PZ, j(i++)]);           // the front row stays a ledge
  for (const a of [-0.5, 0.5]) for (let b = -1; b <= 0; b++) out.push([3, a * PX, b * PZ, j(i++)]);              // set back half a brick
  for (let b = -1; b <= 0; b++) out.push([4, 0, b * PZ, j(i++)]);
  return out;
})();
export const PILE = { top: PALLET.h + 5 * BRK.h, h: PALLET.h + 6 * BRK.h };
let PILEM = null;
const buildPile = () => {
  const items = [];
  PILE_BRICKS.forEach(([L, x, z, yaw], n) => brickItems(x + (rnd(n + 40) - 0.5) * 0.002, PALLET.h + 0.001 + L * BRK.h, z, yaw, n + 1, items));
  // the brick thrown on top, askew (it rests on the two level-4 bricks: its footprint inside theirs)
  brickItems(0.012, PILE.top + 0.001, -0.17, 0.62, 77, items);
  // three loose bundles on the front ledge (level 2's missing row), lying flat, turned
  [[-0.28, 0.33, 0.35], [0.02, 0.36, -0.22], [0.27, 0.32, 0.9]].forEach(([x, z, yaw], q) => items.push([x, PALLET.h + 2 * BRK.h + 0.001 + BUN.t / 2, z, yaw, 900 + q]));
  // one more on top of the middle one, slid half off it (rests on it: one bundle thick higher)
  items.push([0.06, PALLET.h + 2 * BRK.h + 0.001 + 1.5 * BUN.t + 0.0004, 0.35, 0.18, 950]);
  return instanced(items);
};
export const CashPile = () => {
  if (!PILEM) PILEM = buildPile();
  const M = mats();
  return (
    <group>
      <Pallet seed={3} />
      <primitive object={PILEM} />
      {/* the inside of the base levels (seen through the 8-mm gaps): dark */}
      <mesh geometry={bevelBox(3 * PX - 0.04, 2 * BRK.h - 0.01, 3 * PZ - 0.04, 0.002)} material={M.core} position={[0, PALLET.h + BRK.h, 0]} />
    </group>
  );
};

// ── the columns (FAIR) ──────────────────────────────────────────────────────────────────────────────────────────────────
/** the y (above the pallet's underside) where section i of a column starts, for sections of `layers` bundle layers */
export const sectionY = (layers, i) => { let y = PALLET.h + 0.001; for (let k = 0; k < i; k++) y += layers[k] * BUN.t + TIER; return y; };
export const columnTop = (layers) => sectionY(layers, layers.length) - TIER;
const COLM = new Map();
const buildColumn = (key, layers) => {
  const items = [];
  const nA = STACK.nx * 2, nB = STACK.nz * 5;   // 6 × 15 bundles per layer
  let L = 0;
  layers.forEach((n, si) => {
    const y0 = sectionY(layers, si);
    for (let l = 0; l < n; l++, L++) {
      const course = Math.floor(l / 10), top = l === n - 1;
      for (let a = 0; a < nA; a++) for (let b = 0; b < nB; b++) {
        if (!top && a > 0 && a < nA - 1 && b > 0 && b < nB - 1) continue;
        const bi = Math.floor(a / 2), bj = Math.floor(b / 5), k = si * 100000 + L * 97 + a * 13 + b;
        // each brick of each course sits a hair off the grid (it was set down by hand): ±1.5 mm
        const kb = si * 1000 + course * 31 + bi * 7 + bj;
        const x = -STACK.w / 2 + bi * (BRK.w + BRK.gx) + ((a % 2) + 0.5) * BUN.w + (rnd(kb) - 0.5) * 0.003;
        const z = -STACK.d / 2 + bj * (BRK.d + BRK.gz) + ((b % 5) + 0.5) * BUN.d + (rnd(kb + 5) - 0.5) * 0.003;
        items.push([x, y0 + (l + 0.5) * BUN.t, z, (rnd(k) - 0.5) * 0.006, k]);
      }
    }
  });
  return instanced(items);
};
export const LABEL_Z = STACK.d / 2 + 0.006;   // the label's back, in front of the bundles' long sides (6 mm: never coplanar)
const Label = ({ tex, y, x = 0 }) => {
  const M = mats();
  const mat = useMemo(() => { const face = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.82, envMapIntensity: 0.28 * CASH_K }); face.userData.envBase = 0.28; ENV_MATS.add(face); CASH_MATS.add(face); return [M.paper, M.paper, M.paper, M.paper, face, M.paper]; }, [tex]);
  return (
    <group position={[x, y, LABEL_Z + 0.001]}>
      <mesh geometry={bevelBox(TAG.w, TAG.h, 0.002, 0.0008, 2)} material={mat} />
      {/* four strips of tape across the corners, onto the bundles */}
      {[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sy]) => (
        <mesh key={sx + "_" + sy} geometry={bevelBox(0.085, 0.03, 0.0008, 0.0003, 1)} material={M.tape} position={[sx * (TAG.w / 2 - 0.012), sy * (TAG.h / 2 - 0.012), 0.0022]} rotation={[0, 0, sx * sy * 0.785]} />
      ))}
    </group>
  );
};
/** sections: [{ layers, name, fig }] from the bottom; labelAt: the label's centre height within its section (0…1) */
export const CashColumn = ({ id, sections, src, labelAt = 0.5, labels = true }) => {
  const M = mats();
  const layers = sections.map((s) => s.layers);
  if (!COLM.has(id)) COLM.set(id, buildColumn(id, layers));
  const top = columnTop(layers);
  return (
    <group>
      <Pallet seed={id.length} />
      <primitive object={COLM.get(id)} />
      <mesh geometry={bevelBox(STACK.w - 0.34, top - PALLET.h - 0.02, STACK.d - 0.15, 0.002)} material={M.core} position={[0, (top + PALLET.h) / 2, 0]} />
      {sections.map((s, i) => {
        const y0 = sectionY(layers, i), h = s.layers * BUN.t;
        return (
          <group key={i}>
            {i > 0 && <mesh geometry={bevelBox(STACK.w + 0.02, TIER, STACK.d + 0.02, 0.0015, 1)} material={[M.boardEdge, M.boardEdge, M.board, M.board, M.boardEdge, M.boardEdge]} position={[0, y0 - TIER / 2, 0]} />}
            {labels && <Label tex={tagTex("w46" + id + i, s.name, s.fig, src)} y={y0 + h * (s.labelAt ?? labelAt)} />}
          </group>
        );
      })}
    </group>
  );
};
