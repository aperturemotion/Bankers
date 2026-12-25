// @ts-nocheck
// ★ V47 builder R — every printed surface of R's four places, drawn once per key through kit.canvasTex (font-race safe), Figtree only,
//   navy on white / white on navy, the ONE sign system of the film. Only words from BUILD47 "What you may print"; everything else is
//   blurred small dressing (no readable figure, no name, no address, no phone number, no logo).
import { canvasTex } from "./kit";
import { txt, smallPrint, paperGrain, FIG } from "./req_kit";

export const NAVY = "#0B1F3A", BLUE = "#1F5FAE", PAPER = "#F6F4EE";

const roundRect = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };

// the real-estate yard sign's hanging panel (24 × 18 in): white field, navy frame band, FOR SALE (both faces print the same)
export const SIGN = { w: 0.76, h: 0.573 };
export const forSaleTex = () => canvasTex("req_forsale_v2", 1600, 1206, (c, w, h) => {
  c.fillStyle = "#FBFBF8"; c.fillRect(0, 0, w, h);
  c.fillStyle = NAVY; c.fillRect(0, 0, w, 70); c.fillRect(0, h - 250, w, 250); c.fillRect(0, 0, 60, h); c.fillRect(w - 60, 0, 60, h);
  c.fillStyle = BLUE; c.fillRect(60, h - 262, w - 120, 12);
  txt(c, "FOR SALE", w / 2, 640, 300, { w: 800, color: NAVY, track: 6 });
  c.fillStyle = "rgba(255,255,255,0.9)"; c.fillRect(w / 2 - 260, h - 130, 520, 10);
  paperGrain(c, w, h, 7, 0.05);
});

// the printed LOAN APPLICATION form (US letter 0.216 × 0.279)
export const LETTER = { w: 0.216, l: 0.279 };
export const loanTex = () => canvasTex("req_loan_v2", 1700, 2196, (c, w, h) => {
  c.fillStyle = "#FBFAF6"; c.fillRect(0, 0, w, h);
  c.fillStyle = NAVY; c.fillRect(110, 110, w - 220, 14);
  txt(c, "LOAN", 110, 380, 300, { w: 800, color: NAVY, align: "left", track: 4 });
  txt(c, "APPLICATION", 110, 580, 205, { w: 800, color: NAVY, align: "left", track: 2 });
  c.fillStyle = BLUE; c.fillRect(110, 610, w - 220, 8);
  // form body: section bars, field boxes, check boxes, all small print blurred
  let y = 680;
  for (let s = 0; s < 4; s++) {
    c.fillStyle = "#DCE4EF"; c.fillRect(110, y, w - 220, 54);
    smallPrint(c, 130, y + 38, 500, 1, { px: 26, color: "rgba(11,31,58,0.85)", seed: s * 5 + 1, blur: 1.6 });
    y += 74;
    for (let r = 0; r < 3; r++) {
      c.strokeStyle = "rgba(40,55,80,0.55)"; c.lineWidth = 2;
      const cols = r % 2 ? [0, 0.5] : [0, 0.62];
      for (let k = 0; k < cols.length; k++) {
        const x0 = 110 + cols[k] * (w - 220), x1 = k + 1 < cols.length ? 110 + cols[k + 1] * (w - 220) - 16 : w - 110;
        c.strokeRect(x0, y, x1 - x0, 66);
        smallPrint(c, x0 + 10, y + 22, 260, 1, { px: 17, lh: 20, color: "rgba(60,70,90,0.7)", seed: s * 11 + r * 3 + k, blur: 1.2 });
      }
      y += 84;
    }
    for (let q = 0; q < 3; q++) { c.strokeRect(130 + q * 470, y + 4, 26, 26); smallPrint(c, 170 + q * 470, y + 26, 260, 1, { px: 20, seed: s * 7 + q, blur: 1.3 }); }
    y += 62;
  }
  // signature lines
  c.strokeStyle = "rgba(20,30,50,0.7)"; c.lineWidth = 3;
  c.beginPath(); c.moveTo(110, h - 170); c.lineTo(980, h - 170); c.moveTo(1100, h - 170); c.lineTo(w - 110, h - 170); c.stroke();
  smallPrint(c, 110, h - 130, 400, 1, { px: 20, seed: 91, blur: 1.3 });
  paperGrain(c, w, h, 11);
});

