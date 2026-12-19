// @ts-nocheck
// ★ V45 REBUILD builder D — THE DESK AT NIGHT: print and surfaces (canvas, always through kit.canvasTex → drawn with the house faces).
//   · calPage46(dow, month, day)   a tear-off desk calendar leaf (0.19 × 0.235 m): the weekday band, the month, the huge day, the year
//                                  (no week strip — only the dates the film names are printed)
//   · towerTex46(seed)             a night office tower's façade: mullion grid, lit and dark windows (emissive map)
//   · phoneBackTex46()             nothing printed — brushed aluminium grain for the phone's frame
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { BODY, FIGURE } from "./fonts3d";

const capFont = (c, weight, fam, cap) => { c.font = `${weight} 200px ${fam}`; const a = c.measureText("H").actualBoundingBoxAscent || 146; return (200 * cap) / a; };
const text = (c, s, x, y, { weight = 400, fam = FIGURE, cap = 40, color = "#111", align = "center", track = 0 } = {}) => {
  const px = capFont(c, weight, fam, cap);
  c.save(); c.translate(x, y);
  c.font = `${weight} ${px}px ${fam}`; c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic";
  if ("letterSpacing" in c) c.letterSpacing = `${track}px`;
  c.fillText(s, align === "center" ? track / 2 : 0, 0);
  const m = c.measureText(s).width;
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.restore();
  return m;
};

