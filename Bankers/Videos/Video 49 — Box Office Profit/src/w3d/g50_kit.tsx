// @ts-nocheck
// ★ V49 build 2, builder G — kit of the palace lobby: the carved-ornament maps (scratchpad/g50_relief.py), materials (ivory, green marble, bronze, gilt),
//   swept mouldings, real relief geometry from the height fields, cut letters, and the owner of fog + image light.
import React, { useMemo } from "react";
import * as THREE from "three";
import { delayRender, continueRender, staticFile } from "remotion";
import { useThree, useFrame } from "@react-three/fiber";
import { canvasTex, rnd } from "./kit";
import { T, TN, S, PH, GL, rb as rb2, boxUV, cyl, lathe, tube, at, merge, mat4, M, Inst, say } from "./c48_kit";
import { memo, latheS, taper } from "./c48r_kit";
import { HEI } from "./g50_heights";
import { GLYPH } from "./g50_glyph";
/** a box with one-step rounded edges (108 triangles instead of 300: there are hundreds) */
export const rb = (w, h, d, r = 0.004, seg = 1) => rb2(w, h, d, r, seg);
export { T, TN, S, PH, GL, boxUV, cyl, lathe, tube, at, merge, mat4, M, Inst, say, memo, latheS, taper, rnd, canvasTex };
export const v3 = (a) => new THREE.Vector3(...a);

