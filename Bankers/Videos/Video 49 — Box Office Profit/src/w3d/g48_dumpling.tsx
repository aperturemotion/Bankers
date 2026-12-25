// @ts-nocheck
// ★ V48 rev 1, builder G — THE PAN OF DUMPLINGS: hand-pleated pot-stickers (soft dough, pinched pleats, a flat base fried brown and crisp, a film of oil,
//   toasted sesame), a sand-cast iron skillet (pebbled skin, two pour lips, a wall with thickness, a handle with its thumb groove and hanging eye),
//   the round oak board it is set down on, and the steam. Metres; each stands on y = 0 of its own group.
import React, { useMemo } from "react";
import * as THREE from "three";
import { rnd } from "./kit";
import { M, Inst, Blob, T, mat4, at } from "./c48_kit";
import { memo, vn, fbm, wor, ss, cl, norTex, greyTex, pxTex, surf, refl, hex, mix3, mergeC } from "./g48_tex";

// ── one dumpling: half-length a along x, belly towards +z, seam on top ─────────────────────────────────────────────────────────────────
const DO = hex("#DDBE88"), DW = hex("#EFDDB2"), DS = hex("#BE8E50"), TO = hex("#D5872F"), BR = hex("#99501A"), CH = hex("#54260C");
const dumplingG = (sd) => memo("dump" + sd, () => {
  const a = 0.0320, H = 0.0242, D = 0.0152, np = 7, w0 = 9 * sd;
  return surf(80, 56, (u, v) => {
    const X = u * 2 - 1, ax = Math.abs(X), k = Math.pow(Math.max(0, 1 - Math.pow(ax, 2.8)), 0.50), f = (v - 0.5) * 6.283185, af = Math.abs(f), front = f > 0 ? 1 : 0;   // f = 0 at the seam
    // pleats: soft overlapping folds pinched at the seam, dying out half-way down the belly, all leaning towards the middle
    const ph = (X * np) / 2 + (X > 0 ? -1 : 1) * af * 0.42 + 0.25 * Math.sin(X * 5 + sd), fr = ph - Math.floor(ph), saw = 0.5 - 0.5 * Math.cos(6.283185 * Math.pow(fr, 1.55)), amp = (front ? 1 : 0.6) * ss(0.05, 0.26, af) * Math.pow(1 - ss(0.35, 1.35, af), 1.2) * Math.min(1, k * 1.5), crease = Math.exp(-Math.pow((fr < 0.5 ? fr : fr - 1) / 0.13, 2));
    const pinch = Math.exp(-Math.pow(af / 0.40, 2)), belly = Math.pow(Math.sin(af), 0.9) * (1 - 0.78 * pinch) * (1 + 0.14 * Math.sin(af * 2 + 0.3));
    let y = H * k * (0.46 + 0.54 * Math.cos(f)) + H * 0.17 * k * Math.exp(-Math.pow(af / 0.17, 2)) * (1 + 0.12 * Math.sin(ph * 6.283));   // the pinched crest
    let z = Math.sign(f) * D * Math.pow(k, 0.85) * belly * (1 + 0.05 * Math.sin(X * 4 + w0)) + 0.0011 * Math.exp(-Math.pow(af / 0.22, 2)) * Math.sin(ph * 6.283 + 1);
    const lump = 0.0016 * (fbm(X * 2.4 + w0, af * 1.8 + sd * 5, 3) - 0.5) * k; z += Math.sign(f) * (amp * 0.0045 * (saw - 0.45) + lump); y += amp * 0.0007 * (saw - 0.45) + lump * 0.6;
    const flat = 0.0044, e0 = (y - flat) / 0.0013; y = flat + 0.0013 * (e0 > 30 ? e0 : Math.log(1 + Math.exp(e0))); y += 0.0062 * Math.pow(ax, 4) - (flat - 0.0004);   // the flat fried base
    const x = X * a * (1 - 0.06 * Math.cos(f)), bend = 0.0125 * X * X;
    // colour: thin dough lets the filling's warmth through; the crest is dry and pale; golden brown climbs from the crisp base with a ragged edge
    const n = fbm(X * 6 + w0, f * 1.6 + 20, 4), n2 = vn(X * 26 + w0, f * 8 + 7), sk = vn(X * 80 + w0, f * 34);
    let c = mix3(DO, DW, cl(0.30 + 0.55 * pinch + 0.9 * (n - 0.5) + 0.45 * amp * (saw - 0.4))); c = mix3(c, DS, cl(0.85 * crease * amp + 0.30 * (1 - k) * (1 - pinch)));
    c = mix3(c, TO, 0.28 * ss(0.60, 0.80, n) * (0.4 + 0.6 * n2) + 0.30 * pinch * ss(0.60, 0.80, n2) + 0.25 * ss(0.86, 1, ax));
    const hb = y - 0.0062 * Math.pow(ax, 4) - 0.0004 + 0.0060 * (n - 0.5) + 0.0018 * (n2 - 0.5), fry = 1 - ss(0.0046, 0.0112, hb), crisp = 1 - ss(0.0010, 0.0066, hb); c = mix3(c, TO, 0.92 * fry); c = mix3(c, BR, 0.90 * crisp);
    if (af > 2.2) { const q = wor(X * 7 + w0, z * 520, 256, 256), e = Math.max(ax, Math.abs(z) / D); c = mix3(c, CH, cl(0.55 * ss(0.66, 0.98, e) + 0.50 * ss(0.50, 0.22, q[0]) * ss(0.35, 0.65, n))); c = mix3(c, hex("#E3A54E"), 0.50 * ss(0.45, 0.75, n2) * (1 - ss(0.5, 0.9, e))); }
    c = c.map((q) => q * (0.975 + 0.04 * sk)); return { p: [x, y, z + bend], c, t: [x, f * 0.012] };
  }, { wrapV: true, solid: true });
});
const doughM = () => memo("doughM", () => { const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.85, clearcoatRoughness: 0.15, emissive: "#8A5420", emissiveIntensity: 0.05, normalMap: norTex("doughN", 256, 256, (u, v) => 0.7 * fbm(u * 24, v * 24, 3, 24, 24) + 0.3 * ss(0.35, 0.1, wor(u * 18, v * 18, 18, 18)[0]), 3, { rep: [40, 40] }) }); m.normalScale.set(0.14, 0.14); return refl(m, 0.40); });

