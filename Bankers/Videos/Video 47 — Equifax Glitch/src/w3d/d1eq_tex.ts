// @ts-nocheck
// ★ V47 rev 2 builder D1 — every printed surface of the server room (dates + cables up to the hole), drawn through kit.canvasTex
//   (the font-race guard), cached per key. Timur (2026-12-21): "do not make just some random lines … make some detailed text" — so every
//   label, screen and sheet here carries REAL words laid out like the real thing (no grey bars standing in for text, no blur).
//   Per-frame states (the notification's slide) are QUANTISED into the key: a frame is a pure function of f.
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";

export const NAVY = "#0B1F3A", BLUE = "#005DC8", RED = "#D7263D", EQ_RED = "#C8102E", AMBER = "#E8A21A", GREEN = "#2FB36B";
const MONO = `"JetBrains Mono", "DejaVu Sans Mono", monospace`;
const F = (w, px) => `${w} ${px}px ${BODY}`;
const M = (w, px) => `${w} ${px}px ${MONO}`;
const ls = (c, v) => { if ("letterSpacing" in c) c.letterSpacing = v; };

const paperGrain = (c, w, h, base = "#F6F4EE", n = 9000, seed = 1) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { const x = rnd(seed + i * 1.37) * w, y = rnd(seed * 3 + i * 2.11) * h, a = 0.02 + 0.045 * rnd(i * 7.7 + seed); c.fillStyle = rnd(i * 3.3) > 0.5 ? `rgba(0,0,0,${a})` : `rgba(255,255,255,${a})`; c.fillRect(x, y, 1.5, 1.5); }
  // a few paper fibres
  for (let i = 0; i < n / 60; i++) { c.strokeStyle = `rgba(120,110,90,${0.05 + 0.05 * rnd(i * 5.1 + seed)})`; c.lineWidth = 1; c.beginPath(); const x = rnd(i * 9.1 + seed) * w, y = rnd(i * 4.3 + seed) * h; c.moveTo(x, y); c.quadraticCurveTo(x + 8 * rnd(i), y + 6, x + 14 * (rnd(i * 2) - 0.5), y + 12); c.stroke(); }
};

// ── THE DESK CALENDAR PAGE (1024 × 1280 ≈ 0.30 × 0.375 m): punch row, the month band, the weekday, the big day, the year, and the
//    printed grid of the whole month with the day ringed (March 17, 2022 was a Thursday; April 8, 2022 a Friday) ──────────────────
const MONTHS = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
const WDAYS = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
export const calPage = (mi, day, year) => canvasTex(`d1eq_cal_${mi}_${day}_${year}`, 1024, 1280, (c, w, h) => {
  paperGrain(c, w, h, "#F8F7F2", 16000, 3 + mi);
  const first = new Date(Date.UTC(year, mi, 1)).getUTCDay(), nd = new Date(Date.UTC(year, mi + 1, 0)).getUTCDate();
  const wd = new Date(Date.UTC(year, mi, day)).getUTCDay();
  c.fillStyle = BLUE; c.fillRect(0, 74, w, 214);
  c.fillStyle = "rgba(255,255,255,0.07)"; c.fillRect(0, 74, w, 6);
  c.fillStyle = "#FFFFFF"; c.textAlign = "center"; c.textBaseline = "middle";
  c.font = F(800, 190); ls(c, "10px"); c.fillText(MONTHS[mi], w / 2 + 5, 186); ls(c, "0px");
  c.fillStyle = "#5A6575"; c.font = F(700, 58); ls(c, "14px"); c.fillText(WDAYS[wd], w / 2 + 7, 350); ls(c, "0px");
  c.fillStyle = NAVY; c.font = F(800, 470); c.fillText(String(day), w / 2, 610);
  c.fillStyle = BLUE; c.font = F(800, 150); c.fillText(String(year), w / 2, 880);
  // the month grid
  c.strokeStyle = "rgba(11,31,58,0.25)"; c.lineWidth = 2; c.beginPath(); c.moveTo(80, 965); c.lineTo(w - 80, 965); c.stroke();
  const gx = 140, gw = (w - 280) / 6, gy = 1005, gh = 40;
  c.font = F(800, 26); c.fillStyle = "#7A8494"; ["S", "M", "T", "W", "T", "F", "S"].forEach((d, i) => c.fillText(d, gx + i * gw, gy));
  for (let d = 1; d <= nd; d++) {
    const k = first + d - 1, col = k % 7, row = Math.floor(k / 7), x = gx + col * gw, y = gy + 44 + row * gh;
    if (d === day) { c.fillStyle = BLUE; c.beginPath(); c.arc(x, y, 19, 0, Math.PI * 2); c.fill(); c.fillStyle = "#FFFFFF"; }
    else c.fillStyle = col === 0 ? "#B0384A" : NAVY;
    c.font = F(d === day ? 800 : 600, 26); c.fillText(String(d), x, y + 1);
  }
  // the punched holes of the wire binding
  c.fillStyle = "#1A2230"; for (let i = 0; i < 17; i++) { const x = 52 + i * ((w - 104) / 16); c.beginPath(); c.roundRect(x - 13, 20, 26, 30, 8); c.fill(); }
});
export const calBack = () => canvasTex("d1eq_calback", 512, 640, (c, w, h) => {
  paperGrain(c, w, h, "#EFEDE6", 5000, 9);
  c.fillStyle = "#1A2230"; for (let i = 0; i < 17; i++) { const x = 26 + i * ((w - 52) / 16); c.beginPath(); c.roundRect(x - 6.5, 10, 13, 15, 4); c.fill(); }
  c.fillStyle = "rgba(40,50,70,0.35)"; c.font = F(600, 16); c.textAlign = "center"; c.fillText("Printed on recycled paper", w / 2, h - 30);
});
// the cover card: navy board stock with the EQUIFAX wordmark and the year (the company's own desk calendar)
export const calCover = () => canvasTex("d1eq_calcover", 1024, 1280, (c, w, h) => {
  c.fillStyle = "#14294A"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 12000; i++) { c.fillStyle = `rgba(255,255,255,${0.03 * rnd(i * 1.3)})`; c.fillRect(rnd(i * 2.7) * w, rnd(i * 3.1) * h, 2, 2); }
  c.textAlign = "center"; c.textBaseline = "middle";
  c.fillStyle = "#FFFFFF"; c.font = F(800, 150); ls(c, "10px"); c.fillText("EQUIFAX", w / 2 + 5, h * 0.46); ls(c, "0px");
  c.fillStyle = "rgba(255,255,255,0.7)"; c.font = F(600, 64); ls(c, "20px"); c.fillText("2022", w / 2 + 10, h * 0.58); ls(c, "0px");
  c.fillStyle = "rgba(255,255,255,0.45)"; c.font = F(500, 34); c.fillText("Desk Calendar", w / 2, h * 0.86);
  c.fillStyle = "#1A2230"; for (let i = 0; i < 17; i++) { const x = 52 + i * ((w - 104) / 16); c.beginPath(); c.roundRect(x - 13, 20, 26, 30, 8); c.fill(); }
});
export const calBoard = () => canvasTex("d1eq_calboard", 512, 512, (c, w, h) => {
  c.fillStyle = "#16263F"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 6000; i++) { c.fillStyle = `rgba(255,255,255,${0.035 * rnd(i)})`; c.fillRect(rnd(i * 2.1) * w, rnd(i * 3.7) * h, 2, 2); }
});

