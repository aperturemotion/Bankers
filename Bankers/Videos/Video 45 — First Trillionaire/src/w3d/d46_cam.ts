// @ts-nocheck
// ★ V45 REBUILD builder D — the desk's camera: every framing is a view of a real thing on the desk (the calendar's page, a monitor, the
//   phone, the certificates), composed on the vertical centre line, the subject in the upper two thirds (captions at y ≈ 1500).
//   view(target, az°, el°, dist, fov, lift) → a shot pose in WORLD coords: the camera `dist` from `target` along azimuth az (0 = +z, toward
//   the chair) and elevation el; `lift` moves the aim below the subject so the subject sits higher in the frame.
import { T46, at46, TOP46, CAL46, MON46, monL, monR, monPt, PHONE46, CERTS46, STACK46 } from "./d46_lay";

const D2R = Math.PI / 180;
export const view = (tg, az, el, dist, fov = 30, lift = 0) => {
  const a = az * D2R, e = el * D2R;
  const pos = [tg[0] + dist * Math.sin(a) * Math.cos(e), tg[1] + dist * Math.sin(e), tg[2] + dist * Math.cos(a) * Math.cos(e)];
  return { pos: at46(pos), target: at46([tg[0], tg[1] - lift, tg[2]]), fov };
};
// the calendar page's centre (the pad's face, tilted back 15°, turned by CAL46.yaw)
const T15 = 15 * D2R;
export const CAL_C = (() => {
  const y = 0.0026 + 0.133 * Math.cos(T15) + 0.003 * Math.sin(T15), z = -0.133 * Math.sin(T15) + 0.003 * Math.cos(T15);
  return [CAL46.x + z * Math.sin(CAL46.yaw), TOP46 + y, CAL46.z + z * Math.cos(CAL46.yaw)];
})();
export const CAL_AZ = CAL46.yaw / D2R;
export const ML = monPt(monL, 0.5, 0.5), MR = monPt(monR, 0.5, 0.5);
export const ML_AZ = monL.yaw / D2R, MR_AZ = monR.yaw / D2R;
export const PH = [PHONE46.x, TOP46 + 0.009, PHONE46.z], PH_AZ = PHONE46.yaw / D2R;
// makeCam (Main) adds a slow idle drift to the POSITION (up to 6 cm in x): at 25 cm from the phone that swung the view 20°. Each pose is
// pre-compensated by the drift at the frame its framing matters (fc, default b + 12), so the drift becomes a slow orbit about the subject.
const drift = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
const sh = (a, b, v, extra = {}) => { const d = drift(extra.fc ?? b + 12); const { fc, ...rest } = extra; return { a, b, ...v, pos: [v.pos[0] - d[0], v.pos[1] - d[1], v.pos[2] - d[2]], ...rest }; };

// ── the framings (tuned on stills) ────────────────────────────────────────────────────────────────────────────────────────
export const F = {
  cal: (d = 0.8, daz = 0, el = 22) => view(CAL_C, CAL_AZ + daz, el, d, 30, 0.02),
  chart: (d = 1.6, daz = 0, el = 6, lift = 0.12) => view(ML, ML_AZ + daz, el, d, 30, lift),
  quote: (d = 1.6, daz = 0, el = 6, lift = 0.12) => view(MR, MR_AZ + daz, el, d, 30, lift),
  phone: (d = 0.26, daz = 0, el = 74) => view(PH, PH_AZ + daz, el, d, 30, 0.0),
  cert: (c, d = 0.62, daz = 0, el = 42) => view([c.x, TOP46 + 0.005, c.z], daz, el, d, 30, 0.07),
  stack: (d = 0.9, daz = -12, el = 32) => view([STACK46.x, TOP46 + 0.04, STACK46.z], daz, el, d, 30, 0.045),
};

