// @ts-nocheck
// ★ V47 builder D — every printed surface of the data path, drawn on canvas through kit.canvasTex (the font-race guard), cached per key.
//   Per-frame states (the KVM alert, the branch screen's red, the code cursor, the dial needle, the focus) are QUANTISED into the key, so a
//   frame is a pure function of f. Print: Figtree (BODY) for every label (one sign system, CLAUDE.md minimal rule 1/11); code in JetBrains
//   Mono. Only the BUILD47 allowlist is printed legibly; everything else is unreadable dressing (tiny/blurred).
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";

export const NAVY = "#0B1F3A", BLUE = "#005DC8", RED = "#D7263D", EQ_RED = "#C8102E", WARM = "#FFC97A";
const MONO = `"JetBrains Mono", "DejaVu Sans Mono", monospace`;
const F = (w, px) => `${w} ${px}px ${BODY}`;

// paper grain (deterministic speckle)
const paperGrain = (c, w, h, base = "#F6F4EE", n = 9000, seed = 1) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { const x = rnd(seed + i * 1.37) * w, y = rnd(seed * 3 + i * 2.11) * h, a = 0.02 + 0.05 * rnd(i * 7.7 + seed); c.fillStyle = rnd(i * 3.3) > 0.5 ? `rgba(0,0,0,${a})` : `rgba(255,255,255,${a})`; c.fillRect(x, y, 1.5, 1.5); }
};

