// @ts-nocheck
// ★ V48 builder E — shared helpers for the three flight places (gate, checkin, runway): fog per place, tubes, lofts, fitted Figtree print,
//   a baked evergreen garland with small warm lights, snow bodies.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { delayRender, continueRender, staticFile } from "remotion";
import { canvasTex, rnd } from "./kit";
import { FIG, S, T, TN, planeG } from "./req_kit";
import { bevelBox } from "./mx";
import { Needles } from "./r2eq_parts";

/** a baked map of this film (public/tex/e48_baked, made by scratchpad/e48_bake.py); the frame waits for it */
const _bk = {}; const bkLoader = new THREE.TextureLoader();
export const baked = (file, { srgb = true, wrap = false } = {}) => (_bk[file] ??= (() => { const h = delayRender("e48 baked " + file, { timeoutInMilliseconds: 230000 }); const done = () => requestAnimationFrame(() => { bkRedraw?.(); continueRender(h); });
  const t = bkLoader.load(staticFile("tex/e48_baked/" + file), () => { t.needsUpdate = true; done(); }, undefined, () => { console.error("e48 baked FAIL " + file); done(); }); if (srgb) t.colorSpace = THREE.SRGBColorSpace; if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 16; return t; })());
let bkRedraw = null;
/** mount once in a place that uses baked maps: a late map redraws the canvas before the frame is released */
export const BakedRedraw = () => { const advance = useThree((st) => st.advance); bkRedraw = () => { try { advance(performance.now(), true); } catch (e) {} }; return null; };
/** the place's own fog and sky ground, only while its picture is on (the engine sets the house fog again on every frame) */
export const PlaceFog = ({ on, color, density, bg = color }) => {
  const { scene } = useThree();
  useFrame(() => { if (!on) return; if (scene.fog) { scene.fog.density = density; scene.fog.color.set(color); } if (scene.background?.isColor) scene.background.set(bg); }, -2);
  return null;
};
/** a bevelled box */
export const V = ({ s, p = [0, 0, 0], r = [0, 0, 0], m, bev = 0.006, ns = false }) => (
  <mesh position={p} rotation={r} geometry={bevelBox(s[0], s[1], s[2], Math.min(bev, s[0] / 2.2, s[1] / 2.2, s[2] / 2.2), 2)} material={m} userData={ns ? { noShadow: true } : undefined} />
);
export const Pl = ({ w, h, p = [0, 0, 0], r = [0, 0, 0], m, ro, ns = true }) => (
  <mesh position={p} rotation={r} geometry={planeG(w, h)} material={m} userData={ns ? { noShadow: true } : undefined} renderOrder={ro} />
);
/** a print plane (uv 0..1) */
export const Print = ({ w, h, p = [0, 0, 0], r = [0, 0, 0], m, ro, ns = true }) => (
  <mesh position={p} rotation={r} material={m} userData={ns ? { noShadow: true } : undefined} renderOrder={ro} geometry={useMemo(() => new THREE.PlaneGeometry(w, h), [w, h])} />
);
export const tubeG = (pts, r, seg = 48, rs = 12) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))), seg, r, rs, false);
export const Tube = ({ pts, r = 0.004, m, seg = 48, rs = 12 }) => <mesh geometry={useMemo(() => tubeG(pts, r, seg, rs), [JSON.stringify(pts), r])} material={m} />;
/** straight bar between two points */
export const Bar = ({ a, b, r = 0.02, m, seg = 16 }) => {
  const { p, q, l } = useMemo(() => { const A = new THREE.Vector3(...a), Bv = new THREE.Vector3(...b), d = Bv.clone().sub(A), l = d.length(); return { p: A.add(Bv).multiplyScalar(0.5).toArray(), q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()).toArray(), l }; }, [a.join(), b.join()]);
  return <mesh position={p} quaternion={q} geometry={useMemo(() => new THREE.CylinderGeometry(r, r, l, seg), [r, l])} material={m} />;
};
/** loft: rings = [[x,y,z]…][] all the same length (closed loops, last point = first); u along the rings, v round them */
export const loft = (rings, { capA = false, capB = false, us = null } = {}) => {
  const n = rings.length, k = rings[0].length, P = [], U = [], I = [];
  rings.forEach((R, i) => R.forEach((q, j) => { P.push(...q); U.push(us ? us[i] : i / (n - 1), j / (k - 1)); }));
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < k - 1; j++) { const a = i * k + j, b = a + 1, c = a + k, d = c + 1; I.push(a, c, b, b, c, d); }
  const cap = (i, flip) => { const c0 = P.length / 3; const R = rings[i]; const c = [0, 1, 2].map((x) => R.slice(0, -1).reduce((s, q) => s + q[x], 0) / (k - 1)); P.push(...c); U.push(i / (n - 1), 0.5);
    const base = P.length / 3; R.forEach((q, j) => { P.push(...q); U.push(i / (n - 1), j / (k - 1)); });
    for (let j = 0; j < k - 1; j++) flip ? I.push(c0, base + j, base + j + 1) : I.push(c0, base + j + 1, base + j); };
  if (capA) cap(0, true); if (capB) cap(n - 1, false);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
  // weld the seam's normals (first and last point of a ring are one place)
  const N = g.attributes.normal; for (let i = 0; i < n; i++) { const a = i * k, b = a + k - 1; const v = new THREE.Vector3(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); }
  return g;
};
export const lathe = (pts, seg = 64) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);

