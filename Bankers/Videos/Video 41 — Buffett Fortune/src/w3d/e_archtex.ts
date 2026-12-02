// @ts-nocheck
// ★ V41 builder E — THE ARCHIVE'S PRINT (stations `before` + `rule`). Every printed surface is real type drawn with canvasTex (fonts loaded
//   first): the 21 binder spines GIFTS 2006 … GIFTS 2026, the typed gift letter (no figures), the brass plate MORE THAN $60 BILLION GIVEN,
//   the archive boxes' labels, and the 1986 magazine spread — plain type FORTUNE · SEPTEMBER 29, 1986 (no logo art), the article
//   SHOULD YOU LEAVE IT ALL TO THE CHILDREN? in a real magazine layout, and the pull quote in Fortune's exact words (FACTCHECK row 8).
//   Body text is neutral description (no invented quotes, no figures).
import { canvasTex, rnd } from "./kit";
import { line, para, flow, rule, grain } from "./print_type";
import { ACCENT } from "../bnx/fonts";

const SERIF = `"Liberation Serif", "Times New Roman", "DejaVu Serif", serif`;
const SANS = `"Liberation Sans", "Arial", "DejaVu Sans", sans-serif`;
const MONO = `"Liberation Mono", "DejaVu Sans Mono", monospace`;
const GOLD = "#D9B66A";

