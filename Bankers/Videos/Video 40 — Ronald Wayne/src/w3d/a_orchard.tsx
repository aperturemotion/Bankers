// @ts-nocheck
// ★ V40 builder A — THE ORCHARD AT NIGHT (hook background; Timur: "create a background for this scene, not just plain blue"): an apple
//   orchard in the Santa Clara Valley — rows of apple trees receding into the blue fog behind the hero tree, a split-rail fence along a row,
//   tall grass between the rows, fallen leaves under the trees, a barn and a farmhouse far down the rows with a warm lit window, a silhouette
//   of rolling hills, and a starry navy sky with the moon behind thin cloud. All merged/instanced; nothing per frame.
//   rev 4 (Timur, 2026-12-01):
//   · THE TREES ("a bit off … off the style of bankers … keep them detailed and realistic"): six real orchard-apple tree forms grown with the
//     hero tree's own generator (a_tree: one seamless swept bark tube per limb, a short straight trunk, 4–5 scaffolds, laterals, twigs), each
//     instanced over the rows; the canopy is ~150 leaf-spray cards per tree (painted apple leaves, alpha-cut) packed round the twig ends and
//     the crown's shell, shaded as ONE volume (each card's normal is the crown's outward normal, a little varied) so the key models a lit
//     upper-left side and a dark underside; leaves graded cool blue-green, the deeper/lower cards darker, and every tree tinted further into
//     the navy with its distance (aerial perspective on top of the fog).
//   · THE FENCE ("fix the texture … closer to our style … detailed … the wooden texture look really nice"): a post-and-rail split-rail fence —
//     hewn posts with weathered slanted tops showing end grain, three split rails per bay (wedge sections, every face flat like a real split,
//     a slight sag and twist, the rail ends tapering into the posts' mortises), procedural wood: flowing grain along each rail, long checks,
//     knots, end-grain rings on the cut ends, a per-rail tone; silvery weathered grey that the cool key turns blue-silver; real shadows,
//     contact shadows and grass at the post feet.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, Glow } from "./kit";
import { appleGeo, barkMaps, mkBranch, growPts, growKids, sweep, newAcc, accGeo, fbm, sstep } from "./a_tree";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const FENCE_Z = -3.6;
// the orchard's tree positions: rows along z behind the scene and to its sides (kept clear of x −3.5 … 3.5, z −2 … 3)
export const ORCHARD = (() => {
  const out = [];
  for (let r = -5; r <= 5; r++) for (let k = 0; k < 9; k++) {
    const x = r * 4.2 + (rnd(r * 13 + k) - 0.5) * 0.5, z = -5 - k * 4.6 + (rnd(r * 7 + k * 3) - 0.5) * 0.6;
    if (Math.abs(x) < 3.2 && z > -7) continue;
    out.push([x, z, 0.85 + rnd(r * 3 + k * 11) * 0.35, rnd(r * 5 + k * 17) * 6.28]);
  }
  for (let k = 0; k < 4; k++) for (const x of [-7.5, -11.7, 7.5, 11.7]) if (Math.abs(1.5 - k * 2.8 - FENCE_Z) > 0.9) out.push([x + (rnd(k + x) - 0.5) * 0.4, 1.5 - k * 2.8, 0.9 + rnd(k * 3 + x) * 0.3, rnd(k + x * 2) * 6.28]);
  return out;
})();

