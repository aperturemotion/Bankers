// @ts-nocheck
// ★ V40 rev 2 builder C — THE APPLE-1 on the garage bench (Timur, rev 2: "make the computer a lot more detailed and more realistic …
//   put the accent on the technology panel, like the green panel itself"). A generic re-creation of the bare board as Jobs and Wozniak
//   showed it (no wooden case; plain silkscreen type, never a copy of the real artwork):
//   · THE BOARD: green solder mask with dense copper traces, tinned pads, vias and white silkscreen (row letters A–D, column numbers,
//     part outlines and references); ~60 ICs — four rows of 14/16-pin TTL and the eight 4096 DRAMs, each with its legible part number and
//     date code, every leg modelled — the 6502 and 6821 in 40-pin sockets, the crystal, ceramic bypass caps at the chips, rows of
//     colour-banded resistors, small electrolytics and tantalums, a trimmer, two hand-soldered jumper wires; the power section: three big
//     filter cans, the bridge rectifier, the TO-3 regulator on a finned heat sink and two TO-220s on their own sinks, the Molex power header;
//     the edge connector's gold fingers, the keyboard socket and the video header.
//   · THE KEYBOARD: a 1970s ASCII keyboard on its own bare PCB: sculpted, tapered caps with real legends on black switch housings, the
//     encoder chip and its support parts on the back strip, the header and a grey ribbon cable (red stripe) to the board's DIP plug.
//   · THE TV: a 1970s portable (rounded woodgrain-vinyl cabinet), a brushed front plate and a chrome bezel round the curved CRT showing the
//     monitor's prompt (the integrator's screen kept exactly), VHF/UHF dials with printed numbers, a speaker grille, rabbit ears; the video
//     lead runs board → RF modulator → the brown twin-lead to the TV's antenna screws.
//   · the power transformer (laminated core, bell ends) with its leads to the Molex header, the mains cord off the bench; beside the board
//     the hand-drawn schematic sheet.
//   Local coordinates of the garage set (BENCH.top = 0.9); the board's long side runs along z (toward the camera).
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd } from "./kit";
import { usePropFonts, HAND, brushedTex } from "./c_tex";
import { grain, SANS } from "./print_type";
import { LETTER } from "./p_props";

export const TOPY = 0.9;
export const A1 = { x: -0.02, z: -3.1, w: 0.235, d: 0.38, h: 0.0016, lift: 0.008 };   // board centre, size (x across, z along)
export const A1_TOP = TOPY + A1.lift + A1.h;
export const KB = { x: 0.17, z: -2.8, w: 0.31, d: 0.15 };
export const TV = { x: 0.43, z: -3.17, w: 0.4, h: 0.32, d: 0.34, ry: -0.32 };
export const SCHEM = { x: -0.19, z: -2.83, ry: 0.22 };   // the schematic sheet lying on the bench (its back edge just under the board)
export const SCHEM_C = [SCHEM.x, TOPY + 0.0006, SCHEM.z];
const MONO = `"Liberation Mono", "DejaVu Sans Mono", monospace`;

// ── the board's layout (board-local metres: x across, z along, z < 0 = the far end) ─────────────────────────────────────────────
const ROWX = [-0.081, -0.027, 0.027, 0.081];                                 // rows A–D
const COLZ = Array.from({ length: 13 }, (_, c) => -0.088 + c * 0.0168);      // columns 1–13
const P14 = ["7400", "7402", "7404", "7408", "7410", "7427", "7432", "7474", "7486", "7420"];
const P16 = ["74157", "74161", "74166", "74174", "74175", "8T97", "74154", "2504", "74LS83", "74193"];
const DATES = ["7614", "7609", "7551", "7612", "7604", "7548", "7610", "7602"];
const CHIPS = (() => {
  const out = [];
  ROWX.forEach((x, r) => COLZ.forEach((z, c) => {
    const k = r * 13 + c;
    if ((r === 1 && c === 6) || (r === 2 && c === 11)) return;            // two unpopulated positions (a hand-built board)
    let part, pins;
    if (r === 3 && c < 8) { part = "4096"; pins = 16; }                   // the 4K of dynamic RAM
    else if (rnd(k + 7) < 0.45) { part = P14[Math.floor(rnd(k + 3) * P14.length)]; pins = 14; }
    else { part = P16[Math.floor(rnd(k + 5) * P16.length)]; pins = 16; }
    out.push({ x, z, part: part + "N", pins, date: DATES[k % DATES.length], ref: "ABCD"[r] + (c + 1), sx: pins === 14 ? 0.0193 : 0.0198, odd: (out.length % 2) === 1 });
  }));
  return out;
})();
export const A1_CHIPS = CHIPS.length + 2;   // + the 6502 and the 6821
const CPU = [{ x: -0.045, z: 0.148 }, { x: 0.045, z: 0.148 }];
const BIG = { sx: 0.0515, sz: 0.0136 };
const PITCH = 0.00254;

