// @ts-nocheck
// ★ V46 builder G — PRINT for the counting room (filing + grid). Every canvas goes through kit.canvasTex (the font-race fix); words only
//   from BUILD46 "What you may print": BERKSHIRE HATHAWAY INC., SEPTEMBER 30, 2026, SEP 30 FILING, Q3 2026, CASH, TREASURY BILLS,
//   $352,000,000,000, 9 IN 10, T-BILLS, THE DEPARTMENT OF THE TREASURY 1789 (the seal's ring), $10,000 (the $100 strap), the note's own print.
//   · drawSeal()      the Department of the Treasury seal: ring text, a shield with the balance scales, the chevron with 13 stars, the key
//   · pageTex()       the filing's cover page (0.216 × 0.279 m)
//   · plateFace/Lit   engraved brass plates (the cut letters filled with black wax; the lit mask = the letters only)
//   · brickTex()      a $1,000,000 brick of 100 × $100 bundles (2 × 5 × 10): front (long sides), side (short ends), top (the notes);
//                     kind "cash" = the ABA mustard $10,000 straps + a plain kraft brick band; kind "tbill" = Treasury-green straps and a
//                     cream brick band printed with the Treasury seal
import { delayRender, continueRender } from "remotion";
import { canvasTex, rnd } from "./kit";
import { FONTS_READY } from "../bnx/fonts";
import { aud } from "../bnx/aud";
import { FIGURE, BODY } from "./fonts3d";
import { SERIF, SANS, line, rule, grain } from "./print_type";
import { brushBrass } from "./c_tex41";

// ── the $100 scan, preloaded; a texture drawn before it arrived is redrawn once it (and the fonts) are in ────────────────────────
const IMG = { img: null, ready: false, wait: [] };
if (typeof document !== "undefined") {
  const h = delayRender("g47 bill100");
  const im = new Image();
  const done = () => FONTS_READY.then(() => { IMG.ready = true; const w = IMG.wait; IMG.wait = []; w.forEach((f) => f()); continueRender(h); }, () => { IMG.ready = true; continueRender(h); });
  im.onload = done; im.onerror = done; im.src = aud("bill100.png"); IMG.img = im;
}
const billCanvas = (key, w, h, draw) => {
  const t = canvasTex(key, w, h, (c, W, H) => draw(c, W, H, IMG.ready ? IMG.img : null));
  if (!IMG.ready && !t.userData.g47wait) {
    t.userData.g47wait = true;
    IMG.wait.push(() => { const c = t.image.getContext("2d"); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h); draw(c, w, h, IMG.img); t.needsUpdate = true; });
  }
  return t;
};

