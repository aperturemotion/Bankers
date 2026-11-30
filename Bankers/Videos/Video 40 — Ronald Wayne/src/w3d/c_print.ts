// @ts-nocheck
// ★ V40 builder C — the PRINTED MATTER of the garage (start, debt) and the Byte Shop (order): every surface carries real, legible words
//   (CLAUDE.md: "real legible text on every printed surface, never grey lines"). Figures only from FACTCHECK.md: April 1976 (began on a
//   Thursday), the Byte Shop's order of 50 assembled Apple-1 computers at $500 each, paid on delivery; the $15,000 Jobs borrowed for parts.
//   Nothing that could pass for a real record: no addresses, phone numbers, PO/invoice numbers, supplier names or signatures.
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { line, para, rule, grain, SANS, SERIF } from "./print_type";
import { HAND, SANSF } from "./c_tex";

export const MONO = `"Liberation Mono", "Courier New", "DejaVu Sans Mono", monospace`;
const INK = "#1A2233", PEN = "rgba(20,34,78,0.93)";

// ── the wall calendar, APRIL 1976 (0.5 × 0.75 m): a painted picture over the month; April 1 (a Thursday) ringed in ballpoint ─────────
export const CAL = { w: 0.46, h: 0.7 };
export const calendarTex = (ready) => canvasTex("c40_cal_" + (ready ? 1 : 0), 1024, 1558, (c, w, h) => {
  c.fillStyle = "#F2EFE6"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 5000, (i) => rnd(i + 17), "110,100,80", 0.02, 0.05, 1.6);
  // the picture: a mountain lake at dusk (painted look), framed by a white margin
  const PX = 40, PY = 40, PW = w - 80, PH = 640;
  const g = c.createLinearGradient(0, PY, 0, PY + PH);
  g.addColorStop(0, "#1C3E73"); g.addColorStop(0.45, "#5C87C0"); g.addColorStop(0.62, "#B9CCE3"); g.addColorStop(0.63, "#2F4E78"); g.addColorStop(1, "#16304F");
  c.fillStyle = g; c.fillRect(PX, PY, PW, PH);
  c.save(); c.beginPath(); c.rect(PX, PY, PW, PH); c.clip();
  const hz = PY + PH * 0.62;
  const ridge = (col, base, amp, per, ph) => { c.fillStyle = col; c.beginPath(); c.moveTo(PX, hz); for (let x = PX; x <= PX + PW; x += 6) c.lineTo(x, base - amp * Math.abs(Math.sin(x / per + ph)) - amp * 0.35 * Math.sin(x / (per * 0.37) + ph * 2)); c.lineTo(PX + PW, hz); c.fill(); };
  ridge("#6F8DB8", hz - 40, 150, 160, 0.4); ridge("#4A6A98", hz - 10, 90, 110, 1.7); ridge("#2B4870", hz, 46, 70, 2.9);
  c.fillStyle = "#EAF1FA"; for (let k = 0; k < 4; k++) { const x = PX + 180 + k * 190; c.beginPath(); c.moveTo(x - 40, hz - 150 + k * 18); c.lineTo(x, hz - 200 + k * 20); c.lineTo(x + 38, hz - 150 + k * 18); c.fill(); }
  // the lake's reflection, a few ripples
  c.globalAlpha = 0.35; c.save(); c.translate(0, 2 * hz); c.scale(1, -1); ridge("#6F8DB8", hz - 40, 150, 160, 0.4); c.restore(); c.globalAlpha = 1;
  for (let k = 0; k < 40; k++) { c.fillStyle = `rgba(220,232,248,${0.15 + rnd(k) * 0.25})`; c.fillRect(PX + rnd(k + 3) * PW, hz + 20 + rnd(k + 5) * (PH * 0.36), 30 + rnd(k) * 80, 2); }
  // pines on the near shore
  for (let k = 0; k < 18; k++) { const x = PX + rnd(k * 7) * PW, th = 70 + rnd(k * 3) * 120, b = hz + 6; c.fillStyle = "#0E2440"; c.beginPath(); c.moveTo(x - th * 0.22, b); c.lineTo(x, b - th); c.lineTo(x + th * 0.22, b); c.fill(); }
  c.restore();
  // the month
  line(c, "APRIL", w / 2 - 20, 800, { px: 104, w: 800, fam: SANSF, color: "#14305A", align: "right", track: 6 });
  line(c, "1976", w / 2 + 20, 800, { px: 104, w: 800, fam: SANSF, color: "#3B6FB0", align: "left", track: 4 });
  const G0 = { x: 40, y: 850, cw: (w - 80) / 7, rh: 128 };
  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  c.fillStyle = "#14305A"; c.fillRect(G0.x, G0.y, w - 80, 64);
  days.forEach((d, i) => line(c, d, G0.x + G0.cw * (i + 0.5), G0.y + 46, { px: 34, w: 700, fam: SANSF, color: "#FFFFFF", align: "center", track: 2 }));
  // April 1976: the 1st is a Thursday (column 4), 30 days → five weeks
  const y0 = G0.y + 64;
  c.strokeStyle = "#9AA6B6"; c.lineWidth = 2;
  for (let r = 0; r <= 5; r++) { c.beginPath(); c.moveTo(G0.x, y0 + r * G0.rh); c.lineTo(w - 40, y0 + r * G0.rh); c.stroke(); }
  for (let k = 0; k <= 7; k++) { c.beginPath(); c.moveTo(G0.x + k * G0.cw, y0); c.lineTo(G0.x + k * G0.cw, y0 + 5 * G0.rh); c.stroke(); }
  for (let d = 1; d <= 30; d++) {
    const idx = d - 1 + 4, col = idx % 7, row = Math.floor(idx / 7);
    line(c, String(d), G0.x + col * G0.cw + 14, y0 + row * G0.rh + 58, { px: 54, w: 700, fam: SANSF, color: col === 0 ? "#B23A3A" : "#14305A" });
  }
  // the previous / next month minis in the empty first-row cells
  line(c, "MARCH", G0.x + G0.cw * 0.5, y0 + 40, { px: 22, w: 700, fam: SANSF, color: "#6A7890", align: "center" });
  line(c, "MAY", G0.x + G0.cw * 2.5, y0 + 40, { px: 22, w: 700, fam: SANSF, color: "#6A7890", align: "center" });
  // April 1 ringed in ballpoint (a loose loop, drawn twice over)
  const cx = G0.x + 4 * G0.cw + G0.cw * 0.42, cy = y0 + G0.rh * 0.42;
  c.strokeStyle = PEN; c.lineWidth = 6; c.lineCap = "round";
  for (let k = 0; k < 2; k++) { c.beginPath(); for (let a = 0; a <= Math.PI * 2.15; a += 0.08) { const r = 1 + 0.06 * Math.sin(a * 3 + k); const x = cx + 62 * r * Math.cos(a - 0.4 + k * 0.2), y = cy + 50 * r * Math.sin(a - 0.4 + k * 0.2); a ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
  // the hanging hole
  c.fillStyle = "#3A3A3A"; c.beginPath(); c.arc(w / 2, 22, 9, 0, Math.PI * 2); c.fill();
});

// ── the bare printed-circuit board (0.38 × 0.24 m): green mask, tinned traces and pads, rows of empty IC footprints, a silkscreen
//    of part references and the edge connector (generic: no maker's artwork copied) ─────────────────────────────────────────────────
export const PCB = { w: 0.38, d: 0.24 };
export const pcbTex = (ready) => canvasTex("c40_pcb_" + (ready ? 1 : 0), 1900, 1200, (c, w, h) => {
  c.fillStyle = "#1F5A3A"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 9000, (i) => rnd(i + 5), "10,40,20", 0.03, 0.05, 2);
  const TIN = "#C9D2C4", TR = "rgba(150,200,150,0.55)";
  // traces: bus lines across the board, then short runs to each footprint
  c.strokeStyle = TR; c.lineWidth = 7; c.lineCap = "round";
  for (let k = 0; k < 14; k++) { const y = 120 + k * 72; c.beginPath(); c.moveTo(60, y); c.lineTo(w - 200, y + (k % 3 === 0 ? 0 : 6)); c.stroke(); }
  for (let k = 0; k < 40; k++) { const x = 100 + rnd(k) * (w - 400), y = 100 + rnd(k + 9) * (h - 260); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 40 + rnd(k + 3) * 160, y); c.lineTo(x + 40 + rnd(k + 3) * 160, y + 40 + rnd(k + 4) * 90); c.stroke(); }
  // IC footprints: 4 rows × 8 DIP-16 footprints (two rows of pads each), their outlines and reference numbers in white silkscreen
  for (let r = 0; r < 4; r++) for (let k = 0; k < 8; k++) {
    const x = 120 + k * 200, y = 150 + r * 230, pins = r === 1 && k < 2 ? 20 : 8;
    c.strokeStyle = "rgba(235,240,230,0.85)"; c.lineWidth = 3; c.strokeRect(x - 12, y - 18, 128, pins === 20 ? 280 : 156);
    c.fillStyle = "rgba(235,240,230,0.85)"; c.font = `600 22px ${SANS}`; c.fillText((r === 1 && k < 2 ? "U" : "A") + (r * 8 + k + 1), x - 8, y - 26);
    for (let p = 0; p < pins; p++) for (const sx of [0, 104]) { const py = y + p * 17.5; c.fillStyle = TIN; c.beginPath(); c.arc(x + sx, py, 7, 0, Math.PI * 2); c.fill(); c.fillStyle = "#0E2016"; c.beginPath(); c.arc(x + sx, py, 2.6, 0, Math.PI * 2); c.fill(); }
  }
  // passives: pad pairs with R / C references
  for (let k = 0; k < 60; k++) { const x = 140 + rnd(k * 3) * (w - 420), y = 1080 + rnd(k * 5) * 70, vert = rnd(k) < 0.5; c.fillStyle = TIN; c.beginPath(); c.arc(x, y, 6, 0, 7); c.arc(x + (vert ? 0 : 46), y + (vert ? 46 : 0), 6, 0, 7); c.fill(); }
  c.fillStyle = "rgba(235,240,230,0.85)"; c.font = `600 26px ${SANS}`;
  ["R1", "R2", "C4", "C7", "R12", "C15", "R20", "C22"].forEach((t, i) => c.fillText(t, 160 + i * 190, 1170));
  // the edge connector along the right edge: gold fingers
  for (let k = 0; k < 22; k++) { c.fillStyle = "#C9A85A"; c.fillRect(w - 110, 90 + k * 46, 90, 30); }
  // mounting holes
  for (const [x, y] of [[40, 40], [w - 40, 40], [40, h - 40], [w - 40, h - 40]]) { c.fillStyle = TIN; c.beginPath(); c.arc(x, y, 20, 0, 7); c.fill(); c.fillStyle = "#101810"; c.beginPath(); c.arc(x, y, 11, 0, 7); c.fill(); }
});

