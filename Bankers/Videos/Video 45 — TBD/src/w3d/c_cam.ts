// @ts-nocheck
// ★ V40 builder C — camera helpers for start / order / debt (local → world, an orbit pose round a target)
export const toW = (O) => (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
/** a camera pose round a target: azimuth from +z toward +x, elevation above the horizontal (degrees), distance (m) */
export const orb = (tg, az, el, D) => { const A = (az * Math.PI) / 180, E = (el * Math.PI) / 180; return [tg[0] + D * Math.cos(E) * Math.sin(A), tg[1] + D * Math.sin(E), tg[2] + D * Math.cos(E) * Math.cos(A)]; };
// makeCam adds a slow idle drift to every pose (kit.tsx: ±6 cm x, ±4 cm y, ±5 cm z). For a near-top-down close-up (0.3 m over a slip)
// that drift would swing the picture's roll by tens of degrees, so a pose that must land EXACTLY (a match cut) subtracts the drift it
// will receive at the frame it must be exact on.
export const drift = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
export const undrift = (p, f) => { const d = drift(f); return [p[0] - d[0], p[1] - d[1], p[2] - d[2]]; };
