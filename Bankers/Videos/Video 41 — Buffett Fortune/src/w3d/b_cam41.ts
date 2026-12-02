// @ts-nocheck
// V41 builder B — camera helpers for THE DESK (copied from V40 b_cam.ts): kit.makeCam adds a slow ±6 cm idle drift to every pose; at a
// 0.4 m close-up on a page that tilts the view by several degrees, so each pose is undrifted at the frame it lands on.
export const drift = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
export const undrift = (p, f) => { const d = drift(f); return [p[0] - d[0], p[1] - d[1], p[2] - d[2]]; };
export const undriftShots = (shots) => shots.map((s) => ({ ...s, pos: undrift(s.pos, s.at ?? (s.cut ? s.a + 1 : s.b)) }));
/** a camera pose looking at a local target from `dist` metres at elevation `el`° (0 = level, 90 = straight down) and azimuth `az`°
 *  (0 = from +z, positive = from the right); origin O added → WORLD coordinates */
export const look = (O, t, dist, el, az = 0, fov = 36, extra = {}) => {
  const e = (el * Math.PI) / 180, a = (az * Math.PI) / 180;
  const pos = [t[0] + dist * Math.cos(e) * Math.sin(a), t[1] + dist * Math.sin(e), t[2] + dist * Math.cos(e) * Math.cos(a)];
  return { pos: [pos[0] + O[0], pos[1] + O[1], pos[2] + O[2]], target: [t[0] + O[0], t[1] + O[1], t[2] + O[2]], fov, ...extra };
};
