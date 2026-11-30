// @ts-nocheck
// ★ V40 builder D — the canvas textures for Wayne's 1970s ranch house (house, exit) and the Pahrump desert house (ending).
//   Every printed surface carries real typed text (CLAUDE.md "no grey placeholder lines"); figures/dates only from FACTCHECK.md
//   (the amendment's date: APRIL 12, 1976; the names; APPLE COMPUTER COMPANY). Nothing that could pass for a real record: no
//   addresses, no postmarks, no signatures (typed names on the lines only), no check/stamp numbers.
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { line, para, rule, grain, SANS, SERIF } from "./print_type";
import { MONO } from "./p_props";

const rep = (t, sx, sy = sx) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / sx, 1 / sy); t.needsUpdate = true; return t; };
const lin = (t) => { t.colorSpace = THREE.NoColorSpace; return t; };
export { rep, lin };

// ── surfaces (metric tiles: the Mesher's `metric` UVs are metres; rep(t, s) = one tile every s metres) ───────────────────────
// BOARD-AND-BATTEN siding (the 1970s ranch's upper walls): 0.3 m boards, a 5 cm batten over each joint, soft grain
const bbDraw = (bump) => (c, w, h) => {
  c.fillStyle = bump ? "#9A9A9A" : "#F4F4F4"; c.fillRect(0, 0, w, h);
  if (!bump) for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(0,0,0,${0.02 + rnd(i) * 0.035})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 1.5, 40 + rnd(i + 3) * 200); }
  const n = 4, bw = w / n;
  for (let k = 0; k < n; k++) {
    const x = k * bw;
    // the batten: raised, a lit left edge, a shadowed right edge
    const g = c.createLinearGradient(x - 8, 0, x + 12, 0);
    if (bump) { g.addColorStop(0, "#9A9A9A"); g.addColorStop(0.15, "#FFFFFF"); g.addColorStop(0.85, "#FFFFFF"); g.addColorStop(1, "#6A6A6A"); }
    else { g.addColorStop(0, "#FFFFFF"); g.addColorStop(0.2, "#FAFAFA"); g.addColorStop(0.8, "#EDEDED"); g.addColorStop(1, "#9AA0A8"); }
    c.fillStyle = g; c.fillRect(x - 8, 0, 20, h);
    if (!bump) { c.fillStyle = "rgba(20,26,34,0.28)"; c.fillRect(x + 12, 0, 4, h); }
  }
};
export const bbMap = () => rep(canvasTex("d_bb", 512, 512, bbDraw(false)), 1.2);
export const bbBump = () => lin(rep(canvasTex("d_bbB", 512, 512, bbDraw(true)), 1.2));
// STUCCO (the desert house; the ranch's gable ends): a sand-float finish, faint trowel swirls, a few hairline cracks
const stuccoDraw = (bump) => (c, w, h) => {
  c.fillStyle = bump ? "#808080" : "#F2F2F2"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000; i++) { const v = rnd(i); c.fillStyle = bump ? `rgba(${v < 0.5 ? "0,0,0" : "255,255,255"},${0.1 + rnd(i + 7) * 0.25})` : `rgba(${v < 0.5 ? "0,0,0" : "255,255,255"},${0.03 + rnd(i + 7) * 0.05})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); }
  for (let i = 0; i < 40; i++) { c.strokeStyle = bump ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.025)"; c.lineWidth = 6; c.beginPath(); c.arc(rnd(i * 3) * w, rnd(i * 5) * h, 40 + rnd(i) * 90, rnd(i + 1) * 6, rnd(i + 1) * 6 + 1.6); c.stroke(); }
  if (!bump) for (let i = 0; i < 3; i++) { c.strokeStyle = "rgba(30,30,30,0.18)"; c.lineWidth = 1; c.beginPath(); let x = rnd(i * 13) * w, y = rnd(i * 17) * h; c.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (rnd(i * 31 + k) - 0.5) * 30; y += 12 + rnd(k + i) * 14; c.lineTo(x, y); } c.stroke(); }
};
export const stuccoMap = () => rep(canvasTex("d_stucco", 512, 512, stuccoDraw(false)), 1.5);
export const stuccoBump = () => lin(rep(canvasTex("d_stuccoB", 512, 512, stuccoDraw(true)), 1.5));
// LAWN at blue hour: dark mown grass, mower stripes, clover patches (a 4 m tile)
export const lawnMap = () => rep(canvasTex("d_lawn", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#4E6A5A"; c.fillRect(0, 0, w, h);
  for (let k = 0; k < 4; k++) { c.fillStyle = k % 2 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)"; c.fillRect(0, k * h / 4, w, h / 4); }
  for (let i = 0; i < 60000; i++) { const g = rnd(i); c.fillStyle = g < 0.5 ? `rgba(20,40,30,${0.2 + rnd(i + 1) * 0.3})` : `rgba(150,180,160,${0.08 + rnd(i + 1) * 0.12})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1.5, 3 + rnd(i + 4) * 4); }
  for (let i = 0; i < 30; i++) { const x = rnd(i * 7) * w, y = rnd(i * 11) * h, r = 20 + rnd(i) * 60, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(30,50,40,0.25)"); g.addColorStop(1, "rgba(30,50,40,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
}), 4);
// ASPHALT: aggregate speckle, a tar-snake crack or two, oil drips (a 3 m tile)
export const asphaltMap = () => rep(canvasTex("d_asph", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#3C4350"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 70000; i++) { const g = rnd(i); c.fillStyle = `rgba(${g < 0.5 ? "10,12,16" : "170,176,186"},${0.1 + rnd(i + 1) * 0.22})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  for (let i = 0; i < 3; i++) { c.strokeStyle = "rgba(8,10,14,0.55)"; c.lineWidth = 5; c.beginPath(); let x = rnd(i * 9) * w, y = rnd(i * 5) * h; c.moveTo(x, y); for (let k = 0; k < 14; k++) { x += (rnd(i * 40 + k) - 0.5) * 60; y += (rnd(i * 50 + k) - 0.3) * 50; c.lineTo(x, y); } c.stroke(); }
}), 3);
// DESERT GROUND (Pahrump): pale caliche sand with gravel, darker pebbles, faint wind ripples (a 3 m tile)
export const desertMap = () => rep(canvasTex("d_desert", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#9C968A"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { const x = rnd(i * 7) * w, y = rnd(i * 11) * h, r = 60 + rnd(i) * 140, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rnd(i) < 0.5 ? "70,66,60" : "190,184,172"},0.18)`); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 50000; i++) { const g = rnd(i); c.fillStyle = `rgba(${g < 0.45 ? "40,38,36" : g < 0.8 ? "200,196,186" : "110,100,90"},${0.12 + rnd(i + 1) * 0.3})`; const s = 1.5 + Math.pow(rnd(i + 5), 4) * 7; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, s, s * (0.6 + rnd(i + 6) * 0.6)); }
  for (let y = 0; y < h; y += 22) { c.strokeStyle = "rgba(255,255,255,0.035)"; c.lineWidth = 3; c.beginPath(); for (let x = 0; x <= w; x += 16) c.lineTo(x, y + Math.sin(x / 70 + y) * 5); c.stroke(); }
}), 3);
export const desertBump = () => lin(rep(canvasTex("d_desertB", 512, 512, (c, w, h) => {
  c.fillStyle = "#808080"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 14000; i++) { c.fillStyle = `rgba(255,255,255,${0.2 + rnd(i) * 0.5})`; const s = 1 + Math.pow(rnd(i + 5), 3) * 5; c.beginPath(); c.arc(rnd(i + 2) * w, rnd(i + 3) * h, s, 0, 7); c.fill(); }
}), 3));
// WOOD (bench top, the stand, fascia): oiled fir grain (a 1 m tile)
export const woodMap = () => rep(canvasTex("d_wood", 512, 512, (c, w, h) => {
  c.fillStyle = "#8A6A4A"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) { const y = rnd(i) * h, a = 0.05 + rnd(i + 1) * 0.12; c.strokeStyle = rnd(i + 2) < 0.6 ? `rgba(50,32,18,${a})` : `rgba(200,170,130,${a})`; c.lineWidth = 0.8 + rnd(i + 3) * 2.5; c.beginPath(); for (let x = 0; x <= w; x += 16) c.lineTo(x, y + Math.sin(x / 90 + i) * 6 + Math.sin(x / 23 + i * 3) * 1.2); c.stroke(); }
  for (let i = 0; i < 4; i++) { const x = rnd(i * 7) * w, y = rnd(i * 9) * h; c.fillStyle = "rgba(60,36,20,0.35)"; c.beginPath(); c.ellipse(x, y, 10, 5, 0, 0, 7); c.fill(); }
}), 1);
// PEGBOARD (the garage's back wall over the bench): tempered hardboard, 1-inch hole grid
export const pegMap = () => rep(canvasTex("d_peg", 512, 512, (c, w, h) => {
  c.fillStyle = "#7A6248"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 6000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "40,28,18" : "160,130,100"},${rnd(i + 1) * 0.08})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 3, 1); }
  const n = 20, s = w / n;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { c.fillStyle = "#1A140E"; c.beginPath(); c.arc(x * s + s / 2, y * s + s / 2, s * 0.16, 0, 7); c.fill(); }
}), 0.5);
// DRYWALL (the garage inside, taped and unpainted): pale grey-cream, the taped joints faintly darker
export const drywallMap = () => rep(canvasTex("d_dry", 512, 512, (c, w, h) => {
  c.fillStyle = "#D9D4C8"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 12000; i++) { c.fillStyle = `rgba(0,0,0,${rnd(i) * 0.03})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); }
  const g = c.createLinearGradient(w / 2 - 30, 0, w / 2 + 30, 0); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, "rgba(240,236,226,0.9)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(w / 2 - 30, 0, 60, h);
  for (let i = 0; i < 6; i++) { c.fillStyle = "rgba(200,194,182,0.9)"; c.beginPath(); c.arc(w / 2, 40 + i * 80, 4, 0, 7); c.fill(); }
}), 2.4);
// GARAGE FLOOR: troweled concrete with a control joint, oil stains, tyre scuffs, a dusting (a 3 m tile)
export const gfloorMap = () => rep(canvasTex("d_gfloor", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#8D8C88"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 30000; i++) { const g = rnd(i); c.fillStyle = `rgba(${g < 0.5 ? "0,0,0" : "255,255,255"},${rnd(i + 1) * 0.05})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 3, 2); }
  for (let i = 0; i < 6; i++) { const x = rnd(i * 7) * w, y = rnd(i * 11) * h, r = 30 + rnd(i) * 80, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(20,18,16,0.35)"); g.addColorStop(0.6, "rgba(20,18,16,0.15)"); g.addColorStop(1, "rgba(20,18,16,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  c.fillStyle = "rgba(20,20,20,0.45)"; c.fillRect(0, h / 2 - 2, w, 3);
}), 3);

