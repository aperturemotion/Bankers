// @ts-nocheck
// ★ V40 builder A — THE READER (hook, Timur 2026-11-30: "make Ronald Wayne sit near the tree in Newton's pose … reading the book … really
//   detailed and really realistic … the apple should bounce off his head first"). A GENERIC CG man of about forty in 1970s clothes — NOT a
//   likeness of Ronald Wayne or anyone real: his face is generic and stays turned down into the book (no face close-up anywhere).
//   Built like V38's couple (i_couple.tsx; helpers in a_rkit.ts): ONE skinned skeleton (pelvis → thighs → shins → feet; spine → chest →
//   neck → head; chest → upper arms → forearms → hands) driving merged skinned meshes, one per material, so the slacks bend through the
//   knees and the sleeves through the elbows without seams.
//   He wears: a pale-blue open-collar shirt (its collar points spread over a V-neck cardigan, its cuffs showing at the wrists), a knit
//   cardigan (ribbed placket, five buttons, patch pockets, rib hem and cuffs), grey slacks with a pressed crease, brown leather lace-ups
//   (soles, heels, laces), a steel wristwatch on the left wrist; dark-brown 1970s hair over the ears.
//   THE POSE: the Newton pose of the 1976 logo — sitting on the grass leaning back against the trunk, the right knee drawn up, the left leg
//   out along the grass (heel down, toes up), an open hardback resting against the raised thigh, held at its lower corners (fingers behind
//   the covers, thumbs on the pages), head bowed reading.
//   THE ANIMATION: breathing (chest and shoulders, ~3.7 s), the eye-line moving along the lines (small head yaw/nod), a page turn before
//   "10%" (the right hand lifts the page's corner over, the page curls and falls), and THE HIT: the apple lands on his crown — the head dips
//   with the impact and the shoulders flinch, then he lifts his head and looks up and toward the steps (where it bounced), and his right hand
//   rises to his crown (no snaps: every move eased, overlapping).
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { SERIF } from "./fonts3d";
import { Shade } from "./a_shade";
import { PI, TAU, cl, sm, lerp, v3, AX, qa, qm, col, segD, grid, loft, se, circ, wrapA, Acc, T4, tile, pix, hn, TEX, headPt, SKIN_UV, ik2, basisQ } from "./a_rkit";

// ── the body (metres; Y up; faces +Z in its own space; +X is his LEFT) ─────────────────────────────────────────────────────────
const S = { fem: false, ankleH: 0.085, thigh: 0.44, shin: 0.43, hipX: 0.09, heel: 0.066, ball: 0.14, tip: 0.205, footW: 0.05,
  shX: 0.186, upper: 0.3, fore: 0.258, hand: 0.188, chestY: 1.27, neckY: 1.51, headY: 1.585, shY: 1.445,
  hc: [0, 0.08, 0.018], R: { rx: 0.077, ry: 0.114, rz: 0.098 } };
S.hipY = S.ankleH + S.shin + S.thigh; S.spineY = S.hipY + 0.09;
const BONES = ["hips", "spine", "chest", "neck", "head", "upL", "foL", "haL", "upR", "foR", "haR", "thL", "shL", "ftL", "thR", "shR", "ftR"];
const PARENT = [-1, 0, 1, 2, 3, 2, 5, 6, 2, 8, 9, 0, 11, 12, 0, 14, 15];
const B = Object.fromEntries(BONES.map((n, i) => [n, i]));
const bindPos = () => {
  const p = [];
  p[B.hips] = [0, S.hipY, 0]; p[B.spine] = [0, S.spineY, -0.005]; p[B.chest] = [0, S.chestY, -0.01]; p[B.neck] = [0, S.neckY, 0];
  p[B.head] = [0, S.headY, 0.01];
  for (const [s, u, f, h] of [[1, "upL", "foL", "haL"], [-1, "upR", "foR", "haR"]]) {
    p[B[u]] = [s * S.shX, S.shY, -0.01]; p[B[f]] = [s * S.shX, S.shY - S.upper, -0.01]; p[B[h]] = [s * S.shX, S.shY - S.upper - S.fore, -0.01];
  }
  for (const [s, t, k, a] of [[1, "thL", "shL", "ftL"], [-1, "thR", "shR", "ftR"]]) {
    p[B[t]] = [s * S.hipX, S.hipY, 0]; p[B[k]] = [s * S.hipX, S.hipY - S.thigh, 0]; p[B[a]] = [s * S.hipX, S.ankleH, 0];
  }
  return p;
};
const segsOf = (P) => {
  const s = [];
  const add = (b, a, t) => { s[b] = [v3(...a), v3(...t)]; };
  add(B.hips, [-S.hipX, S.hipY, 0], [S.hipX, S.hipY, 0]);
  add(B.spine, P[B.spine], P[B.chest]); add(B.chest, P[B.chest], P[B.neck]); add(B.neck, P[B.neck], P[B.head]);
  add(B.head, P[B.head], [0, S.headY + 0.2, 0.02]);
  for (const sd of ["L", "R"]) {
    add(B["up" + sd], P[B["up" + sd]], P[B["fo" + sd]]); add(B["fo" + sd], P[B["fo" + sd]], P[B["ha" + sd]]);
    const h = P[B["ha" + sd]]; add(B["ha" + sd], h, [h[0], h[1] - S.hand, h[2]]);
    add(B["th" + sd], P[B["th" + sd]], P[B["sh" + sd]]); add(B["sh" + sd], P[B["sh" + sd]], P[B["ft" + sd]]);
    const a = P[B["ft" + sd]]; add(B["ft" + sd], a, [a[0], 0.02, S.ball]);
  }
  return s;
};
// a geometry's triangles split by a predicate on their centroid (two index sets over the same vertices)
const splitGeo = (g, pred) => {
  const P = g.attributes.position, I = g.index.array, a = [], b = [];
  for (let t = 0; t < I.length; t += 3) {
    const c = v3(); for (let k = 0; k < 3; k++) c.add(v3(P.getX(I[t + k]), P.getY(I[t + k]), P.getZ(I[t + k]))); c.multiplyScalar(1 / 3);
    (pred(c) ? a : b).push(I[t], I[t + 1], I[t + 2]);
  }
  const mk = (ix) => { const h = g.clone(); h.setIndex(ix); return h; };
  return [mk(a), mk(b)];
};