// ── THE CLIPBOARD SHEET on the bench: a real server-room daily check form (1024 × 1325 ≈ letter) ───────────────────────────────────
export const checkSheet = () => canvasTex("d1eq_check", 1024, 1325, (c, w, h) => {
  paperGrain(c, w, h, "#F7F6F1", 12000, 21);
  c.textBaseline = "alphabetic"; c.textAlign = "left";
  c.fillStyle = NAVY; c.font = F(800, 46); c.fillText("SERVER ROOM DAILY CHECK", 70, 250);
  c.fillStyle = "#4A5566"; c.font = F(600, 26); c.fillText("Data Hall 2   Rows A and B", 70, 296);
  c.fillText("Shift:  Day", 640, 296);
  c.strokeStyle = NAVY; c.lineWidth = 3; c.beginPath(); c.moveTo(70, 320); c.lineTo(w - 70, 320); c.stroke();
  const cols = [70, 210, 360, 520, 700, 860], heads = ["Rack", "Inlet °F", "Humidity", "Power kW", "Status", "Init."];
  c.font = F(800, 24); c.fillStyle = NAVY; heads.forEach((t, i) => c.fillText(t, cols[i] + 8, 368));
  c.lineWidth = 1.5; c.strokeStyle = "rgba(11,31,58,0.45)";
  for (let r = 0; r <= 16; r++) { const y = 384 + r * 50; c.beginPath(); c.moveTo(70, y); c.lineTo(w - 70, y); c.stroke(); }
  cols.slice(1).forEach((x) => { c.beginPath(); c.moveTo(x, 340); c.lineTo(x, 384 + 16 * 50); c.stroke(); });
  c.beginPath(); c.moveTo(70, 340); c.lineTo(70, 1184); c.moveTo(w - 70, 340); c.lineTo(w - 70, 1184); c.stroke();
  // handwritten-style entries (blue ink) on the first rows
  c.fillStyle = "#1D3F8F"; c.font = `italic 500 28px ${BODY}`;
  for (let r = 0; r < 11; r++) {
    const y = 420 + r * 50, a = r < 6 ? "A" : "B", n = String(1 + (r % 6) * 3).padStart(2, "0");
    c.fillText(`${a}${n}`, cols[0] + 12, y); c.fillText(String(66 + Math.floor(rnd(r * 3.1) * 6)), cols[1] + 22, y);
    c.fillText(`${41 + Math.floor(rnd(r * 5.3) * 8)}%`, cols[2] + 22, y); c.fillText((3.2 + rnd(r * 7.7) * 2.4).toFixed(1), cols[3] + 22, y);
    c.fillText("OK", cols[4] + 22, y); c.fillText("JM", cols[5] + 22, y);
  }
  c.fillStyle = "#4A5566"; c.font = F(500, 22);
  c.fillText("Report any alarm to the NOC at once. Keep containment doors closed.", 70, 1230);
  c.fillText("Form DC-104   Rev. 3", 70, 1268); c.textAlign = "right"; c.fillText("Page 1 of 1", w - 70, 1268);
});

