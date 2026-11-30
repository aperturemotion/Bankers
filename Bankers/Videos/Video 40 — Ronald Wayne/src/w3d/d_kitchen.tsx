// @ts-nocheck
// ★ V40 REV1 builder D — the ENDING, fully changed (Timur, 2026-11-30: "add some visual for the 'At 92' … fully change this scene so it
//   actually applies to the voiceover"). WAYNE'S KITCHEN TABLE in Pahrump, Nevada, at dusk (origin [1800, 0, 0]):
//   · a small iced cake on a plate with lit NUMBER CANDLES "9" "2" (lit from the first frame: the "At 92" visual — the figure is FACTCHECK's
//     age, 92 on 30 Nov 2026);
//   · an envelope from the SOCIAL SECURITY ADMINISTRATION (its return-address typography, OFFICIAL BUSINESS, a pre-sorted postage box with
//     no numbers, the window showing the typed name only; the folded letter half out with generic notice text — no amounts);
//   · a STAMP ALBUM open at a page of US stamps in their black mounts, stamp tongs, and a coin in a 2×2 cardboard FLIP (he sells rare stamps
//     and coins: FACTCHECK_research, Fortune 2026 / Cult of Mac 2014) — generic designs, no denominations or dates invented;
//   · reading glasses, a coffee mug, a table lamp with a pleated drum shade (warm, lit — the exit pushes into its glow);
//   · the window behind the table: café curtains, a sill with a potted barrel cactus, and through the glass the open desert at dusk —
//     creosote, yuccas, the Spring Mountains' ridge against the blue sky.
//   Local frame: floor y = 0, the window wall at z = −1.0 (the camera on the +z side looking toward it), metres.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, std, rnd, Glow, Sky, ease } from "./kit";
import { Mesher } from "./town_parts";
import { houseMats } from "./d_house";
import { desertMap, desertBump, woodMap, rep } from "./d_tex";
import { creosote, yucca, Ridge } from "./d_desert";
import { line, para, rule, grain, SANS, SERIF } from "./print_type";
import { MONO } from "./p_props";
import { ShadeLayer } from "./d_fakeshade";

export const END_O = [1800, 0, 0];
export const KITCHEN_KEY = [-5, 9, 7];
export const TABLE = { x0: -0.62, x1: 0.62, z0: -0.42, z1: 0.42, top: 0.76 };
export const WALL_Z = -1.0;
export const WINDOW = { x0: -0.75, x1: 0.75, y0: 0.98, y1: 2.08 };
const TOP = TABLE.top + 0.004;                                          // the oilcloth's surface
export const CAKE = { x: -0.24, z: 0.06, r: 0.085, h: 0.07, plate: 0.125 };
export const CANDLE_H = 0.066;
export const FLAMES = [[CAKE.x - 0.026, TOP + 0.012 + CAKE.h + CANDLE_H + 0.018, CAKE.z], [CAKE.x + 0.028, TOP + 0.012 + CAKE.h + CANDLE_H + 0.018, CAKE.z]];
export const ENVL = { x: 0.12, z: 0.2, ry: -0.12, w: 0.241, h: 0.105 };
export const ALBUM = { x: 0.32, z: -0.13, ry: 0.1, w: 0.46, h: 0.3 };
export const LAMP = { x: 0.47, z: -0.3, shadeY: TOP + 0.33, shadeR: 0.115 };

