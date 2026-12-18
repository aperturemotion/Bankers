// @ts-nocheck
// ★ V40 builder A — THE APPLE TREE (hook), rev 4 (Timur, 2026-12-01: "not realistic at all … the base too wide … make it straight … get rid of
//   the cuts … the sticks on top too thick and too straight"). An old orchard apple tree at night in the blue world:
//   · ONE seamless bark surface per limb: every trunk/limb/twig is a single swept tube along a smooth curve (no segment rings), continuous
//     UVs (bark tiles keep their real size), the radius easing smoothly, a collar where each branch leaves its parent, low gnarl + bark ridges
//     in the geometry and a non-repeating fissured-plate bark (procedural noise, albedo + relief);
//   · a STRAIGHT, moderately narrow trunk on TREE.base (r ≈ 16.6 cm where the reader's back leans on it), a modest root flare only at the foot;
//   · an open apple-tree crown: five scaffold limbs from the fork at ~1.5 m, then secondaries, tertiaries and short twigs/spurs (phyllotaxis,
//     strong taper down to 3 mm, bending and drooping), leaves along the twigs and in rosettes at their tips (folded leaf cards);
//   · the HERO fruiting branch passes 13 cm over HANG, and a short SPUR (a little bend, a knobbly bourse, a rosette of leaves) comes down from
//     it and ends exactly at the apple's stem (STEM_J). Until "10%" the apple's stem is bent to that joint (a_logoapple reads SPUR); at the tear
//     the stem leaves with the apple and the spur, freed of its weight, springs up and settles (a damped sway).
//   Crown branches are pruned out of the apple's fall column and out of the sight-lines from the apple to the opening close-up / pull-back,
//   so nothing crosses in front of it.  Local frame: the trunk's foot at TREE.base; +y up.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { wAt } from "./windows";

export const TREE = { base: [0.17, 0, -0.325] };   // (rev 3: the trunk stands right behind the reader, whose back leans on it)
export const HANG = [0.27, 2.3, 0.02];             // (rev 3) where the hero spur ends (the apple's stem hangs from here), world-local
export const STEM_J = [HANG[0] - 0.0015, HANG[1] + 0.002, HANG[2]];   // the joint: the top of the apple's stem = the spur's tip
// the crown's sway (a slow wind, rotation about the trunk's foot): the station applies the same to the hero apple
export const swayAt = (f) => ({ rz: 0.0045 * Math.sin(f / 37) + 0.0022 * Math.sin(f / 13.3 + 1), rx: 0.003 * Math.sin(f / 51 + 2) });
const _e = new THREE.Euler(), _v = new THREE.Vector3();
export const swayPt = (p, f) => {
  const s = swayAt(f); _e.set(s.rx, 0, s.rz); _v.set(p[0] - TREE.base[0], p[1] - TREE.base[1], p[2] - TREE.base[2]).applyEuler(_e);
  return [_v.x + TREE.base[0], _v.y + TREE.base[1], _v.z + TREE.base[2]];
};
// what the hero apple needs from the tree this frame (set by <Tree>, read by <LogoApple>): while `hold`, an apple whose stem top sits at the
// swayed HANG bends its stem to the spur's tip `j`
export const SPUR = { f: -1, hold: false, hang: null, j: null };
const TEN = () => { try { return wAt("10%"); } catch (e) { return 58; } };

