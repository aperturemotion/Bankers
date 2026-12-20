// @ts-nocheck
// ★ V45 v5 builder H — every printed surface of the armored-truck set, drawn on canvas through kit.canvasTex (font-safe, cached per key):
//   the security seal tag ($1,000,000,000,000), the stencilled UNIT 17, the red/white conspicuity tape, the combination dial, the worn
//   yellow dock-edge paint, the tyre tread, the far building's facade windows, and the LED quote board across the street
//   (off → SPCX $152.41 DEC 17 CLOSE → SPCX MARKET OPEN, a 6-frame row roll like a real LED board, quantised states only).
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { FIGURE, BODY } from "./fonts3d";

const fibre = (c, w, h, n, seed, a = 0.05) => {
  for (let i = 0; i < n; i++) {
    const x = rnd(seed + i * 3) * w, y = rnd(seed + i * 3 + 1) * h, l = 6 + rnd(seed + i * 3 + 2) * 26, t = rnd(seed + i * 7) * Math.PI;
    c.strokeStyle = `rgba(${rnd(i) > 0.5 ? "90,80,60" : "255,255,255"},${a})`; c.lineWidth = 1 + rnd(i * 5) * 1.5;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(t) * l, y + Math.sin(t) * l); c.stroke();
  }
};
// condensed text: draw `s` centred at (x, y) with horizontal scale k, shrinking until it fits maxW
const fitText = (c, s, x, y, font, px, k, maxW) => {
  c.font = `${font.w} ${px}px ${font.f}`;
  let wd = c.measureText(s).width * k;
  if (wd > maxW) { px *= maxW / wd; c.font = `${font.w} ${px}px ${font.f}`; wd = c.measureText(s).width * k; }
  c.save(); c.translate(x, y); c.scale(k, 1); c.textAlign = "center"; c.textBaseline = "alphabetic"; c.fillText(s, 0, 0); c.restore();
  return px;
};

// ── the security seal tag (Tyvek-like stock, 0.34 × 0.17 m) ──────────────────────────────────────────────────────────────
export const TAG_W = 0.34, TAG_H = 0.17;
export const tagTex = () => canvasTex("h46_tag", 2048, 1024, (c, w, h) => {
  c.fillStyle = "#F1EFE8"; c.fillRect(0, 0, w, h);
  fibre(c, w, h, 2600, 11, 0.06);
  // a faint guilloche-like security pattern over the whole card
  c.strokeStyle = "rgba(30,70,140,0.07)"; c.lineWidth = 2;
  for (let k = 0; k < 46; k++) { c.beginPath(); for (let x = 0; x <= w; x += 8) { const y = h * 0.28 + k * 16 + 10 * Math.sin(x / 41 + k * 0.7); x === 0 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); }
  // top band, red, with the white wordmark of the seal type
  c.fillStyle = "#B4222A"; c.fillRect(0, 0, w, 230);
  c.fillStyle = "rgba(0,0,0,0.12)"; c.fillRect(0, 222, w, 8);
  c.fillStyle = "#FFFFFF"; if ("letterSpacing" in c) c.letterSpacing = "28px";
  c.font = `800 120px ${BODY}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SECURITY SEAL", w / 2, 120);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  // the figure: Anton, condensed 0.82, nearly the card's width
  c.fillStyle = "#101418";
  fitText(c, "$1,000,000,000,000", w / 2, 700, { w: 400, f: FIGURE }, 420, 0.76, w * 0.92);
  // a double rule, then a barcode strip
  c.fillStyle = "#101418"; c.fillRect(70, 770, w - 140, 6); c.fillRect(70, 786, w - 140, 2);
  let x = 520; for (let i = 0; x < w - 520; i++) { const bw = 4 + Math.floor(rnd(i * 13 + 5) * 4) * 4; if (i % 2 === 0) c.fillRect(x, 830, bw, 140); x += bw + 4; }
  // a little ink softness
  c.fillStyle = "rgba(240,238,230,0.06)"; for (let i = 0; i < 400; i++) c.fillRect(rnd(i * 9) * w, rnd(i * 9 + 4) * h, 3, 3);
  // the card's grubby edge
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0.85, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(60,50,30,0.18)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
});

// ── the truck's paint (pale grey enamel, grime from the road at the foot, under every seam) — 1 tile = 2 m ─────────────────
export const paintTex = () => canvasTex("h46_paint", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#AEB3B6"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 1400; i++) { c.fillStyle = `rgba(${rnd(i) > 0.5 ? "255,255,255" : "40,40,40"},${0.02 + rnd(i * 3) * 0.03})`; const s = 6 + rnd(i * 5) * 40; c.fillRect(rnd(i * 7) * w, rnd(i * 11) * h, s, s * (0.3 + rnd(i * 2))); }
  // vertical grime streaks running down from the panel seams (the normal map's seams sit near u ≈ 0.27 and 0.78)
  for (const u of [0.27, 0.78]) for (let k = 0; k < 18; k++) {
    const x = u * w + (rnd(k * 17 + u * 100) - 0.5) * 40, y0 = rnd(k * 31) * h, L = 60 + rnd(k * 5) * 300;
    const g = c.createLinearGradient(0, y0, 0, y0 + L); g.addColorStop(0, "rgba(50,45,38,0.18)"); g.addColorStop(1, "rgba(50,45,38,0)");
    c.fillStyle = g; c.fillRect(x, y0, 3 + rnd(k) * 5, L);
  }
});
// a darker road-grime band for the lowest 0.5 m of the body and the bumper
export const grimeTex = () => canvasTex("h46_grime", 512, 256, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(70,62,52,0)"); g.addColorStop(1, "rgba(52,46,40,0.85)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(40,34,28,${0.1 + rnd(i) * 0.3})`; const y = h * (0.3 + 0.7 * Math.pow(rnd(i * 3), 0.6)); c.beginPath(); c.arc(rnd(i * 7) * w, y, 1 + rnd(i * 5) * 4, 0, 6.3); c.fill(); }
});