export const PAGE46 = { w: 0.19, h: 0.235, holeX: 0.055 };
/** one leaf of the pad (1000 × 1236 units). big → 2048 px wide (the camera comes within 30 cm) */
export const calPage46 = (dow, month, day, big = true) => canvasTex(`d46_cal_${month}_${day}_${big ? 2 : 1}`, big ? 2048 : 1024, big ? 2532 : 1266, (c, w, h) => {
  const u = w / 1000, INK = "#0B2547", BLUE = "#0B4EA8";
  c.fillStyle = "#F4F0E2"; c.fillRect(0, 0, w, h);
  // paper fibre
  for (let i = 0; i < 14000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "120,110,80" : "255,255,250"},${0.02 + rnd(i + 1) * 0.04})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1.4 * u, 1.4 * u); }
  for (let i = 0; i < 260; i++) { c.strokeStyle = `rgba(110,100,70,${0.05 + rnd(i * 3) * 0.06})`; c.lineWidth = 0.8 * u; const x = rnd(i * 7) * w, y = rnd(i * 11) * h, a = rnd(i * 13) * 6.28, L = (8 + rnd(i) * 20) * u; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); c.stroke(); }
  // the band with the weekday; the two punched holes the rings pass through
  const g = c.createLinearGradient(0, 0, 0, 215 * u); g.addColorStop(0, "#0A4596"); g.addColorStop(1, BLUE);
  c.fillStyle = g; c.fillRect(0, 0, w, 215 * u);
  c.fillStyle = "#083A80"; c.fillRect(0, 209 * u, w, 6 * u);
  for (const s of [-1, 1]) {
    const hx = (0.5 + (s * PAGE46.holeX) / PAGE46.w) * w, hy = 52 * u;
    c.fillStyle = "#06244F"; c.beginPath(); c.arc(hx, hy, 23 * u, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "rgba(255,255,255,0.35)"; c.lineWidth = 3 * u; c.beginPath(); c.arc(hx, hy, 29 * u, 0, Math.PI * 2); c.stroke();
  }
  text(c, dow, w / 2, 182 * u, { weight: 800, fam: BODY, cap: 80 * u, color: "#FFFFFF", track: 22 * u });
  // the month (fitted to the leaf with margin), the day, the year between rules
  const mcap = month.length > 6 ? 150 * u : 200 * u;
  text(c, month, w / 2, 470 * u, { cap: mcap, color: INK, track: (month.length > 6 ? 14 : 30) * u });
  text(c, String(day), w / 2, 960 * u, { cap: 430 * u, color: INK, track: 4 * u });
  const yw = text(c, "2026", w / 2, 1118 * u, { cap: 92 * u, color: BLUE, track: 22 * u });
  c.fillStyle = INK;
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? 60 * u : w / 2 + yw / 2 + 40 * u, x1 = s < 0 ? w / 2 - yw / 2 - 40 * u : w - 60 * u;
    c.fillRect(x0, 1068 * u, x1 - x0, 5 * u); c.fillRect(x0, 1084 * u, x1 - x0, 2 * u);
  }
  // the perforation the leaf tears along (top), a soft shade toward the binding and the foot
  c.fillStyle = "rgba(20,30,50,0.25)"; for (let x = 8 * u; x < w; x += 22 * u) c.fillRect(x, 226 * u, 10 * u, 3 * u);
  const s = c.createLinearGradient(0, 0, 0, h); s.addColorStop(0, "rgba(0,10,30,0.10)"); s.addColorStop(0.08, "rgba(0,0,0,0)"); s.addColorStop(0.94, "rgba(0,0,0,0)"); s.addColorStop(1, "rgba(30,25,10,0.10)");
  c.fillStyle = s; c.fillRect(0, 0, w, h);
});
export const leafBack46 = () => canvasTex("d46_leafback", 512, 632, (c, w, h) => {
  c.fillStyle = "#EDE8D8"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(120,110,80,${0.02 + rnd(i + 9) * 0.04})`; c.fillRect(rnd(i + 2) * w, rnd(i + 5) * h, 1.2, 1.2); }
  // the next leaf's print showing through a little (mirrored, faint): only the band
  c.fillStyle = "rgba(11,78,168,0.10)"; c.fillRect(0, 0, w, 110);
});

/** a night office tower's façade: floors of window bays between mullions, some lit (warm-white / cool), most dark-blue glass.
 *  One tile = `fl` floors × `bays` bays; the map is used as color + emissive. */
export const towerTex46 = (seed = 1, lit = 0.28) => canvasTex(`d46_tower2_${seed}_${lit}`, 512, 1024, (c, w, h) => {
  const fl = 32, bays = 12, fh = h / fl, bw = w / bays;
  c.fillStyle = "#050D1C"; c.fillRect(0, 0, w, h);
  for (let j = 0; j < fl; j++) for (let i = 0; i < bays; i++) {
    const r = rnd(seed * 977 + j * 31 + i * 7.3), on = r < lit || (rnd(seed * 13 + j * 3.1) < 0.08 && r < 0.75);
    const x = i * bw + bw * 0.1, y = j * fh + fh * 0.18, ww = bw * 0.8, hh = fh * 0.66;
    if (on) {
      const warm = rnd(seed + j * 5 + i * 3) < 0.3;
      const k = 0.55 + 0.45 * rnd(seed * 3 + j * 11 + i);
      c.fillStyle = warm ? `rgba(255,${Math.round(205 + 30 * k)},${Math.round(150 + 50 * k)},${0.65 + 0.35 * k})` : `rgba(${Math.round(170 + 50 * k)},${Math.round(205 + 30 * k)},255,${0.6 + 0.4 * k})`;
      c.fillRect(x, y, ww, hh);
      // blinds / a partition line in some
      if (rnd(seed + i * 9 + j) < 0.4) { c.fillStyle = "rgba(0,0,0,0.25)"; for (let b = 0; b < hh; b += 3) c.fillRect(x, y + b, ww, 1); }
    } else {
      c.fillStyle = `rgba(${8 + 14 * r},${20 + 22 * r},${46 + 34 * r},0.95)`; c.fillRect(x, y, ww, hh);
    }
  }
  // spandrels between floors
  c.fillStyle = "rgba(10,22,44,0.9)"; for (let j = 0; j < fl; j++) c.fillRect(0, j * fh, w, fh * 0.12);
});

/** brushed aluminium (phone frame, monitor stands) */
export const brushed46 = () => {
  const t = canvasTex("d46_brushed", 512, 512, (c, w, h) => {
    c.fillStyle = "#9AA3AE"; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y++) { c.fillStyle = `rgba(${rnd(y) < 0.5 ? "255,255,255" : "40,48,60"},${0.04 + 0.08 * rnd(y * 3.3)})`; c.fillRect(0, y, w, 1); }
  });
  return t;
};
