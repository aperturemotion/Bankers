// @ts-nocheck
// ★ V49 HOOK v3 "THE CASH FLOOD" — who sits in the packed theater (plain data, shared by the film and the offline bake scratchpad/a52_bake.ts).
//   Every variant = one approved cast member (Rocketbox, MIT) + captured motion: sitting (or sitting and clapping), jumping up from the seat, cheering with the arms up.
export const F0 = -14, NF = 142;                 // the baked frames: F0 … F0 + NF − 1 (a person's own time shift is added in the film)
export const RISE = 33;                          // the frame an average guest starts to get up
// four more people for this house (Rocketbox, MIT; maps in public/a52_people): a woman with long brown hair, a woman with a bob, a man with an afro, a man with short black hair
const nu = (code, fbx, hair = true) => ({ base: "NEW/" + fbx + "/", fbx: fbx + "_facial.fbx", head: { map: code + "_head_color.jpg", normal: code + "_head_normal.jpg", spec: code + "_head_specular.jpg" }, body: { map: code + "_body_color.jpg", normal: code + "_body_normal.jpg", spec: code + "_body_specular.jpg" }, hair: hair ? code + "_opacity_color.png" : null, hairTint: [1, 1, 1], cloth: { roughness: 0.85, sheen: 0.5, sheenColor: 0xaaaaaa }, own: true });
export const MORE = { longhair: nu("f018", "Female_Adult_15"), bob: nu("f017", "Female_Adult_14"), afro: nu("m006", "Male_Adult_04"), black: nu("m024", "Male_Adult_10") };
export const VARS = [
  ["banker", "m_sit_chair_idle_relaxed_01", 8, null, "m_cheer_04", 0.35, 1.0], ["banker", "m_sit_chair_idle_neutral_01", 21, "m_claphands_01", "m_cheer_02", 2.15, 1.0],
  ["student", "m_sit_chair_idle_neutral_02", 12, null, "m_cheer_02", 5.0, 1.0], ["student", "m_sit_chair_idle_nervous_01", 22, "m_claphands_02", "m_cheer_04", 0.45, 1.1],
  ["longhair", "f_sit_chair_idle_relaxed_01", 9, null, "f_cheer_05", 2.9, 1.0], ["longhair", "f_sit_chair_idle_neutral_01", 6, "f_claphands_01", "f_cheer_01", 2.9, 1.05], ["longhair", "f_sit_chair_idle_look_around", 1, null, "f_cheer_02", 7.0, 1.0],
  ["afro", "m_sit_chair_idle_neutral_01", 9, "m_claphands_02", "m_cheer_04", 0.3, 0.95], ["afro", "m_sit_chair_idle_relaxed_01", 20, null, "m_cheer_02", 10.7, 1.0],
  ["secretary", "f_sit_chair_idle_neutral_02", 20, "f_claphands_02", "f_cheer_01", 10.5, 1.0], ["secretary", "f_sit_chair_idle_relaxed_01", 17, null, "f_cheer_04", 2.2, 1.0],
  ["black", "m_sit_chair_idle_nervous_01", 5, null, "m_cheer_01", 11.2, 1.1], ["black", "m_sit_chair_idle_neutral_02", 30, "m_claphands_01", "m_cheer_05", 1.6, 1.0], ["black", "m_sit_chair_idle_relaxed_01", 15, null, "m_cheer_04", 0.5, 1.05],
  ["bob", "f_sit_chair_idle_neutral_02", 9, null, "f_cheer_05", 2.2, 1.0], ["bob", "f_sit_chair_idle_neutral_01", 15, "f_claphands_01", "f_cheer_02", 2.0, 1.0], ["bob", "f_sit_chair_idle_relaxed_01", 27, null, "f_cheer_01", 2.4, 1.0],
  ["elder", "m_sit_chair_idle_relaxed_01", 27, null, "m_cheer_03", 0.9, 1.0], ["elder", "m_sit_chair_idle_neutral_01", 30, "m_claphands_01", "m_cheer_01", 2.6, 0.9],
  ["diner_regular", "m_sit_chair_idle_neutral_02", 5, null, "m_cheer_04", 0.4, 1.0],
].map(([model, sit, s0, clap, cheer, c0, sp]) => ({ model, sit, s0, clap, cheer, c0, sp }));