// ── the LIT WINDOWS (a 1970s room seen through the glass at blue hour): drapes half drawn, a table lamp, a lamp-lit wall ─────────
//   kind 0: the living room's picture window (pinch-pleat drapes, a lamp on an end table, a framed picture, a sofa back)
//   kind 1: a bedroom (sheer curtain drawn, the lamp's glow through it)
//   kind 2: the Pahrump front window (sheer curtain, the table lamp behind it — the camera pushes into this glow)
const roomDraw = (kind, emis) => (c, w, h) => {
  // the room: a warm lamp-lit back wall falling off to the corners
  const lx = kind === 0 ? w * 0.7 : w * 0.5, ly = kind === 2 ? h * 0.52 : h * 0.5;
  const g = c.createRadialGradient(lx, ly, 0, lx, ly, w * 0.9);
  if (emis) { g.addColorStop(0, kind === 2 ? "#FFC888" : "#FFE2B0"); g.addColorStop(0.25, kind === 2 ? "#D88A40" : "#E8A35C"); g.addColorStop(0.6, "#6A4226"); g.addColorStop(1, "#22160E"); }
  else { g.addColorStop(0, "#F4D6A8"); g.addColorStop(0.4, "#B98B5E"); g.addColorStop(1, "#3A2A1E"); }
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  if (kind === 0) {
    // a framed picture on the wall, the sofa's back along the bottom, the end table and the lamp (shade lit from inside)
    c.fillStyle = emis ? "#3A2614" : "#4A3420"; c.fillRect(w * 0.18, h * 0.2, w * 0.24, h * 0.22);
    c.fillStyle = emis ? "#6A4A2A" : "#9C8466"; c.fillRect(w * 0.2, h * 0.225, w * 0.2, h * 0.17);
    c.fillStyle = emis ? "#20140C" : "#3E2C20"; c.fillRect(0, h * 0.66, w * 0.62, h * 0.34);
    c.fillStyle = emis ? "#2A1A10" : "#4A3424"; c.fillRect(w * 0.03, h * 0.6, w * 0.56, h * 0.1);
    c.fillStyle = emis ? "#1A120A" : "#2E2218"; c.fillRect(w * 0.64, h * 0.7, w * 0.14, h * 0.3);
    c.fillStyle = emis ? "#FFF0D0" : "#FFF4DC"; c.beginPath(); c.moveTo(w * 0.655, h * 0.42); c.lineTo(w * 0.745, h * 0.42); c.lineTo(w * 0.765, h * 0.56); c.lineTo(w * 0.635, h * 0.56); c.closePath(); c.fill();
    c.fillStyle = emis ? "#3A2612" : "#5A4430"; c.fillRect(w * 0.695, h * 0.56, w * 0.01, h * 0.14);
  }
  if (kind === 2) {
    // the table lamp behind the sheer: a pleated drum shade lit from inside, its base, the table edge
    const sg = c.createRadialGradient(w * 0.5, h * 0.46, 2, w * 0.5, h * 0.46, w * 0.12); sg.addColorStop(0, emis ? "#FFC27A" : "#F8C890"); sg.addColorStop(1, emis ? "#E07A2C" : "#D88A48");
    c.fillStyle = sg; c.beginPath(); c.moveTo(w * 0.42, h * 0.38); c.lineTo(w * 0.58, h * 0.38); c.lineTo(w * 0.61, h * 0.53); c.lineTo(w * 0.39, h * 0.53); c.closePath(); c.fill();
    c.fillStyle = emis ? "#6A4020" : "#7A5A3A"; c.fillRect(w * 0.49, h * 0.53, w * 0.02, h * 0.1); c.beginPath(); c.ellipse(w * 0.5, h * 0.645, w * 0.05, h * 0.015, 0, 0, 7); c.fill();
    c.fillStyle = emis ? "#24160C" : "#3A2A1C"; c.fillRect(w * 0.3, h * 0.655, w * 0.4, h * 0.02);
  }
  // the drapes (kind 0: pinch-pleat drapes either side; 1 & 2: a sheer over the whole glass, gathered in soft vertical folds)
  if (kind === 0) {
    for (const [x0, x1] of [[0, w * 0.16], [w * 0.84, w]]) {
      for (let x = x0; x < x1; x += 6) { const f = 0.5 + 0.5 * Math.sin(x / 9); c.fillStyle = emis ? `rgba(${120 + f * 60},${80 + f * 40},${40 + f * 20},1)` : `rgba(${150 + f * 50},${120 + f * 40},${80 + f * 30},1)`; c.fillRect(x, 0, 6, h); }
    }
    c.fillStyle = emis ? "rgba(60,40,20,1)" : "rgba(90,70,50,1)"; c.fillRect(0, 0, w, h * 0.04);
  } else {
    for (let x = 0; x < w; x += 4) { const f = 0.5 + 0.5 * Math.sin(x / 11 + Math.sin(x / 37) * 2); c.fillStyle = emis ? `rgba(255,236,200,${0.1 + f * 0.16})` : `rgba(250,240,225,${0.25 + f * 0.25})`; c.fillRect(x, 0, 4, h); }
  }
  if (!emis) { c.fillStyle = "rgba(255,255,255,0.05)"; c.fillRect(0, 0, w, h); }
};
export const roomTex = (kind) => canvasTex(`d_room${kind}`, 512, 512, roomDraw(kind, false));
export const roomEmis = (kind) => canvasTex(`d_roomE${kind}`, 512, 512, roomDraw(kind, true));
// a dark (unlit) window: the night sky's reflection in the pane over a dark room
export const darkWinTex = () => canvasTex("d_darkwin", 256, 256, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#5A7EB0"); g.addColorStop(0.45, "#203A60"); g.addColorStop(1, "#0C1A2E"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "rgba(255,255,255,0.08)"; c.beginPath(); c.moveTo(w * 0.1, 0); c.lineTo(w * 0.35, 0); c.lineTo(w * 0.1, h); c.lineTo(0, h); c.fill();
});