// ── the desk flip calendar's page (portrait 1024 × 1280 ≈ 0.30 × 0.375 m): MONTH band on top, the big day, the year ─────────────────
export const calPage = (month, day, year) => canvasTex(`deq_cal_${month}_${day}_${year}`, 1024, 1280, (c, w, h) => {
  paperGrain(c, w, h, "#F7F6F1", 14000, 3);
  c.fillStyle = BLUE; c.fillRect(0, 70, w, 250);                                // the month band (below the wire binding's punch row)
  c.fillStyle = "rgba(255,255,255,0.06)"; c.fillRect(0, 70, w, 8);
  c.fillStyle = "#FFFFFF"; c.textAlign = "center"; c.textBaseline = "middle";
  c.font = F(800, 232); if ("letterSpacing" in c) c.letterSpacing = "8px"; c.fillText(month, w / 2 + 4, 202); if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.fillStyle = NAVY; c.font = F(800, 560); c.fillText(day, w / 2, 680);
  c.fillStyle = BLUE; c.font = F(800, 250); c.fillText(year, w / 2, 1105);
  // the punched holes of the wire binding along the top edge
  c.fillStyle = "#1A2230"; for (let i = 0; i < 17; i++) { const x = 52 + i * ((w - 104) / 16); c.beginPath(); c.roundRect(x - 13, 20, 26, 30, 8); c.fill(); }
});
export const calBack = () => canvasTex("deq_calback", 512, 640, (c, w, h) => {
  paperGrain(c, w, h, "#EFEDE6", 5000, 9);
  c.fillStyle = "#1A2230"; for (let i = 0; i < 17; i++) { const x = 26 + i * ((w - 52) / 16); c.beginPath(); c.roundRect(x - 6.5, 10, 13, 15, 4); c.fill(); }
});
// the calendar's printed easel board (the base behind the pages): navy card
export const calBoard = () => canvasTex("deq_calboard", 256, 256, (c, w, h) => { c.fillStyle = "#16263F"; c.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(255,255,255,${0.02 * rnd(i)})`; c.fillRect(rnd(i * 2.1) * w, rnd(i * 3.7) * h, 2, 2); } });

// ── mineral-fibre ceiling tiles: 4 × 4 tiles of 600 mm per texture (2.4 m), fissured speckle, the grid's T-bars ─────────────────────
export const ceilTile = () => canvasTex("deq_ceil", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#E9EAE6"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000; i++) { const x = rnd(i * 1.91) * w, y = rnd(i * 2.73 + 5) * h; c.fillStyle = `rgba(90,90,85,${0.06 + 0.16 * rnd(i * 4.1)})`; c.fillRect(x, y, 1 + 2 * rnd(i), 1 + 1.5 * rnd(i * 9)); }
  c.fillStyle = "#F6F6F3"; for (let k = 0; k <= 4; k++) { c.fillRect(k * 256 - 5, 0, 10, h); c.fillRect(0, k * 256 - 5, w, 10); }
  c.fillStyle = "rgba(0,0,0,0.12)"; for (let k = 0; k <= 4; k++) { c.fillRect(k * 256 + 5, 0, 2, h); c.fillRect(0, k * 256 + 5, w, 2); }
});
// the LED panel diffuser (600 × 600): an evenly lit face with a slightly brighter centre
export const ledPanel = () => canvasTex("deq_ledpanel", 256, 256, (c, w, h) => {
  const g = c.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.75); g.addColorStop(0, "#FFFFFF"); g.addColorStop(1, "#E4ECF8");
  c.fillStyle = g; c.fillRect(0, 0, w, h); c.strokeStyle = "#BFC6D0"; c.lineWidth = 10; c.strokeRect(0, 0, w, h);
});
// the frosted privacy band on the glass partition (a plain satin strip, no pattern)
export const frost = () => canvasTex("deq_frost", 64, 64, (c, w, h) => { c.fillStyle = "rgba(235,242,250,0.78)"; c.fillRect(0, 0, w, h); });

// ── THE EQUIFAX WORDMARK (BUILD47: bold geometric capitals, Equifax red on white or white on dark; no tagline) ─────────────────────
export const eqMark = (onDark = false) => canvasTex(`deq_eq_${onDark}`, 2048, 400, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  c.fillStyle = onDark ? "#FFFFFF" : EQ_RED; c.textAlign = "center"; c.textBaseline = "middle";
  c.font = F(800, 300); if ("letterSpacing" in c) c.letterSpacing = "18px"; c.fillText("EQUIFAX", w / 2 + 9, h / 2 + 10);
});

// ── the server-room door sign: a navy plate, a white rack pictogram and two small words ───────────────────────────────────────────
export const doorSign = () => canvasTex("deq_doorsign", 512, 256, (c, w, h) => {
  c.fillStyle = NAVY; c.beginPath(); c.roundRect(0, 0, w, h, 18); c.fill();
  c.strokeStyle = "#FFFFFF"; c.lineWidth = 8; c.strokeRect(46, 52, 96, 152);
  c.fillStyle = "#FFFFFF"; for (let i = 0; i < 5; i++) { c.fillRect(60, 68 + i * 26, 68, 12); c.fillStyle = i === 1 ? WARM : "#FFFFFF"; c.fillRect(112, 70 + i * 26, 8, 8); c.fillStyle = "#FFFFFF"; }
  c.textAlign = "left"; c.textBaseline = "middle"; c.font = F(700, 52); c.fillText("SERVER", 180, 100); c.fillText("ROOM", 180, 162);
});
// a framed abstract print for the corridor wall (soft blue fields)
export const artPrint = (seed) => canvasTex(`deq_art_${seed}`, 512, 680, (c, w, h) => {
  c.fillStyle = "#F2F0EA"; c.fillRect(0, 0, w, h);
  const cols = ["#1E4E8C", "#6E9BD1", "#C9D8EC", "#0B2A55", "#E7C590"];
  for (let i = 0; i < 5; i++) { c.fillStyle = cols[(i + seed) % 5]; c.globalAlpha = 0.85; const y = 60 + i * 115 + 20 * rnd(seed + i); c.fillRect(60, y, w - 120, 70 + 40 * rnd(seed * 3 + i)); }
  c.globalAlpha = 1;
});

// ── a 42U rack front (600 × 2000 mm → 512 × 1707 px): servers of 1U/2U/4U, bezels with vents, drive sleds, blanking panels ─────────
export const rackFront = (v = 0) => canvasTex(`deq_rack_${v}`, 512, 1707, (c, w, h) => {
  c.fillStyle = "#15181D"; c.fillRect(0, 0, w, h);
  const U = (h - 40) / 42; let u = 0, i = 0;
  // the mounting rails with their square holes
  const rails = () => { c.fillStyle = "#2A2E35"; c.fillRect(10, 20, 22, h - 40); c.fillRect(w - 32, 20, 22, h - 40); c.fillStyle = "#0B0D10"; for (let k = 0; k < 126; k++) { const y = 22 + k * (h - 44) / 126; c.fillRect(17, y, 8, 6); c.fillRect(w - 25, y, 8, 6); } };
  rails();
  while (u < 42) {
    const r = rnd(v * 97 + i * 13.1), size = r < 0.45 ? 1 : r < 0.8 ? 2 : r < 0.9 ? 4 : 1, y = 20 + u * U, hh = size * U - 2;
    if (u + size > 42) break;
    const blank = rnd(v * 31 + i * 7.7) < 0.14;
    if (blank) { c.fillStyle = "#1C1F24"; c.fillRect(34, y, w - 68, hh); c.fillStyle = "rgba(255,255,255,0.04)"; c.fillRect(34, y, w - 68, 2); }
    else {
      const tone = 30 + 25 * rnd(v * 5 + i * 3.3); c.fillStyle = `rgb(${tone},${tone + 3},${tone + 8})`; c.fillRect(34, y, w - 68, hh);
      c.fillStyle = "rgba(255,255,255,0.10)"; c.fillRect(34, y, w - 68, 2);
      // honeycomb vents on the left half
      c.fillStyle = "rgba(0,0,0,0.55)"; for (let yy = y + 5; yy < y + hh - 4; yy += 6) for (let xx = 44 + ((yy / 6) % 2) * 3; xx < 200; xx += 7) c.fillRect(xx, yy, 4, 3);
      // drive sleds on the right (2U+), or a pull tab (1U)
      if (size >= 2) { for (let k = 0; k < 8; k++) { c.fillStyle = "#3A3F47"; c.fillRect(210 + k * 32, y + 6, 28, hh - 12); c.fillStyle = "#565C66"; c.fillRect(212 + k * 32, y + 8, 24, 6); } }
      else { c.fillStyle = "#4A505A"; c.fillRect(220, y + 4, 200, hh - 8); c.fillStyle = "rgba(0,0,0,0.5)"; for (let xx = 226; xx < 414; xx += 9) c.fillRect(xx, y + 7, 5, hh - 14); }
      c.fillStyle = "#8A919C"; c.fillRect(38, y + hh / 2 - 6, 6, 12); c.fillRect(w - 44, y + hh / 2 - 6, 6, 12);   // the ear screws
    }
    u += size; i++;
  }
});
// the rack's rear (seen across the hot aisle): perforated door, cable bundles behind
export const rackBack = () => canvasTex("deq_rackback", 256, 854, (c, w, h) => {
  c.fillStyle = "#101216"; c.fillRect(0, 0, w, h);
  const cols = ["#2B6FD6", "#E3C03A", "#2C3340", "#3F8F5A", "#5E6672"];
  for (let i = 0; i < 70; i++) { c.strokeStyle = cols[i % 5]; c.globalAlpha = 0.55; c.lineWidth = 3; c.beginPath(); const x = 20 + rnd(i * 3.1) * (w - 40); c.moveTo(x, 0); c.bezierCurveTo(x + 30 * (rnd(i) - 0.5), h * 0.3, x - 30 * (rnd(i * 2) - 0.5), h * 0.7, x + 10, h); c.stroke(); }
  c.globalAlpha = 1; c.fillStyle = "rgba(0,0,0,0.5)"; for (let y = 4; y < h; y += 8) for (let x = 4 + ((y / 8) % 2) * 4; x < w; x += 8) c.fillRect(x, y, 4, 4);
});

// ── raised-floor tile (600 mm): high-pressure laminate with a speckle and a black edge trim; perforated variant for the cold aisle ──
export const floorTile = (perf = false) => canvasTex(`deq_rf_${perf}`, 512, 512, (c, w, h) => {
  c.fillStyle = perf ? "#9CA3AC" : "#C9CCCF"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i) > 0.5 ? 0 : 255},${rnd(i) > 0.5 ? 0 : 255},${rnd(i) > 0.5 ? 0 : 255},${0.05 + 0.06 * rnd(i * 3)})`; c.fillRect(rnd(i * 1.7) * w, rnd(i * 2.9) * h, 2, 2); }
  if (perf) { c.fillStyle = "#2A2D31"; for (let y = 36; y < h - 30; y += 22) for (let x = 36; x < w - 30; x += 22) c.fillRect(x, y, 13, 13); }
  c.strokeStyle = "#202226"; c.lineWidth = 10; c.strokeRect(0, 0, w, h);
});

