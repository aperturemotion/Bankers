// @ts-nocheck
// ★ V47 rev 2 builder R1 — every printed surface of the LOAN APPLICATION table and the COURTROOM, drawn once per key through kit.canvasTex
//   (font-race safe), Figtree only. REAL TEXT everywhere (Timur 2026-12-21: "actually words and without lines") — headings, field labels,
//   check boxes, fine print, page numbers. Specific facts only from FACTCHECK.md (the case number, the quoted "Equifax denies that it violated
//   the law", the $100,000,000 fund); everything else is generic form boilerplate or an obvious sample (card number, names left blank).
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";

export const NAVY = "#0B1F3A", BLUE = "#1F5FAE", INK = "#1B2230", GREY = "#5A6270", PEN = "#1F3E8C";
const F = (w, px) => `${w} ${px}px ${BODY}`;

// ── primitives ────────────────────────────────────────────────────────────────────────────────
const say = (c, s, x, y, px, { w = 500, color = INK, align = "left", track = 0 } = {}) => {
  c.font = F(w, px); c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic";
  if ("letterSpacing" in c) c.letterSpacing = `${track}px`;
  c.fillText(s, x, y);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
};
/** word-wrapped paragraph; returns the y after the last line. justify = spread words on full lines */
export const para = (c, s, x, y, width, px, lh, { w = 400, color = INK, justify = true, indent = 0 } = {}) => {
  c.font = F(w, px); c.fillStyle = color; c.textAlign = "left"; c.textBaseline = "alphabetic";
  const words = s.split(" "), lines = []; let cur = [], first = true;
  const lw = () => width - (first ? indent : 0);
  for (const wd of words) {
    const t = [...cur, wd].join(" ");
    if (c.measureText(t).width > lw() && cur.length) { lines.push({ ws: cur, ind: first ? indent : 0 }); cur = [wd]; first = false; } else cur.push(wd);
  }
  if (cur.length) lines.push({ ws: cur, ind: first ? indent : 0, last: true });
  lines.forEach((L, i) => {
    const yy = y + i * lh, avail = width - L.ind;
    if (justify && !L.last && L.ws.length > 1) {
      const tw = L.ws.reduce((a, q) => a + c.measureText(q).width, 0), gap = (avail - tw) / (L.ws.length - 1);
      let xx = x + L.ind; for (const q of L.ws) { c.fillText(q, xx, yy); xx += c.measureText(q).width + gap; }
    } else c.fillText(L.ws.join(" "), x + L.ind, yy);
  });
  return y + lines.length * lh;
};
const rule = (c, x0, y, x1, lw = 2, color = INK) => { c.fillStyle = color; c.fillRect(x0, y - lw / 2, x1 - x0, lw); };
const box = (c, x, y, w, h, lw = 2, color = "rgba(27,34,48,0.75)") => { c.strokeStyle = color; c.lineWidth = lw; c.strokeRect(x, y, w, h); };
/** a labelled form field: small caps label at the top-left of a ruled box, optional filled value */
const field = (c, x, y, w, h, label, value = null, o = {}) => {
  box(c, x, y, w, h, 2);
  say(c, label, x + 10, y + 26, o.lpx || 21, { w: 600, color: GREY, track: 0.5 });
  if (value) say(c, value, x + 14, y + h - 16, o.vpx || 34, { w: 500, color: o.vcolor || PEN });
};
const check = (c, x, y, label, on = false, px = 26) => {
  box(c, x, y - px * 0.82, px * 0.9, px * 0.9, 2);
  if (on) { c.strokeStyle = PEN; c.lineWidth = 4; c.beginPath(); c.moveTo(x + px * 0.15, y - px * 0.4); c.lineTo(x + px * 0.38, y - px * 0.1); c.lineTo(x + px * 0.85, y - px * 0.85); c.stroke(); }
  say(c, label, x + px * 1.25, y, px, { w: 500 });
  c.font = F(500, px); return x + px * 1.25 + c.measureText(label).width + px * 1.2;
};
const secBar = (c, x, y, w, s, color = NAVY) => { c.fillStyle = color; c.fillRect(x, y, w, 46); say(c, s, x + 16, y + 33, 26, { w: 800, color: "#FFFFFF", track: 2 }); return y + 46; };
/** paper: an even off-white with faint fibre — NO vignette, NO dark corner (Timur: "some part of the paper was darker") */
const paper = (c, w, h, base = "#FAF9F5", seed = 1) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2200; i++) { c.fillStyle = `rgba(${rnd(seed + i) < 0.5 ? "80,80,90" : "255,255,255"},${0.02 + 0.03 * rnd(i * 3 + seed)})`; c.fillRect(rnd(i * 7 + seed) * w, rnd(i * 11 + seed) * h, 1 + 3 * rnd(i * 13), 1 + 2 * rnd(i * 17)); }
};
/** a handwritten-looking signature stroke (deterministic) */
const signature = (c, x, y, w, seed = 1, color = PEN) => {
  c.strokeStyle = color; c.lineWidth = 4; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath();
  const n = 46; for (let i = 0; i <= n; i++) { const t = i / n, xx = x + t * w, yy = y - 26 * Math.sin(t * 19 + seed) * (0.5 + 0.5 * rnd(seed * 7 + i)) - 10 * Math.sin(t * 4.3 + seed * 2); i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); }
  c.stroke(); c.beginPath(); c.moveTo(x + w * 0.1, y + 8); c.quadraticCurveTo(x + w * 0.5, y + 22, x + w * 0.95, y - 4); c.stroke();
};
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
/** a generic lender mark: a navy rounded square with a white roof-and-columns glyph, and a name beside it */
const lenderMark = (c, x, y, s, name, sub) => {
  c.fillStyle = NAVY; rr(c, x, y, s, s, s * 0.18); c.fill();
  c.fillStyle = "#FFFFFF"; c.beginPath(); c.moveTo(x + s * 0.18, y + s * 0.4); c.lineTo(x + s * 0.5, y + s * 0.18); c.lineTo(x + s * 0.82, y + s * 0.4); c.closePath(); c.fill();
  for (let i = 0; i < 4; i++) c.fillRect(x + s * (0.24 + i * 0.15), y + s * 0.45, s * 0.07, s * 0.27);
  c.fillRect(x + s * 0.18, y + s * 0.75, s * 0.64, s * 0.07);
  say(c, name, x + s * 1.22, y + s * 0.5, s * 0.34, { w: 800, color: NAVY, track: 1 });
  say(c, sub, x + s * 1.22, y + s * 0.86, s * 0.2, { w: 500, color: GREY });
};

