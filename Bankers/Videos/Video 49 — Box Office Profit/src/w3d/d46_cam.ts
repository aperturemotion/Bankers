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

// ★ V45 v6 PEAK (613–868) — Timur: "fully delete the person … he's closing all the important visuals"; "the calendar is not seen at all";
//   "on the computer the graph should be changing from 1.1 to 1.4". The man is gone; the camera now stands where he sat, a little to
//   the left, so the two things the scene is about share ONE frame: the tear-off calendar in front (its leaves fall FRIDAY JUNE 12 →
//   TUESDAY JUNE 16 on "Four days later,") and, right behind it, the left monitor's NET WORTH chart ($1.1 TRILLION, the line climbing
//   on "hit its all-time high," and PEAK $1.45 TRILLION rolling in on "$1.45 trillion."). One continuous glide: close on the calendar →
//   rising back so the chart's readout fills the upper frame over the calendar → a slow push onto the peak point ("That was the top.")
//   → easing back as the line turns down ("falling.").
const add = (p, d) => [p[0] + d[0], p[1] + d[1], p[2] + d[2]];
const PKP = monPt(monL, 0.12, 0.5);
export const shotsPeak = () => {
  const t = T46(), w = t.W.peak;
  const calA = view(CAL_C, CAL_AZ + 3, 13, 1.12, 30, 0.075);
  const calB = view(CAL_C, CAL_AZ + 2, 13, 1.0, 30, 0.07);
  const both = view([-0.5, 0.99, -0.02], 9, 8, 1.8, 30);
  const peak = view(monPt(monL, 0.33, 0.34), ML_AZ + 32, 7, 1.28, 30);
  const fall = view([-0.4, 0.98, -0.03], 3, 19, 1.8, 30);   // easing back over the keyboard: the line's fall, the desk
  return [
    sh(w.start, w.start, calA, { cut: true, fc: w.start }),
    sh(w.start + 1, t.stock, calB, { fc: t.later }),
    sh(t.stock + 2, t.high + 12, both, { fc: t.tril145 }),
    sh(t.forbes + 30, t.top + 4, peak, { fc: t.top }),
    sh(t.then, w.end + 8, fall, { fc: t.falling }),
  ];
};
// ★ V45 v5 POST (868–1001): the window corner, him standing at the glass, from behind over his right shoulder; the phone in his hand is
//   the frame's subject from the cut (it opens where PEAK's push into the phone ended); one slow push in until the post fills the frame
//   by "Former"; the city below through the glass behind it.
const PC = [5.15, 1.30, -0.84];
// ★ v6: the post sits in the top third of the real X layout, so the push ends on it (the aim moved ~4 cm up the screen, the lens longer)
const PT = [PC[0] + 0.007, PC[1] + 0.026, PC[2] - 0.022];
export const shotsPost = () => {
  const t = T46(), w = t.W.post;
  return [
    sh(w.start, w.start, raw([5.34, 1.95, -0.10], [PC[0] + 0.01, PC[1] + 0.02, PC[2]], 27), { cut: true, fc: w.start }),
    sh(w.start + 1, t.posted + 6, raw([5.33, 1.74, -0.44], [PC[0] + 0.005, PC[1] + 0.012, PC[2] - 0.006], 17), { fc: t.posted }),
    sh(t.posted + 6, t.former - 2, raw([5.325, 1.735, -0.45], PT, 11.5), { fc: t.former }),
    sh(t.former - 2, w.end + 8, raw([5.32, 1.735, -0.46], PT, 10.5), { fc: w.end }),
  ];
};
