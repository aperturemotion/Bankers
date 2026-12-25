// @ts-nocheck
// ★ V49 builder B — THE WALKING CAST ON PAPER (plain data, shared by the film, the offline bake scratchpad/b50_bake.ts and the check scratchpad/b50_check.ts).
//   A variant = one approved cast member + one motion-captured walk + what the right arm does + one garment whose cloth is simulated over that very walk.
export const M5 = ["banker", "student", "secretary", "diner_regular", "elder"];
/** the umbrella in the right hand, in the walker's frame (facing +z, x measured to the walker's own right): handle a, up the shaft to b */
export const SHAFT = { a: [0.155, 1.15, 0.27], b: [0.075, 2.05, 0.035], r: 0.0125, L: 1.0 };
/** poses baked per gait cycle */
export const NS = 64;
// cloth: skirt { hem: height of the hem, fl: extra width at the hem, vent: height of the slit at the back } or cape { hem }
export const VARS = [
  { key: "A", model: "banker", clip: "m_walk_slow_01", arm: "umb", abd: 3, cloth: { kind: "skirt", hem: 0.60, fl: 0.050, vent: 0 } },          // long hooded raincoat
  { key: "B", model: "secretary", clip: "f_walk_slow_01", arm: "hang", abd: 3, damp: 0.55, cloth: { kind: "cape", hem: 0.46, full: 0.20 } },               // the one wool cape
  { key: "C", model: "diner_regular", clip: "m_walk_slow_02", arm: "hang", abd: 4, cloth: { kind: "skirt", hem: 0.80, fl: 0.022, vent: 0 } },  // short rain jacket, rucksack
  { key: "D", model: "student", clip: "m_walk_slow_01", arm: "umb", abd: 2, cloth: { kind: "skirt", hem: 0.64, fl: 0.045, vent: 0.90 } },      // belted trench coat
  { key: "E", model: "elder", clip: "m_walk_neutral_01", arm: "umb", abd: 3, cloth: { kind: "skirt", hem: 0.72, fl: 0.030, vent: 0.92 } },
  { key: "F", model: "secretary", clip: "f_walk_stroll_01", arm: "umb", abd: 3, cloth: { kind: "skirt", hem: 0.66, fl: 0.065, vent: 0 } },
  { key: "G", model: "banker", clip: "m_walk_stroll_01", arm: "umb", abd: 3, cloth: { kind: "skirt", hem: 0.78, fl: 0.026, vent: 0 } },
  { key: "H", model: "student", clip: "m_walk_slow_02", arm: "hang", abd: 3, cloth: { kind: "skirt", hem: 0.66, fl: 0.040, vent: 0.90 } },
  { key: "I", model: "secretary", clip: "f_walk_neutral_03", arm: "umb", abd: 3, cloth: { kind: "skirt", hem: 0.74, fl: 0.050, vent: 0 } },
  { key: "J", model: "diner_regular", clip: "m_walk_stroll_01", arm: "umb", abd: 3, cloth: { kind: "skirt", hem: 0.62, fl: 0.045, vent: 0 } },
  // ── the runners (they flee; own clothes, two capes that stream behind) ──
  { key: "R1", model: "student", clip: "m_run_neutral_01", arm: "hang", abd: 2, cloth: { kind: "none" } },
  { key: "R2", model: "secretary", clip: "f_run_neutral", arm: "hang", abd: 7, cloth: { kind: "cape", hem: 0.62, full: 0.22, drag: 2.6 } },
  { key: "R3", model: "diner_regular", clip: "m_run_neutral_02", arm: "hang", abd: 3, cloth: { kind: "none" } },
  { key: "R4", model: "banker", clip: "m_run_fast_01", arm: "hang", abd: 3, cloth: { kind: "cape", hem: 0.60, full: 0.22, drag: 2.2 } },
  { key: "R5", model: "secretary", clip: "f_run_fast_01", arm: "hang", abd: 9, cloth: { kind: "skirt", hem: 0.80, fl: 0.040, vent: 0 } },
  { key: "R6", model: "elder", clip: "m_run_slow_01", arm: "hang", abd: 8, cloth: { kind: "none" } },
];
/** the bones that carry skin (face bones ride on the head) */
export const SB = ["Pelvis", "Spine", "Spine1", "Spine2", "Neck", "Head", ...["L", "R"].flatMap((s) => [`${s}_Clavicle`, `${s}_UpperArm`, `${s}_Forearm`, `${s}_Hand`, `${s}_Thigh`, `${s}_Calf`, `${s}_Foot`, `${s}_Toe0`, ...[0, 1, 2, 3, 4].flatMap((f) => ["", "1", "2"].map((q) => `${s}_Finger${f}${q}`))])];
export const COATB = /Spine|Clavicle|UpperArm|Forearm|Pelvis/;
/** how far the coat stands off the body at a vertex with coat weight w (m) */
export const swell = (w, kind) => (kind === "none" ? 0 : kind === "cape" ? 0.004 : 0.019) * Math.min(1, Math.max(0, (w - 0.3) / 0.5));