// ── noise (deterministic, tileable) ─────────────────────────────────────────────────────────────────────────────────────────────
const fract = (x) => x - Math.floor(x);
const h2 = (i, j, s) => fract(Math.sin(i * 127.1 + j * 311.7 + s * 74.7) * 43758.5453);
const wrap = (k, p) => (p ? ((k % p) + p) % p : k);
const vnoise = (x, y, s = 0, px = 0, py = 0) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const x0 = wrap(xi, px), x1 = wrap(xi + 1, px), y0 = wrap(yi, py), y1 = wrap(yi + 1, py);
  const a = h2(x0, y0, s), b = h2(x1, y0, s), c = h2(x0, y1, s), d = h2(x1, y1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
export const fbm = (x, y, s = 0, px = 0, py = 0, oct = 4) => { let t = 0, a = 0.5, f = 1, n = 0; for (let o = 0; o < oct; o++) { t += a * vnoise(x * f, y * f, s + o * 13, px * f, py * f); n += a; a *= 0.5; f *= 2; } return t / n; };
export const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ── textures ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// apple bark: grey-brown plates split by a network of fine, wandering, mostly vertical fissures (iso-lines of stretched noise — no stripes,
// no repeats inside a tile), pale lichen in places; tileable both ways. "h" = the relief (plates high, fissures deep).
const BARK = { w: 512, h: 1024 };
let BARKF = null;
const barkField = () => BARKF ??= (() => {
  const { w, h } = BARK, H = new Float32Array(w * h), C = new Float32Array(w * h * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const u = x / w, v = y / h;
    const n1 = fbm(u * 9, v * 4, 3, 9, 4, 4), n2 = fbm(u * 19, v * 9, 7, 19, 9, 3), n3 = fbm(u * 48, v * 30, 11, 48, 30, 2);
    const f1 = 1 - sstep(0.0, 0.05, Math.abs(n1 - 0.5)), f2 = (1 - sstep(0.0, 0.035, Math.abs(n2 - 0.5))) * 0.7;
    const fiss = Math.max(f1, f2);
    const plate = 0.75 + 0.25 * n3;
    H[y * w + x] = plate * (1 - fiss * 0.92);
    const li = sstep(0.64, 0.76, fbm(u * 6, v * 3, 21, 6, 3, 3)) * (1 - fiss);
    let r = 0.36 + 0.1 * n3 + 0.05 * (n2 - 0.5), g = 0.33 + 0.09 * n3 + 0.04 * (n2 - 0.5), b = 0.3 + 0.08 * n3;
    r = r * (1 - li) + 0.5 * li; g = g * (1 - li) + 0.53 * li; b = b * (1 - li) + 0.46 * li;
    const k = 1 - fiss * 0.78; C[(y * w + x) * 3] = r * k; C[(y * w + x) * 3 + 1] = g * k; C[(y * w + x) * 3 + 2] = b * k;
  }
  return { H, C };
})();
const fieldTex = (key, kind) => canvasTex(key, BARK.w, BARK.h, (c, w, h) => {
  const { H, C } = barkField(), img = c.createImageData(w, h);
  for (let i = 0; i < w * h; i++) {
    if (kind === "h") { const q = Math.round(255 * H[i]); img.data[i * 4] = q; img.data[i * 4 + 1] = q; img.data[i * 4 + 2] = q; }
    else for (let k = 0; k < 3; k++) img.data[i * 4 + k] = Math.round(255 * Math.min(1, C[i * 3 + k]));
    img.data[i * 4 + 3] = 255;
  }
  c.putImageData(img, 0, 0);
});
export const barkMaps = () => {
  const map = fieldTex("t_bark4", "c"), bump = fieldTex("t_bark4h", "h");
  bump.colorSpace = THREE.NoColorSpace;
  for (const t of [map, bump]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  return { map, bump };
};
// an apple leaf: an oval with a pointed tip and a finely serrated edge, a pale midrib and curving side veins
export const leafTex = () => canvasTex("t_leaf4", 256, 384, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  const path = new Path2D(), N = 120, cx = w / 2;
  for (let i = 0; i <= N; i++) {
    const s = i <= N / 2 ? i / (N / 2) : 2 - i / (N / 2), side = i <= N / 2 ? 1 : -1;   // s: 0 at the stalk … 1 at the tip
    const yy = h - 8 - s * (h - 16), wid = Math.pow(Math.sin(Math.PI * Math.pow(s, 0.85)), 0.9) * (w * 0.43) * (1 - 0.15 * s);
    const x = cx + side * wid * (1 + 0.035 * Math.abs(Math.sin(s * 70)));
    if (i === 0) path.moveTo(x, yy); else path.lineTo(x, yy);
  }
  path.closePath();
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "#2F5A36"); g.addColorStop(0.5, "#4B7C4E"); g.addColorStop(1, "#2C5534");
  c.fillStyle = g; c.fill(path);
  c.save(); c.clip(path);
  for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "20,40,25" : "110,150,110"},${0.04 + rnd(i + 1) * 0.06})`; c.beginPath(); c.arc(rnd(i + 2) * w, rnd(i + 3) * h, 4 + rnd(i + 4) * 14, 0, 6.28); c.fill(); }
  c.strokeStyle = "rgba(190,220,180,0.5)"; c.lineWidth = 3.2; c.beginPath(); c.moveTo(cx, h - 4); c.quadraticCurveTo(cx + 3, h / 2, cx, 10); c.stroke();
  c.lineWidth = 1.3; c.strokeStyle = "rgba(170,205,160,0.33)";
  for (let k = 1; k < 10; k++) { const y = h - 16 - k * 33; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(cx, y); c.quadraticCurveTo(cx + sd * w * 0.18, y - 14, cx + sd * w * 0.38, y - 40); c.stroke(); } }
  c.restore();
});
export const appleTex = (key = "t_apple", hue = 0) => canvasTex(key, 512, 256, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#7E6A22"); g.addColorStop(0.12, "#9E2A18"); g.addColorStop(0.5, "#B3241A"); g.addColorStop(0.85, "#9A2416"); g.addColorStop(1, "#A88A2E");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) { const x = rnd(i + hue) * w, y0 = rnd(i + 11) * h * 0.6, l = 30 + rnd(i + 12) * 120; c.strokeStyle = `rgba(${rnd(i + 1) < 0.5 ? "200,60,35" : "110,14,12"},${0.08 + rnd(i + 2) * 0.14})`; c.lineWidth = 2 + rnd(i + 3) * 6; c.beginPath(); c.moveTo(x, y0); c.lineTo(x + (rnd(i + 4) - 0.5) * 12, y0 + l); c.stroke(); }
  for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(240,220,160,${0.18 + rnd(i + 6) * 0.3})`; c.fillRect(rnd(i + 7) * w, rnd(i + 8) * h, 1.5, 1.5); }
});
export const APPLE = { r: 0.046, top: 0.037, bottom: -0.0395 };
let AG = null;
export const appleGeo = () => AG ??= (() => {
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24, a = -Math.PI / 2 + t * Math.PI;
    let r = Math.cos(a) * APPLE.r * (1 + 0.1 * Math.sin(a + 0.6)), y = Math.sin(a) * 0.04 * (a > 0 ? 0.95 : 1.0);
    if (t < 0.08) y += (0.08 - t) * 0.06; if (t > 0.92) y -= (t - 0.92) * 0.1;
    pts.push(new THREE.Vector2(Math.max(0.0005, r), y));
  }
  const g = new THREE.LatheGeometry(pts, 40); g.computeVertexNormals(); g.computeBoundingBox();
  APPLE.bottom = g.boundingBox.min.y; APPLE.top = g.boundingBox.max.y;
  return g;
})();
export const appleMat = (key = "t_apple", glow = false) => new THREE.MeshPhysicalMaterial({ map: appleTex(key), roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.35, envMapIntensity: 0.5, color: "#6E6070",
  ...(glow ? { emissive: new THREE.Color("#FF6A3A"), emissiveMap: appleTex(key), emissiveIntensity: 0 } : {}) });