const seqIdx = (g) => { if (g.index) return g; const ix = []; for (let i = 0; i < g.attributes.position.count; i++) ix.push(i); g.setIndex(ix); return g; };
// ── textures ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// the face (generic, about forty; it is never seen up close): painted in the head's (longitude, latitude) space
const faceTex = () => canvasTex("rd_face", 1024, 512, (c, w, h) => {
  const X = (lon) => (0.5 + lon / TAU) * w, Y = (lat) => (0.5 - lat / PI) * h;
  c.fillStyle = "rgb(204,160,134)"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2200; i++) { const a = rnd(i * 3 + 7); c.fillStyle = `rgba(${a > 0.5 ? "150,92,72" : "255,232,214"},${0.025 + 0.035 * rnd(i + 5)})`; c.beginPath(); c.arc(rnd(i + 1) * w, rnd(i + 2) * h, 1 + 3 * rnd(i + 3), 0, TAU); c.fill(); }
  const blob = (lon, lat, rx, ry, rgba) => { const g = c.createRadialGradient(X(lon), Y(lat), 0, X(lon), Y(lat), rx); g.addColorStop(0, rgba); g.addColorStop(1, "rgba(0,0,0,0)"); c.save(); c.translate(X(lon), Y(lat)); c.scale(1, ry / rx); c.translate(-X(lon), -Y(lat)); c.fillStyle = g; c.fillRect(X(lon) - rx, Y(lat) - rx, 2 * rx, 2 * rx); c.restore(); };
  for (const s of [-1, 1]) {
    blob(s * 0.56, -0.28, 60, 40, "rgba(196,112,100,0.22)");
    blob(s * 0.4, 0.04, 34, 16, "rgba(110,70,60,0.25)");
    // a lowered eye (he reads): the lid covers most of it
    const ex = X(s * 0.4), ey = Y(0.035), ew = 24, eh = 4.6;
    c.save(); c.beginPath(); c.ellipse(ex, ey, ew, eh, 0, 0, TAU); c.clip();
    c.fillStyle = "rgb(200,190,182)"; c.fillRect(ex - ew, ey - eh, 2 * ew, 2 * eh);
    c.fillStyle = "rgb(84,64,48)"; c.beginPath(); c.arc(ex - s * 2, ey + 3, 8, 0, TAU); c.fill();
    c.fillStyle = "rgba(120,70,56,0.75)"; c.fillRect(ex - ew, ey - eh, 2 * ew, 6);
    c.restore();
    c.strokeStyle = "rgba(60,38,28,0.85)"; c.lineWidth = 2.6; c.beginPath(); c.ellipse(ex, ey, ew, eh, 0, PI * 1.02, PI * 1.98); c.stroke();
    c.strokeStyle = "rgba(120,70,60,0.3)"; c.lineWidth = 1.5; c.beginPath(); c.ellipse(ex, ey - 5, ew * 1.05, eh * 1.6, 0, PI * 1.1, PI * 1.9); c.stroke();
    c.strokeStyle = "rgba(58,40,30,0.9)"; c.lineWidth = 10; c.lineCap = "round";
    c.beginPath(); c.moveTo(X(s * 0.2), Y(0.12)); c.quadraticCurveTo(X(s * 0.42), Y(0.16), X(s * 0.6), Y(0.11)); c.stroke();
    c.strokeStyle = "rgba(120,70,60,0.22)"; c.lineWidth = 2.5; c.beginPath(); c.moveTo(X(s * 0.15), Y(-0.36)); c.quadraticCurveTo(X(s * 0.26), Y(-0.5), X(s * 0.24), Y(-0.66)); c.stroke();
  }
  blob(0, -0.38, 22, 10, "rgba(90,50,40,0.42)");
  for (const s of [-1, 1]) { blob(s * 1.0, 0.1, 110, 160, "rgba(110,60,50,0.2)"); }
  c.fillStyle = "rgba(160,96,88,0.65)"; c.beginPath(); c.ellipse(X(0), Y(-0.6), 38, 5.5, 0, 0, TAU); c.fill();
  c.strokeStyle = "rgba(80,36,36,0.75)"; c.lineWidth = 2.2; c.beginPath(); c.moveTo(X(-0.16), Y(-0.6)); c.quadraticCurveTo(X(0), Y(-0.588), X(0.16), Y(-0.6)); c.stroke();
  // the hairline: dark roots fading into the forehead and temples (so the hair shell does not end on a hard edge)
  for (let k = 0; k < 900; k++) { const lon = (rnd(k + 300) - 0.5) * 2.4, lat = 0.5 + 0.06 * Math.cos(lon * 1.4) + rnd(k + 301) * 0.08; c.fillStyle = `rgba(58,40,30,${0.12 + 0.25 * rnd(k + 302)})`; c.fillRect(X(lon), Y(lat), 1.5, 3 + rnd(k + 303) * 5); }
  blob(0, -0.3, 80, 40, "rgba(200,110,96,0.12)"); blob(0, -0.42, 26, 14, "rgba(200,104,92,0.2)");
  for (const s of [-1, 1]) { blob(s * 1.3, 0.25, 70, 60, "rgba(90,70,80,0.12)"); blob(s * 1.45, -0.1, 40, 50, "rgba(210,110,100,0.2)"); }
  blob(0, -1.2, 200, 40, "rgba(60,50,60,0.18)");
  // a 1970s shaved jaw's shadow and sideburn roots
  c.fillStyle = "rgba(70,52,44,0.13)"; c.fillRect(X(-0.55), Y(-0.5), X(0.55) - X(-0.55), Y(-1.35) - Y(-0.5));
});
// the book's pages: the Motte translation (1729, public domain) of the Principia's "Axioms, or Laws of Motion" — real printed text, no invented quote
const LAWS = [
  ["AXIOMS, OR LAWS OF MOTION.", true],
  ["LAW I.", true],
  ["Every body continues in its state of rest, or of uniform motion in a right line, unless it is compelled to change that state by forces impressed upon it.", false],
  ["Projectiles continue in their motions, so far as they are not retarded by the resistance of the air, or impelled downwards by the force of gravity. A top, whose parts by their cohesion are perpetually drawn aside from rectilinear motions, does not cease its rotation, otherwise than as it is retarded by the air.", false],
  ["LAW II.", true],
  ["The alteration of motion is ever proportional to the motive force impressed; and is made in the direction of the right line in which that force is impressed.", false],
  ["If any force generates a motion, a double force will generate double the motion, a triple force triple the motion, whether that force be impressed altogether and at once, or gradually and successively.", false],
];
const LAWS2 = [
  ["LAW III.", true],
  ["To every action there is always opposed an equal reaction: or the mutual actions of two bodies upon each other are always equal, and directed to contrary parts.", false],
  ["Whatever draws or presses another is as much drawn or pressed by that other. If you press a stone with your finger, the finger is also pressed by the stone. If a horse draws a stone tied to a rope, the horse (if I may so say) will be equally drawn back towards the stone.", false],
  ["COROLLARY I.", true],
  ["A body by two forces conjoined will describe the diagonal of a parallelogram, in the same time that it would describe the sides, by those forces apart.", false],
  ["If a body in a given time, by the force M impressed apart in the place A, should with an uniform motion be carried from A to B; and by the force N impressed apart in the same place, should be carried from A to C; complete the parallelogram ABCD.", false],
];
const pageTex = (key, paras, folio, head) => canvasTex(key, 1024, 1536, (c, w, h) => {
  c.fillStyle = "#EFE6D2"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(120,96,60,${rnd(i + key.length) * 0.05})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 1.5, 1.5); }
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "rgba(140,110,70,0.0)"); g.addColorStop(1, "rgba(140,110,70,0.0)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "#1E1A16"; c.textBaseline = "alphabetic";
  c.font = `italic 30px ${SERIF}, Georgia, serif`; c.textAlign = "center"; c.fillText(head, w / 2, 110);
  c.font = `30px ${SERIF}, Georgia, serif`; c.fillText(String(folio), w / 2, h - 80);
  const mx = 110, lw = w - 2 * mx; let y = 200;
  for (const [t, heading] of paras) {
    if (heading) { c.font = `600 38px ${SERIF}, Georgia, serif`; c.textAlign = "center"; y += 22; c.fillText(t, w / 2, y); y += 58; continue; }
    c.font = `36px ${SERIF}, Georgia, serif`; c.textAlign = "left";
    const words = t.split(" "); let line = "", first = true;
    const flush = (last) => { const x0 = mx + (first ? 44 : 0), avail = lw - (first ? 44 : 0); const ws = line.trim().split(" ");
      if (last || ws.length < 2) c.fillText(line.trim(), x0, y);
      else { const tw = ws.reduce((a, q) => a + c.measureText(q).width, 0), gap = (avail - tw) / (ws.length - 1); let x = x0; for (const q of ws) { c.fillText(q, x, y); x += c.measureText(q).width + gap; } }
      y += 50; first = false; line = ""; };
    for (const wd of words) { const test = line + wd + " "; if (c.measureText(test.trim()).width > lw - (first ? 44 : 0) && line) flush(false); line += wd + " "; }
    if (line) flush(true);
    y += 10;
    if (y > h - 160) break;
  }
});
// the fore-edge / head of the page block: fine paper lines
const edgeTex = () => canvasTex("rd_edge", 64, 256, (c, w, h) => { c.fillStyle = "#E6DCC6"; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 2) { c.fillStyle = `rgba(110,90,60,${0.08 + rnd(x) * 0.12})`; c.fillRect(x, 0, 1, h); } });
// book cloth (a fine weave) and a gilt title on the spine side of the front board
const clothTex = () => canvasTex("rd_cloth", 256, 256, (c, w, h) => { c.fillStyle = "#2A3550"; c.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 2) { c.fillStyle = "rgba(255,255,255,0.035)"; c.fillRect(i, 0, 1, h); c.fillRect(0, i, w, 1); } for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(0,0,0,${rnd(i) * 0.1})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); } });