// ── the AMENDMENT (exit: "Eleven days in, he quit.") — one typed page on the contract's paper, the same typewriter face ──────────
//   plain typed text; the date APRIL 12, 1976 (FACTCHECK: 11 days after 1 April); the three names and the partnership's name;
//   no signatures copied: the signature lines carry the typed names only
const PAPER = "#F3EEDF", INK = "#1E2330";
export const AMEND = { w: 0.216, h: 0.279 };
export const amendTex = () => canvasTex("d_amend_v1", 1700, 2196, (c, w, h) => {
  c.fillStyle = PAPER; c.fillRect(0, 0, w, h);
  const g = c.createRadialGradient(w / 2, h / 2, w * 0.2, w / 2, h / 2, w * 0.75);
  g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(150,120,70,0.16)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  grain(c, w, h, 9000, (i) => rnd(i + 4111), "120,100,70", 0.03, 0.06, 1.6);
  [h / 3, (2 * h) / 3].forEach((fy) => { c.fillStyle = "rgba(120,100,70,0.10)"; c.fillRect(0, fy - 1, w, 2); c.fillStyle = "rgba(255,255,255,0.35)"; c.fillRect(0, fy + 1, w, 1.5); });
  const L = 210, R = w - 200, px = 44;
  line(c, "AMENDMENT", w / 2, 300, { px: 58, fam: MONO, color: INK, align: "center", w: 700, track: 12 });
  line(c, "TO THE AGREEMENT OF APRIL 1, 1976", w / 2, 380, { px: 44, fam: MONO, color: INK, align: "center" });
  // the date, typed at the right margin (the line the camera settles on, "Eleven days in")
  line(c, "April 12, 1976", R, 520, { px: 50, fam: MONO, color: INK, align: "right", w: 700 });
  let y = 660;
  y = para(c, "This AMENDMENT is made by and between STEPHEN G. WOZNIAK, STEVEN P. JOBS and RONALD G. WAYNE, the Parties to the Agreement of April 1, 1976 forming the partnership known as APPLE COMPUTER COMPANY.", L, y, R - L, { px, lh: 1.55, fam: MONO, color: INK, indent: 90 }) + 40;
  y = para(c, "1. WITHDRAWAL. RONALD G. WAYNE hereby withdraws as a partner of APPLE COMPUTER COMPANY, effective as of the date of this Amendment.", L, y, R - L, { px, lh: 1.55, fam: MONO, color: INK, indent: 90 }) + 40;
  y = para(c, "2. SETTLEMENT. His interest in the Partnership shall be settled by agreement of the Parties, as provided in the Agreement.", L, y, R - L, { px, lh: 1.55, fam: MONO, color: INK, indent: 90 }) + 40;
  y = para(c, "3. Except as stated in this Amendment, the Agreement shall continue in effect between the remaining Parties.", L, y, R - L, { px, lh: 1.55, fam: MONO, color: INK, indent: 90 }) + 40;
  for (const nm of ["STEPHEN G. WOZNIAK", "STEVEN P. JOBS", "RONALD G. WAYNE"]) { y += 110; rule(c, L + 600, y, R, 2.2, INK); line(c, nm, L + 600, y + 52, { px: 38, fam: MONO, color: INK }); y += 50; }
  // a typewriter's tell: a struck-over letter and a faint carbon smudge at the foot
  c.fillStyle = "rgba(30,35,48,0.06)"; c.fillRect(L, h - 230, 300, 18);
  line(c, "- 1 -", w / 2, h - 140, { px: 38, fam: MONO, color: INK, align: "center" });
});

