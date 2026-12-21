// @ts-nocheck
// ★ V47 rev 2 builder I1 — THE PAPERS of the rate sheet (1120–1189) and the mortgage statement (1189–1366), and the rate desk's small
//   screens/keys. Timur (38–48 s): "a lot more detail into those sheets … the rule of the gray lines". Every line is REAL text laid out like
//   the real document (lender header, loan number, tables, due date, payment breakdown, coupon, fine print). Figures that the voice says
//   come from FACTCHECK.md ($400,000; 7.15 %; 7.40 %; $2,702; $2,770; +$68); the other rows are the exact amortisation of a $400,000
//   30-year loan at each sample rate (sample pricing, marked as such on the sheet). Drawn with kit.canvasTex, cached per key.
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";

export const NAVY = "#0B1F3A", BLUE = "#1F5FB8", INK = "#1A2232", MUTE = "#4E5A6C";
const F = (w, px) => `${w} ${px}px ${BODY}`;
const SERIF = (w, px) => `${w} ${px}px "DejaVu Serif", "Liberation Serif", Georgia, serif`;
export const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
export const tx = (c, s, x, y, font, color, align = "left", track = 0) => { c.font = font; c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic"; if ("letterSpacing" in c) c.letterSpacing = `${track}px`; c.fillText(s, x, y); if ("letterSpacing" in c) c.letterSpacing = "0px"; };
// paper: an even sheet with a fine fibre (no vignette, no dark corner — Timur: "some part of the paper is darker")
const paper = (c, w, h, base, seed) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(seed + i) < 0.5 ? "120,105,80" : "255,255,255"},${0.02 + 0.03 * rnd(seed + i * 3)})`; c.fillRect(rnd(seed + i * 7) * w, rnd(seed + i * 11) * h, 1 + 2 * rnd(i * 13), 1); }
};
const house = (c, x, y, s, col) => { c.fillStyle = col; rr(c, x, y, s, s, s * 0.18); c.fill(); c.fillStyle = "#FFFFFF"; c.beginPath(); c.moveTo(x + s * 0.5, y + s * 0.2); c.lineTo(x + s * 0.82, y + s * 0.48); c.lineTo(x + s * 0.72, y + s * 0.48); c.lineTo(x + s * 0.72, y + s * 0.8); c.lineTo(x + s * 0.28, y + s * 0.8); c.lineTo(x + s * 0.28, y + s * 0.48); c.lineTo(x + s * 0.18, y + s * 0.48); c.closePath(); c.fill(); c.fillStyle = col; c.fillRect(x + s * 0.44, y + s * 0.6, s * 0.12, s * 0.2); };

// ── THE RATE SHEET (2048 × 2650 = US letter) — the rows' positions are shared with the reading guide and the camera ─────────────
export const RATE_ROWS = [["620–659", "7.90%", "$2,907"], ["660–699", "7.65%", "$2,838"], ["700–739", "7.40%", "$2,770"], ["740–779", "7.15%", "$2,702"], ["780–819", "6.90%", "$2,634"], ["820–850", "6.65%", "$2,568"]];
export const RS = { w: 2048, h: 2650, rowY0: 1020, rowH: 220, rateX: 1840, bandX: 200 };
export const rateSheetTex = () => canvasTex("i1eq_ratesheet4", RS.w, RS.h, (c, w, h) => {
  paper(c, w, h, "#F7F6F1", 9);
  c.fillStyle = NAVY; c.fillRect(0, 0, w, 54);
  house(c, 170, 96, 84, BLUE);
  tx(c, "Residential Lending", 276, 140, F(800, 46), NAVY); tx(c, "Mortgage pricing desk", 276, 178, F(500, 30), MUTE);
  tx(c, "Effective 9:00 a.m. ET", w - 170, 130, F(600, 30), MUTE, "right"); tx(c, "Lock period: 30 days", w - 170, 172, F(600, 30), MUTE, "right");
  tx(c, "RATE SHEET", 170, 380, F(800, 200), NAVY);
  tx(c, "30-YEAR FIXED", 176, 540, F(700, 118), BLUE);
  tx(c, "Conventional conforming  |  Purchase or rate/term refinance", 180, 640, F(500, 40), INK);
  tx(c, "Loan amount $400,000  |  Primary residence  |  80% loan-to-value", 180, 700, F(500, 40), INK);
  tx(c, "Your rate depends on your credit score. Find your score band below.", 180, 770, F(600, 40), BLUE);
  c.fillStyle = NAVY; c.fillRect(150, 860, w - 300, 6);
  // column heads
  tx(c, "CREDIT SCORE", RS.bandX, 960, F(800, 40), NAVY, "left", 2); tx(c, "POINTS", 800, 960, F(800, 40), NAVY, "center", 2);
  tx(c, "MONTHLY P&I*", 1130, 960, F(800, 40), NAVY, "center", 2); tx(c, "RATE", RS.rateX, 960, F(800, 40), NAVY, "right", 2);
  RATE_ROWS.forEach(([band, rate, pi], i) => {
    const y0 = RS.rowY0 + i * RS.rowH, cy = y0 + RS.rowH / 2;
    if (i % 2 === 1) { c.fillStyle = "rgba(31,95,184,0.06)"; c.fillRect(150, y0, w - 300, RS.rowH); }
    c.fillStyle = "rgba(11,31,58,0.22)"; c.fillRect(150, y0 + RS.rowH - 3, w - 300, 3);
    tx(c, band, RS.bandX, cy + 30, F(700, 84), INK);
    tx(c, "0.000", 800, cy + 24, F(600, 62), MUTE, "center");
    tx(c, pi, 1130, cy + 26, F(700, 70), INK, "center");
    tx(c, rate, RS.rateX, cy + 54, F(800, 152), NAVY, "right");
  });
  const fy = RS.rowY0 + 6 * RS.rowH + 70;
  tx(c, "* Principal and interest on a $400,000, 30-year fixed loan. Taxes and insurance not included.", 180, fy, F(500, 34), MUTE);
  tx(c, "Sample pricing for illustration. Rates change daily and also depend on loan-to-value, property type", 180, fy + 50, F(500, 34), MUTE);
  tx(c, "and occupancy. This is not a commitment to lend.  Equal Housing Lender.", 180, fy + 100, F(500, 34), MUTE);
  tx(c, "Page 1 of 2", w - 170, h - 60, F(600, 30), MUTE, "right"); tx(c, "Form RS-30F", 180, h - 60, F(600, 30), MUTE);
});
// the reading guide's printed scale: inch ticks and numbers, a small label
export const guideTex = () => canvasTex("i1eq_guide", 2048, 200, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  c.fillStyle = "rgba(120,60,0,0.9)";
  for (let i = 0; i <= 80; i++) { const x = 40 + i * (w - 80) / 80, L = i % 10 === 0 ? 46 : i % 5 === 0 ? 30 : 18; c.fillRect(x - 1.5, 0, 3, L); if (i % 10 === 0 && i) tx(c, String(i / 10), x, 82, F(700, 30), "rgba(120,60,0,0.9)", "center"); }
  for (let i = 0; i <= 80; i++) { const x = 40 + i * (w - 80) / 80, L = i % 10 === 0 ? 46 : i % 5 === 0 ? 30 : 18; c.fillRect(x - 1.5, h - L, 3, L); }
  tx(c, "LINE GUIDE", w - 60, 120, F(800, 28), "rgba(120,60,0,0.75)", "right", 3);
});
// the desk calculator's keypad and display labels
export const calcTex = () => canvasTex("i1eq_calc", 512, 720, (c, w, h) => {
  c.fillStyle = "#2A2E36"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#7E8B78"; rr(c, 30, 30, w - 60, 130, 10); c.fill();
  tx(c, "0.", w - 60, 128, `400 86px "DejaVu Sans Mono", monospace`, "rgba(30,40,30,0.85)", "right");
  tx(c, "SOLAR  12 DIGITS", 34, 200, F(700, 22), "#AEB6C2");
  const K = [["MC", "MR", "M-", "M+"], ["7", "8", "9", "÷"], ["4", "5", "6", "×"], ["1", "2", "3", "−"], ["0", ".", "=", "+"]];
  K.forEach((row, r) => row.forEach((k, i) => { const x = 30 + i * 118, y = 230 + r * 96; c.fillStyle = r === 0 ? "#C9CED6" : i === 3 ? "#4E6A9A" : "#3D424C"; rr(c, x, y, 100, 78, 12); c.fill(); tx(c, k, x + 50, y + 54, F(700, 40), r === 0 ? "#2A2E36" : "#F2F4F7", "center"); }));
});
// the lender's monitor in the background: a pricing engine page with words
export const lenderScreenTex = () => canvasTex("i1eq_lscreen", 1280, 720, (c, w, h) => {
  c.fillStyle = "#EEF2F8"; c.fillRect(0, 0, w, h); c.fillStyle = NAVY; c.fillRect(0, 0, w, 64);
  tx(c, "Pricing Engine", 30, 43, F(800, 30), "#FFFFFF"); tx(c, "Loans   Pipeline   Rates   Reports", w - 30, 43, F(600, 22), "rgba(255,255,255,0.8)", "right");
  tx(c, "Rate quote", 40, 120, F(800, 34), NAVY);
  [["Product", "30-year fixed"], ["Loan amount", "$400,000"], ["Credit score", "742"], ["Lock", "30 days"], ["Rate", "7.15%"]].forEach(([a, b], i) => { tx(c, a, 40, 180 + i * 56, F(500, 26), MUTE); tx(c, b, 420, 180 + i * 56, F(700, 26), INK); });
  c.fillStyle = BLUE; rr(c, 40, 480, 240, 60, 30); c.fill(); tx(c, "Lock rate", 160, 519, F(700, 26), "#FFFFFF", "center");
  c.fillStyle = "#FFFFFF"; rr(c, 680, 100, 560, 520, 16); c.fill(); tx(c, "Rate by score band", 710, 150, F(800, 28), NAVY);
  RATE_ROWS.forEach(([b, r], i) => { tx(c, b, 710, 210 + i * 64, F(600, 26), INK); tx(c, r, 1210, 210 + i * 64, F(700, 26), i === 3 ? BLUE : INK, "right"); });
});

// ── THE MORTGAGE STATEMENT (2048 × 2650) ─────────────────────────────────────────────────────────────────────────────────────
export const SPX = 2048, SPY = 2650;
export const ROW = { a: 905, b: 1225, c: 1545 };            // the figure baselines ($400,000 / rate / payment)
export const BRK = { x: 1250, y: 790, w: 660, h: 520 };     // the "Explanation of amount due" box (a re-printed layer)
export const NOTE_PX = [1470, 1640];
export const statementTex = () => canvasTex("i1eq_statement3", SPX, SPY, (c, w, h) => {
  paper(c, w, h, "#F7F5EF", 7);
  // lender header and return address
  house(c, 140, 110, 96, BLUE);
  tx(c, "Home Loan Servicing", 262, 160, F(800, 50), NAVY); tx(c, "P.O. Box 4100  Springfield, OH 45501", 262, 204, F(500, 30), MUTE);
  tx(c, "Customer service 1-800-555-0147", 262, 242, F(500, 30), MUTE);
  // the account block (right)
  const info = [["Statement date", "12/01/2026"], ["Loan number", "0047 1189 366"], ["Payment due date", "01/01/2027"], ["Property", "1428 Maple Avenue"]];
  c.fillStyle = "rgba(31,95,184,0.06)"; rr(c, 1180, 96, 730, 290, 14); c.fill();
  info.forEach(([a, b], i) => { tx(c, a, 1210, 160 + i * 62, F(500, 32), MUTE); tx(c, b, 1880, 160 + i * 62, F(700, 32), INK, "right"); });
  // the borrower's address block (as through an envelope window)
  tx(c, "ALEX MORGAN", 150, 360, F(600, 34), INK); tx(c, "1428 MAPLE AVENUE", 150, 402, F(600, 34), INK); tx(c, "SPRINGFIELD, OH 45501", 150, 444, F(600, 34), INK);
  tx(c, "MORTGAGE STATEMENT", 140, 600, F(800, 116), NAVY, "left", 1);
  c.fillStyle = NAVY; c.fillRect(140, 636, w - 280, 7); c.fillRect(140, 652, w - 280, 3);
  // the summary panel: labels printed; the figures are their own ink layers (they re-print on the words)
  c.fillStyle = "#EAF0F7"; rr(c, 120, 690, 1100, 1010, 20); c.fill();
  tx(c, "LOAN AMOUNT", 160, ROW.a - 182, F(700, 44), MUTE, "left", 2);
  c.fillStyle = "rgba(11,31,58,0.15)"; c.fillRect(160, ROW.a + 70, 1020, 3); c.fillRect(160, ROW.b + 70, 1020, 3);
  tx(c, "30-YEAR FIXED  |  INTEREST RATE", 160, ROW.b - 182, F(700, 40), MUTE, "left", 2);
  tx(c, "MONTHLY PAYMENT", 160, ROW.c - 182, F(700, 44), MUTE, "left", 2);
  // the explanation box frame and heading (its lines re-print with the rate)
  c.strokeStyle = "rgba(11,31,58,0.35)"; c.lineWidth = 3; rr(c, BRK.x, 690, BRK.w, BRK.h + 120, 14); c.stroke();
  tx(c, "Explanation of amount due", BRK.x + 36, 758, F(800, 40), NAVY);
  // important messages
  tx(c, "Important messages", 140, 1800, F(800, 42), NAVY);
  ["Your interest rate is fixed for the life of this loan. It was set at closing and depended on your",
   "credit score, your down payment and the type of loan. Payments received after 01/16/2027 may be",
   "charged a late fee of 5% of the principal and interest due."].forEach((s, i) => tx(c, s, 140, 1860 + i * 48, F(500, 34), INK));
  // the tear-off coupon
  c.fillStyle = "rgba(11,31,58,0.55)"; for (let x = 120; x < w - 120; x += 34) c.fillRect(x, 2080, 18, 3);
  tx(c, "Detach and return this coupon with your payment", 140, 2060, F(500, 28), MUTE);
  tx(c, "PAYMENT COUPON", 140, 2160, F(800, 44), NAVY);
  [["Loan number", "0047 1189 366"], ["Payment due date", "01/01/2027"], ["Additional principal", "$ ______"], ["Total amount enclosed", "$ ______"]].forEach(([a, b], i) => {
    const x = 140 + (i % 2) * 900, y = 2240 + Math.floor(i / 2) * 70; tx(c, a, x, y, F(500, 32), MUTE); tx(c, b, x + 780, y, F(700, 32), INK, "right"); });
  tx(c, "Make checks payable to Home Loan Servicing.  Please write your loan number on your check.", 140, 2420, F(500, 30), MUTE);
  tx(c, "0047118936  2026120100  0001", 140, 2540, `400 44px "DejaVu Sans Mono", monospace`, INK);
  tx(c, "Page 1 of 1", w - 140, 2540, F(600, 30), MUTE, "right");
  // the two tri-fold creases: a faint line only (the sheet itself lies flat and evenly lit)
  [1 / 3, 2 / 3].forEach((v) => { c.fillStyle = "rgba(90,80,60,0.07)"; c.fillRect(0, v * h - 1, w, 2); c.fillStyle = "rgba(255,255,255,0.4)"; c.fillRect(0, v * h + 1, w, 2); });
});
// a figure's ink: big navy numerals on a transparent strip
export const FW = 1080, FH = 300;
export const figTex = (s, px = 236) => canvasTex("i1eq_fig_" + s + px, FW, FH, (c) => { tx(c, s, 20, 236, F(800, px), NAVY); });
// the explanation lines for a rate (re-printed as one layer)
export const brkTex = (k) => canvasTex("i1eq_brk2_" + k, BRK.w, BRK.h, (c, w, h) => {
  const L = k ? [["Principal", "$302.85"], ["Interest", "$2,466.67"], ["Escrow (taxes, insurance)", "$0.00"], ["Fees and charges", "$0.00"]] : [["Principal", "$318.29"], ["Interest", "$2,383.34"], ["Escrow (taxes, insurance)", "$0.00"], ["Fees and charges", "$0.00"]];
  L.forEach(([a, b], i) => { tx(c, a, 36, 60 + i * 88, F(500, 36), INK); tx(c, b, w - 36, 60 + i * 88, F(700, 38), INK, "right"); c.fillStyle = "rgba(11,31,58,0.12)"; c.fillRect(36, 86 + i * 88, w - 72, 2); });
  c.fillStyle = NAVY; c.fillRect(36, 384, w - 72, 4);
  tx(c, "Monthly payment", 36, 444, F(800, 36), NAVY); tx(c, k ? "$2,769.52" : "$2,701.63", w - 36, 444, F(800, 40), NAVY, "right");
  tx(c, k ? "at 7.40% interest" : "at 7.15% interest", w - 36, 498, F(600, 32), MUTE, "right");
});
export const noteTex = () => canvasTex("i1eq_note", 740, 740, (c, w, h) => {
  c.fillStyle = "#F4E29A"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2200; i++) { c.fillStyle = `rgba(150,110,20,${0.04 * rnd(21 + i)})`; c.fillRect(rnd(i * 3.1) * w, rnd(i * 7.7) * h, 2, 1); }
  c.fillStyle = "rgba(160,120,20,0.12)"; c.fillRect(0, 0, w, 110);   // the glue strip
  tx(c, "+$68", w / 2, 400, F(800, 270), NAVY, "center");
  tx(c, "A MONTH", w / 2, 590, F(800, 124), NAVY, "center", 3);
});
// the envelope it came in (window envelope, real print)
export const envTex = () => canvasTex("i1eq_env", 1400, 640, (c, w, h) => {
  paper(c, w, h, "#EFEDE6", 33);
  house(c, 50, 40, 70, BLUE); tx(c, "Home Loan Servicing", 140, 76, F(800, 34), NAVY); tx(c, "P.O. Box 4100  Springfield, OH 45501", 140, 112, F(500, 24), MUTE);
  c.strokeStyle = "rgba(11,31,58,0.6)"; c.lineWidth = 3; c.strokeRect(w - 230, 40, 180, 150);
  tx(c, "PRESORTED", w - 140, 92, F(700, 22), INK, "center"); tx(c, "FIRST-CLASS MAIL", w - 140, 122, F(700, 20), INK, "center"); tx(c, "U.S. POSTAGE PAID", w - 140, 152, F(700, 20), INK, "center");
  c.fillStyle = "rgba(255,255,255,0.65)"; rr(c, 130, 300, 640, 220, 14); c.fill(); c.strokeStyle = "rgba(0,0,0,0.12)"; c.lineWidth = 2; rr(c, 130, 300, 640, 220, 14); c.stroke();
  tx(c, "ALEX MORGAN", 170, 370, F(600, 30), INK); tx(c, "1428 MAPLE AVENUE", 170, 412, F(600, 30), INK); tx(c, "SPRINGFIELD, OH 45501", 170, 454, F(600, 30), INK);
  tx(c, "IMPORTANT ACCOUNT INFORMATION ENCLOSED", 840, 560, F(800, 26), NAVY);
});