// ── the binders ──────────────────────────────────────────────────────────────────────────────────────────────────────────
export const YEARS = Array.from({ length: 21 }, (_, i) => 2006 + i);
const clothBase = (c, w, h, seed, col = "#152C55") => {
  c.fillStyle = col; c.fillRect(0, 0, w, h);
  // the book-cloth weave: fine crossing threads + mottling
  for (let y = 0; y < h; y += 3) { c.fillStyle = `rgba(0,0,0,${0.05 + rnd(y + seed) * 0.05})`; c.fillRect(0, y, w, 1); }
  for (let x = 0; x < w; x += 3) { c.fillStyle = `rgba(255,255,255,${0.02 + rnd(x * 3 + seed) * 0.03})`; c.fillRect(x, 0, 1, h); }
  grain(c, w, h, Math.floor(w * h / 60), (k) => rnd(k + seed * 13), "180,200,240", 0.015, 0.04, 2);
};
/** a binder's spine (0.072 × 0.315 m): gilt rules, GIFTS, the year, a brass-framed label card, the finger hole */
export const spineTex = (yr) => canvasTex(`e41_spine_${yr}`, 256, 1024, (c, w, h) => {
  clothBase(c, w, h, yr, "#14295A");
  // the rounded spine: darker towards both edges, a soft highlight off-centre (the key from the upper left)
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "rgba(0,0,0,0.42)"); g.addColorStop(0.28, "rgba(255,255,255,0.07)"); g.addColorStop(0.5, "rgba(255,255,255,0.03)"); g.addColorStop(1, "rgba(0,0,0,0.45)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  // rubbed head and tail
  c.fillStyle = "rgba(200,215,240,0.08)"; c.fillRect(0, 0, w, 10); c.fillRect(0, h - 10, w, 10);
  const gr = (y, t = 3) => { c.fillStyle = GOLD; c.fillRect(22, y, w - 44, t); };
  gr(58); gr(66, 1.5);
  line(c, "GIFTS", w / 2, 150, { px: 50, fam: SERIF, w: 700, color: GOLD, align: "center", track: 6 });
  line(c, String(yr), w / 2, 262, { px: 86, fam: SERIF, w: 700, color: GOLD, align: "center", track: 2 });
  gr(296, 1.5); gr(303);
  // the label holder's card (the holder itself is a brass frame in 3-D): typed archive reference
  c.fillStyle = "#EDE6D2"; c.fillRect(40, 560, w - 80, 150); grain(c, w, h, 0, rnd);
  c.strokeStyle = "rgba(60,50,30,0.35)"; c.lineWidth = 1.5; c.strokeRect(46, 566, w - 92, 138);
  line(c, "GIFT", w / 2, 612, { px: 30, fam: MONO, color: "#2A2A30", align: "center", w: 700 });
  line(c, "RECORDS", w / 2, 648, { px: 30, fam: MONO, color: "#2A2A30", align: "center", w: 700 });
  line(c, String(yr), w / 2, 690, { px: 28, fam: MONO, color: "#2A3F78", align: "center" });
  // the finger hole: a dark hole with a nickel grommet
  const cx = w / 2, cy = 860;
  const rg = c.createRadialGradient(cx - 8, cy - 8, 4, cx, cy, 40); rg.addColorStop(0, "#E9EEF5"); rg.addColorStop(0.6, "#A7B2C2"); rg.addColorStop(1, "#59647A");
  c.fillStyle = rg; c.beginPath(); c.arc(cx, cy, 40, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#05080F"; c.beginPath(); c.arc(cx, cy, 27, 0, Math.PI * 2); c.fill();
  c.fillStyle = "rgba(0,0,0,0.5)"; c.beginPath(); c.arc(cx + 3, cy + 4, 42, 0, Math.PI * 2); c.lineWidth = 3; c.strokeStyle = "rgba(0,0,0,0.35)"; c.stroke();
  gr(950, 1.5); gr(958);
});
export const clothTex = () => canvasTex("e41_cloth", 256, 256, (c, w, h) => clothBase(c, w, h, 7, "#132852"));
export const pageEdgeTex = () => canvasTex("e41_pageedge", 256, 256, (c, w, h) => {
  c.fillStyle = "#E7E2D3"; c.fillRect(0, 0, w, h);
  for (let k = 0; k < 160; k++) { c.fillStyle = `rgba(110,100,80,${0.08 + rnd(k) * 0.14})`; c.fillRect(rnd(k + 3) * w, 0, 1, h); }
  // the index tabs' coloured edges, here and there
  for (let k = 0; k < 6; k++) { c.fillStyle = ["#C9D7EE", "#F0E2B8", "#D9E8D6"][k % 3]; c.fillRect(20 + k * 38, 0, 6, h); }
});

// ── the gift letter (typed; no figures) ─────────────────────────────────────────────────────────────────────────────────
export const LETTER_M = { w: 0.216, h: 0.279 };
export const letterTex = () => canvasTex("e41_letter", 1536, 1984, (c, w, h) => {
  c.fillStyle = "#F3F0E6"; c.fillRect(0, 0, w, h); grain(c, w, h, 9000, (k) => rnd(k + 51), "120,110,90", 0.02, 0.05, 1.6);
  // a faint fold across the middle and the third (a letter that came in an envelope)
  c.fillStyle = "rgba(90,90,100,0.06)"; c.fillRect(0, h / 3, w, 3); c.fillRect(0, (2 * h) / 3, w, 3);
  const X = 170, T = { px: 40, fam: MONO, color: "#1E2026" };
  line(c, "OMAHA, NEBRASKA", X, 230, { ...T, w: 700 });
  line(c, "To the Trustees of the Foundation", X, 390, T);
  line(c, "RE:  GIFT OF BERKSHIRE HATHAWAY", X, 520, { ...T, w: 700 });
  line(c, "     CLASS B SHARES", X, 570, { ...T, w: 700 });
  const body = [
    "Gift of Berkshire Hathaway Class B shares to the Foundation, as set out in the pledge on file.",
    "The shares are given for the Foundation's charitable work and may be sold by the Foundation at any time.",
    "The transfer instructions have been sent to the transfer agent, and the shares will be delivered to the Foundation's account.",
    "A copy of this letter is kept with the gift records of the year.",
  ];
  let y = 690;
  body.forEach((p) => { y = para(c, p, X, y, w - 2 * X, { px: 40, lh: 1.42, fam: MONO, color: "#1E2026" }) + 34; });
  line(c, "With every good wish,", X, y + 40, T);
  // the archive's received stamp (blue ink, slightly rotated) — no date, no figure
  c.save(); c.translate(w - 430, h - 330); c.rotate(-0.08);
  c.strokeStyle = "rgba(34,72,150,0.78)"; c.lineWidth = 7; c.strokeRect(-230, -95, 460, 190); c.lineWidth = 2.5; c.strokeRect(-216, -81, 432, 162);
  line(c, "ARCHIVE COPY", 0, -10, { px: 58, fam: SANS, w: 700, color: "rgba(34,72,150,0.8)", align: "center", track: 6 });
  line(c, "GIFT RECORDS", 0, 52, { px: 36, fam: SANS, w: 700, color: "rgba(34,72,150,0.7)", align: "center", track: 10 });
  c.restore();
  // file punch holes at the top (archived), with the shadow of the hole
  [w / 2 - 210, w / 2 + 210].forEach((x) => { c.fillStyle = "rgba(20,24,34,0.85)"; c.beginPath(); c.arc(x, 72, 22, 0, Math.PI * 2); c.fill(); });
});

export const drawerCardTex = () => canvasTex("e41_dcard", 256, 128, (c, w, h) => {
  c.fillStyle = "#ECE5D0"; c.fillRect(0, 0, w, h); grain(c, w, h, 800, (k) => rnd(k + 77), "120,110,90", 0.03, 0.05, 1.4);
  line(c, "GIFT RECORDS", w / 2, 58, { px: 30, fam: MONO, color: "#22283A", align: "center", w: 700 });
  line(c, "FLAT FILES", w / 2, 98, { px: 24, fam: MONO, color: "#2A3F78", align: "center" });
});
// ── the brass plate ─────────────────────────────────────────────────────────────────────────────────────────────────────
export const PLATE_M = { w: 0.6, h: 0.072 };
const PLATE_TXT = "MORE THAN $60 BILLION GIVEN";
export const plateTex = () => canvasTex("e41_plate", 2048, 256, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#E7C779"); g.addColorStop(0.45, "#C79A48"); g.addColorStop(1, "#9E7531"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let k = 0; k < 900; k++) { c.fillStyle = `rgba(${rnd(k) < 0.5 ? "255,240,200" : "90,60,20"},${0.05 + rnd(k + 9) * 0.08})`; c.fillRect(0, rnd(k + 3) * h, w, 1); }   // brushed grain
  c.strokeStyle = "rgba(70,45,12,0.75)"; c.lineWidth = 4; c.strokeRect(26, 26, w - 52, h - 52); c.lineWidth = 1.5; c.strokeRect(38, 38, w - 76, h - 76);
  // the engraving: a dark cut with a bright lower lip
  const T = { px: 104, fam: SERIF, w: 700, align: "center", track: 10, maxW: w - 300 };
  line(c, PLATE_TXT, w / 2 + 2, 168 + 3, { ...T, color: "rgba(255,236,180,0.7)" });
  line(c, PLATE_TXT, w / 2, 168, { ...T, color: "#2A1A08" });
});
/** the lit engraving (emissive map: the letters only) */
export const plateGlowTex = () => canvasTex("e41_plate_glow", 2048, 256, (c, w, h) => {
  c.fillStyle = "#000"; c.fillRect(0, 0, w, h);
  line(c, PLATE_TXT, w / 2, 168, { px: 104, fam: SERIF, w: 700, align: "center", track: 10, maxW: w - 300, color: "#FFFFFF" });
});