// ── the ENVELOPE (exit: "Jobs mailed him a check"): a plain white business envelope, typed to Ronald G. Wayne, a generic flag stamp
//   (no denomination, no postmark: nothing that dates or locates it as a real record)
export const ENV = { w: 0.165, h: 0.092 };
export const envTex = () => canvasTex("d_env_v1", 1650, 920, (c, w, h) => {
  c.fillStyle = "#EEF0EE"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 5000, (i) => rnd(i + 777), "120,120,120", 0.02, 0.05, 1.4);
  // the stamp: perforated edge, a waving flag in blue and red, white border
  const sx = w - 250, sy = 60, sw = 170, sh = 200;
  c.fillStyle = "#FFFFFF"; c.fillRect(sx, sy, sw, sh);
  for (let k = 0; k <= 12; k++) { c.fillStyle = "#EEF0EE"; c.beginPath(); c.arc(sx + (k / 12) * sw, sy, 6, 0, 7); c.arc(sx + (k / 12) * sw, sy + sh, 6, 0, 7); c.fill(); }
  for (let k = 0; k <= 14; k++) { c.fillStyle = "#EEF0EE"; c.beginPath(); c.arc(sx, sy + (k / 14) * sh, 6, 0, 7); c.arc(sx + sw, sy + (k / 14) * sh, 6, 0, 7); c.fill(); }
  c.fillStyle = "#24407A"; c.fillRect(sx + 18, sy + 18, sw - 36, sh - 36);
  for (let k = 0; k < 7; k++) { c.fillStyle = k % 2 ? "#F4F0E8" : "#B8323A"; c.fillRect(sx + 26, sy + 60 + k * 14, sw - 52, 14); }
  c.fillStyle = "#24407A"; c.fillRect(sx + 26, sy + 60, 56, 56);
  line(c, "USA", sx + sw / 2, sy + 52, { px: 30, w: 700, color: "#F4F0E8", align: "center", fam: SANS });
  // REV1 detail: the machine cancel over the stamp (wavy bars only: no town, no date), a faint crease where it was carried folded
  c.strokeStyle = "rgba(20,24,40,0.55)"; c.lineWidth = 5;
  for (let i = 0; i < 6; i++) { c.beginPath(); for (let x = sx - 260; x <= sx + 120; x += 8) c.lineTo(x, sy + 50 + i * 22 + Math.sin(x / 14) * 6); c.stroke(); }
  c.fillStyle = "rgba(0,0,0,0.05)"; c.fillRect(0, h * 0.48, w, 3); c.fillStyle = "rgba(255,255,255,0.4)"; c.fillRect(0, h * 0.48 + 3, w, 2);
  // the typed address block: the name only
  line(c, "Mr. Ronald G. Wayne", w * 0.38, h * 0.6, { px: 58, fam: MONO, color: "#1E2330" });
  // the flap's shadow line along the top (the back is not seen), and a torn opening at the right end (it has been opened)
  c.fillStyle = "rgba(0,0,0,0.06)"; c.fillRect(0, 0, w, 8);
  c.fillStyle = "rgba(0,0,0,0.12)"; for (let y = 0; y < h; y += 10) c.fillRect(w - 10 - rnd(y) * 8, y, 10 + rnd(y) * 8, 10);
});

