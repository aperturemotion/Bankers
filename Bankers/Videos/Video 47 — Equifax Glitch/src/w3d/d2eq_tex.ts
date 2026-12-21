// @ts-nocheck
// ★ V47 rev 2 builder D2 — every printed surface of the DATACENTER and the MACRO desk, drawn on canvas. REAL text everywhere (no grey
//   bars standing in for words, no blur as a cover — CLAUDE.md "DETAIL AND TEXTURE LAW"). Static prints go through kit.canvasTex (the
//   font-race guard, cached per key). Screens whose picture changes with f go through liveTex(): ONE canvas per screen, redrawn only when
//   its quantised state changes, the state a pure function of f (the world mounts after FONTS_READY, so the fonts are loaded).
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";
import { drawCode, CODE, EDIT_LINE, EDIT_OLD, EDIT_NEW } from "./shared_code47";

export const NAVY = "#0B1F3A", BLUE = "#005DC8", RED = "#D7263D", EQ_RED = "#C8102E";
const MONO = `"DejaVu Sans Mono", "Liberation Mono", monospace`;
const F = (w, px) => `${w} ${px}px ${BODY}`;
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };

// ── a canvas texture redrawn in place when its state key changes (deterministic: the state is computed from f by the caller) ──────
const live = new Map();
export const liveTex = (id, w, h) => {
  if (live.has(id)) return live.get(id);
  const canvas = document.createElement("canvas"); canvas.width = w; canvas.height = h;
  const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const o = { canvas, tex, key: null, draw(key, fn) { if (o.key === key) return tex; o.key = key; const c = canvas.getContext("2d"); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; if ("letterSpacing" in c) c.letterSpacing = "0px"; c.filter = "none"; fn(c, w, h); tex.needsUpdate = true; return tex; } };
  live.set(id, o); return o;
};

// ════════════════════════════════════════════════ THE SHARED CODE ══════════════════════════════════════════════════════════════
// The crash-cart monitor is pivoted to PORTRAIT (9:16): its canvas is drawCode at its own full size, exactly as I1's laptop code column
// (drawCode on a 9:16 canvas, 1215 × 2160) — the whole panel IS the frame at 946, so the office's last frame (945) and ours match.
export const CODE_PORTRAIT = { w: 1296, h: 2304 };
export const codePortrait = () => canvasTex("d2eq_code_portrait", CODE_PORTRAIT.w, CODE_PORTRAIT.h, (c, w, h) => {
  drawCode(c, w, h, 0, false);
});
// the macro's landscape code monitor: drawCode at 2560 × 1440 (s = 1.25), plus the caret and the red typed "=" drawn ON drawCode's own
// layout (the positions measured with drawCode's own font). step 0 plain · 1 line marked, caret after ">" · 2 "=" typed (red) · 3 "=" white
export const codeEdit = (step, caretOn) => {
  const L = liveTex("d2eq_code_edit", 2560, 1440);
  return L.draw(`${step}_${caretOn}`, (c, w, h) => {
    const edit = step === 0 ? 0 : step === 1 ? 19 / 27 : 1;
    drawCode(c, w, h, edit, false);
    if (step === 0) return;
    const s = w / 2048, fs = Math.round(52 * s), lh = Math.round(fs * 1.55), x0 = Math.round(170 * s), y0 = Math.round(h * 0.5 - (CODE.length * lh) / 2 + fs);
    c.font = `500 ${fs}px "DejaVu Sans Mono", "Liberation Mono", monospace`;
    const y = y0 + EDIT_LINE * lh, kw = "    " + CODE[EDIT_LINE][1], xr = x0 + c.measureText(kw).width;
    const pre = " report.inquiries >";
    const xc = xr + c.measureText(pre).width;
    if (step === 2) {
      // the typed "=" in red over drawCode's white one
      c.fillStyle = "#0D1726"; c.fillRect(xc, y - fs, c.measureText("=").width, lh);
      c.fillStyle = "rgba(200,16,46,0.22)"; c.fillRect(xc, y - fs, c.measureText("=").width, lh);
      c.fillStyle = "#FF6B7E"; c.fillText("=", xc, y);
    }
    const xcar = step === 1 ? xc : xc + c.measureText("=").width;
    if (caretOn) { c.fillStyle = "#FFFFFF"; c.fillRect(xcar + 1, y - fs * 0.86, Math.max(3, 4 * s), fs * 1.05); }
    // the editor's status line under the code: real words (the file, the line, the change)
    c.font = `500 ${Math.round(30 * s)}px ${MONO}`; c.fillStyle = "#7F93B3";
    c.fillText(step >= 2 ? "score_model.py  ●  modified  —  Ln 45, Col 27" : "score_model.py  —  Ln 45, Col 26", Math.round(40 * s), h - Math.round(40 * s));
  });
};