// ── textures ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// the board's face: u across x, v along z (canvas top = the far edge)
const PX = { w: 1264, h: 2044 };
const X = (x) => (x / A1.w + 0.5) * PX.w, Y = (z) => (z / A1.d + 0.5) * PX.h, S = PX.w / A1.w, SZ = PX.h / A1.d;   // px per metre
const pcbFace = (ready) => canvasTex("c40_a1pcb2_" + (ready ? 1 : 0), PX.w, PX.h, (c, w, h) => {
  c.fillStyle = "#1B5636"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 16000, (i) => rnd(i + 91), "6,30,14", 0.03, 0.07, 2);
  const CU = "rgba(96,168,108,0.55)", CU2 = "rgba(120,190,128,0.42)", TIN = "#C9CDC6", SILK = "rgba(236,240,230,0.92)";
  // power buses: wide runs along z between the rows, ground straps across
  c.strokeStyle = CU; c.lineCap = "round";
  [-0.108, -0.054, 0, 0.054, 0.108].forEach((x, i) => { c.lineWidth = i % 2 ? 16 : 11; c.beginPath(); c.moveTo(X(x), Y(-0.1)); c.lineTo(X(x), Y(0.125)); c.stroke(); });
  for (let k = 0; k < 7; k++) { const z = -0.095 + k * 0.034; c.lineWidth = 7; c.beginPath(); c.moveTo(X(-0.112), Y(z)); c.lineTo(X(0.112), Y(z)); c.stroke(); }
  // signal traces: from the pads a Manhattan run along z, a jog across, a via (dense, as on the real two-layer board)
  c.strokeStyle = CU2; c.lineWidth = 3.2; c.lineJoin = "round";
  let q = 0;
  CHIPS.forEach((ch) => {
    const n = ch.pins / 2;
    for (const side of [-1, 1]) for (let i = 0; i < n; i++) {
      if (rnd(q++ * 3 + 11) < 0.35) continue;
      const px = ch.x + (i - (n - 1) / 2) * PITCH, pz = ch.z + side * 0.0042;
      const dz = side * (0.004 + rnd(q + 5) * 0.012), jx = (rnd(q + 9) - 0.5) * 0.05, ez = pz + dz + side * rnd(q + 13) * 0.02;
      c.beginPath(); c.moveTo(X(px), Y(pz)); c.lineTo(X(px), Y(pz + dz)); c.lineTo(X(px + jx), Y(pz + dz)); c.lineTo(X(px + jx), Y(ez)); c.stroke();
      c.fillStyle = CU2; c.beginPath(); c.arc(X(px + jx), Y(ez), 5, 0, 7); c.fill();
      c.fillStyle = "#0E2A18"; c.beginPath(); c.arc(X(px + jx), Y(ez), 2.2, 0, 7); c.fill();
    }
  });
  // the processors' buses fan out to the RAM row
  for (let k = 0; k < 16; k++) { const x0 = -0.045 + (k - 7.5) * PITCH * 0.8; c.beginPath(); c.moveTo(X(x0), Y(0.14)); c.lineTo(X(x0), Y(0.124 - k * 0.0012)); c.lineTo(X(0.1 - k * 0.0018), Y(0.124 - k * 0.0012)); c.lineTo(X(0.1 - k * 0.0018), Y(-0.09)); c.stroke(); }
  // tinned pads at every leg, silkscreen outlines and references
  c.textAlign = "center"; c.textBaseline = "middle";
  CHIPS.forEach((ch) => {
    const n = ch.pins / 2;
    for (const side of [-1, 1]) for (let i = 0; i < n; i++) { const px = ch.x + (i - (n - 1) / 2) * PITCH; c.fillStyle = TIN; c.fillRect(X(px) - 5, Y(ch.z + side * 0.0042) - 7, 10, 14); }
    c.strokeStyle = SILK; c.lineWidth = 2.5; c.strokeRect(X(ch.x - ch.sx / 2 - 0.0012), Y(ch.z - 0.0058), (ch.sx + 0.0024) * S, 0.0116 * SZ);
    c.fillStyle = SILK; c.font = `700 ${Math.round(0.0026 * S)}px ${SANS}`; c.fillText(ch.ref, X(ch.x + (ch.odd ? 1 : -1) * (ch.sx / 2 + 0.006)), Y(ch.z - 0.0068));
  });
  for (const p of CPU) for (const side of [-1, 1]) for (let i = 0; i < 20; i++) { c.fillStyle = TIN; c.fillRect(X(p.x + (i - 9.5) * PITCH) - 5, Y(p.z + side * 0.0079) - 7, 10, 14); }
  // the row letters along the far edge of the grid, the column numbers down the left margin
  c.fillStyle = SILK; c.font = `700 ${Math.round(0.0048 * S)}px ${SANS}`;
  ROWX.forEach((x, r) => c.fillText("ABCD"[r], X(x), Y(-0.099)));
  c.font = `700 ${Math.round(0.0036 * S)}px ${SANS}`;
  COLZ.forEach((z, k) => c.fillText(String(k + 1), X(-0.1105), Y(z)));
  c.font = `600 ${Math.round(0.0022 * S)}px ${SANS}`;
  for (let k = 0; k < 30; k++) c.fillText((k % 3 ? "C" : "R") + (k + 1), X(-0.054 + (k % 3) * 0.054 + 0.004), Y(-0.08 + (k / 30) * 0.19));
  // the title (plain type) in the far-left corner, the power legends, the connectors' names
  c.textAlign = "left"; c.font = `800 ${Math.round(0.0064 * S)}px ${SANS}`; c.fillText("APPLE COMPUTER 1", X(-0.096), Y(-0.176));
  c.font = `600 ${Math.round(0.0034 * S)}px ${SANS}`; c.fillText("+5V  −5V  +12V  GND", X(-0.096), Y(-0.165));
  c.fillText("KEYBOARD", X(0.058), Y(0.188)); c.fillText("VIDEO", X(0.096), Y(-0.096));
  // the edge connector's gold fingers on the near edge (left 60 %)
  for (let k = 0; k < 22; k++) { const x = -0.108 + k * 0.0062; c.fillStyle = "#D1AE5E"; c.fillRect(X(x) - 11, Y(0.172), 22, 0.0165 * SZ); c.fillStyle = "rgba(255,240,200,0.35)"; c.fillRect(X(x) - 11, Y(0.172), 5, 0.0165 * SZ); }
  for (const [x, z] of [[-0.105, -0.178], [0.105, -0.178], [-0.105, 0.178], [0.105, 0.178]]) { c.fillStyle = TIN; c.beginPath(); c.arc(X(x), Y(z), 24, 0, 7); c.fill(); c.fillStyle = "#0B140E"; c.beginPath(); c.arc(X(x), Y(z), 12, 0, 7); c.fill(); }
});
// every chip top in one atlas (cells 256 × 80: the notch, a pin-1 dot, the part number and the date code in light grey)
const CELL = { w: 256, h: 80, cols: 8 };
const ATLAS = { w: 2048, h: 1280 };
const cellUV = (i) => { const cx = (i % CELL.cols) * CELL.w, cy = Math.floor(i / CELL.cols) * CELL.h; return [cx / ATLAS.w, 1 - (cy + CELL.h) / ATLAS.h, (cx + CELL.w) / ATLAS.w, 1 - cy / ATLAS.h]; };
const chipAtlas = (ready) => canvasTex("c40_chipatlas_" + (ready ? 1 : 0), ATLAS.w, ATLAS.h, (c, w, h) => {
  c.fillStyle = "#121318"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 30000, (i) => rnd(i + 17), "60,64,74", 0.05, 0.12, 2);
  c.fillStyle = "#121318"; c.fillRect(0, 0, 6, 6);   // the solid texel the sides sample
  if (!ready) return;
  CHIPS.forEach((ch, i) => {
    const cx = (i % CELL.cols) * CELL.w, cy = Math.floor(i / CELL.cols) * CELL.h;
    c.fillStyle = "#07080B"; c.beginPath(); c.arc(cx, cy + CELL.h / 2, 13, -Math.PI / 2, Math.PI / 2); c.fill();
    c.fillStyle = "#2A2C33"; c.beginPath(); c.arc(cx + 26, cy + CELL.h - 18, 6, 0, 7); c.fill();
    c.fillStyle = "#D3D6DC"; c.textAlign = "left"; c.textBaseline = "alphabetic";
    let px = 36; c.font = `700 ${px}px ${SANS}`; while (c.measureText(ch.part).width > 186) { px -= 2; c.font = `700 ${px}px ${SANS}`; }
    c.fillText(ch.part, cx + 42, cy + 40);
    c.font = `600 22px ${SANS}`; c.fillStyle = "#B6BAC2"; c.fillText(ch.date, cx + 42, cy + 68);
  });
});
const cpuTex = (ready, label) => canvasTex("c40_cpu2_" + label + (ready ? 1 : 0), 768, 224, (c, w, h) => {
  c.fillStyle = "#16171C"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 6000, (i) => rnd(i + label.length * 31), "70,74,84", 0.05, 0.12, 2);
  c.fillStyle = "#08090C"; c.beginPath(); c.arc(0, h / 2, 26, -Math.PI / 2, Math.PI / 2); c.fill();
  c.fillStyle = "#2C2E36"; c.beginPath(); c.arc(56, h - 44, 12, 0, 7); c.fill();
  if (!ready) return;
  c.fillStyle = "#D6D9DF"; c.font = `700 92px ${SANS}`; c.textAlign = "center"; c.fillText(label, w / 2, 112);
  c.font = `600 44px ${SANS}`; c.fillStyle = "#B8BCC4"; c.fillText("7614", w / 2, 172);
});
// a filter can's printed sleeve (blue PVC, white type)
const canTex = (ready, a, b) => canvasTex("c40_can_" + a + (ready ? 1 : 0), 512, 256, (c, w, h) => {
  c.fillStyle = "#2B4F8E"; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 2) { c.fillStyle = `rgba(255,255,255,${0.03 + 0.03 * Math.sin(x / 9)})`; c.fillRect(x, 0, 1, h); }
  c.fillStyle = "#16213A"; c.fillRect(0, 0, w, 14); c.fillRect(0, h - 14, w, 14);
  if (!ready) return;
  c.fillStyle = "#EEF2F8"; c.textAlign = "center";
  for (const x0 of [w * 0.25, w * 0.75]) { c.font = `800 48px ${SANS}`; c.fillText(a, x0, 110); c.font = `700 34px ${SANS}`; c.fillText(b, x0, 160); c.fillText("+", x0 - 80, 210); c.fillText("+", x0 + 80, 210); }
});
// resistor colour bands (canvas v = along the cylinder)
const resTex = () => canvasTex("c40_res_bands", 32, 256, (c, w, h) => {
  c.fillStyle = "#D8C49A"; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 4) { c.fillStyle = `rgba(0,0,0,${0.04 + 0.04 * Math.sin(y / 11)})`; c.fillRect(0, y, w, 2); }
  [["#6E4A26", 50], ["#1A1A1A", 82], ["#C23A2A", 114], ["#C9A23A", 190]].forEach(([col, y]) => { c.fillStyle = col; c.fillRect(0, y, w, 20); });
});
// the keyboard's caps: one atlas, a cell per cap sized to it (legends in a plain grotesque)
const KEYU = 0.019;
const KROWS = [
  { z: -0.038, x0: 0.0, keys: [["ESC", 1, 1], ["1", 1, 0, "!"], ["2", 1, 0, "\""], ["3", 1, 0, "#"], ["4", 1, 0, "$"], ["5", 1, 0, "%"], ["6", 1, 0, "&"], ["7", 1, 0, "'"], ["8", 1, 0, "("], ["9", 1, 0, ")"], ["0", 1, 0], [":", 1, 0, "*"], ["-", 1, 0, "="], ["RUB OUT", 1.2, 1]] },
  { z: -0.019, x0: 0.25, keys: [["CTRL", 1, 1], ["Q", 1], ["W", 1], ["E", 1], ["R", 1], ["T", 1], ["Y", 1], ["U", 1], ["I", 1], ["O", 1], ["P", 1], ["@", 1, 0, "`"], ["LINE FEED", 1.3, 1]] },
  { z: 0.0, x0: 0.45, keys: [["A", 1], ["S", 1], ["D", 1], ["F", 1], ["G", 1], ["H", 1], ["J", 1], ["K", 1], ["L", 1], [";", 1, 0, "+"], ["RETURN", 1.9, 1]] },
  { z: 0.019, x0: 0.0, keys: [["SHIFT", 1.6, 1], ["Z", 1], ["X", 1], ["C", 1], ["V", 1], ["B", 1], ["N", 1], ["M", 1], [",", 1, 0, "<"], [".", 1, 0, ">"], ["/", 1, 0, "?"], ["SHIFT", 1.6, 1]] },
  { z: 0.04, x0: 3.0, keys: [["", 8.0, 0]] },
];
const KAT = { w: 2048, h: 512, cell: 96 };
const KEYS = (() => {
  const out = []; let cx = 0, cy = 0;
  KROWS.forEach((row) => {
    let u = row.x0;
    row.keys.forEach(([t, wu, dark, sh]) => {
      const pw = Math.round(KAT.cell * wu);
      if (cx + pw > KAT.w) { cx = 0; cy += KAT.cell; }
      out.push({ t, sh, wu, dark: !!dark, x: (u + wu / 2 - 14.2 / 2) * KEYU, z: row.z, cell: [cx, cy, pw, KAT.cell] });
      cx += pw; u += wu;
    });
  });
  return out;
})();
const keyAtlas = (ready) => canvasTex("c40_keyatlas_" + (ready ? 1 : 0), KAT.w, KAT.h, (c, w, h) => {
  c.fillStyle = "#2A2E36"; c.fillRect(0, 0, w, h);
  KEYS.forEach((k) => {
    const [x, y, cw, ch] = k.cell;
    const g = c.createLinearGradient(0, y, 0, y + ch); g.addColorStop(0, k.dark ? "#555B67" : "#E4DFCF"); g.addColorStop(1, k.dark ? "#424854" : "#CFC9B6");
    c.fillStyle = g; c.fillRect(x, y, cw, ch);
    const r = c.createRadialGradient(x + cw / 2, y + ch / 2, 4, x + cw / 2, y + ch / 2, ch * 0.6); r.addColorStop(0, "rgba(0,0,0,0.08)"); r.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = r; c.fillRect(x, y, cw, ch);
    if (!ready || !k.t) return;
    c.fillStyle = k.dark ? "#EEF0F4" : "#1C2230"; c.textAlign = "center"; c.textBaseline = "middle";
    if (k.t.length > 1) { const ws = k.t.split(" "); c.font = `700 ${ws.length > 1 ? 19 : 21}px ${SANS}`; ws.forEach((s, i) => c.fillText(s, x + cw / 2, y + ch / 2 + (i - (ws.length - 1) / 2) * 22)); }
    else if (k.sh) { c.font = `700 30px ${SANS}`; c.fillText(k.sh, x + cw / 2, y + ch * 0.3); c.fillText(k.t, x + cw / 2, y + ch * 0.7); }
    else { c.font = `700 42px ${SANS}`; c.fillText(k.t, x + cw / 2, y + ch / 2 + 2); }
  });
});
const kbPcbTex = (ready) => canvasTex("c40_kbpcb_" + (ready ? 1 : 0), 1600, 800, (c, w, h) => {
  c.fillStyle = "#24583A"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 8000, (i) => rnd(i + 501), "8,34,18", 0.03, 0.06, 2);
  c.strokeStyle = "rgba(110,180,120,0.5)"; c.lineWidth = 4;
  for (let k = 0; k < 40; k++) { const x = rnd(k + 600) * w, y = 150 + rnd(k + 601) * (h - 160); c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 60 - rnd(k) * 80); c.lineTo(x + (rnd(k + 2) - 0.5) * 300, y - 60 - rnd(k) * 80); c.stroke(); }
  if (!ready) return;
  c.fillStyle = "rgba(236,240,230,0.9)"; c.font = `700 30px ${SANS}`; c.textAlign = "left"; c.fillText("ASCII KEYBOARD", 1180, 52);
  c.font = `600 22px ${SANS}`; ["U1", "U2", "U3", "R1", "R2", "C1", "J1"].forEach((t, i) => c.fillText(t, 260 + i * 120, 120));
});
// the hand-drawn schematic sheet: graph paper, IC boxes with pin numbers, resistors, the clock crystal, buses, hand lettering
const schemTex = (ready) => canvasTex("c40_schem_" + (ready ? 1 : 0), 1400, 1808, (c, w, h) => {
  c.fillStyle = "#F3F2EA"; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 28) { c.fillStyle = x % 140 === 0 ? "rgba(90,140,190,0.35)" : "rgba(90,140,190,0.16)"; c.fillRect(x, 0, 2, h); }
  for (let y = 0; y < h; y += 28) { c.fillStyle = y % 140 === 0 ? "rgba(90,140,190,0.35)" : "rgba(90,140,190,0.16)"; c.fillRect(0, y, w, 2); }
  grain(c, w, h, 5000, (i) => rnd(i + 33), "110,100,80", 0.02, 0.04, 1.5);
  if (!ready) return;
  const P = "rgba(26,34,70,0.92)";
  c.strokeStyle = P; c.fillStyle = P; c.lineWidth = 4; c.lineCap = "round"; c.lineJoin = "round";
  const hand = (t, x, y, px = 44, al = "left") => { c.font = `700 ${px}px "${HAND}"`; c.textAlign = al; c.fillText(t, x, y); };
  hand("VIDEO TERMINAL SECTION", 120, 150, 70); c.beginPath(); c.moveTo(120, 170); c.lineTo(820, 166); c.stroke();
  hand("sheet 2 of 4", w - 120, 150, 40, "right");
  const chip = (x, y, wd, ht, name, pins) => {
    c.strokeRect(x, y, wd, ht); hand(name, x + wd / 2, y + ht / 2 + 14, 46, "center");
    for (let i = 0; i < pins; i++) { const py = y + 30 + i * ((ht - 60) / (pins - 1)); c.beginPath(); c.moveTo(x - 40, py); c.lineTo(x, py); c.stroke(); c.beginPath(); c.moveTo(x + wd, py); c.lineTo(x + wd + 40, py); c.stroke(); hand(String(i + 1), x - 44, py - 6, 24, "right"); hand(String(2 * pins - i), x + wd + 44, py - 6, 24, "left"); }
  };
  chip(220, 320, 220, 460, "6502", 10); chip(820, 320, 220, 380, "6821", 8); chip(220, 980, 200, 260, "2504", 6); chip(820, 960, 200, 300, "74157", 6);
  c.beginPath(); c.moveTo(480, 400); c.lineTo(780, 400); c.moveTo(480, 440); c.lineTo(780, 440); c.moveTo(480, 480); c.lineTo(780, 480); c.stroke();
  hand("D0–D7", 560, 380, 34); hand("A0–A15", 520, 640, 34);
  c.beginPath(); c.moveTo(480, 660); c.lineTo(700, 660); c.lineTo(700, 1000); c.lineTo(780, 1000); c.stroke();
  const zig = (x, y) => { c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 6; k++) c.lineTo(x + (k % 2 ? -18 : 18), y + 14 + k * 14); c.lineTo(x, y + 100); c.stroke(); };
  zig(1180, 1000); hand("1K", 1210, 1060, 34); c.beginPath(); c.moveTo(1180, 1000); c.lineTo(1180, 940); c.stroke(); hand("+5V", 1150, 920, 36);
  c.beginPath(); c.moveTo(1060, 1100); c.lineTo(1180, 1100); c.moveTo(1150, 1160); c.lineTo(1210, 1160); c.moveTo(1150, 1176); c.lineTo(1210, 1176); c.moveTo(1180, 1176); c.lineTo(1180, 1230); c.moveTo(1150, 1230); c.lineTo(1210, 1230); c.moveTo(1160, 1244); c.lineTo(1200, 1244); c.stroke(); hand("GND", 1220, 1250, 32);
  c.strokeRect(220, 1380, 60, 110); c.beginPath(); c.moveTo(200, 1370); c.lineTo(300, 1370); c.moveTo(200, 1500); c.lineTo(300, 1500); c.stroke(); hand("XTAL", 320, 1450, 38);
  hand("CLK  →  phase 0", 420, 1450, 40);
  hand("to TV: video out (RF modulator)", 120, 1640, 46); c.beginPath(); c.moveTo(860, 1625); c.lineTo(1100, 1625); c.lineTo(1080, 1610); c.moveTo(1100, 1625); c.lineTo(1080, 1640); c.stroke();
});
// the TV's screen: the monitor's backslash prompt and a cursor, white on black (the integrator's, unchanged)
const screenTex = () => canvasTex("c40_a1screen", 512, 400, (c, w, h) => {
  c.fillStyle = "#070B10"; c.fillRect(0, 0, w, h);
  c.font = `700 30px ${MONO}`; c.fillStyle = "#E8F0FF"; c.shadowColor = "rgba(200,220,255,0.8)"; c.shadowBlur = 6; c.textAlign = "left";
  ["\\", "0.F", "", "0000: 00 00 00 00", "0008: 00 00 00 00", "\\", "@"].forEach((t, i) => c.fillText(t, 40, 60 + i * 44));
  c.shadowBlur = 0;
  for (let y = 0; y < h; y += 3) { c.fillStyle = "rgba(0,0,0,0.18)"; c.fillRect(0, y, w, 1); }
});
const dialTex = (ready, n0, n1, key) => canvasTex("c40_dial_" + key + (ready ? 1 : 0), 256, 256, (c, w, h) => {
  c.fillStyle = "#C9CED6"; c.beginPath(); c.arc(w / 2, h / 2, w / 2, 0, 7); c.fill();
  c.fillStyle = "#1E222A"; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 36, 0, 7); c.fill();
  if (!ready) return;
  c.fillStyle = "#1E222A"; c.font = `700 19px ${SANS}`; c.textAlign = "center"; c.textBaseline = "middle";
  const n = n1 - n0 + 1, step = n > 14 ? 10 : 1;
  for (let i = 0; i < n; i += step) { const a = -Math.PI / 2 + (i / n) * Math.PI * 2; c.fillText(String(n0 + i), w / 2 + Math.cos(a) * (w / 2 - 18), h / 2 + Math.sin(a) * (w / 2 - 18)); }
});