// ── the oscilloscope's front panel (0.30 × 0.20 m): the round screen is a separate emissive disc; knobs are 3-D ──────────────────
export const scopePanelTex = (ready) => canvasTex("c40_scope_" + (ready ? 1 : 0), 960, 640, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#9AA7B6"); g.addColorStop(1, "#7E8B9B"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "#1A222C"; c.beginPath(); c.arc(240, 320, 210, 0, Math.PI * 2); c.fill();   // the bezel behind the screen
  c.fillStyle = "#D8DEE6"; c.fillRect(470, 30, 460, 70);
  line(c, "OSCILLOSCOPE", 700, 80, { px: 40, w: 800, fam: SANSF, color: "#1A2638", align: "center", track: 4 });
  const lab = (t, x, y) => line(c, t, x, y, { px: 22, w: 700, fam: SANSF, color: "#18222E", align: "center" });
  lab("VOLTS/DIV", 560, 160); lab("TIME/DIV", 820, 160); lab("POSITION", 560, 400); lab("TRIGGER", 820, 400); lab("INTENSITY", 560, 600); lab("FOCUS", 700, 600); lab("POWER", 860, 600);
  // dial scales round the big knobs
  for (const [x, y] of [[560, 270], [820, 270]]) for (let a = -2.4; a <= 2.41; a += 0.4) { c.strokeStyle = "#18222E"; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 82 * Math.sin(a), y - 82 * Math.cos(a)); c.lineTo(x + 96 * Math.sin(a), y - 96 * Math.cos(a)); c.stroke(); }
  c.fillStyle = "#3C6FB5"; c.beginPath(); c.arc(860, 560, 10, 0, 7); c.fill();
});
// the scope's screen: a graticule and a steady sine trace (bright phosphor blue-green on dark glass)
export const scopeScreenTex = () => canvasTex("c40_scope_screen", 512, 512, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2); g.addColorStop(0, "#0E2A2E"); g.addColorStop(1, "#05121A"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = "rgba(120,200,210,0.35)"; c.lineWidth = 2;
  for (let k = 1; k < 10; k++) { c.beginPath(); c.moveTo(k * w / 10, 40); c.lineTo(k * w / 10, h - 40); c.stroke(); c.beginPath(); c.moveTo(40, k * h / 10); c.lineTo(w - 40, k * h / 10); c.stroke(); }
  c.strokeStyle = "rgba(150,255,235,0.95)"; c.lineWidth = 6; c.shadowColor = "rgba(120,255,230,0.9)"; c.shadowBlur = 14;
  c.beginPath(); for (let x = 50; x <= w - 50; x += 3) { const y = h / 2 - 120 * Math.sin((x - 50) / 62); x === 50 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
  c.shadowBlur = 0;
});