// ── the skillet ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const PAN = { R: 0.0865, h: 0.034, foot: 0.071 };
const ironN = () => norTex("ironN", 512, 512, (u, v) => { const w = wor(u * 46, v * 46, 46, 46); return 0.62 * (1 - ss(0.0, 0.75, w[0])) * (0.5 + 0.5 * w[2]) + 0.5 * fbm(u * 60, v * 60, 3, 60, 60); }, 3.4, { rep: [20, 20] });
const ironR = () => greyTex("ironR", 512, 512, (u, v) => 0.46 + 0.30 * (fbm(u * 7, v * 7, 4, 7, 7) - 0.5) * 2 + 0.10 * vn(u * 90, v * 90, 90, 90), { rep: [9, 9] });
const ironM = () => memo("ironM", () => { const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, metalness: 0.45, roughness: 1, roughnessMap: ironR(), normalMap: ironN(), clearcoat: 0.18, clearcoatRoughness: 0.45 }); m.normalScale.set(0.42, 0.42); return refl(m, 0.7); });
const FE = hex("#34363B"), FD = hex("#17181B"), FW = hex("#6C6E74"), FO = hex("#3A2A1E");
const panG = () => memo("panG", () => {
  const { R, h, foot } = PAN, P = [[0, 0.0014], [foot * 0.90, 0.0014], [foot * 0.92, 0], [foot, 0], [foot * 1.03, 0.0022], [R * 0.93, h * 0.55], [R * 0.985, h * 0.80], [R * 1.0, h * 0.84], [R * 1.012, h * 0.95], [R * 1.008, h * 0.995], [R * 0.995, h], [R * 0.972, h * 0.985], [R * 0.955, h * 0.93], [R * 0.90, h * 0.55], [foot * 0.99, h * 0.21], [foot * 0.9, h * 0.155], [0, h * 0.15]];
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const T0 = L[L.length - 1];
  return surf(90, 168, (v, u) => {
    const s = v * T0; let i = 0; while (i < P.length - 2 && L[i + 1] < s) i++; const t = cl((s - L[i]) / (L[i + 1] - L[i])), r0 = P[i][0] + (P[i + 1][0] - P[i][0]) * t, y0 = P[i][1] + (P[i + 1][1] - P[i][1]) * t, a = u * 6.283185, up = ss(0.45, 1, y0 / h);
    let lip = 0; for (const q of [Math.PI / 2, (3 * Math.PI) / 2]) lip = Math.max(lip, Math.exp(-Math.pow((a - q) / 0.13, 2)));   // the two pour lips
    const r = r0 + 0.0075 * lip * up * up * (r0 > foot * 0.95 ? 1 : 0), y = y0 - 0.0030 * lip * up * up, inside = i >= 10, n = fbm(a * 5, s * 60, 3), worn = Math.exp(-Math.pow((y0 - h) / 0.0016, 2));
    let c = mix3(FD, FE, 0.35 + 0.8 * (n - 0.3)); if (inside) c = mix3(c, FO, 0.35 * ss(0.4, 0.7, n)); c = mix3(c, FW, 0.55 * worn * (0.5 + n)); return { p: [r * Math.cos(a), y, r * Math.sin(a)], c, t: [a * 0.0865, s] };
  }, { solid: true });
});
const handleG = () => memo("panH", () => {
  // a tapered cast handle: a rounded bar with a raised rim and a sunk thumb groove, opening to the hanging eye
  const L = 0.118, w = (t) => 0.0125 + 0.0075 * Math.exp(-Math.pow(t / 0.10, 2)) + 0.0060 * Math.exp(-Math.pow((t - 0.86) / 0.17, 2)) - 0.0125 * ss(0.955, 1.0, t);
  return surf(120, 44, (u, v) => { const a = v * 6.283185, W = Math.max(0.0004, w(u)), cx = Math.cos(a), sy = Math.sin(a), sq = 0.62, x = Math.sign(cx) * Math.pow(Math.abs(cx), sq) * W, top = sy > 0 ? 1 : 0; let y = Math.sign(sy) * Math.pow(Math.abs(sy), sq) * 0.0052; const g = Math.abs(x) / W, gr = top * (1 - ss(0.52, 0.74, g)) * ss(0.12, 0.22, u) * (1 - ss(0.70, 0.76, u)), eye = (1 - ss(0.72, 0.92, Math.hypot((u - 0.865) * L * 1.0, x * 1.5) / 0.0105)); y -= 0.0026 * gr * 1 + (top ? 1 : -1) * 0.0050 * eye; const n = fbm(u * 14, v * 6, 3); return { p: [u * L, y + 0.010 * u - 0.004 * Math.exp(-u * 14), x], c: mix3(mix3(FD, FE, 0.3 + 0.8 * (n - 0.3)), hex("#0C0C0E"), 0.8 * eye), t: [u * L, a * 0.012] }; }, { wrapV: true, solid: true });
});
const sesameG = () => memo("sesame", () => { const g = new THREE.SphereGeometry(1, 8, 5), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setXYZ(i, x * 0.00165, p.getY(i) * 0.00052, p.getZ(i) * 0.00098 * (1 - 0.35 * x)); } g.computeVertexNormals(); return g; });
// [x, y, z, yaw, tilt towards the viewer (about x), roll, size, variant]
const FL = 0.0062;
const PLACE = [   // [x, y, z, yaw, tilt about x, roll, size, variant]: tiers that step up away from the viewer; tilted back a little, so the crisp brown edge shows under the pleats
  [0.000, FL, 0.046, 0.02, -0.10, 0, 1, 0], [-0.041, FL, 0.022, -0.75, -0.06, 0, 1, 1], [0.042, FL, 0.022, 0.75, -0.06, 0, 1, 2], [-0.043, FL, -0.026, 0.72, 0, 0, 1, 2], [0.043, FL, -0.028, -0.72, 0, 0, 1, 0], [0.000, FL, -0.048, 0, 0, 0, 1, 1], [0.0, FL, 0.0, 0.2, 0, 0, 1, 2],
  [-0.028, 0.0205, 0.024, -0.42, -0.10, 0.10, 1.03, 1], [0.030, 0.0200, 0.031, 0.18, -0.12, -0.03, 1.05, 0], [-0.052, 0.0215, -0.016, -1.05, -0.06, 0.06, 1.0, 2], [0.057, 0.0215, -0.010, 1.10, -0.06, -0.06, 1.0, 1], [0.008, 0.0240, -0.016, 0.30, -0.08, 0, 1.0, 0], [-0.020, 0.0235, -0.046, 0.18, -0.06, 0, 1.0, 1], [0.036, 0.0225, -0.044, -0.35, 0, 0, 1.0, 2],
  [-0.031, 0.0385, -0.010, 0.22, -0.12, -0.10, 1.05, 2], [0.026, 0.0400, 0.000, -0.34, -0.16, 0.06, 1.06, 1], [0.012, 0.0520, -0.030, 0.55, -0.10, 0.04, 1.02, 0]];
