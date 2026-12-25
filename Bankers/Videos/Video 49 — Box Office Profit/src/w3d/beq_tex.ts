// @ts-nocheck
// ★ V47 rev 2 builder B — every printed surface of THE LENDER'S BRANCH (canvasTex: the font-race guard; per-frame states quantised in the
//   key). Real words everywhere (Timur: "actual words, actual buttons … no like just lines"): the lender's loan-origination app with the
//   EQUIFAX credit report panel and a score LINE chart, the keyboard legends, the desk-phone keypad, a loan application form, the
//   opposite building's shop signs. Sample values only (score 742 → 717, a sample application number); no fact figures.
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";

const NAVY = "#0B1F3A", BLUE = "#005DC8", RED = "#D7263D", EQ_RED = "#C8102E";
const F = (w, px) => `${w} ${px}px ${BODY}`;
const ls = (c, px) => { if ("letterSpacing" in c) c.letterSpacing = px + "px"; };
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
const txt = (c, s, x, y, font, col, align = "left") => { c.font = font; c.fillStyle = col; c.textAlign = align; c.textBaseline = "middle"; c.fillText(s, x, y); };

// ── THE LENDER APP (2560 × 1440 on a 32" 16:9 monitor). q (0..1, 12 steps) = the wrong score arriving on "wrong" ─────────────────
const HIST = [728, 731, 735, 738, 740, 742];               // Nov … Apr sample history
const MONTHS = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"];
export const lenderScreen = (q) => canvasTex(`beq_scr_${q}`, 2560, 1440, (c, w, h) => {
  const red = q > 0;
  const score = Math.round(742 - 25 * q);
  // page
  c.fillStyle = "#EEF2F7"; c.fillRect(0, 0, w, h);
  // top bar
  c.fillStyle = NAVY; c.fillRect(0, 0, w, 104);
  // the lender's mark: a little bank building (pediment + 4 columns + base)
  c.fillStyle = "#FFFFFF"; c.beginPath(); c.moveTo(40, 40); c.lineTo(76, 18); c.lineTo(112, 40); c.closePath(); c.fill();
  for (let i = 0; i < 4; i++) c.fillRect(46 + i * 18, 46, 9, 34);
  c.fillRect(40, 82, 72, 8);
  txt(c, "Harbor Point Bank", 132, 44, F(800, 36), "#FFFFFF");
  txt(c, "Loan Origination", 132, 80, F(500, 24), "#9FB4D3");
  const nav = ["Dashboard", "Applications", "Pipeline", "Reports"];
  let nx = 520; nav.forEach((n, i) => { txt(c, n, nx, 54, F(i === 1 ? 700 : 500, 30), i === 1 ? "#FFFFFF" : "#B5C4DA"); if (i === 1) { c.fillStyle = "#4C9BFF"; c.fillRect(nx, 96, c.measureText(n).width, 8); } nx += c.measureText(n).width + 64; });
  c.fillStyle = "#1C3557"; rr(c, 1500, 28, 560, 52, 26); c.fill();
  txt(c, "Search applications, customers…", 1560, 55, F(500, 26), "#8FA3C0");
  c.strokeStyle = "#8FA3C0"; c.lineWidth = 4; c.beginPath(); c.arc(1530, 52, 11, 0, 7); c.stroke(); c.beginPath(); c.moveTo(1538, 60); c.lineTo(1546, 68); c.stroke();
  // bell
  c.fillStyle = "#D6E0EE"; c.beginPath(); c.arc(2120, 50, 16, Math.PI, 0); c.lineTo(2140, 66); c.lineTo(2100, 66); c.closePath(); c.fill(); c.beginPath(); c.arc(2120, 70, 5, 0, 7); c.fill();
  c.fillStyle = red ? RED : "#4C9BFF"; c.beginPath(); c.arc(2134, 36, 9, 0, 7); c.fill();
  c.fillStyle = "#3A6BB0"; c.beginPath(); c.arc(2200, 52, 28, 0, 7); c.fill(); txt(c, "KR", 2200, 53, F(700, 24), "#FFFFFF", "center");
  txt(c, "K. Reyes", 2244, 40, F(700, 24), "#FFFFFF"); txt(c, "Loan Officer", 2244, 68, F(500, 22), "#9FB4D3");
  // breadcrumb + title row
  txt(c, "Applications  /  LN-2022-04817  /  Credit", 48, 150, F(500, 26), "#62728A");
  txt(c, "Jordan A. Miller", 48, 210, F(800, 52), NAVY);
  c.fillStyle = "#FFF1D6"; rr(c, 470, 186, 190, 46, 23); c.fill(); txt(c, "In review", 565, 210, F(700, 24), "#9A6400", "center");
  txt(c, "Auto loan   |   60 months   |   Branch 014", 690, 210, F(500, 28), "#4A5A70");
  // tabs
  const tabs = ["Summary", "Applicant", "Credit", "Income", "Documents", "Decision"];
  let tx = 48; tabs.forEach((n) => { const on = n === "Credit"; txt(c, n, tx, 290, F(on ? 700 : 500, 30), on ? BLUE : "#5A6A80"); const tw = c.measureText(n).width; if (on) { c.fillStyle = BLUE; c.fillRect(tx, 314, tw, 6); } tx += tw + 56; });
  c.fillStyle = "#D5DDE8"; c.fillRect(0, 320, w, 2);

  // left column: applicant card
  const card = (x, y, cw, ch) => { c.fillStyle = "rgba(11,31,58,0.06)"; rr(c, x + 3, y + 5, cw, ch, 18); c.fill(); c.fillStyle = "#FFFFFF"; rr(c, x, y, cw, ch, 18); c.fill(); c.strokeStyle = "#DCE3EC"; c.lineWidth = 2; rr(c, x, y, cw, ch, 18); c.stroke(); };
  card(40, 350, 720, 640);
  txt(c, "Applicant", 76, 400, F(800, 34), NAVY);
  const rows = [["Application no.", "LN-2022-04817"], ["Product", "Auto loan"], ["Term", "60 months"], ["Submitted", "Apr 4, 2022"], ["Date of birth", "••/••/1986"], ["Employment", "Verified"], ["Income", "Verified"], ["Identity check", "Passed"]];
  rows.forEach(([k, v], i) => {
    const y = 470 + i * 62;
    txt(c, k, 76, y, F(500, 27), "#6A7A90"); const ok = v === "Verified" || v === "Passed";
    txt(c, v, 724, y, F(700, 28), ok ? "#1E7F4F" : NAVY, "right");
    if (ok) { c.strokeStyle = "#1E7F4F"; c.lineWidth = 5; c.beginPath(); const vw = c.measureText(v).width; c.moveTo(724 - vw - 40, y); c.lineTo(724 - vw - 30, y + 10); c.lineTo(724 - vw - 14, y - 10); c.stroke(); }
    if (i < rows.length - 1) { c.fillStyle = "#EDF1F6"; c.fillRect(76, y + 31, 648, 2); }
  });
  card(40, 1010, 720, 390);
  txt(c, "Documents", 76, 1060, F(800, 34), NAVY);
  ["Pay stub — March.pdf", "Driver's license.jpg", "Bank statement.pdf", "Signed application.pdf"].forEach((d, i) => {
    const y = 1125 + i * 66;
    c.fillStyle = "#E8EFF9"; rr(c, 76, y - 24, 40, 48, 6); c.fill(); c.fillStyle = BLUE; c.fillRect(84, y - 8, 24, 4); c.fillRect(84, y + 2, 18, 4);
    txt(c, d, 134, y, F(500, 28), "#26364C"); txt(c, "View", 724, y, F(700, 26), BLUE, "right");
  });

  // right: the credit report panel
  card(790, 350, 1730, 1050);
  txt(c, "EQUIFAX", 830, 410, F(800, 46), EQ_RED); ls(c, 0);
  txt(c, "Credit report", 1068, 412, F(700, 34), NAVY);
  txt(c, "Pulled Apr 5, 2022  10:42 AM    |    Report ID EFX-7Q2-55810", 2480, 412, F(500, 25), "#6A7A90", "right");
  c.fillStyle = "#EDF1F6"; c.fillRect(830, 450, 1650, 2);
  // alert banner (slides in with q)
  if (red) {
    const a = Math.min(1, q * 2.2);
    c.globalAlpha = a; c.fillStyle = "#FDE8EA"; rr(c, 830, 470, 1650, 74, 12); c.fill(); c.fillStyle = RED; c.fillRect(830, 470, 10, 74);
    c.beginPath(); c.moveTo(880, 525); c.lineTo(900, 489); c.lineTo(920, 525); c.closePath(); c.fill(); txt(c, "!", 900, 514, F(800, 24), "#FFFFFF", "center");
    txt(c, "Score changed since the last report  —  " + (742 - score) + " points", 942, 507, F(700, 30), "#A3162A");
    txt(c, "Review before decision", 2450, 507, F(700, 28), RED, "right"); c.globalAlpha = 1;
  }
  // the score block
  const sy = 640;
  txt(c, "Credit score", 830, sy + 20, F(600, 32), "#5A6A80");
  const scol = red ? RED : NAVY;
  txt(c, String(score), 826, sy + 160, F(800, 230), scol);
  txt(c, "of 850", 1200, sy + 205, F(500, 32), "#7A8AA0");
  const band = red ? ["Changed", "#FDE8EA", "#A3162A"] : ["Good", "#E3F4EA", "#1E7F4F"];
  c.fillStyle = band[1]; rr(c, 830, sy + 280, 200, 52, 26); c.fill(); txt(c, band[0], 930, sy + 306, F(700, 28), band[2], "center");
  // range bar 300..850
  const rx = 830, rw = 560, ry = sy + 390;
  const segs = [["#D7263D", 300, 580], ["#F08A24", 580, 670], ["#F2C230", 670, 740], ["#7CC36B", 740, 800], ["#1E9E5A", 800, 850]];
  segs.forEach(([col, a, b]) => { c.fillStyle = col; c.fillRect(rx + ((a - 300) / 550) * rw, ry, ((b - a) / 550) * rw - 3, 18); });
  const mx = rx + ((score - 300) / 550) * rw;
  c.fillStyle = scol; c.beginPath(); c.moveTo(mx, ry - 4); c.lineTo(mx - 13, ry - 26); c.lineTo(mx + 13, ry - 26); c.closePath(); c.fill();
  txt(c, "300", rx, ry + 44, F(500, 24), "#7A8AA0"); txt(c, "850", rx + rw, ry + 44, F(500, 24), "#7A8AA0", "right");
  // the LINE chart: score history
  const gx = 1470, gy = 630, gw = 990, gh = 380;
  txt(c, "Score history", gx, gy - 10, F(700, 30), NAVY);
  txt(c, "Last 6 months", gx + gw, gy - 10, F(500, 24), "#7A8AA0", "right");
  const y0 = gy + 40, ylo = 700, yhi = 760, Y = (v) => y0 + gh - ((v - ylo) / (yhi - ylo)) * gh, X = (i) => gx + 80 + i * ((gw - 110) / 5);
  for (let v = ylo; v <= yhi; v += 10) { c.fillStyle = "#E3E8EF"; c.fillRect(gx + 70, Y(v) - 1, gw - 70, 3); txt(c, String(v), gx + 52, Y(v), F(500, 22), "#8A99AD", "right"); }
  MONTHS.forEach((m, i) => txt(c, m, X(i), y0 + gh + 34, F(500, 24), "#6A7A90", "center"));
  const pts = HIST.map((v, i) => [X(i), Y(v)]); pts[5] = [X(5), Y(score)];
  // area fill
  const g = c.createLinearGradient(0, y0, 0, y0 + gh); g.addColorStop(0, "rgba(0,93,200,0.18)"); g.addColorStop(1, "rgba(0,93,200,0)");
  c.fillStyle = g; c.beginPath(); c.moveTo(pts[0][0], y0 + gh); pts.slice(0, 5).forEach((p) => c.lineTo(p[0], p[1])); c.lineTo(pts[4][0], y0 + gh); c.closePath(); c.fill();
  c.lineJoin = "round"; c.lineCap = "round";
  c.strokeStyle = BLUE; c.lineWidth = 7; c.beginPath(); pts.slice(0, 5).forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke();
  c.strokeStyle = red ? RED : BLUE; c.beginPath(); c.moveTo(pts[4][0], pts[4][1]); c.lineTo(pts[5][0], pts[5][1]); c.stroke();
  pts.forEach((p, i) => { c.fillStyle = "#FFFFFF"; c.beginPath(); c.arc(p[0], p[1], 12, 0, 7); c.fill(); c.strokeStyle = i === 5 && red ? RED : BLUE; c.lineWidth = 6; c.stroke(); });
  // the last point's label
  const lp = pts[5]; c.fillStyle = red ? RED : NAVY; rr(c, lp[0] - 62, lp[1] - 74, 124, 48, 10); c.fill(); txt(c, String(score), lp[0], lp[1] - 50, F(800, 28), "#FFFFFF", "center");
  // factors
  const fy = 1110;
  c.fillStyle = "#E3E8EF"; c.fillRect(830, fy - 44, 1650, 3);
  txt(c, "Key factors", 830, fy, F(700, 30), NAVY);
  const fac = [["Payment history", "On time", "#1E7F4F"], ["Credit utilization", "18%", NAVY], ["Length of history", "9 years", NAVY], ["Hard inquiries", "1", NAVY]];
  fac.forEach(([k, v, col], i) => { const x = 830 + i * 412; txt(c, k, x, fy + 56, F(500, 26), "#6A7A90"); txt(c, v, x, fy + 98, F(800, 34), col); });
  // buttons
  const by = 1320;
  const btn = (x, bw, label, fill, stroke, col) => { if (fill) { c.fillStyle = fill; rr(c, x, by - 34, bw, 68, 12); c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = 3; rr(c, x, by - 34, bw, 68, 12); c.stroke(); } txt(c, label, x + bw / 2, by + 1, F(700, 29), col, "center"); };
  btn(830, 250, "Approve", red ? "#9DB7DA" : BLUE, null, "#FFFFFF");
  btn(1100, 380, "Refer to underwriting", null, "#B9C6D8", NAVY);
  btn(1500, 220, "Decline", null, "#B9C6D8", NAVY);
  btn(2190, 290, "Re-pull report", red ? "#FDE8EA" : null, red ? RED : "#B9C6D8", red ? "#A3162A" : NAVY);
});