// ── the parts-drawer cabinet: 4 × 5 clear drawers with typed labels (generic part names) ───────────────────────────────────────
export const DRAWER_LABELS = ["RES 1K", "RES 10K", "RES 470", "CAP .1", "CAP 10", "DIODES", "LEDS", "SOCKET 14", "SOCKET 16", "TRANS.", "7400", "7404", "7474", "74157", "REG 5V", "WIRE", "SCREWS", "NUTS", "JUMPERS", "MISC"];
export const drawerTex = (ready) => canvasTex("c40_drawers_" + (ready ? 1 : 0), 800, 600, (c, w, h) => {
  c.fillStyle = "#2B4C7A"; c.fillRect(0, 0, w, h);
  const cw = w / 4, rh = h / 5;
  for (let r = 0; r < 5; r++) for (let k = 0; k < 4; k++) {
    const x = k * cw, y = r * rh, i = r * 4 + k;
    c.fillStyle = "#C9D6E4"; c.fillRect(x + 8, y + 8, cw - 16, rh - 16);
    // the drawer's contents seen through the clear front
    for (let q = 0; q < 26; q++) { c.fillStyle = ["#5A4A3A", "#B8A070", "#2A2A30", "#8A9AAE", "#C04040", "#E0D8C0"][(i + q) % 6]; c.fillRect(x + 16 + rnd(i * 40 + q) * (cw - 40), y + 50 + rnd(i * 40 + q + 1) * (rh - 70), 8 + rnd(q) * 10, 4); }
    c.fillStyle = "#F4F1E6"; c.fillRect(x + 22, y + 16, cw - 44, 34);
    line(c, DRAWER_LABELS[i], x + cw / 2, y + 42, { px: 26, w: 700, fam: MONO, color: INK, align: "center" });
    c.fillStyle = "#1A2A44"; c.fillRect(x + cw / 2 - 18, y + rh - 26, 36, 10);   // the pull
  }
});

