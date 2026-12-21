// @ts-nocheck
// ★ V47 builder C — every printed surface of the court, the rate sheet and the cutoff screen, drawn with kit.canvasTex (font-safe), cached
//   per key. Words/figures ONLY from BUILD47.md "What you may print"; everything else is blurred, unreadable dressing (fauxLines).
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";
import { rr, fauxLines } from "./ceq_kit";

export const NAVY = "#0B1F3A", BLUE = "#005DC8", INK = "#13233F";
const F = (w, px) => `${w} ${px}px ${BODY}`;
const paperGrain = (c, w, h, base = "#F4F1EA", seed = 1) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${rnd(seed + i) < 0.5 ? "0,0,0" : "255,255,255"},${0.025 + 0.03 * rnd(i * 3 + seed)})`; c.fillRect(rnd(i * 7 + seed) * w, rnd(i * 11 + seed) * h, 1 + 3 * rnd(i * 13), 1 + 3 * rnd(i * 17)); }
  const g = c.createRadialGradient(w * 0.5, h * 0.45, w * 0.2, w * 0.5, h * 0.5, w * 0.9); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(120,100,70,0.08)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
};
const ctr = (c, s, x, y, font, color, track = 0) => { c.font = font; c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "alphabetic"; if ("letterSpacing" in c) c.letterSpacing = `${track}px`; c.fillText(s, x, y); if ("letterSpacing" in c) c.letterSpacing = "0px"; };
/** text composited through a blur ONCE from a scratch canvas (unreadable dressing) */
const blurText = (c, s, x, y, font, color, blur, align = "left") => {
  const t = document.createElement("canvas"); const q = t.getContext("2d"); q.font = font; const mw = Math.ceil(q.measureText(s).width) + 4 * blur + 8;
  const px = parseInt(font.match(/(\d+)px/)[1], 10); t.width = mw; t.height = Math.ceil(px * 1.4 + 4 * blur);
  q.font = font; q.fillStyle = color; q.textBaseline = "alphabetic"; q.textAlign = "left"; q.fillText(s, 2 * blur + 4, px + 2 * blur);
  const x0 = align === "right" ? x - (mw - 4 * blur - 8) : x;
  c.save(); c.filter = `blur(${blur}px)`; c.drawImage(t, x0 - 2 * blur - 4, y - px - 2 * blur); c.restore();
};
const lft = (c, s, x, y, font, color, align = "left") => { c.font = font; c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic"; c.fillText(s, x, y); };

// ── COURT ────────────────────────────────────────────────────────────────────────────────────────────
/** the inscription band over the portico: limestone tone, the name cut in two lines (V-cut look: dark floor, lit lower-right edge) */
export const friezeTex = () => canvasTex("ceq_frieze2", 2048, 400, (c, w, h) => {
  c.fillStyle = "#C9BBA2"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1800; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "60,45,30" : "255,250,235"},${0.03 + 0.04 * rnd(i * 5)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 2 + 6 * rnd(i * 9), 1 + 3 * rnd(i * 11)); }
  // block joints of the stone courses
  c.strokeStyle = "rgba(70,55,40,0.35)"; c.lineWidth = 2;
  for (let x = 0; x < w; x += 512) { c.beginPath(); c.moveTo(x + 1, 0); c.lineTo(x + 1, h); c.stroke(); }
  const cut = (s, y) => {
    ctr(c, s, w / 2 + 4, y + 4, F(700, 132), "rgba(255,246,228,0.55)", 22);   // the lit lower edge of the V-cut
    ctr(c, s, w / 2, y, F(700, 132), "#5E4E3A", 22);                            // the cut's shadowed floor
    ctr(c, s, w / 2 - 2, y - 2, F(700, 132), "rgba(40,30,20,0.35)", 22);
  };
  cut("UNITED STATES", 170); cut("DISTRICT COURT", 340);
});
/** the US flag (canvas, 1.9 : 1): 13 stripes, the blue canton with 50 stars */
export const flagTex = () => canvasTex("ceq_flag", 1216, 640, (c, w, h) => {
  const sh = h / 13;
  for (let i = 0; i < 13; i++) { c.fillStyle = i % 2 ? "#F4F4F2" : "#B22234"; c.fillRect(0, i * sh, w, sh + 1); }
  const cw = w * 0.4, ch = sh * 7; c.fillStyle = "#3C3B6E"; c.fillRect(0, 0, cw, ch);
  const star = (x, y, r) => { c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr2 = k % 2 ? r * 0.38 : r; c.lineTo(x + rr2 * Math.cos(a), y + rr2 * Math.sin(a)); } c.closePath(); c.fill(); };
  c.fillStyle = "#FFFFFF";
  for (let row = 0; row < 9; row++) { const n = row % 2 ? 5 : 6; for (let k = 0; k < n; k++) star(cw / 12 * (row % 2 ? 2 + 2 * k : 1 + 2 * k), ch / 10 * (row + 1), sh * 0.32); }
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(0,0,0,${0.03 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, 0, 2, h); }   // weave
});
/** the filing on the bench: the court caption, the case number, the title in two lines, blurred body text */
export const courtDocTex = () => canvasTex("ceq_courtdoc6", 2048, 2648, (c, w, h) => {
  paperGrain(c, w, h, "#F6F4EE", 3);
  // laid out for the close hold (615–624): the court name, then the case number and the title as one block in the top third
  const sq = (s, y, font, color, sx, track = 0) => { c.save(); c.translate(w / 2, y); c.scale(sx, 1); ctr(c, s, 0, 0, font, color, track); c.restore(); };
  ctr(c, "UNITED STATES DISTRICT COURT", w / 2, 200, F(700, 80), INK, 4);
  ctr(c, "NORTHERN DISTRICT OF GEORGIA", w / 2, 300, F(600, 66), INK, 4);
  c.fillStyle = INK; c.fillRect(150, 360, w - 300, 5);
  // the case number, one centred line (condensed so it fits the close crop)
  sq("CASE 1:22-CV-3072", 575, F(800, 150), INK, 0.88, 2);
  c.fillStyle = INK; c.fillRect(150, 660, w - 300, 5);
  // the title, two lines, condensed bold (cap ≈ 150 px of 2048)
  sq("EQUIFAX DENIES", 920, F(800, 206), NAVY, 0.78);
  sq("WRONGDOING", 1170, F(800, 206), NAVY, 0.78);
  c.fillRect(150, 1290, w - 300, 4);
  // the parties / body (blurred bars, unreadable)
  fauxLines(c, 170, 1420, w - 340, 12, 86, 46, "rgba(25,35,55,0.36)", 17, 2.4);
  // line numbers in the left margin (pleading paper), blurred
  c.fillStyle = "rgba(40,50,70,0.3)"; for (let i = 0; i < 26; i++) c.fillRect(70, 160 + i * 96, 26, 22);
  c.fillStyle = "rgba(160,40,40,0.18)"; c.fillRect(118, 0, 3, h); // the pleading margin rule
});
/** the settlement agreement on the counsel table */
export const settleDocTex = () => canvasTex("ceq_settle3", 2048, 2648, (c, w, h) => {
  paperGrain(c, w, h, "#F7F5EF", 5);
  ctr(c, "UNITED STATES DISTRICT COURT", w / 2, 210, F(700, 80), INK, 4);
  ctr(c, "CASE 1:22-CV-3072", w / 2, 320, F(700, 76), INK, 4);
  c.fillStyle = INK; c.fillRect(160, 400, w - 320, 5);
  ctr(c, "SETTLEMENT", w / 2, 720, F(800, 300), NAVY, 6);
  c.fillRect(160, 830, w - 320, 4);
  fauxLines(c, 180, 990, w - 360, 14, 90, 48, "rgba(25,35,55,0.36)", 21, 2.4);
  // the signature lines (blurred, no names)
  c.fillStyle = "rgba(25,35,55,0.6)"; c.fillRect(180, 2330, 760, 4); c.fillRect(1110, 2330, 760, 4);
  fauxLines(c, 180, 2400, 600, 1, 60, 40, "rgba(25,35,55,0.45)", 31, 2.4, false); fauxLines(c, 1110, 2400, 600, 1, 60, 40, "rgba(25,35,55,0.45)", 37, 2.4, false);
});
/** a legal pad page (yellow, ruled, a few blurred handwritten lines) */
export const padTex = () => canvasTex("ceq_pad", 512, 768, (c, w, h) => {
  c.fillStyle = "#F3E7A2"; c.fillRect(0, 0, w, h);
  c.fillStyle = "rgba(70,110,170,0.45)"; for (let y = 110; y < h; y += 28) c.fillRect(0, y, w, 1.5);
  c.fillStyle = "rgba(200,60,60,0.5)"; c.fillRect(70, 0, 2, h); c.fillRect(76, 0, 2, h);
  fauxLines(c, 90, 165, 360, 6, 56, 18, "rgba(20,30,80,0.55)", 41, 1.3);
});
/** window glass at dusk (gradient + far lights), for the courtroom's tall windows */
export const duskTex = () => canvasTex("ceq_dusk", 256, 512, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0A2550"); g.addColorStop(0.7, "#24508C"); g.addColorStop(1, "#3B6AA6");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,${200 + 40 * rnd(i)},140,${0.3 + 0.5 * rnd(i * 3)})`; c.fillRect(rnd(i * 5) * w, h * (0.72 + 0.26 * rnd(i * 7)), 3, 3); }
});
/** lit office windows of the courthouse wings and the far skyline (warm interiors, ceiling lights, blinds) */
export const officeWinTex = (lit) => canvasTex("ceq_offwin_" + lit, 256, 384, (c, w, h) => {
  if (!lit) { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0E2343"); g.addColorStop(1, "#17345C"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = "rgba(150,190,240,0.12)"; c.fillRect(0, 0, w * 0.4, h); return; }
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#FFE2AE"); g.addColorStop(1, "#C98E4E"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "rgba(90,60,30,0.45)"; for (let y = 0; y < h * 0.45; y += 10) c.fillRect(0, y, w, 4);   // blinds half down
  c.fillStyle = "rgba(60,40,25,0.55)"; c.fillRect(w * 0.1, h * 0.7, w * 0.8, h * 0.06); c.fillRect(w * 0.6, h * 0.55, w * 0.25, h * 0.15);
});

// ── RATE SHEET ───────────────────────────────────────────────────────────────────────────────────────
/** rows (top → bottom); only 7.40 % and 7.15 % are legible; the others and every score band are blurred */
export const RATE_ROWS = [{ r: "7.9x%", ok: false }, { r: "7.65%", ok: false }, { r: "7.40%", ok: true }, { r: "7.15%", ok: true }, { r: "6.9x%", ok: false }, { r: "6.6x%", ok: false }];
export const RS = { w: 2048, h: 2650, rowY0: 1020, rowH: 220, rateX: 1840, bandX: 210 };   // canvas layout (the row centre = rowY0 + i·rowH + rowH/2)
export const rateSheetTex = () => canvasTex("ceq_ratesheet5", RS.w, RS.h, (c, w, h) => {
  paperGrain(c, w, h, "#F7F6F1", 9);
  // a plain lender letterhead band (no brand): a navy rule and the sheet's title
  c.fillStyle = NAVY; c.fillRect(0, 0, w, 54);
  lft(c, "RATE SHEET", 170, 330, F(800, 210), NAVY);
  lft(c, "30-YEAR FIXED", 176, 520, F(700, 128), BLUE);
  // effective-date / lock-period dressing, blurred
  fauxLines(c, 180, 660, 900, 2, 70, 44, "rgba(30,45,70,0.55)", 51, 2.4);
  c.fillStyle = NAVY; c.fillRect(150, 860, w - 300, 6);
  // column heads (blurred)
  c.save(); c.filter = "blur(3px)"; c.fillStyle = "rgba(30,45,70,0.6)"; c.fillRect(210, 930, 360, 42); c.fillRect(1500, 930, 340, 42); c.restore();
  RATE_ROWS.forEach((row, i) => {
    const y0 = RS.rowY0 + i * RS.rowH, cy = y0 + RS.rowH / 2;
    if (i % 2 === 1) { c.fillStyle = "rgba(0,93,200,0.06)"; c.fillRect(150, y0, w - 300, RS.rowH); }
    c.fillStyle = "rgba(11,31,58,0.25)"; c.fillRect(150, y0 + RS.rowH - 3, w - 300, 3);
    // the score band: small and blurred (never a legible score)
    fauxLines(c, RS.bandX, cy + 34, 330, 1, 60, 64, "rgba(20,35,60,0.55)", 101 + i, 9, false);
    // dotted leader
    c.fillStyle = "rgba(11,31,58,0.3)"; for (let x = 900; x < 1380; x += 26) c.fillRect(x, cy + 8, 9, 9);
    if (row.ok) lft(c, row.r, RS.rateX, cy + 72, F(800, 200), NAVY, "right");
    else fauxLines(c, RS.rateX - 420, cy + 50, 420, 1, 60, 110, "rgba(11,31,58,0.5)", 201 + i, 16, false);
  });
  fauxLines(c, 180, 2440, w - 360, 2, 64, 36, "rgba(30,45,70,0.45)", 61, 2.2);
});
/** a manila folder face (blank) and a business-card-free desk calendar pad etc. are plain materials; the monitor in the background */
export const bgScreenTex = () => canvasTex("ceq_bgscreen", 512, 320, (c, w, h) => {
  c.fillStyle = "#E9EFF7"; c.fillRect(0, 0, w, h); c.fillStyle = NAVY; c.fillRect(0, 0, w, 34);
  fauxLines(c, 30, 80, 300, 7, 30, 14, "rgba(30,45,70,0.5)", 71, 1.8);
  c.fillStyle = "rgba(0,93,200,0.25)"; c.fillRect(360, 70, 120, 200);
});

// ── CUTOFF ───────────────────────────────────────────────────────────────────────────────────────────
// the lender's approval screen (2048 × 1152 canvas = the monitor's 0.597 × 0.336 m panel). Layout constants are shared with the moving
// marker and the badge meshes (ceq_cutoff.tsx) so they sit exactly on the bar. Big type: the camera settles close on the bar.
export const SC = { w: 2048, h: 1152, barX0: 200, barX1: 1900, barY: 720, barH: 70, cut: 1290 };
export const screenTex = () => canvasTex("ceq_screen7", SC.w, SC.h, (c, w, h) => {
  c.fillStyle = "#EEF2F8"; c.fillRect(0, 0, w, h);
  c.fillStyle = NAVY; c.fillRect(0, 0, w, 104);
  lft(c, "CREDIT REQUEST", 64, 70, F(700, 50), "#FFFFFF");
  c.save(); c.filter = "blur(2px)"; c.fillStyle = "rgba(255,255,255,0.5)"; c.fillRect(1560, 40, 160, 24); c.fillRect(1760, 40, 220, 24); c.restore();
  // the card
  c.fillStyle = "#FFFFFF"; rr(c, 110, 140, w - 170, h - 175, 28); c.fill();
  c.strokeStyle = "rgba(11,31,58,0.12)"; c.lineWidth = 3; c.stroke();
  lft(c, "LOAN APPLICATION", 744, 218, F(700, 46), "rgba(11,31,58,0.55)");
  lft(c, "CREDIT SCORE", 740, 326, F(800, 94), NAVY);
  const { barX0, barX1, barY, barH, cut } = SC;
  // the CUTOFF line and its label (above the line)
  c.fillStyle = NAVY; c.fillRect(cut - 7, 590, 14, 330);
  ctr(c, "CUTOFF", cut, 562, F(800, 176), NAVY, 2);
  // the score bar: a smooth blue ramp; ticks without numbers
  const g = c.createLinearGradient(barX0, 0, barX1, 0); g.addColorStop(0, "#CBD8EA"); g.addColorStop(1, "#2F6FC4");
  c.fillStyle = g; rr(c, barX0, barY - barH / 2, barX1 - barX0, barH, barH / 2); c.fill();
  c.fillStyle = NAVY; c.fillRect(cut - 7, barY - barH / 2 - 6, 14, barH + 12);
  c.fillStyle = "rgba(11,31,58,0.3)"; for (let i = 0; i <= 20; i++) { const x = barX0 + 35 + (barX1 - barX0 - 70) * i / 20; c.fillRect(x - 2, barY + barH / 2 + 12, 4, i % 5 ? 16 : 30); }
});
/** the applicant's marker: a pin pointing UP at the bar (tip at the top), a white ring — cutout (alphaTest) */
export const MK = { w: 256, h: 384 };
export const markerTex = () => canvasTex("ceq_marker2", MK.w, MK.h, (c, w, h) => {
  c.fillStyle = BLUE; c.beginPath(); c.moveTo(w / 2, 4); c.lineTo(w / 2 + 70, 170); c.lineTo(w / 2 - 70, 170); c.closePath(); c.fill();
  c.beginPath(); c.arc(w / 2, 250, 100, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#FFFFFF"; c.beginPath(); c.arc(w / 2, 250, 48, 0, Math.PI * 2); c.fill();
});
/** the APPROVED badge (Bankers blue, white check and word) */
export const BADGE = { w: 1150, h: 216, cx: SC.cut, cy: 275 };   // screen-canvas px; it lands over the header, centred on the CUTOFF line
export const badgeTex = () => canvasTex("ceq_badge4", BADGE.w, BADGE.h, (c, w, h) => {
  c.fillStyle = BLUE; rr(c, 4, 4, w - 8, h - 8, 44); c.fill();
  c.strokeStyle = "rgba(255,255,255,0.35)"; c.lineWidth = 4; c.stroke();
  // the word as large as the pill allows (cap ≈ 108 px of the screen's 2048)
  let fs = 152; c.font = F(800, fs); const room = () => w - 70 - 190 - 26;
  while (fs > 80 && c.measureText("APPROVED").width + 6 * 7 > room()) { fs -= 2; c.font = F(800, fs); }
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  const tw = c.measureText("APPROVED").width + 6 * 7, x0 = (w - (150 + 40 + tw)) / 2;
  c.strokeStyle = "#FFFFFF"; c.lineWidth = 26; c.lineCap = "round"; c.lineJoin = "round";
  c.beginPath(); c.moveTo(x0 + 8, h / 2 + 2); c.lineTo(x0 + 58, h / 2 + 52); c.lineTo(x0 + 150, h / 2 - 50); c.stroke();
  ctr(c, "APPROVED", x0 + 190 + tw / 2, h / 2 + fs * 0.36, F(800, fs), "#FFFFFF", 6);
});
/** the folder tab label */
export const folderLabelTex = () => canvasTex("ceq_folderlabel", 1024, 200, (c, w, h) => {
  c.fillStyle = "#FBFAF6"; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(11,31,58,0.3)"; c.lineWidth = 4; c.strokeRect(6, 6, w - 12, h - 12);
  ctr(c, "LOAN APPLICATION", w / 2, 128, F(700, 84), NAVY, 3);
});
