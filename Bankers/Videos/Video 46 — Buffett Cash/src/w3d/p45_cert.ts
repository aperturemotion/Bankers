// @ts-nocheck
// ★ V45 SHARED PROP (integrator-owned; builders IMPORT it, never copy or edit) — THE SHARE CERTIFICATE, one drawing for every station
//   (CLAUDE.md rule 22: a prop that recurs is ONE shared component). certTex45("spacex" | "tesla"): a 2048×1366 canvas (paper 0.30 × 0.20 m),
//   engraved guilloche border, rosettes, NUMBER / SHARES boxes, an engraved vignette (a generic rocket / a generic car — no logo art, no
//   person), the company legend, the certifying text, the seal. SpaceX in the Bankers blue, Tesla in a deep red (a small accent).
//   certEdgeTex45(co) = the cut edges of a stack. CertStack45 in p45_props.tsx builds the stack.
import { canvasTex, rnd } from "./kit";
import { SERIF, SANS, line, para, rule, grain } from "./print_type";
export const CERT_W = 2048, CERT_H = 1366;   // paper 0.30 × 0.20 m
let GREEN = "#1F5E43", GREEN2 = "#3B8A63", INK = "#14261E";
const guilloche = (c, x, y, w, h, band) => {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.rect(x + band, y + band, w - 2 * band, h - 2 * band); c.clip("evenodd");
  c.fillStyle = "#E7EFE4"; c.fillRect(x, y, w, h);
  const per = 2 * (w + h);
  const at = (s) => { s = ((s % per) + per) % per; if (s < w) return [x + s, y, 0, 1]; s -= w; if (s < h) return [x + w, y + s, -1, 0]; s -= h; if (s < w) return [x + w - s, y + h, 0, -1]; s -= w; return [x, y + h - s, 1, 0]; };
  for (let k = 0; k < 9; k++) {
    c.strokeStyle = k % 2 ? GREEN2 : GREEN; c.lineWidth = 1.3; c.beginPath();
    for (let s = 0; s <= per; s += 3) {
      const [px, py, nx, ny] = at(s);
      const o = band * (0.5 + 0.42 * Math.sin(s / 14 + k * 0.7) * Math.cos(s / 61 + k));
      const X = px + nx * o, Y = py + ny * o; s ? c.lineTo(X, Y) : c.moveTo(X, Y);
    }
    c.stroke();
  }
  c.restore();
  c.strokeStyle = GREEN; c.lineWidth = 4; c.strokeRect(x, y, w, h); c.lineWidth = 2; c.strokeRect(x + band, y + band, w - 2 * band, h - 2 * band);
};
const rosette = (c, cx, cy, r, color = GREEN) => {
  c.strokeStyle = color; c.lineWidth = 1.1;
  for (let k = 0; k < 36; k++) { c.beginPath(); for (let t = 0; t <= 6.3; t += 0.04) { const rr = r * (0.55 + 0.45 * Math.cos(6 * t)); const a = t + (k * Math.PI) / 18; const X = cx + rr * Math.cos(a) * 0.5 + r * 0.5 * Math.cos(t + k), Y = cy + rr * Math.sin(a) * 0.5 + r * 0.5 * Math.sin(t + k); t ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); }
  c.beginPath(); c.arc(cx, cy, r * 1.02, 0, 6.29); c.lineWidth = 3; c.stroke();
};
/** the engraved vignette: a generic classical building (columns, pediment, steps) in an oval of fine hatching — no person */
const vignette = (c, cx, cy, rw, rh) => {
  c.save(); c.beginPath(); c.ellipse(cx, cy, rw, rh, 0, 0, 6.29); c.clip();
  c.fillStyle = "#EEF1E6"; c.fillRect(cx - rw, cy - rh, rw * 2, rh * 2);
  c.strokeStyle = INK; c.lineWidth = 1.2;
  for (let y = cy - rh; y < cy + rh; y += 5) { c.globalAlpha = 0.25 + 0.5 * ((y - cy + rh) / (2 * rh)) * 0.4; c.beginPath(); c.moveTo(cx - rw, y); c.lineTo(cx + rw, y); c.stroke(); }   // sky hatching
  c.globalAlpha = 1;
  const bw = rw * 1.15, base = cy + rh * 0.55, top = cy - rh * 0.05;
  c.fillStyle = "#F4F5EE"; c.fillRect(cx - bw / 2, top, bw, base - top);
  // pediment
  c.beginPath(); c.moveTo(cx - bw / 2 - 14, top); c.lineTo(cx, top - rh * 0.34); c.lineTo(cx + bw / 2 + 14, top); c.closePath(); c.fillStyle = "#F4F5EE"; c.fill(); c.lineWidth = 2.4; c.stroke();
  for (let k = 1; k < 12; k++) { const t = k / 12; c.lineWidth = 0.9; c.beginPath(); c.moveTo(cx - (bw / 2) * (1 - t) - 6, top - rh * 0.34 * t * 0.02 - 4); c.lineTo(cx - (bw / 2) * (1 - t), top - rh * 0.34 * t); c.stroke(); }
  c.lineWidth = 2.4; c.strokeRect(cx - bw / 2 - 14, top, bw + 28, 16);
  // columns with fluting and shading on the right
  const n = 8;
  for (let i = 0; i < n; i++) {
    const x = cx - bw / 2 + 12 + (i * (bw - 24)) / (n - 1), cw = 20;
    c.lineWidth = 1.6; c.strokeRect(x - cw / 2, top + 22, cw, base - top - 34);
    for (let k = 1; k < 4; k++) { c.lineWidth = 0.8; c.beginPath(); c.moveTo(x - cw / 2 + (k * cw) / 4, top + 26); c.lineTo(x - cw / 2 + (k * cw) / 4, base - 14); c.stroke(); }
    for (let y = top + 24; y < base - 12; y += 4) { c.lineWidth = 0.7; c.beginPath(); c.moveTo(x + cw / 2 - 5, y); c.lineTo(x + cw / 2, y); c.stroke(); }
    c.lineWidth = 1.6; c.strokeRect(x - cw / 2 - 4, top + 16, cw + 8, 6); c.strokeRect(x - cw / 2 - 4, base - 14, cw + 8, 6);
  }
  // the dark interior between the columns
  for (let y = top + 24; y < base - 14; y += 3) { c.globalAlpha = 0.35; c.lineWidth = 0.8; c.beginPath(); c.moveTo(cx - bw / 2 + 24, y); c.lineTo(cx + bw / 2 - 24, y); c.stroke(); }
  c.globalAlpha = 1;
  // steps and ground
  for (let k = 0; k < 4; k++) { c.lineWidth = 1.6; c.strokeRect(cx - bw / 2 - 20 - k * 12, base - 8 + k * 9, bw + 40 + k * 24, 9); }
  for (let y = base + 30; y < cy + rh; y += 4) { c.lineWidth = 1; c.globalAlpha = 0.55; c.beginPath(); c.moveTo(cx - rw, y); c.lineTo(cx + rw, y + 2); c.stroke(); }
  c.restore(); c.globalAlpha = 1;
  c.strokeStyle = GREEN; c.lineWidth = 5; c.beginPath(); c.ellipse(cx, cy, rw, rh, 0, 0, 6.29); c.stroke();
  c.lineWidth = 1.5; c.beginPath(); c.ellipse(cx, cy, rw + 9, rh + 9, 0, 0, 6.29); c.stroke();
};
const CO = {
  spacex: { g: "#1B4F8F", g2: "#4D8ED9", name: "SPACE EXPLORATION TECHNOLOGIES CORP.", px: 84, short: "SPACEX", cls: "CLASS A COMMON STOCK", tick: "NASDAQ: SPCX" },
  tesla: { g: "#8A2331", g2: "#C25B66", name: "TESLA, INC.", px: 128, short: "TESLA", cls: "COMMON STOCK", tick: "NASDAQ: TSLA" },
};
const rocketVig = (c, cx, cy, rw, rh) => {
  c.save(); c.beginPath(); c.ellipse(cx, cy, rw, rh, 0, 0, 6.29); c.clip();
  c.fillStyle = "#EEF1E6"; c.fillRect(cx - rw, cy - rh, rw * 2, rh * 2);
  c.strokeStyle = INK;
  for (let y = cy - rh; y < cy + rh; y += 5) { c.globalAlpha = 0.18 + 0.3 * ((y - cy + rh) / (2 * rh)); c.lineWidth = 1.1; c.beginPath(); c.moveTo(cx - rw, y); c.lineTo(cx + rw, y); c.stroke(); }
  c.globalAlpha = 1;
  // the vehicle: a slender body, ogive nose, interstage band, four fins, flame hatching
  const bw = 44, top = cy - rh * 0.78, base = cy + rh * 0.42;
  c.fillStyle = "#F6F7F0"; c.beginPath(); c.moveTo(cx, top); c.bezierCurveTo(cx + bw * 0.62, top + 40, cx + bw / 2, top + 84, cx + bw / 2, top + 96); c.lineTo(cx + bw / 2, base); c.lineTo(cx - bw / 2, base); c.lineTo(cx - bw / 2, top + 96); c.bezierCurveTo(cx - bw / 2, top + 84, cx - bw * 0.62, top + 40, cx, top); c.closePath(); c.fill(); c.lineWidth = 2.4; c.stroke();
  for (let y = top + 30; y < base; y += 4) { c.lineWidth = 0.7; c.beginPath(); c.moveTo(cx + bw / 2 - 12, y); c.lineTo(cx + bw / 2 - 1, y); c.stroke(); }
  c.fillStyle = INK; c.fillRect(cx - bw / 2, cy - 14, bw, 16);
  [-1, 1].forEach((s) => { c.beginPath(); c.moveTo(cx + s * bw / 2, base - 58); c.lineTo(cx + s * (bw / 2 + 34), base + 6); c.lineTo(cx + s * bw / 2, base); c.closePath(); c.fillStyle = "#F6F7F0"; c.fill(); c.lineWidth = 2; c.stroke(); });
  for (let k = -3; k <= 3; k++) { c.lineWidth = 1; c.globalAlpha = 0.7 - Math.abs(k) * 0.12; c.beginPath(); c.moveTo(cx + k * 6, base + 4); c.quadraticCurveTo(cx + k * 13, base + 50, cx + k * 9, base + rh * 0.5); c.stroke(); }
  c.globalAlpha = 1;
  for (let k = 0; k < 14; k++) { const a = rnd(k * 3.3 + 1) * 6.28, r = rw * (0.45 + 0.5 * rnd(k + 9)); c.beginPath(); c.arc(cx + Math.cos(a) * r, cy - Math.abs(Math.sin(a)) * rh * 0.8, 2.2, 0, 6.29); c.fillStyle = INK; c.fill(); }
  c.restore();
  c.strokeStyle = GREEN; c.lineWidth = 5; c.beginPath(); c.ellipse(cx, cy, rw, rh, 0, 0, 6.29); c.stroke();
  c.lineWidth = 1.5; c.beginPath(); c.ellipse(cx, cy, rw + 9, rh + 9, 0, 0, 6.29); c.stroke();
};
const carVig = (c, cx, cy, rw, rh) => {
  c.save(); c.beginPath(); c.ellipse(cx, cy, rw, rh, 0, 0, 6.29); c.clip();
  c.fillStyle = "#EEF1E6"; c.fillRect(cx - rw, cy - rh, rw * 2, rh * 2);
  c.strokeStyle = INK;
  for (let y = cy - rh; y < cy + rh; y += 5) { c.globalAlpha = 0.16 + 0.3 * ((y - cy + rh) / (2 * rh)); c.lineWidth = 1.1; c.beginPath(); c.moveTo(cx - rw, y); c.lineTo(cx + rw, y); c.stroke(); }
  c.globalAlpha = 1;
  const L = rw * 1.5, x0 = cx - L / 2, gy = cy + rh * 0.42;   // a generic fastback saloon in profile
  c.beginPath(); c.moveTo(x0, gy - 22); c.bezierCurveTo(x0 + 10, gy - 62, x0 + L * 0.2, gy - 70, x0 + L * 0.3, gy - 74);
  c.bezierCurveTo(x0 + L * 0.4, gy - 128, x0 + L * 0.62, gy - 132, x0 + L * 0.78, gy - 84); c.bezierCurveTo(x0 + L * 0.92, gy - 78, x0 + L, gy - 60, x0 + L, gy - 22); c.lineTo(x0, gy - 22); c.closePath();
  c.fillStyle = "#F6F7F0"; c.fill(); c.lineWidth = 2.6; c.stroke();
  c.beginPath(); c.moveTo(x0 + L * 0.34, gy - 76); c.bezierCurveTo(x0 + L * 0.42, gy - 116, x0 + L * 0.6, gy - 120, x0 + L * 0.74, gy - 82); c.closePath(); c.fillStyle = "#C9D2CC"; c.fill(); c.lineWidth = 1.6; c.stroke();
  c.beginPath(); c.moveTo(x0 + L * 0.54, gy - 116); c.lineTo(x0 + L * 0.54, gy - 30); c.stroke();
  for (let y = gy - 60; y < gy - 24; y += 4) { c.lineWidth = 0.7; c.beginPath(); c.moveTo(x0 + 14, y); c.lineTo(x0 + L - 14, y); c.globalAlpha = 0.35; c.stroke(); } c.globalAlpha = 1;
  [0.2, 0.8].forEach((t) => { c.beginPath(); c.arc(x0 + L * t, gy - 22, 30, 0, 6.29); c.fillStyle = INK; c.fill(); c.beginPath(); c.arc(x0 + L * t, gy - 22, 15, 0, 6.29); c.fillStyle = "#EEF1E6"; c.fill(); c.lineWidth = 1.4; c.stroke(); for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(x0 + L * t, gy - 22); c.lineTo(x0 + L * t + 15 * Math.cos(k * 1.2566), gy - 22 + 15 * Math.sin(k * 1.2566)); c.stroke(); } });
  for (let y = gy + 12; y < cy + rh; y += 4) { c.lineWidth = 1; c.globalAlpha = 0.5; c.beginPath(); c.moveTo(cx - rw, y); c.lineTo(cx + rw, y + 2); c.stroke(); }
  c.restore(); c.globalAlpha = 1;
  c.strokeStyle = GREEN; c.lineWidth = 5; c.beginPath(); c.ellipse(cx, cy, rw, rh, 0, 0, 6.29); c.stroke();
  c.lineWidth = 1.5; c.beginPath(); c.ellipse(cx, cy, rw + 9, rh + 9, 0, 0, 6.29); c.stroke();
};
export const certTex45 = (co = "spacex") => canvasTex("p45_cert_" + co, CERT_W, CERT_H, (c, w, h) => {
  const C = CO[co]; GREEN = C.g; GREEN2 = C.g2; INK = "#141C26";
  c.fillStyle = "#F3EFE0"; c.fillRect(0, 0, w, h);
  grain(c, w, h, 9000, rnd, "90,90,60", 0.02, 0.04, 1.6);
  guilloche(c, 40, 40, w - 80, h - 80, 90);
  [[180, 180], [w - 180, 180], [180, h - 180], [w - 180, h - 180]].forEach(([x, y]) => rosette(c, x, y, 70));
  const box = (x, lab) => { c.strokeStyle = GREEN; c.lineWidth = 3; c.strokeRect(x, 270, 330, 120); c.fillStyle = "#EEF0E8"; c.fillRect(x + 3, 273, 324, 114); line(c, lab, x + 165, 305, { w: 700, px: 26, fam: SERIF, color: GREEN, align: "center", track: 4 }); rosette(c, x + 165, 355, 24, GREEN2); };
  box(250, "NUMBER"); box(w - 580, "SHARES");
  (co === "tesla" ? carVig : rocketVig)(c, w / 2, 330, 300, 170);
  line(c, C.tick, w / 2, 560, { w: 700, px: 30, fam: SERIF, color: INK, align: "center", track: 6 });
  line(c, C.name, w / 2, 690, { w: 700, px: C.px, fam: SERIF, color: GREEN, align: "center", track: 4 });
  line(c, C.cls, w / 2, 770, { w: 700, px: 48, fam: SERIF, color: INK, align: "center", track: 10 });
  rule(c, 560, 800, w - 560, 2, GREEN);
  line(c, "THIS CERTIFIES THAT", 260, 870, { w: 700, px: 34, fam: SERIF, color: INK, track: 3 });
  rule(c, 700, 872, w - 260, 2, INK);
  line(c, "is the owner of", 260, 940, { w: 400, px: 34, fam: SERIF, color: INK, style: "italic" });
  rule(c, 520, 942, w - 260, 2, INK);
  para(c, "FULLY PAID AND NON-ASSESSABLE SHARES OF THE " + C.cls + " OF " + C.name.replace(/\.$/, "") + ", transferable on the books of the Corporation by the holder hereof in person or by duly authorized attorney upon surrender of this Certificate properly endorsed. This Certificate is not valid until countersigned and registered by the Transfer Agent and Registrar. IN WITNESS WHEREOF, the Corporation has caused this Certificate to be signed by its duly authorized officers.",
    260, 1010, w - 520, { w: 400, px: 29, lh: 1.3, fam: SERIF, color: INK, justify: true });
  rosette(c, w / 2, 1190, 72, GREEN2);
  c.fillStyle = "#EEF2E8"; c.beginPath(); c.arc(w / 2, 1190, 44, 0, 6.29); c.fill();
  line(c, "SEAL", w / 2, 1200, { w: 700, px: 26, fam: SERIF, color: GREEN, align: "center", track: 5 });
  rule(c, 300, 1200, 760, 2, INK); rule(c, w - 760, 1200, w - 300, 2, INK);
  line(c, "SECRETARY", 530, 1236, { w: 700, px: 24, fam: SERIF, color: INK, align: "center", track: 4 });
  line(c, "CHIEF EXECUTIVE OFFICER", w - 530, 1236, { w: 700, px: 24, fam: SERIF, color: INK, align: "center", track: 4 });
});
/** the stack's sides: the cut edges of hundreds of sheets (fine cream lines with darker gaps), the green border showing on some edges */