// ── a pegboard (hardboard with a 25 mm hole grid) ──────────────────────────────────────────────────────────────────────────────
export const pegTex = () => canvasTex("c40_peg", 1024, 512, (c, w, h) => {
  c.fillStyle = "#8C6E4E"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 20000, (i) => rnd(i + 2), "60,40,20", 0.03, 0.06, 2);
  for (let y = 12; y < h; y += 23) for (let x = 12; x < w; x += 23) { c.fillStyle = "#2A1E14"; c.beginPath(); c.arc(x, y, 4.2, 0, 7); c.fill(); }
});
// cork
export const corkTex = () => canvasTex("c40_cork", 512, 512, (c, w, h) => {
  c.fillStyle = "#A27C52"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000; i++) { const v = rnd(i); c.fillStyle = v < 0.5 ? `rgba(70,45,20,${0.15 + rnd(i + 1) * 0.3})` : `rgba(220,190,140,${0.12 + rnd(i + 1) * 0.25})`; const s = 1 + rnd(i + 2) * 3; c.fillRect(rnd(i + 3) * w, rnd(i + 4) * h, s, s); }
});

// ── an index card pinned on the cork in `start`: a handwritten parts list (generic) ────────────────────────────────────────────────
export const CARD = { w: 0.127, h: 0.076 };
export const cardTex = (ready) => canvasTex("c40_card_" + (ready ? 1 : 0), 1000, 600, (c, w, h) => {
  c.fillStyle = "#F7F5EE"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#C84A4A"; c.fillRect(0, 92, w, 3);
  c.fillStyle = "rgba(80,120,190,0.45)"; for (let y = 150; y < h; y += 58) c.fillRect(0, y, w, 2);
  if (!ready) return;
  const hand = (t, x, y, px = 62) => { c.font = `600 ${px}px "${HAND}"`; c.fillStyle = PEN; c.textAlign = "left"; c.fillText(t, x, y); };
  hand("PARTS — to get", 40, 74, 66);
  hand("sockets, resistors, caps", 50, 142); hand("power supply transformer", 50, 200); hand("keyboard connector", 50, 258); hand("solder, wire", 50, 316);
});