// ── stencilled UNIT 17 (black, on the upper left door) ─────────────────────────────────────────────────────────────────
export const unitTex = () => canvasTex("h46_unit", 1024, 256, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  c.fillStyle = "rgba(236,232,220,0.92)"; if ("letterSpacing" in c) c.letterSpacing = "18px";
  c.font = `400 170px ${FIGURE}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("UNIT 17", w / 2, h / 2 + 6);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  // stencil bridges and a little paint wear
  c.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 7; i++) c.fillRect(w / 2 - 330 + i * 103, h / 2 - 4, 10, 8);
  for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(0,0,0,${0.3 + rnd(i) * 0.6})`; c.beginPath(); c.arc(rnd(i * 3) * w, rnd(i * 5) * h, 1 + rnd(i * 7) * 3, 0, 6.3); c.fill(); }
  c.globalCompositeOperation = "source-over";
});

// ── red/white conspicuity tape (DOT-C2 pattern: 18 cm red, 12 cm white) — 1 tile = 0.6 m ───────────────────────────────
export const tapeTex = () => {
  const t = canvasTex("h46_tape", 512, 32, (c, w, h) => {
    for (let i = 0; i < 2; i++) { c.fillStyle = "#C8202A"; c.fillRect(i * w / 2, 0, w * 0.3, h); c.fillStyle = "#EDEDE6"; c.fillRect(i * w / 2 + w * 0.3, 0, w * 0.2, h); }
    c.strokeStyle = "rgba(255,255,255,0.18)"; for (let x = 0; x < w; x += 6) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 6, h); c.stroke(); }   // the prismatic weave
    c.fillStyle = "rgba(0,0,0,0.12)"; c.fillRect(0, 0, w, 2); c.fillRect(0, h - 2, w, 2);
  });
  t.wrapS = THREE.RepeatWrapping; return t;
};

