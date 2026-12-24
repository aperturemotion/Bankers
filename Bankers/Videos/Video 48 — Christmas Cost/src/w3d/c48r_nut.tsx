// @ts-nocheck
// ★ V48 revision 1, builder C — THE NUTCRACKER. Timur: "fix the neck of the red and blue soldier, they look really weird, and add more detail".
//   A turned, painted guardsman, 0.52 m with his plume, standing on y = 0, front = +z: stepped plinth, boots with cuffs, breeches with a stripe,
//   a full-skirted tunic with cord frogging, sword belt and buckle, bullion epaulettes, gauntlets, a stand-up collar with a turned wooden neck in it,
//   the head as wide as the collar, a painted face with the cut jaw and teeth, moustache, beard and hair in locks, a shako with visor,
//   star badge, braid, tassel and feather plume, and the cracking lever down his back.
import React from "react";
import * as THREE from "three";
import { canvasTex } from "./kit";
import { T, TN, sd, sdfGeo, rb, cyl, lathe, tube, at, merge, M, Blob, mat4 } from "./c48_kit";
import { memo, sph, taper, lockR, smooth, latheS, rAt, paintW, gloss, goldP, rnd } from "./c48r_kit";

const K = [-1, 1], ZT = 0.82;                      // the tunic is an oval: its depth is 0.82 of its width
const TUN = smooth([[0.0525, 0.158], [0.0565, 0.1605], [0.0555, 0.168], [0.0490, 0.188], [0.0445, 0.203], [0.0448, 0.211], [0.0485, 0.232], [0.0525, 0.258], [0.0535, 0.276], [0.0505, 0.291], [0.0420, 0.302], [0.0310, 0.3075]], 90);
const front = (x, y, o = 0) => { const r = rAt(TUN, y); return [x, y, ZT * Math.sqrt(Math.max(0, r * r - x * x)) + o]; };
const HEAD = smooth([[0.0215, 0.3325], [0.0275, 0.3335], [0.0325, 0.3385], [0.0352, 0.3480], [0.0362, 0.3620], [0.0362, 0.3830], [0.0352, 0.3960], [0.0320, 0.4030]], 60), HY0 = 0.3325, HH = 0.0705;
const onHead = (a, y, o = 0) => { const r = rAt(HEAD, y) + o; return [r * Math.sin(a), y, r * Math.cos(a) * 0.97]; };

