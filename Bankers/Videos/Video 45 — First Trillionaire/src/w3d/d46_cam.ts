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

// ── the man from behind (SLIDE): a world-pose from desk-local camera + aim (drift-compensated at fc) ──────────────────────
const raw = (pos, tg, fov) => ({ pos: at46(pos), target: at46(tg), fov });
const PHN = [PHONE46.x, TOP46 + 0.014, PHONE46.z];   // the phone's glass
// behind him, high over his right shoulder: the back of his head and his right shoulder soft at the left, the desk, his hands, the phone
export const OTS0 = raw([0.28, 1.95, 1.55], [0.14, 0.97, 0.2], 36);
export const OTS1 = raw([0.275, 1.86, 1.40], [0.17, 0.91, 0.25], 34);
// the push over his shoulder down onto the phone: the post fills the frame (the camera ends 0.30 m off the glass, looking down at ~70°)
// dz shifts the aim toward the man (+z), which lifts the phone in the frame so the caption sits below the post card
const onPhone = (d, fov, dz = 0, ux = -0.033, uy = 0.94, uz = 0.33) => { const n = Math.hypot(ux, uy, uz); const T: [number, number, number] = [PHN[0], PHN[1], PHN[2] + dz]; return raw([T[0] + d * ux / n, T[1] + d * uy / n, T[2] + d * uz / n], T, fov); };
export const PH1 = onPhone(0.34, 25, 0.015);

export const shotsTop = () => {
  const t = T46(), w = t.W.top;
  return [
    sh(w.start, w.start, F.chart(2.15, 4, 7), { cut: true, fc: w.start }),
    sh(w.start + 1, w.end + 8, F.chart(2.08, 1, 6), { fc: t.tril145 }),
  ];
};
export const shotsSlide = () => {
  const t = T46(), w = t.W.slide;
  return [
    sh(w.start, w.start, F.chart(2.15, 9, 8), { cut: true, fc: w.start }),
    sh(w.start + 1, t.manA - 4, F.chart(2.0, 6, 7), { fc: t.falling }),
    // "On July twenty-fourth," — hard cut to the man from behind; a slow push over his shoulder onto the phone, the post whole by "Former"
    sh(t.manA, t.manA, OTS0, { cut: true, fc: t.manA }),
    sh(t.manA + 1, t.posted - 2, OTS1, { fc: t.jul24 }),
    sh(t.posted - 4, t.former - 6, PH1, { fc: t.former }),
    sh(t.former - 4, t.manB - 4, onPhone(0.33, 25, 0.018), { fc: t.manB - 20 }),
    // "Three days later," — hard cut back to the chart: JUL 27, BELOW $700 BILLION on "$700 billion."
    sh(t.manB, t.manB, F.chart(2.2, -6, 6), { cut: true, fc: t.manB }),
    sh(t.manB + 1, w.end + 8, F.chart(2.0, -1, 6), { fc: t.b700 }),
  ];
};
export const shotsOct = () => {
  const t = T46(), w = t.W.oct;
  return [
    sh(w.start, w.start, F.chart(2.25, 6, 7), { cut: true, fc: w.start }),
    sh(w.start + 1, t.again, F.chart(2.08, 2, 6), { fc: t.three3 }),
    sh(t.again - 10, w.end + 8, F.chart(2.04, 1, 6), { fc: w.end }),
  ];
};
export const shotsDec4 = () => {
  const t = T46(), w = t.W.dec4;
  return [
    sh(w.start, w.start, F.cal(1.04, 3, 20), { cut: true, fc: w.start }),
    sh(w.start + 1, t.both - 6, F.cal(0.96, 1, 20), { fc: t.dec4 }),
    sh(t.both - 4, t.both - 4, F.quote(2.25, -6, 7), { cut: true, fc: t.both - 4 }),
    sh(t.both - 3, t.fell2 + 8, F.quote(2.0, -1, 7), { fc: t.stocks }),
    sh(t.fell2 + 2, t.and2 - 2, F.chart(2.3, 5, 7)),
    sh(t.and2 - 8, w.end + 8, F.chart(2.08, 1, 6), { fc: t.b36 }),
  ];
};