// ── print ────────────────────────────────────────────────────────────────────────────────────────
/** a line of Figtree set to CAP height `cap` (px) and never wider than `max`; x = anchor, base = its baseline; returns the cap height used */
export const line = (c, s, x, base, cap, { w = 800, color = "#FFFFFF", align = "center", max = 1e9, track = 0 } = {}) => {
  let px = cap / 0.7;
  const set = () => { c.font = `${w} ${px}px ${FIG}`; if ("letterSpacing" in c) c.letterSpacing = `${track * px}px`; };
  set(); const m = c.measureText(s).width; if (m > max) { px *= max / m; set(); }
  c.fillStyle = color; c.textAlign = align; c.textBaseline = "alphabetic";
  c.fillText(s, x + (align === "center" ? (track * px) / 2 : 0), base);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  return px * 0.7;
};
export const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
/** the airliner seen from above, nose up, centred, `s` px long (an airport pictogram) */
export const planeIcon = (c, x, y, s, rot = 0, color = "#FFFFFF") => {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s / 100, s / 100); c.fillStyle = color; c.beginPath();
  c.moveTo(0, -50); c.bezierCurveTo(5, -46, 6, -38, 6, -30); c.lineTo(6, -14); c.lineTo(46, 12); c.lineTo(46, 21); c.lineTo(6, 9); c.lineTo(5, 32); c.lineTo(18, 42); c.lineTo(18, 49); c.lineTo(0, 44);
  c.lineTo(-18, 49); c.lineTo(-18, 42); c.lineTo(-5, 32); c.lineTo(-6, 9); c.lineTo(-46, 21); c.lineTo(-46, 12); c.lineTo(-6, -14); c.lineTo(-6, -30); c.bezierCurveTo(-6, -38, -5, -46, 0, -50); c.closePath(); c.fill(); c.restore();
};
/** a screen: the canvas is its own light */
export const screenMat = (tex, k = 1) => new THREE.MeshStandardMaterial({ color: "#05070A", roughness: 0.28, metalness: 0, emissive: "#FFFFFF", emissiveMap: tex, emissiveIntensity: k, envMapIntensity: 0.4 });
export const glassM = (color = "#C8D8EC", opacity = 0.1) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.05, transparent: true, opacity, depthWrite: false, envMapIntensity: 1.2 });

