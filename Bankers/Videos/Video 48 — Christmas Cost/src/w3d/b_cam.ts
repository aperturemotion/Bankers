// @ts-nocheck
// V40 builder B — cancel makeCam's idle drift at a pose's own frame (kit.makeCam adds a slow ±6 cm drift to every pose: at a 20 cm
// close-up that tilts the view by up to 15°, so a matched landing must take it out at the frame it lands on).
export const drift = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
export const undrift = (p, f) => { const d = drift(f); return [p[0] - d[0], p[1] - d[1], p[2] - d[2]]; };
/** a shot list with every pos undrifted at the frame it matters (its `at`, else a + 1 for a cut, else b) */
export const undriftShots = (shots) => shots.map((s) => ({ ...s, pos: undrift(s.pos, s.at ?? (s.cut ? s.a + 1 : s.b)) }));