// ── the KVM console in the rack: a dark monitoring terminal; on "coding issue" an alert box CODING ISSUE comes up (q: 0..1 in 6 steps) ─
const termLines = (c, x0, y0, w, n, lh, seed, alpha = 0.55) => {
  for (let i = 0; i < n; i++) {
    const y = y0 + i * lh; let x = x0;
    c.fillStyle = `rgba(120,160,210,${alpha * 0.6})`; c.fillRect(x, y, 60, lh * 0.42); x += 80;
    const segs = 2 + Math.floor(rnd(seed + i * 3.1) * 5);
    for (let s = 0; s < segs; s++) { const sw = 30 + rnd(seed + i * 7.3 + s) * 170; c.fillStyle = s % 3 === 1 ? `rgba(240,200,120,${alpha})` : `rgba(200,215,235,${alpha})`; c.fillRect(x, y, sw, lh * 0.42); x += sw + 18; if (x > x0 + w) break; }
  }
};
export const kvmScreen = (q) => canvasTex(`deq_kvm_${q}`, 1024, 800, (c, w, h) => {
  c.fillStyle = "#081120"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#12233D"; c.fillRect(0, 0, w, 54); termLines(c, 24, 18, 600, 1, 30, 77, 0.7);
  termLines(c, 24, 84, w - 60, 24, 29, 11, 0.5);
  if (q > 0) {
    // the alert: a white card with a red bar on its left edge, CODING ISSUE big (q fades and scales it in over 6 f)
    c.save(); c.globalAlpha = q; const s = 0.94 + 0.06 * q; c.translate(w / 2, h / 2); c.scale(s, s); c.translate(-w / 2, -h / 2);
    c.fillStyle = "rgba(0,0,0,0.45)"; c.fillRect(34, 150, w - 56, 520);
    c.fillStyle = "#F4F6FA"; c.beginPath(); c.roundRect(22, 136, w - 44, 510, 14); c.fill();
    c.fillStyle = RED; c.beginPath(); c.roundRect(22, 136, 24, 510, [14, 0, 0, 14]); c.fill();
    c.fillStyle = RED; c.beginPath(); c.arc(w - 90, 200, 30, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#FFFFFF"; c.font = F(800, 44); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("!", w - 90, 203);
    // CODING ISSUE as big as the card allows (shrunk only if a face measures wider than the card)
    c.fillStyle = NAVY; c.textAlign = "left"; let fs = 206; c.font = F(800, fs);
    const mw = Math.max(c.measureText("CODING").width, c.measureText("ISSUE").width); if (mw > w - 150) { fs = Math.floor(fs * (w - 150) / mw); c.font = F(800, fs); }
    c.fillText("CODING", 84, 318); c.fillText("ISSUE", 84, 524);
    c.restore();
  }
});

// ── the branch loan officer's monitor (16:9, 2048 × 1152): a generic loan-desk screen — a blurred form column on the left; on the
//    right the score panel: EQUIFAX (the bureau the score came from), CREDIT / SCORE big on two lines, the score box with BLURRED digits
//    (never a legible number). red (0..1, 6 steps) turns the score box red.
export const branchScreen = (red) => canvasTex(`deq_br_${red}`, 2048, 1152, (c, w, h) => {
  c.fillStyle = "#EEF2F7"; c.fillRect(0, 0, w, h);
  c.fillStyle = NAVY; c.fillRect(0, 0, w, 96);
  c.fillStyle = "rgba(255,255,255,0.55)"; for (let i = 0; i < 5; i++) c.fillRect(50 + i * 170, 38, 120, 18);
  c.fillStyle = "#FFFFFF"; c.fillRect(30, 130, 700, 990);
  for (let i = 0; i < 10; i++) { c.fillStyle = "#B8C3D2"; c.fillRect(64, 172 + i * 94, 150 + 60 * rnd(i * 3), 16); c.fillStyle = "#E4E9F0"; c.fillRect(64, 198 + i * 94, 620, 36); c.fillStyle = "#9AA6B6"; c.fillRect(78, 209 + i * 94, 110 + 280 * rnd(i * 5.3), 13); }
  c.fillStyle = "#FFFFFF"; c.fillRect(760, 130, 1258, 990);
  c.textAlign = "left"; c.textBaseline = "middle";
  c.fillStyle = EQ_RED; c.font = F(800, 62); if ("letterSpacing" in c) c.letterSpacing = "5px"; c.fillText("EQUIFAX", 820, 200); if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.fillStyle = NAVY; c.font = F(800, 270); c.fillText("CREDIT", 808, 395); c.fillText("SCORE", 808, 640);
  const box = `rgb(${Math.round(232 - 17 * red)},${Math.round(238 - 200 * red)},${Math.round(246 - 185 * red)})`;
  c.fillStyle = box; c.beginPath(); c.roundRect(820, 800, 1140, 280, 22); c.fill();
  // the digits: never glyphs — three soft blurred blobs where a score would be (unreadable by construction)
  c.save(); c.filter = "blur(18px)"; c.fillStyle = red > 0.5 ? "rgba(255,255,255,0.8)" : "rgba(11,31,58,0.55)";
  [0, 1, 2].forEach((k) => { c.beginPath(); c.ellipse(1190 + k * 190, 940, 62, 95, 0, 0, Math.PI * 2); c.fill(); }); c.restore();
  c.fillStyle = red > 0.5 ? "rgba(255,255,255,0.3)" : "rgba(11,31,58,0.14)"; for (let k = 0; k < 5; k++) c.fillRect(900 + rnd(k * 5) * 700, 850 + k * 40, 160 + 200 * rnd(k * 2), 12);
});

// ── the hanging LOANS sign of the branch (navy plate, white Figtree) ─────────────────────────────────────────────────────────────
export const loansSign = () => canvasTex("deq_loans", 1024, 320, (c, w, h) => {
  c.fillStyle = NAVY; c.beginPath(); c.roundRect(0, 0, w, h, 26); c.fill();
  c.fillStyle = "#FFFFFF"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = F(800, 190); if ("letterSpacing" in c) c.letterSpacing = "16px"; c.fillText("LOANS", w / 2 + 8, h / 2 + 8);
});

// ── the data hall's ceiling-hung aisle display: EVERY REQUEST (q 0..1 = its fade-in over 6 f; before that a dim aisle-ID bar) ─────
export const aisleDisplay = (q) => canvasTex(`deq_aisle2_${q}`, 2048, 1152, (c, w, h) => {
  c.fillStyle = "#050B16"; c.fillRect(0, 0, w, h);
  c.fillStyle = "rgba(0,93,200,0.35)"; c.fillRect(0, h - 30, w, 30);
  if (q > 0) {
    c.globalAlpha = q; c.fillStyle = "#FFFFFF"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = F(800, 330);
    if ("letterSpacing" in c) c.letterSpacing = "10px"; c.fillText("EVERY", w / 2 + 5, h * 0.3); c.fillText("REQUEST", w / 2 + 5, h * 0.7); c.globalAlpha = 1;
  } else { c.fillStyle = "rgba(127,176,240,0.3)"; c.fillRect(w / 2 - 300, h / 2 - 40, 600, 80); }
});

// ── the macro: the code on the developer's monitor. step: 0 plain, 1 the cursor on the char, 2 the char gone, 3 the new char red,
//    4 the new char white. Lines away from the edited one are progressively blurred (the macro lens' shallow depth of field).
const CODE = [
  ["def ", "score_request", "(file, model):"],
  ["    base = model.", "baseline", "(file)"],
  ["    score = base"],
  ["    for ", "line", " in file.tradelines:"],
  ["        adj = model.", "weight", "(line)"],
  ["        if line.status == ", "\"open\"", ":"],
  ["            score ", "+", "= adj"],
  ["        elif line.late:"],
  ["            score -= model.", "penalty", "(line)"],
  ["    return model.", "clamp", "(score)"],
];
export const EDIT_LINE = 6;
export const codeScreen = (step, fb = 0) => canvasTex(`deq_code_${step}_${fb}`, 2048, 1280, (c, w, h) => {
  c.fillStyle = "#0E1621"; c.fillRect(0, 0, w, h);
  c.save(); if (fb > 0) c.filter = `blur(${fb * 4}px)`;
  c.fillStyle = "#16202E"; c.fillRect(0, 0, 150, h);                             // the gutter
  c.fillStyle = "#1B2738"; c.fillRect(0, 0, w, 64); c.fillStyle = "#24344B"; c.fillRect(150, 0, 420, 64);
  const lh = 104, y0 = 150;
  for (let i = 0; i < CODE.length; i++) {
    const y = y0 + i * lh, d = Math.abs(i - EDIT_LINE);
    c.save(); { const bl = (d === 0 ? 0 : Math.min(9, 1.2 + d * 1.6)) + fb * 4; c.filter = bl > 0 ? `blur(${bl}px)` : "none"; }
    if (i === EDIT_LINE) { c.fillStyle = "#1A2840"; c.fillRect(150, y - 52, w - 150, lh); }
    c.font = `500 64px ${MONO}`; c.textBaseline = "middle"; c.textAlign = "right"; c.fillStyle = "#4A5A72"; c.fillText(String(i + 1), 120, y);
    c.textAlign = "left"; let x = 190;
    CODE[i].forEach((seg, k) => {
      const isEdit = i === EDIT_LINE && k === 1;
      let col = k === 1 ? "#7FB0F0" : "#D5DEEA";
      if (/def |return|for |if |elif /.test(seg) && k === 0) col = "#D5DEEA";
      if (isEdit) {
        const cw = c.measureText("+").width;
        if (step === 1) { c.fillStyle = "#3D6FB8"; c.fillRect(x - 2, y - 40, cw + 4, 80); }
        if (step === 2) { c.fillStyle = "#E8EEF6"; c.fillRect(x, y - 40, 6, 80); x += cw; return; }   // gone: the caret alone
        const ch = step >= 3 ? "-" : "+";
        c.fillStyle = step === 3 ? RED : step === 1 ? "#FFFFFF" : "#D5DEEA"; c.fillText(ch, x, y + 2); x += cw; return;
      }
      c.fillStyle = col; c.fillText(seg, x, y + 2); x += c.measureText(seg).width;
    });
    c.restore();
  }
  c.restore();
  // a soft vignette (the macro lens)
  const g = c.createRadialGradient(w * 0.45, y0 + EDIT_LINE * lh, 200, w * 0.45, y0 + EDIT_LINE * lh, w * 0.8); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.5)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
});

