// @ts-nocheck
// ★ V47 rev 2 builder I2 — every printed surface of THE CUTOFF office (1729–1856): the lender's underwriting app on the officer's monitor
//   (real words, buttons, a pricing-tier score bar with the CUTOFF line), its moving parts (the applicant's score marker, the arrow
//   cursor, the before/after pricing panel and status chip, the APPROVED decision), the other desks' screens (real app UIs), the papers on
//   the desk, the keyboard legends, the desk-phone keypad, the city facades through the window wall. All through kit.canvasTex (font-safe).
//   Sample values only (Timur's rev-2 rule: real text, no lines; specific facts from FACTCHECK: 7.15 % / 7.40 % / $2,702 / $2,770 /
//   $400,000 are the film's own mortgage figures; the score 678 → 683 vs a 680 cutoff is a sample on a sample screen).
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";

export const NAVY = "#0B1F3A", BLUE = "#1F5FB8", INK = "#14213A", GREY = "#5B6B82", LINE = "#D9E0EA", RED = "#C8102E", AMBER = "#B7791F", GREEN = "#1E7F4F";
const F = (w, px) => `${w} ${px}px ${BODY}`;
export const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
export const tx = (c, s, x, y, px, wt = 600, color = INK, align = "left", track = 0) => {
  c.font = F(wt, px); c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic";
  if ("letterSpacing" in c) c.letterSpacing = `${track}px`;
  c.fillText(s, x, y);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  return c.measureText(s).width;
};
const card = (c, x, y, w, h, r = 18) => {
  c.save(); c.shadowColor = "rgba(11,31,58,0.10)"; c.shadowBlur = 18; c.shadowOffsetY = 4; c.fillStyle = "#FFFFFF"; rr(c, x, y, w, h, r); c.fill(); c.restore();
  c.strokeStyle = LINE; c.lineWidth = 2; rr(c, x, y, w, h, r); c.stroke();
};
const check = (c, x, y, s, col = GREEN, lw = 5) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(x, y); c.lineTo(x + s * 0.38, y + s * 0.38); c.lineTo(x + s, y - s * 0.45); c.stroke(); };
/** the Equifax wordmark as printed on a bureau report header (bold geometric capitals, Equifax red) */
const eqMark = (c, x, y, px) => tx(c, "EQUIFAX", x, y, px, 800, RED, "left", px * 0.06);

// ── THE UNDERWRITING APP (2560 × 1440 = the 27-inch panel 0.597 × 0.336 m) ─────────────────────────────────────────────────────────
export const SC = { w: 2560, h: 1440, barX0: 900, barX1: 1840, barY: 560, barH: 64, s0: 660, s1: 700, cutS: 680 };
export const sx = (s) => SC.barX0 + (s - SC.s0) / (SC.s1 - SC.s0) * (SC.barX1 - SC.barX0);   // score → canvas x on the bar
// regions redrawn by overlay planes (canvas px; x, y = top-left)
export const R_CHIP = { x: 1610, y: 150, w: 268, h: 68 };
export const R_PRICE = { x: 872, y: 902, w: 996, h: 206 };
export const R_DEC = { x: 872, y: 1128, w: 996, h: 150 };
export const BTN_APPROVE = { x: 1500, y: 1158, w: 340, h: 92 };   // the primary button (cursor target = its centre)