// ── geometry helpers ───────────────────────────────────────────────────────────────────────────────────────────────────────
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _e = new THREE.Euler();
const Inst = ({ geo, mat, list, shadow = true }) => {   // list: [x, y, z, sx, sy, sz, rx, ry, rz]
  const mesh = useMemo(() => {
    const m = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((o, i) => { _q.setFromEuler(_e.set(o[6] ?? 0, o[7] ?? 0, o[8] ?? 0)); m.setMatrixAt(i, _m.compose(_p.set(o[0], o[1], o[2]), _q, _s.set(o[3], o[4], o[5]))); });
    m.instanceMatrix.needsUpdate = true; m.castShadow = shadow; m.receiveShadow = true; return m;
  }, [mat]);
  return <primitive object={mesh} />;
};
/** boxes merged into one mesh whose top faces show a cell of an atlas (canvas top = −z) and whose sides sample one solid texel;
 *  taper < 1 narrows the top (sculpted key caps) */
const atlasBoxes = (boxes) => mergeGeometries(boxes.map((b) => {
  const g = new THREE.BoxGeometry(b.s[0], b.s[1], b.s[2]);
  const P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv;
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    if (N.getY(i) > 0.5) { const [u0, v0, u1, v1] = b.top; U.setXY(i, u0 + (x / b.s[0] + 0.5) * (u1 - u0), v1 - (z / b.s[2] + 0.5) * (v1 - v0)); }
    else U.setXY(i, b.side[0], b.side[1]);
    if (b.taper && y > 0) P.setXYZ(i, x * b.taper, y, z * (b.taperZ ?? b.taper));
  }
  g.computeVertexNormals();
  if (b.ry) g.rotateY(b.ry);
  g.translate(b.p[0], b.p[1], b.p[2]);
  return g.toNonIndexed();
}));
const BOX = new THREE.BoxGeometry(1, 1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 14), SPH = new THREE.SphereGeometry(1, 10, 8);
const std = (o) => new THREE.MeshStandardMaterial(o);
/** a flat ribbon along a curve (width w; its texture's u across, v along) */
const ribbonGeo = (pts, w, segs = 48) => {
  const cv = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
  const P = [], U = [], I = [], up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i <= segs; i++) {
    const t = i / segs, p = cv.getPoint(t), d = cv.getTangent(t), s = new THREE.Vector3().crossVectors(d, up);
    if (s.lengthSq() < 1e-6) s.set(1, 0, 0); s.normalize().multiplyScalar(w / 2);
    P.push(p.x - s.x, p.y - s.y, p.z - s.z, p.x + s.x, p.y + s.y, p.z + s.z); U.push(0, t * 8, 1, t * 8);
    if (i < segs) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
};
const ribbonTex = (key, cols) => { const t = canvasTex("c40_ribbon_" + key, 128, 64, (c, w, h) => { cols.forEach((col, i) => { c.fillStyle = col; c.fillRect((i / cols.length) * w, 0, w / cols.length + 1, h); c.fillStyle = "rgba(0,0,0,0.22)"; c.fillRect((i / cols.length) * w, 0, 1.5, h); }); }); t.wrapT = THREE.RepeatWrapping; return t; };
const Ribbon = ({ pts, w, cols, keyName }) => {
  const geo = useMemo(() => ribbonGeo(pts, w), []);
  const tex = useMemo(() => ribbonTex(keyName, cols), []);
  return <mesh geometry={geo} castShadow receiveShadow><meshStandardMaterial map={tex} roughness={0.6} side={THREE.DoubleSide} /></mesh>;
};
const Cable = ({ pts, r = 0.004, color = "#1A1E26" }) => {
  const geo = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 64, r, 7), []);
  return <mesh geometry={geo} castShadow receiveShadow><meshStandardMaterial color={color} roughness={0.55} /></mesh>;
};
const rrect = (s, x0, y0, x1, y1, r) => { s.moveTo(x0 + r, y0); s.lineTo(x1 - r, y0); s.quadraticCurveTo(x1, y0, x1, y0 + r); s.lineTo(x1, y1 - r); s.quadraticCurveTo(x1, y1, x1 - r, y1); s.lineTo(x0 + r, y1); s.quadraticCurveTo(x0, y1, x0, y1 - r); s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0); };