// ── the SLOT MACHINE (house: "had already lost a slot machine company"): a generic 1950s–60s three-reel upright, no brand ─────────
//   the reel strips (cherries, bars, bells, lemons, plums, sevens: the classic generic symbols), the award card behind the glass above
//   the reels (plain type, no maker's name), the front casting's enamel with chrome trim
export const REEL_DIR = 1;   // which way a symbol's "up" runs around the reel (flip if the stills show them upside down)
const reelSym = (c, k, cx, cy) => {
  if (k === "cherry") { c.strokeStyle = "#2C5A2A"; c.lineWidth = 6; c.beginPath(); c.moveTo(cx - 24, cy + 10); c.quadraticCurveTo(cx - 10, cy - 30, cx + 18, cy - 42); c.moveTo(cx + 26, cy + 14); c.quadraticCurveTo(cx + 22, cy - 20, cx + 18, cy - 42); c.stroke(); for (const [x, y] of [[cx - 26, cy + 22], [cx + 26, cy + 26]]) { c.fillStyle = "#B0202A"; c.beginPath(); c.arc(x, y, 24, 0, 7); c.fill(); c.fillStyle = "rgba(255,255,255,0.5)"; c.beginPath(); c.arc(x - 8, y - 8, 6, 0, 7); c.fill(); } }
  if (k === "bar") { c.fillStyle = "#1A1A1A"; c.fillRect(cx - 80, cy - 30, 160, 60); line(c, "BAR", cx, cy + 18, { px: 50, w: 700, color: "#F4EFE2", align: "center", fam: SANS }); }
  if (k === "bell") { c.fillStyle = "#D4A62A"; c.beginPath(); c.moveTo(cx - 50, cy + 32); c.quadraticCurveTo(cx - 44, cy - 44, cx, cy - 46); c.quadraticCurveTo(cx + 44, cy - 44, cx + 50, cy + 32); c.closePath(); c.fill(); c.fillStyle = "#8A6A14"; c.beginPath(); c.arc(cx, cy + 38, 10, 0, 7); c.fill(); }
  if (k === "lemon") { c.fillStyle = "#E2C83A"; c.beginPath(); c.ellipse(cx, cy, 52, 36, 0, 0, 7); c.fill(); }
  if (k === "orange") { c.fillStyle = "#E07A2A"; c.beginPath(); c.arc(cx, cy, 42, 0, 7); c.fill(); c.fillStyle = "#2C5A2A"; c.fillRect(cx - 4, cy - 52, 8, 14); }
  if (k === "plum") { c.fillStyle = "#5A2A6A"; c.beginPath(); c.ellipse(cx, cy, 40, 46, 0, 0, 7); c.fill(); }
  if (k === "seven") line(c, "7", cx, cy + 40, { px: 120, w: 700, color: "#B0202A", align: "center", fam: SERIF });
};
// the reel strip for a cylinder (u = around the reel = canvas x, v = along the axis = canvas y): ten cells of 128 px round it, each
// symbol drawn turned so its "up" runs around the reel
export const reelTex = () => canvasTex("d_reel_v2", 1280, 256, (c, w, h) => {
  c.fillStyle = "#F4EFE2"; c.fillRect(0, 0, w, h);
  const sym = ["cherry", "bar", "bell", "lemon", "seven", "plum", "cherry", "bar", "bell", "orange"], s = w / sym.length;
  sym.forEach((k, i) => {
    c.strokeStyle = "rgba(0,0,0,0.12)"; c.lineWidth = 2; c.beginPath(); c.moveTo(i * s, 0); c.lineTo(i * s, h); c.stroke();
    c.save(); c.translate(i * s + s / 2, h / 2); c.rotate(REEL_DIR * Math.PI / 2); c.scale(0.62, 0.9); reelSym(c, k, 0, 0); c.restore();
  });
  c.fillStyle = "rgba(160,120,40,0.12)"; c.fillRect(0, 0, w, h);
});
export const awardTex = () => canvasTex("d_award_v1", 1024, 512, (c, w, h) => {
  c.fillStyle = "#EFE6CF"; c.fillRect(0, 0, w, h);
  c.strokeStyle = "#7A2A20"; c.lineWidth = 8; c.strokeRect(14, 14, w - 28, h - 28);
  line(c, "AWARDS", w / 2, 92, { px: 66, w: 700, color: "#7A2A20", align: "center", fam: SERIF, track: 8 });
  const rows = [["7  7  7", "JACKPOT"], ["BAR  BAR  BAR", "18"], ["BELL  BELL  BELL", "18"], ["PLUM  PLUM  PLUM", "14"], ["ORANGE  ORANGE  ORANGE", "10"], ["CHERRY  CHERRY", "5"], ["CHERRY", "2"]];
  rows.forEach(([a, b], i) => { const y = 160 + i * 46; line(c, a, 70, y, { px: 34, w: 700, color: "#2A2018", fam: SANS }); c.fillStyle = "rgba(42,32,24,0.4)"; for (let x = 520; x < w - 260; x += 16) c.fillRect(x, y - 8, 5, 4); line(c, b, w - 70, y, { px: 34, w: 700, color: "#2A2018", fam: SANS, align: "right" }); });
  grain(c, w, h, 3000, (i) => rnd(i + 91), "120,90,40", 0.03, 0.07, 1.4);
});
// dust: a soft grey film, thicker on the top surfaces' edges and in the corners (overlaid, multiplied by the albedo)
export const dustMap = () => canvasTex("d_dust", 512, 512, (c, w, h) => {
  c.fillStyle = "#D8D4CC"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 20000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "120,116,110" : "250,248,240"},${rnd(i + 1) * 0.25})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  for (let i = 0; i < 30; i++) { const x = rnd(i * 5) * w, y = rnd(i * 7) * h, r = 20 + rnd(i) * 70, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(255,255,255,0.25)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 12; i++) { c.strokeStyle = "rgba(90,86,80,0.25)"; c.lineWidth = 3; c.beginPath(); c.moveTo(rnd(i * 13) * w, rnd(i * 17) * h); c.lineTo(rnd(i * 13) * w + 60, rnd(i * 17) * h + 10); c.stroke(); }   // finger-swipes in the dust
});
// the street's mailbox lettering: reflective stick-on hardware-store letters (WAYNE) on the side
export const mboxLettersTex = () => canvasTex("d_mbox_letters", 1024, 256, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  const s = "WAYNE", lw = 150;
  [...s].forEach((ch, i) => {
    const x = w / 2 + (i - 2) * (lw + 18), y = 30, dy = (rnd(i + 3) - 0.5) * 6;
    c.fillStyle = "#14161A"; c.fillRect(x - lw / 2, y + dy, lw, 196);
    line(c, ch, x, y + dy + 168, { px: 170, w: 700, color: "#E8C24A", align: "center", fam: SANS });
  });
});
// the car's plate: CALIFORNIA (the 1970s blue plate with yellow letters) — a generic, non-real number
export const plateTex = () => canvasTex("d_plate_ca", 1024, 512, (c, w, h) => {
  c.fillStyle = "#1E3A78"; c.fillRect(0, 0, w, h);
  c.strokeStyle = "#E8C24A"; c.lineWidth = 12; c.strokeRect(16, 16, w - 32, h - 32);
  line(c, "CALIFORNIA", w / 2, 110, { px: 80, w: 700, color: "#E8C24A", align: "center", fam: SANS, track: 10 });
  // (integrator) no plate number — V39 rule: no invented plate; the blank blue plate keeps only the state name
});
