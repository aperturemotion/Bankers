import re
def sub(p,L):
    s=open(p).read()
    for a,b in L:
        assert s.count(a)>=1,(p,a[:70]); s=s.replace(a,b,1)
    open(p,'w').write(s)
K='src/w3d/f50_kit.tsx';LY='src/w3d/f50_lay.ts';T='src/w3d/f50_ticket.tsx';PR='src/w3d/f50_press.tsx';TW='src/w3d/f50_towers.tsx';R='src/w3d/f50_room.tsx';B='src/w3d/bo_press.tsx'
# brass: polished, no wood-like streaks
sub(K,[('brass: () => TN("Metal009", 0.12, "#C3943F", { rough: 0.62, metal: 1, env: 1.15, ns: 0.35 })','brass: () => TN("Metal009", 0.12, "#C9993F", { rough: 0.3, noRough: true, metal: 1, env: 1.2, ns: 0.12 })'),
 ('brassD: () => TN("Metal009", 0.10, "#8E6528", { rough: 0.85, metal: 1, env: 0.9, ns: 0.6 })','brassD: () => TN("Metal009", 0.10, "#8E6528", { rough: 0.42, noRough: true, metal: 1, env: 0.95, ns: 0.22 })')])
s=open(LY).read()
i=s.index('export const KEYS = ['); j=s.index('];',i)+2
s=s[:i]+'''export const KEYS = [
  { pos: [sl[0] - 0.20, sl[1] + 0.21, sl[2] + 0.44], target: [sl[0] + 0.05, sl[1] + 0.055, sl[2] - 0.05], fov: 46 },
  { pos: [-0.56, 1.50, 0.55], target: [-0.20, 1.43, -0.80], fov: 47 },
  { pos: [-0.46, 1.52, 1.42], target: [-0.185, 1.40, -0.10], fov: 44 },
  { pos: [-0.10, 1.45, 2.02], target: [-0.035, 1.235, 0], fov: 40 },
  { pos: [0.24, 1.40, 2.10], target: [0.005, 1.205, 0], fov: 39.6 },
  { pos: [0.40, 1.37, 2.04], target: [0.012, 1.203, 0], fov: 39.6 },
];
/** the shot (one eased glide), and the pose the lens really has: the engine adds its idle drift (cameq_glide.ts) */
const w = (p) => [O[0] + p[0], O[1] + p[1], O[2] + p[2]]; let SH = null;
export const shots = () => SH || (SH = glide(KEYS.map((k) => ({ ...k, pos: w(k.pos), target: w(k.target) })), { a: t0, e: END + 8, settle: { k: 4, f: SHARE - 22 }, v0: 6, ramp: [0.10, 0.70], report: true }));
const DRIFT = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
export const poseAt = (f) => { const L = shots(), s = L.find((q) => q.b === f && !q.cut) || (f <= t0 + 1 ? L[0] : L[L.length - 1]), d = DRIFT(f), g = (v) => v.map((x, i) => x + d[i] - O[i]); return { pos: g(s.pos), target: s.target.map((x, i) => x - O[i]), fov: s.fov }; };   // station-local
/** a station-local point on the 1080 × 1920 picture: [x, y, depth, px per metre there] */
export const onScreen = (k, p) => { const s = (a, b) => a.map((x, i) => x - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], n = (a) => { const l = Math.hypot(...a); return a.map((x) => x / l); }, cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; const F = n(s(k.target, k.pos)), R = n(cr(F, [0, 1, 0])), U = cr(R, F), d = s(p, k.pos), z = dot(d, F), m = 960 / (Math.max(0.02, z) * Math.tan((k.fov * Math.PI) / 360)); return [540 + dot(d, R) * m, 960 - dot(d, U) * m, z, m]; };'''+s[j:]
s=s.replace('import { lerp } from "./kit";','import { lerp } from "./kit";\nimport { glide } from "./cameq_glide";',1)
s=s.replace('C1 = [0.36, 0.175], C2 = [0.42, 0.212]','C1 = [0.36, 0.184], C2 = [0.42, 0.220]')
open(LY,'w').write(s)
# edges of a pack: cream sheets, a red hair between
s=open(T).read(); i=s.index('export const edgeT ='); j=s.index('\n',i)
s=s[:i]+'''export const edgeT = () => canvasTex("f50_edge", 1024, 1024, (c, W, H) => { c.fillStyle = "#F0E3C8"; c.fillRect(0, 0, W, H); for (let i = 0; i < 128; i++) { const y = i * 8, a = rnd(i * 3.3), b = rnd(i * 7.7 + 2); c.fillStyle = `rgb(${234 + 18 * a},${218 + 20 * a},${188 + 24 * a})`; c.fillRect(0, y, W, 8); c.fillStyle = `rgba(178,44,30,${b > 0.35 ? 0.42 + 0.35 * b : 0.12})`; c.fillRect(0, y, W, 1.6); c.fillStyle = `rgba(90,54,30,${0.12 + 0.2 * a})`; c.fillRect(0, y + 6.6, W, 1.4); } });'''+s[j:]
s=s.replace('faceT = () => canvasTex("f50_face"','faceT = () => canvasTex("f50_face"')
open(T,'w').write(s)
# press
sub(PR,[('''r={[0, 0, i * 1.3]} /></group>)}''','''r={[0, 0, i * 1.3]} /><M g={lathe("tcap", [[0, 0.0052], [0.003, 0.0048], [0.0062, 0.003], [0.0074, 0]], 24)} m={MAT.steel()} p={[0, 0, 0.0217]} r={[PI / 2, 0, 0]} /><B s={[0.0015, 0.0105, 0.0014]} m={S("#1C1208", 0.9)} p={[0, 0, 0.0265]} r={[0, 0, 0.3 + i * 1.1]} b={0} /></group>)}''')])
# towers
sub(TW,[('import { t0, END, LEN, BIL, DEAD, SHARE, TOP, TZ, H1, H2, N1, N2, X1, X2, BT, C1, C2, TW, THt, pw } from "./f50_lay";','import { t0, END, LEN, BIL, DEAD, SHARE, TOP, TZ, H1, H2, N1, N2, X1, X2, BT, C1, C2, TW, THt, pw, poseAt, onScreen, PO } from "./f50_lay";'),
 ('top = Math.max(b.y + 0.15, SRC[1] + 0.32)','top = Math.max(b.y + 0.15, SRC[1] + (b.at < t0 + 0.16 * LEN ? 0.11 : 0.30))'),
 ('[-0.9 * q * q * (1.2 - q), b.ry + 0.5 * q * q, (b.st ? -0.55 : -0.35) * Math.pow(q, 1.3)]','[-0.5 * q * q * (1.2 - q), b.ry - 0.35 * q * q, (b.st ? -0.5 : -0.3) * Math.pow(q, 1.3)]'),
 ('return [mk(packG().face, faceM()), mk(packG().side, P("edge", e, 0.92, { envMapIntensity: 0.12 })), mk(strapG(), S("#DCC193", 0.85, 0, { envMapIntensity: 0.2 }))]; });','return [mk(packG().face, faceM()), mk(packG().side, P("edge", e, 0.92, { envMapIntensity: 0.12 }))]; });'),
 ('L.push({ st, x:','L.push({ st, x:'),
 ('[["$2.8B", 0.0955, 0.080, "#15120F", 0.93], ["TICKETS SOLD", 0.1325, 0.0262, "#B9251A", 0.90]]','[["$2.8B", 0.0960, 0.080, "#15120F", 0.93], ["TICKETS SOLD", 0.1405, 0.0262, "#B9251A", 0.90]]'),
 ('[["$1.18B", 0.0945, 0.0800, "#15120F", 0.945], ["DISNEY\'S SHARE", 0.1315, 0.0262, "#B9251A", 0.93], ["DEADLINE EST.", 0.1690, 0.0262, "#15120F", 0.93]]','[["$1.18B", 0.0955, 0.0800, "#15120F", 0.945], ["DISNEY\'S SHARE", 0.1395, 0.0262, "#B9251A", 0.93], ["DEADLINE EST.", 0.1765, 0.0262, "#15120F", 0.93]]'),
 ('k: 1.4, grain: 0.5 })','k: 1.4, grain: 0.28 })'),
 ('{ color: "#E2A877", rough: 0.62, env: 0.7, ns: 0.9 }','{ color: "#FFD3A6", rough: 0.6, env: 0.7, ns: 0.9, gain: 2.3 }')])