// the insurance quote letter: a navy letterhead band, INSURANCE at its top, a premium table and blurred body
export const insTex = () => canvasTex("req_ins_v2", 1700, 2196, (c, w, h) => {
  c.fillStyle = "#FCFCFA"; c.fillRect(0, 0, w, h);
  c.fillStyle = NAVY; c.fillRect(0, 0, w, 420);
  c.fillStyle = BLUE; c.fillRect(0, 420, w, 14);
  txt(c, "INSURANCE", w / 2, 310, 250, { w: 800, color: "#FFFFFF", track: 2 });
  smallPrint(c, 140, 560, w - 280, 5, { px: 26, lh: 42, seed: 21 });
  // a coverage table
  let y = 800;
  c.strokeStyle = "rgba(30,45,70,0.6)"; c.lineWidth = 2;
  c.fillStyle = "#E3EAF3"; c.fillRect(140, y, w - 280, 60);
  for (let r = 0; r < 6; r++) { c.strokeRect(140, y, w - 280, 60); smallPrint(c, 160, y + 40, 520, 1, { px: 22, seed: 40 + r }); c.fillStyle = "rgba(30,40,55,0.55)"; c.fillRect(w - 420, y + 26, 220, 10); y += 60; }
  smallPrint(c, 140, y + 90, w - 280, 9, { px: 26, lh: 42, seed: 61 });
  c.fillStyle = "rgba(20,30,50,0.7)"; c.fillRect(140, h - 260, 600, 3);
  paperGrain(c, w, h, 13);
});

// a generic payment card face (85.6 × 54 mm): deep navy, no brand, no readable number (blurred dot groups only)
export const CARD = { w: 0.0856, l: 0.054 };
export const cardTex = () => canvasTex("req_card_v1", 1024, 646, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#123A6E"); g.addColorStop(0.55, "#0B2547"); g.addColorStop(1, "#081A33");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "rgba(255,255,255,0.05)"; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(w * 0.85, h * 0.1, 120 + i * 60, 0, Math.PI * 2); c.lineWidth = 2; c.strokeStyle = "rgba(255,255,255,0.05)"; c.stroke(); }
  // the chip
  const cg = c.createLinearGradient(110, 230, 270, 350); cg.addColorStop(0, "#E9D08A"); cg.addColorStop(1, "#B48D3E");
  c.fillStyle = cg; roundRect(c, 110, 230, 160, 122, 18); c.fill();
  c.strokeStyle = "rgba(90,65,20,0.7)"; c.lineWidth = 3; c.beginPath(); c.moveTo(110, 291); c.lineTo(270, 291); c.moveTo(190, 230); c.lineTo(190, 352); c.moveTo(150, 260); c.lineTo(230, 260); c.moveTo(150, 322); c.lineTo(230, 322); c.stroke();
  // embossed number area: four soft groups, unreadable
  c.save(); c.filter = "blur(3px)"; c.fillStyle = "rgba(220,228,240,0.75)";
  for (let gi = 0; gi < 4; gi++) for (let d = 0; d < 4; d++) { roundRect(c, 110 + gi * 205 + d * 42, 440, 30, 46, 6); c.fill(); }
  c.fillRect(110, 540, 300, 22);
  c.restore();
});