// ── our own maps ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const loader = new THREE.TextureLoader(); let redraw = null; const base = {}; let pending = 0; const held = [];
export const Redraw = () => { const advance = useThree((s) => s.advance); redraw = () => advance(performance.now(), true); return null; };
const settle = () => { if (--pending > 0) return; requestAnimationFrame(() => { try { redraw && redraw(); } catch (e) {} held.splice(0).forEach((h) => continueRender(h)); }); };
export const hold = (name) => { const h = delayRender("g50 " + name, { timeoutInMilliseconds: 230000 }); held.push(h); pending++; return settle; };
export const own = (path, srgb) => { if (base[path]) return base[path]; const done = hold(path); const t = loader.load(staticFile(path), () => { t.needsUpdate = true; done(); }, undefined, () => { console.error("g50 map FAIL " + path); done(); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 16; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return (base[path] = t); };
/** the carved ornaments: kind iv (ivory + gilt), gr (green enamel + gilt), or one material over the cavity map: ivory, gilt, bronze, oak */
const KIND = { ivory: ["#FFF0D8", 0, 0.62, 0.7], gilt: ["#E2AC55", 0.92, 0.40, 1.35], bronze: ["#A8713A", 0.95, 0.42, 1.3], dark: ["#5A3A22", 0.9, 0.45, 1.2], oak: ["#7A4A28", 0, 0.55, 0.6] };
export const relief = (name, kind = "iv", ns = 1) => memo(`g50rel${name}|${kind}|${ns}`, () => {
  const two = kind === "iv" || kind === "gr", D = "tex/g50/" + name, m = new THREE.MeshStandardMaterial({ map: own(`${D}_${two ? kind : "c"}.jpg`, true), normalMap: own(D + "_n.jpg"), envMapIntensity: two ? 1.15 : KIND[kind][3] }); m.normalScale.set(ns, ns);
  if (two) { const o = own(D + "_orm.jpg"); m.roughnessMap = o; m.metalnessMap = o; m.roughness = 0.95; m.metalness = 0.92; } else { m.color.set(KIND[kind][0]); m.metalness = KIND[kind][1]; m.roughness = KIND[kind][2]; }
  return m;
});
export const IVORY = (tile = 1.7, c = "#FFF7E8") => T("marble014", tile, { color: c, rough: 0.60, ns: 0.4, env: 0.75 });
export const GREENM = (tile = 0.9) => memo("g50green" + tile, () => { const m = T("marble016", tile, { rough: 0.32, ns: 0.4, env: 1.1, k: "g50" }).clone(); m.color = new THREE.Color().setRGB(1.5, 3.4, 2.3, THREE.LinearSRGBColorSpace); return m; });
export const BRONZE = (c = "#A66E38", rough = 0.46) => TN("Metal009", 0.35, c, { metal: 0.96, rough: rough * 1.6, ns: 0.3, env: 1.45 });
export const BRASS = (rough = 0.34) => TN("Metal009", 0.22, "#E0AC5A", { metal: 1, rough: rough * 1.5, ns: 0.16, env: 1.6 });
export const GILT = () => TN("Metal009", 0.3, "#E8B45C", { metal: 0.95, rough: 0.62, ns: 0.35, env: 1.5 });
export const OAK = (tile = 0.9, c = "#B98A60", rot = 0) => T("smoked_walnut_veneer", tile, { color: c, rough: 0.62, ns: 0.9, env: 0.7, rot });
export const glow = (c, k = 1) => GL(c, k);

// ── geometry ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
/** a profile [[z, y] …] (bottom to top) swept from x0 to x1. uv: u = reps across the length, v 0…1 along the profile (or metres when reps = 0) */
export const sweep = (prof, x0, x1, reps = 0, round = false) => {
  const pr = round ? new THREE.CatmullRomCurve3(prof.map(([z, y]) => new THREE.Vector3(0, y, z)), false, "centripetal").getPoints(prof.length * 4).map((v) => [v.z, v.y]) : prof;
  let L = 0; const d = [0]; for (let i = 1; i < pr.length; i++) { L += Math.hypot(pr[i][0] - pr[i - 1][0], pr[i][1] - pr[i - 1][1]); d.push(L); }
  const P = [], N = [], U = [], I = [], W = x1 - x0;
  for (let i = 0; i < pr.length - 1; i++) { const [z0, y0] = pr[i], [z1, y1] = pr[i + 1], n0 = round ? nr(pr, i) : null, n1 = round ? nr(pr, i + 1) : null, fl = [y1 - y0, -(z1 - z0)], l = Math.hypot(...fl) || 1, f = [fl[0] / l, fl[1] / l], b = P.length / 3, vv = (k) => (reps ? d[k] / L : d[k]), uu = (x) => (reps ? (x - x0) / W * reps : x);
    for (const [x, z, y, n, k] of [[x0, z0, y0, n0 || f, i], [x1, z0, y0, n0 || f, i], [x1, z1, y1, n1 || f, i + 1], [x0, z1, y1, n1 || f, i + 1]]) { P.push(x, y, z); N.push(0, n[1], n[0]); U.push(uu(x), vv(k)); }
    I.push(b, b + 1, b + 2, b, b + 2, b + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return g;
};
const nr = (pr, i) => { const a = pr[Math.max(0, i - 1)], b = pr[Math.min(pr.length - 1, i + 1)], n = [b[1] - a[1], -(b[0] - a[0])], l = Math.hypot(...n) || 1; return [n[0] / l, n[1] / l]; };
/** a flat upright face w × h with its picture repeated (ru, rv), centred, facing +z */
export const face = (w, h, ru = 1, rv = 1) => { const g = new THREE.PlaneGeometry(w, h), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * ru, u.getY(i) * rv); return g; };
const hf = (name) => memo("g50hf" + name, () => { const h = HEI[name], s = atob(h.d), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return { w: h.w, h: h.h, a }; });
/** REAL relief: a grid w × h metres pushed out by the ornament's height field (depth m), reps across; bend(x, y, z) → [x, y, z] optional */
export const carved = (name, w, h, depth, { reps = 1, nx = null, ny = null, bend = null, wrap = true, fine = false, u0 = 0 } = {}) => {   // fine: the few reliefs near the lens; the rest keep their depth with a fifth of the triangles, the normal map draws the cuts
  const f = hf(name), qk = fine ? 1 : 0.43, NX = Math.max(8, Math.round((nx || f.w * reps) * qk)), NY = Math.max(6, Math.round((ny || f.h) * qk)), P = [], U = [], I = [], smp = (u, v) => { u = wrap ? ((u % 1) + 1) % 1 : Math.min(0.99999, Math.max(0, u)); const x = u * f.w - 0.5, y = (1 - v) * f.h - 0.5, xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, q = (i, j) => f.a[(wrap ? (i + f.w) % f.w : Math.min(f.w - 1, Math.max(0, i))) + f.w * Math.min(f.h - 1, Math.max(0, j))] / 255; return (q(xi, yi) * (1 - fx) + q(xi + 1, yi) * fx) * (1 - fy) + (q(xi, yi + 1) * (1 - fx) + q(xi + 1, yi + 1) * fx) * fy; };
  for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) { const u = (i / NX) * reps + u0, v = j / NY; let p = [(i / NX - 0.5) * w, (v - 0.5) * h, smp(u, v) * depth]; if (bend) p = bend(...p); P.push(...p); U.push(u, v); }
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + 1, c = a + NX + 1, d = c + 1; I.push(a, b, d, a, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
};
/** words cut from metal: cap height (m), depth; centred on x, baseline y = 0, back at z = 0 */
export const words = (s, cap, depth = 0.03, { track = 0.02, bevel = 0.006, seg = 7 } = {}) => memo(`g50w${s}|${cap}|${depth}|${track}|${bevel}`, () => {
  const em = cap / 0.7, G = []; let x = 0;
  for (const ch of s) { const g = GLYPH[ch]; if (g.c.length) { const sp = new THREE.ShapePath(); for (const k of g.c) { const q = k.slice(1).map((n) => n * em); if (k[0] === "M") sp.moveTo(x + q[0], q[1]); else if (k[0] === "L") sp.lineTo(x + q[0], q[1]); else if (k[0] === "Q") sp.quadraticCurveTo(x + q[0], q[1], x + q[2], q[3]); else if (k[0] === "C") sp.bezierCurveTo(x + q[0], q[1], x + q[2], q[3], x + q[4], q[5]); }
      const sh = sp.toShapes(false);
      G.push(new THREE.ExtrudeGeometry(sh, { depth: Math.max(0.0005, depth - 2 * bevel), bevelEnabled: bevel > 0, bevelSize: bevel * 0.7, bevelThickness: bevel, bevelSegments: cap < 0.1 ? 1 : 2, curveSegments: cap < 0.1 ? 4 : seg })); } x += (g.w + track) * em; }
  const W = x - track * em, g = merge(G.map((q) => boxUV(q))); g.translate(-W / 2, 0, bevel); g.userData.w = W; return g;
});
/** a fluted half or whole shaft (radius r, height h), its foot at y = 0; a0…a1 the arc it shows (0 = +z) */
export const shaft = (r, h, { flutes = 20, a0 = -Math.PI, a1 = Math.PI, taperK = 0.90, dep = 0.075 } = {}) => {
  const n = flutes * 8, P = [], U = [], I = [], R = r < 0.12 ? [0, 0.05, 0.95, 1] : [0, 0.03, 0.06, 0.35, 0.94, 0.97, 1]; const A = (a1 - a0) / (2 * Math.PI);
  const m = Math.round(n * A); for (const t of R) for (let i = 0; i <= m; i++) { const a = a0 + ((a1 - a0) * i) / m, k = (i % 8) / 8, fl = t > 0.04 && t < 0.96 ? dep * Math.sqrt(Math.max(0, 1 - Math.pow((k - 0.5) / 0.42, 2))) : 0, rr = r * (1 - (1 - taperK) * t) * (1 - fl); P.push(rr * Math.sin(a), h * t, rr * Math.cos(a)); U.push((a - a0) * r, h * t); }
  for (let j = 0; j < R.length - 1; j++) for (let i = 0; i < m; i++) { const a = j * (m + 1) + i, b = a + 1, c = a + m + 1, d = c + 1; I.push(a, b, d, a, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); const q = g.toNonIndexed(); q.computeVertexNormals(); return q;
};
/** a leafy capital: a bell wrapped in two rows of real acanthus relief, a square abacus with corner volutes; foot at y = 0, height h, neck radius r */
export const capital = (r, h) => memo(`g50cap${r}|${h}`, () => {
  const small = r < 0.15, vs = small ? 11 : 30, G = [], two = Math.max(6, Math.round((2 * Math.PI * r) / (h * 0.40))), wrapB = (R0, lean, y0) => (x, y, z) => { const t = y + 0.5, a = x * 2 * Math.PI, k = R0 * (1 + lean * t * t * t) + z; return [k * Math.sin(a), y0 + t * h * 0.52, k * Math.cos(a)]; };
  G.push(carved("leaf", 1, 1, r * 0.22, { reps: two, nx: two * (small ? 18 : 30), ny: small ? 18 : 34, bend: wrapB(r * 1.02, 0.30, 0) }), carved("leaf", 1, 1, r * 0.24, { reps: two, nx: two * (small ? 18 : 30), ny: small ? 18 : 34, bend: (x, y, z) => { const q = wrapB(r * 1.0, 0.52, h * 0.34)(x + 0.5 / two, y, z); return q; } }));
  const a = [[r * 1.52, h * 0.80], [r * 1.62, h * 0.86], [r * 1.52, h * 0.90], [r * 1.66, h * 0.92], [r * 1.66, h]]; G.push((small ? new THREE.BoxGeometry(r * 3.0, h * 0.07, r * 3.0) : rb(r * 3.0, h * 0.07, r * 3.0, 0.004)).clone().translate(0, h * 0.885, 0), rb(r * 3.25, h * 0.08, r * 3.25, 0.006).clone().translate(0, h * 0.96, 0));
  for (let k = 0; k < 4; k++) { const an = Math.PI / 4 + (k * Math.PI) / 2, pts = []; for (let i = 0; i <= vs; i++) { const t = i / vs, q = r * 0.42 * (1 - 0.82 * t), b = -Math.PI / 2 + t * 9.5, R = r * 1.62 + q * Math.cos(b), y = h * 0.66 + q * Math.sin(b); pts.push([R * Math.sin(an), y, R * Math.cos(an)]); } G.push(taper(pts, (t) => r * 0.105 * (1 - 0.5 * t), small ? 11 : 34, small ? 4 : 7)); }
  return merge(G);
});
/** an Attic base: torus, hollow, torus on a square plinth; height h, column radius r */
export const pedestal = (r, h) => memo(`g50ped${r}|${h}`, () => merge([boxUV(rb(r * 2.9, h * 0.34, r * 2.9, 0.006).clone().translate(0, h * 0.17, 0)), latheS([[r * 1.36, h * 0.34], [r * 1.44, h * 0.44], [r * 1.36, h * 0.56], [r * 1.20, h * 0.60], [r * 1.14, h * 0.70], [r * 1.22, h * 0.76], [r * 1.26, h * 0.84], [r * 1.18, h * 0.92], [r * 1.0, h]], r < 0.15 ? 14 : 40, r < 0.15 ? 18 : 40)]));
/** instanced meshes from [{ g, m, list }] */
/** what stands behind the lift or left of its widest view is never in a picture: not built */
const seen = (l) => l.filter((m) => m.elements[14] < 5.0 && m.elements[12] > -3.75);
export const Many = ({ sets }) => <group>{sets.map((s) => ({ ...s, list: seen(s.list) })).filter((s) => s.list.length).map((s, i) => <Inst key={i} g={s.g} m={s.m} list={s.list} colors={s.colors} ns={s.ns} />)}</group>;
/** merge a bag of geometries by material: bag(add) → [{ g, m }] */
export const bag = (fill) => { const B = new Map(); fill((m, g, p, r, s) => { const q = p || r || s ? at(g, p, r, s) : g; if (!B.has(m)) B.set(m, []); B.get(m).push(q); }); return [...B].map(([m, l]) => ({ m, g: merge(l) })); };
export const Bag = ({ k, fill, ns = false }) => { const l = useMemo(() => memo("g50bag" + k, () => bag(fill)), []); return <group>{l.map((q, i) => <M key={i} g={q.g} m={q.m} ns={ns} />)}</group>; };

// ── the air: clear daylight falling through a glass roof (owned only while this station's pictures are on, handed back on the cut) ─────────
export const FOGC = "#E9E4D6", DENS = 0.0085;
const envOf = (gl) => {
  const g = new THREE.SphereGeometry(20, 64, 40), p = g.attributes.position, c = [], d = new THREE.Vector3(), C = (h) => new THREE.Color(h), sky = C("#DCEBFF"), wall = C("#D8C6A4"), low = C("#7E6648"), flo = C("#5C5A46"), q = new THREE.Color(), sun = v3([-0.42, 0.86, 0.30]).normalize();
  for (let i = 0; i < p.count; i++) { d.fromBufferAttribute(p, i).normalize(); const e = d.y, az = Math.atan2(d.x, d.z); let k = 1; if (e > 0.52) { q.copy(sky); const rib = Math.abs(Math.sin(az * 7)) < 0.16 || Math.abs(Math.sin(e * 16)) < 0.2; k = rib ? 0.7 : 3.1; } else if (e > -0.06) { q.copy(wall).lerp(low, 0.25 + 0.5 * Math.max(0, 0.3 - e)); k = 0.62 + 0.42 * (Math.sin(az * 9) > 0.2 ? 1 : -0.4) * (e < 0.42 ? 1 : 0.2) + (Math.abs(e - 0.20) < 0.03 ? -0.35 : 0); } else { q.copy(flo); k = 0.45; } const s = Math.max(0, d.dot(sun)); k += 16 * Math.pow(s, 160); c.push(q.r * k, q.g * k, q.b * k); }
  g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); const sc = new THREE.Scene(); sc.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, toneMapped: false })));
  const pm = new THREE.PMREMGenerator(gl), t = pm.fromScene(sc, 0.015).texture; pm.dispose(); return t;
};
export const Air = ({ on, k = 1.15 }) => {
  const scene = useThree((s) => s.scene), gl = useThree((s) => s.gl), env = useMemo(() => envOf(gl), [gl]), keep = React.useRef(null);
  const back = () => { if (scene.environment === env) { scene.environment = keep.current?.e ?? scene.environment; scene.environmentIntensity = keep.current?.k ?? 0.55; keep.current = null; } };
  const set = () => { if (!on) return back(); if (scene.environment !== env) { keep.current = { e: scene.environment, k: scene.environmentIntensity }; scene.environment = env; } scene.environmentIntensity = k; if (scene.fog) { scene.fog.density = DENS; scene.fog.color.set(FOGC); } if (scene.background?.isColor) scene.background.set(FOGC); };
  useFrame(set, -2); React.useEffect(() => back, []); return null;
};