const topBar = (c, w) => {
  c.fillStyle = NAVY; c.fillRect(0, 0, w, 92);
  // the app's own logo: a rounded tile with a house + check glyph
  c.fillStyle = "#2F7BE0"; rr(c, 34, 20, 52, 52, 12); c.fill();
  c.strokeStyle = "#FFFFFF"; c.lineWidth = 5; c.lineJoin = "round"; c.beginPath(); c.moveTo(46, 50); c.lineTo(60, 36); c.lineTo(74, 50); c.lineTo(74, 62); c.lineTo(46, 62); c.closePath(); c.stroke();
  tx(c, "Lender Portal", 104, 60, 34, 700, "#FFFFFF");
  const tabs = ["Pipeline", "Applications", "Underwriting", "Pricing", "Closing", "Reports"]; let x = 420;
  tabs.forEach((t) => { const on = t === "Underwriting"; const ww = tx(c, t, x, 58, 27, on ? 700 : 500, on ? "#FFFFFF" : "rgba(255,255,255,0.68)"); if (on) { c.fillStyle = "#4D9BFF"; c.fillRect(x, 84, ww, 6); } x += ww + 54; });
  c.fillStyle = "rgba(255,255,255,0.12)"; rr(c, 1700, 24, 520, 46, 23); c.fill();
  c.strokeStyle = "rgba(255,255,255,0.7)"; c.lineWidth = 3; c.beginPath(); c.arc(1730, 45, 10, 0, 7); c.stroke(); c.beginPath(); c.moveTo(1737, 52); c.lineTo(1746, 61); c.stroke();
  tx(c, "Search loans, borrowers, files", 1758, 56, 24, 400, "rgba(255,255,255,0.6)");
  // bell + avatar
  c.strokeStyle = "rgba(255,255,255,0.85)"; c.lineWidth = 3; c.beginPath(); c.arc(2290, 44, 12, Math.PI, 0); c.lineTo(2302, 56); c.lineTo(2278, 56); c.closePath(); c.stroke();
  c.fillStyle = "#E0564F"; c.beginPath(); c.arc(2302, 32, 7, 0, 7); c.fill();
  c.fillStyle = "#4D9BFF"; c.beginPath(); c.arc(2370, 46, 26, 0, 7); c.fill(); tx(c, "JM", 2370, 56, 24, 700, "#FFFFFF", "center");
  tx(c, "J. Morgan", 2410, 44, 22, 600, "#FFFFFF"); tx(c, "Loan officer", 2410, 70, 19, 400, "rgba(255,255,255,0.65)");
};
const leftPanel = (c) => {
  tx(c, "Applications  ›  APP-22-04817  ›  Credit review", 44, 146, 24, 500, GREY);
  card(c, 40, 170, 790, 560);
  tx(c, "Applicant", 74, 228, 34, 700, NAVY);
  c.fillStyle = "#E7EEF8"; c.beginPath(); c.arc(110, 300, 40, 0, 7); c.fill(); tx(c, "SC", 110, 312, 30, 700, BLUE, "center");
  tx(c, "Sam Carter", 172, 296, 32, 700, INK); tx(c, "Primary borrower", 172, 330, 22, 500, GREY);
  const rows = [["Loan amount", "$400,000"], ["Product", "30-year fixed"], ["Purpose", "Purchase"], ["Property", "Single-family home"], ["Occupancy", "Primary residence"], ["Down payment", "20%"], ["Debt-to-income", "34%"]];
  rows.forEach(([k, v], i) => { const y = 400 + i * 46; tx(c, k, 74, y, 25, 500, GREY); tx(c, v, 800, y, 25, 700, INK, "right"); c.fillStyle = LINE; c.fillRect(74, y + 14, 726, 2); });
  card(c, 40, 760, 790, 520);
  tx(c, "Documents", 74, 818, 34, 700, NAVY);
  const docs = [["Photo ID", true], ["Pay stubs (2)", true], ["W-2 forms, 2020 and 2021", true], ["Bank statements (2 months)", true], ["Purchase contract", true], ["Credit report", true], ["Appraisal", false]];
  docs.forEach(([k, ok], i) => {
    const y = 880 + i * 54;
    if (ok) { c.fillStyle = "#E3F3EA"; c.beginPath(); c.arc(92, y - 9, 16, 0, 7); c.fill(); check(c, 84, y - 9, 16, GREEN, 4); }
    else { c.strokeStyle = AMBER; c.lineWidth = 3; c.beginPath(); c.arc(92, y - 9, 15, 0, 7); c.stroke(); c.fillStyle = AMBER; c.fillRect(91, y - 17, 3, 9); c.fillRect(91, y - 4, 3, 3); }
    tx(c, k, 124, y, 25, 500, INK); tx(c, ok ? "Received" : "Ordered", 800, y, 22, 600, ok ? GREEN : AMBER, "right");
  });
};
const rightPanel = (c) => {
  card(c, 1930, 130, 590, 600);
  tx(c, "Activity", 1964, 188, 34, 700, NAVY);
  const act = [["9:02 AM", "Application submitted", "Online, by borrower"], ["9:06 AM", "Income verified", "Pay stubs and W-2 forms"], ["9:11 AM", "Assets verified", "Bank statements"], ["9:14 AM", "Credit report received", "Bureau report"], ["9:15 AM", "Pricing requested", "30-year fixed"]];
  act.forEach(([t, a, b], i) => {
    const y = 250 + i * 94;
    c.fillStyle = i === 3 ? BLUE : "#C3CFDF"; c.beginPath(); c.arc(1974, y - 8, 9, 0, 7); c.fill();
    if (i < act.length - 1) { c.fillStyle = "#DDE4EE"; c.fillRect(1972, y + 6, 4, 76); }
    tx(c, a, 2000, y, 25, 700, INK); tx(c, t, 2490, y, 21, 500, GREY, "right"); tx(c, b, 2000, y + 32, 21, 500, GREY);
  });
  card(c, 1930, 760, 590, 520);
  tx(c, "Underwriter notes", 1964, 818, 34, 700, NAVY);
  const notes = ["Income and assets verified.", "Borrower is close to the 680 tier.", "Rate depends on the bureau score.", "Re-check the score before", "locking the rate."];
  notes.forEach((s, i) => tx(c, s, 1964, 880 + i * 44, 25, 500, INK));
  c.fillStyle = "#F3F6FA"; rr(c, 1964, 1120, 522, 120, 14); c.fill(); c.strokeStyle = LINE; c.lineWidth = 2; c.stroke();
  tx(c, "Add a note", 1990, 1170, 24, 500, "#8A97AA");
  c.fillStyle = BLUE; rr(c, 2370, 1180, 100, 44, 22); c.fill(); tx(c, "Post", 2420, 1210, 22, 700, "#FFFFFF", "center");
};
const centreCard = (c) => {
  card(c, 856, 130, 1028, 1170, 20);
  tx(c, "Credit score vs. pricing cutoff", 892, 196, 42, 700, NAVY);
  tx(c, "Bureau report from", 892, 244, 25, 500, GREY); eqMark(c, 1114, 245, 27); tx(c, "Pulled today, 9:14 AM", 1260, 244, 25, 500, GREY);
  const { barX0, barX1, barY, barH } = SC, xc = sx(SC.cutS);
  // tick scale above the bar (every 5 points, labelled every 5)
  for (let s = SC.s0; s <= SC.s1; s += 1) {
    const x = sx(s), major = s % 5 === 0;
    c.fillStyle = major ? "rgba(20,33,58,0.55)" : "rgba(20,33,58,0.25)"; c.fillRect(x - 1.5, barY - (major ? 34 : 22), 3, major ? 20 : 10);
    if (major && s !== SC.cutS) tx(c, String(s), x, barY - 44, 24, 600, GREY, "center");
  }
  // the two pricing tiers on the bar
  c.save(); rr(c, barX0, barY, barX1 - barX0, barH, barH / 2); c.clip();
  const gL = c.createLinearGradient(barX0, 0, xc, 0); gL.addColorStop(0, "#DCE4EF"); gL.addColorStop(1, "#B9C8DC"); c.fillStyle = gL; c.fillRect(barX0, barY, xc - barX0, barH);
  const gR = c.createLinearGradient(xc, 0, barX1, 0); gR.addColorStop(0, "#2F72CF"); gR.addColorStop(1, "#1B4F9C"); c.fillStyle = gR; c.fillRect(xc, barY, barX1 - xc, barH);
  c.fillStyle = "rgba(255,255,255,0.22)"; c.fillRect(barX0, barY + 6, barX1 - barX0, 10);
  c.restore();
  tx(c, "Tier B", (barX0 + xc) / 2, barY + 43, 26, 700, "#4A5B74", "center");
  tx(c, "Tier A", (xc + barX1) / 2, barY + 43, 26, 700, "#FFFFFF", "center");
  // the CUTOFF line (dashed) and its label
  c.fillStyle = NAVY; for (let y = 432; y < 800; y += 26) c.fillRect(xc - 4, y, 8, 15);
  c.fillRect(xc - 6, barY - 10, 12, barH + 20);
  c.fillStyle = "#FFFFFF"; rr(c, xc - 250, 318, 500, 104, 18); c.fill();
  tx(c, "CUTOFF 680", xc, 400, 84, 800, NAVY, "center", 2);
  // tier captions under the marker lane
  const tier = (x, a, b, sub) => { tx(c, a, x, 838, 26, 600, GREY, "center"); tx(c, b, x, 880, 36, 800, INK, "center"); };
  tier((barX0 + xc) / 2, "Scores 660 to 679", "Rate 7.40%");
  tier((xc + barX1) / 2, "Scores 680 to 699", "Rate 7.15%");
  c.fillStyle = LINE; c.fillRect(892, 1116, 956, 2);
  tx(c, "Pricing tiers from the lender's rate sheet. Sample application.", 892, 1290, 21, 500, "#8A97AA");
};
/** the base screen (everything that never changes) */
export const screenTex = () => canvasTex("i2eq_screen3", SC.w, SC.h, (c, w, h) => {
  c.fillStyle = "#EEF2F7"; c.fillRect(0, 0, w, h);
  topBar(c, w); leftPanel(c); rightPanel(c); centreCard(c);
  drawPrice(c, 0, R_PRICE.x, R_PRICE.y); drawChip(c, 0, R_CHIP.x, R_CHIP.y); drawDec(c, 0, R_DEC.x, R_DEC.y);
});
// ── the overlay states (drawn into the base at their region, and as their own small canvases for the overlay planes) ───────────────
const drawPrice = (c, st, ox, oy) => {
  c.fillStyle = "#FFFFFF"; c.fillRect(ox, oy, R_PRICE.w, R_PRICE.h);
  const rate = st ? "7.15%" : "7.40%", pay = st ? "$2,702" : "$2,770";
  tx(c, "Rate offered", ox + 22, oy + 44, 27, 600, GREY);
  tx(c, rate, ox + 20, oy + 150, 104, 800, st ? BLUE : NAVY);
  tx(c, "Monthly payment", ox + 540, oy + 44, 27, 600, GREY);
  tx(c, pay, ox + 538, oy + 140, 80, 800, INK);
  tx(c, "Principal and interest, 30 years", ox + 540, oy + 186, 22, 500, GREY);
  c.fillStyle = LINE; c.fillRect(ox + 500, oy + 18, 2, 170);
};
const drawChip = (c, st, ox, oy) => {
  c.fillStyle = "#FFFFFF"; c.fillRect(ox, oy, R_CHIP.w, R_CHIP.h);
  const col = st ? GREEN : AMBER, bg = st ? "#E3F3EA" : "#FBF0DD", s = st ? "Meets cutoff" : "Below cutoff";
  c.fillStyle = bg; rr(c, ox + 6, oy + 8, R_CHIP.w - 12, R_CHIP.h - 16, (R_CHIP.h - 16) / 2); c.fill();
  c.fillStyle = col; c.beginPath(); c.arc(ox + 38, oy + R_CHIP.h / 2, 9, 0, 7); c.fill();
  tx(c, s, ox + 58, oy + 44, 26, 700, col);
};
/** decision row: st 0 = the buttons, 1 = Approve pressed, 2 = the APPROVED decision */
const drawDec = (c, st, ox, oy) => {
  c.fillStyle = "#FFFFFF"; c.fillRect(ox, oy, R_DEC.w, R_DEC.h);
  if (st < 2) {
    const btn = (x, w, label, primary, down) => {
      const y = BTN_APPROVE.y - R_DEC.y + oy;
      if (primary) { c.fillStyle = down ? "#174A8F" : BLUE; rr(c, x, y, w, BTN_APPROVE.h, 16); c.fill(); tx(c, label, x + w / 2, y + 60, 34, 700, "#FFFFFF", "center"); }
      else { c.fillStyle = "#FFFFFF"; rr(c, x, y, w, BTN_APPROVE.h, 16); c.fill(); c.strokeStyle = "#B9C6D8"; c.lineWidth = 3; c.stroke(); tx(c, label, x + w / 2, y + 60, 32, 600, NAVY, "center"); }
    };
    btn(ox + 20, 330, "Request docs", false, false);
    btn(ox + 370, 300, "Counteroffer", false, false);
    btn(BTN_APPROVE.x - R_DEC.x + ox, BTN_APPROVE.w, "Approve", true, st === 1);
    return;
  }
  c.fillStyle = "#E8F1FC"; rr(c, ox + 8, oy + 10, R_DEC.w - 16, R_DEC.h - 20, 22); c.fill();
  c.strokeStyle = BLUE; c.lineWidth = 4; rr(c, ox + 8, oy + 10, R_DEC.w - 16, R_DEC.h - 20, 22); c.stroke();
  c.fillStyle = BLUE; c.beginPath(); c.arc(ox + 90, oy + R_DEC.h / 2, 44, 0, 7); c.fill(); check(c, ox + 68, oy + R_DEC.h / 2 + 2, 42, "#FFFFFF", 9);
  tx(c, "APPROVED", ox + 160, oy + 92, 80, 800, BLUE, "left", 3);
  tx(c, "Rate 7.15%, locked", ox + R_DEC.w - 30, oy + 66, 28, 700, NAVY, "right");
  tx(c, "30-year fixed, $400,000", ox + R_DEC.w - 30, oy + 104, 24, 500, GREY, "right");
};
export const overlayTex = (kind, st) => {
  const R = { price: R_PRICE, chip: R_CHIP, dec: R_DEC }[kind], fn = { price: drawPrice, chip: drawChip, dec: drawDec }[kind];
  return canvasTex(`i2eq_ov_${kind}_${st}`, R.w, R.h, (c) => fn(c, st, 0, 0));
};
/** the applicant's score marker: an up-pointing tip on the bar + a navy value bubble; anchor = the tip (top centre) */
export const MK = { w: 220, h: 168 };
export const markerTex = (v) => canvasTex("i2eq_mk_" + v, MK.w, MK.h, (c, w, h) => {
  c.save(); c.shadowColor = "rgba(11,31,58,0.35)"; c.shadowBlur = 10; c.shadowOffsetY = 4;
  c.fillStyle = NAVY; c.beginPath(); c.moveTo(w / 2, 4); c.lineTo(w / 2 + 22, 40); c.lineTo(w / 2 - 22, 40); c.closePath(); c.fill();
  rr(c, 14, 38, w - 28, 96, 22); c.fill(); c.restore();
  tx(c, String(v), w / 2, 108, 60, 800, "#FFFFFF", "center", 1);
});
/** a real arrow pointer (white with a dark outline), hotspot at the tip (top-left) */
export const CUR = { w: 64, h: 96 };
export const cursorTex = () => canvasTex("i2eq_cursor", CUR.w, CUR.h, (c) => {
  const p = [[4, 4], [4, 76], [21, 60], [33, 88], [45, 83], [33, 56], [56, 56]];
  c.save(); c.shadowColor = "rgba(0,0,0,0.35)"; c.shadowBlur = 4; c.shadowOffsetX = 2; c.shadowOffsetY = 3;
  c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fillStyle = "#FFFFFF"; c.fill(); c.restore();
  c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.strokeStyle = "#111318"; c.lineWidth = 4; c.lineJoin = "round"; c.stroke();
});