// ═══════════════════════════════════════ THE TABLE (street station) ═══════════════════════════════════════
export const LETTER = { w: 0.216, l: 0.279 };
export const HALF = { w: 0.165, l: 0.215 };   // the "other services" papers (a smaller form, A5-ish)

export const loanTex = () => canvasTex("r1eq_loan_v3", 1584, 2048, (c, w, h) => {
  paper(c, w, h, "#FBFAF6", 3);
  const L = 96, R = w - 96, W = R - L;
  lenderMark(c, L, 70, 96, "COMMUNITY LENDING", "Personal and consumer loans");
  box(c, R - 470, 66, 470, 120, 2); say(c, "FOR LENDER USE ONLY", R - 455, 96, 20, { w: 700, color: GREY, track: 1 });
  say(c, "Application no.", R - 455, 136, 22, { w: 500, color: GREY }); rule(c, R - 300, 140, R - 20, 1.5, "rgba(27,34,48,0.5)");
  say(c, "Date received", R - 455, 172, 22, { w: 500, color: GREY }); rule(c, R - 300, 176, R - 20, 1.5, "rgba(27,34,48,0.5)");
  say(c, "LOAN APPLICATION", L, 330, 118, { w: 800, color: NAVY, track: 1 });
  say(c, "Please print clearly. Complete every section. Joint applicants complete a separate page 2.", L, 384, 27, { w: 500, color: GREY });
  rule(c, L, 410, R, 6, BLUE);
  let y = secBar(c, L, 440, W, "1. LOAN REQUEST") + 14;
  field(c, L, y, W * 0.34, 92, "AMOUNT REQUESTED"); say(c, "$", L + 14, y + 76, 34, { w: 500, color: INK });
  field(c, L + W * 0.36, y, W * 0.3, 92, "TERM (MONTHS)");
  let x = L + W * 0.36 + 18; x = check(c, x, y + 76, "36", false, 24); x = check(c, x, y + 76, "48", false, 24); check(c, x, y + 76, "60", true, 24);
  field(c, L + W * 0.68, y, W * 0.32, 92, "PAYMENT DUE DAY");
  y += 112; say(c, "Purpose:", L, y + 10, 26, { w: 700 });
  x = L + 130; for (const [s, on] of [["Auto", false], ["Home improvement", true], ["Debt consolidation", false], ["Education", false], ["Other", false]]) x = check(c, x, y + 10, s, on, 26);
  y = secBar(c, L, y + 44, W, "2. APPLICANT INFORMATION") + 14;
  field(c, L, y, W * 0.4, 88, "FIRST NAME"); field(c, L + W * 0.42, y, W * 0.16, 88, "M.I."); field(c, L + W * 0.6, y, W * 0.4, 88, "LAST NAME"); y += 104;
  field(c, L, y, W * 0.28, 88, "DATE OF BIRTH (MM/DD/YYYY)"); field(c, L + W * 0.3, y, W * 0.34, 88, "SOCIAL SECURITY NUMBER"); field(c, L + W * 0.66, y, W * 0.34, 88, "HOME PHONE"); y += 104;
  field(c, L, y, W * 0.52, 88, "STREET ADDRESS"); field(c, L + W * 0.54, y, W * 0.22, 88, "CITY"); field(c, L + W * 0.78, y, W * 0.09, 88, "STATE"); field(c, L + W * 0.89, y, W * 0.11, 88, "ZIP"); y += 104;
  field(c, L, y, W * 0.22, 88, "YEARS AT ADDRESS"); x = L + W * 0.25; say(c, "Housing:", x, y + 56, 26, { w: 700 }); x += 120; x = check(c, x, y + 56, "Own", false); x = check(c, x, y + 56, "Rent", true); check(c, x, y + 56, "Other", false);
  field(c, L + W * 0.66, y, W * 0.34, 88, "EMAIL ADDRESS"); y += 104;
  y = secBar(c, L, y + 6, W, "3. EMPLOYMENT AND INCOME") + 14;
  field(c, L, y, W * 0.48, 88, "EMPLOYER"); field(c, L + W * 0.5, y, W * 0.32, 88, "POSITION / TITLE"); field(c, L + W * 0.84, y, W * 0.16, 88, "YEARS"); y += 104;
  field(c, L, y, W * 0.32, 88, "GROSS MONTHLY INCOME  $"); field(c, L + W * 0.34, y, W * 0.32, 88, "OTHER INCOME  $"); field(c, L + W * 0.68, y, W * 0.32, 88, "SOURCE OF OTHER INCOME"); y += 104;
  y = secBar(c, L, y + 6, W, "4. CURRENT DEBTS") + 8;
  const cols = [0, 0.36, 0.58, 0.8, 1], heads = ["CREDITOR", "TYPE", "BALANCE", "MONTHLY PAYMENT"];
  c.fillStyle = "#E6ECF4"; c.fillRect(L, y, W, 44);
  heads.forEach((s, i) => say(c, s, L + cols[i] * W + 12, y + 31, 21, { w: 700, color: NAVY, track: 1 }));
  for (let r = 0; r <= 3; r++) rule(c, L, y + 44 + r * 54, R, 1.5, "rgba(27,34,48,0.5)");
  cols.forEach((q) => { c.fillStyle = "rgba(27,34,48,0.5)"; c.fillRect(L + q * W - (q === 1 ? 1.5 : 0), y, 1.5, 44 + 3 * 54); });
  y += 44 + 3 * 54 + 24;
  y = secBar(c, L, y, W, "5. AUTHORIZATION AND SIGNATURE") + 40;
  y = para(c, "By signing below, I certify that the information in this application is true and complete. I authorize the Lender to obtain a consumer credit report about me from one or more consumer reporting agencies, and to verify my employment and income, in connection with this application and any renewal, extension or review of the credit. I understand the Lender will rely on this information to decide whether to approve my request and on what terms.", L, y, W, 26, 36, { w: 400 }) + 30;
  signature(c, L + 30, y + 40, 420, 3); rule(c, L, y + 62, L + W * 0.6, 2); rule(c, L + W * 0.66, y + 62, R, 2);
  say(c, "Applicant signature", L, y + 94, 22, { w: 600, color: GREY }); say(c, "Date", L + W * 0.66, y + 94, 22, { w: 600, color: GREY });
  rule(c, L, h - 104, R, 1.5, "rgba(27,34,48,0.4)");
  say(c, "Equal Credit Opportunity Act notice on page 2.", L, h - 66, 21, { w: 500, color: GREY });
  say(c, "Form LA-100      Page 1 of 2", R, h - 66, 21, { w: 600, color: GREY, align: "right" });
});