// ── textures ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// the oilcloth on the table: a faded blue-and-white gingham with a printed weave (a 0.5 m tile)
const ginghamTex = () => rep(canvasTex("dk_gingham", 512, 512, (c, w, h) => {
  c.fillStyle = "#D8DCE2"; c.fillRect(0, 0, w, h);
  const n = 8, s = w / n;
  for (let i = 0; i < n; i++) { if (i % 2) continue; c.fillStyle = "rgba(40,76,130,0.5)"; c.fillRect(i * s, 0, s, h); c.fillRect(0, i * s, w, s); }
  for (let i = 0; i < 12000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "20,30,50" : "255,255,255"},${rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 1); }
}), 0.26);
// the SSA envelope (a #10 window envelope): the agency's name and OFFICIAL BUSINESS top left, the pre-sorted postage box (no numbers),
// the glassine window with the typed name only (no address)
const ssaEnvTex = () => canvasTex("dk_ssa_env", 2048, 892, (c, w, h) => {
  c.fillStyle = "#F2F2EE"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 7000, (i) => rnd(i + 515), "120,120,120", 0.02, 0.05, 1.4);
  line(c, "SOCIAL SECURITY ADMINISTRATION", 90, 130, { px: 62, w: 700, color: "#1B2A4A", fam: SANS, track: 2 });
  rule(c, 90, 160, 1180, 3, "#1B2A4A");
  line(c, "OFFICIAL BUSINESS", 90, 220, { px: 40, w: 700, color: "#1B2A4A", fam: SANS, track: 3 });
  // the pre-sorted postage indicia (a ruled box, words only)
  c.strokeStyle = "#1B2A4A"; c.lineWidth = 5; c.strokeRect(w - 470, 60, 390, 230);
  ["PRESORTED", "FIRST-CLASS MAIL", "POSTAGE & FEES PAID", "SSA"].forEach((s, i) => line(c, s, w - 275, 115 + i * 52, { px: 34, w: 700, color: "#1B2A4A", fam: SANS, align: "center" }));
  // the window (glassine: a faint sheen and its glued border), the typed name behind it
  const wx = 300, wy = 470, ww = 1000, wh = 260;
  c.fillStyle = "rgba(225,230,236,0.9)"; c.fillRect(wx, wy, ww, wh);
  c.strokeStyle = "rgba(160,165,170,0.6)"; c.lineWidth = 4; c.strokeRect(wx, wy, ww, wh);
  const g = c.createLinearGradient(wx, wy, wx + ww, wy + wh); g.addColorStop(0, "rgba(255,255,255,0.35)"); g.addColorStop(0.5, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(255,255,255,0.2)"); c.fillStyle = g; c.fillRect(wx, wy, ww, wh);
  line(c, "RONALD G WAYNE", wx + 70, wy + 150, { px: 56, w: 400, color: "#1E2330", fam: MONO });
  // the torn opening along the top edge (it has been opened with a finger)
  c.fillStyle = "rgba(0,0,0,0.12)"; for (let x = 0; x < w; x += 12) c.fillRect(x, 0, 12, 6 + rnd(x) * 10);
});
// the folded notice half out of it: generic text, no amounts
const ssaLetterTex = () => canvasTex("dk_ssa_letter", 1024, 1320, (c, w, h) => {
  c.fillStyle = "#F6F6F2"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 5000, (i) => rnd(i + 919), "120,120,120", 0.02, 0.04, 1.3);
  line(c, "SOCIAL SECURITY", 70, 110, { px: 54, w: 700, color: "#1B2A4A", fam: SANS, track: 2 });
  line(c, "Notice About Your Benefits", 70, 170, { px: 34, w: 400, color: "#1B2A4A", fam: SANS });
  rule(c, 70, 200, w - 70, 3, "#1B2A4A");
  let y = 270;
  y = para(c, "This notice is about your Social Security benefits. Please read it and keep it with your other important papers.", 70, y, w - 140, { px: 30, lh: 1.45, fam: SERIF, color: "#222" }) + 26;
  y = para(c, "Your benefits are paid to you each month. If anything changes that could affect your payments, please let us know.", 70, y, w - 140, { px: 30, lh: 1.45, fam: SERIF, color: "#222" }) + 26;
  y = para(c, "If you have questions, you may call or visit your local Social Security office. Please have this notice with you.", 70, y, w - 140, { px: 30, lh: 1.45, fam: SERIF, color: "#222" }) + 26;
  // the fold lines (a letter folded in thirds)
  [h / 3, 2 * h / 3].forEach((fy) => { c.fillStyle = "rgba(0,0,0,0.08)"; c.fillRect(0, fy - 1, w, 2); });
});
// the stamp album's open spread: cream pages, black mount strips, rows of US stamps (generic pictorial designs: an eagle, a flag, a
// lighthouse, a bridge, a mountain, a covered wagon — the stamp frame, U.S. POSTAGE, NO denominations), the page heading
const STAMP_DESIGNS = ["eagle", "flag", "light", "bridge", "mount", "wagon", "eagle", "mount", "flag", "light"];
const STAMP_INKS = ["#6A2A3A", "#2A4A7A", "#2E5A3A", "#7A4A1E", "#3A3A6A", "#8A2A2A", "#2A5A6A", "#5A3A6A", "#2A3A5A", "#6A5A1E"];
const drawStamp = (c, x, y, w, h, k) => {
  // the perforated paper, the white margin, the printed frame and vignette
  c.fillStyle = "#F4EFE2"; c.fillRect(x, y, w, h);
  c.fillStyle = "#14161A"; const r = 3.2; for (let px = x; px <= x + w; px += 11) { c.beginPath(); c.arc(px, y, r, 0, 7); c.arc(px, y + h, r, 0, 7); c.fill(); } for (let py = y; py <= y + h; py += 11) { c.beginPath(); c.arc(x, py, r, 0, 7); c.arc(x + w, py, r, 0, 7); c.fill(); }
  const ink = STAMP_INKS[k % STAMP_INKS.length], ix = x + 10, iy = y + 10, iw = w - 20, ih = h - 20;
  c.strokeStyle = ink; c.lineWidth = 4; c.strokeRect(ix, iy, iw, ih); c.lineWidth = 1.5; c.strokeRect(ix + 6, iy + 6, iw - 12, ih - 12);
  c.save(); c.beginPath(); c.rect(ix + 8, iy + 8, iw - 16, ih - 44); c.clip();
  for (let yy = iy; yy < iy + ih; yy += 3) { c.fillStyle = `rgba(0,0,0,0.04)`; c.fillRect(ix, yy, iw, 1); }   // the engraved line screen
  c.fillStyle = ink; c.strokeStyle = ink; const cx = ix + iw / 2, cy = iy + (ih - 36) / 2 + 4, s = iw * 0.32, d = STAMP_DESIGNS[k % STAMP_DESIGNS.length];
  if (d === "eagle") { c.beginPath(); c.moveTo(cx - s, cy - s * 0.2); c.quadraticCurveTo(cx - s * 0.5, cy - s * 0.9, cx, cy - s * 0.15); c.quadraticCurveTo(cx + s * 0.5, cy - s * 0.9, cx + s, cy - s * 0.2); c.quadraticCurveTo(cx + s * 0.4, cy + s * 0.1, cx + s * 0.15, cy + s * 0.6); c.lineTo(cx - s * 0.15, cy + s * 0.6); c.quadraticCurveTo(cx - s * 0.4, cy + s * 0.1, cx - s, cy - s * 0.2); c.fill(); c.beginPath(); c.arc(cx, cy - s * 0.3, s * 0.16, 0, 7); c.fill(); }
  if (d === "flag") { for (let i = 0; i < 7; i++) { c.globalAlpha = i % 2 ? 0.35 : 1; c.fillRect(cx - s, cy - s * 0.6 + i * s * 0.18, s * 2, s * 0.18); } c.globalAlpha = 1; c.fillRect(cx - s, cy - s * 0.6, s * 0.8, s * 0.55); c.fillRect(cx - s - 6, cy - s * 0.7, 4, s * 1.8); }
  if (d === "light") { c.beginPath(); c.moveTo(cx - s * 0.25, cy + s * 0.8); c.lineTo(cx - s * 0.15, cy - s * 0.5); c.lineTo(cx + s * 0.15, cy - s * 0.5); c.lineTo(cx + s * 0.25, cy + s * 0.8); c.fill(); c.fillRect(cx - s * 0.22, cy - s * 0.75, s * 0.44, s * 0.22); c.lineWidth = 2; for (const a of [-0.3, 0.3]) { c.beginPath(); c.moveTo(cx, cy - s * 0.65); c.lineTo(cx + Math.sign(a) * s, cy - s * 0.65 + a * s); c.stroke(); } c.fillRect(cx - s, cy + s * 0.8, s * 2, 4); }
  if (d === "bridge") { c.lineWidth = 3; c.beginPath(); c.moveTo(cx - s, cy + s * 0.3); c.quadraticCurveTo(cx, cy - s * 0.9, cx + s, cy + s * 0.3); c.stroke(); c.fillRect(cx - s, cy + s * 0.3, s * 2, 4); for (let i = -4; i <= 4; i++) { c.fillRect(cx + i * s * 0.22, cy - s * 0.4 + Math.abs(i) * s * 0.12, 1.5, s * 0.7 - Math.abs(i) * s * 0.12); } }
  if (d === "mount") { c.beginPath(); c.moveTo(cx - s, cy + s * 0.6); c.lineTo(cx - s * 0.3, cy - s * 0.4); c.lineTo(cx, cy); c.lineTo(cx + s * 0.4, cy - s * 0.7); c.lineTo(cx + s, cy + s * 0.6); c.fill(); }
  if (d === "wagon") { c.beginPath(); c.arc(cx, cy, s * 0.55, Math.PI, 0); c.fill(); c.fillRect(cx - s * 0.7, cy, s * 1.4, s * 0.15); c.lineWidth = 2.5; for (const x2 of [cx - s * 0.45, cx + s * 0.45]) { c.beginPath(); c.arc(x2, cy + s * 0.35, s * 0.22, 0, 7); c.stroke(); } }
  c.restore();
  line(c, "U.S. POSTAGE", cx, iy + ih - 12, { px: 15, w: 700, color: ink, fam: SERIF, align: "center", track: 1 });
  // the stamp's age: a soft toning, a faint cancel on some (wavy lines, no town or date)
  c.fillStyle = "rgba(150,120,60,0.08)"; c.fillRect(x, y, w, h);
  if (k % 3 === 1) { c.strokeStyle = "rgba(20,20,30,0.45)"; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); for (let px = x - 10; px <= x + w * 0.7; px += 6) c.lineTo(px, y + h * 0.3 + i * 9 + Math.sin(px / 8) * 3); c.stroke(); } }
};
const albumTex = () => canvasTex("dk_album", 2048, 1336, (c, w, h) => {
  c.fillStyle = "#EDE6D2"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 12000, (i) => rnd(i + 3131), "120,100,70", 0.02, 0.05, 1.5);
  // the gutter shadow between the two pages, the page edges' toning
  const g = c.createLinearGradient(w / 2 - 80, 0, w / 2 + 80, 0); g.addColorStop(0, "rgba(60,40,20,0)"); g.addColorStop(0.5, "rgba(60,40,20,0.35)"); g.addColorStop(1, "rgba(60,40,20,0)"); c.fillStyle = g; c.fillRect(w / 2 - 80, 0, 160, h);
  for (const [p0, title] of [[0, "UNITED STATES"], [w / 2, "UNITED STATES"]]) {
    line(c, title, p0 + w / 4, 110, { px: 46, w: 700, color: "#3A2E22", fam: SERIF, align: "center", track: 8 });
    rule(c, p0 + 140, 140, p0 + w / 2 - 140, 2, "#3A2E22");
    // four black mount strips, stamps in them
    for (let r = 0; r < 4; r++) {
      const sy = 210 + r * 270; c.fillStyle = "#121418"; c.fillRect(p0 + 110, sy, w / 2 - 220, 210);
      c.fillStyle = "rgba(255,255,255,0.08)"; c.fillRect(p0 + 110, sy + 6, w / 2 - 220, 6);   // the mount's clear film catching the light
      const n = r % 2 ? 4 : 5, sw = 150, gap = (w / 2 - 260 - n * sw) / (n - 1);
      for (let k = 0; k < n; k++) drawStamp(c, p0 + 130 + k * (sw + gap), sy + 18, sw, 174, r * 5 + k + (p0 ? 3 : 0));
    }
  }
});
// the coin in its flip: the cardboard 2×2 (a white face, the round window), the coin (a silver eagle design, LIBERTY; no date)
const flipTex = () => canvasTex("dk_flip", 512, 512, (c, w, h) => {
  c.fillStyle = "#F4F2EC"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 3000, (i) => rnd(i + 77), "120,120,120", 0.03, 0.06, 1.3);
  c.strokeStyle = "rgba(0,0,0,0.25)"; c.lineWidth = 3; c.strokeRect(6, 6, w - 12, h - 12);
  // the coin under the mylar window
  const cx = w / 2, cy = h / 2, R = 150;
  const g = c.createRadialGradient(cx - 50, cy - 50, 10, cx, cy, R); g.addColorStop(0, "#F2F4F6"); g.addColorStop(0.6, "#B8C0C8"); g.addColorStop(1, "#7A828C"); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill();
  c.strokeStyle = "#6A727C"; c.lineWidth = 4; c.beginPath(); c.arc(cx, cy, R - 8, 0, 7); c.stroke();
  for (let k = 0; k < 120; k++) { const a = k / 120 * 7; c.strokeStyle = "rgba(80,88,98,0.6)"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(cx + Math.cos(a) * (R - 4), cy + Math.sin(a) * (R - 4)); c.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); c.stroke(); }
  c.fillStyle = "#8A929C"; c.beginPath(); c.moveTo(cx - 90, cy - 10); c.quadraticCurveTo(cx - 45, cy - 80, cx, cy - 10); c.quadraticCurveTo(cx + 45, cy - 80, cx + 90, cy - 10); c.quadraticCurveTo(cx + 30, cy + 20, cx + 12, cy + 70); c.lineTo(cx - 12, cy + 70); c.quadraticCurveTo(cx - 30, cy + 20, cx - 90, cy - 10); c.fill();
  c.save(); c.translate(cx, cy); c.font = `700 30px ${SERIF}`; c.fillStyle = "#6A727C"; c.textAlign = "center";
  const word = "LIBERTY"; [...word].forEach((ch, i) => { c.save(); c.rotate(-0.75 + i * 0.25); c.fillText(ch, 0, -R + 42); c.restore(); });
  c.restore();
  // the window's mylar sheen and the staples at the flip's edge
  const sh = c.createLinearGradient(cx - R, cy - R, cx + R, cy + R); sh.addColorStop(0, "rgba(255,255,255,0.35)"); sh.addColorStop(0.45, "rgba(255,255,255,0)"); sh.addColorStop(1, "rgba(255,255,255,0.15)"); c.fillStyle = sh; c.beginPath(); c.arc(cx, cy, R + 14, 0, 7); c.fill();
  c.fillStyle = "#9AA2AC"; for (const [x, y] of [[40, 60], [40, h - 60], [w - 40, 60], [w - 40, h - 60]]) c.fillRect(x - 2, y - 18, 4, 36);
});
// the barrel cactus's ribs
const cactusTex = () => canvasTex("dk_cactus", 256, 256, (c, w, h) => { c.fillStyle = "#3A5A44"; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 16) { const g = c.createLinearGradient(x, 0, x + 16, 0); g.addColorStop(0, "rgba(0,0,0,0.3)"); g.addColorStop(0.5, "rgba(255,255,255,0.12)"); g.addColorStop(1, "rgba(0,0,0,0.3)"); c.fillStyle = g; c.fillRect(x, 0, 16, h); c.fillStyle = "#D8C890"; for (let y = 6; y < h; y += 18) c.fillRect(x + 7, y, 2, 2); } });
// the kitchen wallpaper (a 1970s small-repeat floral in faded blue on cream) and the vinyl floor tiles
const wallpaperTex = () => rep(canvasTex("dk_wallpaper", 512, 512, (c, w, h) => {
  c.fillStyle = "#A8A090"; c.fillRect(0, 0, w, h);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const cx = x * 128 + (y % 2) * 64 + 32, cy = y * 128 + 40; c.fillStyle = "rgba(70,100,150,0.35)"; for (let k = 0; k < 5; k++) { const a = k / 5 * 6.28; c.beginPath(); c.ellipse(cx + Math.cos(a) * 9, cy + Math.sin(a) * 9, 7, 4, a, 0, 7); c.fill(); } c.fillStyle = "rgba(160,120,60,0.4)"; c.beginPath(); c.arc(cx, cy, 4, 0, 7); c.fill(); c.strokeStyle = "rgba(70,110,90,0.3)"; c.lineWidth = 2; c.beginPath(); c.moveTo(cx, cy + 10); c.quadraticCurveTo(cx + 14, cy + 40, cx - 6, cy + 70); c.stroke(); }
  for (let i = 0; i < 6000; i++) { c.fillStyle = `rgba(0,0,0,${rnd(i) * 0.03})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); }
}), 0.6);
const floorTex = () => rep(canvasTex("dk_floor", 512, 512, (c, w, h) => {
  const n = 4, s = w / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { c.fillStyle = (x + y) % 2 ? "#B8B2A2" : "#8C8676"; c.fillRect(x * s, y * s, s, s); }
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "255,255,255"},${rnd(i + 1) * 0.06})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 3, 2); }
  c.strokeStyle = "rgba(0,0,0,0.25)"; c.lineWidth = 2; for (let k = 0; k <= n; k++) { c.beginPath(); c.moveTo(k * s, 0); c.lineTo(k * s, h); c.moveTo(0, k * s); c.lineTo(w, k * s); c.stroke(); }
}), 1.2);

// ── the number candles: each digit a wax STROKE (a tube along the digit's path), gold with glitter, a wick, a flame ──────────────
const digitPath = (d, s) => {
  // in the candle's plane (x across, y up), height s (≈ CANDLE_H), centred on x
  const P = (x, y) => new THREE.Vector3(x * s, y * s, 0);
  if (d === "9") {
    const pts = []; for (let k = 0; k <= 26; k++) { const a = Math.PI * 0.5 - (k / 26) * Math.PI * 2.0; pts.push(P(0.24 * Math.cos(a) + 0.0, 0.7 + 0.24 * Math.sin(a))); }
    // the tail: from the loop's right side down and curling to the lower left
    pts.push(P(0.24, 0.55), P(0.22, 0.32), P(0.14, 0.14), P(0.0, 0.05), P(-0.16, 0.06));
    return new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.3);
  }
  const pts = []; for (let k = 0; k <= 16; k++) { const a = Math.PI * 0.95 - (k / 16) * Math.PI * 1.1; pts.push(P(0.24 * Math.cos(a), 0.7 + 0.22 * Math.sin(a))); }
  pts.push(P(0.12, 0.42), P(-0.06, 0.22), P(-0.22, 0.04), P(0.0, 0.04), P(0.26, 0.04));
  return new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.2);
};
const Flame = ({ p, f, seed }) => {
  const k = 1 + 0.08 * Math.sin(f * 0.9 + seed) + 0.05 * Math.sin(f * 2.3 + seed * 3), lean = 0.08 * Math.sin(f * 0.37 + seed);
  const M = useMemo(() => ({ outer: new THREE.MeshBasicMaterial({ color: "#FFB85A", transparent: true, opacity: 0.85, toneMapped: false, depthWrite: false }), core: new THREE.MeshBasicMaterial({ color: "#FFF4D8", toneMapped: false }), blue: new THREE.MeshBasicMaterial({ color: "#6A9AFF", transparent: true, opacity: 0.6, toneMapped: false, depthWrite: false }) }), []);
  return (
    <group position={p} rotation-z={lean}>
      <mesh scale={[0.0055, 0.016 * k, 0.0055]} position={[0, 0.004, 0]} material={M.outer} userData={{ noShadow: true }}><sphereGeometry args={[1, 12, 10]} /></mesh>
      <mesh scale={[0.0028, 0.008 * k, 0.0028]} position={[0, 0.0, 0]} material={M.core} userData={{ noShadow: true }}><sphereGeometry args={[1, 10, 8]} /></mesh>
      <mesh scale={[0.0035, 0.003, 0.0035]} position={[0, -0.009, 0]} material={M.blue} userData={{ noShadow: true }}><sphereGeometry args={[1, 10, 8]} /></mesh>
    </group>
  );
};
const NumberCandles = ({ f }) => {
  const G = useMemo(() => {
    const wax = new THREE.MeshPhysicalMaterial({ color: "#E8C470", roughness: 0.35, metalness: 0.35, clearcoat: 0.6, sheen: 0.6, sheenColor: new THREE.Color("#FFE6A0") });
    const wick = std("#1A1410", 0.8);
    const tubes = ["9", "2"].map((d) => new THREE.TubeGeometry(digitPath(d, CANDLE_H / 0.95), 64, 0.0062, 10, false));
    return { wax, wick, tubes };
  }, []);
  const base = TOP + 0.012 + CAKE.h;
  return (
    <group>
      {[0, 1].map((i) => (
        <group key={i} position={[FLAMES[i][0], base, CAKE.z]}>
          <mesh geometry={G.tubes[i]} material={G.wax} />
          {/* the candle's pick pushed into the cake, the wick out of the digit's top */}
          <mesh position={[0, -0.006, 0]} material={G.wax}><cylinderGeometry args={[0.0025, 0.0025, 0.016, 6]} /></mesh>
          <mesh position={[0, CANDLE_H + 0.006, 0]} material={G.wick}><cylinderGeometry args={[0.0007, 0.0007, 0.012, 5]} /></mesh>
        </group>
      ))}
      {FLAMES.map((p, i) => <Flame key={i} p={p} f={f} seed={i * 1.7} />)}
      {FLAMES.map((p, i) => <Glow key={"g" + i} position={p} size={0.08} color="#FFA850" opacity={0.6} />)}
      <Glow position={[(FLAMES[0][0] + FLAMES[1][0]) / 2, FLAMES[0][1], CAKE.z]} size={0.34} color="#FF8A30" opacity={0.26} />
      <pointLight position={[CAKE.x, FLAMES[0][1] + 0.02, CAKE.z]} color="#FFB868" intensity={0.55} distance={1.6} decay={2} />
    </group>
  );
};
// the cake: a plate, the iced sponge, a piped shell border round its top and foot, a few blue rosettes
const Cake = () => {
  const M = useMemo(() => ({ plate: new THREE.MeshPhysicalMaterial({ color: "#F4F4F0", roughness: 0.15, clearcoat: 1 }), rim: std("#5A7AB0", 0.3), icing: new THREE.MeshPhysicalMaterial({ color: "#F6F0E4", roughness: 0.55, sheen: 0.4, sheenColor: new THREE.Color("#FFFFFF") }), rose: std("#6E96D0", 0.5) }), []);
  const y0 = TOP;
  return (
    <group position={[CAKE.x, 0, CAKE.z]}>
      <mesh position={[0, y0 + 0.004, 0]} material={M.plate}><cylinderGeometry args={[CAKE.plate, CAKE.plate - 0.02, 0.008, 40]} /></mesh>
      <mesh position={[0, y0 + 0.0082, 0]} rotation-x={Math.PI / 2} material={M.rim}><torusGeometry args={[CAKE.plate - 0.008, 0.0016, 6, 48]} /></mesh>
      <mesh position={[0, y0 + 0.012 + CAKE.h / 2 - 0.004, 0]} material={M.icing}><cylinderGeometry args={[CAKE.r, CAKE.r, CAKE.h - 0.008, 48]} /></mesh>
      <mesh position={[0, y0 + 0.012 + CAKE.h - 0.004, 0]} material={M.icing}><sphereGeometry args={[CAKE.r, 48, 8, 0, Math.PI * 2, 0, 0.18]} /></mesh>
      {[[y0 + 0.012 + CAKE.h - 0.006, CAKE.r - 0.004, 34], [y0 + 0.014, CAKE.r + 0.002, 38]].map(([y, r, n], j) => Array.from({ length: n }, (_, k) => { const a = (k / n) * Math.PI * 2; return <mesh key={j + "_" + k} position={[Math.cos(a) * r, y, Math.sin(a) * r]} scale={[0.0075, 0.006, 0.0075]} material={M.icing}><sphereGeometry args={[1, 8, 6]} /></mesh>; }))}
      {Array.from({ length: 6 }, (_, k) => { const a = (k / 6) * Math.PI * 2 + 0.3; return <mesh key={"r" + k} position={[Math.cos(a) * (CAKE.r - 0.022), y0 + 0.012 + CAKE.h - 0.0005, Math.sin(a) * (CAKE.r - 0.022)]} scale={[0.008, 0.006, 0.008]} material={M.rose}><sphereGeometry args={[1, 10, 8]} /></mesh>; })}
    </group>
  );
};
// the table lamp: a turned ceramic base, the brass harp and finial, a pleated drum shade lit from inside, the bulb's glow
const TableLamp = () => {
  const M = useMemo(() => {
    const base = new THREE.MeshPhysicalMaterial({ color: "#2E5A8A", roughness: 0.2, clearcoat: 1 });
    const brass = std("#C8A45A", 0.3, 0.9);
    const shadeTex = canvasTex("dk_shade", 512, 128, (c, w, h) => { c.fillStyle = "#F4E2C0"; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 8) { c.fillStyle = "rgba(160,110,60,0.18)"; c.fillRect(x, 0, 3, h); } c.fillStyle = "rgba(150,110,60,0.4)"; c.fillRect(0, 0, w, 6); c.fillRect(0, h - 6, w, 6); });
    const shade = new THREE.MeshStandardMaterial({ map: shadeTex, emissiveMap: shadeTex, emissive: new THREE.Color("#FFB060"), emissiveIntensity: 0.55, roughness: 0.9, side: THREE.DoubleSide });
    const bulb = new THREE.MeshBasicMaterial({ color: "#FFE8C0", toneMapped: false });
    return { base, brass, shade, bulb };
  }, []);
  const prof = useMemo(() => new THREE.LatheGeometry([[0.0, 0], [0.07, 0], [0.072, 0.012], [0.05, 0.03], [0.085, 0.1], [0.09, 0.15], [0.06, 0.22], [0.02, 0.25], [0.0, 0.25]].map(([r, y]) => new THREE.Vector2(r, y)), 32), []);
  const sy = LAMP.shadeY;
  return (
    <group position={[LAMP.x, TOP, LAMP.z]}>
      <mesh geometry={prof} material={M.base} />
      <mesh position={[0, 0.27, 0]} material={M.brass}><cylinderGeometry args={[0.008, 0.008, 0.05, 10]} /></mesh>
      <mesh position={[0, sy - TOP - 0.03, 0]} material={M.bulb} userData={{ noShadow: true }}><sphereGeometry args={[0.028, 14, 10]} /></mesh>
      <mesh position={[0, sy - TOP, 0]} material={M.shade}><cylinderGeometry args={[LAMP.shadeR * 0.85, LAMP.shadeR, 0.17, 40, 1, true]} /></mesh>
      <mesh position={[0, sy - TOP + 0.1, 0]} material={M.brass}><sphereGeometry args={[0.012, 10, 8]} /></mesh>
      <Glow position={[0, sy - TOP - 0.02, 0]} size={0.7} color="#FFB060" opacity={0.42} />
      <pointLight position={[0, sy - TOP - 0.04, 0]} color="#FFC68A" intensity={1.5} distance={3.2} decay={2} />
    </group>
  );
};
// the glasses: two round wire rims with their lenses, the bridge, the temples folded
const Glasses = () => {
  const M = useMemo(() => ({ wire: std("#B89A5A", 0.3, 0.9), lens: new THREE.MeshPhysicalMaterial({ color: "#E8F0FF", roughness: 0.02, metalness: 0, transparent: true, opacity: 0.18, depthWrite: false, envMapIntensity: 2 }) }), []);
  return (
    <group position={[-0.02, TOP + 0.016, 0.3]} rotation-y={0.35}>
      {[-1, 1].map((sd) => (
        <group key={sd} position={[sd * 0.033, 0, 0]} rotation-x={-1.25}>
          <mesh material={M.wire}><torusGeometry args={[0.024, 0.0012, 6, 32]} /></mesh>
          <mesh material={M.lens}><circleGeometry args={[0.024, 24]} /></mesh>
        </group>
      ))}
      <mesh position={[0, 0.004, -0.004]} rotation-z={Math.PI / 2} material={M.wire}><torusGeometry args={[0.008, 0.0012, 6, 12, Math.PI]} /></mesh>
      {[-1, 1].map((sd) => <mesh key={"t" + sd} position={[sd * 0.02, -0.012, -0.05]} rotation-y={sd * 0.25} material={M.wire}><boxGeometry args={[0.0018, 0.0018, 0.11]} /></mesh>)}
    </group>
  );
};
// a paper item lying flat: a thin box with the print on its top face only
const Paper = ({ tex, w, h, position, ry = 0, color = "#ECECE6", t = 0.0004, rough = 0.85 }) => {
  const mats = useMemo(() => { const top = new THREE.MeshStandardMaterial({ map: tex, roughness: rough }), e = std(color, 0.9, 0); return [e, e, top, e, e, e]; }, [tex]);
  return <mesh position={position} rotation-y={ry} material={mats}><boxGeometry args={[w, t, h]} /></mesh>;
};

// ── the room (walls, the window, the sill, the curtains, a counter edge at the left) and the desert outside, merged ───────────────
const buildRoom = (m) => {
  const W = WINDOW, z = WALL_Z, t = 0.14;
  // the back wall round the window, the side walls, the floor
  const seg = (x0, x1, y0, y1) => m.box("paper", [(x0 + x1) / 2, (y0 + y1) / 2, z - t / 2], [x1 - x0, y1 - y0, t], "#FFFFFF", { metric: true });
  seg(-2.2, W.x0, 0, 2.6); seg(W.x1, 2.4, 0, 2.6); seg(W.x0, W.x1, 0, W.y0); seg(W.x0, W.x1, W.y1, 2.6);
  m.box("paper", [-2.2, 1.3, 0.8], [0.14, 2.6, 3.8], "#C8C0B0", { metric: true });
  m.box("paper", [2.4, 1.3, 0.8], [0.14, 2.6, 3.8], "#C8C0B0", { metric: true });
  m.box("floor", [0.1, -0.02, 0.8], [4.6, 0.04, 3.8], "#FFFFFF", { metric: true });
  // the window: a wood casing, a sill and apron, the aluminium sash frame with its meeting rail and the slider stile
  m.box("wood", [0, W.y0 - 0.03, z + 0.06], [W.x1 - W.x0 + 0.2, 0.035, 0.2], "#B89A72", { metric: true });
  m.box("wood", [0, W.y0 - 0.1, z + 0.012], [W.x1 - W.x0 + 0.12, 0.1, 0.025], "#A88A62", { metric: true });
  for (const x of [W.x0 - 0.045, W.x1 + 0.045]) m.box("wood", [x, (W.y0 + W.y1) / 2, z + 0.012], [0.09, W.y1 - W.y0 + 0.1, 0.025], "#B89A72");
  m.box("wood", [0, W.y1 + 0.05, z + 0.012], [W.x1 - W.x0 + 0.18, 0.1, 0.025], "#B89A72");
  for (const [x, y, sx, sy] of [[0, W.y0 + 0.02, W.x1 - W.x0, 0.04], [0, W.y1 - 0.02, W.x1 - W.x0, 0.04], [W.x0 + 0.02, (W.y0 + W.y1) / 2, 0.04, W.y1 - W.y0], [W.x1 - 0.02, (W.y0 + W.y1) / 2, 0.04, W.y1 - W.y0], [0.12, (W.y0 + W.y1) / 2, 0.035, W.y1 - W.y0]]) m.box("alu", [x, y, z - 0.06], [sx, sy, 0.05], "#C8CDD2");
  // the counter at the left wall (laminate top, cabinet doors with pulls), a canister set and a radio on it
  m.box("paint", [-1.85, 0.44, 0.1], [0.62, 0.88, 1.8], "#6E8AA6"); m.box("trim", [-1.84, 0.9, 0.1], [0.66, 0.04, 1.84], "#D8D2C2");
  for (let k = 0; k < 3; k++) { m.box("paint", [-1.535, 0.48, -0.5 + k * 0.6], [0.01, 0.7, 0.55], "#7A96B2"); m.box("metal", [-1.525, 0.72, -0.3 + k * 0.6], [0.015, 0.02, 0.1], "#C8A45A"); }
  [[-1.9, -0.55, 0.12], [-1.9, -0.38, 0.1], [-1.9, -0.23, 0.08]].forEach(([x, zz, r], i) => m.cyl("paint", [x, 0.92 + r * 0.9, zz], r * 0.55, r * 1.8, ["#C8A45A", "#B8944A", "#A8843A"][i], { seg: 16 }));
  // outside: the desert floor to the ridge, the creosote and yuccas (the window frames them)
  m.box("ground", [0, -0.06, -60], [200, 0.1, 118], "#FFFFFF", { metric: true });
  [[-1.8, -3.5, 0.9], [2.2, -5.5, 1.1], [-3.5, -8, 1.2], [0.6, -11, 1.0], [4.2, -14, 1.3], [-5.5, -16, 1.1], [1.8, -20, 1.2], [-2.6, -25, 1.0], [6, -26, 1.2], [-8, -30, 1.3]].forEach(([x, zz, s], i) => creosote(m, x, zz, s, 900 + i * 13));
  yucca(m, -3.2, -6.5, 1.1, 951); yucca(m, 3.6, -9.5, 1.3, 957);
  for (let i = 0; i < 60; i++) { const x = (rnd(i * 3) - 0.5) * 20, zz = -2.5 - rnd(i * 5) * 25; m.ico("plant", [x, 0.0, zz], [0.06 + rnd(i) * 0.12, 0.05 + rnd(i + 1) * 0.05, 0.06 + rnd(i + 2) * 0.1], ["#6E665C", "#7A7064", "#5E584E"][i % 3]); }
  // the house's own wall outside (its stucco face round the window is not seen; the eave's shadow line on the ground)
};
let KM = null;
const kitchenMats = () => {
  if (KM) return KM;
  const H = houseMats();
  KM = { ...H,
    paper: new THREE.MeshStandardMaterial({ vertexColors: true, map: wallpaperTex(), roughness: 0.85 }),
    floor: new THREE.MeshStandardMaterial({ vertexColors: true, map: floorTex(), roughness: 0.6 }),
    ground: new THREE.MeshStandardMaterial({ vertexColors: true, map: desertMap(), bumpMap: desertBump(), bumpScale: 1.5, roughness: 0.97 }),
  };
  return KM;
};
// the café curtains: a gathered half-curtain on a brass rod across the lower sash, and a valance at the top (folds as a wavy strip)
const Curtains = () => {
  const geo = useMemo(() => {
    const mk = (w, h, n, amp) => { const g = new THREE.PlaneGeometry(w, h, n, 2); const P = g.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, Math.sin(P.getX(i) / w * n * Math.PI) * amp); g.computeVertexNormals(); return g; };
    return { cafe: mk(0.62, 0.32, 24, 0.012), val: mk(1.62, 0.2, 48, 0.014) };
  }, []);
  const M = useMemo(() => {
    const t = canvasTex("dk_curtain", 256, 256, (c, w, h) => { c.fillStyle = "#D8CCB0"; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 4) { c.fillStyle = "rgba(0,0,0,0.03)"; c.fillRect(0, y, w, 1); } for (let x = 0; x < w; x += 32) { c.fillStyle = "rgba(70,100,150,0.25)"; c.fillRect(x, 0, 2, h); } c.fillStyle = "rgba(70,100,150,0.5)"; c.fillRect(0, h - 14, w, 6); });
    return { cloth: new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, side: THREE.DoubleSide, transparent: true, opacity: 0.92, depthWrite: true }), rod: std("#C8A45A", 0.3, 0.9) };
  }, []);
  const W = WINDOW, z = WALL_Z + 0.07;
  return (
    <group>
      {[W.x0 + 0.32, W.x1 - 0.32].map((x) => <mesh key={x} geometry={geo.cafe} material={M.cloth} position={[x, W.y0 + 0.17, z]} />)}
      <mesh position={[0, W.y0 + 0.335, z]} rotation-z={Math.PI / 2} material={M.rod}><cylinderGeometry args={[0.005, 0.005, W.x1 - W.x0 + 0.1, 8]} /></mesh>
      <mesh geometry={geo.val} material={M.cloth} position={[0, W.y1 - 0.08, z + 0.01]} />
      <mesh position={[0, W.y1 + 0.02, z + 0.01]} rotation-z={Math.PI / 2} material={M.rod}><cylinderGeometry args={[0.005, 0.005, W.x1 - W.x0 + 0.14, 8]} /></mesh>
    </group>
  );
};
// the potted barrel cactus on the sill, a small terracotta pot
const SillCactus = () => {
  const M = useMemo(() => ({ pot: std("#A85A3A", 0.8), body: new THREE.MeshStandardMaterial({ map: cactusTex(), roughness: 0.7 }), soil: std("#3A2E24", 1) }), []);
  return (
    <group position={[-0.45, WINDOW.y0 - 0.012, WALL_Z + 0.08]}>
      <mesh position={[0, 0.045, 0]} material={M.pot}><cylinderGeometry args={[0.05, 0.038, 0.09, 18]} /></mesh>
      <mesh position={[0, 0.089, 0]} material={M.soil}><cylinderGeometry args={[0.046, 0.046, 0.004, 16]} /></mesh>
      <mesh position={[0, 0.125, 0]} scale={[1, 1.1, 1]} material={M.body}><sphereGeometry args={[0.042, 24, 16]} /></mesh>
    </group>
  );
};
const buildShade = (s) => {
  // the contact dark under each thing on the table (the lamp and candles are close and warm; the key is the window's blue)
  s.floor("blob", [CAKE.x, TOP + 0.0008, CAKE.z], 0.3, 0.3, 0, 0.5);
  s.floor("blob", [LAMP.x, TOP + 0.0008, LAMP.z], 0.2, 0.2, 0, 0.55);
  s.floor("rect", [ALBUM.x, TOP + 0.0008, ALBUM.z], ALBUM.w + 0.04, ALBUM.h + 0.04, ALBUM.ry, 0.4);
  s.floor("blob", [-0.45, TOP + 0.0008, -0.18], 0.13, 0.13, 0, 0.5);
  s.floor("rect", [0, 0.002, 0], 1.4, 1.0, 0, 0.55);   // under the table on the floor
  s.edge([0.1, 0.003, WALL_Z + 0.01], [1, 0, 0], [0, 0, 1], 4.4, 0.25, 0.4);
};

/** the whole kitchen + the desert outside. f = story frame (the candle flames flicker on it) */
export const KitchenSet = ({ f, arrive = -1e9 }) => {
  const room = useMemo(() => { const m = new Mesher(); buildRoom(m); return m.build(kitchenMats()); }, []);
  const T = useMemo(() => ({
    gingham: ginghamTex(), wood: std("#6A4A30", 0.5),
    table: new THREE.MeshStandardMaterial({ map: ginghamTex(), roughness: 0.35, metalness: 0.0, clearcoat: 0.6 }),
    chrome: std("#D8DEE6", 0.2, 1), mug: new THREE.MeshPhysicalMaterial({ color: "#D8DCE0", roughness: 0.2, clearcoat: 1 }), coffee: std("#24160C", 0.15),
    glass: new THREE.MeshPhysicalMaterial({ color: "#C8D8EA", roughness: 0.02, metalness: 0, transparent: true, opacity: 0.12, depthWrite: false, envMapIntensity: 1.2 }),
    albumCover: std("#5A1E22", 0.6), albumEdge: std("#EDE6D2", 0.9), flip: new THREE.MeshStandardMaterial({ map: flipTex(), roughness: 0.5, metalness: 0.1 }), tongs: std("#C8CED6", 0.25, 1),
  }), []);
  const albumMats = useMemo(() => { const top = new THREE.MeshStandardMaterial({ map: albumTex(), roughness: 0.75 }); return [T.albumEdge, T.albumEdge, top, T.albumCover, T.albumEdge, T.albumEdge]; }, []);
  return (
    <group>
      <Sky zenith="#041434" mid="#0E3468" horizon="#7FA6D8" glowAt={0.5} />
      <Ridge />
      <primitive object={room} />
      {/* the window glass (faint: the desert reads through it), the curtains, the sill cactus */}
      <mesh position={[0, (WINDOW.y0 + WINDOW.y1) / 2, WALL_Z - 0.075]} material={T.glass} userData={{ noShadow: true }}><planeGeometry args={[WINDOW.x1 - WINDOW.x0, WINDOW.y1 - WINDOW.y0]} /></mesh>
      <Curtains />
      <SillCactus />
      {/* the table: a gingham oilcloth top with its chrome edge band, the chrome legs (a 1960s dinette) */}
      <mesh position={[0, TABLE.top - 0.012, 0]} material={T.table}><boxGeometry args={[TABLE.x1 - TABLE.x0, 0.032, TABLE.z1 - TABLE.z0]} /></mesh>
      <mesh position={[0, TABLE.top - 0.012, 0]} material={T.chrome}><boxGeometry args={[TABLE.x1 - TABLE.x0 + 0.01, 0.026, TABLE.z1 - TABLE.z0 + 0.01]} /></mesh>
      {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([a, b]) => <mesh key={a + "" + b} position={[a * 0.52, (TABLE.top - 0.03) / 2, b * 0.32]} material={T.chrome}><cylinderGeometry args={[0.016, 0.016, TABLE.top - 0.03, 12]} /></mesh>)}
      <Cake />
      <NumberCandles f={f} />
      {/* the arrival: the candles' warm glow fills the frame as E's tower glow did, and thins as the camera pulls back (boundary 10) */}
      {f < arrive + 30 && <Glow position={[(FLAMES[0][0] + FLAMES[1][0]) / 2, FLAMES[0][1] - 0.004, CAKE.z + 0.03]} size={0.16} color="#FFA048" opacity={0.85 * (1 - ease(f, arrive + 1, arrive + 28))} />}
      {/* the SSA envelope with the folded notice half out of it, the reading glasses beside them */}
      <Paper tex={ssaLetterTex()} w={0.2} h={0.088} position={[ENVL.x + 0.15, TOP + 0.0016, ENVL.z - 0.085]} ry={ENVL.ry + 0.16} color="#F0F0EA" />
      <Paper tex={ssaEnvTex()} w={ENVL.w} h={ENVL.h} position={[ENVL.x, TOP + 0.0006, ENVL.z]} ry={ENVL.ry} color="#E8E8E2" t={0.0008} />
      <Glasses />
      {/* the stamp album open (its spread on a thin board, the cover's edge round it), tongs on it, the coin in its flip */}
      <mesh position={[ALBUM.x, TOP + 0.009, ALBUM.z]} rotation-y={ALBUM.ry} material={albumMats}><boxGeometry args={[ALBUM.w, 0.018, ALBUM.h]} /></mesh>
      <group position={[ALBUM.x + 0.11, TOP + 0.0185, ALBUM.z + 0.07]} rotation-y={ALBUM.ry - 0.35}>
        <mesh material={[T.albumEdge, T.albumEdge, T.flip, T.albumEdge, T.albumEdge, T.albumEdge]}><boxGeometry args={[0.051, 0.0018, 0.051]} /></mesh>
      </group>
      <group position={[ALBUM.x - 0.06, TOP + 0.0195, ALBUM.z + 0.1]} rotation-y={ALBUM.ry + 0.5}>
        {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 0.0035, 0, 0]} rotation-y={sd * 0.04} material={T.tongs}><boxGeometry args={[0.004, 0.0012, 0.12]} /></mesh>)}
      </group>
      {/* the coffee mug */}
      <group position={[-0.47, TOP, -0.2]}>
        <mesh position={[0, 0.048, 0]} material={T.mug}><cylinderGeometry args={[0.041, 0.038, 0.096, 24, 1, true]} /></mesh>
        <mesh position={[0, 0.002, 0]} material={T.mug}><cylinderGeometry args={[0.038, 0.038, 0.004, 24]} /></mesh>
        <mesh position={[0, 0.078, 0]} rotation-x={-Math.PI / 2} material={T.coffee}><circleGeometry args={[0.039, 24]} /></mesh>
        <mesh position={[0.048, 0.05, 0]} material={T.mug}><torusGeometry args={[0.024, 0.006, 8, 16]} /></mesh>
      </group>
      <TableLamp />
      <ShadeLayer build={buildShade} />
      {/* the dusk's cool light through the window onto the table and floor */}
      <pointLight position={[0, 1.6, WALL_Z - 0.6]} color="#9CC0F0" intensity={2.2} distance={4} decay={2} />
    </group>
  );
};