const stemMat = () => new THREE.MeshStandardMaterial({ color: "#4A3420", roughness: 0.8 });
export const Apple = ({ mat, position = [0, 0, 0], rotation = [0, 0, 0], stem = true }) => {
  const sm = useMemo(stemMat, []);
  return (
    <group position={position} rotation={rotation}>
      <mesh geometry={appleGeo()} material={mat} castShadow />
      {stem && <mesh position={[0.002, APPLE.top + 0.008, 0]} rotation-z={-0.18} material={sm}><cylinderGeometry args={[0.0018, 0.0026, 0.026, 6]} /></mesh>}
    </group>
  );
};

// ── the wood: seamless swept tubes ─────────────────────────────────────────────────────────────────────────────────────────────
const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);
const BARK_W = 0.21, BARK_H = 0.42;   // one bark tile in metres (round × along)
/** a branch: a smooth curve through pts; radius r0 at its base easing to r1 at its tip (`k` shapes the taper); `collar` swells its base */
export const mkBranch = (pts, r0, r1, lvl, o = {}) => { const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal"); return { pts, r0, r1, lvl, curve, L: curve.getLength(), k: o.k ?? 1.15, collar: o.collar ?? 0.28, root: o.root, tint: o.tint ?? 0, seed: o.seed ?? 0 }; };
export const radAt = (b, u) => b.r1 + (b.r0 - b.r1) * Math.pow(1 - u, b.k);
/** sweep a branch into an accumulator {P, N, UV, C, I}: radial × along vertices, parallel-transport frames, relief from noise */
export const sweep = (acc, b, radial, perM, relief = 1) => {
  const n = Math.max(3, Math.ceil(b.L * perM)), R = radial;
  const uRep = Math.max(1, Math.round((2 * Math.PI * b.r0) / BARK_W)), vOff = rnd(b.seed + 5) * 7;
  const T0 = b.curve.getTangentAt(0), Nn = Math.abs(T0.y) > 0.9 ? V(1, 0, 0) : UP.clone(); Nn.sub(T0.clone().multiplyScalar(Nn.dot(T0))).normalize();
  const ring = [], cen = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, s = u * b.L, c = b.curve.getPointAt(u), Ti = b.curve.getTangentAt(u);
    Nn.sub(Ti.clone().multiplyScalar(Nn.dot(Ti))).normalize(); const Bn = Ti.clone().cross(Nn);
    let r = radAt(b, u) * (1 + b.collar * Math.exp(-s / (b.r0 * 2.2)));
    if (i === n) r *= 0.35;   // the tip closes
    const pr = []; cen.push(c);
    for (let j = 0; j <= R; j++) {
      const a = (j / R) * Math.PI * 2, dir = Nn.clone().multiplyScalar(Math.cos(a)).add(Bn.clone().multiplyScalar(Math.sin(a)));
      let rr = r;
      if (relief > 0 && b.r0 > 0.012) {
        const ja = j % R, kk = Math.max(6, uRep * 6);
        rr *= 1 + relief * (0.07 * (fbm((ja / R) * 5, s * 1.1, b.seed, 5, 0, 3) - 0.5) + 0.05 * (fbm((ja / R) * kk, s * 2.2, b.seed + 9, kk, 0, 2) - 0.5));
      }
      if (b.root) rr += b.root(c, dir, s);
      const p = c.clone().addScaledVector(dir, rr);
      acc.P.push(p.x, p.y, p.z); acc.UV.push((j / R) * uRep, s / BARK_H + vOff); acc.N.push(0, 1, 0);
      // vertex colour: a per-branch tint; a cool grey-green bloom on the upper side of thick limbs; darker in the crotches
      const up = Math.max(0, dir.y) * (b.r0 > 0.03 ? 1 : 0.3), dk = 1 - 0.25 * Math.exp(-s / (b.r0 * 1.5)) * (b.lvl > 0 ? 1 : 0), t = 1 + b.tint;
      acc.C.push(dk * t * (1 - 0.1 * up), dk * t * (1 + 0.04 * up), dk * t * (1 - 0.04 * up));
      pr.push(acc.P.length / 3 - 1);
    }
    ring.push(pr);
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < R; j++) { const a = ring[i][j], b2 = ring[i][j + 1], c2 = ring[i + 1][j], d = ring[i + 1][j + 1]; acc.I.push(a, b2, c2, b2, d, c2); }
  // normals from the displaced grid (central differences round and along; the seam column shares its neighbours), pointing away from the axis
  const P = acc.P, at = (q) => V(P[q * 3], P[q * 3 + 1], P[q * 3 + 2]);
  for (let i = 0; i <= n; i++) for (let j = 0; j <= R; j++) {
    const jm = j === 0 ? R - 1 : j - 1, jp = j === R ? 1 : j + 1, im = Math.max(0, i - 1), ip = Math.min(n, i + 1);
    const dA = at(ring[i][jp]).sub(at(ring[i][jm])), dS = at(ring[ip][j]).sub(at(ring[im][j]));
    const q = ring[i][j], nn = dA.cross(dS).normalize();
    if (!isFinite(nn.x) || nn.lengthSq() < 0.5) nn.copy(at(q).sub(cen[i]).normalize());
    if (nn.dot(at(q).sub(cen[i])) < 0) nn.negate();
    acc.N[q * 3] = nn.x; acc.N[q * 3 + 1] = nn.y; acc.N[q * 3 + 2] = nn.z;
  }
};
export const newAcc = () => ({ P: [], N: [], UV: [], C: [], I: [] });
export const accGeo = (acc) => {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(acc.P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(acc.N, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(acc.UV, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(acc.C, 3));
  g.setIndex(acc.I); g.computeBoundingSphere(); return g;
};
/** grow a wandering branch path: start p0 heading d0, `len` long; o.bend (randomness), o.up (rising early), o.droop (sagging late) */
export const growPts = (p0, d0, len, sd, o) => {
  const pts = [p0.clone()]; let p = p0.clone(); const d = d0.clone().normalize(), n = Math.max(3, Math.round(len / (o.seg ?? 0.14)));
  for (let k = 1; k <= n; k++) {
    const t = k / n;
    d.add(V(rnd(sd + k * 7) - 0.5, (rnd(sd + k * 7 + 1) - 0.5) * 0.7, rnd(sd + k * 7 + 2) - 0.5).multiplyScalar(o.bend));
    d.y += (o.up ?? 0) * (1 - t) - (o.droop ?? 0) * t; d.normalize();
    p = p.clone().addScaledVector(d, len / n); pts.push(p);
  }
  return pts;
};
/** a perpendicular to t, turned by angle phi round it */
export const perp = (t, phi) => { const a = Math.abs(t.y) > 0.9 ? V(1, 0, 0) : UP; const n = a.clone().sub(t.clone().multiplyScalar(a.dot(t))).normalize(), b = t.clone().cross(n); return n.multiplyScalar(Math.cos(phi)).add(b.multiplyScalar(Math.sin(phi))); };
/** grow children along a branch, recursively (apple-tree habit: laterals spread wide and droop, twigs short and many) */
export const growKids = (out, par, cfg, blocked, sd) => {
  const lvl = par.lvl + 1; if (lvl > cfg.maxL) return;
  const C = cfg.lv[lvl]; let s = par.L * C.from, phi = rnd(sd) * 6.28, k = 0;
  while (s < par.L * 0.96) {
    const u = s / par.L, pr = radAt(par, u), p = par.curve.getPointAt(u), t = par.curve.getTangentAt(u);
    phi += 2.4 + (rnd(sd + k * 3) - 0.5) * 0.5;
    const side = perp(t, phi), ang = C.ang * (0.8 + 0.4 * rnd(sd + k * 5 + 1));
    const d = t.clone().multiplyScalar(Math.cos(ang)).add(side.multiplyScalar(Math.sin(ang))); d.y += C.lift ?? 0; d.normalize();
    const len = C.len * (0.6 + 0.6 * rnd(sd + k * 5 + 2)) * (1 - C.shorten * u);
    const r0 = Math.min(pr * C.rk, C.rmax), r1 = Math.min(C.r1, r0 * 0.7);
    if (len > 0.03 && r0 > 0.0022) {
      let pts = growPts(p, d, len, sd * 7 + k * 131 + lvl, C);
      const cut = pts.findIndex((q, i) => i > 0 && blocked(q, lvl));
      if (cut !== -1) pts = pts.slice(0, cut);
      if (pts.length >= 3) {
        const b = mkBranch(pts, r0, r1, lvl, { seed: sd + k, tint: (rnd(sd + k * 9) - 0.5) * 0.16, collar: C.collar ?? 0.25 });
        out.push(b); growKids(out, b, cfg, blocked, Math.floor(sd * 3.1 + k * 17 + 5));
      }
    }
    s += C.step * (0.7 + 0.6 * rnd(sd + k * 5 + 3)); k++;
  }
};
/** leaves along a twig (alternate, every `every` m over its outer part) and a rosette at its tip → out: [pos, leaf axis, scale, seed] */
export const twigLeaves = (out, b, every, sd, tipN = 5) => {
  let s = b.L * 0.3, k = 0;
  const put = (p, t, phi, sc) => { const side = perp(t, phi); const d = t.clone().multiplyScalar(0.55).add(side.multiplyScalar(0.85)); d.y += 0.25; d.normalize(); out.push([p.clone().addScaledVector(d, 0.006), d, sc, sd + k]); };
  while (s < b.L - 0.015) { const u = s / b.L; put(b.curve.getPointAt(u), b.curve.getTangentAt(u), k * 2.6 + rnd(sd + k) * 0.8, 0.75 + rnd(sd + k * 3) * 0.4); s += every * (0.7 + 0.6 * rnd(sd + k * 7)); k++; }
  const tp = b.curve.getPointAt(1), tt = b.curve.getTangentAt(1);
  for (let i = 0; i < tipN; i++, k++) { const side = perp(tt, i * 2.4 + rnd(sd + i)); const d = tt.clone().multiplyScalar(0.7).add(side.multiplyScalar(0.7 + 0.3 * rnd(sd + i * 5))); d.y += 0.3; d.normalize(); out.push([tp.clone(), d, 0.85 + rnd(sd + i * 11) * 0.4, sd + k]); }
};

// ── the hero tree ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const TRUNK_TOP = 1.8;
export const TRUNK_R = (y) => (0.173 + 0.012 * (Math.exp(-y / 0.35) - Math.exp(-0.45 / 0.35)) - 0.016 * Math.max(0, y - 0.45)) * (1 - 0.72 * sstep(1.42, 1.8, y));   // r(0.45) = 0.173 (the reader's back rests on it); above 1.42 m it narrows into the crotch, inside the scaffolds
// the sight-lines kept clear: from the apple toward the opening close-up and along the pull-back (frames 0 → ~84)
const A0 = V(HANG[0], HANG[1] - 0.045, HANG[2]);
const CAMS = [V(HANG[0] + 0.16, HANG[1] - 0.2, HANG[2] + 0.8), V(0.65, 2.05, 2.7), V(1.02, 1.97, 4.6)].map((c) => c.sub(A0).normalize());
const inCone = (p, slope = 0.2, r0 = 0.05) => { const q = p.clone().sub(A0); for (const d of CAMS) { const t = q.dot(d); if (t > 0.0 && t < 4) { const pd = q.clone().addScaledVector(d, -t).length(); if (pd < r0 + slope * t) return true; } } return false; };
const inFall = (p, r = 0.13) => Math.hypot(p.x - HANG[0], p.z - HANG[2]) < r && p.y < HANG[1] + 0.02 && p.y > 0.5;
const nearReader = (p) => p.y < 1.55 && Math.hypot(p.x - 0.28, p.z - 0.1) < 1.0;
const blockedHero = (p, lvl) => inFall(p, 0.12 + 0.02 * (4 - Math.min(4, lvl))) || inCone(p, 0.17, 0.05) || nearReader(p);

let TG = null;
const treeGeo = () => {
  if (TG) return TG;
  const B = V(...TREE.base), br = [];
  // the trunk: straight on its axis (a centimetre of natural wander), tapering gently (TRUNK_R); a modest root flare of five buttresses at the foot
  const tp = [-0.08, 0.4, 0.8, 1.2, 1.55, TRUNK_TOP].map((y, i) => V(B.x + 0.006 * Math.sin(i * 1.7), y, B.z + 0.005 * Math.cos(i * 2.3)));
  const R0 = TRUNK_R(0);
  const trunk = mkBranch(tp, R0, R0, 0, { k: 1, collar: 0, seed: 3, root: (c, dir) => {
    const y = c.y, a = Math.atan2(dir.z, dir.x), lobe = Math.pow(0.5 + 0.5 * Math.cos(5 * a + 0.7), 2);
    return (0.014 + 0.06 * lobe) * Math.exp(-Math.max(0, y) / 0.085) + (y < 0 ? 0.03 : 0) + (TRUNK_R(Math.max(0, y)) - R0);
  } });
  br.push(trunk);
  // five scaffold limbs from the fork (they start inside the trunk and turn out of it); the first is the HERO limb toward +x
  const fork = (y) => V(B.x, y, B.z), scaff = [];
  const S1 = mkBranch([fork(1.3).add(V(0.03, 0, 0.005)), V(0.2, 1.6, -0.31), V(0.3, 1.83, -0.27), V(0.47, 2.06, -0.21), V(0.67, 2.28, -0.16), V(0.9, 2.5, -0.12), V(1.17, 2.69, -0.08), V(1.47, 2.8, -0.05), V(1.78, 2.82, -0.02)], 0.105, 0.012, 1, { k: 1.3, collar: 0.06, seed: 41 });
  scaff.push(S1);
  [[-0.65, 0.75, 1.38, 1.9, 91], [-1, -0.15, 1.33, 2.0, 92], [-0.2, -1, 1.4, 1.85, 93], [0.75, -0.65, 1.3, 1.8, 94]].forEach(([dx, dz, y0, len, sd]) => {
    const pts = growPts(fork(y0 - 0.06).add(V(dx * 0.03, 0, dz * 0.03)), V(dx * 0.42, 1, dz * 0.42).normalize(), len, sd * 13, { bend: 0.2, up: -0.05, droop: 0.2, seg: 0.18 });
    for (let k = 1; k < pts.length; k++) { const t = k / (pts.length - 1); pts[k].x += dx * 0.28 * t * len; pts[k].z += dz * 0.28 * t * len; pts[k].y -= 0.09 * t * t * len; }   // spread out, sag at the ends
    scaff.push(mkBranch(pts, 0.092 + 0.012 * rnd(sd), 0.011, 1, { k: 1.3, collar: 0.06, seed: sd }));
  });
  br.push(...scaff);
  // the hero fruiting branch: off S1, back to the left over the apple (13 cm above HANG, 5 cm behind it), on toward the crown's middle
  const near = (b, p) => { let best = 0, bd = 1e9; for (let i = 0; i <= 200; i++) { const d = b.curve.getPointAt(i / 200).distanceTo(p); if (d < bd) { bd = d; best = i / 200; } } return best; };
  const pL = S1.curve.getPointAt(near(S1, V(0.62, 2.22, -0.17)));
  const L = mkBranch([pL, V(0.55, 2.33, -0.115), V(0.44, 2.405, -0.07), V(0.33, 2.432, -0.05), V(0.22, 2.45, -0.035), V(0.1, 2.5, -0.01), V(-0.03, 2.58, 0.03), V(-0.15, 2.67, 0.08)], 0.032, 0.005, 2, { k: 1.3, collar: 0.2, seed: 61 });
  br.push(L);
  // the SPUR: from the fruiting branch down to the apple's stem, a little bend, ending in the bourse knob over STEM_J
  const J = V(...STEM_J), pS = L.curve.getPointAt(near(L, V(0.232, 2.445, -0.04)));
  const spur = mkBranch([pS, V(0.243, 2.405, -0.024), V(0.256, 2.36, -0.006), V(0.265, 2.326, 0.01), J.clone().add(V(0.0003, 0.0075, 0))], 0.0062, 0.0046, 3, { k: 1, collar: 0.35, seed: 71 });
  // everything else: secondaries, tertiaries, twigs (pruned out of the fall column, the sight-lines and the reader's space)
  const cfg = { maxL: 4, lv: [null, null,
    { from: 0.2, step: 0.22, ang: 0.95, lift: 0.05, len: 1.0, shorten: 0.55, rk: 0.55, rmax: 0.045, r1: 0.005, bend: 0.32, up: 0.12, droop: 0.34, seg: 0.12, collar: 0.22 },
    { from: 0.12, step: 0.14, ang: 1.0, lift: 0.08, len: 0.42, shorten: 0.5, rk: 0.55, rmax: 0.016, r1: 0.0032, bend: 0.45, up: 0.2, droop: 0.25, seg: 0.08, collar: 0.25 },
    { from: 0.15, step: 0.05, ang: 0.9, lift: 0.25, len: 0.13, shorten: 0.4, rk: 0.6, rmax: 0.0055, r1: 0.0024, bend: 0.5, up: 0.3, droop: 0.1, seg: 0.04, collar: 0.3 }] };
  scaff.forEach((s, i) => growKids(br, s, cfg, blockedHero, 1000 + i * 77));
  growKids(br, L, cfg, (p, lvl) => blockedHero(p, lvl) || p.distanceTo(A0) < 0.14, 3000);
  // the leaves
  const lv = [];
  br.forEach((b, i) => { if (b.lvl >= 3) twigLeaves(lv, b, 0.03, i * 37, b.lvl === 4 ? 7 : 4); else if (b.lvl === 2 && b.r1 < 0.008) twigLeaves(lv, b, 0.06, i * 41, 4); });
  const leafOK = (p) => !inCone(p, 0.16, 0.06) && !inFall(p, 0.1) && p.distanceTo(A0) > 0.1 && p.y > 1.5;
  const leavesL = lv.filter(([p]) => leafOK(p));
  // the spur's own rosette (behind / above / left of the stem: never in front of the apple or on the logo leaf)
  const ros = [[-0.6, 0.55, -0.35, 1.05], [-0.15, 0.75, -0.65, 1.15], [0.35, 0.6, -0.75, 1.0], [-0.85, 0.25, 0.05, 0.95], [-0.35, 0.85, 0.1, 0.9], [0.1, 0.35, -0.95, 1.1]]
    .map(([x, y, z, s], i) => [J.clone().add(V(0, 0.012, -0.002)), V(x, y, z).normalize(), s, 9000 + i]);
  // apples among the leaves (not the hero): hanging under some twig tips, away from the hero
  const apples = [];
  br.forEach((b, i) => { if (b.lvl === 3 && apples.length < 5 && rnd(i * 13) < 0.08) { const p = b.curve.getPointAt(1); if (p.y > 2.1 && p.y < 3.6 && p.distanceTo(A0) > 0.9 && !inCone(p, 0.5, 0.3)) apples.push([p.x, p.y - 0.06, p.z]); } });
  const acc = newAcc(), thin = newAcc();
  br.forEach((b) => sweep(b.lvl >= 2 && b.r0 < 0.02 ? thin : acc, b, b.lvl === 0 ? 44 : b.lvl === 1 ? 20 : b.lvl === 2 ? (b.r0 > 0.02 ? 12 : 8) : b.lvl === 3 ? 6 : 4, b.lvl === 0 ? 36 : b.lvl === 1 ? 14 : b.lvl === 2 ? 10 : 14, b.lvl === 0 ? 1 : 0.7));
  const sacc = newAcc(); sweep(sacc, spur, 8, 120, 0);
  // the bourse knob at the spur's tip: a knobbly swelling the stem grows from
  const knob = new THREE.SphereGeometry(0.006, 14, 10); knob.scale(1, 1.2, 1);
  { const p = knob.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + 0.05 * Math.sin(p.getX(i) * 900) * Math.cos(p.getZ(i) * 800); p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k); } knob.computeVertexNormals();
    knob.setAttribute("color", new THREE.Float32BufferAttribute(new Array(p.count * 3).fill(0.9), 3)); }
  knob.translate(J.x, J.y + 0.0052, J.z);
  TG = { g: accGeo(acc), thin: accGeo(thin), spur: accGeo(sacc), knob, spurBase: pS, spurTip: J, leaves: leavesL, rosette: ros, apples, count: br.length };
  return TG;
};
// the leaf: a folded card (a V along the midrib, the tip curling down a little), its stalk at the origin, pointing +y
export const LEAF = (() => { const g = new THREE.PlaneGeometry(0.05, 0.078, 2, 4); g.translate(0, 0.039, 0); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, Math.abs(x) * 0.35 - 0.12 * (y / 0.078) ** 2 * 0.078); } g.computeVertexNormals(); return g; })();
const leafMatHero = () => new THREE.MeshStandardMaterial({ map: leafTex(), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.7, envMapIntensity: 0.35, color: "#94B4B8", emissive: new THREE.Color("#14303A"), emissiveMap: leafTex(), emissiveIntensity: 0.35 });
const leafInst = (list, mat) => {
  const m = new THREE.InstancedMesh(LEAF, mat, list.length);
  const _M = new THREE.Matrix4(), _C = new THREE.Color(), X = V(0, 0, 0), Z = V(0, 0, 0), S = V(1, 1, 1), Q = new THREE.Quaternion(), R = new THREE.Matrix4();
  list.forEach(([p, d, sc, sd], i) => {
    const Y = d.clone().normalize(); Z.copy(UP).addScaledVector(Y, -UP.dot(Y)); if (Z.lengthSq() < 1e-6) Z.set(1, 0, 0); Z.normalize();
    Z.applyAxisAngle(Y, (rnd(sd * 3 + 1) - 0.5) * 1.6); X.copy(Y).cross(Z);
    R.makeBasis(X, Y, Z); Q.setFromRotationMatrix(R); S.set(sc, sc * (0.92 + rnd(sd * 7) * 0.16), sc);
    _M.compose(p, Q, S); m.setMatrixAt(i, _M);
    const two = rnd(sd * 41) < 0.3; _C.setHSL(two ? 0.26 + rnd(sd * 23) * 0.05 : 0.33 + rnd(sd * 23) * 0.07, two ? 0.32 : 0.4, two ? 0.4 + rnd(sd * 29) * 0.1 : 0.27 + rnd(sd * 29) * 0.13); m.setColorAt(i, _C);
  });
  m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; m.frustumCulled = false; m.castShadow = false; m.receiveShadow = true; m.userData.noShadow = true;
  return m;
};
let LM = null;
const leaves = () => LM ??= (() => { const { leaves: l, rosette } = treeGeo(), mat = leafMatHero(); return { crown: leafInst(l, mat), rosette: leafInst(rosette, mat) }; })();
// the spur's spring after the tear: freed of the apple's weight it lifts and settles (rotation about its base, damped)
const spurLift = (f) => { const dt = f - TEN(); if (dt <= 0) return 0; return 0.1 * (1 - Math.exp(-dt / 10) * Math.cos(dt / 2.4)); };
/** <Tree f /> — the tree (sways with swayAt(f)) */
export const Tree = ({ f = 0 }) => {
  const G = treeGeo();
  const lv = leaves();
  const bark = useMemo(() => { const { map, bump } = barkMaps(); return new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 3.2, roughness: 0.94, color: "#B9BCC4", vertexColors: true }); }, []);
  // young wood (twigs, spurs, thin laterals): smoother grey-brown bark — the same plates at a third of the size, low contrast, no relief
  const twigM = useMemo(() => { const { map } = barkMaps(), m2 = map.clone(); m2.repeat.set(3, 3); m2.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: m2, roughness: 0.8, color: "#9C948E", vertexColors: true }); }, []);
  const knobM = useMemo(() => { const m = new THREE.MeshStandardMaterial({ map: barkMaps().map.clone(), color: "#6A625C", roughness: 0.8 }); m.map.repeat.set(0.15, 0.15); m.map.needsUpdate = true; return m; }, []);
  const am = useMemo(() => appleMat("t_apple_b"), []);
  const s = swayAt(f), Bs = TREE.base;
  // tell the hero apple where its stem joins (until the tear)
  SPUR.f = f; SPUR.hold = f < TEN(); SPUR.hang = swayPt(HANG, f); SPUR.j = swayPt(STEM_J, f);
  const sb = G.spurBase, ax = useMemo(() => G.spurTip.clone().sub(sb).cross(UP).normalize(), []);
  const q = new THREE.Quaternion().setFromAxisAngle(ax, spurLift(f));
  return (
    <group position={Bs} rotation={[s.rx, 0, s.rz]}>
      <group position={[-Bs[0], -Bs[1], -Bs[2]]}>
        <mesh geometry={G.g} material={bark} castShadow receiveShadow />
        <mesh geometry={G.thin} material={twigM} castShadow receiveShadow />
        <primitive object={lv.crown} />
        <group position={sb} quaternion={q}>
          <group position={[-sb.x, -sb.y, -sb.z]}>
            <mesh geometry={G.spur} material={twigM} castShadow receiveShadow />
            <mesh geometry={G.knob} material={knobM} castShadow />
            <primitive object={lv.rosette} />
          </group>
        </group>
        {G.apples.map((p, i) => <Apple key={i} mat={am} position={p} rotation={[0.3 * rnd(i), rnd(i + 3) * 6, 0.2 * (rnd(i + 5) - 0.5)]} />)}
      </group>
    </group>
  );
};
export const TREE_GEO = () => treeGeo();
export const TREE_STATS = () => { const G = treeGeo(); return { branches: G.count, leaves: G.leaves.length, verts: G.g.attributes.position.count, apples: G.apples.length }; };
// ── the ground: dark night grass (a texture of blades and earth) and instanced tufts of real blades round the scene ────────────────
const grassTex = () => canvasTex("t_grass", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#1A2A22"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000; i++) { const x = rnd(i) * w, y = rnd(i + 1) * h, l = 4 + rnd(i + 2) * 12; c.strokeStyle = `rgba(${60 + rnd(i + 3) * 50},${90 + rnd(i + 4) * 60},${60 + rnd(i + 5) * 40},${0.25 + rnd(i + 6) * 0.35})`; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rnd(i + 7) - 0.5) * 4, y - l); c.stroke(); }
  for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(30,22,14,${0.2 + rnd(i + 9) * 0.3})`; c.beginPath(); c.arc(rnd(i + 10) * w, rnd(i + 11) * h, 3 + rnd(i + 12) * 10, 0, Math.PI * 2); c.fill(); }
});
const BLADE = (() => { const g = new THREE.PlaneGeometry(0.008, 0.11, 1, 3); g.translate(0, 0.055, 0); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setX(i, p.getX(i) * (1 - y / 0.12)); p.setZ(i, (y / 0.11) ** 2 * 0.03); } g.computeVertexNormals(); return g; })();
let GM = null;
export const Ground = ({ holes = [] }) => {
  const mats = useMemo(() => { const t = grassTex(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(60, 60); return { ground: new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, color: "#B9C8C0" }) }; }, []);
  const tufts = useMemo(() => {
    if (GM) return GM;
    const N = 9000, m = new THREE.InstancedMesh(BLADE, new THREE.MeshStandardMaterial({ color: "#4F7A52", roughness: 0.8, side: THREE.DoubleSide }), N);
    const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _V = new THREE.Vector3(), _S = new THREE.Vector3(), _C = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const cx = -3 + rnd(i * 3) * 7.5, cz = -2.5 + rnd(i * 5) * 5.5;
      _V.set(cx + (rnd(i * 7) - 0.5) * 0.08, 0, cz + (rnd(i * 11) - 0.5) * 0.08);
      if (holes.some(([x0, x1, z0, z1]) => _V.x > x0 && _V.x < x1 && _V.z > z0 && _V.z < z1)) _V.y = -1;
      _Q.setFromEuler(_E.set((rnd(i * 13) - 0.5) * 0.5, rnd(i * 17) * 6.28, (rnd(i * 19) - 0.5) * 0.5));
      const s = 0.6 + rnd(i * 23) * 0.9; _S.set(s, s, s); _M.compose(_V, _Q, _S); m.setMatrixAt(i, _M);
      _C.setHSL(0.28 + rnd(i * 29) * 0.06, 0.35, 0.22 + rnd(i * 31) * 0.14); m.setColorAt(i, _C);
    }
    m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; m.frustumCulled = false; m.castShadow = false; m.receiveShadow = true; m.userData.noShadow = true;
    GM = m; return m;
  }, []);
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} material={mats.ground} receiveShadow><planeGeometry args={[240, 240]} /></mesh>
      <primitive object={tufts} />
    </group>
  );
};
