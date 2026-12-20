// @ts-nocheck
// ★ V45 v5, builder W — OCTOBER's print: the paper wall calendar (OCTOBER 2026, a real autumn photograph on top, the month grid with the
//   right weekdays: Oct 1, 2026 is a Thursday) and the TV's business-news screen (two states and the 6-step roll between them).
import { canvasTex, rnd } from "./kit";
import { BODY, FIGURE, SERIF } from "./fonts3d";
import { compTex } from "./w46_pbr";

const spacing = (c, px) => { if ("letterSpacing" in c) c.letterSpacing = px + "px"; };
const speck = (c, w, h, n, dark, light, a, sz = 2, seed = 0) => {
  for (let i = 0; i < n; i++) { const k = i + seed; c.fillStyle = `rgba(${rnd(k) < 0.5 ? dark : light},${rnd(k + 1) * a})`; c.fillRect(rnd(k + 2) * w, rnd(k + 3) * h, sz, sz); }
};

// ── THE CALENDAR: 0.46 × 0.68 m sheet → 1536 × 2270 px (3339 px/m) ────────────────────────────────────────────────────────
export const CAL = { w: 0.46, h: 0.68, px: 1536, py: 2270, photoB: 860, headB: 1176, dowB: 1252, gridB: 2212, mx: 64 };
export const CELL = { w: (CAL.px - 2 * CAL.mx) / 7, h: (CAL.gridB - CAL.dowB) / 5 };
/** day d of October 2026 → its cell's number centre, in canvas px */
export const dayPx = (d) => { const col = (d + 3) % 7, row = Math.floor((d + 3) / 7); return [CAL.mx + (col + 0.5) * CELL.w, CAL.dowB + row * CELL.h + CELL.h * 0.42]; };
/** canvas px → the sheet's local metres (centre origin, y up) */
export const pxToM = ([x, y]) => [(x / CAL.px - 0.5) * CAL.w, (0.5 - y / CAL.py) * CAL.h];

export const calTex = () => compTex("w46_cal", CAL.px, CAL.py, ["tex/autumn_meadow/photo.jpg"], (c, w, h, [photo]) => {
  // the paper: a warm white stock with fibre
  c.fillStyle = "#F6F3EC"; c.fillRect(0, 0, w, h);
  speck(c, w, h, 36000, "120,110,90", "255,255,255", 0.05, 2, 3);
  for (let i = 0; i < 700; i++) { c.strokeStyle = `rgba(140,130,110,${rnd(i) * 0.07})`; c.lineWidth = 1; const x = rnd(i + 3) * w, y = rnd(i + 5) * h, a = rnd(i + 7) * 6.28; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 26, y + Math.sin(a) * 26); c.stroke(); }
  // the photograph (an autumn wood in October sun), full bleed across the top, under the wire binding's holes
  if (photo) { const ih = photo.height, iw = photo.width, ar = w / CAL.photoB, sw = Math.min(iw, ih * ar), sh = sw / ar; c.drawImage(photo, (iw - sw) / 2, (ih - sh) / 2, sw, sh, 0, 0, w, CAL.photoB); }
  const v = c.createLinearGradient(0, CAL.photoB - 40, 0, CAL.photoB); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,0.12)"); c.fillStyle = v; c.fillRect(0, CAL.photoB - 40, w, 40);
  // the binding holes (Wire-O, 26 punched holes along the top)
  c.fillStyle = "#2A2A2A"; for (let i = 0; i < 26; i++) { const x = 96 + (i * (w - 192)) / 25; c.beginPath(); c.ellipse(x, 30, 9, 13, 0, 0, 6.29); c.fill(); }
  // the month
  const ink = "#1A1D24", red = "#B5321F", blue = "#123A7A";
  c.textBaseline = "alphabetic"; c.textAlign = "left";
  c.fillStyle = ink; c.font = `400 190px ${SERIF}`; spacing(c, 2); c.fillText("October", CAL.mx - 4, CAL.photoB + 196); spacing(c, 0);
  c.textAlign = "right"; c.fillStyle = blue; c.font = `400 150px ${FIGURE}`; spacing(c, 6); c.fillText("2026", w - CAL.mx, CAL.photoB + 192); spacing(c, 0);
  c.fillStyle = ink; c.fillRect(CAL.mx, CAL.headB - 34, w - 2 * CAL.mx, 5);
  // the weekdays
  const dow = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  c.textAlign = "center"; c.font = `700 44px ${BODY}`; spacing(c, 6);
  dow.forEach((d, i) => { c.fillStyle = i === 0 ? red : ink; c.fillText(d, CAL.mx + (i + 0.5) * CELL.w, CAL.dowB - 26); });
  spacing(c, 0);
  // the grid: hairlines, the days before the 1st and after the 31st blank
  c.strokeStyle = "rgba(30,34,44,0.55)"; c.lineWidth = 3;
  for (let r = 0; r <= 5; r++) { c.beginPath(); c.moveTo(CAL.mx, CAL.dowB + r * CELL.h); c.lineTo(w - CAL.mx, CAL.dowB + r * CELL.h); c.stroke(); }
  for (let k = 0; k <= 7; k++) { c.beginPath(); c.moveTo(CAL.mx + k * CELL.w, CAL.dowB); c.lineTo(CAL.mx + k * CELL.w, CAL.gridB); c.stroke(); }
  c.fillStyle = "rgba(30,34,44,0.05)"; for (let k = 0; k < 4; k++) c.fillRect(CAL.mx + k * CELL.w + 2, CAL.dowB + 2, CELL.w - 4, CELL.h - 4);
  c.fillRect(CAL.mx + 6 * CELL.w + 2, CAL.dowB + 4 * CELL.h + 2, CELL.w - 4, CELL.h - 4);
  for (let d = 1; d <= 31; d++) {
    const [x, y] = dayPx(d), col = (d + 3) % 7;
    c.fillStyle = col === 0 ? red : ink; c.font = `600 104px ${BODY}`; c.textAlign = "center"; c.fillText(String(d), x, y + 38);
  }
  // the printer's foot line
  c.fillStyle = "rgba(30,34,44,0.6)"; c.font = `500 30px ${BODY}`; c.textAlign = "center"; spacing(c, 8); c.fillText("OCTOBER 2026", w / 2, h - 22); spacing(c, 0);
  const e = c.createLinearGradient(0, 0, w, h); e.addColorStop(0, "rgba(255,240,210,0.04)"); e.addColorStop(1, "rgba(0,0,0,0.06)"); c.fillStyle = e; c.fillRect(0, 0, w, h);
});