export const shotsDay = () => {
  const t = T46(), w = t.W.day;
  return [
    sh(w.start, w.start, F.cal(1.1, 3, 22), { cut: true, fc: w.start }),
    sh(w.start + 1, w.end + 10, F.cal(1.0, 1, 21), { fc: w.start + 20 }),
  ];
};
export const shotsTop = () => {
  const t = T46(), w = t.W.top;
  return [
    sh(w.start, w.start, F.cal(1.02, -3, 20), { cut: true, fc: w.start }),
    sh(w.start + 1, t.highest - 4, F.cal(0.96, -2, 20), { fc: t.highest - 10 }),
    sh(t.highest - 10, t.highest + 34, F.chart(2.3, 5, 7)),
    sh(t.highest + 26, w.end + 8, F.chart(2.0, 1, 6), { fc: t.tril145 }),
  ];
};
export const shotsSlide = () => {
  const t = T46(), w = t.W.slide;
  return [
    sh(w.start, w.start, F.chart(2.15, 13, 9), { cut: true, fc: w.start }),
    sh(w.start + 1, t.called - 6, F.chart(2.0, 9, 8), { fc: t.fell }),
    // "He called himself" — hard cut to the phone lying dark on the walnut; a slow push down onto it as it wakes on "former"
    sh(t.called - 4, t.called - 4, F.phone(0.29, 0, 71), { cut: true, fc: t.called - 4 }),
    sh(t.called - 3, t.by - 4, F.phone(0.205, 0, 75), { fc: t.former + 8 }),
    sh(t.by - 2, t.by - 2, F.chart(2.2, -6, 6), { cut: true, fc: t.by - 2 }),
    sh(t.by - 1, w.end + 8, F.chart(2.0, -1, 6), { fc: t.b700 }),
  ];
};
export const shotsSwings = () => {
  const t = T46(), w = t.W.swings;
  return [
    sh(w.start, w.start, F.cert(CERTS46.spacex, 1.1, -10, 36), { cut: true, fc: w.start }),
    sh(w.start + 1, t.spacex - 6, F.cert(CERTS46.spacex, 1.02, -6, 36), { fc: t.spacex }),
    sh(t.spacex - 12, t.tesla + 15, F.cert(CERTS46.tesla, 1.02, 6, 36), { fc: t.tesla + 8 }),
    sh(t.tesla + 9, t.moves + 6, F.quote(2.3, -5, 8)),
    sh(t.moves - 6, t.october - 2, F.quote(2.15, -3, 7)),
    sh(t.october - 8, t.october + 22, F.chart(2.3, 5, 7)),
    sh(t.october + 14, w.end + 8, F.chart(2.0, 1, 6), { fc: t.days3 }),
  ];
};
export const shotsDec4 = () => {
  const t = T46(), w = t.W.dec4;
  return [
    sh(w.start, w.start, F.cal(1.04, 3, 20), { cut: true, fc: w.start }),
    sh(w.start + 1, t.both - 6, F.cal(0.96, 1, 20), { fc: t.dec4 }),
    sh(t.both - 4, t.both - 4, F.quote(2.25, -6, 7), { cut: true, fc: t.both - 4 }),
    sh(t.both - 3, t.fell2 + 6, F.quote(2.0, -1, 7), { fc: t.stocks }),
    sh(t.fell2 - 5, t.lost + 11, F.chart(2.3, 5, 7)),
    sh(t.lost - 2, w.end + 8, F.chart(2.0, 1, 6), { fc: t.b36 }),
  ];
};
export const shotsLessonD = () => {
  const t = T46(), w = t.W.lessonD;
  return [
    sh(w.start, w.start, F.stack(0.98, -22, 33), { cut: true, fc: w.start }),
    sh(w.start + 1, t.shares - 4, F.stack(0.9, -6, 30), { fc: t.shares - 14 }),
    sh(t.shares - 16, t.todays, F.quote(2.3, -5, 8)),
    sh(t.todays - 8, w.end + 8, F.quote(2.0, -1, 7), { fc: t.changes }),
  ];
};