export const insTex = () => canvasTex("r1eq_ins_v3", 1584, 2048, (c, w, h) => {
  paper(c, w, h, "#FCFCFA", 9);
  const L = 96, R = w - 96, W = R - L;
  c.fillStyle = "#0F4C5C"; c.fillRect(0, 0, w, 250);
  // an umbrella mark (the generic insurance glyph)
  c.fillStyle = "#FFFFFF"; c.beginPath(); c.arc(L + 56, 128, 50, Math.PI, 0); c.lineTo(L + 106, 128);
  for (let k = 3; k >= 0; k--) c.quadraticCurveTo(L + 6 + 25 * (k + 0.5), 108, L + 6 + 25 * k, 128);
  c.fill(); c.fillRect(L + 53, 126, 6, 56); c.strokeStyle = "#FFFFFF"; c.lineWidth = 6; c.beginPath(); c.arc(L + 44, 182, 12, 0, Math.PI); c.stroke();
  say(c, "INSURANCE", L + 150, 140, 92, { w: 800, color: "#FFFFFF", track: 3 });
  say(c, "APPLICATION FOR AUTO AND HOME COVERAGE", L + 152, 196, 30, { w: 600, color: "#CFE7EC", track: 2 });
  let y = 312;
  say(c, "Quote no.", L, y, 24, { w: 600, color: GREY }); rule(c, L + 120, y + 4, L + 520, 1.5, "rgba(27,34,48,0.5)");
  say(c, "Policy period:", L + W * 0.5, y, 24, { w: 600, color: GREY }); let x = L + W * 0.5 + 180; x = check(c, x, y, "6 months", true, 24); check(c, x, y, "12 months", false, 24);
  y = secBar(c, L, y + 40, W, "APPLICANT", "#0F4C5C") + 14;
  field(c, L, y, W * 0.5, 88, "NAMED INSURED"); field(c, L + W * 0.52, y, W * 0.24, 88, "DATE OF BIRTH"); field(c, L + W * 0.78, y, W * 0.22, 88, "LICENSE STATE"); y += 104;
  field(c, L, y, W * 0.62, 88, "GARAGING ADDRESS"); field(c, L + W * 0.64, y, W * 0.36, 88, "PHONE"); y += 120;
  y = secBar(c, L, y, W, "VEHICLES", "#0F4C5C") + 8;
  const vc = [0, 0.12, 0.34, 0.56, 1], vh = ["YEAR", "MAKE", "MODEL", "VEHICLE ID NUMBER (VIN)"];
  c.fillStyle = "#E3EEF0"; c.fillRect(L, y, W, 44); vh.forEach((s, i) => say(c, s, L + vc[i] * W + 12, y + 31, 21, { w: 700, color: "#0F4C5C", track: 1 }));
  for (let r = 0; r <= 2; r++) rule(c, L, y + 44 + r * 54, R, 1.5, "rgba(27,34,48,0.5)");
  vc.forEach((q) => { c.fillStyle = "rgba(27,34,48,0.5)"; c.fillRect(L + q * W - (q === 1 ? 1.5 : 0), y, 1.5, 44 + 2 * 54); });
  y += 44 + 2 * 54 + 24;
  y = secBar(c, L, y, W, "COVERAGE REQUESTED", "#0F4C5C") + 46;
  const rows = [["Bodily injury liability", ["25/50", "50/100", "100/300"], 2], ["Property damage liability", ["25,000", "50,000", "100,000"], 1], ["Collision deductible", ["250", "500", "1,000"], 1], ["Comprehensive deductible", ["250", "500", "1,000"], 1], ["Uninsured motorist", ["Reject", "25/50", "100/300"], 2], ["Homeowners dwelling", ["Yes", "No", ""], 0]];
  rows.forEach(([lab, opts, on], i) => {
    say(c, lab, L, y, 27, { w: 600 }); let xx = L + W * 0.45;
    opts.forEach((o, k) => { if (o) xx = check(c, xx, y, o, k === on, 26); xx = L + W * 0.45 + (k + 1) * W * 0.18; });
    rule(c, L, y + 18, R, 1, "rgba(27,34,48,0.18)"); y += 58;
  });
  y += 10;
  y = secBar(c, L, y, W, "CONSUMER REPORT NOTICE", "#0F4C5C") + 40;
  y = para(c, "In connection with this application we may obtain information from a consumer reporting agency, including your credit history, to help determine your eligibility and your premium. Information we obtain may be used to calculate a credit-based insurance score. You may request a copy of any report we use, and the name of the agency that provided it.", L, y, W, 26, 36) + 30;
  signature(c, L + 40, y + 36, 380, 8); rule(c, L, y + 58, L + W * 0.6, 2); rule(c, L + W * 0.66, y + 58, R, 2);
  say(c, "Applicant signature", L, y + 90, 22, { w: 600, color: GREY }); say(c, "Date", L + W * 0.66, y + 90, 22, { w: 600, color: GREY });
  say(c, "Form INS-APP 2      Page 1 of 3", R, h - 66, 21, { w: 600, color: GREY, align: "right" });
});

