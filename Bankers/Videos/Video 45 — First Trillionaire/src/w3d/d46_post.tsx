// @ts-nocheck
// ★ V45 v5 builder D — POST: THE PHONE IN HIS HAND AT THE WINDOW CORNER (REBUILD48 "POST 868–1001").
//   A real modern phone (thin aluminium frame, rounded glass front and back, the camera bump) held in his right hand (d46_manpose.js
//   solveStand46: hands.js phoneHold, hand-checked). The screen: dark until "twenty-fourth," — then the lock screen with JUL 24 / 2026
//   big; on "posted" the social app's post slides up: the X mark in the bar, a plain avatar circle (no face), the name line ELON MUSK,
//   the post "(Former) / Trillionaire" as big as the screen allows, the date line JUL 24, 2026. The screen's glow lights his hand; the
//   city's lights lie faintly on the glass. Beside him, a brass floor lamp with a linen drum shade (the warm practical of the corner).
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { smoother, rnd, canvasTex } from "./kit";
import { BODY } from "./fonts3d";
import { useFace, Face, txt, rrect, width, C as SC } from "./s46_screens";
import { T46 } from "./d46_lay";
import { brushed46 } from "./d46_tex";
import { pbr } from "./d46_pbr";
import { ShadeLayer } from "./b_shade41";
import { PHONE_IN_HAND46 } from "./d46_manpose";