// ── the orchard trees ────────────────────────────────────────────────────────────────────────────────────────────────────────────
const NV = 6;
// a leaf spray on a transparent card: ~150 painted apple leaves (pointed ovals, each lit from its tip side, a midrib), packed toward the middle,
// ragged at the edge; the lower half a little darker (the spray's own shade)
const sprayTex = () => canvasTex("o_spray4", 512, 512, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  c.strokeStyle = "rgba(40,34,30,0.9)"; c.lineWidth = 3;
  for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(w / 2 + (rnd(k + 90) - 0.5) * 60, h * 0.62); c.quadraticCurveTo(w / 2 + (rnd(k) - 0.5) * 160, h / 2, 70 + rnd(k + 1) * (w - 140), 70 + rnd(k + 2) * (h - 140)); c.stroke(); }
  for (let i = 0; i < 170; i++) {
    const a0 = rnd(i * 3) * 6.28, rr = Math.pow(rnd(i * 3 + 1), 0.7) * w * 0.38, x = w / 2 + Math.cos(a0) * rr, y = h / 2 + Math.sin(a0) * rr * 0.9;
    const a = rnd(i * 3 + 2) * 6.28, L = 20 + rnd(i + 5) * 20, W = L * (0.38 + rnd(i + 6) * 0.1);
    const hue = 118 + rnd(i + 8) * 40, sat = 22 + rnd(i + 9) * 18, lit = 17 + rnd(i + 10) * 20 - 6 * Math.max(0, (y - h / 2) / (h / 2));
    c.save(); c.translate(x, y); c.rotate(a);
    const g = c.createLinearGradient(0, L, 0, -L); g.addColorStop(0, `hsl(${hue},${sat}%,${lit * 0.75}%)`); g.addColorStop(1, `hsl(${hue - 6},${sat + 6}%,${lit * 1.2}%)`);
    c.fillStyle = g; c.beginPath(); c.moveTo(0, L); c.bezierCurveTo(W, L * 0.45, W * 0.9, -L * 0.45, 0, -L); c.bezierCurveTo(-W * 0.9, -L * 0.45, -W, L * 0.45, 0, L); c.fill();
    c.strokeStyle = `hsla(${hue},30%,${lit * 1.8}%,0.45)`; c.lineWidth = 1.1; c.beginPath(); c.moveTo(0, L); c.lineTo(0, -L * 0.85); c.stroke();
    c.restore();
  }
});
// the foliage material: a leaf-spray card whose normal is the crown's (per-instance attribute aNrm), not the card's — the crown is lit as a volume
const foliageMat = () => {
  const m = new THREE.MeshStandardMaterial({ map: sprayTex(), alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.82, color: "#A6BCC4", emissive: new THREE.Color("#0C2234"), emissiveIntensity: 0.4 });
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute vec3 aNrm;").replace("#include <defaultnormal_vertex>", "#include <defaultnormal_vertex>\ntransformedNormal = normalize( normalMatrix * aNrm );");
    sh.fragmentShader = sh.fragmentShader.replace("#include <normal_fragment_begin>", THREE.ShaderChunk.normal_fragment_begin.replace("normal *= faceDirection;", ""));
  };
  m.customProgramCacheKey = () => "o_foliage4";
  return m;
};
// one tree form: wood (merged swept tubes, local to its foot) + its spray cards [pos, size, outward normal, depth (0 shell … 1 core)]
const treeForm = (v) => {
  const R = (i) => rnd(v * 977 + i), br = [];
  const lean = V((R(1) - 0.5) * 0.12, 1, (R(2) - 0.5) * 0.12).normalize(), th = 0.75 + R(3) * 0.35, tr = 0.12 + R(4) * 0.03;
  const trunk = mkBranch([V(0, -0.08, 0), V(0, th * 0.5, 0).addScaledVector(lean, 0.02), V(0, 0, 0).addScaledVector(lean, th + 0.25)], tr, tr * 0.6, 0, { k: 1, collar: 0, seed: v * 11,
    root: (c, dir) => { const a = Math.atan2(dir.z, dir.x); return (0.01 + 0.04 * Math.pow(0.5 + 0.5 * Math.cos(5 * a + v), 2)) * Math.exp(-Math.max(0, c.y) / 0.08); } });
  br.push(trunk);
  const top = V(0, 0, 0).addScaledVector(lean, th), ns = 4 + Math.floor(R(5) * 2);
  for (let k = 0; k < ns; k++) {
    const a = (k / ns) * 6.28 + (R(10 + k) - 0.5) * 0.7, el = 0.95 + R(20 + k) * 0.35, len = 1.5 + R(30 + k) * 0.6;
    const pts = growPts(top.clone().addScaledVector(lean, -0.12), V(Math.cos(a) * Math.sin(el) * 0.6, Math.cos(el) + 0.5, Math.sin(a) * Math.sin(el) * 0.6), len, v * 100 + k * 7, { bend: 0.22, up: -0.04, droop: 0.22, seg: 0.25 });
    for (let q = 1; q < pts.length; q++) { const t = q / (pts.length - 1); pts[q].x += Math.cos(a) * 0.35 * t * len; pts[q].z += Math.sin(a) * 0.35 * t * len; pts[q].y -= 0.1 * t * t * len; }
    br.push(mkBranch(pts, tr * 0.62, 0.01, 1, { k: 1.3, collar: 0.06, seed: v * 50 + k }));
  }
  const cfg = { maxL: 3, lv: [null, null,
    { from: 0.25, step: 0.28, ang: 0.95, lift: 0.08, len: 0.95, shorten: 0.5, rk: 0.55, rmax: 0.04, r1: 0.006, bend: 0.3, up: 0.12, droop: 0.3, seg: 0.2, collar: 0.2 },
    { from: 0.15, step: 0.16, ang: 1.0, lift: 0.12, len: 0.42, shorten: 0.5, rk: 0.55, rmax: 0.014, r1: 0.004, bend: 0.4, up: 0.2, droop: 0.2, seg: 0.14, collar: 0.2 }] };
  br.filter((b) => b.lvl === 1).forEach((b, i) => growKids(br, b, cfg, () => false, v * 3000 + i * 131));
  const acc = newAcc();
  br.forEach((b) => sweep(acc, b, b.lvl === 0 ? 12 : b.lvl === 1 ? 8 : b.lvl === 2 ? 5 : 4, b.lvl <= 1 ? 7 : 6, b.lvl === 0 ? 1 : 0.6));
  // the crown's volume (from the twig ends) and its cards: at every twig end and midway along it, and over the crown's shell
  const ends = br.filter((b) => b.lvl >= 2).flatMap((b) => [b.curve.getPointAt(1), ...(b.lvl === 3 ? [b.curve.getPointAt(0.5)] : [])]);
  const box = new THREE.Box3().setFromPoints(ends), cen = box.getCenter(V(0, 0, 0)), half = box.getSize(V(0, 0, 0)).multiplyScalar(0.5);
  cen.y += half.y * 0.12;
  const cards = [], put = (p, s) => {
    const q = p.clone().sub(cen), e = Math.hypot(q.x / half.x, q.y / half.y, q.z / half.z), n = V(q.x / (half.x * half.x), q.y / (half.y * half.y), q.z / (half.z * half.z)).normalize();
    cards.push([p, s, n, Math.max(0, Math.min(1, 1 - e))]);
  };
  ends.forEach((p, i) => put(p.clone().add(V((R(100 + i) - 0.5) * 0.1, 0.05, (R(200 + i) - 0.5) * 0.1)), 0.5 + R(300 + i) * 0.3));
  for (let i = 0; i < 46; i++) { const a = R(400 + i) * 6.28, e = Math.asin(R(500 + i) * 1.6 - 0.6); put(cen.clone().add(V(Math.cos(a) * Math.cos(e) * half.x * 0.9, Math.sin(e) * half.y * 0.85, Math.sin(a) * Math.cos(e) * half.z * 0.9)), 0.6 + R(600 + i) * 0.3); }
  const apples = []; ends.forEach((p, i) => { if (R(700 + i) < 0.05) apples.push(p.clone().add(V(0, -0.12, 0))); });
  return { wood: accGeo(acc), cards, apples, top: box.max.y };
};
let OT = null;
const orchard = () => OT ??= (() => {
  const forms = [...Array(NV)].map((_, v) => treeForm(v + 1));
  const placed = ORCHARD.map(([x, z, s, ry], n) => ({ x, z, s, ry, v: n % NV, d: Math.hypot(x - 0.5, z - 2.5) }));
  return { forms, placed };
})();