// ── THE BYTE SHOP's PURCHASE ORDER (US letter, portrait): the printed form; the order line is handwritten on "50 computers." (PO_INK) ─
export const PO_PX = { w: 1400, h: 1808 };
export const poTex = (ready) => canvasTex("c40_po_" + (ready ? 1 : 0), PO_PX.w, PO_PX.h, (c, w, h) => {
  c.fillStyle = "#F6F3EA"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 7000, (i) => rnd(i + 91), "110,100,80", 0.02, 0.04, 1.6);
  const B = "#123E73";
  // the letterhead
  line(c, "THE BYTE SHOP", w / 2, 190, { px: 128, w: 800, fam: SANSF, color: B, align: "center", track: 6 });
  line(c, "COMPUTER STORE", w / 2, 262, { px: 44, w: 700, fam: SANSF, color: B, align: "center", track: 14 });
  rule(c, 90, 310, w - 90, 6, B); rule(c, 90, 324, w - 90, 2, B);
  c.fillStyle = B; c.fillRect(90, 360, 640, 92);
  line(c, "PURCHASE ORDER", 410, 425, { px: 56, w: 800, fam: SANSF, color: "#FFFFFF", align: "center", track: 6 });
  line(c, "DATE", 790, 400, { px: 28, w: 700, fam: SANSF, color: B }); rule(c, 880, 404, w - 90, 2, B);
  line(c, "TERMS", 790, 450, { px: 28, w: 700, fam: SANSF, color: B }); rule(c, 900, 454, w - 90, 2, B);
  // TO
  line(c, "TO", 90, 540, { px: 32, w: 800, fam: SANSF, color: B }); rule(c, 160, 546, w - 90, 2, B); rule(c, 160, 616, w - 90, 2, B);
  // the order table
  const T = { y0: 690, rh: 92, rows: 7, cols: [90, 250, 900, 1110, w - 90] };
  c.strokeStyle = B; c.lineWidth = 3; c.strokeRect(T.cols[0], T.y0, T.cols[4] - T.cols[0], T.rh * (T.rows + 0.7));
  c.fillStyle = B; c.fillRect(T.cols[0], T.y0, T.cols[4] - T.cols[0], T.rh * 0.7);
  [["QTY", 0], ["DESCRIPTION", 1], ["UNIT PRICE", 2], ["AMOUNT", 3]].forEach(([t, i]) => line(c, t, (T.cols[i] + T.cols[i + 1]) / 2, T.y0 + 46, { px: 28, w: 800, fam: SANSF, color: "#FFFFFF", align: "center", track: 2 }));
  c.lineWidth = 2;
  for (let r = 1; r <= T.rows; r++) { const y = T.y0 + T.rh * (r - 0.3); c.beginPath(); c.moveTo(T.cols[0], y); c.lineTo(T.cols[4], y); c.stroke(); }
  for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(T.cols[k], T.y0); c.lineTo(T.cols[k], T.y0 + T.rh * (T.rows + 0.7)); c.stroke(); }
  // the foot
  const fy = T.y0 + T.rh * (T.rows + 0.7) + 90;
  line(c, "ORDERED BY", 90, fy, { px: 28, w: 700, fam: SANSF, color: B }); rule(c, 300, fy + 4, 760, 2, B);
  line(c, "PLEASE SHOW OUR ORDER NUMBER ON ALL INVOICES AND PACKAGES", w / 2, h - 110, { px: 24, w: 600, fam: SANSF, color: B, align: "center", track: 2 });
  if (!ready) return;
  // pre-written (in the same ballpoint) before the order line: the supplier
  c.font = `600 74px "${HAND}"`; c.fillStyle = PEN; c.textAlign = "left"; c.fillText("Apple Computer Company", 200, 598);
});
/** the handwritten parts of the PO that WRITE ON on "50 computers." — rects in PO canvas px [x, y, w, h], drawn into their own canvases */
export const PO_INK = {
  qty: { r: [96, 760, 150, 110], draw: (c) => { c.font = `700 104px "${HAND}"`; c.fillStyle = PEN; c.textAlign = "center"; c.fillText("50", 76, 88); } },
  desc: { r: [256, 762, 640, 100], draw: (c) => { c.font = `600 72px "${HAND}"`; c.fillStyle = PEN; c.textAlign = "left"; c.fillText("Apple-1 computers", 12, 70); } },
  price: { r: [904, 762, 200, 100], draw: (c) => { c.font = `600 66px "${HAND}"`; c.fillStyle = PEN; c.textAlign = "center"; c.fillText("$500.00", 100, 68); } },
  each: { r: [256, 852, 640, 90], draw: (c) => { c.font = `600 62px "${HAND}"`; c.fillStyle = PEN; c.textAlign = "left"; c.fillText("assembled — pay on delivery", 12, 62); } },
};