// ── building him ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
const COL = { shirt: "#8EA9CA", cardi: "#6F5B44", rib: "#64513C", slacks: "#55595F", sock: "#1E2028", shoe: "#4A2E1E", sole: "#1E1510", hair: "#3A2A20", btn: "#2E241C" };
const build = () => {
  const P = bindPos(), segs = segsOf(P), A = new Acc(segs);
  // ── the cardigan's body (V-neck to the 3rd button at y 1.25; below the hip its front is carried by the thighs, like the V38 jacket) ──
  const rows = [[0.86, 0.178, 0.13, 0.12], [0.85, 0.19, 0.142, 0.13], [0.9, 0.19, 0.143, 0.13], [0.97, 0.185, 0.145, 0.126], [1.05, 0.178, 0.147, 0.12],
    [1.12, 0.173, 0.146, 0.116], [1.19, 0.171, 0.14, 0.116], [1.26, 0.173, 0.13, 0.118], [1.33, 0.18, 0.12, 0.12], [1.385, 0.186, 0.11, 0.117, 2.6],
    [1.425, 0.178, 0.098, 0.103, 2.5], [1.46, 0.158, 0.086, 0.09, 2.4], [1.488, 0.125, 0.074, 0.077, 2.3], [1.507, 0.085, 0.063, 0.064], [1.518, 0.066, 0.056, 0.056]];
  const torsoDist = (p) => { const w = [[B.hips, 1], [B.spine, 1], [B.chest, 1]].map(([b, bias]) => [b, bias / Math.max(1e-6, segD(p, segs[b])) ** 4]); const t = w.reduce((a, q) => a + q[1], 0) || 1; return w.map(([b, v]) => [b, v / t]); };
  const cardW = (p) => {
    const below = cl((S.hipY + 0.02 - p.y) / 0.12), front = cl(0.35 + p.z / 0.2);
    const wT = below * below * (3 - 2 * below) * (0.2 + 0.6 * front);
    if (wT <= 0) return torsoDist(p);
    const wl = wT * cl(0.5 + p.x / 0.1), wr = wT * cl(0.5 - p.x / 0.1);
    return [[B.hips, 1 - wT], [B.thL, wl], [B.thR, wr]].filter((q) => q[1] > 1e-4);
  };
  const VY = 1.3, vHalf = (y) => (y < VY ? 0 : 0.01 + (y - VY) * 0.24);   // the V's half-width at height y
  const body = loft(rows.map(([y, w, f, b, n]) => ({ c: [0, y, 0], sec: se(w, f, b, n ?? 2.4) })), 56, { uTheta: 1.0 });
  const [vIn, vOut] = splitGeo(body, (c) => c.z > 0.03 && c.y > VY && Math.abs(c.x) < vHalf(c.y));
  A.add("knit", vOut, new THREE.Matrix4(), cardW, COL.cardi);
  A.add("shirt", vIn, T4([0, 0, -0.008]), cardW, COL.shirt);   // the shirt front inside the V, a little behind the knit
  const rowAt = (y) => { let i = 1; while (i < rows.length - 1 && rows[i][0] < y) i++; const a = rows[i - 1][0] < rows[i][0] ? rows[i - 1] : rows[i], b = rows[i]; const t = cl((y - a[0]) / Math.max(1e-6, b[0] - a[0])); return [lerp(a[1], b[1], t), lerp(a[2], b[2], t), lerp(a[4] ?? 2.4, b[4] ?? 2.4, t)]; };
  const frontZ = (x, y) => { const [w, f, n] = rowAt(y); const s = cl(Math.abs(x) / w, 0, 0.999); const th = Math.asin(s ** (n / 2)); return f * Math.cos(th) ** (2 / n); };
  const onFront = (x, y, d = 0.002) => [x, y, frontZ(x, y) + d];
  const slope = (x, y) => Math.atan2(frontZ(x + 0.01, y) - frontZ(x - 0.01, y), 0.02);
  // the ribbed placket: up each side of the V and down the front to the hem (the right over the left), the rib hem band
  for (const s of [-1, 1]) {
    const pl = []; for (let y = 0.87; y <= 1.505; y += 0.02) { const x = s * (y < VY ? 0.012 : vHalf(y)) + s * 0.012; pl.push({ c: onFront(x, y, 0.004), sec: (t) => [0.016 * Math.sin(t), 0.0055 * Math.cos(t)] }); }
    A.add("rib", loft(pl, 8), new THREE.Matrix4(), cardW, COL.rib);
  }
  A.add("rib", loft([[0.85, 0.193, 0.145, 0.133], [0.858, 0.195, 0.147, 0.135], [0.9, 0.193, 0.145, 0.133], [0.905, 0.188, 0.14, 0.128]].map(([y, w, f, b]) => ({ c: [0, y, 0], sec: se(w, f, b) })), 56), new THREE.Matrix4(), cardW, COL.rib);
  for (const y of [1.21, 1.13, 1.05, 0.97, 0.9]) A.add("btn", new THREE.CylinderGeometry(0.0085, 0.0085, 0.005, 14), T4(onFront(0, y, 0.011), [PI / 2, 0, 0]), cardW, COL.btn);
  for (const s of [-1, 1]) {   // patch pockets with a rib top
    const x = s * 0.1, y = 1.08;
    A.add("knit", new THREE.BoxGeometry(0.12, 0.12, 0.007), T4(onFront(x, y, 0.004), [0, slope(x, y), 0]), cardW, "#6A5641");
    A.add("rib", new THREE.BoxGeometry(0.124, 0.022, 0.01), T4(onFront(x, y + 0.06, 0.007), [0, slope(x, y + 0.06), 0]), cardW, COL.rib);
  }
  // the shirt's collar band round the neck and its two spread points lying over the V's top
  A.add("shirt", loft([[1.5, 0.062, 0.06], [1.532, 0.06, 0.058], [1.533, 0.054, 0.053]].map(([y, rx, rz]) => ({ c: [0, y, 0.006], sec: circ(rx, rz) })), 24), new THREE.Matrix4(), [[B.chest, 0.5], [B.neck, 1]], COL.shirt);
  for (const s of [-1, 1]) {
    const pt = new THREE.Shape(); pt.moveTo(0, 0); pt.lineTo(s * 0.062, -0.012); pt.lineTo(s * 0.03, -0.075); pt.lineTo(0, -0.02); pt.lineTo(0, 0);
    const g = new THREE.ExtrudeGeometry(pt, { depth: 0.003, bevelEnabled: false }); g.translate(0, 0, -0.0015);
    A.add("shirt", seqIdx(g),
      T4([s * 0.012, 1.528, frontZ(s * 0.03, 1.5) + 0.012], [-0.55, -s * 0.35, 0]), [[B.chest, 1], [B.neck, 0.4]], COL.shirt);
  }
  // ── sleeves (knit, rib cuff, the shirt cuff showing), hands ──
  for (const s of [1, -1]) {
    const up = s > 0 ? B.upL : B.upR, fo = s > 0 ? B.foL : B.foR, ha = s > 0 ? B.haL : B.haR;
    const sh = P[up], M = T4(sh), L = S.upper + S.fore;
    const sr = [[0.012, 0.03, 0.032], [0.0, 0.046, 0.05], [-0.02, 0.056, 0.058], [-0.05, 0.06, 0.061], [-0.1, 0.058, 0.058], [-0.17, 0.053, 0.053], [-0.25, 0.052, 0.052], [-0.3, 0.054, 0.054, -0.004], [-0.36, 0.052, 0.051], [-0.45, 0.048, 0.047], [-L + 0.05, 0.044, 0.043]];
    A.add("knit", loft(sr.map(([y, rx, rz, zo]) => ({ c: [0, y, zo ?? 0], sec: circ(rx, rz) })), 24), M, [[B.chest, 0.5], [up, 1], [fo, 1]], COL.cardi);
    // the set-in shoulder seam (a fine raised line round the armhole) and a soft drape fold under the arm
    A.add("rib", loft([...Array(25)].map((_, i) => { const ph = (i / 24) * TAU; return { c: [0.058 * Math.sin(ph), -0.014 + 0.01 * Math.cos(ph), 0.06 * Math.cos(ph)], t: [Math.cos(ph), 0, -Math.sin(ph)], f: [0, 1, 0], sec: circ(0.0022, 0.0022) }; }), 6), M, [[B.chest, 0.6], [up, 1]], COL.rib);
    A.add("rib", loft([[-L + 0.055, 0.043, 0.042], [-L + 0.05, 0.042, 0.041], [-L + 0.012, 0.039, 0.038], [-L + 0.008, 0.034, 0.033], [-L + 0.02, 0.03, 0.029]].map(([y, rx, rz]) => ({ c: [0, y, 0], sec: circ(rx, rz) })), 20), M, [[fo, 1], [ha, 0.2]], COL.rib);
    A.add("shirt", loft([[-L + 0.01, 0.036, 0.034], [-L - 0.004, 0.037, 0.035], [-L - 0.012, 0.035, 0.033], [-L - 0.013, 0.031, 0.029], [-L, 0.029, 0.027]].map(([y, rx, rz]) => ({ c: [0, y, 0], sec: circ(rx, rz) })), 18), M, [[fo, 1], [ha, 0.35]], COL.shirt);
    // the hand: palm, four fingers (lying almost straight: they hold the covers), a thumb that wraps over the page's edge
    const HM = T4(P[ha], [0, 0, 0], [s, 1, 1]);
    const palm = [[0.012, 0.025, 0.017], [-0.02, 0.032, 0.02], [-0.05, 0.041, 0.019], [-0.08, 0.044, 0.016], [-0.095, 0.043, 0.013], [-0.102, 0.035, 0.008], [-0.105, 0.0, 0.0]];
    A.add("skin", loft(palm.map(([y, wz, wx]) => ({ c: [-0.002, y, 0], sec: (th) => { const q = se(wx, wz, wz, 2.8)(th); return [q[0], q[1]]; } })), 14), HM, [[fo, 0.15], [ha, 1]], "#ffffff", SKIN_UV);
    const fl = [0.074, 0.083, 0.079, 0.062];
    [0.03, 0.01, -0.01, -0.029].forEach((fz, i) => {
      const rings = []; let p = v3(-0.003, -0.09, fz), ang = 0.02 + 0.015 * i;
      const N = 7, len = fl[i], r0 = i === 3 ? 0.0083 : 0.0095;
      for (let j = 0; j <= N; j++) {
        const t = v3(-Math.sin(ang), -Math.cos(ang), 0);
        const r = j === N ? r0 * 0.3 : lerp(r0, r0 * 0.8, j / N) * (1 + 0.06 * Math.sin((j / N) * PI * 3));   // knuckles
        rings.push({ c: [p.x, p.y, p.z], t: [t.x, t.y, t.z], sec: circ(r, r * 0.92) });
        if (j < N) { p = p.clone().addScaledVector(t, len / N); ang += 0.2 / N; }
      }
      A.add("skin", loft(rings, 8), HM, ha, "#F4DDD3", SKIN_UV, (p, n) => 0.9 + 0.1 * cl(n.y + 0.5));
      // the nail
      const tipP = rings[N - 1].c, tipT = rings[N - 1].t;
      A.add("nail", new THREE.SphereGeometry(r0 * 0.75, 8, 6), HM.clone().multiply(T4([tipP[0] + 0.006, tipP[1] + tipT[1] * 0.002, tipP[2]], [0, 0, 0], [0.35, 1.2, 0.9])), ha, "#E2B8A6");
    });
    const th = []; let tp = v3(-0.012, -0.024, 0.036), td = v3(-0.55, -0.78, 0.18).normalize();
    for (let j = 0; j <= 6; j++) {
      const r = j === 6 ? 0.0035 : lerp(0.013, 0.0098, j / 6);
      th.push({ c: [tp.x, tp.y, tp.z], t: [td.x, td.y, td.z], f: [1, 0, 0], sec: circ(r) });
      tp = tp.clone().addScaledVector(td, 0.066 / 6); td = td.clone().lerp(v3(-0.12, -0.97, -0.15), 0.25).normalize();
    }
    A.add("skin", loft(th, 8), HM, ha, "#F6E0D6", SKIN_UV);
    // the wristwatch on his left wrist: a steel case and crystal on the back of the wrist, a leather strap round it
    if (s > 0) {
      const wy = P[ha][1] + 0.028;
      A.add("strap", loft([...Array(25)].map((_, i) => { const ph = (i / 24) * TAU; return { c: [P[ha][0] + 0.031 * Math.sin(ph), wy, P[ha][2] + 0.029 * Math.cos(ph)], t: [Math.cos(ph), 0, -Math.sin(ph)], f: [0, 1, 0], sec: circ(0.0025, 0.009) }; }), 8), new THREE.Matrix4(), [[fo, 1]], "#2A1C12");
      A.add("steel", new THREE.CylinderGeometry(0.016, 0.016, 0.008, 24), T4([P[ha][0] + 0.034, wy, P[ha][2]], [0, 0, PI / 2]), fo, "#C8CCD2");
      A.add("dial", new THREE.CircleGeometry(0.0128, 24), T4([P[ha][0] + 0.0385, wy, P[ha][2]], [0, PI / 2, 0]), fo, "#ffffff");
    }
  }
  // ── slacks (pressed crease), socks, lace-up shoes ──
  for (const s of [1, -1]) {
    const th = s > 0 ? B.thL : B.thR, sh = s > 0 ? B.shL : B.shR, ft = s > 0 ? B.ftL : B.ftR;
    const M = T4(P[th]), L = S.thigh + S.shin;
    const tr = [[0.09, 0.1, 0.108, -0.006, -0.012], [0.0, 0.099, 0.103, 0, -0.01], [-0.08, 0.092, 0.095, 0.004, -0.006], [-0.18, 0.084, 0.086, 0.006, -0.003], [-0.3, 0.075, 0.077, 0.006, 0],
      [-0.4, 0.068, 0.07, 0.008, 0], [-S.thigh, 0.066, 0.068, 0.01, 0], [-S.thigh - 0.07, 0.064, 0.065, 0.006, 0], [-S.thigh - 0.19, 0.061, 0.061, 0.002, 0], [-L + 0.11, 0.06, 0.06, 0, 0],
      [-L + 0.04, 0.062, 0.063, 0.004, 0], [-L + 0.0, 0.064, 0.066, 0.008, 0], [-L + 0.012, 0.056, 0.058, 0.006, 0]];
    const crease = (rx, rz, zo, xo, y) => (t) => { const amp = cl((-y - 0.12) / 0.1); const cr = 1 + amp * (0.06 * Math.exp(-((wrapA(t) / 0.16) ** 2)) + 0.04 * Math.exp(-((wrapA(t - PI) / 0.16) ** 2)));
      // fabric folds: soft rings behind the knee and bunching at the ankle
      const knee = Math.exp(-(((y + S.thigh) / 0.05) ** 2)) * 0.05 * Math.max(0, -Math.cos(t)), ank = Math.exp(-(((y + L - 0.07) / 0.05) ** 2)) * 0.03 * (0.5 + 0.5 * Math.sin(t * 3 + 1));
      const k = cr * (1 + knee + ank);
      return [xo * s + rx * Math.sin(t) * k, zo + rz * Math.cos(t) * k]; };
    A.add("twill", loft(tr.map(([y, rx, rz, zo, xo]) => ({ c: [0, y, 0], sec: crease(rx, rz, zo, xo, y) })), 24), M, [[B.hips, 0.6], [th, 1], [sh, 1], [ft, 0.15]], COL.slacks);
    A.add("twill", loft([[-L + 0.07, 0.035], [-L + 0.02, 0.034], [-L - 0.035, 0.035]].map(([y, r]) => ({ c: [0, y, 0.004], sec: circ(r, r * 1.1) })), 12), M, [[sh, 1], [ft, 0.6]], COL.sock);
    const FM = T4(P[ft], [0, 0, 0], [s, 1, 1]);
    const bot = () => -S.ankleH;
    const shoeRows = [[-0.08, 0.018, -0.03], [-0.074, 0.034, -0.012], [-0.055, 0.041, 0.0], [-0.02, 0.044, 0.004], [0.03, 0.047, -0.008], [0.08, 0.05, -0.03], [0.13, 0.052, -0.045], [0.165, 0.049, -0.052], [0.19, 0.04, -0.058], [0.205, 0.026, -0.064], [0.213, 0.008, -0.07]];
    const upper = shoeRows.map(([z, w, top]) => { const b0 = bot() + 0.012, hh = (top - b0) / 2; return { c: [0, b0 + hh, z], t: [0, 0, 1], f: [0, 1, 0], sec: (t) => { const q = se(w, hh, hh, 4)(t); return [q[0], q[1]]; } }; });
    A.add("leather", loft(upper, 20), FM, ft, COL.shoe);
    const sole = shoeRows.map(([z, w]) => { const th2 = z < 0.0 ? 0.026 : 0.013, b0 = bot(); return { c: [0, b0 + th2 / 2, z], t: [0, 0, 1], f: [0, 1, 0], sec: (t) => { const q = se(w + 0.004, th2 / 2, th2 / 2, 5)(t); return [q[0], q[1]]; } }; });
    A.add("leather", loft(sole, 20), FM, ft, COL.sole);
    for (let j = 0; j < 5; j++) { const z = -0.005 + j * 0.022; A.add("lace", new THREE.BoxGeometry(0.032, 0.004, 0.005), FM.clone().multiply(T4([0, -0.012 - j * 0.0075 + 0.004, z], [-0.35, 0, 0])), ft, "#20150E"); }
    A.add("lace", new THREE.TorusGeometry(0.012, 0.0022, 5, 12), FM.clone().multiply(T4([0.008, -0.002, -0.018], [-0.9, 0.3, 0])), ft, "#20150E");
  }
  // ── neck, head, ears, nose, hair ──
  const NM = T4(P[B.neck]);
  A.add("skin", loft([[-0.05, 0.052, 0.055, -0.012], [0.0, 0.05, 0.054, -0.004], [0.04, 0.049, 0.053, 0.004], [0.085, 0.05, 0.054, 0.012]].map(([y, rx, rz, zo]) => ({ c: [0, y, zo], sec: circ(rx, rz) })), 16), NM, [[B.chest, 0.4], [B.neck, 1], [B.head, 0.7]], "#ffffff", SKIN_UV);
  const HMx = T4([P[B.head][0] + S.hc[0], P[B.head][1] + S.hc[1], P[B.head][2] + S.hc[2]]);
  A.add("skin", grid(44, 30, (u, v) => headPt(S, -PI + u * TAU, -PI / 2 + v * PI), (u, v) => [u, v]), HMx, B.head, "#ffffff");
  const surfZ = (y) => headPt(S, 0, Math.asin(cl(y / S.R.ry, -1, 1)))[2];
  const nose = [[0.012, 0.0065, 0.0], [-0.004, 0.0075, 0.0045], [-0.02, 0.009, 0.0095], [-0.034, 0.0118, 0.0145], [-0.044, 0.0168, 0.0165], [-0.051, 0.0148, 0.0118], [-0.055, 0.0095, 0.005], [-0.057, 0.0, 0.0]];
  A.add("skin", loft(nose.map(([y, hw, d]) => ({ c: [0, y, surfZ(y) - 0.004], sec: (t) => [hw * Math.sin(t), Math.cos(t) > 0 ? (d + 0.004) * Math.cos(t) ** 0.8 : -0.006 * Math.abs(Math.cos(t))] })), 12), HMx, B.head, "#ffffff", SKIN_UV);
  for (const s of [-1, 1]) {
    const e = headPt(S, s * PI * 0.47, -0.12);
    const ear = grid(12, 10, (u, v) => { const lo = -PI + u * TAU, la = -PI / 2 + v * PI; const cup = Math.cos(la) * Math.cos(lo) > 0 ? 0.6 : 1; return [0.011 * Math.cos(la) * Math.cos(lo) * cup, 0.032 * Math.sin(la), 0.019 * Math.cos(la) * Math.sin(lo)]; });
    A.add("skin", ear, HMx.clone().multiply(T4([e[0] + s * 0.004, e[1], e[2] - 0.006], [0, -s * 0.35, s * 0.12])), B.head, "#ffffff", SKIN_UV);
  }
  // 1970s hair: full on top, a side parting, over the tops of the ears, sideburns, a longer nape
  const latMin = (lon) => { const c = Math.cos(lon), sd = Math.abs(Math.sin(lon)); return c > 0.35 ? lerp(0.32, 0.55, (c - 0.35) / 0.65) : lerp(-0.62, 0.05, (c + 1) / 1.35) + 0.12 * sd * (c > -0.2 ? 1 : 0); };
  const hair = grid(56, 16, (u, v) => {
    const lon = -PI + u * TAU, lat = lerp(latMin(lon), PI / 2, v);
    const p = headPt(S, lon, lat), r = Math.hypot(...p);
    const edge = sm(v / 0.22), crown = Math.sin(v * PI / 2);
    const clump = 0.0032 * Math.pow(Math.abs(Math.sin(lon * 19 + lat * 4 + Math.sin(lat * 9) * 0.8)), 0.6) + 0.0016 * Math.sin(lon * 41 + lat * 13);
    const part = 0.007 * Math.exp(-(((lon - 0.42) / 0.035) ** 2)) * sm((lat - 0.25) / 0.2);   // a side parting over his left eye
    const d = 0.0025 + edge * (0.01 + 0.012 * crown + clump - part);
    const q = p.map((w) => w * (1 + d / r));
    if (Math.cos(lon) > 0.35) q[2] += 0.008 * edge * (1 - v);   // the front sweeps up off the forehead
    if (Math.cos(lon) < -0.3) q[1] -= 0.012 * (1 - v) * edge;  // a fuller nape
    return q;
  }, (u, v) => [u * 0.55, v * 0.16]);
  A.add("hair", hair, HMx, B.head, COL.hair);
  for (const s of [-1, 1]) {   // sideburns down in front of each ear
    const sb = grid(6, 6, (u, v) => { const lon = s * (PI * 0.43 + (u - 0.5) * 0.12 * (0.35 + 0.65 * v)), lat = lerp(-0.33, 0.1, v); const p = headPt(S, lon, lat), r = Math.hypot(...p); return p.map((w) => w * (1 + 0.003 / r)); }, (u, v) => [u * 0.05, v * 0.1], false);
    A.add("hair", sb, HMx, B.head, COL.hair);
  }
  // flyaways: a few fine strands lifting off the crown and the parting
  for (let i = 0; i < 22; i++) {
    const lon0 = (rnd(i * 3 + 1) - 0.5) * 2.6, lat0 = 0.55 + rnd(i * 3 + 2) * 0.85, pts = [];
    for (let k = 0; k <= 5; k++) { const lo = lon0 + k * 0.035 * (rnd(i + 7) - 0.5), la = lat0 - k * 0.04; const hp = headPt(S, lo, la), r = Math.hypot(...hp), lift = 0.014 + 0.004 * k * k * rnd(i + 9); pts.push({ c: hp.map((w) => w * (1 + lift / r)), sec: circ(0.0009 * (1 - k / 6) + 0.0003) }); }
    A.add("hair", loft(pts, 4), HMx, B.head, COL.hair);
  }
  return rig(P, A);
};
const rig = (P, A) => {
  const bones = BONES.map((n) => { const b = new THREE.Bone(); b.name = n; return b; });
  bones.forEach((b, i) => { const p = PARENT[i] >= 0 ? P[PARENT[i]] : [0, 0, 0]; b.position.set(P[i][0] - p[0], P[i][1] - p[1], P[i][2] - p[2]); if (PARENT[i] >= 0) bones[PARENT[i]].add(b); });
  const group = new THREE.Group(); group.add(bones[0]); group.updateMatrixWorld(true);
  const skeleton = new THREE.Skeleton(bones);
  const t = (k) => TEX[k]();
  const m = (k, extra) => { const x = k ? t(k) : null; return new THREE.MeshStandardMaterial({ vertexColors: true, ...(x ? { map: x.map, bumpMap: x.bump, bumpScale: 1.2 } : {}), ...extra }); };
  const mats = {
    skin: new THREE.MeshStandardMaterial({ map: faceTex(), vertexColors: true, roughness: 0.6, metalness: 0 }),
    knit: (() => { const x = tile("rdknit", 256, 0.05, (c, w, h) => pix(c, w, h, (px, py) => { const col = Math.floor(px / 8), v = ((py + (col % 2) * 4) % 8) / 8; return 0.78 + 0.16 * Math.sin(v * PI) * (0.85 + 0.15 * Math.sin(px * TAU / 8)) + 0.06 * hn(px, py); })); return new THREE.MeshStandardMaterial({ vertexColors: true, map: x.map, bumpMap: x.bump, bumpScale: 2.2, roughness: 0.95 }); })(), rib: m("cord", { roughness: 0.95, bumpScale: 2 }),
    shirt: m("twill", { roughness: 0.75, side: THREE.DoubleSide }), twill: m("twill", { roughness: 0.82 }),
    hair: m("hair", { roughness: 0.6, bumpScale: 1.6, side: THREE.DoubleSide }), leather: m("leather", { roughness: 0.32, metalness: 0.05, bumpScale: 0.6 }),
    lace: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }), btn: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35 }),
    nail: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3 }), strap: m("leather", { roughness: 0.5 }),
    steel: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.2, metalness: 0.95 }),
    dial: new THREE.MeshStandardMaterial({ map: dialTex(), roughness: 0.15, metalness: 0.1 }),
  };
  for (const me of A.meshes(mats, skeleton)) group.add(me);
  return { P, A, bones, skeleton, group };
};
const dialTex = () => canvasTex("rd_dial", 128, 128, (c, w, h) => { c.fillStyle = "#E9E6DE"; c.fillRect(0, 0, w, h); c.strokeStyle = "#222"; for (let k = 0; k < 12; k++) { const a = (k / 12) * TAU; c.lineWidth = k % 3 ? 2 : 4; c.beginPath(); c.moveTo(64 + Math.sin(a) * 50, 64 - Math.cos(a) * 50); c.lineTo(64 + Math.sin(a) * 58, 64 - Math.cos(a) * 58); c.stroke(); } c.lineWidth = 4; c.beginPath(); c.moveTo(64, 64); c.lineTo(64 + 28, 64 - 14); c.stroke(); c.lineWidth = 3; c.beginPath(); c.moveTo(64, 64); c.lineTo(64 - 6, 64 - 46); c.stroke(); });