s=open(TW).read()
i=s.index('/** the paper strap round a pack'); j=s.index('const Packs =',i); s=s[:i]+s[j:]
# loose tickets: printed on both sides; none may cross the show card or a landed figure
s=s.replace('q.computeVertexNormals(); return q; });\nconst cutMat','q.computeVertexNormals(); if (k < 0) { const u = q.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, 1 - u.getX(i)); } return q; });\nconst cutMat')
assert 'if (k < 0) { const u' in s
s=s.replace('p.setZ(i, k * (0.012','p.setZ(i, (0.012')
i=s.index('const AIR = (() => {'); j=s.index('const airM =',i); k=s.index('const Air = (',j)
air='''const flight = (i, n, sd) => { const S0 = pw(0.0, 1.10, 0.56), a = t0 + 0.02 * LEN, z = END - 26, q = (k) => rnd(i * 13.7 + k * 3.9 + 2 + sd * 31.7), near = i % 6 === 5; const at = lerp(a, z, (i + 0.6 * q(1)) / n) - 16; let e;   // e = where it comes to rest
  if (near) e = [q(2) < 0.5 ? -0.50 - 0.3 * q(3) : 0.50 + 0.35 * q(3), 0.004, 0.62 + 0.55 * q(4)]; else if (q(2) < 0.44) { const w = q(3); e = [w < 0.35 ? -0.52 - 0.35 * q(4) : w < 0.72 ? 0.47 + 0.45 * q(4) : -0.12 + 0.13 * q(4), TOP + 0.0025, w >= 0.72 ? 0.17 + 0.08 * q(5) : TZ[0] + 0.07 + (TD - 0.14) * q(5)]; } else e = [-1.2 + 2.6 * q(3), 0.004, 0.45 + 0.7 * q(4) - (q(5) < 0.3 ? 1.6 : 0)];
  return { at, s: [S0[0] + 0.2 * (q(6) - 0.5), S0[1], S0[2] + 0.1 * (q(7) - 0.5)], e: [e[0], e[1] + 0.00035 * i, e[2]], top: 0.30 + 0.5 * q(8), fl: (e[1] > 0.5 ? 44 : 62) + 16 * q(9), ry: 6.28 * q(10), sp: (2.2 + 3.2 * q(11)) * (q(12) < 0.5 ? -1 : 1), wb: 0.05 + 0.06 * q(13), up: q(14) < 0.82, ph: 6.28 * q(15) }; };
/** the boxes a loose ticket may not cross in front of: the show card, and each figure from a moment before it lands */
const card = pw(0.13, 1.91, 0.11), KEEP = [[card, 0.31, 0.18, t0 + 34], [[X1, TOP + H1 + C1[1] / 2, 0.03], C1[0] / 2, C1[1] / 2, BIL - 7], [[X2, TOP + H2 + C2[1] / 2, 0.03], C2[0] / 2, C2[1] / 2, SHARE - 7], [[X1, TOP + H1 / 2, 0.08], 0.09, H1 / 2, BIL + 4], [[X2, TOP + H2 / 2, 0.08], 0.09, H2 / 2, SHARE]];
const clear = (o) => { for (let f = Math.ceil(o.at); f < END; f++) { const p = (f - o.at) / o.fl; if (p > 1 && f % 6) continue; const k = poseAt(f), c = airPos(o, Math.min(1, p)), q = onScreen(k, c); if (q[2] < 0.05) continue; const r = 0.6 * TW * q[3]; if (q[2] < 0.42 && Math.abs(q[0] - 540) < 540 + r && Math.abs(q[1] - 960) < 960 + r) return false; for (const [v, w, h, from] of KEEP) { if (f < from) continue; const b = onScreen(k, v); if (b[2] < q[2]) continue; if (Math.abs(b[0] - q[0]) < w * b[3] + 0.85 * r && Math.abs(b[1] - q[1]) < h * b[3] + 0.7 * r) return false; } } return true; };
const airPos = (o, p) => { const q = 1 - p, u = 0.24, y = p < u ? o.s[1] + o.top * (1 - Math.pow(1 - p / u, 2)) : lerp(o.s[1] + o.top, o.e[1], (() => { const t = (p - u) / (1 - u); return 0.72 * t + 0.28 * t * t; })()), h = 1 - Math.pow(1 - p, 1.5), sw = Math.sin(o.ph + p * 9) * o.wb * Math.sin(PI * p); return [lerp(o.s[0], o.e[0], h) + sw, Math.max(y, o.e[1] + 0.03 * q), lerp(o.s[2], o.e[2], h) + 0.6 * sw * Math.cos(o.ph)]; };
const AIR = () => once("air", () => { const L = [], n = 58; for (let i = 0; i < n; i++) for (let sd = 0; sd < 60; sd++) { const o = flight(i, n, sd); if (clear(o)) { L.push(o); break; } } return L; });
const airM = (o, f) => { const p = (f - o.at) / o.fl; if (p < 0) return null; if (p >= 1) return mtx(o.e, [o.up ? -PI / 2 : PI / 2, 0, o.ry * 0.12 + (o.ry % 0.5)], 1, "YXZ"); const land = sm((p - 0.80) / 0.20), tx = (o.up ? -PI / 2 : PI / 2) * land + (1 - land) * (o.ph + o.sp * p * 3.1), tz = lerp(0.7 * Math.sin(o.ph * 2 + p * 7), o.ry * 0.12 + (o.ry % 0.5), land);
  return mtx(airPos(o, p), [tx, (1 - land) * 0.6 * Math.sin(o.ph + p * 5), tz], 1, "YXZ"); };
'''
s=s[:i]+air+s[k:]
s=s.replace('const o = new THREE.InstancedMesh(curlG(1), cutMat(s, c), AIR.length + 60)','const o = new THREE.InstancedMesh(curlG(c ? 1 : -1), cutMat(s, true), 120)')
s=s.replace('AIR.forEach((o) =>','AIR().forEach((o) =>')
open(TW,'w').write(s)
sub(R,[('const Beam = ({ z, y = 2.86, h = 0.24, d = 0.20 }) => (<group position={[0.1, y, z]}><B s={[4.5, h, d]}','const Beam = ({ z, y = 2.86, h = 0.24, d = 0.20 }) => (<group position={[0.1, y, z]}><B s={[4.5, h, d]}'),('<Beam z={0.9} />','')])
# station
s=open(B).read()
i=s.index('const DRIFT = '); j=s.index('const Sweep = (',i); s=s[:i]+s[j:]
s=s.replace('import { glide } from "./cameq_glide";\n','')
s=s.replace('import { O, W0, t0, END, BIL, SHARE, DEAD, IN, LEN, KEYS, PG0 } from "./f50_lay";','import { O, W0, t0, END, BIL, SHARE, IN, PG0, shots, poseAt } from "./f50_lay";')
s=s.replace('.add(new THREE.Vector3(...k.pos)).sub(new THREE.Vector3(...O));','.add(new THREE.Vector3(...k.pos));')
i=s.index('const Scene = ('); s=s[:i]+'''// ── the first frames: we come out through the dark brass slot (the scene before ends going into one) ──
const slotG = () => once("slG", () => { const s = new THREE.Shape([[-3, -3], [3, -3], [3, 3], [-3, 3]].map((p) => new THREE.Vector2(...p))), a = 0.050, b = 0.0125, h = new THREE.Path(); h.absarc(a - b, 0, b, -Math.PI / 2, Math.PI / 2, false); h.absarc(-a + b, 0, b, Math.PI / 2, 1.5 * Math.PI, false); s.holes.push(h); return new THREE.ShapeGeometry(s, 24); });
const rimG = () => once("slR", () => { const a = 0.050, b = 0.0125, L = []; for (let i = 0; i <= 24; i++) { const t = -Math.PI / 2 + (i / 24) * Math.PI; L.push([a - b + b * Math.cos(t), b * Math.sin(t), 0]); } for (let i = 0; i <= 24; i++) { const t = Math.PI / 2 + (i / 24) * Math.PI; L.push([-a + b + b * Math.cos(t), b * Math.sin(t), 0]); } return tube(L, 0.0022, 220, 12, true); });
const SLN = 10;
const Slot = ({ f }) => { const t = (f - W0.start) / SLN; if (t >= 1 || f <= W0.start) return null; const k = poseAt(f), P0 = new THREE.Vector3(...k.pos), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(P0, new THREE.Vector3(...k.target), new THREE.Vector3(0, 1, 0))), c = new THREE.Vector3(0, -0.004 * (1 - t), -0.25).applyQuaternion(q).add(P0), g = 1.02 / Math.pow(1 - t * 0.985, 1.25);
  return <group position={c.toArray()} quaternion={q.toArray()} scale={[g, g, 1]}><mesh geometry={slotG()} material={once("slM", () => new THREE.MeshBasicMaterial({ color: "#050403", fog: false }))} userData={{ noShadow: true, noCast: true }} frustumCulled={false} /><mesh geometry={rimG()} material={MAT.brass()} position={[0, 0, 0.001]} userData={{ noShadow: true, noCast: true }} frustumCulled={false} /></group>; };
'''+s[i:]
s=s.replace('<Sweep f={f} /></group>); };','<Sweep f={f} /><Slot f={f} /></group>); };')
i=s.index('const w = (p) =>'); s=s[:i]+s[s.index('export const ST ='):]
i=s.index('  shots: () => glide('); j=s.index('\n',i); s=s[:i]+'  shots,'+s[j:]
s=s.replace('import { FRedraw, canvasTex, clamp01, fibres, once, paperT, press, PAPER, rnd } from "./f50_kit";','import { FRedraw, MAT, canvasTex, clamp01, fibres, once, press, tube, PAPER } from "./f50_kit";')
s=s.replace('Scene, sfx: () => [] };','''Scene, sfx: () => [
    { s: "n49_rollers", at: W0.start + 1, dur: 72, vol: 0.30 }, { s: "n49_book3", at: BIL + 1, dur: 14, vol: 0.496 },   // the press runs while the web shoots out; the $2.8B sign lands on its tower
    { s: "n49_book2", at: SHARE + 1, dur: 13, vol: 0.525 }, { s: "n49_page", at: PG0 - 2, dur: 30, vol: 0.365 },       // the $1.18B sign lands; the paper sweeps up
  ] };''')
open(B,'w').write(s)