// ── the board ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Board = () => {
  const ready = usePropFonts();
  const face = useMemo(() => pcbFace(ready), [ready]);
  const atlas = useMemo(() => chipAtlas(ready), [ready]);
  const M = useMemo(() => ({
    pcb: [0, 1, 2, 3, 4, 5].map((i) => i === 2 ? std({ map: face, roughness: 0.36, metalness: 0.06 }) : std({ color: "#B9B48E", roughness: 0.8 })),
    chips: std({ map: atlas, roughness: 0.5, metalness: 0.02 }),
    pin: std({ color: "#C8CDD4", roughness: 0.28, metalness: 0.9 }),
    sock: std({ color: "#1F2026", roughness: 0.6 }),
    cer: std({ color: "#2F6FB8", roughness: 0.45 }), cer2: std({ color: "#D9902E", roughness: 0.45 }),
    res: std({ map: resTex(), roughness: 0.55 }),
    tan: std({ color: "#D1A030", roughness: 0.3 }), elco: std({ color: "#1F3E7A", roughness: 0.4 }),
    sink: std({ color: "#202329", roughness: 0.45, metalness: 0.35 }), alu: std({ color: "#AEB7C2", roughness: 0.35, metalness: 0.75 }),
    can: std({ color: "#C6CCD4", roughness: 0.3, metalness: 0.8 }), black: std({ color: "#15171C", roughness: 0.5 }),
    molex: std({ color: "#E8E4DA", roughness: 0.55 }), wire: std({ color: "#C8CDD4", roughness: 0.3, metalness: 0.85 }),
    trim: std({ color: "#3A66A8", roughness: 0.5 }),
  }), [face, atlas]);
  const cpuM = useMemo(() => ["6502", "6821"].map((l) => std({ map: cpuTex(ready, l), roughness: 0.5 })), [ready]);
  const cans = useMemo(() => [canTex(ready, "6800 µF", "25 V"), canTex(ready, "2200 µF", "35 V")].map((t) => std({ map: t, roughness: 0.4, metalness: 0.1 })), [ready]);
  const y0 = A1.h / 2, cb = y0 + 0.0009, ch = 0.0034;   // the board's top, a chip body's bottom and height
  const chipGeo = useMemo(() => atlasBoxes(CHIPS.map((c, i) => ({ p: [c.x, cb + ch / 2, c.z], s: [c.sx, ch, 0.0064], top: cellUV(i), side: [1 / ATLAS.w, 1 - 1 / ATLAS.h] }))), []);
  const legs = useMemo(() => {
    const L = [];
    CHIPS.forEach((c) => { const n = c.pins / 2; for (const sd of [-1, 1]) for (let i = 0; i < n; i++) L.push([c.x + (i - (n - 1) / 2) * PITCH, y0 + 0.0014, c.z + sd * 0.0037, 0.0005, 0.0028, 0.0008]); });
    CPU.forEach((p) => { for (const sd of [-1, 1]) for (let i = 0; i < 20; i++) L.push([p.x + (i - 9.5) * PITCH, y0 + 0.0042, p.z + sd * 0.0072, 0.0005, 0.0026, 0.0008]); });
    return L;
  }, []);
  // a ceramic bypass cap at one end of every chip (alternating ends), standing on its two legs
  const cerPos = useMemo(() => CHIPS.map((c) => [c.x + (c.odd ? -1 : 1) * (c.sx / 2 + 0.0048), c.z + (c.odd ? -0.001 : 0.001), c.odd]), []);
  const cers = useMemo(() => cerPos.filter((p) => !p[2]).map(([x, z]) => [x, y0 + 0.0046, z, 0.0026, 0.0012, 0.0026, Math.PI / 2, 0, 0]), []);
  const cers2 = useMemo(() => cerPos.filter((p) => p[2]).map(([x, z]) => [x, y0 + 0.0042, z, 0.0022, 0.0012, 0.0022, Math.PI / 2, 0, 0]), []);
  const cerLegs = useMemo(() => cerPos.flatMap(([x, z]) => [-1, 1].map((s) => [x + s * 0.0011, y0 + 0.0011, z, 0.0004, 0.0022, 0.0004])), []);
  const ress = useMemo(() => { const R = []; [-0.054, 0.0, 0.054].forEach((x, r) => COLZ.forEach((z, k) => { if ((k + r) % 2) return; R.push([x, y0 + 0.0022, z + 0.0002, 0.0012, 0.0064, 0.0012, 0, 0, Math.PI / 2]); })); return R; }, []);
  const resLegs = useMemo(() => ress.flatMap((r) => [-1, 1].flatMap((s) => [[r[0] + s * 0.0046, y0 + 0.0022, r[2], 0.0016, 0.0004, 0.0004], [r[0] + s * 0.0054, y0 + 0.0011, r[2], 0.0004, 0.0022, 0.0004]])), []);
  const tans = [[0.104, 0.0], [0.104, 0.06], [-0.104, 0.03], [0.07, 0.128], [-0.07, 0.128], [0.0, -0.1]];
  const elcos = [[0.104, -0.06], [-0.104, -0.07], [0.104, 0.105]];
  return (
    <group position={[A1.x, TOPY + A1.lift + A1.h / 2, A1.z]}>
      <mesh material={M.pcb} castShadow receiveShadow><boxGeometry args={[A1.w, A1.h, A1.d]} /></mesh>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <mesh key={i} position={[a * 0.105, -0.0045, b * 0.178]} castShadow><cylinderGeometry args={[0.005, 0.005, 0.0074, 8]} /><meshStandardMaterial color="#C8CDD4" metalness={0.8} roughness={0.3} /></mesh>)}
      <mesh geometry={chipGeo} material={M.chips} castShadow receiveShadow />
      <Inst geo={BOX} mat={M.pin} list={legs} shadow={false} />
      <Inst geo={CYL} mat={M.cer} list={cers} />
      <Inst geo={CYL} mat={M.cer2} list={cers2} />
      <Inst geo={BOX} mat={M.wire} list={cerLegs} shadow={false} />
      <Inst geo={CYL} mat={M.res} list={ress} />
      <Inst geo={BOX} mat={M.wire} list={resLegs} shadow={false} />
      <Inst geo={SPH} mat={M.tan} list={tans.map(([x, z]) => [x, y0 + 0.0035, z, 0.0026, 0.0034, 0.002])} />
      <Inst geo={CYL} mat={M.elco} list={elcos.map(([x, z]) => [x, y0 + 0.005, z, 0.0032, 0.01, 0.0032])} />
      {elcos.map(([x, z], i) => <mesh key={i} position={[x, y0 + 0.0101, z]}><cylinderGeometry args={[0.003, 0.003, 0.0004, 12]} /><meshStandardMaterial color="#B8C0CA" metalness={0.7} roughness={0.3} /></mesh>)}
      {/* the 6502 and the 6821 in their 40-pin sockets (the sockets' contact rows show along the sides) */}
      {CPU.map((p, i) => (
        <group key={i} position={[p.x, y0, p.z]}>
          <mesh position={[0, 0.0016, 0]} material={M.sock} castShadow receiveShadow><boxGeometry args={[BIG.sx + 0.004, 0.0032, BIG.sz + 0.0045]} /></mesh>
          {[-1, 1].map((s) => <mesh key={s} position={[0, 0.0033, s * 0.0078]} material={M.wire}><boxGeometry args={[BIG.sx, 0.0003, 0.0012]} /></mesh>)}
          <mesh position={[0, 0.0032 + 0.0026, 0]} material={[M.black, M.black, cpuM[i], M.black, M.black, M.black]} castShadow receiveShadow><boxGeometry args={[BIG.sx, 0.0044, BIG.sz]} /></mesh>
        </group>))}
      {/* the crystal (HC-18 can) between them, the trimmer */}
      <mesh position={[0, y0 + 0.0055, 0.148]} material={M.can} castShadow><boxGeometry args={[0.0108, 0.0105, 0.0042]} /></mesh>
      <mesh position={[0, y0 + 0.0107, 0.148]} rotation={[0, 0, Math.PI / 2]} material={M.can}><cylinderGeometry args={[0.0021, 0.0021, 0.0108, 10]} /></mesh>
      <group position={[0.104, y0 + 0.0028, 0.135]}>
        <mesh material={M.trim} castShadow><boxGeometry args={[0.0068, 0.0052, 0.0068]} /></mesh>
        <mesh position={[0, 0.0027, 0]} material={M.molex}><cylinderGeometry args={[0.0022, 0.0022, 0.0006, 12]} /></mesh>
      </group>
      {/* the keyboard socket (the ribbon's DIP plug sits in it), the video header */}
      <mesh position={[0.075, y0 + 0.0018, 0.177]} material={M.sock}><boxGeometry args={[0.0215, 0.0036, 0.0098]} /></mesh>
      <mesh position={[0.108, y0 + 0.004, -0.105]} material={M.molex} castShadow><boxGeometry args={[0.0062, 0.008, 0.009]} /></mesh>
      {/* ── the power section at the far end: filter cans, the bridge, the TO-3 regulator on its finned sink, two TO-220s, the Molex ── */}
      {[[-0.012, -0.152, 0.0165, 0.042, 0], [0.03, -0.162, 0.0115, 0.032, 1], [0.03, -0.132, 0.0115, 0.032, 1]].map(([x, z, r, hh, k], i) => (
        <group key={i} position={[x, y0, z]} rotation={[0, 0.4 + i, 0]}>
          <mesh position={[0, hh / 2, 0]} material={cans[k]} castShadow receiveShadow><cylinderGeometry args={[r, r, hh, 32]} /></mesh>
          <mesh position={[0, hh + 0.0005, 0]} material={M.can}><cylinderGeometry args={[r * 0.96, r * 0.96, 0.001, 32]} /></mesh>
          <mesh position={[0, hh + 0.0012, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[r * 0.55, 0.0006, 6, 24]} /><meshStandardMaterial color="#8A929C" metalness={0.8} /></mesh>
        </group>))}
      <mesh position={[-0.046, y0 + 0.004, -0.15]} material={M.black} castShadow><boxGeometry args={[0.012, 0.007, 0.012]} /></mesh>
      <group position={[0.088, y0, -0.158]}>
        {Array.from({ length: 8 }, (_, k) => <mesh key={k} position={[-0.0205 + k * 0.0058, 0.012, 0]} material={M.sink} castShadow receiveShadow><boxGeometry args={[0.0016, 0.024, 0.06]} /></mesh>)}
        <mesh position={[0, 0.0255, 0]} material={M.sink} castShadow receiveShadow><boxGeometry args={[0.046, 0.003, 0.06]} /></mesh>
        <group position={[0, 0.0278, 0]}>
          <mesh scale={[1, 1, 1.55]} material={M.can} castShadow><cylinderGeometry args={[0.0128, 0.0128, 0.0016, 28]} /></mesh>
          <mesh position={[0, 0.0045, 0]} material={M.can} castShadow><cylinderGeometry args={[0.0094, 0.0098, 0.0075, 28]} /></mesh>
          {[-1, 1].map((s) => <mesh key={s} position={[0, 0.0014, s * 0.0152]} material={M.alu}><cylinderGeometry args={[0.0022, 0.0022, 0.0018, 6]} /></mesh>)}
        </group>
      </group>
      {[[0.012, -0.184], [0.046, -0.184]].map(([x, z], i) => (
        <group key={i} position={[x, y0, z]}>
          <mesh position={[0, 0.0105, 0]} material={M.alu} castShadow><boxGeometry args={[0.018, 0.021, 0.0012]} /></mesh>
          {[-1, 1].map((s) => <mesh key={s} position={[s * 0.0084, 0.0105, 0.004]} material={M.alu} castShadow><boxGeometry args={[0.0012, 0.021, 0.008]} /></mesh>)}
          <mesh position={[0, 0.0105, 0.0029]} material={M.black} castShadow><boxGeometry args={[0.0102, 0.0092, 0.0046]} /></mesh>
          <mesh position={[0, 0.0175, 0.0013]} material={M.alu}><boxGeometry args={[0.0102, 0.0062, 0.0013]} /></mesh>
          {[-1, 0, 1].map((s) => <mesh key={s} position={[s * 0.00254, 0.003, 0.0031]} material={M.wire}><boxGeometry args={[0.0008, 0.006, 0.0005]} /></mesh>)}
        </group>))}
      <mesh position={[-0.06, y0 + 0.004, -0.188]} material={M.molex} castShadow><boxGeometry args={[0.022, 0.008, 0.007]} /></mesh>
    </group>
  );
};