// ── THE BOOK (book-local: x across the spread, + toward his right; y up the page; z out of the pages toward his eyes) ────────────────
export const BOOK = { W: 0.158, H: 0.235, T: 0.012, board: 0.003 };
// the page block's top surface height at x (0 at the gutter → rises → flat → rounds down at the fore-edge)
const blockZ = (ax) => { const u = cl(ax / BOOK.W); return 0.002 + BOOK.T * (0.35 + 0.65 * Math.sqrt(sm(u * 2.2))) * (1 - 0.25 * sm((u - 0.9) / 0.1)); };
const pageGeo = (side) => {   // side −1 = the left page, +1 the right; its text texture faces +z
  const nu = 28, nv = 2, g = new THREE.PlaneGeometry(1, 1, nu, nv), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) { const u = p.getX(i) + 0.5, v = p.getY(i) + 0.5; const ax = (side > 0 ? u : 1 - u) * BOOK.W; p.setXYZ(i, side * ax, (v - 0.5) * BOOK.H, blockZ(ax)); uv.setXY(i, u, v); }
  g.computeVertexNormals(); return g;
};
const edgeGeo = (side) => {   // the fore-edge and the head and tail of one half's page block (paper lines)
  const parts = [], nu = 20;
  const fe = new THREE.PlaneGeometry(1, 1); { const p = fe.attributes.position; for (let i = 0; i < p.count; i++) { const zz = p.getX(i) + 0.5, yy = p.getY(i); p.setXYZ(i, side * BOOK.W, yy * BOOK.H, 0.0015 + zz * (blockZ(BOOK.W) - 0.0015)); } fe.computeVertexNormals(); parts.push(fe); }
  for (const e of [-1, 1]) {
    const g = new THREE.PlaneGeometry(1, 1, nu, 1), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const u = p.getX(i) + 0.5, t = p.getY(i) + 0.5, ax = u * BOOK.W; p.setXYZ(i, side * ax, e * BOOK.H / 2, 0.0015 + t * (blockZ(ax) - 0.0015)); }
    g.computeVertexNormals(); parts.push(g);
  }
  return parts;
};
const Book = ({ turn = 0 }) => {
  const M = useMemo(() => {
    const ct = clothTex(); ct.wrapS = ct.wrapT = THREE.RepeatWrapping;
    return {
      cloth: new THREE.MeshStandardMaterial({ map: ct, roughness: 0.8 }),
      pageL: new THREE.MeshStandardMaterial({ map: pageTex("rd_p1", LAWS, 12, "Mathematical Principles"), roughness: 0.85 }),
      pageR: new THREE.MeshStandardMaterial({ map: pageTex("rd_p2", LAWS2, 13, "of Natural Philosophy"), roughness: 0.85 }),
      under: new THREE.MeshStandardMaterial({ map: pageTex("rd_p3", LAWS2.slice(3), 15, "of Natural Philosophy"), roughness: 0.85 }),
      leafF: new THREE.MeshStandardMaterial({ map: pageTex("rd_p2b", LAWS2, 13, "of Natural Philosophy"), roughness: 0.85, side: THREE.FrontSide }),
      leafB: new THREE.MeshStandardMaterial({ map: (() => { const t = pageTex("rd_p4b", LAWS.slice(3), 14, "Mathematical Principles"); t.repeat.x = -1; t.offset.x = 1; return t; })(), roughness: 0.85, side: THREE.BackSide }),
      pageL2: new THREE.MeshStandardMaterial({ map: pageTex("rd_p4", LAWS.slice(3), 14, "Mathematical Principles"), roughness: 0.85 }),
      edge: new THREE.MeshStandardMaterial({ map: edgeTex(), roughness: 0.9 }),
    };
  }, []);
  const G = useMemo(() => ({ L: pageGeo(-1), R: pageGeo(1), eL: edgeGeo(-1), eR: edgeGeo(1) }), []);
  // the turning leaf: a strip of 24 columns hinged at the gutter, bending as it turns (arc length kept)
  const leaf = useMemo(() => new THREE.PlaneGeometry(1, BOOK.H, 24, 1), []);
  {
    const p = leaf.attributes.position, uv = leaf.attributes.uv, n = 24, th = turn * PI;
    const pts = [[0, blockZ(0.004) + 0.0004]];
    for (let k = 1; k <= n; k++) {
      const u = k / n, ang = th + 0.55 * Math.sin(th) * Math.pow(u, 1.4) * (turn < 0.5 ? 1 : 0.8);   // the free edge lags behind the hinge
      const [x0, z0] = pts[k - 1], ds = BOOK.W / n; pts.push([x0 + Math.cos(ang) * ds, z0 + Math.sin(ang) * ds]);
    }
    for (let i = 0; i < p.count; i++) { const k = Math.round((p.getX(i) + 0.5) * n), [x, z] = pts[k]; const lying = turn < 0.02 ? blockZ(Math.abs(x)) + 0.0005 : turn > 0.98 ? blockZ(Math.abs(x)) + 0.0005 : null;
      p.setXYZ(i, x, p.getY(i), lying ?? Math.max(z, blockZ(Math.min(BOOK.W, Math.abs(x))) + 0.0006)); uv.setX(i, k / n); }
    p.needsUpdate = true; leaf.computeVertexNormals();
  }
  const showLeaf = turn > 0.001 && turn < 0.999;
  return (
    <group>
      {/* the boards (cloth over 3 mm board, 3 mm proud of the pages), the rounded spine under the gutter */}
      {[-1, 1].map((s) => <mesh key={s} position={[s * (BOOK.W + 0.004) / 2, 0, -BOOK.board / 2]} rotation-y={-s * 0.06} material={M.cloth}><boxGeometry args={[BOOK.W + 0.004, BOOK.H + 0.006, BOOK.board]} /></mesh>)}
      <mesh position={[0, 0, -0.004]} material={M.cloth}><cylinderGeometry args={[0.009, 0.009, BOOK.H + 0.006, 16, 1, true, PI / 2, PI]} /></mesh>
      {/* the page blocks: their printed top pages, fore-edges, heads and tails */}
      <mesh geometry={G.L} material={turn > 0.999 ? M.pageL2 : M.pageL} />
      <mesh geometry={G.R} material={turn > 0.001 ? M.under : M.pageR} />
      {[...G.eL, ...G.eR].map((g, i) => <mesh key={i} geometry={g} material={M.edge} />)}
      {showLeaf && <><mesh geometry={leaf} material={M.leafF} /><mesh geometry={leaf} material={M.leafB} /></>}
    </group>
  );
};
export const leafCorner = (turn) => {   // the turning leaf's lower outer corner (book-local), for the hand that turns it
  const th = turn * PI, n = 24; let x = 0, z = blockZ(0.004);
  for (let k = 1; k <= n; k++) { const u = k / n, ang = th + 0.55 * Math.sin(th) * Math.pow(u, 1.4); x += Math.cos(ang) * BOOK.W / n; z += Math.sin(ang) * BOOK.W / n; }
  return v3(x, -BOOK.H * 0.42, Math.max(z, blockZ(Math.min(BOOK.W, Math.abs(x)))));
};