// ── keyboard: the layout (u = key pitch) and the legends sheet (transparent canvas laid over the key caps) ─────────────────────────
// rows: [label, width in u] — a full ANSI main block (15 u wide) with a half-height function row and an inverted-T arrow cluster
export const KB_ROWS = [
  [["esc", 1], ["", 0.5], ["F1", 1], ["F2", 1], ["F3", 1], ["F4", 1], ["", 0.25], ["F5", 1], ["F6", 1], ["F7", 1], ["F8", 1], ["", 0.25], ["F9", 1], ["F10", 1], ["F11", 1], ["F12", 1]],
  [["~|`", 1], ["!|1", 1], ["@|2", 1], ["#|3", 1], ["$|4", 1], ["%|5", 1], ["^|6", 1], ["&|7", 1], ["*|8", 1], ["(|9", 1], [")|0", 1], ["_|-", 1], ["+|=", 1], ["backspace", 2]],
  [["tab", 1.5], ["Q", 1], ["W", 1], ["E", 1], ["R", 1], ["T", 1], ["Y", 1], ["U", 1], ["I", 1], ["O", 1], ["P", 1], ["{|[", 1], ["}|]", 1], ["\\", 1.5]],
  [["caps lock", 1.75], ["A", 1], ["S", 1], ["D", 1], ["F", 1], ["G", 1], ["H", 1], ["J", 1], ["K", 1], ["L", 1], [":|;", 1], ["\"|'", 1], ["enter", 2.25]],
  [["shift", 2.25], ["Z", 1], ["X", 1], ["C", 1], ["V", 1], ["B", 1], ["N", 1], ["M", 1], ["<|,", 1], [">|.", 1], ["?|/", 1], ["shift", 2.75]],
  [["ctrl", 1.25], ["fn", 1], ["alt", 1.25], ["", 6], ["alt", 1.25], ["ctrl", 1.25], ["◀", 1], ["▲▼", 1], ["▶", 1]],
];
export const KB_ROWH = [0.6, 1, 1, 1, 1, 1];
export const kbLegends = () => canvasTex("beq_kb_leg", 2048, 760, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  const U = w / 15, totalU = KB_ROWH.reduce((a, b) => a + b, 0), V = h / totalU;
  let yU = 0;
  KB_ROWS.forEach((row, r) => {
    let xU = 0; const rh = KB_ROWH[r];
    row.forEach(([lab, wu]) => {
      const x = xU * U, y = yU * V, kw = wu * U, kh = rh * V;
      if (lab) {
        c.fillStyle = "rgba(226,232,240,0.95)"; c.textBaseline = "middle";
        if (lab.includes("|")) { const [a, b] = lab.split("|"); c.textAlign = "center"; c.font = F(600, 30); c.fillText(a, x + kw / 2, y + kh * 0.32); c.fillText(b, x + kw / 2, y + kh * 0.68); }
        else if (lab === "▲▼") { c.textAlign = "center"; c.font = F(600, 24); c.fillText("▲", x + kw / 2, y + kh * 0.27); c.fillText("▼", x + kw / 2, y + kh * 0.75); }
        else if (lab.length === 1 || /^F\d/.test(lab) || "◀▶".includes(lab)) { c.textAlign = "center"; c.font = F(600, lab.length === 1 ? 40 : 26); c.fillText(lab, x + kw / 2, y + kh / 2); }
        else { c.textAlign = "left"; c.font = F(500, 24); c.fillText(lab, x + 16, y + kh - 26); }
      }
      xU += wu;
    });
    yU += rh;
  });
});