/** a smaller form (the "other services"): a coloured top band with its title, fields, a credit line, a signature */
const smallForm = (key, title, sub, color, rowsSpec, notice, seed) => canvasTex(key, 1210, 1576, (c, w, h) => {
  paper(c, w, h, "#FBFBF8", seed);
  const L = 70, R = w - 70, W = R - L;
  c.fillStyle = color; c.fillRect(0, 0, w, 210);
  say(c, title, L, 112, title.length > 18 ? 70 : 80, { w: 800, color: "#FFFFFF", track: 2 });
  say(c, sub, L + 2, 170, 28, { w: 600, color: "rgba(255,255,255,0.82)", track: 1.5 });
  let y = 250;
  for (const row of rowsSpec) {
    if (row.sec) { c.fillStyle = color; c.fillRect(L, y, W, 40); say(c, row.sec, L + 14, y + 29, 22, { w: 800, color: "#FFFFFF", track: 2 }); y += 52; continue; }
    if (row.checks) { let x = L; say(c, row.label, x, y + 30, 24, { w: 700 }); x += row.lw || 170; for (const [s, on] of row.checks) x = check(c, x, y + 30, s, on, 24); y += 56; continue; }
    let x = L; for (const [lab, frac, val] of row) { field(c, x, y, W * frac - 12, 82, lab, val, { lpx: 19, vpx: 30 }); x += W * frac; }
    y += 96;
  }
  y += 16; c.fillStyle = "#EEF2F7"; c.fillRect(L, y, W, 200); c.fillStyle = color; c.fillRect(L, y, 8, 200);
  para(c, notice, L + 30, y + 46, W - 50, 24, 34, { w: 500 });
  y += 250;
  signature(c, L + 30, y + 30, 330, seed); rule(c, L, y + 50, L + W * 0.58, 2); rule(c, L + W * 0.64, y + 50, R, 2);
  say(c, "Signature", L, y + 82, 21, { w: 600, color: GREY }); say(c, "Date", L + W * 0.64, y + 82, 21, { w: 600, color: GREY });
  say(c, "Page 1", R, h - 50, 20, { w: 600, color: GREY, align: "right" });
});
export const leaseTex = () => smallForm("r1eq_lease_v1", "VEHICLE LEASE", "MOTOR VEHICLE LEASE AGREEMENT", "#7A2E2E", [
  { sec: "LESSEE" }, [["LESSEE NAME", 0.6], ["DATE OF BIRTH", 0.4]], [["ADDRESS", 1]],
  { sec: "VEHICLE" }, [["YEAR", 0.2], ["MAKE / MODEL", 0.5], ["COLOR", 0.3]], [["VEHICLE ID NUMBER", 1]],
  { label: "Term:", checks: [["24 mo", false], ["36 mo", true], ["48 mo", false]] }, [["MONTHLY PAYMENT  $", 0.5], ["MILES PER YEAR", 0.5]],
], "Lease approval is subject to a review of your credit. You authorize the Lessor and its assignee to obtain your consumer credit report.", 21);
export const rentalTex = () => smallForm("r1eq_rental_v1", "RENTAL APPLICATION", "APARTMENT LEASE", "#2E5A3A", [
  { sec: "THE UNIT" }, [["PROPERTY / UNIT NO.", 0.6], ["BEDROOMS", 0.4]], [["DESIRED MOVE-IN DATE", 0.5], ["MONTHLY RENT  $", 0.5]],
  { sec: "APPLICANT" }, [["FULL NAME", 1]], [["CURRENT ADDRESS", 0.7], ["YEARS THERE", 0.3]], [["EMPLOYER", 0.6], ["MONTHLY INCOME  $", 0.4]],
  { label: "Pets:", lw: 110, checks: [["None", true], ["Cat", false], ["Dog", false]] },
], "Applicant authorizes the landlord to obtain a credit report and a tenant screening report. A non-refundable application fee is due with this form.", 33);
export const phoneTex = () => smallForm("r1eq_wireless_v1", "WIRELESS SERVICE", "SERVICE AGREEMENT", "#4A3B7A", [
  { sec: "ACCOUNT HOLDER" }, [["NAME", 0.6], ["DATE OF BIRTH", 0.4]], [["BILLING ADDRESS", 1]],
  { sec: "PLAN AND DEVICE" }, [["PLAN", 0.5], ["NUMBER OF LINES", 0.5]], [["DEVICE", 0.6], ["PAYMENT", 0.4]],
  { label: "Port number:", lw: 190, checks: [["Yes", true], ["No", false]] }, [["MONTHLY SERVICE CHARGE  $", 1]],
], "A credit check is required for postpaid service and device financing. Your credit history may decide your deposit and your plan options.", 45);