// ── THE POSE (person space) ──────────────────────────────────────────────────────────────────────────────────────────────────
// timing, set by the station: the page turn and the hit (the frame the apple touches his crown)
export const RD = { turnA: 32, turnB: 56, hit: 1e9 };
const TURN_HAND = [12, 0, 26];   // hand to the corner, lift it over, back to the cover
const turnAt = (f) => sm((f - RD.turnA - 4) / (RD.turnB - RD.turnA - 4));
const damp = (t, a, tau) => (t < 0 ? 0 : (t < a ? sm(t / a) : Math.exp(-(t - a) / tau)));
const ANK_R = v3(-0.17, S.ankleH, 0.43), ANK_L = v3(0.21, 0.095, 0.86);
const BP = bindPos();
const at = (b, q, p) => p.clone().add(v3(BP[b][0] - BP[PARENT[b]][0], BP[b][1] - BP[PARENT[b]][1], BP[b][2] - BP[PARENT[b]][2]).applyQuaternion(q));
const basis = (x, y, z) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
export const solve = (f) => {
  const out = { Q: [] }, t = f - RD.hit;
  const br = Math.sin((TAU * f) / 110), br2 = Math.sin((TAU * f) / 110 - 0.6);
  // the hit: dip (peak 3 f after contact, decays), the flinch, then he looks up and toward the steps (his left, +x)
  const dip = 0.2 * damp(t, 3, 6), flinch = 0.06 * damp(t, 4, 8);
  const lookUp = sm((t - 5) / 22), lookSide = sm((t - 12) / 30);
  const read = 1 - lookUp;
  // the eye-line along the lines: a slow sweep left → right, a small return at each line's end; a slow nod down the page
  const ph = (f % 64) / 64, sweep = ph < 0.85 ? -0.06 + 0.12 * sm(ph / 0.85) : 0.06 - 0.12 * sm((ph - 0.85) / 0.15);
  const nod = 0.03 * Math.sin((TAU * f) / 190);
  const Qp = qa("x", -0.52 + 0.004 * br);
  const hips = v3(0, 0.1, 0);
  out.Q[B.hips] = Qp; out.hipsP = hips;
  const Qs = qm(Qp, qa("x", 0.15 + 0.008 * br + flinch * 0.4));
  const Qc = qm(Qs, qa("x", 0.17 + 0.014 * br2 + flinch * 0.6 - 0.12 * lookUp), qa("y", 0.04 * lookSide));
  const Qn = qm(Qc, qa("x", 0.32 + dip * 0.5 - 0.3 * lookUp), qa("y", 0.12 * lookSide));
  const Qh = qm(Qn, qa("y", read * sweep * 0.6 + 0.32 * lookSide), qa("x", 0.58 + read * nod + dip - 0.85 * lookUp), qa("z", -0.03 + 0.05 * lookSide));
  out.Q[B.spine] = Qs; out.Q[B.chest] = Qc; out.Q[B.neck] = Qn; out.Q[B.head] = Qh;
  const spineP = at(B.spine, Qp, hips), chestP = at(B.chest, Qs, spineP), neckP = at(B.neck, Qc, chestP), headP = at(B.head, Qn, neckP);
  out.headP = headP; out.chestP = chestP;
  // legs: the right knee drawn up (foot flat), the left out along the grass (heel down, toes up)
  for (const [s, A, pole, fq] of [[-1, ANK_R, v3(-0.15, 1, 0.5), qa("y", -0.15)], [1, ANK_L, v3(0.1, 1, 0.05), qm(qa("y", 0.3), qa("x", -1.12))]]) {
    const H = hips.clone().add(v3(s * S.hipX, 0, 0).applyQuaternion(Qp)), K = ik2(H, A, S.thigh, S.shin, pole.normalize());
    const th = s > 0 ? B.thL : B.thR;
    out.Q[th] = basisQ(K.clone().sub(H), pole); out.Q[th + 1] = basisQ(A.clone().sub(K), pole); out.Q[th + 2] = fq;
    out[s > 0 ? "kneeL" : "kneeR"] = K; out[s > 0 ? "hipL" : "hipR"] = H;
  }
  // the book: leaning against the raised right thigh, its foot on his lap, tilted up toward his eyes
  const eyes = headP.clone().add(v3(0, 0.08, 0.09).applyQuaternion(qm(Qn, qa("x", 0.36))));
  const kR = out.kneeR, hR = out.hipR;
  const rest = hR.clone().lerp(kR, 0.8);
  let N = v3(0, 1, 0).lerp(eyes.clone().sub(rest).normalize(), 0.55).normalize();
  const Xb = v3(-1, 0, 0).sub(N.clone().multiplyScalar(-N.x)).normalize();   // across: toward his right (−x), ⟂ N
  N = N.clone().sub(Xb.clone().multiplyScalar(N.dot(Xb))).normalize();
  const Ab = N.clone().cross(Xb).normalize();
  const C = rest.clone().addScaledVector(N, 0.082).add(v3(0.07, 0, 0)).addScaledVector(Ab, -0.03);
  out.book = { C, X: Xb, A: Ab, N, q: basis(Xb, Ab, N) };
  out.turn = turnAt(f);
  // the hands at the lower corners: fingers behind the board, thumb over the page; wrist outside the edge
  const grip = (side) => {   // side −1 = his left hand (book's −X edge), +1 = his right (book's +X edge)
    const edge = C.clone().addScaledVector(Xb, side * (BOOK.W + 0.004)).addScaledVector(Ab, -BOOK.H * 0.26);
    const wrist = edge.clone().addScaledVector(Xb, side * 0.065).addScaledVector(N, -0.022);
    const q = side < 0 ? basis(N.clone().negate(), Xb.clone().negate(), Ab) : basis(N.clone(), Xb.clone(), Ab);
    return { wrist, q };
  };
  const gl = grip(-1), gr = grip(1);
  // the page turn: the right hand slides to the page's corner, lifts it (4 cm up, 5 cm in toward the gutter) and lets it fall over; then back
  let wr = gr.wrist.clone(), qr = gr.q.clone();
  {
    const go = sm((f - RD.turnA + 6) / 8), lift = sm((f - RD.turnA) / 8) * (1 - sm((f - RD.turnA - 8) / 6)), back = sm((f - RD.turnA - 12) / 12);
    const k = go * (1 - back);
    if (k > 0) {
      wr.addScaledVector(Ab, 0.05 * k).addScaledVector(Xb, -0.03 * k).addScaledVector(N, 0.045 * lift).addScaledVector(Xb, -0.05 * lift);
      qr = gr.q.clone().premultiply(new THREE.Quaternion().setFromAxisAngle(Ab, -0.5 * lift));
    }
  }
  // after the hit: the right hand rises to his crown (and stays there a while), then back to the book
  const handUp = sm((t - 6) / 18) * (1 - sm((t - 95) / 40));
  const crown = headP.clone().add(v3(0, S.hc[1] + S.R.ry + 0.03, S.hc[2] - 0.02).applyQuaternion(Qh));
  if (handUp > 0) {
    const hUp = v3(0, 1, 0).applyQuaternion(Qh), hFw = v3(0, 0, 1).applyQuaternion(Qh), hX = v3(1, 0, 0).applyQuaternion(Qh);
    const palmC = crown.clone().addScaledVector(hX, -0.03).addScaledVector(hFw, -0.01);
    const fingers = hX.clone().multiplyScalar(0.85).addScaledVector(hFw, 0.5).normalize();    // over the crown toward his left
    const wristT = palmC.clone().addScaledVector(fingers, -0.06).addScaledVector(hUp, 0.012);
    const yL = fingers.clone().negate(), xL = hUp.clone().negate(), zL = xL.clone().cross(yL).normalize();
    // OUT to his right side first, then up beside his temple (behind the face plane), then over onto the crown — never across his face
    const W1 = chestP.clone().add(v3(-0.36, 0.2, -0.04).applyQuaternion(Qc));
    const W2 = headP.clone().add(v3(-0.19, 0.17, -0.05).applyQuaternion(Qh));
    const cv = new THREE.CatmullRomCurve3([gr.wrist.clone(), W1, W2, wristT], false, "centripetal");
    wr.copy(cv.getPoint(sm(handUp)));
    qr.slerp(basis(xL, yL, zL), sm((handUp - 0.25) / 0.6));
  }
  // arms by IK (elbows out and down), then the hands' own orientation
  for (const [side, w, q, up] of [[1, gl.wrist, gl.q, B.upL], [-1, wr, qr, B.upR]]) {
    const sh = at(up, Qc, chestP);
    const pole = (side < 0 ? v3(-1, -0.6, -0.25).lerp(v3(-1, 0.55, -0.35), handUp) : v3(side * 1, -0.6, -0.25)).normalize();
    const E = ik2(sh, w, S.upper, S.fore, pole);
    const dU = E.clone().sub(sh), dF = w.clone().sub(E);
    out.Q[up] = basisQ(dU, pole.clone().negate()); out.Q[up + 1] = basisQ(dF, pole.clone().negate()); out.Q[up + 2] = q;
  }
  // the top of his head (the highest point of the hair over the skull, in person space)
  let top = null;
  for (let i = 0; i < 160; i++) { const lon = -PI + (i % 16) / 16 * TAU, lat = 0.2 + Math.floor(i / 16) / 10 * 1.37; const hp = headPt(S, lon, lat), r = Math.hypot(...hp), k = 1 + (0.0025 + 0.024 * sm((lat - 0.2) / 0.3)) / r;
    const p = headP.clone().add(v3(S.hc[0] + hp[0] * k, S.hc[1] + hp[1] * k, S.hc[2] + hp[2] * k).applyQuaternion(Qh)); if (!top || p.y > top.y) top = p; }
  out.top = top;
  return out;
};
// world placement: his pelvis, turned a little toward the camera
export const READER = { pos: [0, 0, 0], ry: 0.18 };
const toWorld = (p) => p.clone().applyAxisAngle(AX.y, READER.ry).add(v3(...READER.pos));
/** the top of his head in the world at frame f (the apple's contact point before the hit) */
export const crownAt = (f) => toWorld(solve(f).top);
export const placeReader = (xz, f) => { READER.pos = [0, 0, 0]; const c = crownAt(f); READER.pos = [xz[0] - c.x, 0, xz[1] - c.z]; };
export const readerWorld = (f) => { const o = solve(f); return { o, back: toWorld(o.chestP.clone().add(v3(0, 0.05, -0.13).applyQuaternion(o.Q[B.chest]))), hips: toWorld(o.hipsP) }; };