// ── the desk phone: keypad face + small LCD ──────────────────────────────────────────────────────────────────────────────────
export const phoneFace = () => canvasTex("beq_phone", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#1D2026"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#9FB0A0"; rr(c, 300, 60, 640, 210, 14); c.fill();
  txt(c, "Line 1   Ext 2214", 330, 120, F(700, 40), "#1D2A20"); txt(c, "Apr 5   10:42 AM", 330, 190, F(500, 36), "#1D2A20");
  const keys = ["1", "2 ABC", "3 DEF", "4 GHI", "5 JKL", "6 MNO", "7 PQRS", "8 TUV", "9 WXYZ", "*", "0", "#"];
  keys.forEach((k, i) => {
    const x = 330 + (i % 3) * 210, y = 340 + Math.floor(i / 3) * 160;
    c.fillStyle = "#3A3F47"; rr(c, x, y, 180, 130, 22); c.fill(); c.fillStyle = "rgba(255,255,255,0.08)"; rr(c, x + 6, y + 6, 168, 30, 14); c.fill();
    const [a, b] = k.split(" "); txt(c, a, x + 90, y + (b ? 52 : 66), F(700, 52), "#E6EAF0", "center"); if (b) txt(c, b, x + 90, y + 100, F(600, 24), "#AEB6C2", "center");
  });
  ["Hold", "Transfer", "Conf", "Mute"].forEach((k, i) => { const y = 360 + i * 150; c.fillStyle = "#30353C"; rr(c, 40, y, 220, 110, 18); c.fill(); txt(c, k, 150, y + 56, F(600, 34), "#D3D9E2", "center"); });
});