// ── the archive boxes on the upper shelves ───────────────────────────────────────────────────────────────────────────────
const BOXLAB = ["MINUTES OF THE BOARD", "GRANT FILES", "CORRESPONDENCE", "ANNUAL REPORTS", "TRUSTEES", "GIFT LETTERS", "AUDITED ACCOUNTS", "PLEDGES"];
export const archBoxTex = (i) => canvasTex(`e41_abox_${i}`, 512, 384, (c, w, h) => {
  c.fillStyle = i % 2 ? "#2B3A55" : "#33445F"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 3000, (k) => rnd(k + i * 17), "200,210,230", 0.02, 0.05, 2);
  c.fillStyle = "rgba(0,0,0,0.25)"; c.fillRect(0, 0, w, 16); c.fillRect(0, h - 12, w, 12);
  // the handle hole
  c.fillStyle = "#0B1220"; c.beginPath(); c.ellipse(w / 2, 300, 70, 20, 0, 0, Math.PI * 2); c.fill();
  // the brass-framed label
  c.fillStyle = "#B8914A"; c.fillRect(96, 70, w - 192, 150); c.fillStyle = "#ECE5D0"; c.fillRect(108, 82, w - 216, 126);
  line(c, BOXLAB[i % BOXLAB.length], w / 2, 135, { px: 26, fam: SANS, w: 700, color: "#22283A", align: "center", maxW: w - 240, track: 1 });
  line(c, "THE FOUNDATION", w / 2, 182, { px: 22, fam: SERIF, color: "#3A4258", align: "center", style: "italic" });
});