// ── SIGNS ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const rowSign = (row) => canvasTex(`d1eq_row_${row}`, 1024, 384, (c, w, h) => {
  c.fillStyle = NAVY; c.beginPath(); c.roundRect(0, 0, w, h, 24); c.fill();
  c.strokeStyle = "rgba(255,255,255,0.85)"; c.lineWidth = 6; c.beginPath(); c.roundRect(18, 18, w - 36, h - 36, 16); c.stroke();
  c.fillStyle = "#FFFFFF"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = F(800, 170); ls(c, "8px"); c.fillText(`ROW ${row}`, w / 2, h / 2 - 20); ls(c, "0px");
  c.font = F(600, 44); c.fillStyle = "rgba(255,255,255,0.75)"; c.fillText(row === "A" ? "RACKS A01 – A19" : "RACKS B01 – B19", w / 2, h - 66);
});
export const aisleSign = () => canvasTex("d1eq_aisle", 1024, 256, (c, w, h) => {
  c.fillStyle = "#1B6FD1"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#FFFFFF"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = F(800, 110); ls(c, "6px"); c.fillText("COLD AISLE 1", w / 2, h / 2 + 4); ls(c, "0px");
});
export const doorDecal = () => canvasTex("d1eq_doordecal", 512, 256, (c, w, h) => {
  c.clearRect(0, 0, w, h); c.fillStyle = "rgba(255,255,255,0.92)"; c.textAlign = "center"; c.textBaseline = "middle";
  c.font = F(700, 46); c.fillText("KEEP DOOR CLOSED", w / 2, 90); c.font = F(500, 32); c.fillText("Containment in use", w / 2, 160);
});
export const rackLabel = (id) => canvasTex(`d1eq_rl_${id}`, 256, 96, (c, w, h) => {
  c.fillStyle = "#F4F5F7"; c.fillRect(0, 0, w, h); c.strokeStyle = "#1A1D22"; c.lineWidth = 4; c.strokeRect(2, 2, w - 4, h - 4);
  c.fillStyle = "#111"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = F(800, 64); c.fillText(id, w / 2, h / 2 + 3);
});
export const cautionSign = () => canvasTex("d1eq_caution", 512, 720, (c, w, h) => {
  c.fillStyle = "#F2C230"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(0,0,0,${0.03 * rnd(i)})`; c.fillRect(rnd(i * 1.9) * w, rnd(i * 2.3) * h, 2, 2); }
  c.fillStyle = "#151515"; c.fillRect(0, 0, w, 150);
  c.fillStyle = "#F2C230"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = F(800, 92); ls(c, "6px"); c.fillText("CAUTION", w / 2, 78); ls(c, "0px");
  // the warning triangle with a person stepping into an opening
  c.fillStyle = "#151515"; c.beginPath(); c.moveTo(w / 2, 190); c.lineTo(w / 2 + 130, 420); c.lineTo(w / 2 - 130, 420); c.closePath(); c.fill();
  c.fillStyle = "#F2C230"; c.beginPath(); c.moveTo(w / 2, 222); c.lineTo(w / 2 + 104, 404); c.lineTo(w / 2 - 104, 404); c.closePath(); c.fill();
  c.fillStyle = "#151515"; c.fillRect(w / 2 - 70, 380, 140, 14); c.fillStyle = "#F2C230"; c.fillRect(w / 2 - 10, 380, 50, 14);
  c.fillStyle = "#151515"; c.beginPath(); c.arc(w / 2 - 6, 290, 13, 0, 7); c.fill(); c.lineWidth = 11; c.strokeStyle = "#151515"; c.lineCap = "round";
  c.beginPath(); c.moveTo(w / 2 - 6, 306); c.lineTo(w / 2 + 2, 345); c.lineTo(w / 2 + 14, 382); c.moveTo(w / 2 + 2, 345); c.lineTo(w / 2 - 22, 372); c.moveTo(w / 2 - 6, 318); c.lineTo(w / 2 - 34, 336); c.moveTo(w / 2 - 6, 318); c.lineTo(w / 2 + 24, 328); c.stroke();
  c.fillStyle = "#151515"; c.font = F(800, 64); c.fillText("OPEN FLOOR", w / 2, 500); c.fillText("TILE", w / 2, 572);
  c.font = F(600, 30); c.fillText("Do not step near the opening", w / 2, 650);
});
export const extinguisherSign = () => canvasTex("d1eq_fe", 256, 320, (c, w, h) => {
  c.fillStyle = "#C21E2B"; c.fillRect(0, 0, w, h); c.fillStyle = "#FFFFFF"; c.textAlign = "center"; c.textBaseline = "middle";
  c.font = F(800, 38); c.fillText("FIRE", w / 2, 230); c.fillText("EXTINGUISHER", w / 2, 274);
  c.fillRect(w / 2 - 22, 60, 44, 120); c.beginPath(); c.arc(w / 2, 60, 22, Math.PI, 0); c.fill(); c.fillRect(w / 2 - 6, 24, 12, 18); c.fillRect(w / 2 + 6, 28, 40, 8);
  c.fillStyle = "#C21E2B"; c.fillRect(w / 2 - 22, 100, 44, 8);
});

// ── A 42U RACK FRONT (600 × 2000 mm → 768 × 2560 px; 1U = 59.5 px): 1U/2U servers with drive carriers, LEDs and hostname tags, a top-
//    of-rack switch with 48 numbered ports, a patch panel, cable managers, blanking panels. led = true draws ONLY the lit LEDs (the
//    emissive map). ────────────────────────────────────────────────────────────────────────────────────────────────────────────
const HOSTS = ["SCR-APP", "INQ-GW", "MDL-ATTR", "DB-NODE", "BATCH", "CACHE", "API-EDGE", "LOG-COL"];
const drawRack = (c, w, h, v, led) => {
  c.fillStyle = led ? "#000" : "#121418"; c.fillRect(0, 0, w, h);
  const U = (h - 50) / 42, X0 = 52, X1 = w - 52, top = 25;
  const L = (x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
  if (!led) {
    // rails with square holes and U numbers
    c.fillStyle = "#2B2F36"; c.fillRect(12, top, 36, h - 50); c.fillRect(w - 48, top, 36, h - 50);
    c.fillStyle = "#08090B"; for (let k = 0; k < 126; k++) { const y = top + 4 + k * U / 3; c.fillRect(24, y, 12, 9); c.fillRect(w - 36, y, 12, 9); }
    c.fillStyle = "#AEB4BE"; c.font = F(600, 13); c.textAlign = "center"; for (let k = 0; k < 42; k++) c.fillText(String(42 - k), 30, top + k * U + U / 2 + 5);
  }
  // the layout: a ToR switch + patch panel at the top, then servers
  const units = [["patch", 1], ["switch", 1], ["mgr", 1]];
  let u = 3, i = 0;
  while (u < 42) {
    const r = rnd(v * 97 + i * 13.1); let t = r < 0.42 ? ["s1", 1] : r < 0.8 ? ["s2", 2] : r < 0.9 ? ["blank", 1] : ["s4", 4];
    if (u + t[1] > 42) t = ["blank", 42 - u];
    units.push(t); u += t[1]; i++;
  }
  u = 0;
  units.forEach(([kind, n], idx) => {
    const y = top + u * U, hh = n * U - 3, s = v * 50 + idx;
    if (kind === "blank") { if (!led) { c.fillStyle = "#1A1C20"; c.fillRect(X0, y, X1 - X0, hh); c.fillStyle = "rgba(255,255,255,0.05)"; c.fillRect(X0, y, X1 - X0, 2); for (let k = 0; k < n; k++) { c.fillStyle = "#30343B"; c.fillRect(X0 + 6, y + k * U + U / 2 - 5, 10, 10); c.fillRect(X1 - 16, y + k * U + U / 2 - 5, 10, 10); } } }
    else if (kind === "mgr") { if (!led) { c.fillStyle = "#1C1E22"; c.fillRect(X0, y, X1 - X0, hh); c.fillStyle = "#0B0C0E"; c.fillRect(X0 + 30, y + 16, X1 - X0 - 60, hh - 32); for (let x = X0 + 34; x < X1 - 34; x += 5) { c.fillStyle = `rgba(60,64,72,${0.5 + 0.4 * rnd(x)})`; c.fillRect(x, y + 18, 2, hh - 36); } } }
    else if (kind === "patch" || kind === "switch") {
      if (!led) { c.fillStyle = kind === "patch" ? "#202328" : "#2A2E35"; c.fillRect(X0, y, X1 - X0, hh); c.fillStyle = "rgba(255,255,255,0.08)"; c.fillRect(X0, y, X1 - X0, 2); }
      const pw = 22, gap = 3, cols = 24, px0 = X0 + 40;
      for (let k = 0; k < cols; k++) for (let rr = 0; rr < (kind === "switch" ? 2 : 1); rr++) {
        const px = px0 + k * (pw + gap) + Math.floor(k / 6) * 6, py = kind === "switch" ? y + 8 + rr * 25 : y + 20;
        if (!led) { c.fillStyle = "#07080A"; c.fillRect(px, py, pw, 18); c.fillStyle = "#3A3F47"; c.fillRect(px + 7, py, 8, 4);
          if (kind === "patch") { c.fillStyle = "#C9CED6"; c.font = F(600, 11); c.textAlign = "center"; c.fillText(String(k + 1), px + pw / 2, y + 14); } }
        if (kind === "switch") { const on = rnd(s * 3 + k * 7 + rr) > 0.25; if (on) { L(px + 4, py + 2, 2.5, rnd(k + rr + s) > 0.8 ? "#FFB12A" : "#41E07A"); } }
      }
      if (!led) { c.fillStyle = "#DADDE2"; c.font = F(700, 16); c.textAlign = "left"; c.fillText(kind === "switch" ? `SW-TOR-${String(v + 1).padStart(2, "0")}` : "PATCH A", px0 + 24 * 25 + 30, y + 26);
        if (kind === "switch") { for (let k = 0; k < 4; k++) { c.fillStyle = "#07080A"; c.fillRect(px0 + 24 * 25 + 30 + k * 30, y + 34, 24, 14); } } }
      if (kind === "switch") { L(X1 - 26, y + 16, 4, "#41E07A"); L(X1 - 26, y + 34, 4, "#41E07A"); }
    } else {
      // a server: 1U / 2U / 4U
      if (!led) {
        const tone = 34 + 18 * rnd(s * 1.7); c.fillStyle = `rgb(${tone},${tone + 3},${tone + 8})`; c.fillRect(X0, y, X1 - X0, hh);
        c.fillStyle = "rgba(255,255,255,0.12)"; c.fillRect(X0, y, X1 - X0, 2); c.fillStyle = "rgba(0,0,0,0.4)"; c.fillRect(X0, y + hh - 2, X1 - X0, 2);
        // the ears with their thumbscrews
        c.fillStyle = "#4A4F58"; c.fillRect(X0, y, 26, hh); c.fillRect(X1 - 26, y, 26, hh);
        c.fillStyle = "#9097A2"; L(X0 + 13, y + hh / 2, 6, "#9097A2"); L(X1 - 13, y + hh / 2, 6, "#9097A2");
        // the honeycomb vent
        c.fillStyle = "rgba(0,0,0,0.6)"; for (let yy = y + 8; yy < y + hh - 8; yy += 8) for (let xx = X0 + 34 + ((yy / 8) % 2) * 4; xx < X0 + 150; xx += 9) c.fillRect(xx, yy, 5, 4);
      }
      // drive carriers: 2.5" (n ≥ 1): 8 per U row
      const rows = kind === "s1" ? 1 : kind === "s2" ? 2 : 4, bw = 46, bx0 = X0 + 162;
      for (let rr = 0; rr < rows; rr++) for (let k = 0; k < 8; k++) {
        const bx = bx0 + k * (bw + 4), by = y + 4 + rr * (hh / rows), bh = hh / rows - 8;
        if (!led) { c.fillStyle = "#1A1C21"; c.fillRect(bx, by, bw, bh); c.fillStyle = "#575D67"; c.fillRect(bx + 3, by + 3, bw - 6, bh * 0.3); c.fillStyle = "#2C3037"; c.fillRect(bx + 3, by + bh * 0.38, bw - 6, bh * 0.56);
          c.fillStyle = "rgba(0,0,0,0.5)"; for (let xx = bx + 6; xx < bx + bw - 6; xx += 5) c.fillRect(xx, by + bh * 0.45, 2, bh * 0.4); }
        if (rnd(s * 11 + rr * 3 + k) > 0.1) L(bx + bw - 8, by + 8, 2.6, rnd(s + k * 5 + rr) > 0.9 ? "#3FA9FF" : "#41E07A");
      }
      // the control panel on the right: hostname tag, power button LED, ID LED
      const cx = bx0 + 8 * (bw + 4) + 6;
      if (!led) {
        c.fillStyle = "#EEF0F3"; c.fillRect(cx, y + 6, X1 - 30 - cx, Math.min(28, hh - 12));
        c.fillStyle = "#111"; c.font = F(700, Math.min(18, hh * 0.32)); c.textAlign = "left"; c.textBaseline = "middle";
        c.fillText(`${HOSTS[(s * 3) % HOSTS.length]}-${String(10 + ((s * 7) % 89)).padStart(2, "0")}`, cx + 6, y + 6 + Math.min(28, hh - 12) / 2 + 1);
        c.textBaseline = "alphabetic";
        c.fillStyle = "#16181C"; c.beginPath(); c.arc(X1 - 46, y + hh - 16, 8, 0, 7); c.fill();
      }
      L(X1 - 46, y + hh - 16, 4, "#5FA8FF");
      if (rnd(s * 5.5) > 0.6) L(X1 - 66, y + hh - 16, 3, "#41E07A");
    }
    u += n;
  });
};
export const rackFront = (v) => canvasTex(`d1eq_rack_${v}`, 768, 2560, (c, w, h) => drawRack(c, w, h, v, false));
export const rackLed = (v) => canvasTex(`d1eq_rackled_${v}`, 768, 2560, (c, w, h) => drawRack(c, w, h, v, true));
// the rack's side panel / back seen at the row ends: perforated steel door
export const rackDoor = () => canvasTex("d1eq_rackdoor", 512, 1700, (c, w, h) => {
  c.fillStyle = "#17191D"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#050607"; for (let y = 40; y < h - 40; y += 10) for (let x = 40 + ((y / 10) % 2) * 5; x < w - 40; x += 10) c.fillRect(x, y, 6, 6);
  c.fillStyle = "#2C3037"; c.fillRect(0, 0, w, 30); c.fillRect(0, h - 30, w, 30); c.fillRect(0, 0, 30, h); c.fillRect(w - 30, 0, 30, h);
});

// ── RAISED-FLOOR TILES (600 mm): top faces (HPL with speckle + edge trim; the perforated one with 25 % open holes), and the galvanised
//    undersides (zinc spangle); the perforated underside's holes are lit by the room above (an emissive map) ───────────────────────
export const tileTop = (perf) => canvasTex(`d1eq_tt_${perf}`, 1024, 1024, (c, w, h) => {
  c.fillStyle = perf ? "#A9AFB6" : "#CDD0D3"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000; i++) { const g = rnd(i) > 0.5 ? 0 : 255; c.fillStyle = `rgba(${g},${g},${g},${0.04 + 0.06 * rnd(i * 3)})`; c.fillRect(rnd(i * 1.7) * w, rnd(i * 2.9) * h, 2, 2); }
  if (perf) {
    c.fillStyle = "#1C1F23";
    for (let y = 70; y < h - 60; y += 26) for (let x = 70; x < w - 60; x += 26) { c.beginPath(); c.arc(x, y, 9.5, 0, Math.PI * 2); c.fill(); }
    c.fillStyle = "rgba(255,255,255,0.18)"; for (let y = 70; y < h - 60; y += 26) for (let x = 70; x < w - 60; x += 26) c.fillRect(x - 8, y + 8, 14, 2);
  }
  // scuffs
  for (let i = 0; i < 30; i++) { c.strokeStyle = `rgba(40,40,40,${0.05 + 0.05 * rnd(i)})`; c.lineWidth = 2; c.beginPath(); const x = rnd(i * 4.4) * w, y = rnd(i * 6.6) * h; c.moveTo(x, y); c.lineTo(x + 60 * (rnd(i * 2) - 0.5), y + 20 * (rnd(i * 3) - 0.5)); c.stroke(); }
  c.strokeStyle = "#2A2C30"; c.lineWidth = 14; c.strokeRect(0, 0, w, h);
  c.strokeStyle = "rgba(255,255,255,0.15)"; c.lineWidth = 2; c.strokeRect(9, 9, w - 18, h - 18);
});
export const tileUnder = (perf, led = false) => canvasTex(`d1eq_tu_${perf}_${led}`, 512, 512, (c, w, h) => {
  if (!led) {
    c.fillStyle = "#8A9099"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { const g = 110 + 60 * rnd(i * 2.2); c.fillStyle = `rgba(${g},${g + 4},${g + 10},0.14)`; c.beginPath(); const x = rnd(i * 3.1) * w, y = rnd(i * 5.3) * h, r = 8 + 26 * rnd(i); c.moveTo(x, y - r); for (let k = 1; k < 6; k++) c.lineTo(x + r * Math.sin(k * 1.256 + i), y - r * Math.cos(k * 1.256 + i)); c.fill(); }
    // the stamped stiffening ribs and the corner pads
    c.strokeStyle = "rgba(40,44,50,0.5)"; c.lineWidth = 6; c.strokeRect(40, 40, w - 80, h - 80); c.beginPath(); c.moveTo(w / 2, 40); c.lineTo(w / 2, h - 40); c.moveTo(40, h / 2); c.lineTo(w - 40, h / 2); c.stroke();
    c.fillStyle = "#555B63"; [[0, 0], [w - 50, 0], [0, h - 50], [w - 50, h - 50]].forEach(([x, y]) => c.fillRect(x, y, 50, 50));
  } else { c.fillStyle = "#000"; c.fillRect(0, 0, w, h); }
  if (perf) { c.fillStyle = led ? "#DCE8FF" : "#2E3540"; for (let y = 35; y < h - 30; y += 13) for (let x = 35; x < w - 30; x += 13) { c.beginPath(); c.arc(x, y, 4.6, 0, 7); c.fill(); } }
});
// a bundle of many thin cables (the jackets side by side along the length) — copper runs; col = the bundle's jacket colour
export const bundleTex = (col) => canvasTex(`d1eq_bun_${col}`, 512, 256, (c, w, h) => {
  c.fillStyle = col; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 10) { const k = rnd(y * 1.3); c.fillStyle = `rgba(0,0,0,${0.18 + 0.2 * k})`; c.fillRect(0, y + 7, w, 3); c.fillStyle = `rgba(255,255,255,${0.08 + 0.1 * k})`; c.fillRect(0, y + 1, w, 2); }
  // printed jacket legend (tiny, as real cable print)
  c.fillStyle = "rgba(255,255,255,0.35)"; c.font = F(600, 7); for (let y = 5; y < h; y += 20) for (let x = (y * 7) % 60; x < w; x += 140) c.fillText("CAT6A U/FTP 23AWG", x, y + 4);
});
export const cableTag = (id) => canvasTex(`d1eq_tag_${id}`, 256, 96, (c, w, h) => {
  c.fillStyle = "#F7F7F4"; c.fillRect(0, 0, w, h); c.fillStyle = "#111"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = F(700, 40); c.fillText(id, w / 2, h / 2 + 2);
});
// laptop keyboard legends (transparent, white glyphs, laid out on the same 19-mm grid as the modelled keys)
export const KB_ROWS = [
  ["esc", "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12", "del"],
  ["`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "⌫"],
  ["tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]", "\\"],
  ["caps", "A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'", "enter"],
  ["shift", "Z", "X", "C", "V", "B", "N", "M", ",", ".", "/", "shift"],
  ["fn", "ctrl", "alt", "cmd", "", "cmd", "alt", "◀", "▲▼", "▶"],
];
// per-row key widths in key units (1 u = 19 mm pitch); every row sums to 15 u (the keyboard is 15 u wide)
export const KB_W = [
  [1.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.75],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2],
  [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
  [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25],
  [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.75],
  [1, 1, 1, 1.25, 5.25, 1.25, 1, 1, 1.5, 1],
];
export const kbLegend = () => canvasTex("d1eq_kblegend", 2048, 820, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  // the plane is 15 u wide and 5.6 u deep (the function row is 0.6 u); key centres as the modelled keys
  const u = w / 15, v = h / 5.6, cy = (r) => (r === 0 ? 0.3 : 0.6 + (r - 0.5)) * v;
  c.fillStyle = "rgba(236,240,246,0.92)"; c.textAlign = "center"; c.textBaseline = "middle";
  KB_ROWS.forEach((row, r) => { let x = 0; row.forEach((k, i) => { const kw = KB_W[r][i] * u; c.font = F(500, r === 0 ? 22 : k.length > 1 ? 26 : 44);
    if (k.length > 1 && r > 0 && !/[◀▶▲]/.test(k)) { c.textAlign = "left"; c.fillText(k, x + 16, cy(r) + 0.22 * v); c.textAlign = "center"; } else c.fillText(k, x + kw / 2, cy(r)); x += kw; }); });
});