// ── the keyboard ───────────────────────────────────────────────────────────────────────────────────────────────────────────
const Keyboard = () => {
  const ready = usePropFonts();
  const atlas = useMemo(() => keyAtlas(ready), [ready]);
  const pcbT = useMemo(() => kbPcbTex(ready), [ready]);
  const capGeo = useMemo(() => atlasBoxes(KEYS.map((k) => {
    const [cx, cy, cw, chh] = k.cell, u0 = cx / KAT.w, u1 = (cx + cw) / KAT.w, vT = 1 - cy / KAT.h, vB = 1 - (cy + chh) / KAT.h;
    const w = k.wu * KEYU - 0.0022, inset = 0.1;
    return { p: [k.x, 0.0175, k.z], s: [w, 0.0085, KEYU - 0.0022], top: [u0 + (u1 - u0) * inset / k.wu, vB + (vT - vB) * inset, u1 - (u1 - u0) * inset / k.wu, vT - (vT - vB) * inset], side: [(cx + 3) / KAT.w, 1 - (cy + 3) / KAT.h], taper: 1 - 0.0036 / w, taperZ: 0.8 };
  })), []);
  const housings = useMemo(() => KEYS.flatMap((k) => (k.wu > 2 ? [-2.5, 0, 2.5] : [0]).map((o) => [k.x + o * KEYU, 0.0094, k.z, 0.0142, 0.0056, 0.0142])), []);
  const M = useMemo(() => ({ pcb: [0, 1, 2, 3, 4, 5].map((i) => i === 2 ? std({ map: pcbT, roughness: 0.4 }) : std({ color: "#C2B88E", roughness: 0.8 })), cap: std({ map: atlas, roughness: 0.42 }), hous: std({ color: "#17181C", roughness: 0.5 }), chip: std({ color: "#15171C", roughness: 0.5 }) }), [atlas, pcbT]);
  return (
    <group position={[KB.x, TOPY, KB.z]} rotation={[0, -0.06, 0]}>
      <mesh position={[0, 0.0058, 0]} material={M.pcb} castShadow receiveShadow><boxGeometry args={[KB.w, 0.0016, KB.d]} /></mesh>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <mesh key={i} position={[a * (KB.w / 2 - 0.008), 0.0025, b * (KB.d / 2 - 0.008)]}><cylinderGeometry args={[0.0035, 0.0035, 0.005, 8]} /><meshStandardMaterial color="#C8CDD4" metalness={0.8} roughness={0.3} /></mesh>)}
      <Inst geo={BOX} mat={M.hous} list={housings} />
      <mesh geometry={capGeo} material={M.cap} castShadow receiveShadow />
      {/* the back strip: the encoder (40-pin), two support chips, resistors, the 16-pin header the ribbon plugs into */}
      <mesh position={[0.05, 0.0089, -0.062]} material={M.chip} castShadow><boxGeometry args={[0.0515, 0.004, 0.0136]} /></mesh>
      {[-0.01, -0.04].map((x) => <mesh key={x} position={[x, 0.0085, -0.062]} material={M.chip} castShadow><boxGeometry args={[0.0193, 0.0034, 0.0064]} /></mesh>)}
      {[0.1, 0.112, 0.124].map((x) => <mesh key={x} position={[x, 0.0081, -0.062]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.0012, 0.0012, 0.0064, 10]} /><meshStandardMaterial color="#D8C49A" roughness={0.55} /></mesh>)}
      <mesh position={[-0.09, 0.0097, -0.062]} material={M.chip} castShadow><boxGeometry args={[0.024, 0.006, 0.0095]} /></mesh>
    </group>
  );
};