// ── THE PARTS INVOICE / CREDIT SLIP, $15,000 (0.127 × 0.20 m): a generic supplier's slip (no name, no number) ───────────────────────
export const SLIP = { w: 0.127, h: 0.2 };
export const SLIP_PX = { w: 1016, h: 1600 };
export const slipTex = (ready) => canvasTex("c40_slip_" + (ready ? 1 : 0), SLIP_PX.w, SLIP_PX.h, (c, w, h) => {
  c.fillStyle = "#F4EFD9"; c.fillRect(0, 0, w, h);   // a yellow-ish carbon copy
  grain(c, w, h, 6000, (i) => rnd(i + 401), "120,100,60", 0.02, 0.05, 1.6);
  const R = "#24345C";
  line(c, "ELECTRONIC PARTS", w / 2, 120, { px: 66, w: 800, fam: SANSF, color: R, align: "center", track: 4 });
  line(c, "WHOLESALE  ·  COMPONENTS", w / 2, 178, { px: 30, w: 700, fam: SANSF, color: R, align: "center", track: 6 });
  rule(c, 60, 214, w - 60, 4, R);
  c.fillStyle = R; c.fillRect(60, 240, w - 120, 84);
  line(c, "INVOICE  ·  ON CREDIT", w / 2, 298, { px: 46, w: 800, fam: SANSF, color: "#F4EFD9", align: "center", track: 4 });
  line(c, "SOLD TO", 60, 400, { px: 28, w: 700, fam: SANSF, color: R }); rule(c, 200, 404, w - 60, 2, R);
  line(c, "APPLE COMPUTER COMPANY", 220, 392, { px: 40, w: 400, fam: MONO, color: INK });
  line(c, "ATTN", 60, 470, { px: 28, w: 700, fam: SANSF, color: R }); rule(c, 160, 474, w - 60, 2, R);
  line(c, "STEVEN P. JOBS", 180, 462, { px: 40, w: 400, fam: MONO, color: INK });
  // items (typed): what the money bought, no unit prices invented
  c.strokeStyle = R; c.lineWidth = 2; c.strokeRect(60, 530, w - 120, 520);
  line(c, "DESCRIPTION", 80, 572, { px: 26, w: 800, fam: SANSF, color: R }); rule(c, 60, 590, w - 60, 2, R);
  ["PARTS FOR 50 COMPUTERS:", "  INTEGRATED CIRCUITS", "  RESISTORS, CAPACITORS", "  SOCKETS, CONNECTORS", "  PRINTED CIRCUIT BOARDS"].forEach((t, i) => line(c, t, 80, 650 + i * 74, { px: 38, w: 400, fam: MONO, color: INK }));
  // the total, big
  line(c, "AMOUNT DUE", 80, 1130, { px: 40, w: 800, fam: SANSF, color: R });
  c.fillStyle = "rgba(255,255,255,0.6)"; c.fillRect(60, 1160, w - 120, 190); c.strokeStyle = R; c.lineWidth = 6; c.strokeRect(60, 1160, w - 120, 190);
  line(c, "$15,000.00", w / 2, 1300, { px: 132, w: 700, fam: MONO, color: INK, align: "center" });
  line(c, "PAYABLE IN FULL", w / 2, 1430, { px: 30, w: 700, fam: SANSF, color: R, align: "center", track: 6 });
  line(c, "CUSTOMER COPY", w / 2, h - 60, { px: 24, w: 700, fam: SANSF, color: R, align: "center", track: 8 });
});