// ── the combination dial (ticks only, a brushed steel face) ───────────────────────────────────────────────────────────
export const dialTex = () => canvasTex("h46_dial", 512, 512, (c, w, h) => {
  const cx = w / 2, cy = h / 2;
  const g = c.createRadialGradient(cx, cy, 10, cx, cy, w / 2); g.addColorStop(0, "#5B6066"); g.addColorStop(0.7, "#2E3236"); g.addColorStop(1, "#1A1C1F");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let r = 40; r < 250; r += 3) { c.strokeStyle = `rgba(255,255,255,${0.02 + rnd(r) * 0.04})`; c.beginPath(); c.arc(cx, cy, r, 0, 6.3); c.stroke(); }
  c.strokeStyle = "#E8E6DF";
  for (let i = 0; i < 100; i++) { const a = (i / 100) * Math.PI * 2, r0 = i % 10 === 0 ? 170 : i % 5 === 0 ? 192 : 204; c.lineWidth = i % 10 === 0 ? 7 : 3; c.beginPath(); c.moveTo(cx + Math.sin(a) * r0, cy - Math.cos(a) * r0); c.lineTo(cx + Math.sin(a) * 236, cy - Math.cos(a) * 236); c.stroke(); }
  c.fillStyle = "#15171A"; c.beginPath(); c.arc(cx, cy, 120, 0, 6.3); c.fill();
  c.strokeStyle = "rgba(255,255,255,0.15)"; c.lineWidth = 3; for (let i = 0; i < 40; i++) { const a = (i / 40) * 6.283; c.beginPath(); c.moveTo(cx + Math.cos(a) * 100, cy + Math.sin(a) * 100); c.lineTo(cx + Math.cos(a) * 118, cy + Math.sin(a) * 118); c.stroke(); }
});

// ── worn yellow safety paint for the dock edge (alpha: worn off in patches) — 1 tile = 1.5 m ─────────────────────────────
export const yellowTex = () => {
  const t = canvasTex("h46_yellow", 1024, 64, (c, w, h) => {
    c.fillStyle = "#E3B11B"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(120,90,10,${0.08 + rnd(i) * 0.12})`; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h, 2 + rnd(i * 7) * 14, 1 + rnd(i * 9) * 6); }
    c.globalCompositeOperation = "destination-out";
    for (let i = 0; i < 180; i++) { const x = rnd(i * 13) * w, y = rnd(i * 17) * h, r = 3 + Math.pow(rnd(i * 19), 2) * 40; c.fillStyle = `rgba(0,0,0,${0.5 + rnd(i) * 0.5})`; c.beginPath(); c.ellipse(x, y, r * 1.8, r * 0.6, 0, 0, 6.3); c.fill(); }
    c.globalCompositeOperation = "source-over";
  });
  t.wrapS = THREE.RepeatWrapping; return t;
};

// ── tyre tread (a bump map; u around the tyre, v across) ──────────────────────────────────────────────────────────────
export const treadTex = () => {
  const t = canvasTex("h46_tread", 1024, 128, (c, w, h) => {
    c.fillStyle = "#808080"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#1A1A1A";
    for (let i = 0; i < 64; i++) { const x = (i / 64) * w; c.fillRect(x, 0, 5, h * 0.42); c.fillRect(x + 8, h * 0.58, 5, h * 0.42); }
    c.fillRect(0, h * 0.3, w, 6); c.fillRect(0, h * 0.68, w, 6);
  });
  t.wrapS = THREE.RepeatWrapping; return t;
};

// ── the far building's facade: a stone grid of windows, a few lit warm (night) — deterministic ─────────────────────────
export const facadeTex = (lit) => canvasTex("h46_facade_" + lit, 1024, 1024, (c, w, h) => {
  c.fillStyle = "#5E5A55"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(${rnd(i) > 0.5 ? "255,255,255" : "0,0,0"},${0.03 + rnd(i * 3) * 0.04})`; c.fillRect(rnd(i * 7) * w, rnd(i * 11) * h, 2 + rnd(i * 5) * 8, 2 + rnd(i * 13) * 8); }
  // horizontal stone courses
  c.fillStyle = "rgba(0,0,0,0.18)"; for (let y = 0; y < h; y += 32) c.fillRect(0, y, w, 2);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) {
    const x = 60 + k * 240, y = 60 + r * 250, ww = 150, hh = 170, on = lit && rnd(r * 7 + k * 3 + 1) > 0.55;
    c.fillStyle = "#2E2B28"; c.fillRect(x - 10, y - 10, ww + 20, hh + 24);   // the reveal
    c.fillStyle = on ? "#E9B468" : "#16202E"; c.fillRect(x, y, ww, hh);
    if (on) { const g = c.createLinearGradient(0, y, 0, y + hh); g.addColorStop(0, "rgba(255,230,170,0.5)"); g.addColorStop(1, "rgba(120,70,20,0.2)"); c.fillStyle = g; c.fillRect(x, y, ww, hh); }
    else { c.fillStyle = "rgba(120,150,190,0.18)"; c.beginPath(); c.moveTo(x, y + hh); c.lineTo(x + ww * 0.6, y); c.lineTo(x + ww, y); c.lineTo(x + ww, y + hh * 0.2); c.lineTo(x + ww * 0.3, y + hh); c.fill(); }
    c.fillStyle = "#3A3633"; c.fillRect(x + ww / 2 - 4, y, 8, hh); c.fillRect(x, y + hh * 0.55, ww, 7);   // mullion, transom
    c.fillStyle = "#8C857C"; c.fillRect(x - 16, y + hh + 10, ww + 32, 12);   // the sill
  }
});