// ── the portable TV ────────────────────────────────────────────────────────────────────────────────────────────────────────
const Television = () => {
  const ready = usePropFonts();
  const scr = useMemo(screenTex, []);
  const grille = useMemo(() => canvasTex("c40_grille", 128, 256, (c, w, h) => { c.fillStyle = "#2A2C30"; c.fillRect(0, 0, w, h); for (let y = 4; y < h; y += 8) for (let x = 4; x < w; x += 8) { c.fillStyle = "#0C0D10"; c.beginPath(); c.arc(x, y, 2.2, 0, 7); c.fill(); } }), []);
  const wood = useMemo(() => canvasTex("c40_tvwood2", 1024, 512, (c, w, h) => { c.fillStyle = "#5A3E28"; c.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { c.strokeStyle = `rgba(30,18,8,${0.1 + rnd(i) * 0.25})`; c.lineWidth = 1 + rnd(i + 1) * 2.5; c.beginPath(); const y = rnd(i + 2) * h; c.moveTo(0, y); for (let x = 0; x <= w; x += 16) c.lineTo(x, y + 5 * Math.sin(x / 50 + i) + 3 * Math.sin(x / 13 + i * 2)); c.stroke(); } }), []);
  const brushed = useMemo(() => brushedTex("c40_tvface", "#B8BEC6", [1, 1]), []);
  const chT = useMemo(() => dialTex(ready, 2, 13, "vhf"), [ready]), fiT = useMemo(() => dialTex(ready, 14, 83, "uhf"), [ready]);
  const { w, h, d } = TV;
  const cabGeo = useMemo(() => new RoundedBoxGeometry(w, h, d - 0.006, 4, 0.022), []);
  const cab = useMemo(() => std({ map: wood, roughness: 0.5 }), [wood]);
  const face = useMemo(() => std({ map: brushed, color: "#C2C8D0", metalness: 0.65, roughness: 0.32 }), [brushed]);
  // the front plate with the screen opening cut out; the chrome bezel round it
  const panelGeo = useMemo(() => { const s = new THREE.Shape(); rrect(s, -w / 2 + 0.012, -h / 2 + 0.012, w / 2 - 0.012, h / 2 - 0.012, 0.014); const o = new THREE.Path(); rrect(o, -0.05 - 0.13, -0.104, -0.05 + 0.13, 0.104, 0.022); s.holes.push(o); return new THREE.ExtrudeGeometry(s, { depth: 0.004, bevelEnabled: false, curveSegments: 6 }); }, []);
  const bezelGeo = useMemo(() => { const s = new THREE.Shape(); rrect(s, -0.136, -0.108, 0.136, 0.108, 0.026); const o = new THREE.Path(); rrect(o, -0.124, -0.097, 0.124, 0.097, 0.02); s.holes.push(o); return new THREE.ExtrudeGeometry(s, { depth: 0.005, bevelEnabled: true, bevelThickness: 0.0015, bevelSize: 0.0015, bevelSegments: 2, curveSegments: 8 }); }, []);
  // a curved CRT face: a shallow sphere cap (the integrator's, unchanged)
  const crt = useMemo(() => new THREE.SphereGeometry(0.42, 32, 16, -0.33, 0.66, Math.PI / 2 - 0.25, 0.5), []);
  const chrome = useMemo(() => std({ color: "#D8DDE4", metalness: 0.95, roughness: 0.16 }), []);
  const knobM = useMemo(() => std({ color: "#20242C", roughness: 0.35 }), []);
  return (
    <group position={[TV.x, TOPY + h / 2 + 0.012, TV.z]} rotation={[0, TV.ry, 0]}>
      <mesh geometry={cabGeo} material={cab} position={[0, 0, -0.003]} castShadow receiveShadow />
      <mesh geometry={panelGeo} material={face} position={[0, 0, d / 2 - 0.0035]} castShadow receiveShadow />
      <mesh position={[-0.05, 0.0, d / 2 + 0.001]}><planeGeometry args={[0.27, 0.22]} /><meshStandardMaterial color="#101216" roughness={0.6} /></mesh>
      <mesh geometry={crt} position={[-0.05, 0.0, d / 2 - 0.394]} rotation={[0, Math.PI / 2, 0]}><meshBasicMaterial map={scr} toneMapped={false} /></mesh>
      <mesh geometry={bezelGeo} material={chrome} position={[-0.05, 0, d / 2 + 0.0012]} castShadow />
      {/* the control column: VHF and UHF dials with their numbers and pointer knobs, the volume/on knob, the speaker grille */}
      {[[0.142, 0.05, chT, 0.026], [0.142, -0.022, fiT, 0.021]].map(([x, y, t, r], i) => (
        <group key={i} position={[x, y, d / 2 + 0.001]}>
          <mesh position={[0, 0, 0.0018]}><circleGeometry args={[r + 0.008, 40]} /><meshStandardMaterial map={t} roughness={0.45} /></mesh>
          <mesh position={[0, 0, 0.012]} rotation={[Math.PI / 2, 0, 0]} material={knobM} castShadow><cylinderGeometry args={[r * 0.55, r * 0.62, 0.02, 24]} /></mesh>
          <mesh position={[0, r * 0.3, 0.0222]} material={chrome}><boxGeometry args={[0.003, r * 0.5, 0.002]} /></mesh>
        </group>))}
      <mesh position={[0.142, -0.07, d / 2 + 0.008]} rotation={[Math.PI / 2, 0, 0]} material={knobM} castShadow><cylinderGeometry args={[0.009, 0.01, 0.014, 18]} /></mesh>
      <mesh position={[0.142, -0.118, d / 2 + 0.0015]}><planeGeometry args={[0.06, 0.03]} /><meshStandardMaterial map={grille} roughness={0.7} /></mesh>
      {/* feet, the carry handle on its two chrome posts, the rabbit ears on their swivel */}
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <mesh key={i} position={[a * (w / 2 - 0.03), -h / 2 - 0.006, b * (d / 2 - 0.04)]}><cylinderGeometry args={[0.012, 0.014, 0.012, 14]} /><meshStandardMaterial color="#15171B" roughness={0.7} /></mesh>)}
      {[-1, 1].map((s) => <mesh key={s} position={[s * 0.09, h / 2 + 0.012, 0]} material={chrome}><boxGeometry args={[0.012, 0.024, 0.02]} /></mesh>)}
      <mesh position={[0, h / 2 + 0.026, 0]} material={knobM} castShadow><boxGeometry args={[0.19, 0.012, 0.028]} /></mesh>
      {[-0.5, 0.55].map((a, i) => <mesh key={i} position={[0.06 + Math.sin(a) * 0.12, h / 2 + 0.12, -0.08]} rotation={[0, 0, -a]} material={chrome} castShadow><cylinderGeometry args={[0.0018, 0.0022, 0.26, 6]} /></mesh>)}
      {[-0.5, 0.55].map((a, i) => <mesh key={i} position={[0.06 + Math.sin(a) * 0.25, h / 2 + 0.006 + Math.cos(a) * 0.25, -0.08]} material={chrome}><sphereGeometry args={[0.0035, 8, 6]} /></mesh>)}
      <mesh position={[0.06, h / 2 + 0.006, -0.08]} material={knobM}><sphereGeometry args={[0.014, 12, 8]} /></mesh>
      {[-1, 1].map((s) => <mesh key={s} position={[0.12 + s * 0.012, 0.08, -d / 2 - 0.004]} rotation={[Math.PI / 2, 0, 0]} material={chrome}><cylinderGeometry args={[0.004, 0.004, 0.006, 10]} /></mesh>)}
    </group>
  );
};
// a TV-local point in garage coordinates (for the twin-lead)
const tvLocal = (x, y, z) => { const c = Math.cos(TV.ry), s = Math.sin(TV.ry); return [TV.x + x * c + z * s, TOPY + TV.h / 2 + 0.012 + y, TV.z - x * s + z * c]; };