// ── the Treasury seal ────────────────────────────────────────────────────────────────────────────────────────────────────────
const star = (c, x, y, r) => { c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, rr = k % 2 ? r * 0.42 : r; c.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } c.closePath(); c.fill(); };
/** the seal of the Department of the Treasury, centred (cx, cy), outer radius R; ink = the line colour, fill = the field */
export const drawSeal = (c, cx, cy, R, ink = "#1E5B3E", fill = "rgba(0,0,0,0)", text = true) => {
  c.save();
  c.fillStyle = fill; c.beginPath(); c.arc(cx, cy, R, 0, 6.2832); c.fill();
  c.strokeStyle = ink; c.fillStyle = ink;
  c.lineWidth = Math.max(1, R * 0.04); c.beginPath(); c.arc(cx, cy, R * 0.97, 0, 6.2832); c.stroke();
  c.lineWidth = Math.max(1, R * 0.02); c.beginPath(); c.arc(cx, cy, R * 0.68, 0, 6.2832); c.stroke();
  // the ring's dotted border
  for (let k = 0; k < 72; k++) { const a = (k / 72) * 6.2832; c.beginPath(); c.arc(cx + R * 0.9 * Math.cos(a), cy + R * 0.9 * Math.sin(a), R * 0.012, 0, 6.2832); c.fill(); }
  if (text && R > 24) {
    // THE DEPARTMENT OF THE TREASURY round the top, 1789 at the foot
    const s = "THE DEPARTMENT OF THE TREASURY", px = R * 0.13;
    c.font = `700 ${px}px ${SERIF}`; c.textAlign = "center"; c.textBaseline = "middle";
    const span = 4.0, a0 = -Math.PI / 2 - span / 2;
    for (let i = 0; i < s.length; i++) {
      const a = a0 + (span * (i + 0.5)) / s.length;
      c.save(); c.translate(cx + R * 0.8 * Math.cos(a), cy + R * 0.8 * Math.sin(a)); c.rotate(a + Math.PI / 2); c.fillText(s[i], 0, 0); c.restore();
    }
    c.font = `700 ${px * 1.05}px ${SERIF}`;
    c.save(); c.translate(cx, cy + R * 0.8); c.fillText("1789", 0, 0); c.restore();
    star(c, cx - R * 0.42, cy + R * 0.77, R * 0.04); star(c, cx + R * 0.42, cy + R * 0.77, R * 0.04);
  }
  // the shield: a heater shield, its chief carrying the balance scales, the chevron with 13 stars, the key in the base
  const sw = R * 0.82, sh = R * 0.98, sx = cx - sw / 2, sy = cy - sh * 0.5;
  c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + sw, sy); c.lineTo(sx + sw, sy + sh * 0.55);
  c.quadraticCurveTo(sx + sw, sy + sh * 0.88, cx, sy + sh); c.quadraticCurveTo(sx, sy + sh * 0.88, sx, sy + sh * 0.55); c.closePath();
  c.lineWidth = Math.max(1, R * 0.035); c.stroke();
  // the chief (top third) and its scales
  const chiefY = sy + sh * 0.3; c.lineWidth = Math.max(1, R * 0.02); c.beginPath(); c.moveTo(sx, chiefY); c.lineTo(sx + sw, chiefY); c.stroke();
  const by = sy + sh * 0.08, bl = sw * 0.32;
  c.beginPath(); c.moveTo(cx, sy + sh * 0.04); c.lineTo(cx, sy + sh * 0.22); c.stroke();
  c.beginPath(); c.moveTo(cx - bl, by + sh * 0.02); c.lineTo(cx + bl, by + sh * 0.02); c.stroke();
  [-1, 1].forEach((s) => {
    const px = cx + s * bl;
    c.beginPath(); c.moveTo(px, by + sh * 0.02); c.lineTo(px - sw * 0.08, by + sh * 0.15); c.moveTo(px, by + sh * 0.02); c.lineTo(px + sw * 0.08, by + sh * 0.15); c.stroke();
    c.beginPath(); c.arc(px, by + sh * 0.15, sw * 0.09, 0, Math.PI); c.fill();
  });
  // the chevron with 13 stars
  const ch0 = sy + sh * 0.68, ch1 = sy + sh * 0.36, cw = sh * 0.11;
  c.beginPath(); c.moveTo(sx, ch0); c.lineTo(cx, ch1); c.lineTo(sx + sw, ch0); c.lineTo(sx + sw, ch0 + cw); c.lineTo(cx, ch1 + cw); c.lineTo(sx, ch0 + cw); c.closePath();
  c.lineWidth = Math.max(1, R * 0.018); c.stroke();
  for (let i = 0; i < 13; i++) {
    const t = (i + 0.5) / 13, x = sx + t * sw, y = (t < 0.5 ? ch0 + (ch1 - ch0) * (t / 0.5) : ch1 + (ch0 - ch1) * ((t - 0.5) / 0.5)) + cw * 0.5;
    star(c, x, y, R * 0.028);
  }
  // the key (base): bow, shank, bit
  const ky = sy + sh * 0.82;
  c.lineWidth = Math.max(1, R * 0.025);
  c.beginPath(); c.arc(cx - sw * 0.22, ky, sw * 0.07, 0, 6.2832); c.stroke();
  c.beginPath(); c.moveTo(cx - sw * 0.15, ky); c.lineTo(cx + sw * 0.2, ky); c.stroke();
  c.fillRect(cx + sw * 0.1, ky, sw * 0.04, sh * 0.06); c.fillRect(cx + sw * 0.17, ky, sw * 0.04, sh * 0.045);
  c.restore();
};