// ── carton labels for the parts boxes in `debt` (stencil-ish plain type on kraft) ─────────────────────────────────────────────────
export const CARTONS = ["INTEGRATED CIRCUITS", "PC BOARDS · QTY 50", "CAPACITORS", "RESISTORS", "IC SOCKETS", "CONNECTORS", "TRANSFORMERS", "HEAT SINKS"];
export const cartonTex = (ready) => canvasTex("c40_cartons_" + (ready ? 1 : 0), 1024, 1024, (c, w, h) => {
  // 2 × 4 cells, each a carton side: kraft, tape band, a printed label block
  for (let i = 0; i < 8; i++) {
    const x = (i % 2) * 512, y = Math.floor(i / 2) * 256;
    c.fillStyle = ["#A57E52", "#9C7649", "#AD875A", "#97724A"][i % 4]; c.fillRect(x, y, 512, 256);
    grain(c, 512, 256, 1200, (q) => rnd(q + i * 77), "70,45,20", 0.04, 0.06, 2);
    c.save(); c.translate(x, y);
    for (let q = 0; q < 900; q++) { c.fillStyle = `rgba(70,45,20,${0.04 + rnd(q + i) * 0.06})`; c.fillRect(rnd(q * 3 + i) * 512, rnd(q * 5 + i) * 256, 3, 2); }
    c.fillStyle = "rgba(200,180,140,0.55)"; c.fillRect(0, 0, 512, 34);   // the tape band at the top edge
    c.fillStyle = "#F0EBDD"; c.fillRect(70, 70, 372, 120); c.strokeStyle = "#2A2A2A"; c.lineWidth = 3; c.strokeRect(70, 70, 372, 120);
    let px = 40; c.font = `800 ${px}px ${SANSF}`; while (c.measureText(CARTONS[i]).width > 340) { px -= 2; c.font = `800 ${px}px ${SANSF}`; }
    line(c, CARTONS[i], 256, 132, { px, w: 800, fam: SANSF, color: "#1E2430", align: "center" });
    line(c, "HANDLE WITH CARE", 256, 172, { px: 20, w: 700, fam: SANSF, color: "#5A3A2A", align: "center", track: 3 });
    c.restore();
  }
});
export const cartonRect = (i) => { const x = (i % 2) * 0.5, y = 1 - (Math.floor(i / 2) + 1) * 0.25; return [x + 0.002, y + 0.002, x + 0.498, y + 0.248]; };