const Transformer = () => {
  const lam = useMemo(() => canvasTex("c40_lam", 128, 128, (c, w, h) => { c.fillStyle = "#3A3E46"; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 3) { c.fillStyle = `rgba(${y % 6 ? "200,206,214" : "20,22,26"},0.25)`; c.fillRect(0, y, w, 1); } }), []);
  return (
    <group position={[-0.3, TOPY, -3.24]}>
      <mesh position={[0, 0.04, 0]} castShadow receiveShadow><boxGeometry args={[0.1, 0.075, 0.07]} /><meshStandardMaterial map={lam} metalness={0.5} roughness={0.45} /></mesh>
      {[-1, 1].map((s) => <mesh key={s} position={[0, 0.04, s * 0.042]} castShadow><boxGeometry args={[0.064, 0.064, 0.016]} /><meshStandardMaterial color="#8E6A3A" roughness={0.55} /></mesh>)}
      {[-1, 1].map((s) => <mesh key={s} position={[s * 0.0355, 0.04, 0]} castShadow><boxGeometry args={[0.03, 0.08, 0.076]} /><meshStandardMaterial color="#2A2E36" metalness={0.55} roughness={0.4} /></mesh>)}
      {[-1, 1].map((s) => <mesh key={s} position={[s * 0.062, 0.002, 0]} castShadow><boxGeometry args={[0.03, 0.004, 0.09]} /><meshStandardMaterial color="#2A2E36" metalness={0.5} /></mesh>)}
      {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([a, b], i) => <mesh key={i} position={[a * 0.068, 0.006, b * 0.035]}><cylinderGeometry args={[0.004, 0.004, 0.004, 6]} /><meshStandardMaterial color="#B8C0CA" metalness={0.8} /></mesh>)}
    </group>
  );
};
// the RF modulator: a small tinned box, an RCA jack in, the twin-lead out
const MOD = [0.16, TOPY, -3.255];
const Modulator = () => (
  <group position={MOD} rotation={[0, -0.25, 0]}>
    <mesh position={[0, 0.013, 0]} castShadow receiveShadow><boxGeometry args={[0.052, 0.026, 0.04]} /><meshStandardMaterial color="#B8BEC6" metalness={0.75} roughness={0.35} /></mesh>
    <mesh position={[-0.03, 0.013, 0.008]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.004, 0.004, 0.008, 12]} /><meshStandardMaterial color="#D9B65A" metalness={0.8} roughness={0.3} /></mesh>
    <mesh position={[0.02, 0.0266, 0]}><boxGeometry args={[0.008, 0.0012, 0.03]} /><meshStandardMaterial color="#8A929C" metalness={0.8} /></mesh>
  </group>
);
const Schematic = () => {
  const ready = usePropFonts();
  const tex = useMemo(() => schemTex(ready), [ready]);
  const mats = useMemo(() => { const t = std({ map: tex, roughness: 0.85 }); const e = std({ color: "#E8E6DC" }); return [e, e, t, e, e, e]; }, [tex]);
  return <mesh position={[SCHEM.x, TOPY + 0.0006, SCHEM.z]} rotation={[0, SCHEM.ry, 0]} material={mats} receiveShadow><boxGeometry args={[LETTER.w, 0.0004, LETTER.h]} /></mesh>;
};
/** the whole Apple-1 corner of the bench */
export const Apple1Bench = () => {
  const bt = A1_TOP, tvT = tvLocal(0.12, 0.08, -TV.d / 2 - 0.008);
  return (
    <group>
      <Board /><Keyboard /><Television /><Transformer /><Modulator /><Schematic />
      {/* the keyboard's grey ribbon (red stripe) to the DIP plug in the board's keyboard socket */}
      <Ribbon keyName="kb" w={0.02} cols={["#C23A3A", ...Array(15).fill("#A8AEB6")]} pts={[[0.084, TOPY + 0.0128, -2.872], [0.077, TOPY + 0.027, -2.89], [0.064, TOPY + 0.03, -2.908], [0.055, bt + 0.0094, -2.923]]} />
      <mesh position={[0.055, bt + 0.0062, -2.923]} castShadow><boxGeometry args={[0.022, 0.006, 0.012]} /><meshStandardMaterial color="#2A2C33" roughness={0.5} /></mesh>
      {/* the video lead: the board's header → the modulator's RCA jack; the brown twin-lead from the modulator round to the TV's terminals */}
      <Cable r={0.0024} color="#1E2430" pts={[[0.088, bt + 0.008, -3.205], [0.105, TOPY + 0.004, -3.222], [0.12, TOPY + 0.006, -3.245], [0.131, MOD[1] + 0.013, -3.252]]} />
      <Ribbon keyName="twin" w={0.008} cols={["#6E4A2A", "#4E3420", "#6E4A2A"]} pts={[[0.185, TOPY + 0.016, -3.262], [0.25, TOPY + 0.0014, -3.33], [0.4, TOPY + 0.0014, -3.375], [0.6, TOPY + 0.0014, -3.38], [0.66, TOPY + 0.05, -3.35], [tvT[0] + 0.01, tvT[1], tvT[2] - 0.01]]} />
      {/* the transformer's leads to the board's Molex power header, the mains cord off the bench */}
      <Cable r={0.0018} color="#B83A3A" pts={[[-0.25, TOPY + 0.03, -3.235], [-0.18, TOPY + 0.003, -3.26], [-0.12, TOPY + 0.003, -3.285], [-0.088, bt + 0.006, -3.288]]} />
      <Cable r={0.0018} color="#1E2430" pts={[[-0.25, TOPY + 0.034, -3.245], [-0.18, TOPY + 0.006, -3.268], [-0.12, TOPY + 0.005, -3.29], [-0.08, bt + 0.006, -3.29]]} />
      <Cable r={0.0018} color="#E0B63A" pts={[[-0.25, TOPY + 0.026, -3.23], [-0.18, TOPY + 0.002, -3.25], [-0.12, TOPY + 0.0025, -3.28], [-0.072, bt + 0.006, -3.287]]} />
      <Cable r={0.004} color="#1A1C20" pts={[[-0.35, TOPY + 0.03, -3.24], [-0.42, TOPY + 0.004, -3.3], [-0.5, TOPY + 0.004, -3.36], [-0.55, TOPY - 0.08, -3.38], [-0.56, 0.5, -3.37]]} />
      <pointLight position={[TV.x - 0.12, TOPY + 0.17, TV.z + 0.3]} intensity={0.25} distance={0.9} decay={2} color="#CFE0FF" />
    </group>
  );
};