// ── the filing's cover page: 2048 × 2648 (0.216 × 0.279 m) ───────────────────────────────────────────────────────────────────────
export const PAGE = { w: 0.216, h: 0.279 };
const INK = "#16202C", NAVY = "#0E2C57";
export const pageTex = () => canvasTex("g47_page", 2048, 2648, (c, w, h) => {
  c.fillStyle = "#F2EEE3"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 26000, rnd, "110,100,80", 0.02, 0.05, 1.6);
  // a soft fold crease a third of the way down, and a little warmth toward the edges
  const g = c.createLinearGradient(0, h * 0.62, 0, h * 0.68); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.5, "rgba(80,60,30,0.07)"); g.addColorStop(0.52, "rgba(255,255,255,0.12)"); g.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = g; c.fillRect(0, h * 0.62, w, h * 0.06);
  const v = c.createRadialGradient(w / 2, h / 2, w * 0.3, w / 2, h / 2, w * 0.85); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(120,90,40,0.10)");
  c.fillStyle = v; c.fillRect(0, 0, w, h);
  const M = 170;
  // the header row
  line(c, "Q3 2026", M, 190, { w: 700, px: 46, fam: SANS, color: NAVY, track: 6 });
  line(c, "SEP 30 FILING", w - M, 190, { w: 700, px: 46, fam: SANS, color: NAVY, align: "right", track: 6 });
  rule(c, M, 236, w - M, 4, NAVY);
  // the registrant's name in its serif capitals, the double rule, the period
  line(c, "BERKSHIRE HATHAWAY INC.", w / 2, 470, { w: 700, px: 128, fam: SERIF, color: INK, align: "center", track: 5, maxW: w - 2 * M });
  rule(c, M, 548, w - M, 7, INK); rule(c, M, 566, w - M, 2.5, INK);
  line(c, "SEPTEMBER 30, 2026", w / 2, 760, { w: 700, px: 118, fam: SERIF, color: INK, align: "center", track: 6, maxW: w - 2 * M });
  rule(c, w / 2 - 260, 840, w / 2 + 260, 3, INK);
  // the summary box: CASH | TREASURY BILLS, and the total beneath
  const bx = M, by = 980, bw = w - 2 * M, bh = 760;
  c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(bx, by, bw, bh); c.lineWidth = 2; c.strokeRect(bx + 14, by + 14, bw - 28, bh - 28);
  c.fillStyle = "rgba(14,44,87,0.07)"; c.fillRect(bx + 16, by + 16, bw - 32, 170);
  rule(c, bx + 14, by + 186, bx + bw - 14, 3, INK);
  c.fillStyle = INK; c.fillRect(w / 2 - 1.5, by + 16, 3, 170);
  line(c, "CASH", bx + bw * 0.25, by + 126, { w: 700, px: 76, fam: SANS, color: NAVY, align: "center", track: 8 });
  line(c, "TREASURY BILLS", bx + bw * 0.75, by + 126, { w: 700, px: 64, fam: SANS, color: NAVY, align: "center", track: 4 });
  line(c, "$352,000,000,000", w / 2, by + 470, { w: 700, px: 176, fam: SERIF, color: INK, align: "center", track: 2 });
  rule(c, w / 2 - 640, by + 530, w / 2 + 640, 5, INK); rule(c, w / 2 - 640, by + 548, w / 2 + 640, 5, INK);
  line(c, "Q3 2026", w / 2, by + 680, { w: 700, px: 56, fam: SANS, color: NAVY, align: "center", track: 10 });
  // the foot: a rule and the registrant again, small
  rule(c, M, h - 300, w - M, 3, INK);
  line(c, "BERKSHIRE HATHAWAY INC.", M, h - 220, { w: 700, px: 50, fam: SERIF, color: INK, track: 4 });
  line(c, "SEPTEMBER 30, 2026", w - M, h - 220, { w: 700, px: 50, fam: SERIF, color: INK, align: "right", track: 4 });
  // soft ink: a faint blur pass by drawing the page onto itself offset (the toner spreads a hair)
  c.globalAlpha = 0.18; c.drawImage(c.canvas, 1.2, 0.8); c.globalAlpha = 1;
});
// the pages under the cover (their edges show): plain stock
export const paperTex = () => canvasTex("g47_paper", 256, 256, (c, w, h) => { c.fillStyle = "#ECE7DA"; c.fillRect(0, 0, w, h); grain(c, w, h, 2400, rnd, "110,100,80", 0.02, 0.05, 1.4); });