// ── THE LAPTOP'S SCREEN (2048 × 1280, 16:10): a real operations dashboard — the EQUIFAX wordmark, an app bar with tabs, metric cards
//    with values and labels, a request-rate line chart, a services table; on "coding issue" a NOTIFICATION slides in from the right
//    (q = 0..1 quantised to 8 steps): app icon, "Coding issue detected", body naming the scoring service, "now", two buttons ─────
const card = (c, x, y, w, h) => { c.fillStyle = "#FFFFFF"; c.beginPath(); c.roundRect(x, y, w, h, 16); c.fill(); c.strokeStyle = "#DCE3EC"; c.lineWidth = 2; c.stroke(); };
export const lapScreen = (q) => canvasTex(`d1eq_lap_${q}`, 2048, 1280, (c, w, h) => {
  c.fillStyle = "#EEF2F7"; c.fillRect(0, 0, w, h);
  // the OS menu bar
  c.fillStyle = "#1B2433"; c.fillRect(0, 0, w, 40);
  c.fillStyle = "#E8EDF4"; c.font = F(600, 22); c.textAlign = "left"; c.textBaseline = "middle";
  ["Monitor", "File", "Edit", "View", "Window", "Help"].forEach((t, i) => c.fillText(t, 26 + [0, 120, 190, 262, 340, 450][i], 21));
  c.textAlign = "right"; c.fillText("100%", w - 210, 21); c.fillText("Thu 9:41 AM", w - 26, 21);
  // the app bar: wordmark, title, tabs, search, user
  c.fillStyle = "#FFFFFF"; c.fillRect(0, 40, w, 96); c.fillStyle = "#DCE3EC"; c.fillRect(0, 135, w, 2);
  c.textAlign = "left"; c.fillStyle = EQ_RED; c.font = F(800, 40); ls(c, "3px"); c.fillText("EQUIFAX", 36, 89); ls(c, "0px");
  c.fillStyle = "#9AA6B6"; c.fillRect(250, 66, 2, 46);
  c.fillStyle = NAVY; c.font = F(700, 30); c.fillText("Score Services Monitor", 274, 89);
  ["Overview", "Services", "Alerts", "Deployments", "Logs"].forEach((t, i) => { const x = 690 + i * 190; c.fillStyle = i === 0 ? BLUE : "#55627A"; c.font = F(i === 0 ? 700 : 600, 26); c.fillText(t, x, 89); if (i === 0) { c.fillStyle = BLUE; c.fillRect(x, 128, 112, 6); } });
  c.fillStyle = "#F1F4F8"; c.beginPath(); c.roundRect(1650, 66, 260, 46, 23); c.fill(); c.fillStyle = "#8A96A8"; c.font = F(500, 22); c.fillText("Search services", 1700, 89);
  c.strokeStyle = "#8A96A8"; c.lineWidth = 3; c.beginPath(); c.arc(1677, 87, 9, 0, 7); c.stroke(); c.beginPath(); c.moveTo(1684, 94); c.lineTo(1692, 102); c.stroke();
  c.fillStyle = "#2B4C7E"; c.beginPath(); c.arc(1960, 89, 24, 0, 7); c.fill(); c.fillStyle = "#FFFFFF"; c.font = F(700, 20); c.textAlign = "center"; c.fillText("JM", 1960, 90);
  // page heading
  c.textAlign = "left"; c.fillStyle = NAVY; c.font = F(800, 40); c.fillText("Production overview", 40, 196);
  c.fillStyle = "#6A7689"; c.font = F(500, 24); c.fillText("Data Hall 2   All regions   Last 24 hours", 40, 238);
  // metric cards
  const mets = [["Credit requests / min", "18,420", "+2.1% vs yesterday", GREEN], ["Scores returned today", "6.2M", "On schedule", GREEN], ["Median latency", "212 ms", "Within target", GREEN], ["Open alerts", q > 0.5 ? "1" : "0", q > 0.5 ? "New: scoring-api" : "All clear", q > 0.5 ? RED : GREEN]];
  mets.forEach(([lab, val, sub, col], i) => { const x = 40 + i * 494, y = 270; card(c, x, y, 470, 190); c.fillStyle = "#6A7689"; c.font = F(600, 24); c.fillText(lab, x + 28, y + 44); c.fillStyle = NAVY; c.font = F(800, 64); c.fillText(val, x + 28, y + 114); c.fillStyle = col; c.font = F(600, 22); c.fillText(sub, x + 28, y + 160); });
  // the line chart
  card(c, 40, 486, 1220, 470);
  c.fillStyle = NAVY; c.font = F(700, 28); c.fillText("Credit score requests", 70, 534); c.fillStyle = "#6A7689"; c.font = F(500, 22); c.fillText("per minute", 380, 534);
  const gx0 = 130, gx1 = 1220, gy0 = 590, gy1 = 900;
  c.strokeStyle = "#E3E8EF"; c.lineWidth = 2; c.fillStyle = "#8A96A8"; c.font = F(500, 20); c.textAlign = "right";
  [0, 5, 10, 15, 20].forEach((v, i) => { const y = gy1 - (i / 4) * (gy1 - gy0); c.beginPath(); c.moveTo(gx0, y); c.lineTo(gx1, y); c.stroke(); c.fillText(`${v}k`, gx0 - 14, y + 6); });
  c.textAlign = "center"; ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"].forEach((t, i) => c.fillText(t, gx0 + i * (gx1 - gx0) / 5.6, gy1 + 34));
  const pts = []; for (let k = 0; k <= 120; k++) { const t = k / 120; pts.push([gx0 + t * (gx1 - gx0) * 0.92, gy1 - (gy1 - gy0) * (0.35 + 0.42 * Math.sin(Math.PI * Math.min(1, t * 1.1)) ** 1.5 + 0.05 * Math.sin(k * 0.9) + 0.03 * rnd(k))]); }
  const grd = c.createLinearGradient(0, gy0, 0, gy1); grd.addColorStop(0, "rgba(0,93,200,0.22)"); grd.addColorStop(1, "rgba(0,93,200,0)");
  c.fillStyle = grd; c.beginPath(); c.moveTo(pts[0][0], gy1); pts.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(pts[pts.length - 1][0], gy1); c.fill();
  c.strokeStyle = BLUE; c.lineWidth = 4; c.beginPath(); pts.forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
  // services table
  card(c, 1284, 486, 724, 470);
  c.textAlign = "left"; c.fillStyle = NAVY; c.font = F(700, 28); c.fillText("Services", 1312, 534);
  c.fillStyle = "#8A96A8"; c.font = F(700, 20); c.fillText("SERVICE", 1312, 584); c.fillText("STATUS", 1690, 584); c.fillText("VERSION", 1856, 584);
  const svc = [["scoring-api", q > 0.5 ? "Warning" : "Healthy", "4.18.2"], ["inquiry-gateway", "Healthy", "2.9.0"], ["model-attributes", "Healthy", "7.3.1"], ["report-builder", "Healthy", "3.4.6"], ["identity-match", "Healthy", "5.0.2"], ["batch-export", "Healthy", "1.12.0"]];
  svc.forEach(([n, st, ver], i) => {
    const y = 630 + i * 52; c.fillStyle = "#E9EDF3"; c.fillRect(1312, y - 32, 670, 2);
    c.fillStyle = NAVY; c.font = M(500, 23); c.fillText(n, 1312, y);
    const col = st === "Healthy" ? GREEN : AMBER; c.fillStyle = col; c.beginPath(); c.arc(1700, y - 8, 8, 0, 7); c.fill();
    c.fillStyle = st === "Healthy" ? "#2E7D4F" : "#A86A00"; c.font = F(700, 22); c.fillText(st, 1716, y);
    c.fillStyle = "#55627A"; c.font = M(500, 22); c.fillText(ver, 1856, y);
  });
  // the recent events strip
  card(c, 40, 980, 1968, 250);
  c.fillStyle = NAVY; c.font = F(700, 28); c.fillText("Recent events", 70, 1028);
  const ev = [["09:41", q > 0.5 ? "scoring-api" : "batch-export", q > 0.5 ? "Coding issue detected in score calculation" : "Nightly export completed", q > 0.5 ? RED : GREEN],
    ["09:12", "inquiry-gateway", "Auto-scaled from 12 to 16 instances", BLUE], ["08:47", "model-attributes", "Configuration change applied", BLUE]];
  ev.forEach(([t, s, m, col], i) => { const y = 1080 + i * 46; c.fillStyle = col; c.fillRect(70, y - 18, 6, 26); c.fillStyle = "#6A7689"; c.font = M(500, 22); c.fillText(t, 92, y + 2); c.fillStyle = NAVY; c.font = M(600, 22); c.fillText(s, 200, y + 2); c.fillStyle = "#3A475C"; c.font = F(500, 23); c.fillText(m, 480, y + 2); });
  // ★ THE NOTIFICATION: slides in from the right edge (eased by the caller), top-right under the menu bar
  if (q > 0) {
    const nw = 1150, nh = 430, x = w - 24 - nw + (1 - q) * (nw + 40), y = 58;
    c.save(); c.shadowColor = "rgba(10,20,40,0.35)"; c.shadowBlur = 44; c.shadowOffsetY = 14;
    c.fillStyle = "#FBFCFE"; c.beginPath(); c.roundRect(x, y, nw, nh, 30); c.fill(); c.restore();
    c.strokeStyle = "#D5DCE6"; c.lineWidth = 2; c.beginPath(); c.roundRect(x, y, nw, nh, 30); c.stroke();
    // the app icon: a red rounded square with a white warning triangle
    c.fillStyle = RED; c.beginPath(); c.roundRect(x + 36, y + 36, 100, 100, 22); c.fill();
    c.fillStyle = "#FFFFFF"; c.beginPath(); c.moveTo(x + 86, y + 56); c.lineTo(x + 120, y + 118); c.lineTo(x + 52, y + 118); c.closePath(); c.fill();
    c.fillStyle = RED; c.fillRect(x + 82, y + 74, 8, 26); c.fillRect(x + 82, y + 105, 8, 8);
    c.textAlign = "left"; c.fillStyle = "#6A7689"; c.font = F(600, 30); c.fillText("SCORE SERVICES MONITOR", x + 162, y + 66);
    c.textAlign = "right"; c.fillText("now", x + nw - 40, y + 66); c.textAlign = "left";
    c.fillStyle = "#101B2D"; c.font = F(800, 64); c.fillText("Coding issue detected", x + 162, y + 136);
    c.fillStyle = "#3A475C"; c.font = F(500, 36);
    c.fillText("scoring-api: some credit attribute values", x + 162, y + 196);
    c.fillText("used in score calculations differ.", x + 162, y + 242);
    c.fillStyle = "#E8EDF4"; c.beginPath(); c.roundRect(x + 162, y + 300, 440, 84, 16); c.fill();
    c.fillStyle = BLUE; c.beginPath(); c.roundRect(x + 626, y + 300, 480, 84, 16); c.fill();
    c.textAlign = "center"; c.font = F(700, 34); c.fillStyle = NAVY; c.fillText("Dismiss", x + 382, y + 344); c.fillStyle = "#FFFFFF"; c.fillText("View details", x + 866, y + 344);
  }
});
// the laptop lid's back: dark aluminium with a subtle centred stamped emblem-free panel (no real brand)