/** the painted face: half the head's circumference (0.1137 m) × its height */
const faceTex = (id, iris) => canvasTex("c48r_face" + id, 2048, 1270, (c, w, h) => {
  const k = w / 0.1137, X = (m) => w / 2 + m * k, Y = (y) => h - (y - HY0) * k, R = (m) => m * k;
  c.fillStyle = "#EDBE94"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 150; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "176,112,66" : "255,226,190"},${0.09 * rnd(i * 3)})`; c.fillRect(rnd(i * 5.1) * w, 0, 2 + 7 * rnd(i * 2.2), h); }   // the turned grain under the flesh paint
  const soft = (x, y, r, col, a) => { const g = c.createRadialGradient(X(x), Y(y), 0, X(x), Y(y), R(r)); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(X(x) - R(r), Y(y) - R(r), 2 * R(r), 2 * R(r)); };
  for (const s of K) { soft(s * 0.0215, 0.3615, 0.0125, "212,70,58", 0.78); soft(s * 0.0125, 0.3790, 0.012, "150,84,48", 0.30); } soft(0, 0.366, 0.010, "196,96,66", 0.35);
  for (const s of K) {   // round, wide-awake eyes: white, iris, pupil, two glints, a painted lid line, lashes, an arched brow
    const x = X(s * 0.0130), y = Y(0.3768); c.save(); c.translate(x, y); c.scale(1.12, 1.12);
    c.fillStyle = "#FDFBF4"; c.strokeStyle = "#1B120C"; c.lineWidth = 15; c.beginPath(); c.ellipse(0, 0, 112, 92, 0, 0, 7); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.ellipse(0, 0, 106, 86, 0, 0, 7); c.clip(); const g = c.createRadialGradient(0, 4, 12, 0, 4, 66); g.addColorStop(0, iris[0]); g.addColorStop(0.8, iris[1]); g.addColorStop(1, "#10192E"); c.fillStyle = g; c.beginPath(); c.arc(-s * 6, 4, 66, 0, 7); c.fill(); c.fillStyle = "#0B0A0C"; c.beginPath(); c.arc(-s * 6, 4, 34, 0, 7); c.fill();
    c.fillStyle = "#FFFFFF"; c.beginPath(); c.arc(-s * 6 + 24, -22, 17, 0, 7); c.fill(); c.beginPath(); c.arc(-s * 6 - 22, 28, 8, 0, 7); c.fill(); c.fillStyle = "rgba(60,30,16,0.30)"; c.fillRect(-120, -100, 240, 38); c.restore();
    c.strokeStyle = "#1B120C"; c.lineCap = "round"; c.lineWidth = 24; c.beginPath(); c.ellipse(0, 4, 116, 98, 0, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
    c.lineWidth = 9; for (let i = 0; i < 4; i++) { const a = Math.PI * (1.5 + s * (0.18 + i * 0.09)); c.beginPath(); c.moveTo(116 * Math.cos(a), 4 + 98 * Math.sin(a)); c.lineTo(150 * Math.cos(a), 4 + 134 * Math.sin(a)); c.stroke(); }
    c.fillStyle = "#3A2416"; c.beginPath(); c.moveTo(-s * 116, -108); c.quadraticCurveTo(0, -196, s * 146, -112); c.quadraticCurveTo(0, -140, -s * 116, -108); c.fill(); c.restore();
  }
  // the mouth: red lips round two rows of big square teeth; the sawn line of the jaw runs down from its corners
  const mx = R(0.0118), y0 = Y(0.3535), y1 = Y(0.3425); c.strokeStyle = "#4A2818"; c.lineWidth = 9; for (const s of K) { c.beginPath(); c.moveTo(X(s * 0.0128), y0 - 6); c.lineTo(X(s * 0.0128), h); c.stroke(); }
  c.fillStyle = "#A81E28"; c.beginPath(); c.roundRect(w / 2 - mx - 22, y0 - 26, 2 * mx + 44, y1 - y0 + 52, 40); c.fill(); c.fillStyle = "#2A0D0C"; c.beginPath(); c.roundRect(w / 2 - mx, y0 - 6, 2 * mx, y1 - y0 + 12, 18); c.fill();
  const tw = (2 * mx - 12) / 6; for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? "#FBF7EA" : "#F4EEDC"; c.beginPath(); c.roundRect(w / 2 - mx + 8 + i * tw, r ? (y0 + y1) / 2 + 5 : y0, tw - 5, (y1 - y0) / 2 - 5, 9); c.fill(); }
});
const badge = () => { const s = new THREE.Shape(); for (let i = 0; i < 16; i++) { const a = Math.PI / 2 + (i * Math.PI) / 8, r = i % 2 ? 0.0062 : i % 4 ? 0.0112 : 0.0142; i ? s.lineTo(r * Math.cos(a), r * Math.sin(a)) : s.moveTo(r * Math.cos(a), r * Math.sin(a)); } s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 0.0012, bevelEnabled: true, bevelSize: 0.0006, bevelThickness: 0.0009, bevelSegments: 2 }); };
const rope = (pts, r, n = 60) => { const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), F = c.computeFrenetFrames(n, false), L = c.getLength(), out = []; for (const ph of [0, Math.PI]) { const q = []; for (let i = 0; i <= n; i++) { const p = c.getPointAt(i / n), a = ph + (i / n) * (L / (r * 7)) * 6.283; q.push(p.addScaledVector(F.normals[i], Math.cos(a) * r * 0.55).addScaledVector(F.binormals[i], Math.sin(a) * r * 0.55).toArray()); } out.push(tube(q, r * 0.62, n * 2, 6)); } return merge(out); };
const tassel = (x, y, z, s = 1) => { const l = [at(sph(0.0030 * s, 14, 10), [x, y, z]), at(cyl(0.0026 * s, 0.0032 * s, 0.0024 * s, 14), [x, y - 0.0032 * s, z])]; for (let i = 0; i < 12; i++) { const a = i * 0.5236, r = 0.0025 * s; l.push(taper([[x + r * Math.cos(a), y - 0.004 * s, z + r * Math.sin(a)], [x + 1.25 * r * Math.cos(a), y - 0.010 * s, z + 1.25 * r * Math.sin(a)], [x + 1.4 * r * Math.cos(a), y - 0.016 * s, z + 1.4 * r * Math.sin(a)]], () => 0.00062 * s, 4, 5)); } return merge(l); };

export const nutG = () => memo("nutG", () => {
  // ── legs and boots
  const boot = sdfGeo((p) => { let d = sd.cap(p, [0, 0.050, -0.006], [0, 0.116, -0.004], 0.0168, 0.0188); d = sd.smin(d, sd.ell(p, [0, 0.0475, 0.018], [0.0158, 0.0125, 0.0255]), 0.012); d = Math.max(d, 0.0395 - p[1], p[1] - 0.113); return d; }, [-0.027, 0.034, -0.032], [0.027, 0.119, 0.051], 0.0026);
  const boots = merge(K.map((k) => at(boot, [k * 0.0255, 0, 0], [0, k * 0.12, 0])));
  const soles = merge(K.flatMap((k) => [at(rb(0.0315, 0.0042, 0.040, 0.0018), [k * 0.0278, 0.0382, 0.021], [0, k * 0.12, 0]), at(rb(0.0290, 0.0060, 0.017, 0.0016), [k * 0.0250, 0.0385, -0.011], [0, k * 0.12, 0])]));
  const cuffB = merge(K.flatMap((k) => [0.1135, 0.1015].map((y, i) => at(new THREE.TorusGeometry(i ? 0.0189 : 0.0194, i ? 0.0009 : 0.0017, 10, 44), [k * 0.0255, y, -0.0042], [Math.PI / 2, 0, 0]))).concat(K.map((k) => tassel(k * 0.0258, 0.1015, 0.0162, 0.72))));
  const legs = merge(K.map((k) => at(latheS([[0.0150, 0.108], [0.0158, 0.122], [0.0186, 0.140], [0.0208, 0.158], [0.0210, 0.172]], 24, 32), [k * 0.0250, 0, -0.0035])));
  const stripes = merge(K.map((k) => tube([[k * 0.0412, 0.115, -0.0035], [k * 0.0438, 0.137, -0.0035], [k * 0.0462, 0.160, -0.0035]], 0.0014, 16, 6)));
  // ── tunic
  const tunic = at(merge([lathe(TUN, 72), at(cyl(0.0522, 0.0522, 0.001, 56), [0, 0.1592, 0])]), [0, 0, 0], [0, 0, 0], [1, 1, ZT]);
  const ring = (y, r, h, o = 0.0012) => at(lathe([[r, y - h / 2], [r + o, y - h / 2 + 0.0006], [r + o, y + h / 2 - 0.0006], [r, y + h / 2]], 72), [0, 0, 0], [0, 0, 0], [1, 1, ZT]);
  const hem = ring(0.1650, rAt(TUN, 0.165), 0.0050), belt = ring(0.2055, 0.0446, 0.0120, 0.0018);
  const cords = [], btn = []; [0.2235, 0.2370, 0.2505, 0.2640, 0.2775].forEach((y, i) => { const W = 0.0205 + 0.0022 * i; for (const dy of [-0.0019, 0.0019]) cords.push(tube(Array.from({ length: 15 }, (_, j) => { const x = -W + (2 * W * j) / 14; return front(x, y + dy + 0.0022 * (Math.abs(x) / W) ** 2, 0.0009); }), 0.00112, 40, 6));
    for (const k of K) { const p = front(k * (W + 0.0024), y + 0.0022, 0.0009), n = Math.atan2(p[0], p[2]); cords.push(at(new THREE.TorusGeometry(0.0027, 0.00095, 8, 22), p, [0, n, 0])); } btn.push(at(sph(0.0036, 18, 12), front(0, y, 0.0014), [0, 0, 0], [1, 1, 0.75])); });
  for (const k of K) { cords.push(tube([0.200, 0.190, 0.180, 0.169].map((y) => front(k * 0.0052, y, 0.0006)), 0.0009, 20, 6)); for (const y of [0.192, 0.1785]) btn.push(at(sph(0.0030, 16, 10), front(k * 0.0125, y, 0.0008), [0, 0, 0], [1, 1, 0.7]));
    cords.push(tube([[0.0235, 0.1895], [0.0320, 0.1880], [0.0400, 0.1895]].map(([x, y]) => front(k * x, y, 0.0006)), 0.0010, 14, 6)); }
  const bz = front(0, 0.2055, 0.0030)[2], buckle = merge([at(rb(0.0185, 0.0165, 0.0026, 0.0011), [0, 0.2055, bz]), at(badge(), [0, 0.2055, bz + 0.0012], [0, 0, 0], [0.52, 0.52, 0.8])]), bRim = merge([[0, 0.0072, 0.0185, 0.0017], [0, -0.0072, 0.0185, 0.0017], [0.0084, 0, 0.0017, 0.0155], [-0.0084, 0, 0.0017, 0.0155]].map(([x, y, w, h]) => at(rb(w, h, 0.0020, 0.0006), [x, 0.2055 + y, bz + 0.0016])));
  // ── collar and the turned neck inside it
  const zc = 0.93, col = at(lathe(smooth([[0.0305, 0.3040], [0.0330, 0.3065], [0.0322, 0.3165], [0.0318, 0.3245], [0.0305, 0.3262], [0.0285, 0.3255], [0.0275, 0.3185]], 36), 56), [0, 0, 0], [0, 0, 0], [1, 1, zc]);
  const colG = merge([[0.0328, 0.3066, 0.0015], [0.0318, 0.3252, 0.0013]].map(([r, y, t]) => at(new THREE.TorusGeometry(r, t, 10, 60), [0, y, 0], [Math.PI / 2, 0, 0], [1, zc, 1])).concat(K.map((k) => at(rb(0.0014, 0.0135, 0.0014, 0.0005), [k * 0.0052, 0.3160, 0.0300]))));
  const neck = latheS([[0.0252, 0.3180], [0.0250, 0.3255], [0.0268, 0.3282], [0.0275, 0.3302], [0.0262, 0.3322], [0.0250, 0.3340], [0.0262, 0.3365]], 40, 48);
  // ── the head with its half-cylinder face print
  const head = (() => { const g = merge([lathe(HEAD, 96)]); g.scale(1, 1, 0.97); const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getX(i), p.getZ(i)); u.setXY(i, Math.min(0.998, Math.max(0.002, 0.5 + a / Math.PI)), Math.min(0.998, Math.max(0.002, (p.getY(i) - HY0) / HH))); } return g; })();
  const nose = sdfGeo((p) => sd.smin(sd.cap(p, [0, 0.3745, 0.0345], [0, 0.3640, 0.0425], 0.0030, 0.0048), sd.ell([Math.abs(p[0]), p[1], p[2]], [0.0040, 0.3625, 0.0390], [0.0028, 0.0026, 0.0034]), 0.004), [-0.011, 0.354, 0.028], [0.011, 0.383, 0.052], 0.0011);
  const jaw = merge([at(rb(0.0238, 0.0042, 0.0042, 0.0017), [0, 0.3405, 0.0352]), at(rb(0.0225, 0.0032, 0.0040, 0.0014), [0, 0.3352, 0.0330])]);
  // ── hair, beard, moustache: locks
  const beard = [], hair = [], tache = []; let s = 11;
  for (const [n, off, L0, r] of [[15, 0.0008, 0.030, 0.0033], [14, 0.0036, 0.036, 0.0034], [11, 0.0066, 0.034, 0.0032], [7, 0.0092, 0.028, 0.0029]]) for (let i = 0; i < n; i++) {
    const u = n > 1 ? (i / (n - 1)) * 2 - 1 : 0, a = u * 1.02, q = onHead(a, 0.3425 - 0.0015 * rnd(s), off), L = L0 * (1 - 0.42 * u * u) * (0.9 + 0.2 * rnd(s * 3)), b = 0.0036 * (rnd(s * 5) - 0.5), z = q[2] * (1 - 0.10 * Math.abs(u)); s++;
    beard.push(taper([[q[0] * 0.99, q[1] + 0.003, z - 0.002], [q[0] * 0.98 + b, q[1] - L * 0.32, z + 0.0050], [q[0] * 0.80 - b, q[1] - L * 0.68, z + 0.0042], [q[0] * 0.52 + b * 1.4, q[1] - L, z + 0.0010]], lockR(r), 12, 7)); }
  for (const [n, off, r] of [[34, 0.0004, 0.0031], [29, 0.0030, 0.0032]]) for (let i = 0; i < n; i++) { const a = 1.02 + (i / (n - 1)) * (6.2832 - 2.04), q = onHead(a, 0.396, off), e = onHead(a + 0.08 * (rnd(s) - 0.5), 0.331 + 0.006 * rnd(s * 3), off + 0.0026), m = onHead(a + 0.10 * (rnd(s * 7) - 0.5), 0.364, off + 0.0036); s++; hair.push(taper([q, m, [e[0], e[1] + 0.008, e[2]], [e[0] * 0.95, e[1], e[2] * 0.95]], lockR(r), 9, 6)); }
  for (const k of K) for (let i = 0; i < 4; i++) { const o = i * 0.0021; tache.push(taper([[k * 0.0012, 0.3592 - o * 0.4, 0.0372], [k * 0.0085, 0.3582 - o, 0.0392 - o * 0.2], [k * 0.0178, 0.3545 - o * 0.7, 0.0350], [k * 0.0252, 0.3568 + o * 0.2, 0.0290], [k * (0.0292 - o * 0.4), 0.3632 + (3 - i) * 0.0009, 0.0250]], (t) => 0.0024 * Math.sin(Math.PI * Math.min(1, 0.18 + 0.82 * t)) ** 0.7 + 0.0002, 16, 7)); }
  // ── the shako: felt body, two gold bands, visor, star, looped braid, socket and plume
  const HAT = smooth([[0.0370, 0.3950], [0.0368, 0.4080], [0.0366, 0.4250], [0.0378, 0.4460], [0.0400, 0.4620], [0.0404, 0.4665]], 40), hat = merge([lathe(HAT, 72), at(lathe(smooth([[0.0404, 0.4665], [0.0398, 0.4695], [0.0300, 0.4702], [0.0001, 0.4712]], 24), 64))]);
  const band = (y, h, o = 0.0009) => { const r0 = rAt(HAT, y - h / 2), r1 = rAt(HAT, y + h / 2); return lathe([[r0, y - h / 2], [r0 + o, y - h / 2 + 0.0005], [r1 + o, y + h / 2 - 0.0005], [r1, y + h / 2]], 72); };
  const swag = (y0, dip, o) => rope(Array.from({ length: 13 }, (_, i) => { const u = i / 6 - 1, a = u * 1.45, y = y0 - dip * (1 - u * u), r = rAt(HAT, y) + o; return [r * Math.sin(a), y, r * Math.cos(a)]; }), 0.0012, 80);
  const hatG = merge([band(0.4000, 0.0078, 0.0012), band(0.4632, 0.0062, 0.0012), swag(0.4570, 0.0135, 0.0014), swag(0.4570, 0.0210, 0.0016), tassel(0.0395, 0.4560, 0.0070, 1.05), tassel(-0.0395, 0.4560, 0.0070, 1.05), at(lathe([[0, 0], [0.0062, 0.001], [0.0072, 0.006], [0.0050, 0.009], [0.0056, 0.0145], [0, 0.0145]], 24), [0, 0.4665, 0.0325])]);
  const star = at(badge(), [0, 0.4265, rAt(HAT, 0.4265) + 0.0006], [0.02, 0, 0], [1.02, 1.02, 1]);
  const visor = (() => { const P = [], U = [], I = [], na = 36, nr = 5; for (const top of [1, 0]) { const o = P.length / 3; for (let i = 0; i <= na; i++) for (let j = 0; j <= nr; j++) { const a = ((i / na) * 2 - 1) * 1.18, e = Math.max(0, Math.cos((a / 1.18) * 1.5708)), t = j / nr, r = 0.0368 + 0.0152 * t * Math.pow(e, 0.7); P.push(r * Math.sin(a), 0.3972 - 0.0066 * t * t * e - 0.0008 * t - (top ? 0 : 0.0014), r * Math.cos(a)); U.push(i / na, t); if (i < na && j < nr) { const q = o + i * (nr + 1) + j; top ? I.push(q, q + 1, q + nr + 1, q + 1, q + nr + 2, q + nr + 1) : I.push(q, q + nr + 1, q + 1, q + 1, q + nr + 1, q + nr + 2); } } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; })();
  const vRim = tube(Array.from({ length: 25 }, (_, i) => { const a = (i / 12 - 1) * 1.18, e = Math.max(0, Math.cos((a / 1.18) * 1.5708)), r = 0.0368 + 0.0154 * Math.pow(e, 0.7); return [r * Math.sin(a), 0.3972 - 0.0066 * e - 0.0014, r * Math.cos(a)]; }), 0.0010, 70, 7);
  const strap = merge(K.map((k) => tube([[k * 0.0372, 0.3960, 0.0080], [k * 0.0360, 0.3760, 0.0150], [k * 0.0335, 0.3570, 0.0215], [k * 0.0270, 0.3400, 0.0275]], 0.0012, 26, 7)));
  const pl = [], pl2 = []; for (let i = 0; i < 230; i++) { const t = i / 230, a = i * 2.39996, y = 0.4790 + 0.0430 * t, R = 0.0112 * Math.pow(Math.sin(Math.PI * Math.min(0.97, 0.16 + 0.80 * t)), 0.75), L = 0.013 + 0.006 * rnd(i), x0 = 0.0325 - 0.005 * t * t; (t > 0.62 ? pl2 : pl).push(taper([[0, y, x0], [R * 0.75 * Math.cos(a), y + L * 0.45, x0 + R * 0.75 * Math.sin(a)], [R * 1.02 * Math.cos(a + 0.2), y + L * (t > 0.8 ? 1 : 0.72), x0 + R * 1.02 * Math.sin(a + 0.2)]], (v) => 0.0016 * (1 - v) + 0.00025, 4, 5)); }
  // ── shoulders, arms, gauntlets
  const arm = sdfGeo((p) => sd.smin(sd.smin(sd.ell(p, [0.0590, 0.2830, 0], [0.0160, 0.0165, 0.0170]), sd.cap(p, [0.0610, 0.2800, 0], [0.0672, 0.2430, -0.001], 0.0148, 0.0136), 0.008), sd.cap(p, [0.0672, 0.2430, -0.001], [0.0668, 0.2090, 0.0040], 0.0136, 0.0126), 0.008), [0.038, 0.192, -0.021], [0.086, 0.304, 0.022], 0.0026);
  const mir = (g) => { const q = g.clone(); q.applyMatrix4(new THREE.Matrix4().makeScale(-1, 1, 1)); if (q.index) { const a = q.index.array; for (let i = 0; i < a.length; i += 3) { const t = a[i]; a[i] = a[i + 1]; a[i + 1] = t; } } else for (const n of Object.keys(q.attributes)) { const A = q.attributes[n], s0 = A.itemSize, v = A.array; for (let i = 0; i < v.length; i += 3 * s0) for (let j = 0; j < s0; j++) { const t = v[i + j]; v[i + j] = v[i + s0 + j]; v[i + s0 + j] = t; } } return q; };
  const cuffA = at(latheS([[0.0130, -0.0150], [0.0160, -0.0190], [0.0176, -0.0185], [0.0166, -0.010], [0.0150, -0.002], [0.0142, 0]], 24, 36), [0.0668, 0.2135, 0.0035], [0.10, 0, 0]), cuffT = merge([[0.0148, -0.0012, 0.0011], [0.0176, -0.0183, 0.0012]].map(([r, y, t]) => at(at(new THREE.TorusGeometry(r, t, 8, 40), [0, y, 0], [Math.PI / 2, 0, 0]), [0.0668, 0.2135, 0.0035], [0.10, 0, 0])).concat([-0.005, 0.0005, 0.006].map((x) => at(sph(0.0017, 12, 8), [0.0668 + x, 0.2045, 0.0195]))));
  const hand = sdfGeo((p) => { let d = sd.ell(p, [0.0665, 0.1865, 0.0050], [0.0088, 0.0125, 0.0125]); for (let i = 0; i < 4; i++) { const z = -0.0045 + 0.0062 * i; d = sd.smin(d, sd.cap(p, [0.0680, 0.1800, z], [0.0640, 0.1680 + 0.0008 * Math.abs(i - 1.4), z * 0.92 + 0.001], 0.0036, 0.0031), 0.0022); } d = sd.smin(d, sd.cap(p, [0.0625, 0.1890, 0.0150], [0.0590, 0.1755, 0.0178], 0.0038, 0.0033), 0.0025); return sd.smin(d, sd.cap(p, [0.0668, 0.2020, 0.0045], [0.0668, 0.1920, 0.0048], 0.0095, 0.0092), 0.004); }, [0.052, 0.160, -0.014], [0.082, 0.206, 0.027], 0.0014);
  const both = (g) => merge([g, mir(g)]);
  const eps = [], fr = []; for (let i = 0; i <= 30; i++) { const a = -1.95 + (i / 30) * 3.9, x = 0.0600 + 0.0182 * Math.cos(a), z = 0.0168 * Math.sin(a), y = 0.2925 - 0.0045 * Math.cos(a); fr.push(rope([[x, y, z], [x + 0.0022 * Math.cos(a), y - 0.0085, z + 0.0022 * Math.sin(a)], [x + 0.0020 * Math.cos(a), y - 0.0185 - 0.0012 * rnd(i), z + 0.0020 * Math.sin(a)]], 0.00118, 9)); }
  eps.push(at(sph(1, 36, 16), [0.0590, 0.2985, 0], [0, 0, -0.24], [0.0195, 0.0042, 0.0178]), at(at(new THREE.TorusGeometry(1, 0.105, 10, 48), [0, 0, 0], [Math.PI / 2, 0, 0]), [0.0595, 0.2965, 0], [0, 0, -0.24], [0.0188, 0.0170, 0.0172]), at(rb(0.030, 0.0034, 0.0135, 0.0015), [0.0420, 0.3035, 0], [0, 0, -0.26]), at(sph(0.0034, 16, 10), [0.0345, 0.3070, 0]));
  // ── the plinth and the lever
  const lever = merge([taper([[0, 0.3500, -0.030], [0, 0.3420, -0.0475], [0, 0.3000, -0.0560], [0, 0.2450, -0.0600], [0, 0.2020, -0.0655]], (t) => 0.0062 - 0.0010 * t, 26, 12), at(sph(0.0082, 20, 14), [0, 0.1985, -0.0660])]);
  return { boots, soles, cuffB, legs, stripes, tunic, hem, belt, cords: merge(cords), btn: merge(btn), buckle, bRim, col, colG, neck, head, nose, jaw, beard: merge(beard), hair: merge(hair), tache: merge(tache), hat, hatG, star, visor, vRim, strap, pl: merge(pl), pl2: merge(pl2), arms: both(arm), cuffs: both(cuffA), cuffT: both(cuffT), hands: both(hand), eps: both(merge(eps)), fr: both(merge(fr)), lever,
    b1: rb(0.148, 0.020, 0.116, 0.004, 3), b2: rb(0.126, 0.0160, 0.096, 0.003, 3), bl: merge([at(rb(0.1494, 0.0030, 0.1174, 0.0012), [0, 0.0155, 0]), at(rb(0.1274, 0.0026, 0.0974, 0.0010), [0, 0.0315, 0])]) };
});
const LOOK = {
  red: { coat: "#B01C26", trim: "#17315F", hat: "#141B2C", plume: ["#F6F0E4", "#C2202C"], legs: "#F1EADA", stripe: "#B01C26", iris: ["#6FA5E0", "#2C5FA6"], hair: "#F4EDDF", tache: "#EFE6D4", ruby: "#C2182B", base: "#17492F" },
  blue: { coat: "#2A62B4", trim: "#B01C26", hat: "#7E1420", plume: ["#F6F0E4", "#E6B54C"], legs: "#F1EADA", stripe: "#2A62B4", iris: ["#9A7446", "#5A3517"], hair: "#E9DFCC", tache: "#B98A55", ruby: "#2E6FD0", base: "#6E1620" },
};
export const Nut = ({ p, ry = 0, s = 1, look = "red" }) => {
  const g = nutG(), L = LOOK[look], au = goldP(), fur = (c) => TN("curly_teddy_natural", 0.05, c, { rough: 0.95, ns: 0.8, env: 0.55 }), W = (c, o) => paintW(c, o);
  const fm = memo("nutface" + look, () => new THREE.MeshPhysicalMaterial({ map: faceTex(look, L.iris), roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.22, envMapIntensity: 0.9 }));
  return <group position={p} rotation={[0, ry, 0]} scale={[s, s, s]}>
    <M g={g.b1} m={W(L.base)} p={[0, 0.0100, 0]} /><M g={g.b2} m={W(L.base)} p={[0, 0.0278, 0]} /><M g={g.bl} m={au} />
    <M g={g.boots} m={gloss("#15171C")} /><M g={g.soles} m={TN("brown_leather", 0.1, "#4A3020", { rough: 0.8 })} /><M g={g.cuffB} m={au} />
    <M g={g.legs} m={W(L.legs)} /><M g={g.stripes} m={W(L.stripe)} /><M g={g.tunic} m={W(L.coat)} /><M g={g.hem} m={au} /><M g={g.belt} m={TN("brown_leather", 0.08, "#F3ECDD", { rough: 0.6, ns: 0.5, env: 0.8 })} /><M g={g.cords} m={au} /><M g={g.btn} m={au} /><M g={g.buckle} m={TN("Metal009", 0.12, "#F2C877", { metal: 0.75, rough: 0.55, ns: 0.1, env: 1.6 })} /><M g={g.bRim} m={au} />
    <M g={g.neck} m={W("#E4B187")} /><M g={g.col} m={W(L.trim)} /><M g={g.colG} m={au} />
    <M g={g.head} m={fm} /><M g={g.nose} m={W("#E79C7A")} /><M g={g.jaw} m={W("#E8B488")} />
    <M g={g.hair} m={fur(L.hair)} /><M g={g.beard} m={fur(L.hair)} /><M g={g.tache} m={fur(L.tache)} />
    <M g={g.hat} m={TN("velour_velvet", 0.06, L.hat, { rough: 0.95, ns: 0.5, env: 0.9 })} /><M g={g.hatG} m={au} /><M g={g.star} m={TN("Metal009", 0.12, "#F2C877", { metal: 0.75, rough: 0.55, ns: 0.1, env: 1.6 })} /><M g={sph(0.0040, 20, 14)} m={gloss(L.ruby)} p={[0, 0.4265, 0.0392]} s={[1, 1, 0.7]} /><M g={g.visor} m={gloss("#0F1116", { side: THREE.DoubleSide })} /><M g={g.vRim} m={au} /><M g={g.strap} m={au} />
    <M g={g.pl} m={fur(L.plume[0])} /><M g={g.pl2} m={fur(L.plume[1])} />
    <M g={g.arms} m={W(L.coat)} /><M g={g.cuffs} m={W(L.trim)} /><M g={g.cuffT} m={au} /><M g={g.hands} m={W("#F5F0E6")} /><M g={g.eps} m={au} /><M g={g.fr} m={au} />
    <M g={g.lever} m={T("white_oak_veneer", 0.2, { color: "#C99A62", rough: 0.6 })} /><Blob p={[0, 0.001, 0]} w={0.23} d={0.19} k={0.55} />
  </group>;
};