// ── engraved brass plates: lines [{ s, cap (fraction of the plate's height), y (baseline, fraction) , font }] ──────────────────────
const capOf = (c, font, s) => { c.font = font; const m = c.measureText(s); return m.actualBoundingBoxAscent || parseFloat(font.match(/(\d+)px/)[1]) * 0.75; };
const fitFont = (c, fam, w8, s, capPx, maxW) => {
  let px = capPx * 1.3; const f = (p) => `${w8} ${p}px ${fam}`;
  const a = capOf(c, f(px), s); px *= capPx / a;
  c.font = f(px); const mw = c.measureText(s).width; if (mw > maxW) px *= maxW / mw;
  return f(px);
};
const plateDraw = (lines, lit) => (c, w, h) => {
  if (lit) { c.fillStyle = "#000"; c.fillRect(0, 0, w, h); } else brushBrass(c, w, h, 11);
  const m = Math.round(h * 0.03), k = Math.max(1, h / 300);
  if (!lit) {
    c.strokeStyle = "rgba(38,24,8,0.85)"; c.lineWidth = 5 * k; c.strokeRect(m, m, w - 2 * m, h - 2 * m);
    c.strokeStyle = "rgba(255,238,196,0.55)"; c.lineWidth = 1.6 * k; c.strokeRect(m + 3 * k, m + 3 * k, w - 2 * m - 6 * k, h - 2 * m - 6 * k);
    c.strokeStyle = "rgba(38,24,8,0.6)"; c.lineWidth = 1.6 * k; c.strokeRect(m + 10 * k, m + 10 * k, w - 2 * m - 20 * k, h - 2 * m - 20 * k);
  }
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  for (const L of lines) {
    if ("letterSpacing" in c) c.letterSpacing = "0px";   // V46 integrator: measure without tracking, then leave room for it + a 6 % margin
    const font = fitFont(c, L.fam ?? FIGURE, L.w8 ?? 400, L.s, L.cap * h, (w - 2 * m - 60 * k) * 0.88 - (L.track ?? 0) * k * L.s.length);
    c.font = font; if ("letterSpacing" in c) c.letterSpacing = `${(L.track ?? 0) * k}px`;
    const x = w / 2 + (L.dx ?? 0) * w, y = L.y * h;
    if (lit) { c.fillStyle = "#FFFFFF"; c.fillText(L.s, x, y); }
    else {
      // a shallow engraving (the cut's lit lip and shadowed wall, a faint dark fill): it reads only once the letters light
      c.fillStyle = "rgba(255,240,200,0.08)"; c.fillText(L.s, x + 1.6 * k, y + 1.8 * k);
      c.fillStyle = "rgba(60,38,10,0.06)"; c.fillText(L.s, x - 1 * k, y - 1 * k);
      c.fillStyle = L.ink ?? "rgba(70,48,16,0.05)"; c.fillText(L.s, x, y);
    }
    if ("letterSpacing" in c) c.letterSpacing = "0px";
  }
};
export const plateFace = (key, w, h, lines) => canvasTex("g47_pf_" + key, w, h, plateDraw(lines, false));
export const plateLit = (key, w, h, lines) => canvasTex("g47_pl_" + key, w, h, plateDraw(lines, true));

