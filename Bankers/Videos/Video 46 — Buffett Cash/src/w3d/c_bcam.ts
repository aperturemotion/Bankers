// @ts-nocheck
// ★ V41 builder C — camera helpers for plan / catch (local → world; cancel makeCam's idle drift at a matched landing).
export const toW = (O) => (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
export const drift = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
export const undrift = (p, f) => { const d = drift(f); return [p[0] - d[0], p[1] - d[1], p[2] - d[2]]; };
/** a pose round a target: azimuth from +z toward +x, elevation (degrees), distance (m) */
export const orb = (tg, az, el, D) => { const A = (az * Math.PI) / 180, E = (el * Math.PI) / 180; return [tg[0] + D * Math.cos(E) * Math.sin(A), tg[1] + D * Math.sin(E), tg[2] + D * Math.cos(E) * Math.cos(A)]; };