// ═══════════════════════════════════════════════ THE DATA HALL ════════════════════════════════════════════════════════════════
// a rack's front, 42U: a deterministic list of the units in rack layout v (0..3). Units: sw (1U top-of-rack switch, 48 ports), patch
// (1U patch panel), u1 (1U server: 10 × 2.5" bays), u2 (2U server: 12 × 3.5" sleds in 3 rows), blank (1U/2U blanking panel), kvm (1U).
// The LED positions of each unit come out of the SAME layout, so the instanced status LEDs sit on the drawn bays and ports.
export const RACK_PX = { w: 768, h: 2560, top: 34, bot: 34 };
const UPX = (RACK_PX.h - RACK_PX.top - RACK_PX.bot) / 42;
const host = (v, i) => {
  const kinds = ["scr-api", "scr-db", "scr-calc", "rpt-svc", "scr-cache", "bur-ing"];
  return `${kinds[Math.floor(rnd(v * 17 + i * 5.3) * kinds.length)]}-${String(10 + Math.floor(rnd(v * 3 + i * 7.1) * 89)).padStart(2, "0")}${String.fromCharCode(97 + (i % 4))}`;
};
export const rackLayout = (v) => {
  const units = []; let u = 42;   // from the top
  const push = (kind, size, extra = {}) => { u -= size; units.push({ kind, size, u0: u, ...extra }); };
  push("patch", 1); push("sw", 1); push("sw", 1); push("blank", 1);
  let i = 0;
  while (u > 2) {
    const r = rnd(v * 97 + i * 13.1);
    let kind = r < 0.5 ? "u1" : r < 0.86 ? "u2" : "blank", size = kind === "u2" ? 2 : 1;
    if (kind === "blank" && rnd(v * 7 + i) > 0.5) size = 2;
    if (u - size < 2) { kind = "blank"; size = u - 2; if (size <= 0) break; }
    if (i === 9 && v % 2 === 0) { kind = "kvm"; size = 1; }
    push(kind, size, { name: host(v, i) }); i++;
  }
  push("blank", u);   // the bottom
  // LEDs: [px x, px y, colour class] on the canvas
  const leds = [];
  units.forEach((U, k) => {
    const y = RACK_PX.top + (42 - U.u0 - U.size) * UPX, hh = U.size * UPX;
    if (U.kind === "u1") { for (let b = 0; b < 10; b++) leds.push([306 + b * 40 + 30, y + hh - 12, rnd(v + k * 3 + b) > 0.9 ? 2 : 0]); leds.push([150, y + hh / 2, 1]); }
    if (U.kind === "u2") { for (let r = 0; r < 3; r++) for (let b = 0; b < 4; b++) leds.push([210 + b * 120 + 98, y + 8 + r * (hh - 16) / 3 + (hh - 16) / 6, rnd(v * 5 + k + r * 4 + b) > 0.93 ? 2 : 0]); leds.push([150, y + 18, 1]); }
    if (U.kind === "sw") { for (let p = 0; p < 24; p++) { leds.push([200 + p * 20 + 6, y + 9, 1]); if (p % 3) leds.push([200 + p * 20 + 6, y + hh - 9, 1]); } }
    if (U.kind === "kvm") leds.push([620, y + hh / 2, 1]);
  });
  return { units, leds };
};
const LAYOUTS = [0, 1, 2, 3].map(rackLayout);
export const rackLeds = (v) => LAYOUTS[v].leds;
export const rackFront2 = (v) => canvasTex(`d2eq_rack_${v}`, RACK_PX.w, RACK_PX.h, (c, w, h) => {
  // the frame and the mounting rails (square cage-nut holes, U numbers printed on the rails)
  c.fillStyle = "#101216"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#24282F"; c.fillRect(8, 0, 34, h); c.fillRect(w - 42, 0, 34, h);
  c.font = `500 13px ${MONO}`; c.textAlign = "center";
  for (let k = 0; k < 42; k++) {
    const y = RACK_PX.top + k * UPX;
    for (let j = 0; j < 3; j++) { c.fillStyle = "#08090B"; c.fillRect(19, y + 8 + j * (UPX / 3), 12, 10); c.fillRect(w - 31, y + 8 + j * (UPX / 3), 12, 10); }
    c.fillStyle = "#9AA3AF"; c.fillText(String(42 - k), 25, y + UPX - 4);
  }
  c.textAlign = "left";
  LAYOUTS[v].units.forEach((U, k) => {
    const y = RACK_PX.top + (42 - U.u0 - U.size) * UPX + 1, hh = U.size * UPX - 2, x0 = 46, x1 = w - 46, ww = x1 - x0;
    if (U.kind === "blank") {
      c.fillStyle = "#1A1D22"; c.fillRect(x0, y, ww, hh);
      c.fillStyle = "rgba(255,255,255,0.06)"; c.fillRect(x0, y, ww, 2); c.fillStyle = "rgba(0,0,0,0.5)"; c.fillRect(x0, y + hh - 2, ww, 2);
      for (let j = 0; j < U.size; j++) { c.fillStyle = "#0B0C0E"; for (let s = 0; s < 14; s++) c.fillRect(x0 + 60 + s * 40, y + j * UPX + UPX / 2 - 3, 24, 6); }
      c.fillStyle = "#7B838E"; c.beginPath(); c.arc(x0 + 14, y + hh / 2, 6, 0, 7); c.arc(x1 - 14, y + hh / 2, 6, 0, 7); c.fill();
      return;
    }
    if (U.kind === "patch") {
      c.fillStyle = "#1C1F24"; c.fillRect(x0, y, ww, hh);
      for (let p = 0; p < 24; p++) { const px = x0 + 40 + p * 25; c.fillStyle = "#050607"; c.fillRect(px, y + 14, 18, 16); c.fillStyle = "#DDE2E8"; c.font = `500 9px ${MONO}`; c.fillText(String(p + 1), px + 2, y + 10); const cc = ["#2F7BE0", "#E6C33A", "#2F7BE0", "#8B95A3"][p % 4]; c.fillStyle = cc; c.fillRect(px + 3, y + 16, 12, 12); }
      c.fillStyle = "#F2F2EE"; c.fillRect(x1 - 92, y + 12, 80, 22); c.fillStyle = "#111"; c.font = `700 14px ${MONO}`; c.fillText("PP-A1", x1 - 84, y + 28);
      return;
    }
    if (U.kind === "sw") {
      c.fillStyle = "#2A2E35"; c.fillRect(x0, y, ww, hh);
      c.fillStyle = "#E8ECF1"; c.font = `700 13px ${BODY}`; c.fillText("48x 25G", x0 + 10, y + 22); c.font = `500 11px ${MONO}`; c.fillText("TOR-" + (k === 1 ? "A" : "B"), x0 + 10, y + 40);
      for (let p = 0; p < 24; p++) for (let r = 0; r < 2; r++) { const px = 200 + p * 20, py = y + 13 + r * 20; c.fillStyle = "#07080A"; c.fillRect(px, py, 15, 14); }
      for (let p = 0; p < 4; p++) { c.fillStyle = "#07080A"; c.fillRect(x1 - 110 + p * 24, y + 14, 18, 30); }
      return;
    }
    if (U.kind === "kvm") {
      c.fillStyle = "#25292F"; c.fillRect(x0, y, ww, hh); c.fillStyle = "#E8ECF1"; c.font = `700 14px ${BODY}`; c.fillText("KVM CONSOLE 1U", x0 + 160, y + hh / 2 + 5);
      c.fillStyle = "#0A0B0D"; c.fillRect(x0 + 30, y + 12, 90, hh - 24);
      return;
    }
    // servers: a bezel with the vent, a pull-tab with the hostname label, drive bays
    c.fillStyle = "#30353D"; c.fillRect(x0, y, ww, hh);
    c.fillStyle = "rgba(255,255,255,0.12)"; c.fillRect(x0, y, ww, 2); c.fillStyle = "rgba(0,0,0,0.55)"; c.fillRect(x0, y + hh - 2, ww, 2);
    // the left ear: power button, ID LED ring, the label tab
    c.fillStyle = "#1A1D22"; c.fillRect(x0 + 4, y + 4, 150, hh - 8);
    c.fillStyle = "#F3F3EF"; c.fillRect(x0 + 12, y + 8, 116, 18); c.fillStyle = "#1A1A1A"; c.font = `700 12px ${MONO}`; c.fillText(U.name, x0 + 16, y + 21);
    c.fillStyle = "#666D78"; c.beginPath(); c.arc(x0 + 140, y + hh / 2, 7, 0, 7); c.fill();
    // honeycomb vent strip
    c.fillStyle = "#15181C"; c.fillRect(x0 + 160, y + 6, 92, hh - 12); c.fillStyle = "#3A3F47";
    for (let yy = y + 9; yy < y + hh - 8; yy += 7) for (let xx = x0 + 163 + ((yy - y) / 7 % 2) * 4; xx < x0 + 248; xx += 8) c.fillRect(xx, yy, 5, 4);
    if (U.kind === "u1") {
      for (let b = 0; b < 10; b++) { const bx = 306 + b * 40; c.fillStyle = "#14161A"; c.fillRect(bx, y + 4, 36, hh - 8); c.fillStyle = "#4C525C"; c.fillRect(bx + 3, y + 6, 30, hh - 22); c.fillStyle = "#23272D"; for (let s = 0; s < 4; s++) c.fillRect(bx + 6, y + 10 + s * 9, 24, 4); c.fillStyle = "#B44F2E"; c.fillRect(bx + 4, y + hh - 14, 8, 6); }
    } else {
      for (let r = 0; r < 3; r++) for (let b = 0; b < 4; b++) {
        const bx = 210 + b * 120, by = y + 6 + r * (hh - 12) / 3, bh = (hh - 12) / 3 - 4;
        c.fillStyle = "#14161A"; c.fillRect(bx, by, 116, bh); c.fillStyle = "#555B66"; c.fillRect(bx + 3, by + 3, 86, bh - 6);
        c.fillStyle = "#2A2E35"; for (let s = 0; s < 8; s++) c.fillRect(bx + 8 + s * 10, by + 6, 6, bh - 12);
        c.fillStyle = "#8E1F2A"; c.fillRect(bx + 92, by + 4, 20, bh - 8);   // the release latch
      }
    }
  });
});
// the side panel of a rack (a row END seen from the aisle mouth): powder-coated steel with a label holder and the row/rack plate
export const rackEndPanel = (label) => canvasTex(`d2eq_rackend_${label}`, 512, 1800, (c, w, h) => {
  c.fillStyle = "#1A1D22"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(255,255,255,${0.02 * rnd(i)})`; c.fillRect(rnd(i * 1.3) * w, rnd(i * 2.7) * h, 2, 2); }
  c.fillStyle = "#0F1114"; c.fillRect(0, 0, 18, h); c.fillRect(w - 18, 0, 18, h);
  c.fillStyle = "#F2F2EE"; rr(c, 90, 220, w - 180, 220, 14); c.fill();
  c.fillStyle = NAVY; c.textAlign = "center"; c.font = F(800, 110); c.fillText(label, w / 2, 370);
  c.font = F(600, 34); c.fillStyle = "#3A4250"; c.fillText("ROW", w / 2, 270);
});
// the rack's rear (hot aisle side, glimpsed over the tops): perforated door
export const rackBack2 = () => canvasTex("d2eq_rackback", 256, 854, (c, w, h) => {
  c.fillStyle = "#111317"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#000"; for (let y = 6; y < h - 6; y += 8) for (let x = 10 + ((y / 8) % 2) * 4; x < w - 10; x += 8) c.fillRect(x, y, 4, 4);
});
// a raised-floor tile, 600 mm: the cold aisle's perforated steel grate (25 % open, round holes) or a solid HPL tile with its edge trim
export const floorTile2 = (perf) => canvasTex(`d2eq_rf_${perf}`, 1024, 1024, (c, w, h) => {
  c.fillStyle = perf ? "#A4ABB4" : "#C8CBCF"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000; i++) { const a = 0.03 + 0.07 * rnd(i * 3); c.fillStyle = rnd(i) > 0.5 ? `rgba(0,0,0,${a})` : `rgba(255,255,255,${a})`; c.fillRect(rnd(i * 1.7) * w, rnd(i * 2.9) * h, 2, 2); }
  if (perf) {
    for (let y = 70; y < h - 60; y += 26) for (let x = 70 + ((y / 26) % 2) * 13; x < w - 60; x += 26) { c.fillStyle = "#16181B"; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); c.fillStyle = "rgba(255,255,255,0.18)"; c.beginPath(); c.arc(x + 1.5, y + 2.5, 9, 0.2, 2.2); c.lineWidth = 2; c.strokeStyle = "rgba(255,255,255,0.22)"; c.stroke(); }
    c.fillStyle = "#8C939C"; c.fillRect(0, 0, w, 40); c.fillRect(0, h - 40, w, 40); c.fillRect(0, 0, 40, h); c.fillRect(w - 40, 0, 40, h);
  }
  // the edge trim and a lifting-tool mark in one corner
  c.strokeStyle = "#1E2024"; c.lineWidth = 12; c.strokeRect(0, 0, w, h);
  c.strokeStyle = "rgba(0,0,0,0.25)"; c.lineWidth = 3; c.strokeRect(14, 14, w - 28, h - 28);
});
// the ceiling tile (600 mm mineral fibre with its fissured pattern) is the OfficeCeiling001 PBR set; this is the return-air grille tile
export const grilleTile = () => canvasTex("d2eq_grille", 512, 512, (c, w, h) => {
  c.fillStyle = "#D9DCE0"; c.fillRect(0, 0, w, h); c.fillStyle = "#33373C";
  for (let y = 28; y < h - 24; y += 18) for (let x = 28; x < w - 24; x += 18) c.fillRect(x, y, 12, 12);
  c.strokeStyle = "#9EA4AB"; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
});
// the linear LED fixture's diffuser (lit, with the slight banding of the LED strip behind it)
export const diffuser = () => canvasTex("d2eq_diff", 64, 512, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "#C9D6EA"); g.addColorStop(0.5, "#FFFFFF"); g.addColorStop(1, "#C9D6EA"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 16) { c.fillStyle = "rgba(255,255,255,0.5)"; c.fillRect(w / 2 - 6, y + 4, 12, 8); }
});
// hanging aisle plate (the aisle ID over the aisle mouth), signs on the end wall and the cart
export const aislePlate = () => canvasTex("d2eq_aisleplate", 1600, 400, (c, w, h) => {
  c.fillStyle = "#0E2A52"; rr(c, 0, 0, w, h, 26); c.fill(); c.strokeStyle = "#FFFFFF"; c.lineWidth = 10; rr(c, 22, 22, w - 44, h - 44, 18); c.stroke();
  c.fillStyle = "#FFFFFF"; c.textBaseline = "middle"; c.font = F(800, 170); c.fillText("C3", 70, h / 2 + 6);
  c.font = F(700, 78); c.fillText("COLD AISLE", 400, h / 2 - 48); c.font = F(500, 56); c.fillStyle = "#BFD3F2"; c.fillText("Racks C3-01 to C3-60", 400, h / 2 + 56);
});
export const exitSign = () => canvasTex("d2eq_exit", 512, 200, (c, w, h) => {
  c.fillStyle = "#F4F6F4"; c.fillRect(0, 0, w, h); c.fillStyle = "#13803F"; c.fillRect(10, 10, w - 20, h - 20);
  c.fillStyle = "#FFFFFF"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = F(800, 120); c.fillText("EXIT", w / 2, h / 2 + 6);
});
export const cartLabel = () => canvasTex("d2eq_cartlabel", 512, 160, (c, w, h) => {
  c.fillStyle = "#F2F2EC"; c.fillRect(0, 0, w, h); c.fillStyle = "#111"; c.font = F(800, 58); c.fillText("IT CART 03", 24, 70);
  c.font = F(500, 30); c.fillStyle = "#333"; c.fillText("Return to NOC after use", 24, 124);
});
export const rackTopLabel = (n) => canvasTex(`d2eq_rtl_${n}`, 256, 96, (c, w, h) => {
  c.fillStyle = "#F2F2EC"; c.fillRect(0, 0, w, h); c.fillStyle = "#111"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = F(800, 58); c.fillText(n, w / 2, h / 2 + 3);
});
export const pduLabel = () => canvasTex("d2eq_pdu", 256, 1024, (c, w, h) => {
  c.fillStyle = "#1B1E23"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 24; i++) { c.fillStyle = "#06070A"; rr(c, 70, 80 + i * 38, 60, 28, 6); c.fill(); }
  c.fillStyle = "#0A1A10"; c.fillRect(60, 18, 130, 46); c.fillStyle = "#59F28B"; c.font = `700 30px ${MONO}`; c.fillText("12.4A", 70, 52);
});

// the NOC display hanging over the aisle: the scoring cluster's live board; on "every" the headline EVERY REQUEST comes up (q 0..1)
export const nocDisplay = (q, req) => {
  const L = liveTex("d2eq_noc", 2048, 1152);
  return L.draw(`${q}_${req}`, (c, w, h) => {
    c.fillStyle = "#06101F"; c.fillRect(0, 0, w, h);
    // header bar: the cluster's name, its status, the incoming request
    c.fillStyle = "#0E2244"; c.fillRect(0, 0, w, 110); c.textBaseline = "middle";
    c.fillStyle = "#FFFFFF"; c.font = F(800, 56); c.fillText("SCORING CLUSTER C3", 46, 57);
    c.fillStyle = req ? "#4FA2FF" : "#3BD47A"; c.beginPath(); c.arc(w - 640, 57, 15, 0, 7); c.fill();
    c.fillStyle = "#CFE0F7"; c.font = F(600, 40); c.fillText(req ? "Request from lender LND-7716" : "All 120 nodes online", w - 610, 57);
    // three tiles: requests per second (with a sparkline), nodes, response time
    const tile = (x, title, value, unit, spark) => {
      c.fillStyle = "#0C1C36"; rr(c, x, 130, 630, 200, 20); c.fill();
      c.fillStyle = "#9FB6D8"; c.font = F(600, 36); c.fillText(title, x + 32, 172);
      c.fillStyle = "#FFFFFF"; c.font = F(800, 92); c.fillText(value, x + 32, 262); const vw = c.measureText(value).width;
      c.fillStyle = "#9FB6D8"; c.font = F(600, 40); c.fillText(unit, x + 46 + vw, 272);
      if (spark) { c.strokeStyle = "#4FA2FF"; c.lineWidth = 5; c.beginPath(); for (let i = 0; i <= 16; i++) { const xx = x + 330 + i * 17, yy = 290 - 70 * (0.5 + 0.5 * Math.sin(i * 0.8 + 1)) * (0.6 + 0.4 * rnd(i)); i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); }
    };
    tile(40, "Score requests / sec", "1,248", "", true);
    tile(709, "Scoring nodes", "120", "/ 120", false);
    tile(1378, "Response time", "41", "ms", false);
    // the request log (real lines: time, lender, call, result)
    c.font = `500 40px ${MONO}`;
    for (let i = 0; i < 11; i++) { const t = 7 + Math.floor(i / 3), id = String(1000 + Math.floor(rnd(i * 3.3) * 8999)); c.fillStyle = "#8FA6C6"; c.fillText(`21:42:${String(t).padStart(2, "0")}  LND-${id}  credit_score(report)  200 OK  ${30 + Math.floor(rnd(i) * 25)} ms`, 50, 400 + i * 66); }
    // the headline: EVERY REQUEST (fades in over the log on "every")
    if (q > 0) {
      // the panel covers the log first (q 0 → ½), then the words come up (q ½ → 1): no frame shows words over words
      c.globalAlpha = Math.min(1, q * 2);
      c.fillStyle = "#0B2A57"; c.fillRect(0, 352, w, h - 352); c.fillStyle = "#4FA2FF"; c.fillRect(0, 352, w, 10);
      c.globalAlpha = Math.max(0, q * 2 - 1);
      c.fillStyle = "#FFFFFF"; c.textAlign = "center"; c.textBaseline = "alphabetic"; c.font = F(800, 300); if ("letterSpacing" in c) c.letterSpacing = "10px";
      c.fillText("EVERY", w / 2 + 5, 660); c.fillText("REQUEST", w / 2 + 5, 960); if ("letterSpacing" in c) c.letterSpacing = "0px";
      c.fillStyle = "#BFD6F5"; c.font = F(600, 60); c.fillText("is scored by score_model.py", w / 2, 1080);
      c.textAlign = "left"; c.globalAlpha = 1;
    }
  });
};

// ═══════════════════════════════════════════════ THE MACRO DESK ═══════════════════════════════════════════════════════════════
// the credit-monitoring dashboard (2560 × 1440): sidebar, header, the score card with a real 300–850 gauge and the big number, the
// score-history line chart, key factors; on "changes." the score counts 742 → 717 (sample values, a 25-point drop), the gauge marker and
// the chart's last point fall, the drop chip and an alert banner come in. State: score (integer), k (0..1 the drop), alert (0..1, 5 steps)
const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const HIST = [738, 741, 739, 744, 742, 742];
const bandCol = (s) => s < 580 ? "#D7263D" : s < 670 ? "#F08A24" : s < 740 ? "#E8C33A" : s < 800 ? "#7BC86C" : "#2FA85A";
const bandName = (s) => s < 580 ? "Poor" : s < 670 ? "Fair" : s < 740 ? "Good" : s < 800 ? "Very good" : "Exceptional";
export const dashboard = (score, k, alert) => {
  const L = liveTex("d2eq_dash", 2560, 1440);
  return L.draw(`${score}_${k}_${alert}`, (c, w, h) => {
    c.fillStyle = "#0A1426"; c.fillRect(0, 0, w, h);
    // the sidebar
    c.fillStyle = "#0E1C35"; c.fillRect(0, 0, 360, h);
    c.fillStyle = "#1F6FE0"; rr(c, 40, 46, 70, 70, 18); c.fill(); c.strokeStyle = "#FFFFFF"; c.lineWidth = 9; c.beginPath(); c.arc(75, 92, 22, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); c.beginPath(); c.moveTo(75, 92); c.lineTo(90, 76); c.stroke();
    c.fillStyle = "#FFFFFF"; c.font = F(800, 40); c.textBaseline = "middle"; c.fillText("Credit", 128, 70); c.fillText("Monitor", 128, 112);
    const nav = ["Overview", "Score history", "Credit report", "Alerts", "Settings"];
    nav.forEach((n, i) => {
      const y = 220 + i * 92;
      if (i === 0) { c.fillStyle = "#16305A"; rr(c, 24, y - 36, 312, 72, 14); c.fill(); c.fillStyle = "#4FA2FF"; c.fillRect(24, y - 36, 6, 72); }
      c.fillStyle = i === 0 ? "#FFFFFF" : "#9FB2CF"; c.font = F(i === 0 ? 700 : 500, 36); c.fillText(n, 70, y);
      if (i === 3 && alert > 0) { c.fillStyle = "#D7263D"; c.beginPath(); c.arc(300, y, 20, 0, 7); c.fill(); c.fillStyle = "#FFF"; c.font = F(800, 26); c.textAlign = "center"; c.fillText("1", 300, y + 1); c.textAlign = "left"; }
    });
    c.fillStyle = "#6F84A6"; c.font = F(500, 28); c.fillText("Signed in as", 40, h - 110); c.fillStyle = "#CFDBEE"; c.font = F(600, 32); c.fillText("Sample User", 40, h - 70);
    // header
    c.fillStyle = "#FFFFFF"; c.font = F(800, 64); c.fillText("Overview", 420, 92);
    c.fillStyle = "#8FA3C2"; c.font = F(500, 32); c.fillText("Report from Equifax  ·  last pulled 9:41 PM".replace("  ·  ", "  —  "), 420, 150);
    c.fillStyle = "#16305A"; rr(c, w - 420, 58, 360, 74, 37); c.fill(); c.fillStyle = "#FFFFFF"; c.font = F(700, 32); c.textAlign = "center"; c.fillText("Refresh score", w - 240, 96); c.textAlign = "left";
    // the alert banner (slides down in 5 steps)
    if (alert > 0) {
      const ay = 190 - (1 - alert) * 40; c.globalAlpha = alert;
      c.fillStyle = "#3A1220"; rr(c, 420, ay, w - 480, 96, 18); c.fill(); c.fillStyle = "#D7263D"; rr(c, 420, ay, 12, 96, 6); c.fill();
      c.fillStyle = "#FF8C9A"; c.font = F(800, 38); c.fillText("Your score dropped 25 points", 470, ay + 48);
      c.fillStyle = "#E7C6CC"; c.font = F(500, 32); c.fillText("A change in how your report was scored. View details", 1060, ay + 48);
      c.globalAlpha = 1;
    }
    // ── the score card ──
    const sx = 420, sy = 320, sw = 1040, sh = 1060;
    c.fillStyle = "#0F2140"; rr(c, sx, sy, sw, sh, 30); c.fill();
    c.fillStyle = "#CFDBEE"; c.font = F(700, 44); c.fillText("Your credit score", sx + 50, sy + 70);
    c.fillStyle = "#7F95B8"; c.font = F(500, 30); c.fillText("VantageScore-style model  |  range 300–850".replace("VantageScore-style model  |  ", ""), sx + 50, sy + 120);
    const cx = sx + sw / 2, cy = sy + 660, R = 400;
    const bands = [[300, 580], [580, 670], [670, 740], [740, 800], [800, 850]];
    const ang = (s) => Math.PI + ((s - 300) / 550) * Math.PI;
    bands.forEach(([a, b]) => { c.strokeStyle = bandCol(a + 1); c.lineWidth = 64; c.beginPath(); c.arc(cx, cy, R, ang(a) + 0.012, ang(b) - 0.012); c.stroke(); });
    c.fillStyle = "#7F95B8"; c.font = F(600, 28); c.textAlign = "center";
    [300, 580, 670, 740, 800, 850].forEach((s) => { const t = ang(s); c.fillText(String(s), cx + Math.cos(t) * (R + 70), cy + Math.sin(t) * (R + 70) + 8); });
    // the marker on the arc (a white ring) and the needle
    const t = ang(score);
    c.strokeStyle = "#FFFFFF"; c.lineWidth = 12; c.beginPath(); c.arc(cx + Math.cos(t) * R, cy + Math.sin(t) * R, 40, 0, 7); c.stroke();
    c.fillStyle = bandCol(score); c.beginPath(); c.arc(cx + Math.cos(t) * R, cy + Math.sin(t) * R, 28, 0, 7); c.fill();
    // the number
    c.fillStyle = "#FFFFFF"; c.font = F(800, 260); c.fillText(String(score), cx, cy - 92);
    c.fillStyle = bandCol(score); c.font = F(700, 50); c.fillText(bandName(score), cx, cy + 26);
    // the change chip
    if (k > 0) {
      const d = 742 - score; c.globalAlpha = Math.min(1, k * 1.6);
      c.fillStyle = "#4A1422"; rr(c, cx - 170, cy + 96, 340, 80, 40); c.fill();
      c.fillStyle = "#FF6B7E"; c.font = F(800, 44); c.fillText(`▼ ${d} pts`, cx, cy + 138); c.globalAlpha = 1;
    } else { c.fillStyle = "#1E3A2C"; rr(c, cx - 170, cy + 96, 340, 80, 40); c.fill(); c.fillStyle = "#7BE29A"; c.font = F(700, 40); c.fillText("No change", cx, cy + 138); }
    c.fillStyle = "#7F95B8"; c.font = F(500, 30); c.fillText("Sample values for illustration", cx, sy + sh - 50);
    c.textAlign = "left";
    // ── the score-history chart ──
    const hx = 1500, hy = 320, hw = 1000, hh2 = 620;
    c.fillStyle = "#0F2140"; rr(c, hx, hy, hw, hh2, 30); c.fill();
    c.fillStyle = "#CFDBEE"; c.font = F(700, 44); c.fillText("Score history", hx + 50, hy + 70);
    c.fillStyle = "#7F95B8"; c.font = F(500, 30); c.fillText("Last 6 months", hx + 50, hy + 118);
    const gx = hx + 130, gy = hy + 170, gw = hw - 190, gh = 330, lo = 700, hi = 760, Y = (s) => gy + gh - ((s - lo) / (hi - lo)) * gh;
    c.strokeStyle = "rgba(160,185,220,0.18)"; c.lineWidth = 2; c.font = F(500, 28); c.fillStyle = "#7F95B8";
    [700, 720, 740, 760].forEach((s) => { c.beginPath(); c.moveTo(gx, Y(s)); c.lineTo(gx + gw, Y(s)); c.stroke(); c.fillText(String(s), gx - 90, Y(s) + 2); });
    const X = (i) => gx + (i / 5) * gw;
    MONTHS.forEach((m, i) => { c.textAlign = "center"; c.fillText(m, X(i), gy + gh + 50); });
    c.textAlign = "left";
    const pts = HIST.map((s, i) => [X(i), Y(i === 5 ? score : s)]);
    c.strokeStyle = "#4FA2FF"; c.lineWidth = 8; c.lineJoin = "round"; c.beginPath(); pts.slice(0, 5).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
    c.strokeStyle = k > 0 ? "#FF4D63" : "#4FA2FF"; c.beginPath(); c.moveTo(pts[4][0], pts[4][1]); c.lineTo(pts[5][0], pts[5][1]); c.stroke();
    pts.forEach(([x, y], i) => { c.fillStyle = i === 5 && k > 0 ? "#FF4D63" : "#4FA2FF"; c.beginPath(); c.arc(x, y, i === 5 ? 16 : 11, 0, 7); c.fill(); c.strokeStyle = "#0F2140"; c.lineWidth = 5; c.stroke(); });
    // ── key factors ──
    const fx = 1500, fy = 980, fw = 1000;
    c.fillStyle = "#0F2140"; rr(c, fx, fy, fw, 400, 30); c.fill();
    c.fillStyle = "#CFDBEE"; c.font = F(700, 40); c.fillText("Key factors", fx + 50, fy + 62);
    const rows = [["Payment history", "100% on time", "#7BE29A"], ["Credit card use", "12%", "#7BE29A"], ["Hard inquiries", k > 0 ? "3" : "2", k > 0 ? "#FF8C9A" : "#E8C33A"], ["Age of credit", "9 yrs", "#7BE29A"]];
    rows.forEach(([a, b, col], i) => { const y = fy + 130 + i * 68; c.fillStyle = "#AFC0DA"; c.font = F(500, 34); c.fillText(a, fx + 50, y); c.fillStyle = col; c.font = F(700, 34); c.textAlign = "right"; c.fillText(b, fx + fw - 50, y); c.textAlign = "left"; c.strokeStyle = "rgba(160,185,220,0.14)"; c.lineWidth = 2; c.beginPath(); c.moveTo(fx + 50, y + 32); c.lineTo(fx + fw - 50, y + 32); c.stroke(); });
    // the mouse pointer (the real arrow shape), resting near Refresh
    const ax = w - 300, ay2 = 118;
    c.save(); c.translate(ax, ay2); c.scale(2.2, 2.2);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 17); c.lineTo(4, 13); c.lineTo(7, 20); c.lineTo(9.5, 19); c.lineTo(6.5, 12); c.lineTo(12, 12); c.closePath();
    c.fillStyle = "#FFFFFF"; c.fill(); c.strokeStyle = "#000000"; c.lineWidth = 1.1; c.stroke(); c.restore();
  });
};
// keyboard legends (a transparent sheet laid over the modelled keycaps; layout from keyLayout)
export const KEY_ROWS = [
  ["Esc", "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12", "Del"],
  ["`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "Back"],
  ["Tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]", "\\"],
  ["Caps", "A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'", "Enter"],
  ["Shift", "Z", "X", "C", "V", "B", "N", "M", ",", ".", "/", "Shift"],
  ["Ctrl", "Fn", "Alt", "Cmd", " ", "Cmd", "Alt", "◀", "▼", "▶"],
];
const WIDE = { Back: 2, Tab: 1.5, "\\": 1.5, Caps: 1.8, Enter: 2.2, Shift: 2.4, " ": 6.2, Ctrl: 1.3, Del: 1 };
// key centres in keyboard units (1 u = 19 mm), rows top to bottom; total width 15 u
export const keyLayout = () => {
  const out = [];
  KEY_ROWS.forEach((row, r) => {
    const ws = row.map((k) => WIDE[k] ?? 1), tot = ws.reduce((a, b) => a + b, 0), sc = 15 / tot;
    let x = 0; row.forEach((k, i) => { const kw = ws[i] * sc; out.push({ k, r, x: x + kw / 2, w: kw, h: r === 0 ? 0.7 : 1 }); x += kw; });
  });
  return out;
};
export const keyLegends = () => canvasTex("d2eq_keylegends", 2048, 820, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  const u = w / 15, rh = h / 5.7;
  let y = 0;
  keyLayout().forEach((K) => {
    const yy = K.r === 0 ? rh * 0.35 : rh * 0.7 + (K.r - 1) * rh + rh / 2;
    c.fillStyle = "#E6EAF0"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = F(600, K.k.length > 1 ? 30 : 46); c.fillText(K.k, K.x * u, yy);
  });
});
// the whiteboard behind the desk: the release notes of the scoring change, in marker
export const whiteboard = () => canvasTex("d2eq_wb", 1600, 1000, (c, w, h) => {
  c.fillStyle = "#F4F5F2"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(120,130,150,${0.03 + 0.03 * rnd(i)})`; c.beginPath(); c.ellipse(rnd(i * 2) * w, rnd(i * 3) * h, 60 + 120 * rnd(i * 4), 20 + 30 * rnd(i * 5), rnd(i) * 3, 0, 7); c.fill(); }
  c.fillStyle = "#1B3F8F"; c.font = `italic 600 78px ${BODY}`; c.fillText("Score model — release 4.2", 70, 120);
  c.strokeStyle = "#1B3F8F"; c.lineWidth = 6; c.beginPath(); c.moveTo(70, 145); c.lineTo(980, 150); c.stroke();
  c.font = `500 54px ${BODY}`; c.fillStyle = "#222";
  ["1. inquiries rule:  >  vs  >= ?", "2. re-run test reports", "3. deploy to cluster C3", "4. watch score changes"].forEach((l, i) => c.fillText(l, 90, 250 + i * 92));
  c.fillStyle = "#C8102E"; c.font = `700 56px ${BODY}`; c.fillText("check edge cases!", 900, 640);
  c.strokeStyle = "#C8102E"; c.lineWidth = 6; c.beginPath(); c.ellipse(1150, 622, 300, 70, -0.04, 0, 7); c.stroke();
  c.fillStyle = "#2E7D32"; c.font = `600 50px ${BODY}`; c.fillText("Thu: code freeze 6 PM", 90, 760);
});
// sticky notes and a printed page for the pinboard
export const sticky = (i) => canvasTex(`d2eq_sticky_${i}`, 300, 300, (c, w, h) => {
  const cols = ["#FFE36E", "#9FE3B5", "#FFB3C1", "#9CCBFF"]; c.fillStyle = cols[i % 4]; c.fillRect(0, 0, w, h);
  c.fillStyle = "rgba(0,0,0,0.06)"; c.fillRect(0, 0, w, 40);
  const txt = [["standup", "9:30"], ["fix flaky", "test #812"], ["review", "PR 4471"], ["cluster C3", "on call"]][i % 4];
  c.fillStyle = "#222"; c.font = `600 50px ${BODY}`; c.textAlign = "center"; c.fillText(txt[0], w / 2, 140); c.fillText(txt[1], w / 2, 210);
});
export const printedPage = () => canvasTex("d2eq_page", 850, 1100, (c, w, h) => {
  c.fillStyle = "#FAFAF7"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#0B1F3A"; c.font = F(800, 52); c.fillText("ON-CALL ROTA", 60, 110);
  c.font = F(500, 30); c.fillStyle = "#333";
  const rows = [["Week", "Primary", "Backup"], ["Dec 1", "A. Patel", "J. Ruiz"], ["Dec 8", "M. Chen", "A. Patel"], ["Dec 15", "J. Ruiz", "S. Okafor"], ["Dec 22", "S. Okafor", "M. Chen"], ["Dec 29", "A. Patel", "J. Ruiz"]];
  rows.forEach((r, i) => { const y = 200 + i * 70; c.font = F(i ? 500 : 700, 32); r.forEach((t, j) => c.fillText(t, 60 + j * 250, y)); c.strokeStyle = "#BBB"; c.lineWidth = 2; c.beginPath(); c.moveTo(60, y + 22); c.lineTo(w - 60, y + 22); c.stroke(); });
  c.font = F(500, 26); c.fillStyle = "#555"; c.fillText("Pager: escalate after 15 minutes. Runbook: wiki/score-cluster", 60, 720);
});
export const bookSpine = (i) => canvasTex(`d2eq_book_${i}`, 128, 900, (c, w, h) => {
  const cols = ["#1E3A66", "#7A2331", "#2E5E3E", "#D8D2C2", "#2A2A2E", "#B9772E"], titles = ["Statistics", "SQL in Practice", "Credit Risk Models", "Python Data", "Algorithms", "Clean Design"];
  const bg = cols[i % 6]; c.fillStyle = bg; c.fillRect(0, 0, w, h);
  for (let k = 0; k < 600; k++) { c.fillStyle = `rgba(255,255,255,${0.03 * rnd(k + i * 99)})`; c.fillRect(rnd(k * 1.3 + i) * w, rnd(k * 2.1 + i) * h, 2, 2); }
  const dark = i % 6 === 3; c.fillStyle = dark ? "#222" : "#F1E9D6"; c.fillRect(0, 60, w, 6); c.fillRect(0, h - 120, w, 6);
  c.save(); c.translate(w / 2 + 14, h / 2); c.rotate(Math.PI / 2); c.textAlign = "center"; c.font = F(700, 54); c.fillText(titles[i % 6], 0, 0); c.restore();
});
// the wall clock face
export const clockFace = () => canvasTex("d2eq_clock", 512, 512, (c, w, h) => {
  c.fillStyle = "#F6F6F2"; c.beginPath(); c.arc(w / 2, h / 2, w / 2, 0, 7); c.fill();
  c.fillStyle = "#111"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = F(600, 54);
  for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI * 2 - Math.PI / 2; c.fillText(String(i), w / 2 + Math.cos(a) * 190, h / 2 + Math.sin(a) * 190); }
  for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2; c.fillRect(w / 2 + Math.cos(a) * 236 - 2, h / 2 + Math.sin(a) * 236 - 2, i % 5 ? 4 : 8, i % 5 ? 4 : 8); }
});
// monitor brand-less chin plate and the rear sticker
export const monitorChin = () => canvasTex("d2eq_chin", 512, 64, (c, w, h) => { c.fillStyle = "#16181C"; c.fillRect(0, 0, w, h); c.fillStyle = "#8A919C"; c.font = F(600, 26); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("27  QHD", w / 2, h / 2); });
// cork for the pinboard (brown granules)
export const corkTex = () => canvasTex("d2eq_cork", 512, 512, (c, w, h) => {
  c.fillStyle = "#A87A4C"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { const t = rnd(i * 1.7); c.fillStyle = t < 0.33 ? "#7A5230" : t < 0.66 ? "#C99A64" : "#8E6238"; c.globalAlpha = 0.5 + 0.5 * rnd(i * 3.1); c.beginPath(); c.arc(rnd(i * 2.3) * w, rnd(i * 4.1) * h, 1 + 2.2 * rnd(i * 5.3), 0, 7); c.fill(); }
  c.globalAlpha = 1;
});