// ── the other desks' screens: real app UIs at small scale (a spreadsheet, a pipeline board, an inbox, a dashboard) ─────────────────
const appChrome = (c, w, title) => { c.fillStyle = "#F4F6F9"; c.fillRect(0, 0, w, 2000); c.fillStyle = NAVY; c.fillRect(0, 0, w, 54); tx(c, title, 22, 37, 24, 700, "#FFFFFF"); };
export const deskScreenTex = (k) => canvasTex("i2eq_desk_" + k, 1024, 576, (c, w, h) => {
  const names = ["A. Patel", "R. Nguyen", "L. Brooks", "M. Ortiz", "K. Shah", "D. Kim", "T. Rivera", "E. Fischer", "J. Lopez", "P. Hughes", "C. Wright", "N. Adams"];
  if (k === 0) {
    appChrome(c, w, "Pipeline");
    ["New", "Processing", "Underwriting", "Clear to close"].forEach((col, i) => {
      const x = 16 + i * 252; tx(c, col, x + 8, 92, 20, 700, NAVY);
      for (let j = 0; j < 4; j++) { const y = 108 + j * 112; c.fillStyle = "#FFFFFF"; rr(c, x, y, 236, 98, 10); c.fill(); c.strokeStyle = LINE; c.lineWidth = 2; c.stroke();
        tx(c, names[(i * 4 + j) % names.length], x + 12, y + 32, 19, 700, INK); tx(c, "$" + (220 + 35 * ((i * 7 + j * 3) % 9)) + ",000", x + 12, y + 60, 17, 500, GREY); tx(c, "30-year fixed", x + 12, y + 84, 15, 500, GREY);
        c.fillStyle = ["#2F7BE0", "#B7791F", "#1E7F4F", "#6B5BD6"][i]; c.fillRect(x, y + 10, 5, 78); }
    });
  } else if (k === 1) {
    appChrome(c, w, "Rate lock report");
    const cols = ["Loan", "Borrower", "Amount", "Rate", "Lock expires"]; const X = [20, 170, 400, 560, 700];
    cols.forEach((s, i) => tx(c, s, X[i], 92, 18, 700, GREY));
    for (let r = 0; r < 13; r++) { const y = 128 + r * 34; if (r % 2) { c.fillStyle = "#FFFFFF"; c.fillRect(10, y - 24, w - 20, 34); }
      tx(c, "APP-22-0" + (4700 + r * 17), X[0], y, 17, 500, INK); tx(c, names[r % 12], X[1], y, 17, 500, INK); tx(c, "$" + (180 + 25 * (r % 11)) + ",000", X[2], y, 17, 500, INK);
      tx(c, ["7.15%", "7.40%", "7.15%", "7.65%"][r % 4], X[3], y, 17, 700, NAVY); tx(c, "In " + (5 + (r * 3) % 20) + " days", X[4], y, 17, 500, GREY); }
  } else if (k === 2) {
    appChrome(c, w, "Inbox");
    const subj = ["Appraisal scheduled", "Updated pay stub attached", "Rate lock confirmation", "Closing date question", "Title commitment received", "Insurance binder", "Bank statement, March", "Signed disclosures", "Underwriting conditions", "Welcome to your loan portal"];
    for (let r = 0; r < 10; r++) { const y = 96 + r * 46; c.fillStyle = r === 1 ? "#E8F1FC" : "#FFFFFF"; c.fillRect(0, y - 30, w, 44); c.fillStyle = LINE; c.fillRect(0, y + 13, w, 1);
      tx(c, names[(r + 3) % 12], 20, y, 18, r < 3 ? 700 : 500, INK); tx(c, subj[r], 230, y, 18, r < 3 ? 700 : 500, INK); tx(c, (8 + (r % 4)) + ":" + (10 + r * 4) + " AM", w - 20, y, 16, 500, GREY, "right"); }
  } else {
    appChrome(c, w, "Branch dashboard");
    [["Applications", "48"], ["Approved", "31"], ["Closing", "12"]].forEach(([a, b], i) => { const x = 20 + i * 334; c.fillStyle = "#FFFFFF"; rr(c, x, 74, 314, 120, 12); c.fill(); tx(c, a, x + 18, 112, 20, 600, GREY); tx(c, b, x + 18, 172, 52, 800, NAVY); });
    c.fillStyle = "#FFFFFF"; rr(c, 20, 210, w - 40, 340, 12); c.fill(); tx(c, "Applications by week", 40, 248, 20, 700, NAVY);
    for (let i = 0; i < 12; i++) { const bh = 60 + 200 * rnd(i * 3 + 7); c.fillStyle = i === 11 ? BLUE : "#9DB6DA"; c.fillRect(60 + i * 78, 520 - bh, 46, bh); tx(c, "W" + (i + 1), 83 + i * 78, 542, 14, 500, GREY, "center"); }
  }
});

