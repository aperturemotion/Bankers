// @ts-nocheck
// ★ V49 builder B — the waiting fans of the rainy street (plain data, shared by the film and the offline bake scratchpad/b49_bake.ts).
export const M5 = ["banker", "student", "secretary", "diner_regular", "elder"];
/** the umbrella handle in the right hand, in the figure's frame (facing +z; x is measured to the figure's own right): from the handle a up to the canopy b */
export const SHAFT = { a: [0.15, 1.14, 0.29], b: [0.05, 2.04, 0.03], r: 0.0125 };
export const BAKE = M5.flatMap((m) => [[m, "umb"], [m, "hang"]]);
