// @ts-nocheck
// ★ V47 rev 2 builder I1 — THE LAPTOP'S SCREENS (office 809–945). Every word on these canvases is real, readable text laid out like the real
//   thing (Timur: "actual words, actual buttons … no gray lines … really really more detail"). Sample values only (a sample score 742, sample
//   factors); no brand but a generic credit-monitoring site. All drawn through kit.canvasTex (font-race safe), cached per key; the animated
//   parts (the score count, the gauge marker, the chart line, the factor bars, the cursor) are separate small layers driven by f in the TSX.
import { canvasTex } from "./kit";
import { BODY } from "./fonts3d";
import { drawCode, BG as CODE_BG } from "./shared_code47";

// the display: 16:10, 2560 × 1600 canvas px
export const DW = 2560, DH = 1600;
const NAVY = "#0B1F3A", INK = "#1A2433", MUTE = "#5D6B80", LINE = "#E1E6EE", BLUE = "#1F5FB8", BG = "#F3F5F9";
const F = (wt, px) => `${wt} ${px}px ${BODY}`;
export const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
export const tx = (c, s, x, y, font, color, align = "left") => { c.font = font; c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic"; c.fillText(s, x, y); };
const card = (c, x, y, w, h) => { c.save(); c.shadowColor = "rgba(20,35,60,0.10)"; c.shadowBlur = 24; c.shadowOffsetY = 6; c.fillStyle = "#FFFFFF"; rr(c, x, y, w, h, 22); c.fill(); c.restore(); c.strokeStyle = LINE; c.lineWidth = 2; rr(c, x, y, w, h, 22); c.stroke(); };
const btn = (c, x, y, w, h, label, primary) => {
  if (primary) { c.fillStyle = BLUE; rr(c, x, y, w, h, h / 2); c.fill(); tx(c, label, x + w / 2, y + h * 0.64, F(700, h * 0.4), "#FFFFFF", "center"); }
  else { c.fillStyle = "#FFFFFF"; rr(c, x, y, w, h, h / 2); c.fill(); c.strokeStyle = BLUE; c.lineWidth = 3; rr(c, x, y, w, h, h / 2); c.stroke(); tx(c, label, x + w / 2, y + h * 0.64, F(700, h * 0.4), BLUE, "center"); }
};

// ── layout (display px) — shared with the TSX overlays ─────────────────────────────────────────────────────────────────────────
export const L = {
  chrome: 112, header: 212,
  score: { x: 150, y: 400, w: 1120, h: 880 },              // the score card
  gauge: { cx: 710, cy: 900, r: 330, w: 46 },              // the gauge arc (centre, radius, band width), 300 at the left, 850 at the right
  num: { cx: 710, cy: 860 },                               // the big number's baseline centre
  chart: { x: 1310, y: 400, w: 1100, h: 470 },             // the score-history card
  plot: { x0: 1420, x1: 2350, y0: 520, y1: 800 },          // the chart plot area
  factors: { x: 1310, y: 900, w: 1100, h: 560 },
  bar: { x0: 2010, x1: 2330, h: 14 },                      // the factor bars (one per row)
  rows: [1030, 1110, 1190, 1270, 1350],                    // factor row baselines
  link: { x: 340, y: 1176, w: 740, h: 78 },                // "How is my score calculated?" — the cursor clicks it on "isn't"
};
export const SCORE = 742, HIST = [718, 721, 719, 726, 724, 729, 731, 728, 733, 736, 738, 742];
export const FACT = [0.98, 0.88, 0.62, 0.7, 0.76];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const gaugeAng = (s) => Math.PI + ((s - 300) / 550) * Math.PI;   // canvas angle: 300 → π (left), 850 → 2π (right)
export const plotXY = (i, v) => [L.plot.x0 + (i / 11) * (L.plot.x1 - L.plot.x0), L.plot.y1 - ((v - 700) / 60) * (L.plot.y1 - L.plot.y0)];

// a small line icon set (stroked, 2-colour)
const icon = (c, kind, x, y, s, col) => {
  c.save(); c.translate(x, y); c.scale(s / 24, s / 24); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 2; c.lineCap = "round"; c.lineJoin = "round";
  c.beginPath();
  if (kind === "bell") { c.moveTo(6, 17); c.lineTo(6, 11); c.bezierCurveTo(6, 7, 8.5, 5, 12, 5); c.bezierCurveTo(15.5, 5, 18, 7, 18, 11); c.lineTo(18, 17); c.lineTo(20, 19); c.lineTo(4, 19); c.closePath(); c.stroke(); c.beginPath(); c.arc(12, 21, 2, 0, Math.PI); c.stroke(); }
  if (kind === "check") { c.arc(12, 12, 9, 0, 7); c.stroke(); c.beginPath(); c.moveTo(8, 12.5); c.lineTo(11, 15.5); c.lineTo(16.5, 9); c.stroke(); }
  if (kind === "card") { rr(c, 3, 6, 18, 13, 2); c.stroke(); c.beginPath(); c.moveTo(3, 10); c.lineTo(21, 10); c.stroke(); }
  if (kind === "clock") { c.arc(12, 12, 9, 0, 7); c.stroke(); c.beginPath(); c.moveTo(12, 7); c.lineTo(12, 12); c.lineTo(15.5, 14); c.stroke(); }
  if (kind === "search") { c.arc(10.5, 10.5, 6.5, 0, 7); c.stroke(); c.beginPath(); c.moveTo(15.5, 15.5); c.lineTo(20, 20); c.stroke(); }
  if (kind === "stack") { c.moveTo(4, 8); c.lineTo(12, 4); c.lineTo(20, 8); c.lineTo(12, 12); c.closePath(); c.stroke(); c.beginPath(); c.moveTo(4, 12); c.lineTo(12, 16); c.lineTo(20, 12); c.moveTo(4, 16); c.lineTo(12, 20); c.lineTo(20, 16); c.stroke(); }
  if (kind === "lock") { rr(c, 5, 11, 14, 10, 2); c.stroke(); c.beginPath(); c.moveTo(8, 11); c.lineTo(8, 8); c.arc(12, 8, 4, Math.PI, 0); c.lineTo(16, 11); c.stroke(); }
  if (kind === "home") { c.moveTo(4, 11); c.lineTo(12, 4); c.lineTo(20, 11); c.moveTo(6, 10); c.lineTo(6, 20); c.lineTo(18, 20); c.lineTo(18, 10); c.stroke(); }
  if (kind === "gauge") { c.arc(12, 15, 8, Math.PI, 0); c.stroke(); c.beginPath(); c.moveTo(12, 15); c.lineTo(16, 10); c.stroke(); }
  if (kind === "info") { c.arc(12, 12, 9, 0, 7); c.stroke(); c.beginPath(); c.moveTo(12, 11); c.lineTo(12, 16.5); c.stroke(); c.beginPath(); c.arc(12, 7.6, 1.2, 0, 7); c.fill(); }
  c.restore();
};

/** the browser + the credit-monitoring dashboard (static parts) */
export const siteTex = () => canvasTex("i1eq_site3", DW, DH, (c, w, h) => {
  c.fillStyle = BG; c.fillRect(0, 0, w, h);
  // ── browser chrome: tab strip (two tabs + new tab), window controls, toolbar, address bar with the padlock
  c.fillStyle = "#DADFE7"; c.fillRect(0, 0, w, 56); c.fillStyle = "#F7F8FA"; c.fillRect(0, 56, w, 56);
  [["#EC6A5E", 0], ["#F4BF4F", 1], ["#61C554", 2]].forEach(([col, i]) => { c.fillStyle = col; c.beginPath(); c.arc(34 + i * 30, 28, 9, 0, 7); c.fill(); });
  c.fillStyle = "#F7F8FA"; rr(c, 140, 8, 470, 56, 12); c.fill();
  c.fillStyle = BLUE; rr(c, 162, 22, 26, 26, 6); c.fill(); icon(c, "gauge", 163, 22, 24, "#FFFFFF");
  tx(c, "CreditMonitor — Dashboard", 202, 44, F(600, 22), INK); tx(c, "×", 586, 44, F(500, 24), MUTE, "center");
  tx(c, "Inbox (3)", 660, 44, F(500, 22), MUTE); tx(c, "×", 820, 44, F(500, 24), MUTE, "center"); tx(c, "+", 866, 44, F(500, 30), MUTE, "center");
  tx(c, "‹", 40, 96, F(400, 40), MUTE, "center"); tx(c, "›", 84, 96, F(400, 40), "#AAB3C0", "center"); tx(c, "↻", 130, 96, F(500, 30), MUTE, "center");
  c.fillStyle = "#ECEFF3"; rr(c, 180, 66, 1900, 38, 19); c.fill();
  icon(c, "lock", 200, 73, 22, "#3F8F4E");
  tx(c, "creditmonitor.app/dashboard", 234, 93, F(500, 22), INK);
  tx(c, "☆", 2050, 94, F(500, 26), MUTE, "center");
  c.fillStyle = "#B7C3D4"; c.beginPath(); c.arc(2140, 85, 16, 0, 7); c.fill(); tx(c, "A", 2140, 93, F(700, 18), "#FFFFFF", "center");
  tx(c, "⋮", 2200, 96, F(700, 28), MUTE, "center");
  c.fillStyle = LINE; c.fillRect(0, 111, w, 2);
  // ── site header: logo, nav, alerts, account
  c.fillStyle = NAVY; c.fillRect(0, L.chrome, w, L.header - L.chrome);
  c.fillStyle = "#2F7BE0"; rr(c, 60, 134, 56, 56, 14); c.fill(); icon(c, "gauge", 66, 136, 44, "#FFFFFF");
  tx(c, "CreditMonitor", 134, 178, F(800, 40), "#FFFFFF");
  const nav = ["Dashboard", "Credit report", "Alerts", "Accounts", "Score simulator", "Help"]; let nx = 560;
  nav.forEach((n, i) => { tx(c, n, nx, 172, F(i ? 500 : 700, 28), i ? "rgba(255,255,255,0.78)" : "#FFFFFF"); const ww = c.measureText(n).width; if (!i) { c.fillStyle = "#4C9BFF"; c.fillRect(nx, 204, ww, 6); } if (n === "Alerts") { c.fillStyle = "#E5484D"; c.beginPath(); c.arc(nx + ww + 20, 158, 14, 0, 7); c.fill(); tx(c, "2", nx + ww + 20, 166, F(700, 18), "#FFFFFF", "center"); } nx += ww + 74; });
  icon(c, "bell", 2190, 146, 36, "#FFFFFF");
  c.fillStyle = "#4C9BFF"; c.beginPath(); c.arc(2290, 164, 26, 0, 7); c.fill(); tx(c, "AM", 2290, 173, F(700, 22), "#FFFFFF", "center");
  tx(c, "Sign out", 2340, 172, F(600, 24), "rgba(255,255,255,0.85)");
  // ── greeting row
  tx(c, "Good evening, Alex", 150, 300, F(800, 52), NAVY);
  tx(c, "Here is your credit overview. Your report was last checked today.", 150, 350, F(500, 28), MUTE);
  c.fillStyle = "#E7F3EA"; rr(c, 1880, 266, 530, 62, 31); c.fill(); icon(c, "check", 1904, 281, 32, "#2E8B4A"); tx(c, "Monitoring is on", 1948, 308, F(700, 26), "#2E7D46");
  // ── the score card (the number, the marker and the trend line are overlays)
  const S = L.score; card(c, S.x, S.y, S.w, S.h);
  tx(c, "Your credit score", S.x + 50, S.y + 80, F(800, 44), NAVY);
  tx(c, "Updated today. Next update in 30 days.", S.x + 50, S.y + 126, F(500, 26), MUTE);
  icon(c, "info", S.x + S.w - 90, S.y + 46, 40, MUTE);
  const G = L.gauge, bands = [[300, 579, "#D9534F", "Poor"], [580, 669, "#F0A24B", "Fair"], [670, 739, "#E9CF45", "Good"], [740, 799, "#7CC26B", "Very good"], [800, 850, "#2F9E5B", "Excellent"]];
  c.lineWidth = G.w; c.lineCap = "butt";
  bands.forEach(([a, b, col], i) => { c.strokeStyle = col; c.beginPath(); c.arc(G.cx, G.cy, G.r, gaugeAng(a) + (i ? 0.012 : 0), gaugeAng(b + 1) - (i < 4 ? 0.012 : 0)); c.stroke(); });
  // ticks and band labels outside the arc
  for (let s = 300; s <= 850; s += 25) { const a = gaugeAng(s), r0 = G.r + G.w / 2 + 10, r1 = r0 + (s % 50 ? 12 : 22); c.strokeStyle = "#B3BDCB"; c.lineWidth = 3; c.beginPath(); c.moveTo(G.cx + r0 * Math.cos(a), G.cy + r0 * Math.sin(a)); c.lineTo(G.cx + r1 * Math.cos(a), G.cy + r1 * Math.sin(a)); c.stroke(); }
  tx(c, "300", G.cx - G.r, G.cy + 62, F(700, 28), MUTE, "center"); tx(c, "850", G.cx + G.r, G.cy + 62, F(700, 28), MUTE, "center");
  bands.forEach(([a, b, col, name]) => { const m = gaugeAng((a + b) / 2), r = G.r + G.w / 2 + 62; c.save(); c.translate(G.cx + r * Math.cos(m), G.cy + r * Math.sin(m)); c.rotate(m + Math.PI / 2); tx(c, name, 0, 8, F(600, 22), "#7A8799", "center"); c.restore(); });
  // the link the cursor clicks, the two buttons
  const K = L.link; c.fillStyle = "#EEF4FD"; rr(c, K.x, K.y, K.w, K.h, 16); c.fill(); icon(c, "info", K.x + 24, K.y + 19, 40, BLUE);
  tx(c, "How is my score calculated?", K.x + 84, K.y + 51, F(700, 32), BLUE); tx(c, "›", K.x + K.w - 36, K.y + 54, F(700, 40), BLUE, "center");
  // ── the score-history card: axes, grid, labels (the line is an overlay)
  const C = L.chart, P = L.plot; card(c, C.x, C.y, C.w, C.h);
  tx(c, "Score history", C.x + 44, C.y + 70, F(800, 38), NAVY); tx(c, "Last 12 months", C.x + C.w - 44, C.y + 70, F(600, 26), MUTE, "right");
  for (let v = 700; v <= 760; v += 20) { const y = plotXY(0, v)[1]; c.fillStyle = "#E8ECF2"; c.fillRect(P.x0, y - 1, P.x1 - P.x0, 2); tx(c, String(v), P.x0 - 22, y + 9, F(600, 24), "#8592A5", "right"); }
  MONTHS.forEach((m, i) => tx(c, m, plotXY(i, 700)[0], P.y1 + 46, F(600, 22), "#8592A5", "center"));
  // ── the factors card
  const Q = L.factors; card(c, Q.x, Q.y, Q.w, Q.h);
  tx(c, "What's affecting your score", Q.x + 44, Q.y + 68, F(800, 36), NAVY);
  const rows = [["check", "Payment history", "100% on time", "Excellent", "#2F9E5B"], ["card", "Credit card use", "12% of limits", "Very good", "#5DAA4F"], ["clock", "Length of credit history", "8 yrs 4 mos", "Good", "#B3A12E"],
    ["search", "Hard inquiries", "2 in 24 months", "Fair", "#D08A2E"], ["stack", "Total accounts", "11 open", "Good", "#B3A12E"]];
  rows.forEach(([ic, a, b, st, col], i) => {
    const y = L.rows[i];
    if (i) { c.fillStyle = "#EEF1F5"; c.fillRect(Q.x + 40, y - 56, Q.w - 80, 2); }
    icon(c, ic, Q.x + 44, y - 34, 40, "#5D6B80");
    tx(c, a, Q.x + 104, y - 6, F(700, 28), INK); tx(c, b, Q.x + 104, y + 24, F(500, 22), MUTE);
    c.fillStyle = col + "22"; rr(c, Q.x + 540, y - 36, 170, 44, 22); c.fill(); tx(c, st, Q.x + 625, y - 6, F(700, 22), col, "center");
    c.fillStyle = "#EAEEF3"; rr(c, L.bar.x0, y - 18, L.bar.x1 - L.bar.x0, L.bar.h, 7); c.fill();
  });
  // ── footer small print (real text)
  tx(c, "Scores shown are an example for this demonstration. Lenders may use different scores and models than the one you see here.", 150, 1530, F(500, 22), "#8592A5");
  tx(c, "Privacy   Terms   Security   Contact us", 2410, 1530, F(600, 22), "#8592A5", "right");
});
/** the big number (one canvas per integer value passed through) and its rating word */
const rating = (s) => (s < 580 ? ["Poor", "#D9534F"] : s < 670 ? ["Fair", "#D08A2E"] : s < 740 ? ["Good", "#B3A12E"] : s < 800 ? ["Very good", "#3E9A4E"] : ["Excellent", "#2F9E5B"]);
export const NUM_W = 420, NUM_H = 270;   // sized to sit INSIDE the gauge arc (it never covers the band ends)
export const numTex = (s) => canvasTex("i1eq_num2_" + s, NUM_W, NUM_H, (c, w, h) => {
  c.fillStyle = "#FFFFFF"; c.fillRect(0, 0, w, h);
  tx(c, String(s), w / 2, 140, F(800, 190), NAVY, "center");
  const [word, col] = rating(s); tx(c, word, w / 2, 206, F(800, 44), col, "center");
  if (s === SCORE) { tx(c, "▲ 4 pts since last month", w / 2, 252, F(600, 26), "#2E7D46", "center"); }
});
/** the gauge's marker: a white disc with a navy ring */
export const markerTex = () => canvasTex("i1eq_marker", 128, 128, (c, w, h) => {
  c.fillStyle = "rgba(11,31,58,0.25)"; c.beginPath(); c.arc(64, 68, 50, 0, 7); c.fill();
  c.fillStyle = "#FFFFFF"; c.beginPath(); c.arc(64, 64, 46, 0, 7); c.fill(); c.lineWidth = 14; c.strokeStyle = NAVY; c.beginPath(); c.arc(64, 64, 34, 0, 7); c.stroke();
});
/** the history line + its area fill + point dots, drawn fully; the overlay reveals it left to right (UV clip) */
export const lineTex = () => canvasTex("i1eq_line", 1024, 400, (c, w, h) => {
  const P = L.plot, sx = w / (P.x1 - P.x0 + 40), sy = h / (P.y1 - P.y0 + 40), X = (x) => (x - P.x0 + 20) * sx, Y = (y) => (y - P.y0 + 20) * sy;
  c.clearRect(0, 0, w, h);
  const pts = HIST.map((v, i) => plotXY(i, v));
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(47,123,224,0.30)"); g.addColorStop(1, "rgba(47,123,224,0.0)");
  c.fillStyle = g; c.beginPath(); c.moveTo(X(pts[0][0]), Y(P.y1)); pts.forEach(([x, y]) => c.lineTo(X(x), Y(y))); c.lineTo(X(pts[11][0]), Y(P.y1)); c.closePath(); c.fill();
  c.strokeStyle = "#2F7BE0"; c.lineWidth = 5; c.lineJoin = "round"; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(X(x), Y(y)) : c.moveTo(X(x), Y(y)))); c.stroke();
  pts.forEach(([x, y], i) => { c.fillStyle = "#FFFFFF"; c.beginPath(); c.arc(X(x), Y(y), i === 11 ? 10 : 6, 0, 7); c.fill(); c.lineWidth = 4; c.strokeStyle = "#2F7BE0"; c.stroke(); });
});
/** the tooltip on the last point */
export const tipTex = () => canvasTex("i1eq_tip", 300, 120, (c, w, h) => {
  c.fillStyle = NAVY; rr(c, 4, 4, w - 8, h - 30, 14); c.fill(); c.beginPath(); c.moveTo(w / 2 - 14, h - 27); c.lineTo(w / 2, h - 6); c.lineTo(w / 2 + 14, h - 27); c.fill();
  tx(c, "Dec  742", w / 2, 60, F(800, 36), "#FFFFFF", "center");
});
/** one factor bar fill (its colour), revealed by scale */
export const barTex = (col) => canvasTex("i1eq_bar_" + col, 256, 16, (c, w, h) => { c.fillStyle = col; rr(c, 0, 0, w, h, 8); c.fill(); });
export const BAR_COLS = ["#2F9E5B", "#5DAA4F", "#B3A12E", "#D08A2E", "#B3A12E"];
/** the macOS-style arrow pointer (black with a white outline) */
export const cursorTex = () => canvasTex("i1eq_cursor", 128, 192, (c, w, h) => {
  c.save(); c.scale(5.2, 5.2); c.translate(2, 2);
  c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 24); c.lineTo(6, 18.5); c.lineTo(9.8, 27); c.lineTo(13.6, 25.4); c.lineTo(9.9, 17.2); c.lineTo(17.5, 17.2); c.closePath();
  c.fillStyle = "#FFFFFF"; c.fill(); c.lineWidth = 2.4; c.strokeStyle = "#FFFFFF"; c.stroke();
  c.beginPath(); c.moveTo(1.4, 3.4); c.lineTo(1.4, 20.6); c.lineTo(6.4, 16); c.lineTo(10.4, 25.2); c.lineTo(12, 24.5); c.lineTo(8, 15.6); c.lineTo(14.3, 15.6); c.closePath(); c.fillStyle = "#111318"; c.fill();
  c.restore();
});