// ── papers on the desk: a printed credit-review summary, a rate-lock form (real text) ──────────────────────────────────────────────
const paper = (c, w, h, seed) => { c.fillStyle = "#F7F6F2"; c.fillRect(0, 0, w, h); for (let i = 0; i < 1600; i++) { c.fillStyle = `rgba(90,80,60,${0.03 * rnd(seed + i)})`; c.fillRect(rnd(seed + i * 3.1) * w, rnd(seed + i * 7.7) * h, 1 + 2 * rnd(i), 1); } };
export const paperTex = (k) => canvasTex("i2eq_paper_" + k, 1100, 1424, (c, w, h) => {
  paper(c, w, h, 11 + k);
  if (k === 0) {
    tx(c, "UNIFORM RESIDENTIAL LOAN APPLICATION", 70, 110, 34, 800, INK);
    tx(c, "Section 1: Borrower Information", 70, 170, 26, 700, INK); c.fillStyle = INK; c.fillRect(70, 186, w - 140, 3);
    const f = [["Name", "Sam Carter"], ["Citizenship", "U.S. citizen"], ["Marital status", "Married"], ["Dependents", "2"], ["Current address", "Owns, 6 years"], ["Employer", "Self-employed: No"], ["Gross monthly income", "$9,850"]];
    f.forEach(([a, b], i) => { const y = 250 + i * 70; tx(c, a, 70, y, 22, 500, GREY); tx(c, b, 70, y + 32, 26, 600, INK); c.fillStyle = "#B9C2CE"; c.fillRect(70, y + 44, w - 140, 2); });
    tx(c, "Section 4: Loan and Property Information", 70, 790, 26, 700, INK); c.fillStyle = INK; c.fillRect(70, 806, w - 140, 3);
    [["Loan amount", "$400,000"], ["Loan purpose", "Purchase"], ["Occupancy", "Primary residence"], ["Number of units", "1"]].forEach(([a, b], i) => { const y = 860 + i * 70; tx(c, a, 70, y, 22, 500, GREY); tx(c, b, 70, y + 32, 26, 600, INK); c.fillStyle = "#B9C2CE"; c.fillRect(70, y + 44, w - 140, 2); });
    tx(c, "Borrower signature", 70, 1260, 22, 500, GREY); c.fillStyle = INK; c.fillRect(70, 1230, 520, 2); tx(c, "Date", 680, 1260, 22, 500, GREY); c.fillRect(680, 1230, 340, 2);
    tx(c, "Page 1 of 9", w - 70, 1370, 20, 500, GREY, "right");
  } else {
    tx(c, "RATE LOCK REQUEST", 70, 110, 40, 800, NAVY);
    tx(c, "Loan APP-22-04817", 70, 160, 24, 600, GREY);
    const f = [["Program", "30-year fixed"], ["Loan amount", "$400,000"], ["Lock period", "45 days"], ["Credit score used", "________"], ["Tier", "________"], ["Rate", "________"]];
    f.forEach(([a, b], i) => { const y = 250 + i * 86; tx(c, a, 70, y, 26, 500, GREY); tx(c, b, w - 70, y, 28, 700, INK, "right"); c.fillStyle = "#C9D1DC"; c.fillRect(70, y + 22, w - 140, 2); });
    tx(c, "Rates are set by pricing tier. A borrower whose score is", 70, 840, 24, 500, INK);
    tx(c, "below a tier cutoff is priced at the next tier.", 70, 874, 24, 500, INK);
    tx(c, "Loan officer", 70, 1260, 22, 500, GREY); c.fillStyle = INK; c.fillRect(70, 1230, 520, 2);
  }
});
/** the folder label */
export const folderLabelTex = () => canvasTex("i2eq_folderlabel", 1024, 200, (c, w, h) => {
  c.fillStyle = "#FBFAF6"; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(11,31,58,0.3)"; c.lineWidth = 4; c.strokeRect(6, 6, w - 12, h - 12);
  tx(c, "LOAN APPLICATION", w / 2, 92, 70, 800, NAVY, "center", 3); tx(c, "APP-22-04817   CARTER", w / 2, 160, 44, 600, GREY, "center", 2);
});

