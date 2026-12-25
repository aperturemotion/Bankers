// @ts-nocheck
// ★ V47 rev 2 builder R2 — every printed surface of the porch, the post office and the hall, as REAL documents (Timur 2026-12-21:
//   "no gray lines … actual words … how it looks in real life … don't make any blurs"). Real text only, sharp, no blur filter anywhere.
//   Facts from FACTCHECK.md / the court-approved class notice (scratchpad/class_notice_text.txt): case No. 1:22-cv-3072-LMM-CCB (N.D. Ga.),
//   March 17 – April 8, 2022, $95–$280 estimate, claim deadline December 28, 2026, the administrator's P.O. Box 301132, Los Angeles,
//   CA 90030-1132, the website and phone. SAMPLE values (marked as such by context): claim ID EQF-4K7Q-92MD, PIN, cheque number, the
//   addressee "JORDAN SAMPLE" at the porch's house number 1247.
import { canvasTex, rnd } from "./kit";
import { FIG } from "./req_kit";
import { ACCENT } from "../bnx/fonts";

export const NAVY = "#0B1F3A", BLUE = "#1F5FAE", INK = "#1B2230";
const MONO = `"JetBrains Mono", monospace`;
const SITE = "www.EquifaxFairCreditReportingSettlement.com";
const CASE = "No. 1:22-cv-3072-LMM-CCB (N.D. Ga.)";