// ── THE BYTE SHOP wall sign (plain type) ─────────────────────────────────────────────────────────────────────────────────────────
export const shopSignTex = (ready) => canvasTex("c40_shopsign_" + (ready ? 1 : 0), 2048, 512, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0E2F5C"); g.addColorStop(1, "#0A2448"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = "#B3CEEF"; c.lineWidth = 10; c.strokeRect(24, 24, w - 48, h - 48);
  let px = 230; c.font = `800 ${px}px ${SANSF}`; while (c.measureText("THE BYTE SHOP").width > w * 0.86) { px -= 6; c.font = `800 ${px}px ${SANSF}`; }
  line(c, "THE BYTE SHOP", w / 2, 300, { px, w: 800, fam: SANSF, color: "#F4F7FB", align: "center", track: 10 });
  line(c, "COMPUTER STORE", w / 2, 420, { px: 72, w: 700, fam: SANSF, color: "#8FB8EC", align: "center", track: 30 });
});
// the shop's boxed goods on the shelves (2 × 4 cells: a kit box, a manual, a magazine stack …) — generic titles
export const GOODS = [["COMPUTER KIT", "8-BIT MICROCOMPUTER"], ["MEMORY BOARD", "4K STATIC RAM"], ["CASSETTE", "INTERFACE"], ["VIDEO", "TERMINAL KIT"], ["BASIC", "PROGRAMMING"], ["MICRO-", "PROCESSORS"], ["POWER", "SUPPLY KIT"], ["KEYBOARD", "ASCII · KIT"]];
export const goodsTex = (ready) => canvasTex("c40_goods_" + (ready ? 1 : 0), 1024, 1024, (c, w, h) => {
  const cols = [["#E8E2D2", "#123E73"], ["#1F4E8C", "#F2F4F8"], ["#D9DEE6", "#2A3240"], ["#2C3E5A", "#E8EEF6"], ["#F0ECE0", "#7A2E2E"], ["#C9D6E6", "#0E2F5C"], ["#3A4A62", "#F0F2F6"], ["#E6E0CE", "#1E3A60"]];
  for (let i = 0; i < 8; i++) {
    const x = (i % 2) * 512, y = Math.floor(i / 2) * 256, [bg, fg] = cols[i];
    c.fillStyle = bg; c.fillRect(x, y, 512, 256);
    c.fillStyle = fg; c.fillRect(x, y + 200, 512, 20);
    let px = 64; c.font = `800 ${px}px ${SANSF}`; while (c.measureText(GOODS[i][0]).width > 440) { px -= 2; c.font = `800 ${px}px ${SANSF}`; }
    line(c, GOODS[i][0], x + 256, y + 100, { px, w: 800, fam: SANSF, color: fg, align: "center" });
    line(c, GOODS[i][1], x + 256, y + 160, { px: 34, w: 700, fam: SANSF, color: fg, align: "center", track: 3 });
  }
});
export const goodsRect = (i) => { const x = (i % 2) * 0.5, y = 1 - (Math.floor(i / 2) + 1) * 0.25; return [x + 0.002, y + 0.002, x + 0.498, y + 0.248]; };
// the terminal's screen text
export const termTex = () => canvasTex("c40_term", 640, 480, (c, w, h) => {
  c.fillStyle = "#06131C"; c.fillRect(0, 0, w, h);
  c.font = `700 30px ${MONO}`; c.fillStyle = "#BFE6FF"; c.shadowColor = "rgba(150,210,255,0.8)"; c.shadowBlur = 6; c.textAlign = "left";
  ["READY", "", "LIST", "10 PRINT \"HELLO\"", "20 GOTO 10", "", "RUN", "HELLO", "HELLO", "HELLO", "HELLO", "_"].forEach((t, i) => c.fillText(t, 36, 56 + i * 36));
  c.shadowBlur = 0;
});