const seeds = () => memo("seedL", () => { const l = [], v = new THREE.Vector3(), n = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0); PLACE.forEach(([x, y, z, ry, tx, rz, s, k], q) => { if (q < 2) return; const g = dumplingG(k), p = g.attributes.position, nn = g.attributes.normal, m = mat4([x, y, z], [tx, ry, rz], [s, s, s]), R = new THREE.Matrix3().getNormalMatrix(m); let c = 0; for (let t = 0; t < 400 && c < 9; t++) { const i = Math.floor(rnd(q * 91 + t * 3.7) * p.count); v.fromBufferAttribute(p, i).applyMatrix4(m); n.fromBufferAttribute(nn, i).applyMatrix3(R).normalize(); if (n.y < 0.45) continue; c++; l.push(new THREE.Matrix4().compose(v.clone().addScaledVector(n, 0.0004), new THREE.Quaternion().setFromUnitVectors(Y, n).multiply(new THREE.Quaternion().setFromAxisAngle(Y, 6.28 * rnd(t * 5 + q))), new THREE.Vector3(1, 1, 1))); } }); return l; });
const seedC = () => memo("seedC", () => seeds().map((_, i) => ["#E9CE95", "#DDB871", "#F1DDB0", "#C9964E"][Math.floor(rnd(i * 2.7) * 4)]));
const oilM = () => memo("oilM", () => refl(new THREE.MeshPhysicalMaterial({ color: "#3A2410", roughness: 0.10, clearcoat: 1, metalness: 0 }), 0.8));
export const Skillet = ({ p, r = [0, 0, 0] }) => {
  const L = useMemo(() => { const o = [[], [], []]; for (const [x, y, z, ry, tx, rz, s, k] of PLACE) o[k].push(mat4([x, y, z], [tx, ry, rz], [s, s, s])); return o; }, []);
  return <group position={p} rotation={r}><M g={panG()} m={ironM()} /><M g={handleG()} m={ironM()} p={[PAN.R - 0.001, PAN.h - 0.0065, 0]} /><M g={memo("oil", () => new THREE.CylinderGeometry(0.0715, 0.0715, 0.0004, 64))} m={oilM()} p={[0, 0.0060, 0]} />
    {L.map((l, i) => <Inst key={i} g={dumplingG(i)} m={doughM()} list={l} />)}<Inst g={sesameG()} m={memo("sesM", () => new THREE.MeshStandardMaterial({ roughness: 0.55 }))} list={seeds()} colors={seedC()} /></group>;
};
// ── the board: a turned round of oak: chamfers, a juice groove, darker end grain, an old burn ring ──────────────────────────────────────
export const BOARD = { r: 0.0985, h: 0.0145 };
export const Board = ({ p }) => { const { r, h } = BOARD;
  const g = memo("board", () => { const P = [[0, h], [r * 0.80, h], [r * 0.815, h - 0.0011], [r * 0.835, h - 0.0021], [r * 0.855, h - 0.0011], [r * 0.87, h], [r * 0.965, h], [r * 0.985, h - 0.0008], [r, h - 0.0028], [r, 0.0036], [r * 0.985, 0.0010], [r * 0.95, 0]]; const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const T0 = L[L.length - 1];
    return surf(80, 112, (v, u) => { const s = v * T0; let i = 0; while (i < P.length - 2 && L[i + 1] < s) i++; const t = cl((s - L[i]) / (L[i + 1] - L[i])), q = P[i][0] + (P[i + 1][0] - P[i][0]) * t, y = P[i][1] + (P[i + 1][1] - P[i][1]) * t, a = u * 6.283185, x = q * Math.cos(a), z = q * Math.sin(a), edge = i >= 7; let k = 0.90 + 0.16 * fbm(x * 40 + 20, z * 300 + 60, 3); if (i >= 1 && i <= 4) k *= 0.70; if (edge) k *= 0.74 + 0.16 * vn(a * 60, y * 900); const burn = Math.exp(-Math.pow((q - 0.0705) / 0.0028, 2)) * ss(0.35, 0.7, vn(a * 2.2 + 3, 1.5)); k *= 1 - 0.38 * burn; return { p: [x, y, z], c: [255 * k, 250 * k, 242 * k], t: edge ? [a * r, y] : [x, z] }; }, { solid: true }); });
  return <group position={p}><M g={g} m={memo("boardM", () => { const m = T("white_oak_veneer", 0.26, { color: "#F0C590", rough: 0.7, ns: 1.3 }).clone(); m.vertexColors = true; return refl(m, 0.35); })} /><Blob p={[0, 0.0008, 0]} w={r * 2.7} k={0.5} /></group>; };