// ── paper: a printed loan application (US Letter), real form text; and a credit-report printout ───────────────────────────────────
const paper = (c, w, h, seed) => {
  c.fillStyle = "#F7F6F2"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 6000; i++) { const a = 0.015 + 0.035 * rnd(i * 7.7 + seed); c.fillStyle = rnd(i * 3.3 + seed) > 0.5 ? `rgba(0,0,0,${a})` : `rgba(255,255,255,${a})`; c.fillRect(rnd(seed + i * 1.37) * w, rnd(seed * 3 + i * 2.11) * h, 2, 2); }
};
export const loanForm = () => canvasTex("beq_form", 1275, 1650, (c, w, h) => {
  paper(c, w, h, 3);
  c.fillStyle = NAVY; c.beginPath(); c.moveTo(80, 120); c.lineTo(115, 96); c.lineTo(150, 120); c.closePath(); c.fill(); for (let i = 0; i < 4; i++) c.fillRect(85 + i * 17, 124, 8, 30); c.fillRect(80, 156, 70, 7);
  txt(c, "Harbor Point Bank", 170, 118, F(800, 38), NAVY); txt(c, "Member FDIC    |    Equal Housing Lender", 170, 156, F(500, 22), "#55606E");
  txt(c, "CONSUMER LOAN APPLICATION", w - 80, 118, F(800, 34), NAVY, "right"); txt(c, "Form CL-100   Rev. 01/2022", w - 80, 156, F(500, 22), "#55606E", "right");
  c.fillStyle = NAVY; c.fillRect(80, 190, w - 160, 5);
  const sec = (y, t) => { c.fillStyle = "#E4E9F1"; c.fillRect(80, y, w - 160, 46); txt(c, t, 96, y + 24, F(800, 26), NAVY); };
  const field = (x, y, fw, lab, val) => { txt(c, lab, x, y, F(600, 20), "#55606E"); c.fillStyle = "#9AA4B2"; c.fillRect(x, y + 52, fw, 2); if (val) txt(c, val, x + 6, y + 34, F(500, 28), "#1A2433"); };
  sec(220, "SECTION 1   APPLICANT INFORMATION");
  field(80, 300, 520, "Full legal name", "Jordan A. Miller"); field(640, 300, 260, "Date of birth", "03/14/1986"); field(940, 300, 255, "SSN (last 4)", "•••• 4417");
  field(80, 390, 820, "Home address", "218 Linden Avenue, Apt 3B"); field(940, 390, 255, "Years at address", "4");
  field(80, 480, 420, "City", "Marietta"); field(540, 480, 160, "State", "GA"); field(740, 480, 160, "ZIP", "30060"); field(940, 480, 255, "Phone", "(770) 555-0148");
  sec(570, "SECTION 2   EMPLOYMENT AND INCOME");
  field(80, 650, 520, "Employer", "Northside Medical Group"); field(640, 650, 260, "Position", "Billing analyst"); field(940, 650, 255, "Years employed", "6");
  sec(740, "SECTION 3   LOAN REQUEST");
  const cb = (x, y, lab, on) => { c.strokeStyle = "#1A2433"; c.lineWidth = 3; c.strokeRect(x, y - 14, 28, 28); if (on) { c.beginPath(); c.moveTo(x + 5, y); c.lineTo(x + 12, y + 9); c.lineTo(x + 24, y - 10); c.stroke(); } txt(c, lab, x + 42, y, F(500, 26), "#1A2433"); };
  txt(c, "Purpose of loan", 80, 820, F(600, 20), "#55606E");
  cb(80, 865, "Auto", true); cb(260, 865, "Personal", false); cb(480, 865, "Home improvement", false); cb(800, 865, "Debt consolidation", false);
  field(80, 920, 420, "Term requested", "60 months"); field(540, 920, 655, "Vehicle", "2019 sedan, used");
  sec(1010, "SECTION 4   AUTHORIZATION");
  const fine = ["By signing below, I certify that the information in this application is true and complete. I authorize",
    "Harbor Point Bank to obtain consumer credit reports from one or more consumer reporting agencies,",
    "including Equifax, and to verify my employment and income. I understand the bank will rely on this",
    "information in deciding whether to extend credit and on what terms."];
  fine.forEach((l, i) => txt(c, l, 80, 1090 + i * 36, F(500, 24), "#2B3544"));
  field(80, 1290, 640, "Applicant signature", ""); field(780, 1290, 415, "Date", "04/04/2022");
  c.strokeStyle = "#1C2F66"; c.lineWidth = 3.5; c.beginPath(); c.moveTo(100, 1328); c.bezierCurveTo(150, 1270, 180, 1350, 230, 1310); c.bezierCurveTo(270, 1280, 300, 1340, 360, 1300); c.bezierCurveTo(400, 1280, 430, 1330, 480, 1312); c.stroke();
  txt(c, "For bank use only:  Branch 014   Officer KR   App. LN-2022-04817", 80, 1480, F(600, 22), "#55606E");
  txt(c, "Page 1 of 2", w - 80, 1580, F(500, 20), "#55606E", "right");
});

