// @ts-nocheck
// ★ V46 rebuild (builder V) — LESSON (1414–1497): "A fortune like this isn't a pile of cash."
//   The vault (v46_vault): the pile of cash on its pallet under the pendant's hard top light, the round vault door behind it.
//   The film cuts in settled on the pile; ONE slow glide round it, right to left, a little up — nothing else happens. Settled for the cut out.
import { WIN } from "./windows";
import { O_VAULT, Wv, LIGHT, VaultScene } from "./v46_plan";

const w0 = WIN().lesson;
const shots = () => {
  const s = w0.start, e = w0.end;
  return [
    { a: s, b: s, cut: true, pos: Wv([0.55, 1.7, 5.5]), target: Wv([0.0, 0.98, -0.2]), fov: 34 },
    { a: s + 1, b: e + 14, pos: Wv([-0.55, 1.78, 5.55]), target: Wv([0.0, 0.99, -0.22]), fov: 34 },
  ];
};
export const ST = { id: "lesson", origin: O_VAULT, from: w0.start - 8, to: w0.end + 8, light: LIGHT, shots, Scene: VaultScene, sfx: () => [] };