// ── the bricks ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// one $100 bundle: 156 × 66 × 10.9 mm; a brick: 2 (x) × 5 (z) × 10 (layers) = 0.312 × 0.33 × 0.109; the brick band 0.08 wide round its
// middle (over the top, the front, the bottom and the back)
export const BR = { w: 0.312, d: 0.33, h: 0.109, band: 0.08 };
const ST = {
  cash: { s0: "#C49A3C", s1: "#D8B256", rule: "rgba(255,250,225,0.8)", band0: "#B89467", band1: "#C9A77B", bandInk: "#5A3E1E" },
  tbill: { s0: "#1B5A3E", s1: "#2A7452", rule: "rgba(235,245,230,0.85)", band0: "#1A5539", band1: "#24694A", bandInk: "#EFE5C4" },
};
const edgeRows = (c, x0, w, y0, h, n, seed) => {
  // n sheets edge-on (each a pale paper core and a darker hairline), a few a hair proud
  const rh = h / n;
  for (let i = 0; i < n; i++) {
    const k = rnd(seed + i * 7.3);
    c.fillStyle = k < 0.2 ? "#D5DCCB" : k < 0.45 ? "#E6EADD" : "#DDE3D3"; c.fillRect(x0, y0 + i * rh, w, rh);
    c.fillStyle = `rgba(60,78,66,${0.25 + rnd(seed + i * 3.1) * 0.25})`; c.fillRect(x0, y0 + i * rh + rh * 0.7, w, Math.max(0.7, rh * 0.3));
  }
};
const strapV = (c, x, w, y0, h, S) => {
  const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, S.s0); g.addColorStop(0.5, S.s1); g.addColorStop(1, S.s0);
  c.fillStyle = g; c.fillRect(x, y0, w, h);
  c.fillStyle = S.rule; c.fillRect(x + w * 0.1, y0, Math.max(1, w * 0.05), h); c.fillRect(x + w * 0.85, y0, Math.max(1, w * 0.05), h);
};
const bandV = (c, x, w, y0, h, S, kind, seal) => {
  const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, S.band0); g.addColorStop(0.5, S.band1); g.addColorStop(1, S.band0);
  c.fillStyle = g; c.fillRect(x, y0, w, h);
  for (let i = 0; i < (w * h) / 40; i++) { c.fillStyle = `rgba(${kind === "cash" ? "90,60,20" : "120,110,80"},${rnd(i + x) * 0.08})`; c.fillRect(x + rnd(i * 3 + 1) * w, y0 + rnd(i * 5 + 2) * h, 1.5, 2.5); }
  c.fillStyle = S.bandInk; c.fillRect(x + w * 0.06, y0, Math.max(1, w * 0.035), h); c.fillRect(x + w * 0.905, y0, Math.max(1, w * 0.035), h);
  if (seal) seal();
  c.fillStyle = "rgba(0,0,0,0.12)"; c.fillRect(x, y0, Math.max(1, w * 0.02), h); c.fillRect(x + w * 0.98, y0, Math.max(1, w * 0.02), h);
};
/** the brick's FRONT (and back): its long side, 0.312 × 0.109 — two bundles' long sides × 10 layers, their straps, the brick band */
export const brickFront = (kind) => canvasTex("g47_bf_" + kind, 1024, 360, (c, w, h) => {
  const S = ST[kind];
  edgeRows(c, 0, w, 0, h, 100, kind === "cash" ? 3 : 5);
  for (let L = 0; L < 10; L++) { c.fillStyle = "rgba(20,30,24,0.45)"; c.fillRect(0, (L * h) / 10, w, 2.5); }   // each bundle's top edge
  c.fillStyle = "rgba(20,30,24,0.5)"; c.fillRect(w / 2 - 1.5, 0, 3, h);                                        // the two bundles meet
  // each bundle's strap round its middle (22 % of 156 mm)
  [0.25, 0.75].forEach((u) => strapV(c, u * w - 0.11 * (w / 2), 0.22 * (w / 2), 0, h, S));
  // the brick band (0.08 of 0.312) over the middle, with the seal for a bill brick
  const bw = (BR.band / BR.w) * w, bx = w / 2 - bw / 2;
  bandV(c, bx, bw, 0, h, S, kind, kind === "tbill" ? () => drawSeal(c, w / 2, h / 2, Math.min(bw, h) * 0.44, S.bandInk, "rgba(0,0,0,0)", false) : null);
});
/** the brick's sides: 5 bundles' short ends × 10 layers, 0.33 × 0.109 */
export const brickSide = (kind) => canvasTex("g47_bs_" + kind, 512, 170, (c, w, h) => {
  edgeRows(c, 0, w, 0, h, 100, 9);
  for (let L = 0; L < 10; L++) { c.fillStyle = "rgba(20,30,24,0.45)"; c.fillRect(0, (L * h) / 10, w, 2); }
  for (let k = 1; k < 5; k++) { c.fillStyle = "rgba(20,30,24,0.4)"; c.fillRect((k * w) / 5 - 1, 0, 2, h); }
});
/** the brick's top: 2 × 5 notes face up (the real $100 scan), each with its strap; the brick band across the middle */
export const brickTop = (kind) => billCanvas("g47_bt_" + kind, 1024, 1084, (c, w, h, img) => {
  const S = ST[kind];
  c.fillStyle = "#DCE2D6"; c.fillRect(0, 0, w, h);
  const cw = w / 2, chh = h / 5;
  for (let i = 0; i < 2; i++) for (let j = 0; j < 5; j++) {
    const x = i * cw, y = j * chh;
    if (img) { try { c.drawImage(img, x + 2, y + 2, cw - 4, chh - 4); } catch (e) {} }
    strapV(c, x + cw * 0.39, cw * 0.22, y + 2, chh - 4, S);
    c.fillStyle = "rgba(10,20,15,0.35)"; c.fillRect(x, y, cw, 2); c.fillRect(x, y, 2, chh);
  }
  const bw = (BR.band / BR.w) * w;
  bandV(c, w / 2 - bw / 2, bw, 0, h, S, kind, kind === "tbill" ? () => { for (let j = 0; j < 3; j++) drawSeal(c, w / 2, h * (0.2 + 0.3 * j), bw * 0.42, S.bandInk, "rgba(0,0,0,0)", false); } : null);
});