// ── the credit card face (ISO ID-1 85.60 × 53.98 mm): navy, chip, contactless mark, embossed sample number, name, expiry ──
export const CARD = { w: 0.0856, l: 0.05398, r: 0.00318, th: 0.00076 };
const CARD_NUM = ["4417", "1234", "5678", "9113"];   // a sample (test-style) number
export const cardTex = () => canvasTex("r1eq_card_v2", 2048, 1292, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#1B4A86"); g.addColorStop(0.5, "#0E2C57"); g.addColorStop(1, "#0A1D3B");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  // a fine guilloche wave pattern
  c.lineWidth = 1.6; for (let k = 0; k < 60; k++) { c.strokeStyle = `rgba(160,200,255,${0.05 + 0.03 * (k % 3)})`; c.beginPath(); for (let x = 0; x <= w; x += 12) { const y = h * 0.15 + k * 18 + 40 * Math.sin(x / 140 + k * 0.35) + 22 * Math.sin(x / 57 + k); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
  const sh = c.createLinearGradient(0, 0, w, 0); sh.addColorStop(0, "rgba(255,255,255,0.08)"); sh.addColorStop(0.4, "rgba(255,255,255,0)"); c.fillStyle = sh; c.fillRect(0, 0, w, h);
  say(c, "COMMUNITY LENDING", 120, 190, 76, { w: 800, color: "#FFFFFF", track: 4 });
  say(c, "PLATINUM", w - 120, 190, 54, { w: 600, color: "rgba(220,230,245,0.85)", align: "right", track: 6 });
  // the EMV chip: gold plate, contact pads, separations
  const cx = 230, cy = 400, cw = 250, ch = 196;
  const cg = c.createLinearGradient(cx, cy, cx + cw, cy + ch); cg.addColorStop(0, "#F3DD9A"); cg.addColorStop(0.5, "#D2AE5C"); cg.addColorStop(1, "#A9833A");
  c.fillStyle = cg; rr(c, cx, cy, cw, ch, 30); c.fill();
  c.strokeStyle = "rgba(95,70,25,0.85)"; c.lineWidth = 5;
  c.beginPath(); c.moveTo(cx, cy + ch / 2); c.lineTo(cx + cw * 0.32, cy + ch / 2); c.moveTo(cx + cw * 0.68, cy + ch / 2); c.lineTo(cx + cw, cy + ch / 2);
  c.moveTo(cx, cy + ch * 0.27); c.lineTo(cx + cw * 0.32, cy + ch * 0.27); c.moveTo(cx, cy + ch * 0.73); c.lineTo(cx + cw * 0.32, cy + ch * 0.73);
  c.moveTo(cx + cw * 0.68, cy + ch * 0.27); c.lineTo(cx + cw, cy + ch * 0.27); c.moveTo(cx + cw * 0.68, cy + ch * 0.73); c.lineTo(cx + cw, cy + ch * 0.73);
  c.stroke(); rr(c, cx + cw * 0.32, cy + ch * 0.18, cw * 0.36, ch * 0.64, 18); c.stroke();
  // contactless mark
  c.strokeStyle = "rgba(255,255,255,0.85)"; c.lineWidth = 9; c.lineCap = "round"; for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(560, 500, 30 + k * 26, -0.7, 0.7); c.stroke(); }
  // embossed number: silver-faced characters with a lit upper-left edge and a dark lower-right edge
  const emb = (s, x, y, px, track = 0) => {
    c.font = F(700, px); if ("letterSpacing" in c) c.letterSpacing = `${track}px`; c.textAlign = "left";
    c.fillStyle = "rgba(0,0,0,0.55)"; c.fillText(s, x + 4, y + 4);
    c.fillStyle = "rgba(255,255,255,0.85)"; c.fillText(s, x - 2, y - 2);
    const sg = c.createLinearGradient(0, y - px, 0, y); sg.addColorStop(0, "#F4F6FA"); sg.addColorStop(1, "#AEB6C4"); c.fillStyle = sg; c.fillText(s, x, y);
    if ("letterSpacing" in c) c.letterSpacing = "0px";
  };
  CARD_NUM.forEach((q, i) => emb(q, 190 + i * 430, 830, 138, 14));
  say(c, "VALID", 780, 935, 26, { w: 700, color: "rgba(230,236,245,0.9)" }); say(c, "THRU", 780, 965, 26, { w: 700, color: "rgba(230,236,245,0.9)" });
  emb("04/28", 880, 975, 76, 6);
  emb("A. MORGAN", 190, 1150, 84, 8);
  // a generic network-style badge: two overlapping translucent discs would be a brand — use a plain word mark instead
  say(c, "CREDIT", w - 130, 1150, 72, { w: 800, color: "#FFFFFF", align: "right", track: 8 });
});
/** the embossing as a bump map (white = raised) */
export const cardBump = () => canvasTex("r1eq_cardb_v2", 1024, 646, (c, w, h) => {
  c.fillStyle = "#000"; c.fillRect(0, 0, w, h); c.fillStyle = "#FFF"; c.font = F(700, 69); c.textAlign = "left"; if ("letterSpacing" in c) c.letterSpacing = "7px";
  CARD_NUM.forEach((q, i) => c.fillText(q, 95 + i * 215, 415)); c.font = F(700, 38); c.fillText("04/28", 440, 487); c.font = F(700, 42); c.fillText("A. MORGAN", 95, 575);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
});

