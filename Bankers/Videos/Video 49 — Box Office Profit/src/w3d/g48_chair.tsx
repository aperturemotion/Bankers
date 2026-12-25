// @ts-nocheck
// ★ V48 rev 1, builder G — THE DINING CHAIRS (an original set for this film: "the snowflake chairs"): reeded walnut posts with acorn finials, a moulded
//   camel-back crest rail carrying a carved medallion (a snowflake in a rope border), pierced scrollwork with bay leaves on both sides of it, a diamond
//   button-tufted velvet back with piping and brass nail heads. Metres; y = 0 is the floor.
import React, { useMemo } from "react";
import * as THREE from "three";
import { rnd } from "./kit";
import { M, Inst, T, lathe, at, mat4, merge, rb, cyl } from "./c48_kit";
import { memo, vn, fbm, ss, cl, norTex, surf, strip2, curl, refl, hex, mix3 } from "./g48_tex";

const W2 = 0.170, TAU = 6.283185;                                    // the posts' centres are ±W2
const wood = () => memo("chW", () => { const m = T("smoked_walnut_veneer", 0.34, { color: "#8E5F42", rough: 0.46, ns: 0.8 }).clone(); return refl(m, 0.7); });
const woodD = () => memo("chWd", () => { const m = T("smoked_walnut_veneer", 0.34, { color: "#5A3826", rough: 0.6, ns: 0.8 }).clone(); return refl(m, 0.45); });
const gilt = () => memo("chG", () => refl(new THREE.MeshPhysicalMaterial({ color: "#CF9F4C", metalness: 0.92, roughness: 0.36 }), 0.95));
// ── the crest rail's line: low at the posts, rising in one S to the middle ───────────────────────────────────────────────────────────────
const top = (x) => 0.985 + 0.070 * Math.pow(0.5 + 0.5 * Math.cos((Math.PI * x) / W2), 1.15);
const PROF = [[-0.0115, 0.004], [-0.0115, 0.0095], [-0.0085, 0.0125], [-0.0055, 0.0105], [-0.0030, 0.0100], [0.0, 0.0125], [0.0035, 0.0155], [0.0075, 0.0165], [0.0105, 0.0145], [0.0125, 0.0095], [0.0128, 0.0]];   // [up, forward] of the moulding
const crest = () => memo("crest", () => { const P = [...PROF, ...PROF.slice().reverse().map(([a, b]) => [a, -Math.max(b, 0.004) * 0.7])], n = P.length; return surf(120, n * 3, (u, v) => { const x = (u * 2 - 1) * (W2 - 0.004), d = (top(x + 0.001) - top(x - 0.001)) / 0.002, l = Math.hypot(1, d), t = v * n, i = Math.floor(t) % n, k = t - Math.floor(t), a = P[i], b = P[(i + 1) % n], p = a[0] + (b[0] - a[0]) * k, z = a[1] + (b[1] - a[1]) * k; return { p: [x - (d / l) * p, top(x) + p / l, z], t: [u * 0.38, v * 0.09] }; }, { wrapV: true, solid: true }); });
const post = () => memo("post", () => {
  // a turned post: vase, ring, a reeded shaft, a collar, an acorn
  const P = [[0.0205, 0.60], [0.0205, 0.622], [0.0150, 0.630], [0.0190, 0.640], [0.0150, 0.650], [0.0125, 0.665], [0.0150, 0.72], [0.0162, 0.80], [0.0152, 0.88], [0.0128, 0.925], [0.0150, 0.930], [0.0188, 0.934], [0.0192, 0.940], [0.0150, 0.946], [0.0142, 0.950], [0.0168, 0.960], [0.0184, 0.975], [0.0188, 0.990], [0.0178, 1.006], [0.0135, 1.012], [0.0095, 1.017], [0.0088, 1.021], [0.0110, 1.024], [0.0165, 1.027], [0.0192, 1.031], [0.0196, 1.036], [0.0186, 1.040], [0.0158, 1.0415], [0.0162, 1.046], [0.0164, 1.053], [0.0154, 1.062], [0.0130, 1.072], [0.0094, 1.080], [0.0054, 1.0855], [0.0036, 1.0880], [0.0040, 1.0905], [0.0036, 1.0930], [0.0001, 1.0940]];
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const T0 = L[L.length - 1];
  return merge([at(cyl(0.0185, 0.0185, 0.6, 28), [0, 0.30, 0]), surf(168, 42, (w, u) => { const s = w * T0; let i = 0; while (i < P.length - 2 && L[i + 1] < s) i++; const t = cl((s - L[i]) / (L[i + 1] - L[i])); let r = P[i][0] + (P[i + 1][0] - P[i][0]) * t; const y = P[i][1] + (P[i + 1][1] - P[i][1]) * t, a = u * TAU, reed = ss(0.668, 0.69, y) * (1 - ss(0.905, 0.92, y)), cup = ss(1.0255, 1.028, y) * (1 - ss(1.0395, 1.041, y)), gad = ss(0.952, 0.960, y) * (1 - ss(1.000, 1.010, y)); r *= 1 + reed * 0.11 * (Math.abs(Math.sin(a * 6)) - 0.6) + gad * 0.07 * (Math.abs(Math.sin(a * 5)) - 0.6) + 0.05 * cup * Math.cos(a * 10 + (Math.floor((y - 1.0255) / 0.0048) % 2) * Math.PI); return { p: [r * Math.cos(a), y, r * Math.sin(a)], t: [a * 0.016, y] }; }, { solid: true })]);
});
// ── the medallion: a sunk field, a rope border, a six-armed snowflake in relief ────────────────────────────────────────────────────────────
const MY = 1.012, MR = 0.047;
const medal = () => memo("medal", () => { const g = lathe([[0, 0.006], [MR * 0.74, 0.006], [MR * 0.77, 0.0085], [MR * 0.80, 0.0125], [MR * 0.84, 0.0125], [MR * 0.86, 0.0095], [MR * 0.98, 0.0090], [MR * 1.05, 0.0065], [MR * 1.06, 0.001], [MR * 1.06, -0.010], [0, -0.011]], 96); g.rotateX(Math.PI / 2); return at(g, [0, MY, 0.0085]); });
const rope = () => memo("rope", () => { const l = [], n = 46; for (let i = 0; i < n; i++) { const a = (i / n) * TAU; l.push(mat4([MR * 0.915 * Math.cos(a), MY + MR * 0.915 * Math.sin(a), 0.0085 + 0.0100], [0, 0, a + 0.75], [0.0046, 0.0025, 0.0032])); } return l; });
const flake = () => memo("flake", () => { const l = [], bar = (x0, y0, x1, y1, r) => { const L = Math.hypot(x1 - x0, y1 - y0), g = new THREE.CapsuleGeometry(r, L, 5, 10); g.scale(1, 1, 1.25); l.push(at(g, [(x0 + x1) / 2, (y0 + y1) / 2, 0], [0, 0, Math.atan2(y1 - y0, x1 - x0) - Math.PI / 2])); }, R = MR * 0.66; for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3 + Math.PI / 6, c = Math.cos(a), s = Math.sin(a); bar(0, 0, R * c, R * s, 0.0017); for (const [d, q] of [[0.46, 0.30], [0.74, 0.24]]) for (const e of [-1, 1]) { const b = a + e * 0.95; bar(R * d * c, R * d * s, R * (d * c + q * Math.cos(b)), R * (d * s + q * Math.sin(b)), 0.0013); } l.push(at(new THREE.SphereGeometry(0.0026, 14, 10), [R * c, R * s, 0])); } l.push(at(new THREE.SphereGeometry(0.0052, 20, 14).scale(1, 1, 0.8), [0, 0, 0])); return at(merge(l), [0, MY, 0.0085 + 0.0078]); });
// ── the pierced scrollwork (right side; mirrored for the left) ──────────────────────────────────────────────────────────────────────────
const carve = () => memo("carve", () => {
  const l = [], eye = [], taper = (a, b) => (t) => a + (b - a) * Math.pow(Math.sin(Math.PI * cl(t * 0.94 + 0.03)), 0.7);
  const fit = (pts, x0, x1, y0, y1) => { let a = 9, b = -9, c = 9, d = -9; for (const [x, y] of pts) { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); } const s = Math.min((x1 - x0) / (b - a), (y1 - y0) / (d - c)), ox = (x0 + x1) / 2 - ((a + b) / 2) * s, oy = (y0 + y1) / 2 - ((c + d) / 2) * s; return pts.map(([x, y]) => [x * s + ox, y * s + oy]); };
  // the long S from the medallion to the post, a volute at either end
  const S = fit(curl((s) => { const q = s * 2 - 1; return 22 * Math.sign(q) * Math.pow(Math.abs(q), 2.1); }, 1, [0, 0], 0.35, 160), 0.050, 0.152, 0.933, 0.992);
  l.push(strip2(S, taper(0.0016, 0.0044), taper(0.0032, 0.0062), 12, 0.006)); for (const q of [S[0], S[S.length - 1]]) eye.push([q[0], q[1], 0.0062]);
  // small C scrolls that fill the corners
  for (const [x0, x1, y0, y1, a] of [[0.106, 0.150, 0.966, 0.992, 2.4], [0.052, 0.090, 0.930, 0.950, -0.5]]) { const C = fit(curl((s) => -13 * (0.25 + Math.pow(Math.abs(s * 2 - 1), 1.8)), 1, [0, 0], a, 90), x0, x1, y0, y1); l.push(strip2(C, taper(0.0012, 0.0030), taper(0.0026, 0.0046), 10, 0.005)); eye.push([C[0][0], C[0][1], 0.005]); }
  return { g: l, eye };
});
// carved leaves springing from the scrolls [x, y, turn, length]
const CL = [[0.054, 0.985, 0.55, 0.036], [0.075, 0.972, 0.30, 0.034], [0.128, 0.944, -0.35, 0.034], [0.100, 0.940, 3.5, 0.030], [0.150, 0.968, 1.9, 0.026]];
const cleaf = () => memo("cleaf", () => surf(24, 14, (u, v) => { const s = v * 2 - 1, W = 0.19 * Math.pow(Math.sin(Math.PI * Math.pow(cl(u * 0.96 + 0.02), 0.8)), 0.8) * (1 + 0.10 * Math.sin(u * 26)); return { p: [u, s * W + 0.07 * Math.sin(u * 3), 0.17 * (1 - s * s) * Math.sin(Math.PI * cl(u)) - 0.075 * Math.exp(-Math.pow(s / 0.16, 2)) * Math.sin(Math.PI * u) + 0.02], t: [u * 0.03, v * 0.01] }; }));
// ── the tufted back: diamonds between buttons, creases, a rolled edge ───────────────────────────────────────────────────────────────────
const PW = 0.292, PH0 = 0.330, PY = 0.735, DX = 0.0700, DY = 0.0400;
const BT = (() => { const o = []; for (let j = -7; j <= 1; j++) for (let i = -3; i <= 3; i++) { const x = (i + (j & 1 ? 0.5 : 0)) * DX, y = 0.128 + j * DY; if (Math.abs(x) < PW / 2 - 0.02 && Math.abs(y) < PH0 / 2 - 0.02) o.push([x, y]); } return o; })();
const puff = (x, y) => {   // → [height 0…1, crease 0…1]
  const u = x / DX, v = (y - 0.128) / DY, p = u + v / 2, q = u - v / 2, fp = Math.abs(p - Math.round(p)), fq = Math.abs(q - Math.round(q)), e = Math.min(fp, fq), d = Math.hypot(fp, fq), ex = Math.min(PW / 2 - Math.abs(x), PH0 / 2 - Math.abs(y)), edge = Math.sin((cl(ex / 0.030) * Math.PI) / 2), fold = 1 - Math.exp(-Math.pow(e / 0.055, 2)), but = 1 - Math.exp(-Math.pow(d / 0.13, 2));
  return [edge * (0.18 + 0.82 * Math.pow(cl(e / 0.5), 0.55) * (0.72 + 0.28 * fold)) * but, (1 - fold) * edge]; };