const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
/** one line of text; size = CAP height in px (Figtree cap ≈ 0.7 em) */
export const T = (c, s, x, y, cap, { w = 600, color = INK, align = "left", track = 0, font = FIG, italic = false } = {}) => {
  c.font = `${italic ? "italic " : ""}${w} ${cap / 0.7}px ${font}`; c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic";
  if ("letterSpacing" in c) c.letterSpacing = `${track}px`;
  c.fillText(s, x, y);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  return c.measureText(s).width;
};
/** a wrapped paragraph of real words; returns the y after it */
export const P = (c, s, x, y, maxW, cap, lh, o = {}) => {
  c.font = `${o.w || 400} ${cap / 0.7}px ${o.font || FIG}`;
  const words = s.split(" "); let line = "";
  for (const wd of words) {
    const t = line ? line + " " + wd : wd;
    if (c.measureText(t).width > maxW && line) { T(c, line, x, y, cap, o); y += lh; line = wd; } else line = t;
  }
  if (line) { T(c, line, x, y, cap, o); y += lh; }
  return y;
};
const rule = (c, x0, x1, y, lw, col = INK) => { c.fillStyle = col; c.fillRect(x0, y, x1 - x0, lw); };
// paper tone and fibres (very faint, even: no darker region)
const paper = (c, w, h, base, seed, a = 0.025) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(80,85,95,${a * rnd(seed + i * 3)})`; c.fillRect(rnd(seed + i * 7) * w, rnd(seed + i * 11) * h, 1 + 4 * rnd(i * 13 + seed), 1); }
};
// a US Intelligent-Mail-style barcode (4-state bars) — a generic postal barcode
const imb = (c, x, y, n, pitch, hh, seed) => {
  c.fillStyle = INK;
  for (let i = 0; i < n; i++) { const s = Math.floor(rnd(seed + i) * 4); const top = s === 1 || s === 3, bot = s === 2 || s === 3; const y0 = y + (top ? 0 : hh * 0.33), y1 = y + (bot ? hh : hh * 0.67); c.fillRect(x + i * pitch, y0, pitch * 0.45, y1 - y0); }
};
// a cursive signature stroke (drawn, not a font) for the cheque
const signature = (c, x, y, s) => {
  c.save(); c.strokeStyle = "#13264A"; c.lineWidth = s * 0.045; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath();
  c.moveTo(x, y);
  const pts = [[0.1, -0.5], [0.18, 0.1], [0.25, -0.35], [0.32, 0.05], [0.4, -0.6], [0.45, 0.1], [0.55, -0.25], [0.62, 0.05], [0.7, -0.4], [0.78, 0.0], [0.86, -0.2], [1.0, -0.05], [1.2, -0.12]];
  for (let i = 0; i < pts.length; i++) { const [a, b] = pts[i]; const [pa, pb] = i ? pts[i - 1] : [0, 0]; c.quadraticCurveTo(x + ((pa + a) / 2) * s * 2.2 + s * 0.08, y + pb * s, x + a * s * 2.2, y + b * s); }
  c.stroke();
  c.beginPath(); c.moveTo(x + s * 0.2, y + s * 0.15); c.bezierCurveTo(x + s * 1.0, y + s * 0.05, x + s * 1.8, y + s * 0.25, x + s * 2.6, y + s * 0.02); c.stroke();
  c.restore();
};

// ══ PORCH: THE SETTLEMENT CHEQUE (a voucher cheque: the cheque on top, the remittance stub below the perforation) ══════════════════
// 8.5 × 7 in (0.216 × 0.178 m); the cheque body is the top 3.5 in. Line bottoms from the TOP edge (m) for the two rise stages.
export const CHQ = { w: 0.216, h: 0.178 };
export const CHQ_LINES = { amount: 0.0495, per: 0.0585, memo: 0.074 };
export const chequeTex = () => canvasTex("r2eq_cheque_v6", 2592, 2136, (c, w, h) => {
  const k = w / CHQ.w;                // 12000 px per metre
  const X = (m) => m * k;
  paper(c, w, h, "#F7F8F3", 11, 0.02);
  // ── the cheque body: security background (fine wavy guilloche in pale blue-green), micro-print border
  const top = X(0.089);
  const g = c.createLinearGradient(0, 0, w, top); g.addColorStop(0, "#E3EEF0"); g.addColorStop(0.5, "#EEF4EC"); g.addColorStop(1, "#E2ECF2");
  c.fillStyle = g; c.fillRect(0, 0, w, top);
  c.strokeStyle = "rgba(60,120,140,0.16)"; c.lineWidth = 2;
  for (let j = 0; j < 70; j++) { c.beginPath(); for (let x = 0; x <= w; x += 12) { const y = j * (top / 66) + 14 * Math.sin(x / 90 + j * 0.45) + 7 * Math.sin(x / 31 + j); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
  // a faint rosette (the security seal) behind the centre
  c.strokeStyle = "rgba(40,90,120,0.10)"; c.lineWidth = 2.5;
  for (let r = 0; r < 26; r++) { c.beginPath(); for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.02) { const R = X(0.02) + r * 9 + 18 * Math.sin(a * 12 + r * 0.4); const xx = X(0.11) + Math.cos(a) * R, yy = X(0.05) + Math.sin(a) * R * 0.8; a ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); }
  // micro-print border
  c.strokeStyle = "#2E5E73"; c.lineWidth = 5; c.strokeRect(X(0.004), X(0.004), w - X(0.008), top - X(0.008));
  const micro = "SECURITY FEATURES INCLUDED  DETAILS ON BACK  ORIGINAL DOCUMENT HAS A COLOURED BACKGROUND  ";
  c.font = `600 ${X(0.0014) / 0.7}px ${FIG}`; c.fillStyle = "#2E5E73"; c.textBaseline = "alphabetic"; c.textAlign = "left";
  let s = ""; while (c.measureText(s).width < w) s += micro; c.fillText(s, X(0.006), X(0.0062) + X(0.0014));
  // payer block (top left)
  T(c, "IN RE EQUIFAX FCRA LITIGATION", X(0.012), X(0.016), X(0.0037), { w: 800, color: NAVY, track: 2 });
  T(c, "SETTLEMENT FUND", X(0.012), X(0.0225), X(0.0034), { w: 700, color: NAVY, track: 2 });
  T(c, "Settlement Administrator", X(0.012), X(0.0277), X(0.0024), { w: 500 });
  T(c, "P.O. Box 301132, Los Angeles, CA 90030-1132", X(0.012), X(0.0317), X(0.0024), { w: 500 });
  // cheque number + date + bank (top right)
  T(c, "No. 0048217", w - X(0.012), X(0.016), X(0.0042), { w: 700, color: "#A3242E", align: "right", font: MONO });
  T(c, "SETTLEMENT FUND ACCOUNT", X(0.13), X(0.016), X(0.0024), { w: 700, color: NAVY, align: "center", track: 1 });
  T(c, "Payable through the Settlement Bank", X(0.13), X(0.0198), X(0.0021), { w: 500, align: "center" });
  T(c, "DATE", X(0.146), X(0.0277), X(0.0022), { w: 700, color: "#40505F" });
  T(c, "UPON FINAL APPROVAL", X(0.157), X(0.0277), X(0.0027), { w: 600, font: MONO });
  rule(c, X(0.156), w - X(0.012), X(0.0287), 3, "#40505F");
  // PAY TO THE ORDER OF
  T(c, "PAY TO THE", X(0.012), X(0.0385), X(0.0021), { w: 700, color: "#40505F" });
  T(c, "ORDER OF", X(0.012), X(0.0415), X(0.0021), { w: 700, color: "#40505F" });
  T(c, "JORDAN SAMPLE", X(0.032), X(0.0413), X(0.0038), { w: 700, font: MONO });
  rule(c, X(0.031), X(0.138), X(0.0425), 3, "#40505F");
  // the amount box (right): EST. $95–$280
  const bx = X(0.142), by = X(0.031), bw = w - X(0.012) - bx, bh = X(0.0185);
  c.fillStyle = "#FFFFFF"; rr(c, bx, by, bw, bh, 14); c.fill(); c.strokeStyle = NAVY; c.lineWidth = 6; c.stroke();
  // ★ F2: the label on its own line at the box's top-left, the figure on the line below it, sized to the box's inner width (margins
  //   ≥ 2.5 mm each side) so nothing touches the border or the label
  const mx = X(0.0028);
  T(c, "EST. AMOUNT", bx + mx, by + X(0.0052), X(0.0022), { w: 800, color: BLUE, track: 2 });
  c.font = `800 ${X(0.0084) / 0.7}px ${FIG}`; const aw = c.measureText("$95–$280").width;
  const acap = X(0.0084) * Math.min(1, (bw - 2 * mx) / aw);
  T(c, "$95–$280", bx + bw / 2, by + bh - X(0.0032), acap, { w: 800, color: NAVY, align: "center" });
  // amount in words, and PER VALID CLAIM printed under the amount box
  T(c, "NINETY-FIVE TO TWO HUNDRED EIGHTY (EST.)", X(0.012), X(0.0535), X(0.0027), { w: 600, font: MONO });
  rule(c, X(0.012), X(0.138), X(0.0545), 3, "#40505F");
  T(c, "DOLLARS", X(0.138), X(0.0535), X(0.0022), { w: 800, color: "#40505F", align: "right" });
  T(c, "PER VALID CLAIM", bx + bw / 2, X(0.057), X(0.0049), { w: 800, color: NAVY, align: "center", track: 1 });
  // memo + signature
  T(c, "MEMO", X(0.012), X(0.069), X(0.0021), { w: 700, color: "#40505F" });
  T(c, "Cash payment, valid claim  " + "Case 1:22-cv-3072", X(0.024), X(0.069), X(0.0024), { w: 500, font: MONO });
  rule(c, X(0.023), X(0.12), X(0.0698), 3, "#40505F");
  signature(c, X(0.15), X(0.0655), X(0.011));
  rule(c, X(0.14), w - X(0.012), X(0.0698), 3, "#40505F");
  T(c, "AUTHORIZED SIGNATURE", X(0.177), X(0.0728), X(0.0018), { w: 700, color: "#40505F", align: "center", track: 1 });
  T(c, "VOID AFTER 180 DAYS", X(0.012), X(0.0745), X(0.0019), { w: 800, color: "#A3242E", track: 1 });
  // MICR line (transit / account / cheque number) with drawn E-13B style symbols
  const my = X(0.0835), mc = X(0.0036);
  const sym = (x, kind) => { c.fillStyle = INK; if (kind === "t") { c.fillRect(x, my - mc, mc * 0.25, mc); c.fillRect(x + mc * 0.45, my - mc, mc * 0.35, mc * 0.4); c.fillRect(x + mc * 0.45, my - mc * 0.6, mc * 0.35, mc * 0.6); } else { c.fillRect(x, my - mc, mc * 0.3, mc * 0.55); c.fillRect(x + mc * 0.5, my - mc * 0.55, mc * 0.3, mc * 0.55); c.fillRect(x, my - mc * 0.3, mc * 0.8, mc * 0.12); } };
  sym(X(0.03), "t"); T(c, "061000227", X(0.035), my, mc, { w: 700, font: MONO, track: 6 }); sym(X(0.071), "t");
  T(c, "4410 2290 77", X(0.08), my, mc, { w: 700, font: MONO, track: 6 }); sym(X(0.121), "o");
  T(c, "0048217", X(0.13), my, mc, { w: 700, font: MONO, track: 6 });
  // ── the perforation
  c.fillStyle = "rgba(40,50,60,0.55)"; for (let x = X(0.004); x < w; x += 26) c.fillRect(x, top - 2, 13, 4);
  T(c, "DETACH HERE BEFORE CASHING", w / 2, top + X(0.0042), X(0.0017), { w: 700, color: "#5A6672", align: "center", track: 2 });
  // ── the remittance stub
  const L = X(0.012), R = w - X(0.012);
  T(c, "REMITTANCE ADVICE", L, X(0.1), X(0.0036), { w: 800, color: NAVY, track: 2 });
  T(c, "KEEP FOR YOUR RECORDS", R, X(0.1), X(0.0024), { w: 700, color: "#5A6672", align: "right", track: 1 });
  rule(c, L, R, X(0.1025), 4, NAVY);
  const rows = [["Case", "In re Equifax Fair Credit Reporting Act Litigation, " + CASE], ["Payee", "Jordan Sample   Claim ID EQF-4K7Q-92MD"], ["Payment", "Cash payment for a timely, valid Claim Form"]];
  rows.forEach(([a, b], i) => { const y = X(0.1083 + i * 0.0052); T(c, a, L, y, X(0.0024), { w: 700, color: "#40505F" }); T(c, b, L + X(0.022), y, X(0.0024), { w: 500 }); rule(c, L, R, y + X(0.0015), 2, "rgba(40,50,60,0.25)"); });
  // the big estimate line on the stub (lands on "valid claim")
  c.fillStyle = "#EEF3F8"; c.fillRect(L, X(0.1255), R - L, X(0.0215)); c.fillStyle = NAVY; c.fillRect(L, X(0.1255), X(0.0016), X(0.0215));
  T(c, "ESTIMATED PAYMENT", L + X(0.006), X(0.1322), X(0.0028), { w: 800, color: BLUE, track: 2 });
  T(c, "$95–$280", R - X(0.006), X(0.1395), X(0.0085), { w: 800, color: NAVY, align: "right" });
  T(c, "PER VALID CLAIM", L + X(0.006), X(0.142), X(0.0058), { w: 800, color: NAVY, track: 3 });
  P(c, "Plaintiffs currently estimate payments at approximately between $95 and $280, but the actual amount may be higher or lower. Payments are made after the Court grants final approval and any appeals are resolved. Questions? Visit " + SITE + " or call 1-888-808-1542.",
    L, X(0.1525), R - L, X(0.0021), X(0.0036), { w: 500, color: "#3A4553" });
  T(c, "This is not a bill. Please do not contact Equifax or the Court about this payment.", L, X(0.1715), X(0.0019), { w: 600, color: "#5A6672" });
});
export const chequeBackTex = () => canvasTex("r2eq_chequeb_v1", 1024, 844, (c, w, h) => {
  paper(c, w, h, "#EEF2EF", 5, 0.03);
  c.fillStyle = "rgba(60,120,140,0.10)"; for (let y = 0; y < h * 0.5; y += 6) c.fillRect(0, y, w, 2);
  T(c, "ENDORSE HERE", w - 40, 40, 14, { w: 800, color: "#5A6672", align: "right" });
  for (let i = 0; i < 3; i++) rule(c, w * 0.55, w - 40, 70 + i * 26, 2, "rgba(40,50,60,0.4)");
  T(c, "DO NOT WRITE, STAMP OR SIGN BELOW THIS LINE", w - 40, 170, 9, { w: 700, color: "#5A6672", align: "right" });
});

// ══ POST OFFICE ══════════════════════════════════════════════════════════════════════════════════════════════════════════════
// the carved stone frieze: POST OFFICE cut into limestone (letters lit from above: a shadow inside the top of each stroke)
export const friezeTex = () => canvasTex("r2eq_frieze_v1", 2400, 420, (c, w, h) => {
  c.fillStyle = "#D8D0C2"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { const v = rnd(i * 3); c.fillStyle = `rgba(${v > 0.5 ? "255,250,240" : "90,80,70"},${0.05 * rnd(i * 7)})`; c.fillRect(rnd(i * 5) * w, rnd(i * 11) * h, 2 + 3 * rnd(i), 2); }
  c.strokeStyle = "rgba(90,80,70,0.35)"; c.lineWidth = 4; c.strokeRect(24, 24, w - 48, h - 48);
  const draw = (dx, dy, col) => T(c, "POST OFFICE", w / 2 + dx, h / 2 + 100 + dy, 200, { w: 700, color: col, align: "center", track: 34 });
  draw(0, 0, "#6E6455"); draw(0, 6, "#9A8F7E"); draw(0, 10, "#4E463B");
  T(c, "POST OFFICE", w / 2, h / 2 + 100 + 4, 200, { w: 700, color: "#5B5246", align: "center", track: 34 });
});
// town name plaque by the door (cast bronze): generic town
export const plaqueTex = () => canvasTex("r2eq_plaque_v1", 900, 600, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#7A5A2E"); g.addColorStop(0.5, "#9C7840"); g.addColorStop(1, "#6A4C24"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = "#D8B878"; c.lineWidth = 12; c.strokeRect(22, 22, w - 44, h - 44);
  T(c, "UNITED STATES", w / 2, 140, 52, { w: 800, color: "#F0D9A4", align: "center", track: 8 });
  T(c, "POST OFFICE", w / 2, 250, 76, { w: 800, color: "#F0D9A4", align: "center", track: 8 });
  rule(c, 160, w - 160, 290, 6, "#D8B878");
  T(c, "MAPLE GROVE", w / 2, 390, 56, { w: 700, color: "#F0D9A4", align: "center", track: 6 });
  T(c, "BUILT 1936", w / 2, 490, 40, { w: 600, color: "#E2C68C", align: "center", track: 6 });
});
// white vinyl hours lettering on the door glass (transparent background)
export const hoursTex = () => canvasTex("r2eq_hours_v1", 900, 1100, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  const o = { color: "#F4F6F8", align: "center" };
  T(c, "POST OFFICE", w / 2, 90, 58, { ...o, w: 800, track: 6 });
  rule(c, 120, w - 120, 125, 5, "#F4F6F8");
  T(c, "RETAIL HOURS", w / 2, 220, 40, { ...o, w: 800, track: 4 });
  T(c, "Mon – Fri   8:30 AM – 5:00 PM", w / 2, 300, 34, { ...o, w: 600 });
  T(c, "Sat   9:00 AM – 12:00 PM", w / 2, 360, 34, { ...o, w: 600 });
  T(c, "Sun   Closed", w / 2, 420, 34, { ...o, w: 600 });
  T(c, "LOBBY HOURS", w / 2, 540, 40, { ...o, w: 800, track: 4 });
  T(c, "P.O. Box lobby open 24 hours", w / 2, 620, 34, { ...o, w: 600 });
  T(c, "LAST COLLECTION", w / 2, 740, 40, { ...o, w: 800, track: 4 });
  T(c, "Mon – Fri  5:00 PM    Sat  12:00 PM", w / 2, 820, 32, { ...o, w: 600 });
  T(c, "PULL", w / 2, 1010, 60, { ...o, w: 800, track: 10 });
});
// the window notice: a printed 18 × 24 in legal notice (0.457 × 0.61 m), taped inside the glass
export const POSTER = { w: 0.457, h: 0.61 };
export const deadlineTex = () => canvasTex("r2eq_deadline_v2", 2286, 3050, (c, w, h) => {
  const k = w / POSTER.w, X = (m) => m * k;
  paper(c, w, h, "#FBFAF6", 29, 0.02);
  const L = X(0.028), R = w - X(0.028);
  // header
  c.fillStyle = NAVY; c.fillRect(0, 0, w, X(0.07));
  T(c, "LEGAL NOTICE", w / 2, X(0.045), X(0.02), { w: 800, color: "#FFFFFF", align: "center", track: X(0.004) });
  T(c, "United States District Court, Northern District of Georgia", w / 2, X(0.092), X(0.0065), { w: 600, align: "center" });
  T(c, "In re Equifax Fair Credit Reporting Act Litigation", w / 2, X(0.104), X(0.0065), { w: 700, align: "center", italic: true });
  T(c, "Case No. 1:22-cv-3072-LMM-CCB", w / 2, X(0.116), X(0.0058), { w: 500, align: "center" });
  rule(c, L, R, X(0.124), X(0.0012), NAVY);
  T(c, "If Equifax reported information about you", w / 2, X(0.148), X(0.0112), { w: 800, color: NAVY, align: "center" });
  T(c, "to a third party between March 17 and", w / 2, X(0.166), X(0.0112), { w: 800, color: NAVY, align: "center" });
  T(c, "April 8, 2022, you may be entitled to a", w / 2, X(0.184), X(0.0112), { w: 800, color: NAVY, align: "center" });
  T(c, "payment from a class action settlement.", w / 2, X(0.202), X(0.0112), { w: 800, color: NAVY, align: "center" });
  P(c, "The information was affected by a coding issue on one of Equifax's servers. Equifax has agreed to pay $100 million into a settlement fund. Equifax denies that it violated the law. The settlement is a compromise of disputed claims. The Court has preliminarily approved the settlement and this notice.",
    L, X(0.226), R - L, X(0.0058), X(0.0098), { w: 500 });
  // the deadline block (the hero: CLAIM DEADLINE band + DEC 28, 2026)
  const by = X(0.29);
  c.fillStyle = NAVY; c.fillRect(L, by, R - L, X(0.05));
  T(c, "CLAIM DEADLINE", w / 2, by + X(0.034), X(0.019), { w: 800, color: "#FFFFFF", align: "center", track: X(0.003) });
  c.strokeStyle = NAVY; c.lineWidth = X(0.002); c.strokeRect(L, by, R - L, X(0.165));
  T(c, "DEC 28", w / 2, by + X(0.122), X(0.058), { w: 800, color: NAVY, align: "center", track: X(0.002) });
  T(c, "2026", w / 2, by + X(0.152), X(0.017), { w: 700, color: BLUE, align: "center", track: X(0.006) });
  // what to do
  let y = X(0.488);
  T(c, "HOW TO GET A PAYMENT", L, y, X(0.0075), { w: 800, color: NAVY, track: 3 }); y += X(0.014);
  y = P(c, "Submit a Claim Form online, or by mail postmarked by December 28, 2026. Plaintiffs currently estimate payments at approximately between $95 and $280 per valid claim, but the actual amount may be higher or lower.", L, y, R - L, X(0.0058), X(0.0098), { w: 500 });
  y += X(0.004);
  T(c, "Final approval hearing: January 22, 2027.", L, y, X(0.0058), { w: 700 }); y += X(0.016);
  rule(c, L, R, y, X(0.001), "rgba(11,31,58,0.5)"); y += X(0.018);
  T(c, SITE, w / 2, y, X(0.0072), { w: 800, color: BLUE, align: "center" }); y += X(0.014);
  T(c, "1-888-808-1542", w / 2, y, X(0.0068), { w: 700, align: "center" }); y += X(0.012);
  T(c, "Settlement Administrator, P.O. Box 301132, Los Angeles, CA 90030-1132", w / 2, y, X(0.0048), { w: 500, align: "center", color: "#3A4553" });
  T(c, "This is not a solicitation from a lawyer.", w / 2, h - X(0.012), X(0.0045), { w: 600, align: "center", color: "#5A6672" });
});
// the lobby wall seen through the glass: P.O. box doors with brass numbers, a counter; sharp, warm
export const lobbyTex = () => canvasTex("r2eq_lobby_v1", 2048, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#E9D3AA"); g.addColorStop(1, "#C9A774"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  // the box wall: a walnut frame with 12 × 6 brass-faced doors
  c.fillStyle = "#4A311C"; c.fillRect(120, 140, 1100, 600);
  for (let r = 0; r < 6; r++) for (let q = 0; q < 12; q++) {
    const x = 140 + q * 90, y = 160 + r * 96;
    const gg = c.createLinearGradient(x, y, x + 80, y + 86); gg.addColorStop(0, "#C7A260"); gg.addColorStop(1, "#8E6E35"); c.fillStyle = gg; c.fillRect(x, y, 80, 86);
    c.strokeStyle = "#5A4020"; c.lineWidth = 3; c.strokeRect(x + 6, y + 6, 68, 74);
    c.fillStyle = "#2A1E12"; c.fillRect(x + 16, y + 14, 48, 26);   // the little glass window
    T(c, String(1100 + r * 12 + q), x + 40, y + 62, 12, { w: 700, color: "#3A2810", align: "center" });
    c.beginPath(); c.arc(x + 40, y + 74, 5, 0, Math.PI * 2); c.fillStyle = "#3A2810"; c.fill();
  }
  // the counter with its sign
  c.fillStyle = "#5B3F23"; c.fillRect(1290, 560, 700, 464); c.fillStyle = "#E8D6B4"; c.fillRect(1280, 545, 720, 22);
  c.fillStyle = NAVY; c.fillRect(1430, 200, 440, 110); T(c, "RETAIL", 1650, 275, 46, { w: 800, color: "#FFFFFF", align: "center", track: 8 });
  c.fillStyle = "#F3EBDD"; c.fillRect(1330, 380, 620, 150);
  T(c, "Please wait here", 1640, 440, 30, { w: 700, align: "center" }); T(c, "until called", 1640, 490, 30, { w: 700, align: "center" });
  // floor line
  c.fillStyle = "#8A6A44"; c.fillRect(0, 960, w, 64);
});

// ══ HALL: THE SETTLEMENT NOTICE POSTCARD (6 × 9 in, the address side up) ═══════════════════════════════════════════════════
export const ENV6 = { w: 0.229, l: 0.152 };
export const CLAIM_AT = { u: 0.118, v: 0.064 };   // the claim-ID block centre (from the card's top-left, metres) for the camera
export const claimCardTex = () => canvasTex("r2eq_card_v2", 2748, 1824, (c, w, h) => {
  const k = w / ENV6.w, X = (m) => m * k;          // 12000 px per metre
  paper(c, w, h, "#F8F7F2", 41, 0.02);
  // return address (top left)
  T(c, "Equifax FCRA Settlement", X(0.01), X(0.014), X(0.0028), { w: 800, color: NAVY });
  T(c, "Settlement Administrator", X(0.01), X(0.0185), X(0.0024), { w: 500 });
  T(c, "P.O. Box 301132", X(0.01), X(0.0225), X(0.0024), { w: 500 });
  T(c, "Los Angeles, CA 90030-1132", X(0.01), X(0.0265), X(0.0024), { w: 500 });
  // the LEGAL NOTICE band (left column)
  c.fillStyle = NAVY; c.fillRect(X(0.01), X(0.034), X(0.082), X(0.011));
  T(c, "LEGAL NOTICE", X(0.051), X(0.0425), X(0.0052), { w: 800, color: "#FFFFFF", align: "center", track: 6 });
  P(c, "If Equifax reported information about you to a third party between March 17 and April 8, 2022, that was affected by a coding issue, you may be entitled to a payment from a class action settlement.",
    X(0.01), X(0.052), X(0.082), X(0.0026), X(0.0044), { w: 600 });
  P(c, "File your claim by December 28, 2026 at " + "EquifaxFairCreditReportingSettlement.com", X(0.01), X(0.092), X(0.082), X(0.0024), X(0.0041), { w: 700, color: NAVY });
  T(c, "In re Equifax FCRA Litigation, " + "No. 1:22-cv-3072", X(0.01), X(0.115), X(0.0019), { w: 500, color: "#5A6672" });
  T(c, "A court authorized this notice.", X(0.01), X(0.119), X(0.0019), { w: 500, color: "#5A6672" });
  // the indicia (top right)
  const ix = w - X(0.052), iy = X(0.01);
  c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(ix, iy, X(0.042), X(0.024));
  ["PRESORTED", "FIRST-CLASS MAIL", "U.S. POSTAGE PAID", "PERMIT NO. 2217"].forEach((s, i) => T(c, s, ix + X(0.021), iy + X(0.0055 + i * 0.0047), X(0.0024), { w: 700, align: "center" }));
  // the CLAIM ID block (the hero, right column)
  const cx = X(0.1), cy = X(0.042), cw = X(0.118), ch = X(0.044);
  c.fillStyle = "#FFFFFF"; rr(c, cx, cy, cw, ch, 22); c.fill(); c.strokeStyle = NAVY; c.lineWidth = 8; c.stroke();
  T(c, "CLAIM ID", cx + X(0.006), cy + X(0.011), X(0.0062), { w: 800, color: NAVY, track: 4 });
  T(c, "EQF-4K7Q-92MD", cx + X(0.006), cy + X(0.0255), X(0.0088), { w: 800, color: INK, font: MONO });
  T(c, "PIN", cx + X(0.006), cy + X(0.0365), X(0.0042), { w: 800, color: NAVY, track: 3 });
  T(c, "7Q2N-38KD", cx + X(0.021), cy + X(0.0365), X(0.0042), { w: 700, font: MONO });
  T(c, "Use these to file online", cx + cw - X(0.006), cy + X(0.0365), X(0.0026), { w: 500, align: "right", color: "#5A6672" });
  // the addressee (sample) + the postal barcode
  const ay = X(0.103);
  T(c, "EQF4K7Q92MD   *****AUTO**5-DIGIT 30000", X(0.1), ay - X(0.008), X(0.0022), { w: 600, font: MONO, color: "#3A4553" });
  T(c, "JORDAN SAMPLE", X(0.1), ay, X(0.0036), { w: 700, font: MONO });
  T(c, "1247 MAPLE AVE", X(0.1), ay + X(0.0055), X(0.0036), { w: 700, font: MONO });
  T(c, "MAPLE GROVE GA 30000-1247", X(0.1), ay + X(0.011), X(0.0036), { w: 700, font: MONO });
  imb(c, X(0.1), ay + X(0.016), 65, X(0.00165), X(0.004), 77);
  // fold / trim marks: none — a postcard
});
export const claimCardBackTex = () => canvasTex("r2eq_cardb_v1", 1024, 680, (c, w, h) => {
  paper(c, w, h, "#F4F3EE", 9, 0.03);
  c.fillStyle = NAVY; c.fillRect(0, 0, w, 70); T(c, "EQUIFAX FCRA SETTLEMENT", w / 2, 48, 26, { w: 800, color: "#FFFFFF", align: "center", track: 4 });
  P(c, "Equifax's records show that Equifax reported information about you to a third party between March 17 and April 8, 2022, that was affected by a coding issue on one of Equifax's servers.", 40, 130, w - 80, 18, 32, { w: 500 });
});