// ── the smartphone's lock screen (on the wireless agreement): status bar, clock, a notification, the bottom controls ──
export const lockTex = () => canvasTex("r1eq_lock_v1", 1032, 2236, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w * 0.6, h); g.addColorStop(0, "#0C2A5C"); g.addColorStop(0.45, "#1E5AA8"); g.addColorStop(0.75, "#3B86C9"); g.addColorStop(1, "#102E5E");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let k = 0; k < 7; k++) { c.fillStyle = `rgba(255,255,255,${0.04 + 0.02 * k})`; c.beginPath(); c.moveTo(0, h * (0.55 + k * 0.05)); c.bezierCurveTo(w * 0.3, h * (0.45 + k * 0.05), w * 0.7, h * (0.7 + k * 0.04), w, h * (0.5 + k * 0.06)); c.lineTo(w, h); c.lineTo(0, h); c.closePath(); c.fill(); }
  // status bar
  say(c, "LTE", 110, 92, 40, { w: 700, color: "#FFFFFF" });
  c.fillStyle = "#FFFFFF"; for (let i = 0; i < 4; i++) c.fillRect(w - 300 + i * 18, 84 - 10 - i * 7, 12, 10 + i * 7);
  c.strokeStyle = "#FFFFFF"; c.lineWidth = 6; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(w - 196, 90, 10 + k * 12, -2.3, -0.84); c.stroke(); }
  rr(c, w - 150, 58, 76, 36, 10); c.lineWidth = 4; c.stroke(); c.fillRect(w - 144, 64, 54, 24); c.fillRect(w - 70, 68, 6, 16);
  // the padlock and the clock
  c.lineWidth = 8; c.beginPath(); c.arc(w / 2, 230, 22, Math.PI, 0); c.stroke(); rr(c, w / 2 - 34, 228, 68, 52, 10); c.fill();
  say(c, "Thursday, 10:24", w / 2, 380, 46, { w: 600, color: "rgba(255,255,255,0.9)", align: "center" });
  say(c, "10:24", w / 2, 640, 250, { w: 600, color: "#FFFFFF", align: "center" });
  // the notification card
  c.fillStyle = "rgba(245,247,252,0.88)"; rr(c, 50, 1180, w - 100, 230, 46); c.fill();
  c.fillStyle = "#4A3B7A"; rr(c, 90, 1222, 96, 96, 22); c.fill();
  c.strokeStyle = "#FFFFFF"; c.lineWidth = 7; c.beginPath(); c.arc(138, 1290, 14, 0, Math.PI * 2); c.stroke(); for (let k = 1; k < 3; k++) { c.beginPath(); c.arc(138, 1290, 14 + k * 16, -2.4, -0.74); c.stroke(); }
  say(c, "WIRELESS", 214, 1252, 32, { w: 700, color: "#3A4150", track: 2 }); say(c, "now", w - 96, 1252, 32, { w: 500, color: "#6A7180", align: "right" });
  say(c, "Credit check complete", 214, 1306, 40, { w: 700, color: "#111827" });
  say(c, "Your service agreement is ready to sign.", 214, 1360, 36, { w: 500, color: "#2A3140" });
  // flashlight and camera buttons, the home bar
  for (const x of [170, w - 170]) { c.fillStyle = "rgba(20,30,50,0.45)"; c.beginPath(); c.arc(x, h - 260, 76, 0, Math.PI * 2); c.fill(); }
  c.fillStyle = "#FFFFFF"; rr(c, 156, h - 300, 28, 60, 6); c.fill(); c.fillRect(150, h - 306, 40, 14);
  rr(c, w - 214, h - 286, 88, 60, 12); c.fill(); c.fillStyle = "rgba(20,30,50,0.9)"; c.beginPath(); c.arc(w - 170, h - 256, 18, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#FFFFFF"; rr(c, w / 2 - 140, h - 46, 280, 12, 6); c.fill();
});

// the key fob's buttons (lock, unlock, trunk, panic) — one icon per canvas
export const fobIcon = (k) => canvasTex("r1eq_fob_" + k, 256, 256, (c, w, h) => {
  c.fillStyle = k === 3 ? "#7A1F1F" : "#24272D"; c.fillRect(0, 0, w, h);
  c.strokeStyle = "#D9DDE3"; c.fillStyle = "#D9DDE3"; c.lineWidth = 12; c.lineCap = "round";
  if (k === 0 || k === 1) { rr(c, 84, 122, 88, 72, 10); c.fill(); c.beginPath(); if (k === 0) c.arc(128, 122, 28, Math.PI, 0); else c.arc(150, 104, 28, Math.PI, -0.2); c.stroke(); }
  if (k === 2) { c.beginPath(); c.moveTo(60, 150); c.lineTo(90, 100); c.lineTo(170, 100); c.lineTo(200, 150); c.lineTo(200, 180); c.lineTo(60, 180); c.closePath(); c.stroke(); c.beginPath(); c.moveTo(150, 100); c.lineTo(190, 70); c.stroke(); }
  if (k === 3) { say(c, "PANIC", 128, 148, 46, { w: 800, color: "#F2D9D9", align: "center" }); }
});

