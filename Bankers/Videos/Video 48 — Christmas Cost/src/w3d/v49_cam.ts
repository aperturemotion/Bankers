// @ts-nocheck
// ★ V46 v2, builder V — single-axis camera moves for Main's makeCam/smoothCam: a straight move from p0 to p1 (the target fixed, so the
//   view direction never turns), its progress shaped by an exponential ease-out, laid as short knots that smoothCam melts into one glide.
export const expoK = (t, k = 6) => (t <= 0 ? 0 : t >= 1 ? 1 : (1 - Math.pow(2, -k * t)) / (1 - Math.pow(2, -k)));
//   Every knot's `a` lies inside [a, b] — b must be ≤ the station's window end (Main merges all stations' shots by `a`); `bLast` lets the
//   final knot's ease run on past the window end (end + 8) so the camera keeps gliding until the next station's cut.
//   target: a fixed aim point, OR { offset: [dx, dy, dz] } — the aim travels with the camera, so the view direction never changes at all.
export const straightMove = (a, b, p0, p1, target, fov, { k = 6, step = 6, bLast = null } = {}) => {
  const aim = (p) => (target && target.offset ? [p[0] + target.offset[0], p[1] + target.offset[1], p[2] + target.offset[2]] : target);
  const out = [], n = Math.max(1, Math.round((b - a) / step));
  for (let i = 1; i <= n; i++) {
    const s = expoK(i / n, k);
    const pos = [p0[0] + (p1[0] - p0[0]) * s, p0[1] + (p1[1] - p0[1]) * s, p0[2] + (p1[2] - p0[2]) * s];
    out.push({ a: a + ((b - a) * (i - 1)) / n, b: a + ((b - a) * i) / n, pos, target: aim(pos), fov });
  }
  if (bLast != null && out.length) out[out.length - 1].b = Math.max(out[out.length - 1].b, bLast);
  return out;
};