// ── steam: a few soft wisps, each one card that turns to the camera's side of the table, rising and fading (a function of the frame) ──────
const wispT = () => memo("wisp", () => { const n = 256, c = document.createElement("canvas"); c.width = n; c.height = n * 2; const x = c.getContext("2d"), im = x.createImageData(n, n * 2); for (let j = 0, q = 0; j < n * 2; j++) for (let i = 0; i < n; i++, q += 4) { const v = 1 - j / (n * 2), u = i / n + 0.16 * Math.sin(v * 6.0) * v + 0.10 * (fbm(v * 4, 3, 2) - 0.5), d = Math.abs(u - 0.5) / (0.07 + 0.22 * v), s = Math.exp(-d * d * 2.2) * (0.35 + 0.9 * fbm(u * 7 + 3, v * 5, 4)), e = Math.pow(Math.sin(Math.PI * cl(v)), 1.3) * ss(0.5, 0.30, Math.abs(i / n - 0.5)); im.data[q] = im.data[q + 1] = im.data[q + 2] = 255; im.data[q + 3] = cl(s * e) * 255; } x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; });
const WISP = [[-0.030, 0.02, 0.075, 0.15, 0], [0.022, 0.0, 0.085, 0.17, 0.37], [-0.004, -0.03, 0.07, 0.14, 0.71]];
export const Steam = ({ p, f, k = 1 }) => { const g = memo("steamP", () => { const q = new THREE.PlaneGeometry(1, 1); q.translate(0, 0.5, 0); return q; });
  return <group position={p}>{WISP.map(([x, z, w, h, o], i) => { const T0 = 78, t = (((f / T0 + o) % 1) + 1) % 1, a = Math.pow(Math.sin(Math.PI * t), 1.2); return <mesh key={i} geometry={g} position={[x + 0.010 * Math.sin(t * 5 + i), 0.035 * t, z]} scale={[w * (0.8 + 0.5 * t), h * (0.75 + 0.45 * t), 1]} renderOrder={6 + i} userData={{ noShadow: true }}><meshBasicMaterial map={wispT()} transparent opacity={0.55 * k * a} depthWrite={false} color="#F3F1EA" fog={false} /></mesh>; })}</group>; };