// ═══════════════════════════════════════ THE COURT ═══════════════════════════════════════
const caption = (c, w, L, R, y0) => {
  say(c, "UNITED STATES DISTRICT COURT", w / 2, y0, 50, { w: 800, align: "center", track: 3 });
  say(c, "FOR THE NORTHERN DISTRICT OF GEORGIA", w / 2, y0 + 64, 40, { w: 700, align: "center", track: 2 });
  say(c, "ATLANTA DIVISION", w / 2, y0 + 118, 36, { w: 700, align: "center", track: 2 });
  let y = y0 + 200;
  say(c, "IN RE: EQUIFAX FAIR CREDIT", L, y, 36, { w: 700 }); say(c, "REPORTING ACT LITIGATION", L, y + 50, 36, { w: 700 });
  for (let i = 0; i < 4; i++) say(c, ")", L + 700, y - 20 + i * 44, 36, { w: 500 });
  say(c, "Civil Action No.", L + 790, y, 36, { w: 500 }); say(c, "1:22-cv-3072-LMM-CCB", L + 790, y + 50, 40, { w: 800 });
  rule(c, L, y + 110, L + 700, 2);
  return y + 160;
};
const pleadingMargin = (c, h) => {
  c.fillStyle = "rgba(170,40,40,0.45)"; c.fillRect(112, 0, 3, h); c.fillRect(120, 0, 3, h);
  for (let i = 1; i <= 28; i++) say(c, String(i), 92, 96 + i * 68, 24, { w: 500, color: "rgba(60,64,72,0.8)", align: "right" });
};
// the defence filing on the counsel table: the caption, its title, the heading EQUIFAX DENIES WRONGDOING, real body text, a highlighted line
export const FILING = { hY0: 0.415, hY1: 0.53 };   // canvas fraction (top→bottom) of the heading + the highlighted sentence (for the camera)
export const filingTex = () => canvasTex("r1eq_filing_v1", 1584, 2048, (c, w, h) => {
  paper(c, w, h, "#FAF9F4", 17); pleadingMargin(c, h);
  const L = 170, R = w - 110, W = R - L;
  let y = caption(c, w, L, R, 120);
  say(c, "DEFENDANT EQUIFAX INC.'S ANSWER AND", w / 2 + 30, y, 40, { w: 800, align: "center", track: 1 });
  say(c, "DEFENSES TO PLAINTIFFS' COMPLAINT", w / 2 + 30, y + 52, 40, { w: 800, align: "center", track: 1 });
  y += 120;
  y = para(c, "Defendant Equifax Inc. (\"Equifax\"), by its undersigned counsel, answers the Complaint as follows. Except as expressly admitted below, Equifax denies each and every allegation of the Complaint.", L, y, W, 31, 46, { indent: 70 }) + 46;
  // the heading (a brief's argument heading: bold caps)
  say(c, "I.", L, y + 66, 86, { w: 800, color: NAVY });
  say(c, "EQUIFAX DENIES", L + 110, y + 66, 86, { w: 800, color: NAVY, track: 1 });
  say(c, "WRONGDOING", L + 110, y + 160, 86, { w: 800, color: NAVY, track: 1 });
  y += 236;
  // the highlighted sentence (a yellow highlighter pass under it)
  c.font = F(600, 44); const hs = "Equifax denies that it violated the law.", hw = c.measureText(hs).width;
  c.fillStyle = "rgba(255,226,70,0.55)"; c.beginPath(); c.moveTo(L + 60, y - 42); c.lineTo(L + 80 + hw, y - 46); c.lineTo(L + 84 + hw, y + 14); c.lineTo(L + 62, y + 16); c.closePath(); c.fill();
  say(c, hs, L + 70, y, 44, { w: 600 });
  y += 60;
  y = para(c, "Equifax specifically denies that it violated the Fair Credit Reporting Act, and denies that Plaintiffs or any member of the putative class are entitled to damages, restitution or any other relief. Equifax further denies that this action may be maintained as a class action.", L, y, W, 31, 46) + 46;
  say(c, "II.", L, y, 40, { w: 800, color: NAVY }); say(c, "RESPONSES TO NUMBERED PARAGRAPHS", L + 80, y, 40, { w: 800, color: NAVY, track: 1 });
  y += 62;
  y = para(c, "1.   Paragraph 1 states legal conclusions to which no response is required. To the extent a response is required, Equifax admits only that it is a consumer reporting agency and denies the remaining allegations of Paragraph 1.", L, y, W, 31, 46) + 26;
  y = para(c, "2.   Equifax lacks knowledge or information sufficient to form a belief about the truth of the allegations of Paragraph 2, and therefore denies them.", L, y, W, 31, 46);
  rule(c, L, h - 120, R, 1.5, "rgba(27,34,48,0.4)");
  say(c, "1", w / 2, h - 70, 28, { w: 600, align: "center" });
});
// the settlement agreement's cover page, on the bench beside the gavel
export const settleTex = () => canvasTex("r1eq_settle_v1", 1584, 2048, (c, w, h) => {
  paper(c, w, h, "#FBFAF6", 23);
  const L = 130, R = w - 130, W = R - L;
  let y = caption(c, w, L, R, 130);
  rule(c, L, y, R, 4, NAVY);
  say(c, "CLASS ACTION", w / 2, y + 120, 64, { w: 700, align: "center", track: 10, color: NAVY });
  say(c, "SETTLEMENT", w / 2, y + 330, 232, { w: 800, align: "center", track: 2, color: NAVY });
  say(c, "AGREEMENT AND RELEASE", w / 2, y + 440, 72, { w: 700, align: "center", track: 6, color: NAVY });
  rule(c, L, y + 500, R, 4, NAVY);
  y += 580;
  y = para(c, "This Settlement Agreement is entered into by Plaintiffs, individually and on behalf of the Settlement Class, and Defendant Equifax Inc. The settlement is a compromise of disputed claims. Equifax denies that it violated the law.", L, y, W, 31, 46) + 30;
  y = para(c, "Settlement Fund. Equifax shall pay $100,000,000 into a non-reversionary Settlement Fund, from which payments to Settlement Class Members who submit valid claims will be made.", L, y, W, 31, 46) + 50;
  signature(c, L + 40, y + 50, 380, 5); signature(c, L + W * 0.56 + 40, y + 50, 380, 9);
  rule(c, L, y + 72, L + W * 0.44, 2); rule(c, L + W * 0.56, y + 72, R, 2);
  say(c, "Class Counsel", L, y + 108, 28, { w: 600, color: GREY }); say(c, "Counsel for Equifax Inc.", L + W * 0.56, y + 108, 28, { w: 600, color: GREY });
  say(c, "Dated: ____________", L, y + 170, 28, { w: 500, color: GREY });
  rule(c, L, h - 120, R, 1.5, "rgba(27,34,48,0.4)"); say(c, "1", w / 2, h - 70, 28, { w: 600, align: "center" });
});
/** a legal pad page with real handwritten-style notes (Figtree italic is not loaded: an upright light weight in pen blue) */
export const padTex = () => canvasTex("r1eq_pad_v1", 1024, 1408, (c, w, h) => {
  c.fillStyle = "#F4E9A8"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1200; i++) { c.fillStyle = `rgba(120,100,40,${0.03 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h, 2, 1); }
  c.fillStyle = "rgba(70,110,170,0.5)"; for (let y = 190; y < h; y += 52) c.fillRect(0, y, w, 2);
  c.fillStyle = "rgba(200,60,60,0.6)"; c.fillRect(140, 0, 3, h); c.fillRect(148, 0, 3, h);
  const notes = ["Hearing notes", "- class period Mar 17 - Apr 8, 2022", "- coding issue: scores sent to lenders", "- Equifax denies the claims", "- settlement: claims process", "- notice to class members"];
  notes.forEach((s, i) => say(c, s, 170, 176 + (i + 1) * 52 - 12, i ? 34 : 38, { w: i ? 400 : 700, color: PEN }));
});
/** the court seal (bronze relief): ring text, stars, the shield with its stripes and chief, olive branch and arrows. Also its bump. */
const sealDraw = (c, w, h, bump) => {
  const cx = w / 2, cy = h / 2, R = w * 0.48;
  const col = (a, b) => (bump ? b : a);
  c.fillStyle = col("#8A6A34", "#000"); c.fillRect(0, 0, w, h);
  c.fillStyle = col("#B68D4A", "#8A8A8A"); c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.fill();
  c.lineWidth = w * 0.02; c.strokeStyle = col("#D9B46A", "#FFF"); c.beginPath(); c.arc(cx, cy, R * 0.97, 0, Math.PI * 2); c.stroke();
  c.lineWidth = w * 0.01; c.beginPath(); c.arc(cx, cy, R * 0.72, 0, Math.PI * 2); c.stroke();
  // ring text: top arc reads clockwise, bottom arc reads left→right upright
  const arcText = (s, rad, mid, top, px) => {
    c.font = F(800, px); c.fillStyle = col("#E9C982", "#FFF"); c.textAlign = "center"; c.textBaseline = "middle";
    const widths = [...s].map((ch) => c.measureText(ch).width + px * 0.12), tot = widths.reduce((a, b) => a + b, 0), span = tot / rad;
    let a = top ? mid - span / 2 : mid + span / 2;
    [...s].forEach((ch, i) => {
      const da = widths[i] / rad, ac = top ? a + da / 2 : a - da / 2;
      c.save(); c.translate(cx + rad * Math.cos(ac), cy + rad * Math.sin(ac)); c.rotate(top ? ac + Math.PI / 2 : ac - Math.PI / 2); c.fillText(ch, 0, 0); c.restore();
      a = top ? a + da : a - da;
    });
  };
  arcText("UNITED STATES DISTRICT COURT", R * 0.845, -Math.PI / 2, true, w * 0.062);
  arcText("NORTHERN DISTRICT OF GEORGIA", R * 0.845, Math.PI / 2, false, w * 0.056);
  const star = (x, y, r) => { c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r * 0.4 : r; c.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } c.closePath(); c.fill(); };
  c.fillStyle = col("#E9C982", "#FFF"); star(cx - R * 0.845, cy, w * 0.022); star(cx + R * 0.845, cy, w * 0.022);
  // the inner field: 13 stars in an arc, the shield, the olive branch (left) and the arrows (right)
  for (let i = 0; i < 13; i++) { const a = -Math.PI * 0.82 + i * (Math.PI * 0.64 / 12); star(cx + R * 0.56 * Math.cos(a), cy + R * 0.56 * Math.sin(a) + R * 0.05, w * 0.018); }
  const sw = R * 0.5, sh = R * 0.6, sx = cx - sw / 2, sy = cy - sh * 0.42;
  const shield = () => { c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + sw, sy); c.lineTo(sx + sw, sy + sh * 0.55); c.quadraticCurveTo(sx + sw, sy + sh * 0.9, cx, sy + sh); c.quadraticCurveTo(sx, sy + sh * 0.9, sx, sy + sh * 0.55); c.closePath(); };
  c.fillStyle = col("#C99E55", "#CCC"); shield(); c.fill();
  c.save(); shield(); c.clip();
  c.fillStyle = col("#7E5E2C", "#555"); c.fillRect(sx, sy, sw, sh * 0.28);
  for (let i = 0; i < 13; i++) if (i % 2 === 0) { c.fillStyle = col("#9C7A40", "#666"); c.fillRect(sx + i * sw / 13, sy + sh * 0.28, sw / 13, sh); }
  c.restore();
  c.lineWidth = w * 0.008; c.strokeStyle = col("#E2BE78", "#FFF"); shield(); c.stroke();
  // olive branch
  c.strokeStyle = col("#D6B06A", "#EEE"); c.lineWidth = w * 0.007; c.beginPath(); c.moveTo(cx - sw * 0.55, cy + sh * 0.62); c.quadraticCurveTo(cx - sw * 0.95, cy + sh * 0.2, cx - sw * 0.82, cy - sh * 0.3); c.stroke();
  for (let k = 0; k < 8; k++) { const t = k / 8, x = cx - sw * (0.58 + 0.33 * Math.sin(t * 2.2)), y = cy + sh * (0.6 - 0.9 * t); c.fillStyle = col("#D6B06A", "#EEE"); c.save(); c.translate(x, y); c.rotate(-0.9 + (k % 2) * 1.6); c.beginPath(); c.ellipse(w * 0.018, 0, w * 0.022, w * 0.008, 0, 0, Math.PI * 2); c.fill(); c.restore(); }
  // arrows
  for (let k = 0; k < 3; k++) { const x0 = cx + sw * (0.55 + 0.05 * k), y0 = cy + sh * 0.62, x1 = cx + sw * (0.85 + 0.03 * k), y1 = cy - sh * (0.25 - 0.06 * k); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - w * 0.012, y1 + w * 0.03); c.lineTo(x1 + w * 0.016, y1 + w * 0.024); c.closePath(); c.fill(); }
  // a ribbon under the shield
  c.fillStyle = col("#C99E55", "#BBB"); c.beginPath(); c.moveTo(cx - sw * 0.55, cy + sh * 0.7); c.quadraticCurveTo(cx, cy + sh * 0.82, cx + sw * 0.55, cy + sh * 0.7); c.lineTo(cx + sw * 0.5, cy + sh * 0.79); c.quadraticCurveTo(cx, cy + sh * 0.92, cx - sw * 0.5, cy + sh * 0.79); c.closePath(); c.fill();
  if (!bump) for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "40,25,5" : "255,235,190"},${0.05 * rnd(i * 3)})`; c.fillRect(rnd(i * 7) * w, rnd(i * 11) * h, 2, 2); }
};
export const sealTex = () => canvasTex("r1eq_seal_v1", 1536, 1536, (c, w, h) => sealDraw(c, w, h, false));
export const sealBump = () => canvasTex("r1eq_sealb_v1", 1024, 1024, (c, w, h) => sealDraw(c, w, h, true));
/** a small brass name plate for the bench front */
export const benchPlateTex = () => canvasTex("r1eq_plate_v1", 1024, 160, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#E6C98A"); g.addColorStop(0.5, "#C9A25A"); g.addColorStop(1, "#9C7A3C"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = "#7A5A28"; c.lineWidth = 6; c.strokeRect(10, 10, w - 20, h - 20);
  say(c, "UNITED STATES DISTRICT COURT", w / 2, 102, 58, { w: 800, color: "#3A2A10", align: "center", track: 4 });
});
