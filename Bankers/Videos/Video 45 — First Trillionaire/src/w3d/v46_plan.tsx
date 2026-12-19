// @ts-nocheck
// ★ V46 rebuild, builder V — THE VAULT's plan: where the cash stands, the light states by the take, the shared Scene and light rig.
//   LESSON, FAIR and LINE share ONE origin and ONE Scene (the same vault). FAIR and LINE are both mounted from 1867 to 1883: FAIR draws the
//   set until its `to`, LINE only after it (never twice). All three stations carry the SAME light rig, so their cross-fade is an identity.
import React from "react";
import { ease } from "./kit";
import { WIN, wAt } from "./windows";
import { Vault, PEND, TRACK } from "./v46_vault";
import { CashPile, CashColumn, columnTop, sectionY, STACK, PALLET } from "./v46_cash";
import { BUN } from "./a_tower";
import { KeyShadowTune, useEnvFix } from "./e45_envfix";
import { ENV_MATS } from "./v46_cash";

export const O_VAULT = [1600, 0, 0];
export const Wv = (p) => [p[0] + O_VAULT[0], p[1] + O_VAULT[1], p[2] + O_VAULT[2]];
export const LIGHT = { target: [2.8, 1.0, -0.8], shadowBox: 6.2, keyI: 0.3, fillI: 0.1, rimI: 0.65, key: [-5, 9, 6] };

// ── the cash to scale (Bloomberg, December 17, 2026): one bundle layer (1.09 cm) = $3.33 billion ─────────────────────────────
//   his 946 → 284 layers (3.10 m); Bezos 368 → 110, Zuckerberg 248 → 74, Page 241 → 72 (together 256 layers = $853B at this
//   quantisation, ±1 layer per section) — the top gap 28 layers ≈ 0.30 m ≈ $89 billion
export const SRC = "BLOOMBERG, DECEMBER 17, 2026";
export const HIS = { id: "musk", x: 5.0, z: -1.55, sections: [{ layers: 284, name: "ELON MUSK", fig: "$946 BILLION", labelAt: 0.29 }] };
export const THEIRS = { id: "three", x: 6.55, z: -1.55, sections: [
  { layers: 110, name: "JEFF BEZOS", fig: "$368 BILLION" },
  { layers: 74, name: "MARK ZUCKERBERG", fig: "$248 BILLION" },
  { layers: 72, name: "LARRY PAGE", fig: "$241 BILLION" },
] };
const lay = (c) => c.sections.map((s) => s.layers);
export const FRONT_Z = HIS.z + STACK.d / 2;                                   // the loads' front faces
export const HIS_TOP = columnTop(lay(HIS)), THEIR_TOP = columnTop(lay(THEIRS));
/** the centre height of column c's label i */
export const labelY = (c, i) => { const s = c.sections[i]; return sectionY(lay(c), i) + s.layers * BUN.t * (s.labelAt ?? 0.5); };

// ── the light states, from the take ───────────────────────────────────────────────────────────────────────────────────────
export const T = () => {
  const fair = WIN().fair, s0 = fair.start;
  const richest = wAt("richest", s0), alive = wAt("alive,", richest), worth = wAt("worth", alive), jeff = wAt("jeff", worth), mark = wAt("mark", jeff);
  const larry = wAt("larry", mark), put = wAt("put", larry), together = wAt("together.", put);
  return { s0, end: fair.end, richest, alive, worth, jeff, mark, larry, put, together };
};
// each lamp warms up over 8 frames, eased (a real lamp's rise — no flicker), and stays on
export const spotsAt = (f) => {
  const t = T();
  const aimZ = FRONT_Z + 0.02;
  return [
    { x: HIS.x - 0.12, aim: [HIS.x, PALLET.h + 0.9, aimZ], on: ease(f, t.richest - 7, t.richest + 1), I: 260, angle: 0.15, penumbra: 0.55 },
    { x: HIS.x + 0.12, aim: [HIS.x, PALLET.h + 2.35, aimZ], on: ease(f, t.richest - 4, t.richest + 4), I: 250, angle: 0.15, penumbra: 0.55 },
    { x: THEIRS.x - 0.14, aim: [THEIRS.x, labelY(THEIRS, 0), aimZ], on: ease(f, t.larry - 4, t.larry + 4), I: 240, angle: 0.11, penumbra: 0.45 },
    { x: THEIRS.x, aim: [THEIRS.x, labelY(THEIRS, 1), aimZ], on: ease(f, t.larry - 4, t.larry + 4), I: 240, angle: 0.085, penumbra: 0.45 },
    { x: THEIRS.x + 0.14, aim: [THEIRS.x, labelY(THEIRS, 2), aimZ], on: ease(f, t.larry - 4, t.larry + 4), I: 240, angle: 0.08, penumbra: 0.45 },
  ];
};

/** the vault, everything in it (one set for LESSON, FAIR, LINE) */
const EnvFix = () => { useEnvFix([...ENV_MATS]); return null; };
export const VaultScene = ({ f, pile = true }) => (
  <group>
    <EnvFix />
    <KeyShadowTune normalBias={0.01} bias={-0.0004} />
    <Vault f={f} spots={spotsAt(f)} />
    {pile && <group position={[PEND.x, 0, PEND.z]}><CashPile /></group>}
    <group position={[HIS.x, 0, HIS.z]}><CashColumn id={HIS.id} sections={HIS.sections} src={SRC} /></group>
    <group position={[THEIRS.x, 0, THEIRS.z]}><CashColumn id={THEIRS.id} sections={THEIRS.sections} src={SRC} /></group>
  </group>
);