// ── the second monitor: a credit-monitoring dashboard card with an analogue score dial. a = the needle angle (0..1 along the arc, 0.01
//    steps), red (0/1: the needle and the arc's lit part turn red after the change), blur (0..4: out of focus while the camera is on the code)
export const dialScreen = (a, red, blur) => canvasTex(`deq_dial_${a}_${red}_${blur}`, 1536, 960, (c, W0, H0) => {
  c.scale(0.75, 0.75); const w = 2048, h = 1280;
  c.fillStyle = "#0E1621"; c.fillRect(0, 0, w, h);
  c.save(); if (blur > 0) c.filter = `blur(${blur * 3.5}px)`;
  c.fillStyle = "#16202E"; c.fillRect(0, 0, w, 64);
  c.fillStyle = "#132033"; c.beginPath(); c.roundRect(220, 130, w - 440, h - 220, 30); c.fill();
  const cx = w / 2, cy = 760, R = 420;
  // the arc: 30 segments from navy to the Bankers blue; ticks
  for (let i = 0; i < 30; i++) {
    const t0 = Math.PI + (i / 30) * Math.PI, t1 = Math.PI + ((i + 0.86) / 30) * Math.PI;
    const lit = i / 30 <= a;
    c.strokeStyle = lit ? (red ? RED : `hsl(212, 90%, ${35 + 30 * (i / 30)}%)`) : "#24344B"; c.lineWidth = 70; c.beginPath(); c.arc(cx, cy, R, t0, t1); c.stroke();
  }
  c.strokeStyle = "#8FA9C8"; c.lineWidth = 6; for (let i = 0; i <= 10; i++) { const t = Math.PI + (i / 10) * Math.PI; c.beginPath(); c.moveTo(cx + Math.cos(t) * (R - 70), cy + Math.sin(t) * (R - 70)); c.lineTo(cx + Math.cos(t) * (R - 110), cy + Math.sin(t) * (R - 110)); c.stroke(); }
  // the needle
  const t = Math.PI + a * Math.PI;
  c.strokeStyle = red ? RED : "#FFFFFF"; c.lineWidth = 18; c.lineCap = "round"; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(t) * (R - 40), cy + Math.sin(t) * (R - 40)); c.stroke();
  c.fillStyle = "#FFFFFF"; c.beginPath(); c.arc(cx, cy, 34, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#FFFFFF"; c.textAlign = "center"; c.textBaseline = "middle"; let fs = 184; c.font = F(800, fs); if ("letterSpacing" in c) c.letterSpacing = "4px"; { const mw = c.measureText("CREDIT SCORE").width; if (mw > 1540) { fs = Math.floor(fs * 1540 / mw); c.font = F(800, fs); } } c.fillText("CREDIT SCORE", cx + 2, 1020); if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.restore();
});