// ── keyboard legends atlas (planar over the keyboard's top, 0.44 × 0.15 m) and the desk phone's keypad ───────────────────────────────
// KEYS: [label, x0, z0, w, d] in keyboard-local metres (x right, z toward the user), built once and shared with the geometry
const U = 0.019, G = 0.0016;
export const KB = { w: 0.438, d: 0.142 };
export const KEYS = (() => {
  const out = []; const row = (z, list, x0 = 0.012) => { let x = x0; list.forEach(([l, u]) => { if (l !== null) out.push([l, x, z, u * U - G, U - G]); x += u * U; }); };
  const fn = [["Esc", 1], [null, 0.6], ["F1", 1], ["F2", 1], ["F3", 1], ["F4", 1], [null, 0.4], ["F5", 1], ["F6", 1], ["F7", 1], ["F8", 1], [null, 0.4], ["F9", 1], ["F10", 1], ["F11", 1], ["F12", 1], [null, 0.35], ["PrtSc", 1], ["ScrLk", 1], ["Pause", 1]];
  row(0.008, fn);
  row(0.034, [["`", 1], ["1", 1], ["2", 1], ["3", 1], ["4", 1], ["5", 1], ["6", 1], ["7", 1], ["8", 1], ["9", 1], ["0", 1], ["-", 1], ["=", 1], ["Backspace", 2], [null, 0.35], ["Ins", 1], ["Home", 1], ["PgUp", 1]]);
  row(0.034 + U, [["Tab", 1.5], ["Q", 1], ["W", 1], ["E", 1], ["R", 1], ["T", 1], ["Y", 1], ["U", 1], ["I", 1], ["O", 1], ["P", 1], ["[", 1], ["]", 1], ["\\", 1.5], [null, 0.35], ["Del", 1], ["End", 1], ["PgDn", 1]]);
  row(0.034 + 2 * U, [["Caps Lock", 1.75], ["A", 1], ["S", 1], ["D", 1], ["F", 1], ["G", 1], ["H", 1], ["J", 1], ["K", 1], ["L", 1], [";", 1], ["'", 1], ["Enter", 2.25]]);
  row(0.034 + 3 * U, [["Shift", 2.25], ["Z", 1], ["X", 1], ["C", 1], ["V", 1], ["B", 1], ["N", 1], ["M", 1], [",", 1], [".", 1], ["/", 1], ["Shift", 2.75], [null, 1.35], ["↑", 1]]);
  row(0.034 + 4 * U, [["Ctrl", 1.25], ["Win", 1.25], ["Alt", 1.25], ["", 6.25], ["Alt", 1.25], ["Fn", 1.25], ["Menu", 1.25], ["Ctrl", 1.25], [null, 0.35], ["←", 1], ["↓", 1], ["→", 1]]);
  return out;
})();
export const keyboardTex = () => canvasTex("i2eq_kb", 2048, Math.round(2048 * KB.d / KB.w), (c, w, h) => {
  const S = w / KB.w;
  c.fillStyle = "#24272E"; c.fillRect(0, 0, w, h);
  KEYS.forEach(([l, x, z, kw, kd]) => {
    const X = x * S, Y = z * S, W = kw * S, D = kd * S;
    const g = c.createLinearGradient(0, Y, 0, Y + D); g.addColorStop(0, "#3A3E47"); g.addColorStop(1, "#2C3038"); c.fillStyle = g; rr(c, X + 3, Y + 3, W - 6, D - 6, 10); c.fill();
    if (!l) return;
    if (l === "Win") { c.fillStyle = "#E6E9EE"; const s0 = 13, gx = X + W / 2 - s0 - 1, gy = Y + D / 2 - s0 - 1; for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) c.fillRect(gx + i * (s0 + 3), gy + j * (s0 + 3), s0, s0); return; }
    const small = l.length > 2; const px = small ? 22 : 34;
    c.font = F(500, px); c.fillStyle = "#E6E9EE"; c.textBaseline = "alphabetic";
    if (small) { c.textAlign = "left"; c.fillText(l, X + 14, Y + D - 18); } else { c.textAlign = "left"; c.fillText(l, X + 16, Y + 44); }
  });
});
export const keypadTex = () => canvasTex("i2eq_keypad", 512, 640, (c, w, h) => {
  c.fillStyle = "#2A2D33"; c.fillRect(0, 0, w, h);
  // the display
  c.fillStyle = "#9FB4A2"; rr(c, 40, 30, w - 80, 120, 10); c.fill(); tx(c, "Ext 4127", 64, 82, 34, 600, "#1E2A20"); tx(c, "Mon 9:16", 64, 128, 28, 500, "#1E2A20");
  const L = [["1", ""], ["2", "ABC"], ["3", "DEF"], ["4", "GHI"], ["5", "JKL"], ["6", "MNO"], ["7", "PQRS"], ["8", "TUV"], ["9", "WXYZ"], ["*", ""], ["0", "OPER"], ["#", ""]];
  L.forEach(([a, b], i) => { const x = 70 + (i % 3) * 130, y = 190 + Math.floor(i / 3) * 104; c.fillStyle = "#454A53"; rr(c, x, y, 110, 82, 14); c.fill(); tx(c, a, x + 55, y + 48, 40, 700, "#F1F3F6", "center"); if (b) tx(c, b, x + 55, y + 72, 16, 600, "#B8BEC8", "center"); });
});