// ── the fence: post-and-rail, split rails ───────────────────────────────────────────────────────────────────────────────────────
// weathered wood, side grain: flowing grain lines along the wood (u), warped round knots, long dark checks, a silvery-grey weathered surface
// with darker brown-grey in the grain; tileable both ways. "h" = relief (grain grooves and checks low).
const WG = { w: 1024, h: 256 };
let WGF = null;
const woodField = () => WGF ??= (() => {
  const { w, h } = WG, C = new Float32Array(w * h * 3), H = new Float32Array(w * h);
  const knots = [...Array(5)].map((_, i) => [rnd(i * 5 + 1) * w, rnd(i * 5 + 2) * h, 10 + rnd(i * 5 + 3) * 14]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const u = x / w, v = y / h;
    let warp = 26 * (fbm(u * 4, v * 2, 5, 4, 2, 3) - 0.5) + 6 * (fbm(u * 16, v * 6, 9, 16, 6, 2) - 0.5), kn = 0;
    for (const [kx, ky, kr] of knots) for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) {
      const dx = (x - kx - ox) / (kr * 2.6), dy = (y - ky - oy) / kr, d2 = dx * dx + dy * dy;
      if (d2 < 9) { warp += 14 * Math.exp(-d2) * Math.sign(y - ky - oy || 1); kn = Math.max(kn, Math.exp(-d2 * 2.2)); }
    }
    const gy = y + warp, per = 7 + 3 * fbm(u * 3, v * 3, 13, 3, 3, 2);
    const grain = Math.pow(0.5 + 0.5 * Math.sin((gy / per) * 6.283), 3);
    const check = 1 - (1 - sstep(0.0, 0.012, Math.abs(fbm(u * 3, (gy / h) * 10, 17, 3, 10, 3) - 0.5))) * sstep(0.45, 0.6, fbm(u * 6, v * 2, 23, 6, 2, 2));   // long thin checks along the grain
    const weather = fbm(u * 8, v * 4, 29, 8, 4, 4);
    // silvery weathered grey (a touch of brown in the grain), dark knots
    let r = 0.46 + 0.1 * weather - 0.13 * grain, g = 0.45 + 0.1 * weather - 0.13 * grain, b = 0.43 + 0.09 * weather - 0.12 * grain;
    r = r * (1 - kn * 0.65) + 0.13 * kn * 0.65; g = g * (1 - kn * 0.65) + 0.1 * kn * 0.65; b = b * (1 - kn * 0.65) + 0.08 * kn * 0.65;
    const k = 0.25 + 0.75 * check, i = (y * w + x) * 3; C[i] = r * k; C[i + 1] = g * k; C[i + 2] = b * k;
    H[y * w + x] = (0.75 - 0.35 * grain + 0.15 * weather) * (0.2 + 0.8 * check) * (1 - 0.3 * kn);
  }
  return { C, H };
})();
const woodTex = (kind) => canvasTex(kind === "h" ? "o_wood4h" : "o_wood4", WG.w, WG.h, (c, w, h) => {
  const { C, H } = woodField(), img = c.createImageData(w, h);
  for (let i = 0; i < w * h; i++) { for (let k = 0; k < 3; k++) img.data[i * 4 + k] = Math.round(255 * Math.min(1, kind === "h" ? H[i] : C[i * 3 + k])); img.data[i * 4 + 3] = 255; }
  c.putImageData(img, 0, 0);
});
// end grain: growth rings round an off-centre pith, radial checks, weathered grey
const endTex = () => canvasTex("o_end5", 256, 256, (c, w, h) => {
  const img = c.createImageData(w, h), px = w * 0.38, py = h * 0.62;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = x - px, dy = y - py, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
    const rr = r + 4 * (fbm(Math.cos(a) * 2 + 3, Math.sin(a) * 2 + 3, 3, 0, 0, 3) - 0.5) * (r / 60);
    const ring = Math.pow(0.5 + 0.5 * Math.sin(rr / 4.2), 4), crack = 1 - (1 - sstep(0.0, 0.03, Math.abs(((a / 6.283 + 1) * 5 + 0.3 * fbm(r / 30, 0, 7)) % 1 - 0.5))) * sstep(20, 60, r) * 0.8;
    const n = fbm(x / 30, y / 30, 11, 0, 0, 3);
    const v = (0.42 + 0.08 * n - 0.12 * ring) * crack, i = (y * w + x) * 4;
    img.data[i] = 255 * v * 1.02; img.data[i + 1] = 255 * v; img.data[i + 2] = 255 * v * 0.95; img.data[i + 3] = 255;
  }
  c.putImageData(img, 0, 0);
});
// an extrusion of a closed polygon section along a path (flat faces: each face its own vertices), with tone per piece (vertex colour);
// side UVs: u = along (m / 1.4), v = round the section (m / 0.35) + offset. Returns { side, ends } geometries.
const extrude = (sec, path, tone, sd, capEnds = true) => {
  const S = [], E = [], n = path.length, m = sec.length;
  const len = [0]; for (let i = 1; i < n; i++) len.push(len[i - 1] + path[i].p.distanceTo(path[i - 1].p));
  const P = path.map(({ p, x, y }) => sec.map(([a, b]) => p.clone().addScaledVector(x, a).addScaledVector(y, b)));
  let per = 0; const vo = rnd(sd) * 3, uo = rnd(sd + 1) * 2;
  for (let j = 0; j < m; j++) {
    const j2 = (j + 1) % m, el = Math.hypot(sec[j2][0] - sec[j][0], sec[j2][1] - sec[j][1]);
    for (let i = 0; i < n - 1; i++) {
      const a = P[i][j], b = P[i][j2], c2 = P[i + 1][j], d = P[i + 1][j2];
      const ua = len[i] / 1.4 + uo, ub = len[i + 1] / 1.4 + uo, va = per / 0.35 + vo, vb = (per + el) / 0.35 + vo;
      S.push([a, ua, va], [c2, ub, va], [b, ua, vb], [b, ua, vb], [c2, ub, va], [d, ub, vb]);
    }
    per += el;
  }
  if (capEnds) for (const [i, flip] of [[0, true], [n - 1, false]]) {
    const ctr = P[i].reduce((s, q) => s.add(q), V(0, 0, 0)).multiplyScalar(1 / m), o = rnd(sd + i) * 0.4;
    for (let j = 0; j < m; j++) { const j2 = (j + 1) % m, A = [ctr, P[i][j], P[i][j2]]; if (flip) A.reverse();
      A.forEach((q, k) => { const loc = q.clone().sub(ctr); E.push([q, 0.5 + o * 0.3 + loc.dot(path[i].x) * 5, 0.5 + loc.dot(path[i].y) * 5]); }); }
  }
  const mk = (L) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(L.flatMap(([q]) => [q.x, q.y, q.z]), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(L.flatMap(([, u, v]) => [u, v]), 2));
    g.setAttribute("color", new THREE.Float32BufferAttribute(L.flatMap(() => tone), 3)); g.computeVertexNormals(); return g; };
  return { side: mk(S), ends: E.length ? mk(E) : null };
};
export const FENCE_POSTS = (() => { const out = []; for (let k = -8; k <= 8; k++) out.push([k * 2.6 + (rnd(k + 40) - 0.5) * 0.12, FENCE_Z + (rnd(k + 41) - 0.5) * 0.08]); return out; })();
const fenceGeo = () => {
  const sides = [], ends = [];
  const add = (r) => { sides.push(r.side); if (r.ends) ends.push(r.ends); };
  const toneOf = (sd) => { const t = 0.82 + rnd(sd) * 0.3, w = (rnd(sd + 1) - 0.5) * 0.08; return [t * (1 + w), t, t * (1 - w * 0.5)]; };
  // the posts: hewn, a 7-sided irregular section ~13 × 15 cm, leaning a hair; tops cut on a slant (end grain on top)
  FENCE_POSTS.forEach(([x, z], k) => {
    const sec = [...Array(7)].map((_, j) => { const a = (j / 7) * 6.283 + (rnd(k * 9 + j) - 0.5) * 0.35, r = 0.07 + rnd(k * 9 + j + 50) * 0.012; return [Math.cos(a) * r * 1.1, Math.sin(a) * r]; });
    const lean = V((rnd(k + 60) - 0.5) * 0.05, 1, (rnd(k + 61) - 0.5) * 0.05).normalize(), H = 1.18 + rnd(k + 62) * 0.08, tilt = 0.18 + rnd(k + 63) * 0.12;
    const X = V(1, 0, 0), Y = V(0, 0, 1), path = [];
    for (let i = 0; i <= 6; i++) path.push({ p: V(x, -0.1, z).addScaledVector(lean, (i / 6) * (H + 0.1)), x: X, y: Y });
    const r = extrude(sec, path, toneOf(k * 7 + 3), k * 13, false); sides.push(r.side);
    // the slanted top: shift the top ring's points down by their x (a cut), then cap it
    const top = path[6].p, pa = r.side.attributes.position;
    for (let i = 0; i < pa.count; i++) if (Math.abs(pa.getY(i) - top.y) < 0.003) pa.setY(i, top.y - (pa.getX(i) - top.x) * tilt);
    r.side.computeVertexNormals();
    const E = [], ring = sec.map(([a, b]) => { const q = top.clone().add(V(a, 0, b)); q.y -= a * tilt; return q; }), ctr = ring.reduce((s, q) => s.add(q), V(0, 0, 0)).multiplyScalar(1 / ring.length);
    for (let j = 0; j < ring.length; j++) { const j2 = (j + 1) % ring.length; [ctr, ring[j2], ring[j]].forEach((q) => E.push([q.x, q.y, q.z, 0.5 + (q.x - ctr.x) * 5, 0.5 + (q.z - ctr.z) * 5])); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(E.flatMap((e) => e.slice(0, 3)), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(E.flatMap((e) => e.slice(3)), 2));
    g.setAttribute("color", new THREE.Float32BufferAttribute(E.flatMap(() => toneOf(k * 7 + 3)), 3)); g.computeVertexNormals(); ends.push(g);
  });
  // the rails: three per bay; a split wedge section (5 flat faces), sagging a little, twisted, their ends tapering into the posts' mortises
  for (let k = 0; k < FENCE_POSTS.length - 1; k++) {
    const [x0, z0] = FENCE_POSTS[k], [x1, z1] = FENCE_POSTS[k + 1];
    [0.34, 0.68, 1.0].forEach((hgt, L) => {
      const sd = k * 31 + L * 7, w = 0.075 + rnd(sd) * 0.02, t = 0.05 + rnd(sd + 1) * 0.015;
      const sec = [[-w, -t * 0.7], [w * (0.8 + rnd(sd + 2) * 0.2), -t * (0.8 + rnd(sd + 3) * 0.2)], [w * 0.9, t * 0.15], [w * 0.1 * (rnd(sd + 4) - 0.5), t], [-w * 0.95, t * 0.35]];
      const a = V(x0, hgt + (rnd(sd + 5) - 0.5) * 0.04, z0), b = V(x1, hgt + (rnd(sd + 6) - 0.5) * 0.04, z1), d = b.clone().sub(a).normalize();
      const ext = 0.07, A = a.clone().addScaledVector(d, -ext), Bp = b.clone().addScaledVector(d, ext), N = 12, path = [], tw0 = (rnd(sd + 7) - 0.5) * 0.6, tw1 = (rnd(sd + 8) - 0.5) * 0.6;
      for (let i = 0; i <= N; i++) {
        const u = i / N, p = A.clone().lerp(Bp, u); p.y -= 0.03 * Math.sin(Math.PI * u) * (0.6 + rnd(sd + 9) * 0.8);
        const tw = tw0 + (tw1 - tw0) * u, side = V(0, 1, 0).cross(d).normalize(), Yv = V(0, 1, 0).applyAxisAngle(d, tw), Xv = side.applyAxisAngle(d, tw);
        const taper = 1 - 0.35 * sstep(0.12, 0, Math.min(u, 1 - u) * (A.distanceTo(Bp)));   // the ends dressed thinner to fit the mortise
        path.push({ p, x: Xv.multiplyScalar(taper), y: Yv.multiplyScalar(taper) });
      }
      add(extrude(sec, path, toneOf(sd), sd, true));
    });
  }
  const merge = (L) => { const pos = [], nor = [], uv = [], col = []; L.forEach((g) => { pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); uv.push(...g.attributes.uv.array); col.push(...g.attributes.color.array); });
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeBoundingSphere(); return g; };
  return { side: merge(sides), ends: merge(ends) };
};
// the barn and the farmhouse far down the rows: board walls, gable roofs, a warm lit window
const Buildings = () => {
  const m = useMemo(() => ({ wall: new THREE.MeshStandardMaterial({ color: "#1E1616", roughness: 1, envMapIntensity: 0.1 }), roof: new THREE.MeshStandardMaterial({ color: "#0C0F14", roughness: 1, envMapIntensity: 0.1 }),
    house: new THREE.MeshStandardMaterial({ color: "#1C2028", roughness: 1, envMapIntensity: 0.1 }), win: new THREE.MeshBasicMaterial({ color: "#8A5426", toneMapped: false, fog: false }) }), []);
  const gable = (w, d, h) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.lineTo(-w / 2, 0); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; };
  const bg = useMemo(() => gable(9.0, 13.2, 3.6), []), hg = useMemo(() => gable(7.4, 9.4, 2.4), []);
  return (
    <group>
      <group position={[-13, 0, -34]} rotation-y={0.35}>
        <mesh position={[0, 2.6, 0]} material={m.wall}><boxGeometry args={[8.4, 5.2, 12.6]} /></mesh>
        <mesh geometry={bg} position={[0, 5.18, 0]} material={m.roof} />
        <mesh position={[1.2, 1.6, 6.31]} material={m.win}><planeGeometry args={[0.9, 1.1]} /></mesh>
      </group>
      <group position={[11, 0, -30]} rotation-y={-0.4}>
        <mesh position={[0, 1.6, 0]} material={m.house}><boxGeometry args={[7, 3.2, 9]} /></mesh>
        <mesh geometry={hg} position={[0, 3.18, 0]} material={m.roof} />
        <mesh position={[-1.4, 1.5, 4.51]} material={m.win}><planeGeometry args={[1.1, 1.0]} /></mesh>
        <mesh position={[1.6, 1.5, 4.51]} material={m.win}><planeGeometry args={[1.1, 1.0]} /></mesh>
      </group>
      <Glow position={[-12.3, 1.7, -27.9]} size={4} color="#FFB060" opacity={0.5} />
      <Glow position={[10.5, 1.6, -25.9]} size={4.5} color="#FFB060" opacity={0.45} />
    </group>
  );
};
// the hills: a long low ridge of rounded humps, close enough to show through the fog as a silhouette
const hillsGeo = () => {
  const g = new THREE.PlaneGeometry(220, 26, 220, 26); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); const hgt = (8 + 4 * Math.sin(x / 13) + 3 * Math.sin(x / 5.7 + 1) + 1.5 * Math.sin(x / 2.3)) * Math.max(0, (y + 13) / 26); p.setXYZ(i, x, hgt - 0.5, -y * 1.5); }
  g.computeVertexNormals(); g.translate(0, 0, -52); return g;
};
// the sky: stars (points), the moon (a disc + halo) behind thin cloud (soft cards); none of it fogged
const skyStuff = () => {
  const N = 1400, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const a = rnd(i) * Math.PI * 2, e = 0.12 + rnd(i + 1) * 1.3, R = 300; pos[i * 3] = Math.cos(a) * Math.cos(e) * R; pos[i * 3 + 1] = Math.sin(e) * R; pos[i * 3 + 2] = Math.sin(a) * Math.cos(e) * R - 20;
    const b = 0.5 + rnd(i + 2) * 0.5; col[i * 3] = b * 0.85; col[i * 3 + 1] = b * 0.92; col[i * 3 + 2] = b; }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return g;
};
const moonTex = () => canvasTex("o_moon", 256, 256, (c, w, h) => {
  c.clearRect(0, 0, w, h); const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, "rgba(235,242,255,1)"); g.addColorStop(0.32, "rgba(225,235,255,1)"); g.addColorStop(0.36, "rgba(170,200,245,0.45)"); g.addColorStop(1, "rgba(120,160,230,0)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 12; i++) { c.fillStyle = `rgba(160,175,200,${0.15 + rnd(i) * 0.2})`; c.beginPath(); c.arc(w / 2 + (rnd(i + 1) - 0.5) * 60, h / 2 + (rnd(i + 2) - 0.5) * 60, 4 + rnd(i + 3) * 9, 0, Math.PI * 2); c.fill(); }
});
const cloudTex = () => canvasTex("o_cloud", 512, 256, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); const x = 40 + rnd(i) * (w - 80), y = h / 2 + (rnd(i + 1) - 0.5) * h * 0.4, r = 30 + rnd(i + 2) * 60;
    c.save(); c.translate(x, y); c.scale(r * 1.8, r * 0.6); g.addColorStop(0, "rgba(150,175,215,0.18)"); g.addColorStop(1, "rgba(150,175,215,0)"); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 1, 0, Math.PI * 2); c.fill(); c.restore(); }
});
// fallen leaves on the ground under the hero tree and along the rows
const leafCardTex = () => canvasTex("o_leafcard", 256, 256, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) {
    const x = 30 + rnd(i) * (w - 60), y = 30 + rnd(i + 1) * (h - 60), a = rnd(i + 2) * Math.PI * 2, L = 18 + rnd(i + 3) * 16;
    c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = `hsl(${95 + rnd(i + 4) * 30},${35 + rnd(i + 5) * 20}%,${22 + rnd(i + 6) * 16}%)`;
    c.beginPath(); c.ellipse(0, 0, L * 0.38, L, 0, 0, Math.PI * 2); c.fill(); c.restore();
  }
});
const FALLEN = new THREE.PlaneGeometry(0.05, 0.075); FALLEN.rotateX(-Math.PI / 2);
let FL = null;
const fallen = () => {
  if (FL) return FL;
  const N = 900, m = new THREE.InstancedMesh(FALLEN, new THREE.MeshStandardMaterial({ map: leafCardTex(), color: "#9A8A5A", roughness: 0.8, side: THREE.DoubleSide, alphaTest: 0.4 }), N);
  const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _V = new THREE.Vector3(), _S = new THREE.Vector3(1, 1, 1), _C = new THREE.Color();
  for (let i = 0; i < N; i++) {
    const a = rnd(i * 3) * Math.PI * 2, r = Math.sqrt(rnd(i * 5)) * 2.2;
    _V.set(0.17 + Math.cos(a) * r, 0.004 + rnd(i * 7) * 0.004, -0.325 + Math.sin(a) * r);
    if (_V.x > 0.5 && _V.z > -0.45) _V.y = -1;
    _Q.setFromEuler(_E.set((rnd(i * 11) - 0.5) * 0.3, rnd(i * 13) * 6.28, (rnd(i * 17) - 0.5) * 0.3)); _M.compose(_V, _Q, _S); m.setMatrixAt(i, _M);
    _C.setHSL(0.1 + rnd(i * 19) * 0.12, 0.45, 0.25 + rnd(i * 23) * 0.15); m.setColorAt(i, _C);
  }
  m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; m.frustumCulled = false; m.castShadow = false; m.receiveShadow = true; m.userData.noShadow = true;
  FL = m; return m;
};
// tall grass between the rows (instanced blades, taller than the lawn round the scene)
const TALL = (() => { const g = new THREE.PlaneGeometry(0.012, 0.42, 1, 4); g.translate(0, 0.21, 0); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setX(i, p.getX(i) * (1 - y / 0.45)); p.setZ(i, (y / 0.42) ** 2 * 0.08); } g.computeVertexNormals(); return g; })();
let TG2 = null;
const tallGrass = () => {
  if (TG2) return TG2;
  const N = 14000, m = new THREE.InstancedMesh(TALL, new THREE.MeshStandardMaterial({ color: "#5E7F58", roughness: 0.8, side: THREE.DoubleSide }), N);
  const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _V = new THREE.Vector3(), _S = new THREE.Vector3(), _C = new THREE.Color();
  for (let i = 0; i < N; i++) {
    const x = (rnd(i * 3) - 0.5) * 40, z = 4 - rnd(i * 5) * 40;
    _V.set(x, 0, z); if (Math.abs(x) < 3.6 && z > -3.2) _V.y = -2;
    _Q.setFromEuler(_E.set((rnd(i * 7) - 0.5) * 0.6, rnd(i * 11) * 6.28, (rnd(i * 13) - 0.5) * 0.6)); const s = 0.6 + rnd(i * 17) * 0.9; _S.set(s, s, s);
    _M.compose(_V, _Q, _S); m.setMatrixAt(i, _M); _C.setHSL(0.2 + rnd(i * 19) * 0.08, 0.3, 0.2 + rnd(i * 23) * 0.15); m.setColorAt(i, _C);
  }
  m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; m.frustumCulled = false; m.castShadow = false; m.receiveShadow = true; m.userData.noShadow = true;
  TG2 = m; return m;
};
// the fence receives the key's shadow (the hero crown's limbs fall across it) at 55 %: on the narrow rails the soft shadow-map blur otherwise
// reads as black stains rather than dappled shade
const softShadow = (m, key, k = 0.15) => {   // integrator: 0.55 still left hard black canopy blotches on the thin rails — a faint hint only
  m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace("#include <lights_fragment_begin>", THREE.ShaderChunk.lights_fragment_begin.split("? getShadow(").join(`? ${(1 - k).toFixed(3)} + ${k.toFixed(3)} * getShadow(`)); };
  m.customProgramCacheKey = () => key; return m;
};
export const Orchard = () => {
  const O = orchard();
  const M = useMemo(() => {
    const { map } = barkMaps();
    const wt = woodTex("c"), wh = woodTex("h"), et = endTex(); wh.colorSpace = THREE.NoColorSpace;
    for (const t of [wt, wh, et]) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return {
      bark: new THREE.MeshStandardMaterial({ map, roughness: 0.95, color: "#A9ADB6", vertexColors: true }),
      foliage: foliageMat(),
      apple: new THREE.MeshStandardMaterial({ color: "#4C2A30", roughness: 0.45 }),
      rail: softShadow(new THREE.MeshStandardMaterial({ map: wt, bumpMap: wh, bumpScale: 2.2, roughness: 0.9, color: "#A4ACB8", vertexColors: true }), "o_rail5"),
      end: softShadow(new THREE.MeshStandardMaterial({ map: et, bumpMap: et, bumpScale: 1.5, roughness: 0.92, color: "#9AA2AE", vertexColors: true }), "o_end5"),
      hills: new THREE.MeshStandardMaterial({ color: "#0F2540", roughness: 1.0 }),
      stars: new THREE.PointsMaterial({ size: 1.1, vertexColors: true, sizeAttenuation: true, fog: false, transparent: true, opacity: 0.85, depthWrite: false }),
      moon: new THREE.SpriteMaterial({ map: moonTex(), fog: false, depthWrite: false, transparent: true }),
      cloud: new THREE.SpriteMaterial({ map: cloudTex(), fog: false, depthWrite: false, transparent: true, opacity: 0.9 }),
      shade: new THREE.MeshBasicMaterial({ color: "#000000", transparent: true, opacity: 0.4, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
    };
  }, []);
  // the trunks and limbs: one instanced mesh per tree form; the foliage: every tree's cards in one instanced mesh
  const T = useMemo(() => {
    const _M = new THREE.Matrix4(), _T = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _S = new THREE.Vector3(), _P = new THREE.Vector3(), _C = new THREE.Color(), _N = new THREE.Vector3(), up = V(0, 1, 0);
    const wood = O.forms.map((F, v) => {
      const list = O.placed.filter((t) => t.v === v), m = new THREE.InstancedMesh(F.wood, M.bark, list.length);
      list.forEach((t, i) => { _M.compose(_P.set(t.x, 0, t.z), _Q.setFromAxisAngle(up, t.ry), _S.set(t.s, t.s, t.s)); m.setMatrixAt(i, _M); m.setColorAt(i, _C.setScalar(0.85 + 0.25 * rnd(i * 7 + v))); });
      m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; m.frustumCulled = false; return m;
    });
    const total = O.placed.reduce((s, t) => s + O.forms[t.v].cards.length, 0);
    const quad = (() => { const a = new THREE.PlaneGeometry(1, 1); return a; })();
    const cm = new THREE.InstancedMesh(quad, M.foliage, total), nrm = new Float32Array(total * 3);
    let i = 0;
    O.placed.forEach((t, n) => {
      const F = O.forms[t.v]; _T.compose(_P.set(t.x, 0, t.z), _Q.setFromAxisAngle(up, t.ry), _S.set(t.s, t.s, t.s));
      const far = sstep(8, 38, t.d);   // aerial perspective: farther trees sink into the navy
      F.cards.forEach(([p, s, nv, depth], c) => {
        const sd = n * 1000 + c, q = new THREE.Quaternion().setFromEuler(new THREE.Euler((rnd(sd) - 0.5) * 2.2, rnd(sd + 1) * 6.28, (rnd(sd + 2) - 0.5) * 2.2));
        _M.compose(p, q, _S.set(s, s * (0.85 + rnd(sd + 3) * 0.3), s)).premultiply(_T); cm.setMatrixAt(i, _M);
        _N.copy(nv).add(V(rnd(sd + 4) - 0.5, rnd(sd + 5) - 0.5, rnd(sd + 6) - 0.5).multiplyScalar(0.7)).normalize().applyQuaternion(_Q.setFromAxisAngle(up, t.ry));
        nrm[i * 3] = _N.x; nrm[i * 3 + 1] = _N.y; nrm[i * 3 + 2] = _N.z;
        const shade = (0.62 + 0.38 * (1 - depth)) * (0.85 + 0.15 * Math.max(0, nv.y)), h = 0.36 + 0.07 * rnd(sd + 7) + 0.1 * far, l = shade * (1 - 0.45 * far);
        cm.setColorAt(i, _C.setHSL(h, 0.25 + 0.1 * rnd(sd + 8), 0.5 * l)); i++;
      });
    });
    quad.setAttribute("aNrm", new THREE.InstancedBufferAttribute(nrm, 3));
    cm.instanceMatrix.needsUpdate = true; cm.instanceColor.needsUpdate = true; cm.frustumCulled = false; cm.userData.noShadow = true; cm.castShadow = false; cm.receiveShadow = true;
    // apples: a few in the crowns and under them (dark, real apple shape)
    const ap = [];
    O.placed.forEach((t, n) => { const F = O.forms[t.v]; _T.compose(_P.set(t.x, 0, t.z), _Q.setFromAxisAngle(up, t.ry), _S.set(t.s, t.s, t.s));
      F.apples.forEach((p) => ap.push(p.clone().applyMatrix4(_T)));
      for (let q = 0; q < (rnd(n * 5) < 0.5 ? 1 : 0); q++) { const a = rnd(n * 9 + q) * 6.28, r = (0.6 + rnd(n * 9 + q + 3) * 1.3) * t.s; ap.push(V(t.x + Math.cos(a) * r, 0.035, t.z + Math.sin(a) * r)); } });
    const am = new THREE.InstancedMesh(appleGeo(), M.apple, ap.length);
    ap.forEach((p, k) => { _M.compose(p, _Q.setFromEuler(new THREE.Euler(rnd(k) * 0.4, rnd(k + 1) * 6, 0)), _S.set(1, 1, 1)); am.setMatrixAt(k, _M); });
    am.instanceMatrix.needsUpdate = true; am.frustumCulled = false; am.userData.noShadow = true;
    return { wood, cards: cm, apples: am };
  }, []);
  // the fence's feet: soft contact shadows and tufts of grass at every post
  const feet = useMemo(() => {
    const blade = new THREE.PlaneGeometry(0.012, 0.3, 1, 3); blade.translate(0, 0.15, 0);
    const N = FENCE_POSTS.length * 40, m = new THREE.InstancedMesh(blade, new THREE.MeshStandardMaterial({ color: "#5E7F58", roughness: 0.8, side: THREE.DoubleSide }), N);
    const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _V = new THREE.Vector3(), _S = new THREE.Vector3(), _C = new THREE.Color();
    let i = 0; FENCE_POSTS.forEach(([x, z]) => { for (let q = 0; q < 40; q++, i++) { _V.set(x + (rnd(i) - 0.5) * 0.45, 0, z + (rnd(i + 1) - 0.5) * 0.45); _Q.setFromEuler(_E.set((rnd(i + 2) - 0.5) * 0.7, rnd(i + 3) * 6.28, (rnd(i + 4) - 0.5) * 0.7)); const s = 0.6 + rnd(i + 5); _S.set(s, s, s); _M.compose(_V, _Q, _S); m.setMatrixAt(i, _M); _C.setHSL(0.22 + rnd(i + 6) * 0.08, 0.35, 0.22 + rnd(i + 7) * 0.12); m.setColorAt(i, _C); } });
    m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; m.frustumCulled = false; m.userData.noShadow = true; return m;
  }, []);
  const fence = useMemo(fenceGeo, []), hills = useMemo(hillsGeo, []), stars = useMemo(skyStuff, []);
  return (
    <group>
      {T.wood.map((m, i) => <primitive key={i} object={m} />)}
      <primitive object={T.cards} />
      <primitive object={T.apples} />
      <mesh geometry={fence.side} material={M.rail} castShadow receiveShadow />
      <mesh geometry={fence.ends} material={M.end} castShadow receiveShadow />
      {FENCE_POSTS.map(([x, z], k) => <mesh key={k} position={[x, 0.002, z]} rotation-x={-Math.PI / 2} material={M.shade} userData={{ noShadow: true }}><circleGeometry args={[0.2, 20]} /></mesh>)}
      <primitive object={feet} />
      <mesh geometry={hills} material={M.hills} userData={{ noShadow: true }} />
      <primitive object={fallen()} />
      <primitive object={tallGrass()} />
      <Buildings />
      <points geometry={stars} material={M.stars} />
      <sprite position={[-70, 120, -240]} scale={[48, 48, 1]} material={M.moon} />
      <sprite position={[-60, 118, -230]} scale={[120, 34, 1]} material={M.cloud} />
      <sprite position={[-95, 128, -238]} scale={[90, 22, 1]} material={M.cloud} />
    </group>
  );
};