// ── a business-card / nameplate-free desk sign: none. The opposite street: shop fascia signs (real words) ─────────────────────────
export const shopSign = (i) => canvasTex(`beq_shop_${i}`, 1024, 192, (c, w, h) => {
  const S = [["CORNER CAFÉ", "#2F4A3A", "#F1E6CC"], ["PHARMACY", "#F4F4F2", "#1F6B45"], ["HARDWARE", "#7A2A22", "#F3E9D6"], ["BOOKS & PAPER", "#1E2C44", "#E9DFC4"]][i % 4];
  c.fillStyle = S[1]; c.fillRect(0, 0, w, h);
  c.strokeStyle = "rgba(0,0,0,0.25)"; c.lineWidth = 8; c.strokeRect(10, 10, w - 20, h - 20);
  txt(c, S[0], w / 2, h / 2 + 4, F(800, 92), S[2], "center");
});
// an upstairs window interior seen from the street: curtains, a ceiling light, a shelf — warm but dim (no glow panes)
export const flatWindow = (v) => canvasTex(`beq_flat_${v}`, 256, 384, (c, w, h) => {
  const lit = v % 3 !== 0;
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, lit ? "#6B5A45" : "#22262C"); g.addColorStop(1, lit ? "#3E3428" : "#15181D"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  if (lit) { c.fillStyle = "rgba(255,226,170,0.55)"; c.beginPath(); c.ellipse(w / 2, 26, 40, 10, 0, 0, 7); c.fill(); }
  c.fillStyle = lit ? "#4C3B2C" : "#20242A"; c.fillRect(30, h * 0.62, w - 60, 10); for (let i = 0; i < 6; i++) { c.fillStyle = ["#7A3B2E", "#2F4F6F", "#C9B27C", "#3F5E3A"][(i + v) % 4]; c.fillRect(40 + i * 28, h * 0.62 - 40 - (i % 2) * 8, 20, 40 + (i % 2) * 8); }
  const cur = ["#B9A88E", "#8C9CB0", "#C7B9A2", "#9D8F86"][v % 4];
  c.fillStyle = cur; c.fillRect(0, 0, 46, h); c.fillRect(w - 46, 0, 46, h);
  for (let x = 0; x < 46; x += 8) { c.fillStyle = "rgba(0,0,0,0.12)"; c.fillRect(x, 0, 3, h); c.fillRect(w - 46 + x, 0, 3, h); }
});
// a shop window: goods on shelves behind glass
export const shopWindow = (i) => canvasTex(`beq_shopwin_${i}`, 512, 384, (c, w, h) => {
  c.fillStyle = "#3A342C"; c.fillRect(0, 0, w, h);
  c.fillStyle = "rgba(255,225,180,0.35)"; c.fillRect(0, 0, w, 30);
  for (let s = 0; s < 3; s++) { const y = 100 + s * 100; c.fillStyle = "#5C4D3C"; c.fillRect(20, y, w - 40, 8); for (let k = 0; k < 14; k++) { c.fillStyle = ["#B8462F", "#E2C98F", "#3D6A8A", "#6F8F4E", "#D9D2C2"][(k + s + i) % 5]; const bw = 18 + 14 * rnd(k + s * 9 + i); c.fillRect(30 + k * 33, y - 30 - 30 * rnd(k * 3 + i + s), bw, 30 + 30 * rnd(k * 3 + i + s)); } }
  c.fillStyle = "rgba(20,16,12,0.5)"; c.fillRect(0, h - 70, w, 70);
});
// the teller window number plates
export const tellerPlate = (n) => canvasTex(`beq_teller_${n}`, 512, 160, (c, w, h) => {
  c.fillStyle = NAVY; rr(c, 0, 0, w, h, 18); c.fill(); c.strokeStyle = "#C9A96A"; c.lineWidth = 6; rr(c, 8, 8, w - 16, h - 16, 14); c.stroke();
  txt(c, "TELLER  " + n, w / 2, h / 2 + 3, F(800, 64), "#FFFFFF", "center");
});
export const _unused = THREE;
