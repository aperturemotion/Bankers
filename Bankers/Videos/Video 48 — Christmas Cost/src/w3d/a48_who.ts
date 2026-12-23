// @ts-nocheck
// ★ V48 builder A — who stands in the departures hall and where (plain data, shared by the film and the offline bake scratchpad/a48_bake.ts).
export const BAR = { x: 0.36, y: 0.985, z: 0.06, w: 0.23, t: 0.045 };        // the suitcase bar under the right hand, in the figure's frame (facing +z; the right side is −x)
// lane x, row z (matching the luggage lanes in a48_hall), turned a few degrees each
export const M5 = ["banker", "student", "secretary", "diner_regular", "elder"];
// [x, z, model, variant, coat, trousers, scale, turn, { hat, scarf, pack, hood, quilt }]
export const PEOPLE = [
  [-3.5, 1.1, 1, "bar", "#7C1F2A", "#8C93A0", 1.0, 0.1, { hat: "#E9E3D4", hood: 1, quilt: 1 }], [-3.45, 4.5, 2, "hang", "#B98A4E", "#3A4250", 0.98, -0.16, { scarf: "#8E1F2B" }], [-3.55, 7.9, 0, "bar", "#23344E", "#7C869A", 1.02, 0.12, { scarf: "#C9CFD8", hat: "#5B6472" }],
  [-1.4, 2.2, 3, "bar", "#4E5A48", "#98A0AE", 0.99, -0.1, { hat: "#A9343A" }], [-1.35, 5.6, 1, "hang", "#2B5C8E", "#6E7788", 1.03, 0.2, { pack: "#D08A2C", quilt: 1 }], [-1.4, 9.0, 2, "bar", "#8D2A46", "#323A48", 1.0, -0.08, { hat: "#EFE8DA", scarf: "#EFE8DA" }],
  [0.7, 1.0, 2, "hang", "#D8D3C6", "#39414E", 0.97, 0.14, { scarf: "#2F5FA8" }], [0.72, 3.4, 0, "bar", "#6B4A33", "#7A8598", 1.0, -0.14, { hood: 1 }], [0.66, 6.8, 4, "bar", "#38424F", "#8A8274", 1.01, 0.08, { hat: "#1F5A3E", scarf: "#1F5A3E" }], [0.74, 10.1, 3, "hang", "#A8382C", "#8892A2", 0.98, -0.2, { pack: "#1F3557", hat: "#D9DEE6", quilt: 1 }],
  [2.78, 2.3, 4, "hang", "#5D6E82", "#7E7768", 1.0, -0.12, { hat: "#7C1F2A" }], [2.72, 9.2, 1, "bar", "#2E4A3A", "#77808F", 1.01, 0.1, { hood: 1, hat: "#C98A3A" }],
  [-1.95, -2.2, 0, "hang", "#8A8F98", "#6D7789", 1.0, 0.1, { hood: 1 }], [1.05, -2.2, 1, "hang", "#C0A05A", "#6E7788", 0.99, -0.1, { hat: "#23344E", pack: "#5B2434" }], [-4.95, -2.2, 2, "hang", "#2F5C6E", "#3A4250", 0.98, 0.16, { scarf: "#E3C27A" }],
];