// ── THE TV: a business-news screen, 1600 × 900 px for a 0.70 × 0.394 m panel ─────────────────────────────────────────────
//   state A (on air from the cut): the SpaceX story card, "SPACEX" with its ticker NASDAQ: SPCX; state B rolls UP over it on
//   "trillionaire" (6 steps over 6 frames, like a real lower-third roll): ABOVE $1 TRILLION / OCTOBER 5–7, 2026 / BLOOMBERG
export const TV = { w: 0.58, h: 0.326, steps: 6 };
const screenBase = (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#0B2C63"); g.addColorStop(1, "#06183A"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = "rgba(120,170,240,0.10)"; c.lineWidth = 2;
  for (let x = 0; x < w; x += 80) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
  for (let y = 0; y < h; y += 80) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
};
const cardA = (c, w, h, y0) => {
  c.save(); c.beginPath(); c.rect(0, y0, w, h); c.clip();
  c.translate(0, y0);
  c.fillStyle = "#F2F5FA"; c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.font = `400 250px ${FIGURE}`; spacing(c, 14); c.fillText("SPACEX", w / 2, 470); spacing(c, 0);
  c.fillStyle = "#8FB6EE"; c.font = `700 70px ${BODY}`; spacing(c, 10); c.fillText("NASDAQ: SPCX", w / 2, 600); spacing(c, 0);
  c.restore();
};
const cardB = (c, w, h, y0) => {
  c.save(); c.beginPath(); c.rect(0, y0, w, h - y0); c.clip();
  c.translate(0, y0);
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0E3A80"); g.addColorStop(1, "#082452"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "#E9B949"; c.fillRect(0, 0, w, 12);
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.fillStyle = "#FFFFFF"; c.font = `700 92px ${BODY}`; spacing(c, 14); c.fillText("ABOVE", w / 2, 190); spacing(c, 0);
  c.font = `400 330px ${FIGURE}`; spacing(c, 4); c.fillText("$1 TRILLION", w / 2, 520); spacing(c, 0);
  c.fillStyle = "#E9B949"; c.font = `800 82px ${BODY}`; spacing(c, 8); c.fillText("OCTOBER 5–7, 2026", w / 2, 650); spacing(c, 0);
  c.fillStyle = "#AFC8EE"; c.font = `700 56px ${BODY}`; spacing(c, 12); c.fillText("BLOOMBERG", w / 2, 790); spacing(c, 0);
  c.restore();
};
/** k = 0 … TV.steps: 0 = card A, TV.steps = card B, between: B rolled up k/steps of the way */
export const tvTex = (k) => canvasTex("w46_tv_" + k, 1600, 900, (c, w, h) => {
  screenBase(c, w, h);
  const y0 = Math.round(h * (1 - k / TV.steps));
  if (k < TV.steps) cardA(c, w, h, 0);
  if (k > 0) cardB(c, w, h, y0);
  // the panel's faint pixel lines
  c.fillStyle = "rgba(0,0,0,0.06)"; for (let y = 0; y < h; y += 4) c.fillRect(0, y, w, 1);
});