const PW = 1024, PH = 2220;
const q = (v, n = 100) => Math.round(v * n) / n;
const postState = (f) => {
  const t = T46();
  return { on: q(smoother((f - t.jul24) / 6)), card: q(smoother((f - t.posted) / 8)) };
};
// ★ v6 (Timur: "when he goes into the Twitter app it must actually look like the Twitter app"): the X app for iOS in dark mode, drawn
//   at real proportions (430 pt wide → 1024 px, k = 2.38 px/pt): the status bar (time, signal, Wi-Fi, battery) round the Dynamic Island,
//   the post-detail nav bar (back arrow, "Post"), the author row (a generic dark default avatar, NOT a photo; "Elon Musk", the blue
//   verified badge, @elonmusk, the overflow dots), the post text exactly "(Former) Trillionaire", the date line "Jul 24, 2026" (no time:
//   FACTCHECK gives none), the action row (reply, repost, like, bookmark, share — icons only, no counts), the pinned reply bar and the tab
//   bar (home, search, communities, notifications, messages). Colours: #000 ground, #E7E9EA text, #71767B secondary, #2F3336 rules,
//   #1D9BF0 blue. Face: Figtree (the project's sans, close to Chirp).
const K = PW / 430;
const XT = "#E7E9EA", XS = "#71767B", XR = "#2F3336", XB = "#1D9BF0";
const line = (c, pts, lw, col) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
const statusBar = (c, w, fg) => {
  // the Dynamic Island
  c.fillStyle = "#000"; rrect(c, w / 2 - 63 * K, 11 * K, 126 * K, 37 * K, 18.5 * K); c.fill();
  txt(c, "9:41", 80 * K, 37 * K, { px: 17 * K, wt: 700, color: fg, align: "center" });
  // signal (four bars), Wi-Fi (three arcs), battery
  const sx = 304 * K, by = 34 * K;
  for (let i = 0; i < 4; i++) { c.fillStyle = fg; rrect(c, sx + i * 5.2 * K, by - (4 + i * 2.6) * K, 3.4 * K, (4 + i * 2.6) * K, 0.9 * K); c.fill(); }
  const wx = 338 * K, wy = 34.5 * K;
  c.fillStyle = fg; c.beginPath(); c.moveTo(wx, wy); c.arc(wx, wy, 3.1 * K, -Math.PI * 0.75, -Math.PI * 0.25); c.closePath(); c.fill();
  for (const r of [6.6, 10.2]) { c.strokeStyle = fg; c.lineWidth = 2.1 * K; c.lineCap = "round"; c.beginPath(); c.arc(wx, wy, r * K, -Math.PI * 0.75, -Math.PI * 0.25); c.stroke(); }
  const bx = 356 * K, bh = 12.5 * K, bw = 25 * K, byy = 23.2 * K;
  c.strokeStyle = fg; c.globalAlpha = 0.45; c.lineWidth = 1.1 * K; rrect(c, bx, byy, bw, bh, 3.8 * K); c.stroke(); c.globalAlpha = 1;
  c.fillStyle = fg; rrect(c, bx + 2 * K, byy + 2 * K, (bw - 4 * K) * 0.8, bh - 4 * K, 2.2 * K); c.fill();
  c.globalAlpha = 0.45; rrect(c, bx + bw + 1.2 * K, byy + 4.2 * K, 1.6 * K, 4.2 * K, 0.8 * K); c.fill(); c.globalAlpha = 1;
};
const homeBar = (c, w, h, col) => { c.fillStyle = col; rrect(c, w / 2 - 67 * K, h - 13 * K, 134 * K, 5 * K, 2.5 * K); c.fill(); };
// the default avatar: a dark disc with the head-and-shoulders silhouette (no photo, no likeness)
const avatar = (c, cx, cy, r) => {
  c.save(); c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.clip();
  c.fillStyle = "#2B3036"; c.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  c.fillStyle = "#5C646D"; c.beginPath(); c.arc(cx, cy - r * 0.18, r * 0.36, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(cx, cy + r * 0.86, r * 0.7, r * 0.52, 0, 0, Math.PI * 2); c.fill();
  c.restore();
};
// the verified badge: a scalloped blue rosette with a white tick
const badge = (c, cx, cy, R) => {
  c.fillStyle = XB; c.beginPath();
  for (let i = 0; i <= 96; i++) { const a = (i / 96) * Math.PI * 2, r = R * (1 + 0.085 * Math.cos(8 * a)); const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a); i ? c.lineTo(x, y) : c.moveTo(x, y); }
  c.closePath(); c.fill();
  line(c, [[cx - R * 0.42, cy + R * 0.02], [cx - R * 0.1, cy + R * 0.34], [cx + R * 0.45, cy - R * 0.3]], R * 0.2, "#FFFFFF");
};
// the action icons (22 pt boxes), outline style, X's own shapes
const icon = (c, k, cx, cy, s, col) => {
  const lw = 1.75 * K, h = s / 2;
  c.strokeStyle = col; c.fillStyle = col; c.lineWidth = lw; c.lineCap = "round"; c.lineJoin = "round";
  if (k === "reply") {   // a speech bubble with a small tail at the lower left
    c.beginPath(); c.moveTo(cx - h * 0.55, cy + h * 0.55); c.lineTo(cx - h * 0.55, cy + h * 0.95); c.lineTo(cx - h * 0.1, cy + h * 0.55);
    c.lineTo(cx + h * 0.35, cy + h * 0.55); c.arcTo(cx + h * 0.95, cy + h * 0.55, cx + h * 0.95, cy - h * 0.1, h * 0.55); c.arcTo(cx + h * 0.95, cy - h * 0.7, cx + h * 0.2, cy - h * 0.7, h * 0.55);
    c.lineTo(cx - h * 0.3, cy - h * 0.7); c.arcTo(cx - h * 0.95, cy - h * 0.7, cx - h * 0.95, cy - h * 0.05, h * 0.6); c.arcTo(cx - h * 0.95, cy + h * 0.55, cx - h * 0.55, cy + h * 0.55, h * 0.45); c.stroke();
  } else if (k === "repost") {
    line(c, [[cx - h * 0.62, cy + h * 0.35], [cx - h * 0.62, cy - h * 0.45], [cx + h * 0.2, cy - h * 0.45]], lw, col);
    line(c, [[cx - h * 0.95, cy - h * 0.0], [cx - h * 0.62, cy + h * 0.35], [cx - h * 0.29, cy - h * 0.0]], lw, col);
    line(c, [[cx + h * 0.62, cy - h * 0.35], [cx + h * 0.62, cy + h * 0.45], [cx - h * 0.2, cy + h * 0.45]], lw, col);
    line(c, [[cx + h * 0.95, cy + h * 0.0], [cx + h * 0.62, cy - h * 0.35], [cx + h * 0.29, cy + h * 0.0]], lw, col);
  } else if (k === "like") {
    c.beginPath(); c.moveTo(cx, cy + h * 0.8);
    c.bezierCurveTo(cx - h * 1.25, cy + h * 0.0, cx - h * 0.85, cy - h * 1.05, cx, cy - h * 0.42);
    c.bezierCurveTo(cx + h * 0.85, cy - h * 1.05, cx + h * 1.25, cy + h * 0.0, cx, cy + h * 0.8); c.stroke();
  } else if (k === "bookmark") {
    c.beginPath(); c.moveTo(cx - h * 0.62, cy + h * 0.9); c.lineTo(cx - h * 0.62, cy - h * 0.62); c.arcTo(cx - h * 0.62, cy - h * 0.9, cx - h * 0.3, cy - h * 0.9, h * 0.28);
    c.lineTo(cx + h * 0.34, cy - h * 0.9); c.arcTo(cx + h * 0.62, cy - h * 0.9, cx + h * 0.62, cy - h * 0.6, h * 0.28); c.lineTo(cx + h * 0.62, cy + h * 0.9); c.lineTo(cx, cy + h * 0.45); c.closePath(); c.stroke();
  } else if (k === "share") {
    line(c, [[cx, cy + h * 0.25], [cx, cy - h * 0.9]], lw, col); line(c, [[cx - h * 0.42, cy - h * 0.5], [cx, cy - h * 0.92], [cx + h * 0.42, cy - h * 0.5]], lw, col);
    line(c, [[cx - h * 0.85, cy + h * 0.05], [cx - h * 0.85, cy + h * 0.85], [cx + h * 0.85, cy + h * 0.85], [cx + h * 0.85, cy + h * 0.05]], lw, col);
  } else if (k === "home") {   // filled (the selected tab)
    c.beginPath(); c.moveTo(cx, cy - h * 0.95); c.lineTo(cx + h * 0.95, cy - h * 0.12); c.lineTo(cx + h * 0.7, cy - h * 0.12); c.lineTo(cx + h * 0.7, cy + h * 0.9);
    c.lineTo(cx + h * 0.2, cy + h * 0.9); c.lineTo(cx + h * 0.2, cy + h * 0.3); c.lineTo(cx - h * 0.2, cy + h * 0.3); c.lineTo(cx - h * 0.2, cy + h * 0.9);
    c.lineTo(cx - h * 0.7, cy + h * 0.9); c.lineTo(cx - h * 0.7, cy - h * 0.12); c.lineTo(cx - h * 0.95, cy - h * 0.12); c.closePath(); c.fill();
  } else if (k === "search") {
    c.lineWidth = lw * 1.15; c.beginPath(); c.arc(cx - h * 0.12, cy - h * 0.12, h * 0.62, 0, Math.PI * 2); c.stroke();
    line(c, [[cx + h * 0.33, cy + h * 0.33], [cx + h * 0.9, cy + h * 0.9]], lw * 1.15, col);
  } else if (k === "people") {
    c.beginPath(); c.arc(cx - h * 0.25, cy - h * 0.35, h * 0.35, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.arc(cx - h * 0.25, cy + h * 0.85, h * 0.68, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
    c.beginPath(); c.arc(cx + h * 0.48, cy - h * 0.28, h * 0.26, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.arc(cx + h * 0.55, cy + h * 0.75, h * 0.5, Math.PI * 1.25, Math.PI * 1.92); c.stroke();
  } else if (k === "bell") {
    c.beginPath(); c.moveTo(cx - h * 0.78, cy + h * 0.5); c.quadraticCurveTo(cx - h * 0.55, cy + h * 0.25, cx - h * 0.55, cy - h * 0.15);
    c.quadraticCurveTo(cx - h * 0.55, cy - h * 0.82, cx, cy - h * 0.82); c.quadraticCurveTo(cx + h * 0.55, cy - h * 0.82, cx + h * 0.55, cy - h * 0.15);
    c.quadraticCurveTo(cx + h * 0.55, cy + h * 0.25, cx + h * 0.78, cy + h * 0.5); c.closePath(); c.stroke();
    c.beginPath(); c.arc(cx, cy + h * 0.62, h * 0.22, 0.15, Math.PI - 0.15); c.stroke();
  } else if (k === "mail") {
    c.beginPath(); rrect(c, cx - h * 0.9, cy - h * 0.65, h * 1.8, h * 1.3, h * 0.18); c.stroke();
    line(c, [[cx - h * 0.85, cy - h * 0.55], [cx, cy + h * 0.08], [cx + h * 0.85, cy - h * 0.55]], lw, col);
  } else if (k === "back") {
    line(c, [[cx + h * 0.85, cy], [cx - h * 0.85, cy]], lw * 1.2, col); line(c, [[cx - h * 0.2, cy - h * 0.65], [cx - h * 0.85, cy], [cx - h * 0.2, cy + h * 0.65]], lw * 1.2, col);
  } else if (k === "dots") {
    for (const dx of [-0.55, 0, 0.55]) { c.beginPath(); c.arc(cx + dx * h, cy, h * 0.13, 0, Math.PI * 2); c.fill(); }
  }
};
const drawLock = (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#163E78"); g.addColorStop(0.55, "#0A2654"); g.addColorStop(1, "#040F26");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  const r = c.createRadialGradient(w * 0.7, h * 0.72, 40, w * 0.7, h * 0.72, h * 0.55); r.addColorStop(0, "rgba(90,150,235,0.28)"); r.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = r; c.fillRect(0, 0, w, h);
  statusBar(c, w, "#FFFFFF");
  txt(c, "Friday, July 24", w / 2, 140 * K, { px: 22 * K, wt: 600, color: "#E6EEFA", align: "center" });
  txt(c, "9:41", w / 2, 238 * K, { px: 104 * K, wt: 700, color: "#FFFFFF", align: "center" });
  // the two lock-screen buttons (torch, camera)
  for (const x of [64 * K, w - 64 * K]) { c.fillStyle = "rgba(20,30,50,0.55)"; c.beginPath(); c.arc(x, h - 82 * K, 25 * K, 0, Math.PI * 2); c.fill(); }
  c.strokeStyle = "#FFFFFF"; c.lineWidth = 1.8 * K;
  { const x = 64 * K, y = h - 82 * K; c.beginPath(); rrect(c, x - 5 * K, y - 9 * K, 10 * K, 18 * K, 2 * K); c.stroke(); }
  { const x = w - 64 * K, y = h - 82 * K; c.beginPath(); rrect(c, x - 11 * K, y - 7 * K, 22 * K, 15 * K, 3 * K); c.stroke(); c.beginPath(); c.arc(x, y + 0.5 * K, 4.2 * K, 0, Math.PI * 2); c.stroke(); }
  homeBar(c, w, h, "rgba(255,255,255,0.9)");
};
const drawApp = (c, w, h) => {
  c.fillStyle = "#000000"; c.fillRect(0, 0, w, h);
  statusBar(c, w, "#FFFFFF");
  // the nav bar
  icon(c, "back", 30 * K, 76 * K, 20 * K, XT);
  txt(c, "Post", w / 2, 83 * K, { px: 17 * K, wt: 700, color: XT, align: "center" });
  c.fillStyle = XR; c.fillRect(0, 103 * K, w, 0.7 * K);
  // the author row
  const top = 115 * K, L = 16 * K;
  avatar(c, L + 20 * K, top + 20 * K, 20 * K);
  const nx = L + 52 * K;
  const nw = txt(c, "Elon Musk", nx, top + 16 * K, { px: 15.5 * K, wt: 700, color: XT });
  badge(c, nx + nw + 11 * K, top + 10.5 * K, 8.2 * K);
  txt(c, "@elonmusk", nx, top + 36 * K, { px: 15 * K, wt: 500, color: XS });
  icon(c, "dots", w - L - 10 * K, top + 10 * K, 18 * K, XS);
  // the post (exact words), the date line
  const ty = top + 52 * K;
  txt(c, "(Former) Trillionaire", L, ty + 22 * K, { px: 23 * K, wt: 500, color: XT });
  txt(c, "Jul 24, 2026", L, ty + 56 * K, { px: 15 * K, wt: 500, color: XS });
  c.fillStyle = XR; c.fillRect(L, ty + 74 * K, w - 2 * L, 0.7 * K);
  const ay = ty + 98 * K;
  ["reply", "repost", "like", "bookmark", "share"].forEach((k, i) => icon(c, k, L + 11 * K + i * ((w - 2 * L - 22 * K) / 4), ay, 21 * K, XS));
  c.fillStyle = XR; c.fillRect(0, ay + 24 * K, w, 0.7 * K);
  // the pinned reply bar, the tab bar, the home indicator
  const rb = h - 128 * K;
  c.fillStyle = XR; c.fillRect(0, rb, w, 0.7 * K);
  avatar(c, L + 15 * K, rb + 24 * K, 15 * K);
  txt(c, "Post your reply", L + 42 * K, rb + 30 * K, { px: 16 * K, wt: 500, color: XS });
  const tb = h - 82 * K;
  c.fillStyle = XR; c.fillRect(0, tb, w, 0.7 * K);
  ["home", "search", "people", "bell", "mail"].forEach((k, i) => icon(c, k, w * (0.1 + i * 0.2), tb + 25 * K, 24 * K, k === "home" ? XT : XT));
  homeBar(c, w, h, "rgba(255,255,255,0.92)");
};
const drawPost = (c, s) => {
  const w = PW, h = PH;
  c.fillStyle = "#000000"; c.fillRect(0, 0, w, h);
  if (s.on > 0) {
    c.save(); c.globalAlpha = s.on * (1 - s.card); drawLock(c, w, h); c.restore();
    if (s.card > 0) {   // the app opens: it rises from the bottom as the lock screen goes (iOS's own slide)
      c.save(); c.globalAlpha = s.on * Math.min(1, s.card * 1.6); c.translate(0, (1 - s.card) * 220); drawApp(c, w, h); c.restore();
    }
  }
  // the display's rounded corners
  c.save(); c.fillStyle = "#000000"; c.beginPath(); c.rect(0, 0, w, h);
  { const x = 0, y = 0, ww = w, hh = h, r = 55 * K; c.moveTo(x + r, y); c.arcTo(x + ww, y, x + ww, y + hh, r); c.arcTo(x + ww, y + hh, x, y + hh, r); c.arcTo(x, y + hh, x, y, r); c.arcTo(x, y, x + ww, y, r); c.closePath(); }
  c.fill("evenodd"); c.restore();
};
export const PostFace46 = ({ f, w, h }) => {
  const s = postState(f);
  const m = useFace("d46post", PW, PH, JSON.stringify(s), (c) => drawPost(c, s), 1, true);
  return <Face w={w} h={h} m={m} />;
};

// ★ v6 (Timur: "blue and red spots on the phone"): they were this layer's painted city-light dots (warm and cool discs, additive). Gone.
//   What is left is what real cover glass shows at night: one broad soft sheen across a corner, very faint, and nothing else.
const sheenTex = () => canvasTex("d46_phone_sheen2", 256, 512, (c, w, h) => {
  c.fillStyle = "#000"; c.fillRect(0, 0, w, h);
  const s = c.createLinearGradient(0, 0, w, h * 0.55);
  s.addColorStop(0, "rgba(0,0,0,0)"); s.addColorStop(0.38, "rgba(0,0,0,0)"); s.addColorStop(0.5, "rgba(150,165,185,0.55)"); s.addColorStop(0.66, "rgba(0,0,0,0)");
  c.fillStyle = s; c.fillRect(0, 0, w, h);
});
// a rounded-rectangle shape (w × l, corner r) centred on the origin
const rrShape = (w, l, r) => {
  const s = new THREE.Shape();
  s.moveTo(-w / 2 + r, -l / 2); s.lineTo(w / 2 - r, -l / 2); s.quadraticCurveTo(w / 2, -l / 2, w / 2, -l / 2 + r);
  s.lineTo(w / 2, l / 2 - r); s.quadraticCurveTo(w / 2, l / 2, w / 2 - r, l / 2); s.lineTo(-w / 2 + r, l / 2);
  s.quadraticCurveTo(-w / 2, l / 2, -w / 2, l / 2 - r); s.lineTo(-w / 2, -l / 2 + r); s.quadraticCurveTo(-w / 2, -l / 2, -w / 2 + r, -l / 2);
  return s;
};

/** the phone in his right hand: placed by the solved stand pose (pf = { C, q } desk-local). ★ v6: a real modern phone — a polished
 *  titanium band (rounded sides, a chamfered lip front and back, antenna breaks, the action button and volume keys on the left, the
 *  side key on the right, the USB-C port and speaker holes at the bottom), a thin black border under flat cover glass, the display
 *  inset with its own rounded corners, frosted glass back with the three-lens camera plateau (ringed lenses, flash). */
export const PhoneInHand46 = ({ f, pf }) => {
  const t = T46();
  const G = useMemo(() => {
    const P = PHONE_IN_HAND46, r = 0.0112, w = P.w, l = P.l, T = P.t;
    // the band: the rounded slab with a generous bevel (its sides are the metal band)
    const band = new THREE.ExtrudeGeometry(rrShape(w - 0.0016, l - 0.0016, r - 0.0008), { depth: T - 0.0016, bevelEnabled: true, bevelThickness: 0.0008, bevelSize: 0.0008, bevelSegments: 5, curveSegments: 28 });
    band.translate(0, 0, -(T - 0.0016) / 2);
    // the cover glass: a thin slab 0.35 mm proud of the band's lip, inset 0.55 mm (the polished lip shows round it)
    const cover = new THREE.ExtrudeGeometry(rrShape(w - 0.0011, l - 0.0011, r - 0.0006), { depth: 0.0003, bevelEnabled: true, bevelThickness: 0.0002, bevelSize: 0.0002, bevelSegments: 2, curveSegments: 28 });
    cover.translate(0, 0, T / 2 - 0.0001);
    const back = cover.clone().translate(0, 0, -T - 0.0002);
    // antenna breaks: thin dark strips across the band near each corner
    const ant = [];
    for (const sy of [-1, 1]) for (const sx of [-1, 1]) ant.push(new THREE.BoxGeometry(0.0009, 0.0011, T * 0.9).translate(sx * (w / 2 - 0.0002), sy * (l / 2 - 0.016), 0));
    for (const sy of [-1, 1]) ant.push(new THREE.BoxGeometry(0.0011, 0.0009, T * 0.9).translate(sy * 0.018, sy * (l / 2 - 0.0002), 0));
    const breaks = mergeGeometries(ant);
    // keys: left = the action button, volume up, volume down; right = the side key
    const key = (len, y, side) => new RoundedBoxGeometry(0.0011, len, 0.0032, 2, 0.0005).translate(side * (w / 2 + 0.0004), y, 0);
    const keys = mergeGeometries([key(0.0075, 0.047, -1), key(0.0135, 0.028, -1), key(0.0135, 0.010, -1), key(0.019, 0.022, 1)]);
    // the bottom edge: USB-C port and the speaker / microphone holes (dark)
    const holes = [new RoundedBoxGeometry(0.0086, 0.0012, 0.0026, 2, 0.0011).translate(0, -l / 2 - 0.0001, 0)];
    for (let i = 0; i < 6; i++) for (const sx of [-1, 1]) holes.push(new THREE.CylinderGeometry(0.00045, 0.00045, 0.001, 10).translate(sx * (0.009 + i * 0.0021), -l / 2 + 0.0002, 0));
    const ports = mergeGeometries(holes.map((g) => (g.index ? g.toNonIndexed() : g)));
    // the camera plateau on the back with three ringed lenses and the flash
    const plat = new RoundedBoxGeometry(0.035, 0.036, 0.0016, 3, 0.0078).translate(-w / 2 + 0.0215, l / 2 - 0.0215, -T / 2 - 0.0009);
    const lp = [[-0.0085, 0.0085], [-0.0085, -0.0085], [0.0085, 0.0]];
    const rings = mergeGeometries(lp.map(([a, b]) => new THREE.CylinderGeometry(0.0067, 0.0067, 0.0016, 40).rotateX(Math.PI / 2).translate(-w / 2 + 0.0215 + a, l / 2 - 0.0215 + b, -T / 2 - 0.0022)));
    const lenses = mergeGeometries(lp.map(([a, b]) => new THREE.CylinderGeometry(0.0052, 0.0052, 0.0006, 40).rotateX(Math.PI / 2).translate(-w / 2 + 0.0215 + a, l / 2 - 0.0215 + b, -T / 2 - 0.0028)));
    const flash = new THREE.CylinderGeometry(0.0022, 0.0022, 0.0004, 24).rotateX(Math.PI / 2).translate(-w / 2 + 0.0215 + 0.0085, l / 2 - 0.0215 + 0.0105, -T / 2 - 0.0018);
    // the display: inset 1.45 mm each side from the band (the black border), its own rounded corners drawn in the face
    const SW = w - 0.0029 - 0.0012, SL = l - 0.0029 - 0.0012;
    return { band, cover, back, breaks, keys, ports, plat, rings, lenses, flash, SW, SL };
  }, []);
  const M = useMemo(() => {
    const br = brushed46(); const bt = br.clone(); bt.source = br.source; bt.wrapS = bt.wrapT = THREE.RepeatWrapping; bt.repeat.set(1, 6); bt.needsUpdate = true;
    return {
      ti: new THREE.MeshPhysicalMaterial({ map: bt, color: "#9AA0A8", roughness: 0.22, metalness: 0.95, clearcoat: 0.3, clearcoatRoughness: 0.15, envMapIntensity: 1.1 }),
      black: new THREE.MeshPhysicalMaterial({ color: "#050506", roughness: 0.2, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.04 }),
      // the cover glass over the face: clear, only its reflections show (no colour of its own)
      cover: new THREE.MeshPhysicalMaterial({ color: "#000000", roughness: 0.04, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: 0.12, depthWrite: false, envMapIntensity: 0.6 }),
      backGlass: new THREE.MeshPhysicalMaterial({ color: "#3A3F46", roughness: 0.55, metalness: 0.1, clearcoat: 0.5, clearcoatRoughness: 0.4 }),
      plastic: new THREE.MeshStandardMaterial({ color: "#2A2D31", roughness: 0.6 }),
      hole: new THREE.MeshBasicMaterial({ color: "#020202" }),
      lens: new THREE.MeshPhysicalMaterial({ color: "#07080B", roughness: 0.03, clearcoat: 1, metalness: 0.2 }),
      flash: new THREE.MeshStandardMaterial({ color: "#D9D2BE", roughness: 0.4 }),
      sheen: new THREE.MeshBasicMaterial({ map: sheenTex(), transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }),
    };
  }, []);
  const on = smoother((f - t.jul24) / 6);
  const T = PHONE_IN_HAND46.t;
  return (
    <group position={pf.C} quaternion={pf.q}>
      <mesh geometry={G.band} material={[M.black, M.ti]} />
      <mesh geometry={G.back} material={[M.backGlass, M.backGlass]} />
      <mesh geometry={G.breaks} material={M.plastic} />
      <mesh geometry={G.keys} material={M.ti} />
      <mesh geometry={G.ports} material={M.hole} />
      <mesh geometry={G.plat} material={M.backGlass} />
      <mesh geometry={G.rings} material={M.ti} />
      <mesh geometry={G.lenses} material={M.lens} />
      <mesh geometry={G.flash} material={M.flash} />
      <group position={[0, 0, T / 2 + 0.00012]}>
        <PostFace46 f={f} w={G.SW} h={G.SL} />
      </group>
      <mesh material={M.sheen} position={[0, 0, T / 2 + 0.0006]} renderOrder={4} userData={{ noShadow: true }}><planeGeometry args={[G.SW, G.SL]} /></mesh>
      {/* the screen's glow on his hand and shirt (it comes up with the screen) */}
      <pointLight position={[0, 0.0, 0.05]} intensity={0.35 * on} distance={0.45} decay={2} color="#A9C8FF" />
    </group>
  );
};

/** the corner's warm practical: a brass floor lamp with a linen drum shade, standing left of him by the glass */
export const FloorLamp46 = ({ x = 4.35, z = -0.62 }) => {
  const M = useMemo(() => ({
    brass: new THREE.MeshStandardMaterial({ color: "#C49A52", roughness: 0.26, metalness: 0.92 }),
    shade: pbr("Fabric030", [2.2, 0.7], { color: "#F2E2C2", env: 0.3, extra: { side: THREE.DoubleSide, emissive: new THREE.Color("#FFB866"), emissiveIntensity: 0.55 } }),
    bulb: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.55, 1.0) }),
  }), []);
  const H = 1.52;
  return (
    <group position={[x, 0, z]}>
      <mesh material={M.brass} position={[0, 0.012, 0]}><cylinderGeometry args={[0.15, 0.16, 0.024, 64]} /></mesh>
      <mesh material={M.brass} position={[0, H / 2, 0]}><cylinderGeometry args={[0.011, 0.011, H, 32]} /></mesh>
      <mesh material={M.brass} position={[0, 0.6, 0]}><torusGeometry args={[0.014, 0.004, 12, 32]} /></mesh>
      <mesh material={M.shade} position={[0, H + 0.08, 0]}><cylinderGeometry args={[0.19, 0.21, 0.3, 72, 1, true]} /></mesh>
      <mesh material={M.bulb} position={[0, H + 0.06, 0]} userData={{ noShadow: true }}><sphereGeometry args={[0.04, 24, 16]} /></mesh>
      <pointLight position={[0, H + 0.02, 0]} intensity={1.6} distance={3.2} decay={2} color="#FFC688" />
      <ShadeLayer build={(s) => s.floor("blob", [0, 0.003, 0], 0.5, 0.5, 0, 0.6)} />
    </group>
  );
};