// ── PORCH ───────────────────────────────────────────────────────────────────────────────────────
// the settlement notice envelope (9 × 12 in catalog envelope, held landscape: 0.305 × 0.229)
export const ENV9 = { w: 0.305, h: 0.229 };
// line bottoms from the envelope's TOP edge (metres) — the mailbox front hides everything below its rim
export const ENV9_LINES = { settle: 0.05, est: 0.074, fig: 0.118, per: 0.148 };
export const notice9Tex = () => canvasTex("req_env9_v1", 2440, 1832, (c, w, h) => {
  const k = w / ENV9.w;   // px per metre (8000)
  c.fillStyle = "#F7F6F1"; c.fillRect(0, 0, w, h);
  c.fillStyle = NAVY; c.fillRect(0, 0, w, 0.012 * k);
  const L = ENV9_LINES;
  txt(c, "SETTLEMENT", w / 2, L.settle * k, 0.02 * k / 0.72, { w: 800, color: NAVY, track: 0.0016 * k });
  txt(c, "EST.", w / 2, L.est * k, 0.0125 * k / 0.72, { w: 700, color: BLUE, track: 0.001 * k });
  txt(c, "$95–$280", w / 2, L.fig * k, 0.036 * k / 0.72, { w: 800, color: NAVY });
  txt(c, "PER VALID CLAIM", w / 2, L.per * k, 0.0165 * k / 0.72, { w: 700, color: NAVY, track: 0.0012 * k });
  // the address window (glassine) bottom-left with blurred lines, a pre-printed indicia box top-right, a postal bar strip
  const wx = 0.03 * k, wy = 0.166 * k, ww = 0.11 * k, wh = 0.045 * k;
  c.fillStyle = "#ECEFF2"; roundRect(c, wx, wy, ww, wh, 10); c.fill(); c.strokeStyle = "rgba(120,130,140,0.4)"; c.lineWidth = 3; c.stroke();
  smallPrint(c, wx + 30, wy + 90, ww - 60, 3, { px: 44, lh: 70, color: "rgba(20,25,35,0.75)", blur: 5, seed: 17 });
  c.strokeStyle = "rgba(11,31,58,0.6)"; c.lineWidth = 6; c.strokeRect(w - 0.07 * k, 0.022 * k, 0.05 * k, 0.03 * k);
  for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(w - 0.065 * k, (0.028 + i * 0.005) * k); for (let x = 0; x < 0.04 * k; x += 20) c.lineTo(w - 0.065 * k + x, (0.028 + i * 0.005) * k + 8 * Math.sin(x / 30)); c.stroke(); }
  c.fillStyle = "rgba(20,25,35,0.6)"; for (let i = 0; i < 64; i++) c.fillRect(0.16 * k + i * 26, 0.212 * k + (i % 3 ? 22 : 0), 9, i % 3 ? 40 : 62);
  paperGrain(c, w, h, 23, 0.03);
});
export const env9BackTex = () => canvasTex("req_env9b_v1", 512, 384, (c, w, h) => { c.fillStyle = "#EFEEE8"; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(0,0,0,0.12)"; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(w / 2, h * 0.55); c.lineTo(w, 0); c.stroke(); paperGrain(c, w, h, 5, 0.04); });

// ── POST OFFICE ─────────────────────────────────────────────────────────────────────────────────
export const poSignTex = () => canvasTex("req_posign_v2", 2000, 520, (c, w, h) => {
  c.fillStyle = "#0E2747"; c.fillRect(0, 0, w, h);
  c.strokeStyle = "#D9E3F0"; c.lineWidth = 9; c.strokeRect(26, 26, w - 52, h - 52);
  txt(c, "POST OFFICE", w / 2, h / 2 + 80, 222, { w: 800, color: "#F3F6FA", track: 18 });
});
// the window notice (1.0 × 1.2 m, taped inside the glass): a navy band CLAIM DEADLINE at its top, blurred body text, DEC 28 big at its foot
export const POSTER = { w: 1.0, h: 1.2 };
export const POSTER_LINES = { band: 0.135, date: 1.0 };   // baselines from the top edge (m)
export const deadlineTex = () => canvasTex("req_deadline_v3", 1700, 2040, (c, w, h) => {
  const k = w / POSTER.w;
  c.fillStyle = "#FAF9F5"; c.fillRect(0, 0, w, h);
  c.fillStyle = NAVY; c.fillRect(0, 0, w, 0.2 * k);
  txt(c, "CLAIM DEADLINE", w / 2, 0.135 * k, 0.068 * k / 0.72, { w: 800, color: "#FFFFFF", track: 0.002 * k });
  c.fillStyle = BLUE; c.fillRect(0, 0.2 * k, w, 0.014 * k);
  smallPrint(c, 0.09 * k, 0.32 * k, w - 0.18 * k, 7, { px: 40, lh: 0.05 * k, blur: 3, seed: 35 });
  c.fillStyle = NAVY; c.fillRect(0.08 * k, 0.72 * k, w - 0.16 * k, 0.006 * k);
  txt(c, "DEC 28", w / 2, 1.0 * k, 0.19 * k / 0.72, { w: 800, color: NAVY, track: 0.006 * k });
  c.fillStyle = NAVY; c.fillRect(0.08 * k, 1.06 * k, w - 0.16 * k, 0.007 * k);
  smallPrint(c, 0.09 * k, 1.11 * k, w - 0.18 * k, 2, { px: 30, lh: 46, blur: 2, seed: 33 });
  paperGrain(c, w, h, 29, 0.04);
});
// lit interior behind the windows: P.O. box wall and a counter, soft (a backing card, blurred — no readable print)
export const poInteriorTex = () => canvasTex("req_poin_v1", 1024, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#F2D7A6"); g.addColorStop(1, "#B98E58");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.save(); c.filter = "blur(4px)";
  for (let r = 0; r < 9; r++) for (let q = 0; q < 10; q++) { c.fillStyle = (r + q) % 4 ? "#A77E46" : "#C99A5A"; c.fillRect(40 + q * 95, 60 + r * 62, 80, 50); c.fillStyle = "#6A4B25"; c.fillRect(100 + q * 95, 80 + r * 62, 8, 8); }
  c.fillStyle = "#5B3F1F"; c.fillRect(0, 700, w, 330); c.fillStyle = "#E7C48A"; c.fillRect(0, 690, w, 18);
  c.restore();
});

// ── HALL ────────────────────────────────────────────────────────────────────────────────────────
// the notice through the letter slot (6 × 9 in, 0.229 × 0.152), address window showing CLAIM ID and BLURRED digits
export const ENV6 = { w: 0.229, l: 0.152 };
export const claimEnvTex = () => canvasTex("req_env6_v2", 2290, 1520, (c, w, h) => {
  const k = w / ENV6.w;   // 10000 px per metre
  c.fillStyle = "#F5F4EE"; c.fillRect(0, 0, w, h);
  // return-corner rule and the indicia box
  c.fillStyle = NAVY; c.fillRect(0.012 * k, 0.012 * k, 0.05 * k, 0.003 * k);
  smallPrint(c, 0.012 * k, 0.026 * k, 0.06 * k, 3, { px: 50, lh: 70, blur: 5, seed: 71 });
  c.strokeStyle = "rgba(11,31,58,0.6)"; c.lineWidth = 8; c.strokeRect(w - 0.052 * k, 0.012 * k, 0.04 * k, 0.026 * k);
  // the window
  const wx = 0.06 * k, wy = 0.058 * k, ww = 0.112 * k, wh = 0.056 * k;
  c.fillStyle = "#E9EDF1"; roundRect(c, wx, wy, ww, wh, 26); c.fill(); c.strokeStyle = "rgba(110,120,135,0.45)"; c.lineWidth = 6; c.stroke();
  txt(c, "CLAIM ID", wx + 0.005 * k, wy + 0.0215 * k, 0.016 * k / 0.72, { w: 800, color: NAVY, align: "left", track: 0.0002 * k });
  // the ID digits, BLURRED (never readable)
  c.save(); c.filter = "blur(18px)"; c.fillStyle = "rgba(11,31,58,0.85)";
  for (let i = 0; i < 12; i++) c.fillRect(wx + 0.006 * k + i * 0.0075 * k + (i > 3 ? 0.004 * k : 0) + (i > 7 ? 0.004 * k : 0), wy + 0.0285 * k, 0.0055 * k, 0.011 * k);
  c.restore();
  smallPrint(c, wx + 0.006 * k, wy + 0.048 * k, 0.09 * k, 1, { px: 60, lh: 80, blur: 7, seed: 77 });
  c.fillStyle = "rgba(20,25,35,0.55)"; for (let i = 0; i < 52; i++) c.fillRect(0.06 * k + i * 30, 0.128 * k + (i % 3 ? 20 : 0), 10, i % 3 ? 40 : 60);
  paperGrain(c, w, h, 41, 0.03);
});
