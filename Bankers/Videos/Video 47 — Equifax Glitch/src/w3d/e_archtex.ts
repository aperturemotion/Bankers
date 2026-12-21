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
// rev 1 (Timur: "make the books a lot more detailed and a lot more realistic"): a ledger-style binder spine, laid on a ROUNDED spine
//   (e_arch.tsx bends the face) with four RAISED BANDS in 3-D. The print follows the bands: gilt double rules either side of each band,
//   a gilt title panel (GIFTS · ornament · the year), the label card that slides under the 3-D brass label holder (typed), the dark finger
//   hole behind the 3-D nickel ring, rubbed head/tail and frayed, lighter cloth along both hinge edges (worn corners).
export const SPINE_PX = { w: 224, h: 1024 };
// the spine's layout as fractions of its height from the TOP (shared with the 3-D bands, holder and ring in e_arch.tsx)
export const SPL = { bands: [0.062, 0.352, 0.648, 0.938], card: [0.425, 0.585], cardX: [30, 194], ring: 0.79, ringR: 26 };
export const spineTex = (yr) => canvasTex(`e41_spine2_${yr}`, SPINE_PX.w, SPINE_PX.h, (c, w, h) => {
  clothBase(c, w, h, yr, "#15295A");
  // the rounded spine: darker toward both hinges, a soft highlight off-centre (the key from the upper left)
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "rgba(0,0,0,0.5)"); g.addColorStop(0.12, "rgba(0,0,0,0.12)"); g.addColorStop(0.32, "rgba(255,255,255,0.08)"); g.addColorStop(0.55, "rgba(255,255,255,0.02)"); g.addColorStop(0.88, "rgba(0,0,0,0.18)"); g.addColorStop(1, "rgba(0,0,0,0.55)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  // wear: frayed, rubbed cloth along both hinge edges (heavier toward head and tail) and at the head and tail caps
  for (let k = 0; k < 900; k++) {
    const side = rnd(k + yr) < 0.5, y = rnd(k * 3 + yr) * h, endK = Math.max(0, 1 - Math.min(y, h - y) / (h * 0.22));
    const x = side ? rnd(k * 5 + yr) * 9 : w - rnd(k * 5 + yr) * 9;
    c.fillStyle = `rgba(150,170,205,${(0.05 + 0.14 * endK) * rnd(k + 17)})`; c.fillRect(x, y, 1.5, 2 + rnd(k + 2) * 6);
  }
  const cap = (y0, dir) => { const gg = c.createLinearGradient(0, y0, 0, y0 + dir * 22); gg.addColorStop(0, "rgba(170,185,215,0.32)"); gg.addColorStop(1, "rgba(170,185,215,0)"); c.fillStyle = gg; c.fillRect(0, Math.min(y0, y0 + dir * 22), w, 22); };
  cap(0, 1); cap(h, -1);
  for (let k = 0; k < 60; k++) { c.fillStyle = `rgba(190,200,225,${0.1 + rnd(k + yr * 7) * 0.2})`; c.fillRect(rnd(k + yr) * w, rnd(k * 2 + yr) < 0.5 ? rnd(k + 4) * 8 : h - rnd(k + 4) * 8, 2 + rnd(k) * 5, 1.5); }
  // gilt: a slightly mottled gold (stamped foil), never flat yellow
  const gilt = (x, y, ww, hh) => { const gg = c.createLinearGradient(0, y, 0, y + hh); gg.addColorStop(0, "#F1D38A"); gg.addColorStop(0.5, "#C9A04E"); gg.addColorStop(1, "#8E6A2C"); c.fillStyle = gg; c.fillRect(x, y, ww, hh); };
  const dbl = (y) => { gilt(16, y - 1.5, w - 32, 3); gilt(16, y + 4, w - 32, 1.4); };
  SPL.bands.forEach((f) => { const y = f * h; dbl(y - 22); dbl(y + 18); });
  // the title panel between bands 1 and 2: GIFTS, a small gilt lozenge, the year
  const GT = { fam: SERIF, w: 700, align: "center" };
  line(c, "GIFTS", w / 2 + 1, 158 + 1, { ...GT, px: 42, track: 5, color: "rgba(0,0,0,0.45)" });
  line(c, "GIFTS", w / 2, 158, { ...GT, px: 42, track: 5, color: "#D9B66A" });
  c.fillStyle = "#C9A04E"; c.beginPath(); c.moveTo(w / 2, 184); c.lineTo(w / 2 + 9, 193); c.lineTo(w / 2, 202); c.lineTo(w / 2 - 9, 193); c.closePath(); c.fill();
  gilt(w / 2 - 58, 192, 40, 1.6); gilt(w / 2 + 18, 192, 40, 1.6);
  line(c, String(yr), w / 2 + 1, 288 + 1, { ...GT, px: 70, track: 1, color: "rgba(0,0,0,0.45)", maxW: w - 30 });
  line(c, String(yr), w / 2, 288, { ...GT, px: 70, track: 1, color: "#E2BF72", maxW: w - 30 });
  // the label card (under the 3-D brass holder): typed
  const [c0, c1] = SPL.card.map((f) => f * h), [x0, x1] = SPL.cardX;
  c.fillStyle = "#ECE4CE"; c.fillRect(x0, c0, x1 - x0, c1 - c0);
  grain(c, w, h, 0, rnd);
  for (let k = 0; k < 500; k++) { c.fillStyle = `rgba(120,105,80,${0.04 + rnd(k + yr) * 0.06})`; c.fillRect(x0 + rnd(k * 3) * (x1 - x0), c0 + rnd(k * 7 + yr) * (c1 - c0), 1.4, 1.4); }
  c.fillStyle = "rgba(90,70,40,0.10)"; c.fillRect(x0, c0, x1 - x0, 8);   // the holder's shadow on the card's top edge
  const TY = { fam: MONO, color: "#23252C", align: "center", w: 700 };
  line(c, "GIFT", w / 2, c0 + 46, { ...TY, px: 27 });
  line(c, "RECORDS", w / 2, c0 + 80, { ...TY, px: 27 });
  c.fillStyle = "rgba(40,50,80,0.5)"; c.fillRect(x0 + 22, c0 + 96, x1 - x0 - 44, 1.5);
  line(c, String(yr), w / 2, c0 + 136, { ...TY, px: 30, color: "#243C78" });
  // the finger hole: the dark cut-out behind the 3-D nickel ring, a crushed ring of cloth round it
  const cy = SPL.ring * h, cx = w / 2;
  c.fillStyle = "rgba(0,0,0,0.35)"; c.beginPath(); c.arc(cx + 2, cy + 3, SPL.ringR + 12, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#04070D"; c.beginPath(); c.arc(cx, cy, SPL.ringR, 0, Math.PI * 2); c.fill();
});
/** the spine's relief (bump): the cloth weave, the gilt stamping pressed in, the bands' shoulders */
export const spineBumpTex = () => canvasTex("e41_spinebump", SPINE_PX.w, SPINE_PX.h, (c, w, h) => {
  c.fillStyle = "#808080"; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 3) { c.fillStyle = `rgba(0,0,0,${0.12 + rnd(y + 3) * 0.1})`; c.fillRect(0, y, w, 1); }
  for (let x = 0; x < w; x += 3) { c.fillStyle = `rgba(255,255,255,${0.08 + rnd(x + 9) * 0.08})`; c.fillRect(x, 0, 1, h); }
  grain(c, w, h, 5000, (k) => rnd(k + 333), "0,0,0", 0.05, 0.1, 2);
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
// rev 1 (Timur: "make the 'MORE THAN $60 BILLION GIVEN' a bit more eye-catching"): a richer engraved brass plaque — brushed brass, an
//   engraved double border with corner ornaments, the legend cut DEEP (black-enamel infill, a bright lower lip, a bump map that sinks the
//   letters), its figure set larger; on "$60 billion" the cut letters light (emissive map = the letters only, plus a soft bloom halo).
export const PLATE_M = { w: 0.58, h: 0.066 };
const PLATE_PX = { w: 2048, h: 234 };
const PT = { pre: "MORE THAN", fig: "$60 BILLION", post: "GIVEN" };
// the legend's three runs, centred as one line: [text, px, x-left] (measured, so the halo and the glow map sit on the cut letters)
const plateRuns = (c) => {
  const runs = [[PT.pre, 92], [PT.fig, 120], [PT.post, 92]], gap = 46, track = 9;
  const ws = runs.map(([t, px]) => { c.font = `700 ${px}px ${SERIF}`; if ("letterSpacing" in c) c.letterSpacing = `${track}px`; const m = c.measureText(t).width; if ("letterSpacing" in c) c.letterSpacing = "0px"; return m; });
  const tot = ws.reduce((a, b) => a + b, 0) + gap * 2, sc = Math.min(1, (PLATE_PX.w - 330) / tot);
  let x = PLATE_PX.w / 2 - (tot * sc) / 2;
  return runs.map(([t, px], i) => { const r = { t, px: px * sc, x, track: track * sc }; x += (ws[i] + gap) * sc; return r; });
};
const legend = (c, color, dy = 0, dx = 0) => plateRuns(c).forEach((r) => line(c, r.t, r.x + dx, 150 + dy + (r.px > 100 ? 4 : 0), { px: r.px, fam: SERIF, w: 700, color, track: r.track }));
const plateBorder = (c, w, h, col, lw = 1) => {
  c.strokeStyle = col; c.lineWidth = 5 * lw; c.strokeRect(30, 26, w - 60, h - 52); c.lineWidth = 2 * lw; c.strokeRect(44, 40, w - 88, h - 80);
  // corner ornaments: a small lozenge and quarter-circle inside each corner of the inner border
  [[44, 40, 1, 1], [w - 44, 40, -1, 1], [44, h - 40, 1, -1], [w - 44, h - 40, -1, -1]].forEach(([x, y, sx, sy]) => {
    c.beginPath(); c.arc(x, y, 22, sx > 0 ? (sy > 0 ? 0 : -Math.PI / 2) : (sy > 0 ? Math.PI / 2 : Math.PI), sx > 0 ? (sy > 0 ? Math.PI / 2 : 0) : (sy > 0 ? Math.PI : Math.PI * 1.5)); c.stroke();
    c.save(); c.translate(x + sx * 40, y + sy * 34); c.rotate(Math.PI / 4); c.fillStyle = col; c.fillRect(-5 * lw, -5 * lw, 10 * lw, 10 * lw); c.restore();
  });
  // the screw positions are left plain (3-D screws sit there): two small engraved rules either side of the legend instead
};
export const plateTex = () => canvasTex("e41_plate2", PLATE_PX.w, PLATE_PX.h, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#EBCD84"); g.addColorStop(0.42, "#CDA352"); g.addColorStop(1, "#A27935"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let k = 0; k < 1400; k++) { c.fillStyle = `rgba(${rnd(k) < 0.5 ? "255,244,210" : "95,62,22"},${0.04 + rnd(k + 9) * 0.08})`; c.fillRect(0, rnd(k + 3) * h, w, 1); }   // brushed grain
  // a soft polish highlight across the upper third
  const hg = c.createLinearGradient(0, 0, 0, h); hg.addColorStop(0.1, "rgba(255,250,225,0)"); hg.addColorStop(0.3, "rgba(255,250,225,0.16)"); hg.addColorStop(0.5, "rgba(255,250,225,0)"); c.fillStyle = hg; c.fillRect(0, 0, w, h);
  // engraved border: the cut (dark) with its bright lower lip
  c.save(); c.translate(1.5, 2); plateBorder(c, w, h, "rgba(255,240,190,0.55)"); c.restore();
  plateBorder(c, w, h, "#3A260C");
  // the legend: bright lip, then the black-enamel infill of the cut
  legend(c, "rgba(255,240,190,0.75)", 3.5, 2);
  legend(c, "#1A1006");
  // small engraved dashes between the runs' ends and the screws
  [[110, 190], [w - 190, w - 110]].forEach(([a, b]) => { c.fillStyle = "#3A260C"; c.fillRect(a, h / 2 - 2, b - a, 4); });
});
/** the engraving's relief: the cut letters and border sink (dark = low) */
export const plateBumpTex = () => canvasTex("e41_plate2_bump", PLATE_PX.w, PLATE_PX.h, (c, w, h) => {
  c.fillStyle = "#FFFFFF"; c.fillRect(0, 0, w, h);
  plateBorder(c, w, h, "#000000"); legend(c, "#000000");
  [[110, 190], [w - 190, w - 110]].forEach(([a, b]) => { c.fillStyle = "#000"; c.fillRect(a, h / 2 - 2, b - a, 4); });
});
/** the lit engraving (emissive map: the cut letters only) */
export const plateGlowTex = () => canvasTex("e41_plate2_glow", PLATE_PX.w, PLATE_PX.h, (c, w, h) => {
  c.fillStyle = "#000"; c.fillRect(0, 0, w, h);
  legend(c, "#FFFFFF");
});
/** the bloom round the lit letters: the legend blurred wide (an additive halo laid just in front of the plate) */
export const PLATE_HALO = { sx: 1.16, sy: 2.4 };
export const plateHaloTex = () => canvasTex("e41_plate2_halo", 1024, 256, (c, w, h) => {
  c.fillStyle = "#000"; c.fillRect(0, 0, w, h);
  // the plate's canvas, scaled into the halo's (which is PLATE_HALO larger), blurred twice (a tight core + a wide bloom)
  const s = (w / PLATE_HALO.sx) / PLATE_PX.w, oy = (h - PLATE_PX.h * ((h / PLATE_HALO.sy) / PLATE_PX.h)) / 2;
  [[26, 1.0], [9, 0.9]].forEach(([blur, a]) => {
    c.save(); c.translate((w - w / PLATE_HALO.sx) / 2, oy); c.scale(s, (h / PLATE_HALO.sy) / PLATE_PX.h);
    c.filter = `blur(${blur}px)`; c.globalAlpha = a; legend(c, "#FFFFFF"); c.restore();
  });
});

// ── the archive boxes on the upper shelves ───────────────────────────────────────────────────────────────────────────────
// rev 1 (Timur: "the boxes on top of the shelf … more detailed and eye-catching"): real archive boxes — a board box with a separate
//   telescoping lid, a handle cut-out, a brass label holder with a typed card, scuffed edges and corners.
const BOXLAB = ["MINUTES OF THE BOARD", "GRANT FILES", "CORRESPONDENCE", "ANNUAL REPORTS", "TRUSTEES", "GIFT LETTERS", "AUDITED ACCOUNTS", "PLEDGES"];
/** the box board: a blue-grey archival board with its texture, darker toward the edges, rubbed (lighter) along every edge and corner */
export const boardTex = (k) => canvasTex(`e41_board_${k}`, 512, 512, (c, w, h) => {
  c.fillStyle = k ? "#2A3954" : "#34465F"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 9000, (i) => rnd(i + k * 31), "205,215,235", 0.02, 0.05, 2);
  grain(c, w, h, 4000, (i) => rnd(i + k * 37 + 5), "5,10,20", 0.03, 0.06, 2);
  // the edges: a dark band (handling grime) and rubbed, frayed light where the board's surface paper wore through
  const edge = (x, y, ww, hh) => { c.fillStyle = "rgba(0,0,0,0.18)"; c.fillRect(x, y, ww, hh); };
  edge(0, 0, w, 14); edge(0, h - 14, w, 14); edge(0, 0, 14, h); edge(w - 14, 0, 14, h);
  for (let i = 0; i < 1600; i++) {
    const s = Math.floor(rnd(i + k) * 4), t = rnd(i * 3 + k), d = Math.pow(rnd(i * 7 + k), 2.2) * 12;
    const corner = Math.max(0, 1 - Math.min(t, 1 - t) / 0.18);
    const x = s === 0 ? t * w : s === 1 ? t * w : s === 2 ? d : w - d, y = s === 0 ? d : s === 1 ? h - d : t * h;
    c.fillStyle = `rgba(185,195,215,${(0.06 + 0.22 * corner) * rnd(i + 99)})`; c.fillRect(x, y, s < 2 ? 3 + rnd(i) * 6 : 2, s < 2 ? 2 : 3 + rnd(i) * 6);
  }
  // a couple of faint scuffs across the face
  for (let i = 0; i < 6; i++) { c.strokeStyle = `rgba(170,185,210,${0.05 + rnd(i + k * 5) * 0.06})`; c.lineWidth = 2 + rnd(i) * 4; c.beginPath(); const x = rnd(i * 9 + k) * w, y = rnd(i * 11 + k) * h; c.moveTo(x, y); c.lineTo(x + 40 + rnd(i) * 90, y + (rnd(i + 3) - 0.5) * 30); c.stroke(); }
});
/** the typed label cards of all eight boxes in one atlas (2 columns × 4 rows of 512 × 224) */
export const BOXCARD_ATLAS = { cols: 2, rows: 4 };
export const boxCardTex = () => canvasTex("e41_boxcards", 1024, 896, (c, w, h) => {
  BOXLAB.forEach((lab, i) => {
    const x0 = (i % 2) * 512, y0 = Math.floor(i / 2) * 224;
    c.fillStyle = "#EDE5CF"; c.fillRect(x0, y0, 512, 224);
    grain(c, 512, 224, 0, rnd);
    for (let k = 0; k < 900; k++) { c.fillStyle = `rgba(120,105,80,${0.03 + rnd(k + i * 41) * 0.06})`; c.fillRect(x0 + rnd(k * 3 + i) * 512, y0 + rnd(k * 7 + i) * 224, 1.6, 1.6); }
    c.strokeStyle = "rgba(60,50,30,0.35)"; c.lineWidth = 2; c.strokeRect(x0 + 22, y0 + 20, 468, 184);
    line(c, "THE FOUNDATION", x0 + 256, y0 + 66, { px: 26, fam: MONO, color: "#3A4258", align: "center", track: 4 });
    c.fillStyle = "rgba(40,50,80,0.45)"; c.fillRect(x0 + 60, y0 + 84, 392, 2);
    line(c, lab, x0 + 256, y0 + 140, { px: 38, fam: MONO, w: 700, color: "#1F2229", align: "center", maxW: 440 });
    line(c, "ARCHIVE", x0 + 256, y0 + 184, { px: 24, fam: MONO, color: "#2A3F78", align: "center", track: 6 });
  });
});
/** the shelves' brass label rails: small typed cards (one atlas, a row of 8) */
const RAILLAB = ["MINUTES", "GRANTS", "LETTERS", "REPORTS", "TRUSTEES", "GIFTS", "ACCOUNTS", "PLEDGES"];
export const railCardTex = () => canvasTex("e41_railcards2", 1024, 40, (c, w, h) => {   // each card 128 × 40 (its 50 × 15.5 mm)
  RAILLAB.forEach((lab, i) => {
    const x0 = i * 128;
    c.fillStyle = "#EAE2CB"; c.fillRect(x0, 0, 128, h); grain(c, w, h, 0, rnd);
    for (let k = 0; k < 120; k++) { c.fillStyle = `rgba(120,105,80,${0.05 + rnd(k + i * 13) * 0.06})`; c.fillRect(x0 + rnd(k * 3 + i) * 128, rnd(k * 7 + i) * h, 1.4, 1.4); }
    line(c, lab, x0 + 64, 27, { px: 19, fam: MONO, w: 700, color: "#22252C", align: "center", maxW: 112 });
  });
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