const tuft = () => memo("tuft", () => { const A = hex("#2A5CA8"), B = hex("#0C2450"), C = hex("#5C8FD6"); return surf(84, 96, (u, v) => { const x = (u - 0.5) * PW, y = (v - 0.5) * PH0, [h, c] = puff(x, y), nap = fbm(u * 9, v * 11, 4), r = 0.022, cx = Math.max(0, Math.abs(x) - (PW / 2 - r)), cy = Math.max(0, Math.abs(y) - (PH0 / 2 - r)), k = cx > 0 && cy > 0 ? Math.min(1, r / Math.hypot(cx, cy)) : 1, X = Math.sign(x) * (Math.min(Math.abs(x), PW / 2 - r) + cx * k), Y = Math.sign(y) * (Math.min(Math.abs(y), PH0 / 2 - r) + cy * k); let q = mix3(A, B, cl(0.85 * (1 - h) + 0.5 * c)); q = mix3(q, C, cl(0.34 * ss(0.55, 1, h) + 0.9 * (nap - 0.55))); return { p: [X, PY + Y, 0.004 + 0.030 * h], c: q, t: [x, y] }; }, { flip: true }); });
const velvet = () => memo("chV", () => { const m = T("velour_velvet", 0.16, { plain: true, rough: 1, ns: 0.6, phys: { sheen: 1, sheenRoughness: 0.38, sheenColor: new THREE.Color("#6E9BE0") } }).clone(); m.sheen = 1; m.sheenRoughness = 0.38; m.sheenColor = new THREE.Color("#6E9BE0"); m.vertexColors = true; m.side = THREE.DoubleSide; return refl(m, 0.45); });
const ring = (w, h, r, n) => { const o = [], L = 2 * (w - 2 * r) + 2 * (h - 2 * r) + TAU * r; for (let i = 0; i < n; i++) { let s = (i / n) * L; const seg = [w - 2 * r, (Math.PI / 2) * r, h - 2 * r, (Math.PI / 2) * r, w - 2 * r, (Math.PI / 2) * r, h - 2 * r, (Math.PI / 2) * r]; let k = 0; while (s > seg[k]) s -= seg[k++]; const A = w / 2, B = h / 2, a = s / r; o.push([[-A + r + s, -B], [A - r + r * Math.sin(a), -B + r - r * Math.cos(a)], [A, -B + r + s], [A - r + r * Math.cos(a), B - r + r * Math.sin(a)], [A - r - s, B], [-A + r - r * Math.sin(a), B - r + r * Math.cos(a)], [-A, B - r - s], [-A + r - r * Math.cos(a), -B + r - r * Math.sin(a)]][k]); } return o; };
const nails = () => memo("nails", () => ring(PW + 0.0175, PH0 + 0.0175, 0.022, 96).map(([x, y]) => mat4([x, PY + y, 0.0125])));
const piping = () => memo("piping", () => { const c = new THREE.CatmullRomCurve3(ring(PW + 0.0045, PH0 + 0.0045, 0.022, 120).map(([x, y]) => new THREE.Vector3(x, PY + y, 0.0100)), true); return new THREE.TubeGeometry(c, 360, 0.0028, 8, true); });
export const Chair = ({ p, ry = 0 }) => {
  const c = carve(), back = memo("chB", () => merge([at(rb(PW + 0.036, PH0 + 0.036, 0.018, 0.006), [0, PY, 0]), at(rb(2 * W2, 0.016, 0.022, 0.006, 3), [0, 0.9215, 0.002]), at(rb(2 * W2, 0.028, 0.022, 0.006, 3), [0, 0.545, 0]), at(rb(0.38, 0.05, 0.38, 0.01), [0, 0.43, 0.20]), ...[-1, 1].map((s) => at(cyl(0.017, 0.012, 0.42, 18), [s * 0.165, 0.21, 0.36]))]));
  return <group position={p} rotation={[0, ry, 0]}>
    <M g={crest()} m={wood()} />{[-1, 1].map((s) => <M key={s} g={post()} m={wood()} p={[s * W2, 0, 0]} />)}<M g={back} m={wood()} />
    <M g={medal()} m={woodD()} /><Inst g={memo("ropeG", () => new THREE.SphereGeometry(1, 14, 10))} m={gilt()} list={rope()} /><M g={flake()} m={gilt()} />
    {[-1, 1].map((s) => <group key={s} scale={[s, 1, 1]}>{c.g.map((g, i) => <M key={i} g={g} m={memo("chW2", () => { const m = wood().clone(); m.side = THREE.DoubleSide; return refl(m, 0.8); })} />)}</group>)}
    <Inst g={memo("eyeG", () => new THREE.SphereGeometry(0.0044, 16, 12))} m={gilt()} list={memo("eyeL", () => [-1, 1].flatMap((s) => c.eye.map(([x, y, z]) => mat4([s * x, y, z + 0.002]))))} />
    <Inst g={cleaf()} m={memo("chW3", () => { const m = wood().clone(); m.side = THREE.DoubleSide; m.color = new THREE.Color("#A06E4A"); return refl(m, 0.8); })} list={memo("clL", () => [-1, 1].flatMap((s) => CL.map(([x, y, a, l]) => mat4([s * x, y, 0.006], [0, 0, s > 0 ? a : Math.PI - a], [l, l * (s > 0 ? 1 : -1), l * 0.9]))))} />
    <Inst g={memo("beadG", () => new THREE.SphereGeometry(0.0036, 12, 8))} m={gilt()} list={memo("beadL", () => Array.from({ length: 27 }, (_, i) => mat4([-0.143 + (0.286 * i) / 26, 0.9215, 0.0135], [0, 0, 0], [1, 1, 0.7])))} />
    <M g={tuft()} m={velvet()} p={[0, 0, 0.008]} /><M g={piping()} m={memo("pipM", () => refl(new THREE.MeshPhysicalMaterial({ color: "#C9A25A", roughness: 0.55, metalness: 0.35 }), 0.7))} />
    <Inst g={memo("nailG", () => { const g = new THREE.SphereGeometry(0.0046, 10, 5, 0, TAU, 0, Math.PI / 2); g.rotateX(Math.PI / 2); return g; })} m={gilt()} list={nails()} />
    <Inst g={memo("butG", () => new THREE.SphereGeometry(0.0060, 22, 14).scale(1, 1, 0.75))} m={memo("butM", () => { const m = velvet().clone(); m.vertexColors = false; m.color = new THREE.Color("#2C5FAE"); return refl(m, 0.45); })} list={memo("butL", () => BT.map(([x, y]) => mat4([x, PY + y, 0.0165])))} />
    <M g={rb(0.37, 0.06, 0.37, 0.025, 4)} m={memo("seatM", () => { const m = velvet().clone(); m.vertexColors = false; m.color = new THREE.Color("#24508F"); return m; })} p={[0, 0.475, 0.20]} />
  </group>;
};