// ── the code editor (opens over the site on "isn't") ─────────────────────────────────────────────────────────────────────────────
// The editor fills the display. Its CODE COLUMN is a 9:16 portrait band in the middle drawn with the SHARED drawCode (its own canvas, 1215 ×
// 2160 so the final full-frame push stays sharp); the chrome around it (title bar, explorer, outline, status bar) is this canvas.
export const COL = { x0: 0, x1: 0, y0: 0, y1: 1560 };
COL.x1 = DW / 2 + (COL.y1 - COL.y0) * 9 / 16 / 2; COL.x0 = DW / 2 - (COL.y1 - COL.y0) * 9 / 16 / 2;   // 841 … 1719
export const CODE_W = 1215, CODE_H = 2160;
const TITLE = Math.round(86 * (CODE_W / 2048) * ((COL.y1 - COL.y0) / CODE_H));   // drawCode's title bar height in display px
export const editorTex = () => canvasTex("i1eq_editor2", DW, DH, (c, w, h) => {
  const mono = (wt, px) => `${wt} ${px}px "DejaVu Sans Mono", "Liberation Mono", monospace`;
  c.fillStyle = CODE_BG; c.fillRect(0, 0, w, h);
  // title bar (same colour as drawCode's) with window controls and the project name on the right
  c.fillStyle = "#16233A"; c.fillRect(0, 0, w, TITLE);
  [["#EC6A5E", 0], ["#F4BF4F", 1], ["#61C554", 2]].forEach(([col, i]) => { c.fillStyle = col; c.beginPath(); c.arc(26 + i * 26, TITLE / 2, 8, 0, 7); c.fill(); });
  tx(c, "scoring-service", w - 40, TITLE * 0.7, mono(500, 20), "#AFC0D8", "right");
  // activity bar + explorer (left)
  c.fillStyle = "#0A1220"; c.fillRect(0, TITLE, 76, COL.y1 - TITLE);
  ["stack", "search", "info", "lock"].forEach((k, i) => icon(c, k, 20, TITLE + 30 + i * 80, 36, i ? "#5C6F8C" : "#C9D6EA"));
  c.fillStyle = "#101C2E"; c.fillRect(76, TITLE, 560, COL.y1 - TITLE);
  tx(c, "EXPLORER", 104, TITLE + 46, F(700, 20), "#8FA3C0");
  const tree = [["▾ SCORING-SERVICE", 0, "#C9D6EA", 700], ["▾ src", 1, "#AFC0D8", 500], ["__init__.py", 2, "#AFC0D8", 500], ["score_model.py", 2, "#FFFFFF", 700], ["weights.py", 2, "#AFC0D8", 500],
    ["penalties.py", 2, "#AFC0D8", 500], ["inquiries.py", 2, "#AFC0D8", 500], ["report_loader.py", 2, "#AFC0D8", 500], ["▸ tests", 1, "#AFC0D8", 500], ["▸ config", 1, "#AFC0D8", 500],
    ["README.md", 1, "#AFC0D8", 500], ["requirements.txt", 1, "#AFC0D8", 500], ["setup.cfg", 1, "#AFC0D8", 500]];
  tree.forEach(([s, d, col, wt], i) => { const y = TITLE + 110 + i * 50; if (s === "score_model.py") { c.fillStyle = "#1E3354"; c.fillRect(76, y - 34, 560, 48); } tx(c, s, 110 + d * 30, y, mono(wt, 24), col); });
  tx(c, "OUTLINE", 104, TITLE + 860, F(700, 20), "#8FA3C0");
  ["ƒ credit_score(report)", "ƒ weight(account)", "ƒ penalty(report)", "ƒ clamp(value, lo, hi)", "  BASE_SCORE", "  LIMIT"].forEach((s, i) => tx(c, s, 110, TITLE + 920 + i * 48, mono(500, 22), i < 4 ? "#FFD27A" : "#9FE3B5"));
  // the open tab and the breadcrumbs above the right-hand pane; the right pane: the test results
  c.fillStyle = "#101C2E"; c.fillRect(COL.x1 + 60, TITLE, w - COL.x1 - 60, COL.y1 - TITLE);
  tx(c, "TEST RESULTS", COL.x1 + 92, TITLE + 46, F(700, 20), "#8FA3C0");
  const tests = [["✓", "test_base_score", "#9FE3B5"], ["✓", "test_weights_sum", "#9FE3B5"], ["✓", "test_clamp_range", "#9FE3B5"], ["✓", "test_penalty_none", "#9FE3B5"], ["!", "test_inquiry_limit", "#FF8A8A"], ["✓", "test_report_loader", "#9FE3B5"]];
  tests.forEach(([m, s, col], i) => { const y = TITLE + 110 + i * 52; tx(c, m, COL.x1 + 96, y, mono(700, 24), col); tx(c, s, COL.x1 + 136, y, mono(500, 22), "#C9D6EA"); });
  tx(c, "5 passed, 1 warning", COL.x1 + 92, TITLE + 460, mono(600, 22), "#AFC0D8");
  // status bar
  c.fillStyle = "#1F5FB8"; c.fillRect(0, COL.y1, w, h - COL.y1);
  tx(c, "⎇ main", 24, COL.y1 + 29, mono(600, 20), "#FFFFFF"); tx(c, "Python 3.11", 200, COL.y1 + 29, mono(500, 20), "#FFFFFF");
  tx(c, "Ln 45, Col 28    Spaces: 4    UTF-8    LF", w - 30, COL.y1 + 29, mono(500, 20), "#FFFFFF", "right");
});
/** the code column (the SHARED code, drawn with drawCode) */
export const codeTex = (edit = 0) => canvasTex("i1eq_code_" + edit, CODE_W, CODE_H, (c, w, h) => drawCode(c, w, h, edit, false));