// the facade's lit windows only (an emissive map: black stone, warm glass where a light is on)
export const facadeEmis = () => canvasTex("h46_facade_emis", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#000"; c.fillRect(0, 0, w, h);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) {
    const x = 60 + k * 240, y = 60 + r * 250, ww = 150, hh = 170, on = rnd(r * 7 + k * 3 + 1) > 0.55;
    if (!on) continue;
    c.fillStyle = "#C88A40"; c.fillRect(x, y, ww, hh);
    c.fillStyle = "#000"; c.fillRect(x + ww / 2 - 4, y, 8, hh); c.fillRect(x, y + hh * 0.55, ww, 7);
  }
});
// ── the LED quote board (across the street): 2048 × 1170 px for a 5.6 × 3.2 m panel ──────────────────────────────────────
//   state: "off" | "close" | "open" | "roll:<k>" (k = 1..6, close → open, each row rolling up like a real LED board)
const LED_AMBER = "#FFB52E";
const drawRows = (c, w, h, rows, dy = 0) => {
  for (const r of rows) {
    c.fillStyle = r.col;
    fitText(c, r.s, w / 2, r.y + dy, { w: 400, f: FIGURE }, r.px, 0.92, w * 0.86);
  }
};
const ROWS = {
  close: [{ s: "SPCX", y: 360, px: 330, col: "#FFFFFF" }, { s: "$152.41", y: 760, px: 400, col: LED_AMBER }, { s: "DEC 17 CLOSE", y: 1010, px: 190, col: "#9FC4FF" }],
  open: [{ s: "SPCX", y: 360, px: 330, col: "#FFFFFF" }, { s: "MARKET", y: 700, px: 310, col: "#53E08A" }, { s: "OPEN", y: 1010, px: 310, col: "#53E08A" }],
};
export const boardTex = (state) => canvasTex("h46_board_" + state, 2048, 1170, (c, w, h) => {
  c.fillStyle = "#07090C"; c.fillRect(0, 0, w, h);
  if (state !== "off") {
    c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip();
    if (state === "close") drawRows(c, w, h, ROWS.close);
    else if (state === "open") drawRows(c, w, h, ROWS.open);
    else { const k = parseInt(state.split(":")[1], 10) / 7; drawRows(c, w, h, ROWS.close, -h * k); drawRows(c, w, h, ROWS.open, h * (1 - k)); }
    c.restore();
    // the LED dot pitch: a dark grid over the lit type (the real board's look up close), then a soft bloom of the rows
    c.globalCompositeOperation = "multiply";
    c.fillStyle = "#3A3A3A"; for (let x = 0; x < w; x += 12) c.fillRect(x, 0, 3, h); for (let y = 0; y < h; y += 12) c.fillRect(0, y, w, 3);
    c.globalCompositeOperation = "source-over";
  } else {
    c.fillStyle = "#14181E"; c.fillRect(0, 0, w, h);
    c.fillStyle = "rgba(160,180,210,0.10)"; for (let x = 0; x < w; x += 12) for (let y = 0; y < h; y += 12) c.fillRect(x, y, 6, 6);
  }
});