// ── the city through the window wall: overcast curtain-wall towers and a stone mid-rise (real facades with floors, mullions, interiors)
export const facadeTex = (k) => canvasTex("i2eq_facade_" + k, 512, 1024, (c, w, h) => {
  if (k === 0) {        // a glass curtain wall: floor bands, mullions, reflections of the overcast sky, some interiors (ceiling lights, blinds)
    const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#9FB2C8"); g.addColorStop(0.5, "#7D93AE"); g.addColorStop(1, "#5F7896"); c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 32) { const r = rnd(x * 13 + y * 7 + 1); if (r < 0.35) { c.fillStyle = `rgba(230,236,244,${0.25 + 0.2 * rnd(x + y)})`; c.fillRect(x + 2, y + 4, 28, 5); } if (r > 0.82) { c.fillStyle = "rgba(60,70,85,0.35)"; c.fillRect(x + 2, y + 14, 28, 16); } }
    c.fillStyle = "#4A5868"; for (let y = 0; y < h; y += 32) c.fillRect(0, y, w, 4); for (let x = 0; x < w; x += 32) c.fillRect(x, 0, 2, h);
  } else {              // a limestone office block: punched windows with frames, sills, lit interiors behind some
    c.fillStyle = "#C9C2B4"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 2400; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "90,80,65" : "255,250,240"},${0.05 * rnd(i * 5)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 3, 2); }
    for (let y = 20; y < h; y += 64) { c.fillStyle = "rgba(90,80,65,0.25)"; c.fillRect(0, y - 6, w, 2); for (let x = 16; x < w; x += 64) {
      c.fillStyle = "#3D4B5C"; c.fillRect(x, y, 40, 44); const lit = rnd(x * 3 + y) < 0.4; if (lit) { c.fillStyle = "rgba(236,232,214,0.75)"; c.fillRect(x + 3, y + 3, 34, 16); }
      c.fillStyle = "#8E8676"; c.fillRect(x - 3, y + 44, 46, 5); c.fillStyle = "#2B3542"; c.fillRect(x + 19, y, 2, 44); } }
  }
});
/** the frosted manifestation band on the office glass (a dot screen with a clear line) */
export const frostTex = () => canvasTex("i2eq_frost2", 512, 128, (c, w, h) => {
  c.clearRect(0, 0, w, h); c.fillStyle = "rgba(235,240,246,0.42)"; c.fillRect(0, 0, w, h);
  for (let y = 4; y < h; y += 8) for (let x = 4 + ((y / 8) % 2) * 4; x < w; x += 8) { c.fillStyle = "rgba(245,248,252,0.9)"; c.beginPath(); c.arc(x, y, 2.6, 0, 7); c.fill(); }
  c.fillStyle = "rgba(245,248,252,0.95)"; c.fillRect(0, 0, w, 3); c.fillRect(0, h - 3, w, 3);
});
/** a mesh chair back: a woven see-through grid (alpha) */
export const meshTex = () => canvasTex("i2eq_mesh", 256, 256, (c, w, h) => {
  c.clearRect(0, 0, w, h); c.strokeStyle = "rgba(30,33,40,1)"; c.lineWidth = 5;
  for (let i = -w; i < w * 2; i += 16) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h * 0.5, h); c.stroke(); c.beginPath(); c.moveTo(i, h); c.lineTo(i + h * 0.5, 0); c.stroke(); }
});
/** the wall clock face */
export const clockTex = () => canvasTex("i2eq_clock", 512, 512, (c, w, h) => {
  c.fillStyle = "#F7F7F4"; c.beginPath(); c.arc(w / 2, h / 2, w / 2, 0, 7); c.fill();
  for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30; c.save(); c.translate(w / 2, h / 2); c.rotate(a); c.fillStyle = "#1A1D22"; c.fillRect(-(i % 5 ? 2 : 5), -w / 2 + 18, i % 5 ? 4 : 10, i % 5 ? 16 : 36); c.restore(); }
  for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; tx(c, String(i), w / 2 + Math.sin(a) * 160, h / 2 - Math.cos(a) * 160 + 16, 44, 600, "#1A1D22", "center"); }
});
/** a framed print in the open plan: a calm watercolour coast (layered washes and brush texture, no blur blobs) */
export const coastTex = () => canvasTex("i2eq_coast", 768, 512, (c, w, h) => {
  const sky = c.createLinearGradient(0, 0, 0, h * 0.55); sky.addColorStop(0, "#9DB7D3"); sky.addColorStop(1, "#E8E4D8"); c.fillStyle = sky; c.fillRect(0, 0, w, h);
  const hill = (y0, amp, col, seed) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 8) c.lineTo(x, y0 - amp * (0.5 + 0.5 * Math.sin(x * 0.012 + seed) * Math.sin(x * 0.005 + seed * 2))); c.lineTo(w, h); c.closePath(); c.fill(); };
  hill(h * 0.5, 60, "#7E95AE", 1); hill(h * 0.58, 40, "#5E7A92", 3);
  const sea = c.createLinearGradient(0, h * 0.6, 0, h); sea.addColorStop(0, "#3F6A8E"); sea.addColorStop(1, "#24476A"); c.fillStyle = sea; c.fillRect(0, h * 0.62, w, h);
  for (let i = 0; i < 900; i++) { const x = rnd(i) * w, y = h * 0.62 + rnd(i * 3) * h * 0.38; c.fillStyle = `rgba(230,240,250,${0.25 * rnd(i * 7)})`; c.fillRect(x, y, 6 + 18 * rnd(i * 5), 1.5); }
  for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,255,255" : "40,50,60"},${0.04 * rnd(i * 9)})`; c.fillRect(rnd(i * 13) * w, rnd(i * 17) * h, 2, 2); }
});