// ── Christmas dressing ──────────────────────────────────────────────────────────────────────────
/** an evergreen garland hung in swags along x: from x0 to x1, `n` swags, sag s; small warm lights and red berries sit in it */
export const Garland = ({ x0, x1, y, z, n = 3, sag = 0.18, seed = 1, dens = 46, len = 1.5, lights = true, per = 9 }) => {
  const at = (t) => { const k = t * n, u = k - Math.floor(k); return [x0 + (x1 - x0) * t, y - sag * 4 * u * (1 - u), z]; };
  const L = x1 - x0, cnt = Math.round(L * dens);
  const pts = useMemo(() => [...Array(cnt)].map((_, i) => {
    const t = Math.min(0.9999, (i + rnd(i + seed)) / cnt), p = at(t), q = at(Math.min(0.9999, t + 0.002)), dx = q[0] - p[0], dy = q[1] - p[1];
    return [p[0], p[1] + (rnd(i * 3 + seed) - 0.5) * 0.05, p[2] + rnd(i * 7 + seed) * 0.03, dx * 320 * (rnd(i * 13) > 0.2 ? 1 : -1), dy * 320 + (rnd(i * 5 + seed) - 0.5) * 1.6, (rnd(i * 11 + seed) - 0.35) * 1.4];
  }), []);
  const bulbs = useMemo(() => {
    const nb = Math.round(L * 9), g = new THREE.SphereGeometry(0.011, 10, 8), o = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: "#FFD795", toneMapped: false }), nb), m = new THREE.Matrix4();
    for (let i = 0; i < nb; i++) { const p = at(Math.min(0.999, (i + 0.5) / nb)); m.makeTranslation(p[0], p[1] + (rnd(i * 17 + seed) - 0.5) * 0.09, p[2] + 0.055 + rnd(i + seed) * 0.02); o.setMatrixAt(i, m); }
    o.frustumCulled = false; o.userData.noShadow = true; return o;
  }, []);
  const berries = useMemo(() => {
    const nb = Math.round(L * 14), g = new THREE.SphereGeometry(0.012, 10, 8), o = new THREE.InstancedMesh(g, S("#8E1B22", 0.3), nb), m = new THREE.Matrix4();
    for (let i = 0; i < nb; i++) { const p = at(Math.min(0.999, (Math.floor(i / 3) * 3 + 1.5) / nb)); m.makeTranslation(p[0] + (rnd(i * 5) - 0.5) * 0.05, p[1] + (rnd(i * 19 + seed) - 0.5) * 0.05, p[2] + 0.05 + rnd(i * 3) * 0.015); o.setMatrixAt(i, m); }
    o.frustumCulled = false; return o;
  }, []);
  const core = useMemo(() => tubeG([...Array(n * 10 + 1)].map((_, i) => at(Math.min(0.9999, i / (n * 10)))), 0.014, n * 24, 8), []);
  return <group><mesh geometry={core} material={S("#23301F", 0.9)} /><Needles pts={pts} per={per} len={len} seed={seed} /><primitive object={berries} />{lights && <primitive object={bulbs} />}</group>;
};
/** a poinsettia in a foil-wrapped pot, standing at p */
const petalG = (() => { let g; return () => g || (g = (() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.018, 0.018, 0.017, 0.04); s.quadraticCurveTo(0.012, 0.062, 0, 0.085); s.quadraticCurveTo(-0.012, 0.062, -0.017, 0.04); s.quadraticCurveTo(-0.018, 0.018, 0, 0); const q = new THREE.ShapeGeometry(s, 8); const P = q.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i); P.setZ(i, 0.35 * Math.abs(x) - 2.4 * y * y); } q.computeVertexNormals(); return q; })()); })();
export const Poinsettia = ({ p, s = 1, seed = 1 }) => {
  const [leaves, petals, eyes] = useMemo(() => {
    const mk = (n, cols, fn) => { const o = new THREE.InstancedMesh(petalG(), new THREE.MeshStandardMaterial({ roughness: 0.55, side: THREE.DoubleSide }), n), m = new THREE.Matrix4(), c = new THREE.Color(); for (let i = 0; i < n; i++) { fn(i, m); o.setMatrixAt(i, m); c.set(cols[Math.floor(rnd(i * 7 + seed) * cols.length)]); o.setColorAt(i, c); } o.frustumCulled = false; return o; };
    const heads = [...Array(9)].map((_, i) => { const a = i * 2.4 + seed, r = i === 0 ? 0 : 0.055 + 0.055 * rnd(i * 3 + seed); return [Math.cos(a) * r, 0.27 - r * 0.55 + 0.02 * rnd(i), Math.sin(a) * r, a, r]; });
    const place = (h, a, tilt, sc, m, dy = 0) => { const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(tilt, 0, 0)); const qy = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a); const lean = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.sin(h[3]) * h[4] * 3.2, 0, -Math.cos(h[3]) * h[4] * 3.2)); m.compose(new THREE.Vector3(h[0], h[1] + dy, h[2]), lean.multiply(qy).multiply(q), new THREE.Vector3(sc, sc, sc)); };
    const P = mk(9 * 13, ["#B3131F", "#C41C26", "#A20F1B"], (i, m) => { const h = heads[Math.floor(i / 13)], k = i % 13, inner = k > 7; place(h, k * (inner ? 1.256 : 0.785) + (inner ? 0.3 : 0), inner ? 0.95 : 1.32, inner ? 0.62 : 0.95, m, inner ? 0.006 : 0); });
    const L = mk(46, ["#1F4A28", "#28592F", "#173A20"], (i, m) => { const h = heads[i % 9]; place([h[0] * 1.25, h[1] - 0.045 - 0.05 * rnd(i), h[2] * 1.25, h[3], h[4]], i * 1.9, 1.45 + 0.25 * rnd(i * 5), 1.15, m); });
    const E = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0055, 8, 6), S("#D9B13A", 0.5), 45), m = new THREE.Matrix4();
    for (let i = 0; i < 45; i++) { const h = heads[Math.floor(i / 5)], a = i * 1.256; m.makeTranslation(h[0] + Math.cos(a) * 0.008, h[1] + 0.01, h[2] + Math.sin(a) * 0.008); E.setMatrixAt(i, m); }
    E.frustumCulled = false; return [L, P, E];
  }, []);
  const pot = useMemo(() => { const g = new THREE.CylinderGeometry(0.092, 0.066, 0.13, 72, 6, true); const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const a = Math.atan2(P.getZ(i), P.getX(i)), y = P.getY(i) / 0.13 + 0.5, k = 1 + (0.03 + 0.07 * y * y) * Math.sin(a * 18 + 3 * Math.sin(y * 4)); P.setX(i, P.getX(i) * k); P.setZ(i, P.getZ(i) * k); } g.computeVertexNormals(); return g; }, []);
  return (
    <group position={p} scale={s}>
      <mesh position={[0, 0.066, 0]} geometry={pot} material={useMemo(() => { const m = TN("Metal009", 0.1, "#B98E3E", { rough: 0.34, metal: 0.85 }).clone(); m.side = THREE.DoubleSide; return m; }, [])} />
      <mesh position={[0, 0.004, 0]} geometry={useMemo(() => new THREE.CylinderGeometry(0.066, 0.066, 0.008, 40), [])} material={S("#7A5A22", 0.5, 0.5)} />
      <mesh position={[0, 0.118, 0]} geometry={useMemo(() => new THREE.CylinderGeometry(0.084, 0.084, 0.004, 40), [])} material={S("#2A1C12", 1)} />
      {[...Array(7)].map((_, i) => <Bar key={i} a={[Math.cos(i * 0.9) * 0.02, 0.118, Math.sin(i * 0.9) * 0.02]} b={[Math.cos(i * 0.9) * 0.06, 0.235, Math.sin(i * 0.9) * 0.06]} r={0.0035} m={S("#3B5A2C", 0.8)} seg={8} />)}
      <primitive object={leaves} /><primitive object={petals} /><primitive object={eyes} />
    </group>
  );
};
/** snow: a soft blue-white mottled colour with sparkle, over the snow set's own normal and roughness maps (its colour map shows dark veins on slopes) */
const snowTex = () => { const t = canvasTex("e48_snowc2", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#E9F0F9"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 700; i++) { const x = rnd(i * 3) * w, y = rnd(i * 5 + 1) * h, r = 18 + 90 * rnd(i * 7), a = 0.07 + 0.17 * rnd(i * 11), rgb = rnd(i * 13) > 0.5 ? "176,198,228" : "250,252,255"; for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { if (x + ox + r < 0 || x + ox - r > w || y + oy + r < 0 || y + oy - r > h) continue; const g = c.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(x + ox - r, y + oy - r, 2 * r, 2 * r); } }
  for (let i = 0; i < 9000; i++) { c.fillStyle = rnd(i * 17) > 0.5 ? `rgba(255,255,255,${0.7 * rnd(i)})` : `rgba(150,172,204,${0.28 * rnd(i)})`; const s = 1 + 2 * rnd(i * 23); c.fillRect(rnd(i * 3 + 7) * w, rnd(i * 5 + 3) * h, s, s); }
}); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const _sn = {};
export const snowM = (tile = 2, tint = "#FFFFFF") => (_sn[tile + tint] ??= (() => { const m = TN("snow_02", tile, tint, { rough: 0.95, ns: 2.2 }).clone(); const t = snowTex().clone(); t.repeat.set(1 / tile, 1 / tile); t.needsUpdate = true; m.map = t; return m; })());
/** a long ploughed snow bank along z (local): width w, height h, length l, lumpy; its foot tapers into the ground */
export const bankG = (l, w, h, seed = 1, sx = 14, sz = 160) => {
  const g = new THREE.PlaneGeometry(w, l, sx, sz); g.rotateX(-Math.PI / 2);
  const P = g.attributes.position, uv = g.attributes.uv;
  const n = (x, z) => 0.5 * Math.sin(x * 2.3 + z * 1.7 + seed) + 0.3 * Math.sin(x * 5.1 - z * 3.3 + seed * 2) + 0.35 * Math.sin(z * 0.63 + seed * 3) + 0.2 * Math.sin(x * 11 + z * 8.7 + seed) + 0.12 * Math.sin(x * 19 - z * 23);
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), t = Math.abs(x) / (w / 2), q = Math.abs(z) / (l / 2), e = Math.pow(Math.max(0, 1 - t * t), 0.8) * (l < 60 ? Math.pow(Math.max(0, 1 - Math.pow(q, 4)), 0.7) : 1), wob = l < 60 ? 1 - 0.35 * Math.pow(q, 3) + 0.14 * Math.sin(z * 3.1 + seed) : 1; P.setY(i, h * e * (0.8 + 0.28 * n(x, z)) - 0.03 * (t > 0.99 || q > 0.99 ? 1 : 0)); P.setX(i, x * wob + 0.06 * w * n(z, x) * (1 - e * 0.5)); uv.setXY(i, x, z); }
  g.computeVertexNormals(); return g;
};