const applyPose = (R, out) => {
  for (let i = 0; i < R.bones.length; i++) { const q = out.Q[i]; if (!q) continue; const pq = PARENT[i] >= 0 ? out.Q[PARENT[i]] : new THREE.Quaternion(); R.bones[i].quaternion.copy(pq.clone().invert().multiply(q)); }
  R.bones[B.hips].position.copy(out.hipsP);
};
let RIG = null;
export const Reader = ({ f }) => {
  const R = useMemo(() => (RIG ??= build()), []);
  const out = solve(f);
  applyPose(R, out);
  const shade = useMemo(() => {
    const s = new Shade();
    s.floor("blob", [0, 0.012, -0.02], 0.62, 0.5, 0, 0.75);           // under him
    s.floor("blob", [ANK_R.x, 0.012, ANK_R.z + 0.04], 0.2, 0.34, 0, 0.6);
    s.floor("blob", [(0.09 + ANK_L.x) / 2, 0.012, ANK_L.z * 0.55], 0.26, ANK_L.z * 0.95, 0.2, 0.5);   // along the outstretched leg
    s.floor("blob", [ANK_L.x, 0.012, ANK_L.z + 0.06], 0.18, 0.3, 0, 0.55);
    return s.meshes();
  }, []);
  const b = out.book;
  return (
    <group position={READER.pos} rotation-y={READER.ry}>
      <primitive object={R.group} />
      {shade.map((m, i) => <primitive key={i} object={m} />)}
      <group position={b.C} quaternion={b.q}><Book turn={out.turn} /></group>
    </group>
  );
};