// ── a monitor of generic blurred code / dashboards for background desks ─────────────────────────────────────────────────────────
export const bgScreen = (v) => canvasTex(`deq_bg_${v}`, 512, 320, (c, w, h) => {
  c.fillStyle = v % 2 ? "#0E1621" : "#E9EEF5"; c.fillRect(0, 0, w, h);
  c.save(); c.filter = "blur(3px)";
  for (let i = 0; i < 16; i++) { c.fillStyle = v % 2 ? `rgba(150,190,240,0.6)` : `rgba(30,60,110,0.5)`; c.fillRect(20 + 30 * rnd(i + v), 20 + i * 18, 80 + 300 * rnd(i * 3 + v), 8); }
  c.restore();
});
// night city bokeh for the dev office window (soft discs)
export const cityBokeh = () => canvasTex("deq_bokeh", 1024, 512, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#071A36"); g.addColorStop(1, "#0F2E5C"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 140; i++) { const x = rnd(i * 2.3) * w, y = h * (0.35 + 0.6 * rnd(i * 5.1)), r = 6 + 22 * rnd(i * 7.9); const warm = rnd(i * 1.3) > 0.55; const gg = c.createRadialGradient(x, y, 0, x, y, r); gg.addColorStop(0, warm ? "rgba(255,205,130,0.55)" : "rgba(160,200,255,0.45)"); gg.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = gg; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); }
});
// keyboard keycaps (top view) for desks
export const keyboardTop = () => canvasTex("deq_kb", 1024, 340, (c, w, h) => {
  c.fillStyle = "#1E2228"; c.fillRect(0, 0, w, h);
  for (let r = 0; r < 5; r++) for (let k = 0; k < 15; k++) { c.fillStyle = "#33383F"; c.beginPath(); c.roundRect(14 + k * 67, 16 + r * 64, 58, 54, 8); c.fill(); c.fillStyle = "rgba(255,255,255,0.05)"; c.fillRect(18 + k * 67, 18 + r * 64, 50, 4); }
});
export const paperSheet = (seed) => canvasTex(`deq_sheet_${seed}`, 512, 660, (c, w, h) => {
  paperGrain(c, w, h, "#F4F3EE", 4000, seed);
  c.fillStyle = "rgba(30,50,80,0.35)"; c.save(); c.filter = "blur(1.5px)";
  for (let i = 0; i < 26; i++) c.fillRect(50, 70 + i * 21, 120 + 280 * rnd(seed + i), 6);
  c.restore();
});
