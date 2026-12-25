// @ts-nocheck
// ★ V49 rev 2 builder F (press) — THE TICKET: red stock with a stub, dotted tear line, cream lettering AVENGERS: ENDGAME / 2019 / ADMIT ONE, printed letterpress on cream paper.
import * as THREE from "three";
import { canvasTex, fibres, press, fit, FIG, PAPER, P, once, rnd, envShop } from "./f50_kit";
import { TW, THt, CW, CH } from "./f50_lay";
const RED = "#C22A1E", INKW = "#FBF0D8";
/** the classic ticket outline: a rectangle with four quarter-circle bites */
const outline = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.arc(x + w, y, r, Math.PI, Math.PI / 2, true); c.lineTo(x + w, y + h - r); c.arc(x + w, y + h, r, -Math.PI / 2, Math.PI, true); c.lineTo(x + r, y + h); c.arc(x, y + h, r, 0, -Math.PI / 2, true); c.lineTo(x, y + r); c.arc(x, y, r, Math.PI / 2, 0, true); c.closePath(); };
/** one ticket drawn into x, y, w, h (3 : 1) */
export const drawTicket = (c, x, y, w, h, solid = false) => {
  const k = w / 2000; c.save(); c.translate(x, y); c.scale(k, h / (2000 * THt / TW)); const H = (2000 * THt) / TW, R = 58;
  if (solid) { c.fillStyle = RED; c.fillRect(-4, -4, 2008, H + 8); } else { outline(c, 0, 0, 2000, H, R); c.fillStyle = RED; c.fill(); }
  // a fine printed ground: crossing hairlines, as on real ticket stock
  c.save(); outline(c, 0, 0, 2000, H, R); c.clip(); c.strokeStyle = "rgba(255,190,150,.17)"; c.lineWidth = 2; for (let i = -40; i < 160; i++) { c.beginPath(); for (let u = 0; u <= H; u += 24) { const px = i * 17 + 26 * Math.sin(u / 70 + i * 0.16); u ? c.lineTo(px, u) : c.moveTo(px, u); } c.stroke(); } c.restore();
  c.strokeStyle = INKW; c.lineWidth = 9; outline(c, 26, 26, 1948, H - 52, R + 4); c.stroke(); c.lineWidth = 3; outline(c, 42, 42, 1916, H - 84, R + 6); c.stroke();
  // the stub and its tear line
  const sx = 420; c.fillStyle = INKW; for (let i = 0; i < 17; i++) { c.beginPath(); c.arc(sx, 34 + (i * (H - 68)) / 16, 9.5, 0, 7); c.fill(); }
  c.save(); c.translate(236, H / 2); c.rotate(-Math.PI / 2); fit(c, "ADMIT", 0, -22, 190, H - 170, { color: INKW, w: 900 }); fit(c, "ONE", 0, 138, 200, H - 170, { color: INKW, w: 900 }); c.restore();
  const cx = (sx + 1946) / 2, W = 1420; fit(c, "AVENGERS:", cx, 250, 262, W, { color: INKW, w: 900, track: 0.01 }); fit(c, "ENDGAME", cx, 462, 262, W, { color: INKW, w: 900, track: 0.03 });
  c.fillStyle = INKW; c.fillRect(sx + 70, 506, 1386, 5); fit(c, "2019", sx + 74, 607, 112, 400, { color: INKW, w: 900, align: "left", track: 0.04 }); fit(c, "ADMIT ONE", sx + 74 + 1382, 607, 112, 800, { color: INKW, w: 900, align: "right", track: 0.03 });
  for (const q of [-34, 0, 34]) { c.save(); c.translate(sx + 610 + q, 567); c.rotate(Math.PI / 4); c.fillRect(-8, -8, 16, 16); c.restore(); }
  c.restore(); };
/** the web's repeat: one ticket on the cream roll with its perforated gutters (cell CW × CH) */
export const webT = () => canvasTex("f50_web", 2048, 689, (c, W, H) => { c.fillStyle = PAPER; c.fillRect(0, 0, W, H); fibres(c, W, H, 700, 3, 1.4); const mx = ((CW - TW) / 2 / CW) * W, my = ((CH - THt) / 2 / CH) * H; press(c, W, H, (x) => drawTicket(x, mx, my, W - 2 * mx, H - 2 * my), { seed: 5, k: 1.2, grain: 0.35 });
  c.fillStyle = "rgba(70,40,20,.75)"; for (let i = 0; i < 74; i++) { c.beginPath(); c.arc(((i + 0.5) / 74) * W, H - 3, 3.4, 0, 7); c.fill(); c.beginPath(); c.arc(((i + 0.5) / 74) * W, 1, 3.4, 0, 7); c.fill(); } for (let i = 0; i < 26; i++) for (const x of [1, W - 2]) { c.beginPath(); c.arc(x, ((i + 0.5) / 26) * H, 3.4, 0, 7); c.fill(); } });
/** the cut ticket's face (3 : 1) */
export const faceT = () => canvasTex("f50_face", 2048, 683, (c, W, H) => { c.fillStyle = PAPER; c.fillRect(0, 0, W, H); press(c, W, H, (x) => drawTicket(x, 0, 0, W, H, true), { seed: 9, k: 1.2, grain: 0.35 }); });
/** a pack's edge: three hundred sheets, cream with red showing where the print bleeds off */
export const edgeT = () => canvasTex("f50_edge", 1024, 1024, (c, W, H) => { c.fillStyle = "#F0E3C8"; c.fillRect(0, 0, W, H); for (let i = 0; i < 128; i++) { const y = i * 8, a = rnd(i * 3.3), b = rnd(i * 7.7 + 2); c.fillStyle = `rgb(${234 + 18 * a},${218 + 20 * a},${188 + 24 * a})`; c.fillRect(0, y, W, 8); c.fillStyle = `rgba(178,44,30,${b > 0.35 ? 0.42 + 0.35 * b : 0.12})`; c.fillRect(0, y, W, 1.6); c.fillStyle = `rgba(90,54,30,${0.12 + 0.2 * a})`; c.fillRect(0, y + 6.6, W, 1.4); } for (let i = 0; i < 17; i++) { const y = rnd(i * 5.1 + 9) * H; c.fillStyle = `rgba(${i % 3 ? "150,52,34" : "96,66,40"},${0.16 + 0.26 * rnd(i * 2.3)})`; c.fillRect(0, y, W, 10 + 30 * rnd(i * 9.7)); } });
export const faceM = (side = THREE.FrontSide) => once("faceM" + side, () => new THREE.MeshStandardMaterial({ map: faceT(), roughness: 0.62, metalness: 0, envMap: envShop(), envMapIntensity: 0.28, side }));
/** the outline as a THREE.Shape, centred, in metres */
export const ticketShape = (w = TW, h = THt, r = 0.0061, n = 6) => { const s = new THREE.Shape(), a = w / 2, b = h / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); const arc = (cx, cy, a0) => { for (let i = 1; i <= n; i++) { const t = a0 - (i / n) * (Math.PI / 2); s.lineTo(cx + r * Math.cos(t), cy + r * Math.sin(t)); } }; arc(a, -b, Math.PI); s.lineTo(a, b - r); arc(a, b, -Math.PI / 2); s.lineTo(-a + r, b); arc(-a, b, 0); s.lineTo(-a, -b + r); arc(-a, -b, Math.PI / 2); return s; };