// ── the room ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const walnutTex = () => canvasTex("e41_walnut", 1024, 512, (c, w, h) => {
  // straight-grained walnut: long fine lines with a slow drift, darker streaks, pores, a soft figure — no wavy cartoon lines
  c.fillStyle = "#3B2619"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) { const y = rnd(i + 900) * h, hh = 6 + rnd(i + 901) * 30; c.fillStyle = rnd(i + 902) < 0.5 ? `rgba(24,13,7,${0.12 + rnd(i) * 0.12})` : `rgba(110,72,44,${0.08 + rnd(i) * 0.1})`; c.fillRect(0, y, w, hh); }
  for (let i = 0; i < 420; i++) {
    const y = rnd(i) * h, a = 0.04 + rnd(i + 3) * 0.1, amp = 1 + rnd(i + 11) * 2.2, ph = rnd(i + 13) * 6.28;
    c.strokeStyle = rnd(i + 5) < 0.6 ? `rgba(18,9,5,${a})` : `rgba(128,86,54,${a * 0.8})`; c.lineWidth = 0.6 + rnd(i + 7) * 1.4;
    c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= w; x += 24) c.lineTo(x, y + amp * Math.sin(x / 260 + ph)); c.stroke();
  }
  for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(12,6,3,${0.15 + rnd(i + 77) * 0.2})`; c.fillRect(rnd(i + 78) * w, rnd(i + 79) * h, 2 + rnd(i + 80) * 4, 0.8); }
});
export const floorTex = () => canvasTex("e41_floor", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#24170F"; c.fillRect(0, 0, w, h);
  const N = 8;
  for (let i = 0; i < N; i++) {
    const x = i * (w / N);
    c.fillStyle = `rgb(${44 + rnd(i) * 14},${29 + rnd(i) * 9},${20 + rnd(i) * 7})`; c.fillRect(x + 2, 0, w / N - 4, h);
    for (let k = 0; k < 34; k++) { c.fillStyle = `rgba(12,6,3,${0.08 + rnd(i * 50 + k) * 0.14})`; c.fillRect(x + rnd(i * 70 + k) * w / N, 0, 1.4, h); }
    c.fillStyle = "rgba(8,5,3,0.85)"; c.fillRect(x + 2, rnd(i + 11) * h, w / N - 4, 3);
  }
});
export const plasterTex = () => canvasTex("e41_plaster", 512, 512, (c, w, h) => { c.fillStyle = "#1A2C4C"; c.fillRect(0, 0, w, h); grain(c, w, h, 7000, (i) => rnd(i + 99), "140,160,200", 0.02, 0.04, 2); });
export const rugTex = () => canvasTex("e41_rug", 1024, 768, (c, w, h) => {
  c.fillStyle = "#14254A"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 30000, (k) => rnd(k + 5), "120,150,210", 0.03, 0.06, 2);
  const band = (m, col, t) => { c.strokeStyle = col; c.lineWidth = t; c.strokeRect(m, m, w - 2 * m, h - 2 * m); };
  band(22, "#7A5A2E", 16); band(46, "#0B1A36", 10); band(74, "#3E5F96", 6); band(96, "#7A5A2E", 3);
  // a quiet repeating medallion field
  c.strokeStyle = "rgba(90,120,180,0.35)"; c.lineWidth = 3;
  for (let x = 170; x < w - 120; x += 120) for (let y = 160; y < h - 120; y += 120) { c.beginPath(); c.moveTo(x, y - 30); c.lineTo(x + 30, y); c.lineTo(x, y + 30); c.lineTo(x - 30, y); c.closePath(); c.stroke(); }
});
export const nightTex = () => canvasTex("e41_night", 512, 768, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#04142E"); g.addColorStop(0.55, "#0C2C5C"); g.addColorStop(1, "#1A447E"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 10; i++) { const x = rnd(i + 3) * w, bw = 40 + rnd(i) * 90, bh = 160 + rnd(i + 8) * 280; c.fillStyle = "#071830"; c.fillRect(x, h - bh, bw, bh); for (let k = 0; k < 14; k++) if (rnd(i * 20 + k) < 0.35) { c.fillStyle = "rgba(255,210,150,0.7)"; c.fillRect(x + 8 + (k % 3) * (bw / 3), h - bh + 16 + Math.floor(k / 3) * 34, 8, 11); } }
});

// ── THE MAGAZINE (Fortune, September 29, 1986 — plain type, no logo art) ───────────────────────────────────────────────────
export const PAGE_M = { w: 0.21, h: 0.276 };
export const PAGE_PX = { w: 1536, h: 2016 };          // 7314 px per metre
const INK = "#16181E";
const BODY_TXT = [
  "The question comes up in every family with a fortune to pass on: how much should the children get? For most of history the answer was simple. The estate went to the heirs, and the heirs were expected to keep it together.",
  "A growing number of very rich parents now see it differently. They worry that a large inheritance can take away the reasons to work, to build something of one's own, or to find out what one is good at.",
  "Others disagree. They argue that money left to children is money kept in the family, and that a careful parent can teach the habits that make an inheritance last.",
  "Lawyers who draw up estate plans say the conversation is changing. More clients ask how to give the bulk of their wealth to charity while still providing for the children's education, a home and a start in life.",
  "Among those who have thought hardest about the question is Warren Buffett, the chairman of Berkshire Hathaway, the Omaha holding company. His view is direct, and he has given it often.",
  "Advisers say the hardest part is rarely the law. It is the conversation at the kitchen table, where parents explain what the children can expect, and why.",
  "Some families put the decision off for years. Others write it down early, so that the children grow up knowing the plan and can make their own way with it.",
  "Whatever the answer, most of the parents who talked about it agreed on one point: the question deserves more thought than it usually gets.",
];
const folio = (c, w, y, right) => {
  rule(c, 96, y - 52, w - 96, 2, INK);
  line(c, "FORTUNE", right ? w - 96 : 96, y, { px: 40, fam: SANS, w: 700, color: INK, align: right ? "right" : "left", track: 10 });
  line(c, "SEPTEMBER 29, 1986", right ? 96 : w - 96, y, { px: 40, fam: SANS, w: 400, color: INK, align: right ? "left" : "right", track: 3 });
};
const paperBase = (c, w, h, seed, gutterLeft) => {
  c.fillStyle = "#F2EFE7"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 12000, (k) => rnd(k + seed), "110,105,95", 0.015, 0.035, 1.6);
};
// the gutter's shade, drawn last (over the print): the page curls down into the binding
const gutterShade = (c, w, h, gutterLeft) => {
  const g = gutterLeft ? c.createLinearGradient(0, 0, 150, 0) : c.createLinearGradient(w, 0, w - 150, 0);
  g.addColorStop(0, "rgba(40,36,30,0.28)"); g.addColorStop(1, "rgba(40,36,30,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
};
/** the LEFT page: the date line, the headline, the deck and three columns */
export const magLeftTex = () => canvasTex("e41_mag_L", PAGE_PX.w, PAGE_PX.h, (c, w, h) => {
  paperBase(c, w, h, 301, false);
  // the issue line at the head of the spread — "Back in 1986," lands on it
  rule(c, 96, 96, w - 96, 6, INK);
  line(c, "FORTUNE", 96, 186, { px: 74, fam: SANS, w: 700, color: INK, track: 18 });
  line(c, "SEPTEMBER 29, 1986", w - 96, 186, { px: 66, fam: SANS, w: 400, color: INK, align: "right", track: 4 });
  rule(c, 96, 222, w - 96, 2, INK);
  // the headline
  ["SHOULD YOU", "LEAVE IT ALL TO", "THE CHILDREN?"].forEach((t, i) => line(c, t, 96, 400 + i * 142, { px: 132, fam: SERIF, w: 700, color: INK, maxW: w - 192 }));
  para(c, "How much should wealthy parents pass on to their children? Some of the richest people in America have very definite views, and they do not all agree.", 96, 790, w - 192, { px: 50, lh: 1.3, fam: SERIF, style: "italic", color: "#2A2D36" });
  rule(c, 96, 1000, w - 96, 2, INK);
  flow(c, BODY_TXT, [0, 1, 2].map((k) => ({ x: 96 + k * 458, y0: 1036, y1: 1880, w: 422 })), { px: 31, lh: 1.32, color: INK, indent: 30 });
  folio(c, w, 1960, false);
  gutterShade(c, w, h, false);
});
// the pull quote's layout, shared by the right page and the lit-word overlays (so a lit word sits exactly on its printed word)
const Q = { x: 768, y0: 860, px: 96, lh: 1.12 };
const Q_LINES = ["“…enough money so that", "they would feel they", "could do anything,", "but not so much that", "they could do nothing.”"];
const qFont = (c) => { c.font = `italic 400 ${Q.px}px "${ACCENT}", ${SERIF}`; };
/** the box (canvas px) of a word in the pull quote: { x0, x1, y0, y1 } */
export const quoteWordBox = (c, word) => {
  qFont(c);
  for (let i = 0; i < Q_LINES.length; i++) {
    const L = Q_LINES[i], k = L.indexOf(word); if (k < 0) continue;
    const lw = c.measureText(L).width, x0 = Q.x - lw / 2 + c.measureText(L.slice(0, k)).width, ww = c.measureText(word).width;
    const yb = Q.y0 + i * Q.px * Q.lh;
    return { x0, x1: x0 + ww, y0: yb - Q.px * 0.72, y1: yb + Q.px * 0.2 };
  }
  return null;
};
/** the RIGHT page: columns above, the pull quote between heavy rules, columns below, the folio */
export const magRightTex = () => canvasTex("e41_mag_R", PAGE_PX.w, PAGE_PX.h, (c, w, h) => {
  paperBase(c, w, h, 302, true);
  flow(c, BODY_TXT.slice(3).concat(BODY_TXT.slice(0, 2)), [0, 1, 2].map((k) => ({ x: 96 + k * 458, y0: 120, y1: 640, w: 422 })), { px: 31, lh: 1.32, color: INK, indent: 30 });
  // the pull quote
  rule(c, 196, 700, w - 196, 8, INK); rule(c, 196, 716, w - 196, 2, INK);
  qFont(c); c.fillStyle = INK; c.textAlign = "center"; c.textBaseline = "alphabetic";
  Q_LINES.forEach((L, i) => c.fillText(L, Q.x, Q.y0 + i * Q.px * Q.lh));
  const ya = Q.y0 + (Q_LINES.length - 1) * Q.px * Q.lh + 108;
  line(c, "— WARREN BUFFETT", Q.x, ya, { px: 44, fam: SANS, w: 700, color: INK, align: "center", track: 8 });
  rule(c, 196, ya + 54, w - 196, 2, INK); rule(c, 196, ya + 70, w - 196, 8, INK);
  flow(c, BODY_TXT.slice(5).concat(BODY_TXT.slice(2, 4)), [0, 1, 2].map((k) => ({ x: 96 + k * 458, y0: ya + 110, y1: 1880, w: 422 })), { px: 31, lh: 1.32, color: INK, indent: 30 });
  folio(c, w, 1960, true);
  gutterShade(c, w, h, true);
});
/** the warm "light" laid on a word (alpha: a soft-edged band) — used with a multiply-style blend, so the ink stays dark */
export const litBandTex = () => canvasTex("e41_litband", 256, 64, (c, w, h) => {
  c.shadowColor = "rgba(255,190,90,1)"; c.shadowBlur = 14; c.shadowOffsetX = 1000;
  c.fillStyle = "rgba(255,190,90,1)"; c.beginPath(); c.roundRect ? c.roundRect(16 - 1000, 14, w - 32, h - 28, 10) : c.rect(16 - 1000, 14, w - 32, h - 28); c.fill();
});
export const magCoverEdge = "#7E1E22";
