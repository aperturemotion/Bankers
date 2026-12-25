// @ts-nocheck
// ★ V49 builder C — THE STUDIO LOT at noon. Local coords (metres): the gate stands at z 0 (its arch across x), the lot runs away along −z; the office with its
//   open double door at z −3, sound stage 7 behind it, the painted false-front street with a grip truck to its left, palms, a real sky (Poly Haven, CC0).
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, Glow } from "./kit";
import { T, TN, S, PH, STEEL, BRASS, M, Inst, IMG, FIG, say, grainPx, uvXY, rb, boxes, cyl, lathe, tube, at, mat4, merge, memo, boxUV, Blob } from "./c49_kit";
import { AppleBox } from "./c49_reel";

export const DOOR = { z: -2.75, hw: 1.2, h: 2.78 };
const envDay = () => { const t = IMG("env_day.jpg"); t.mapping = THREE.EquirectangularReflectionMapping; return t; };
const stucco = (tile = 2.4, color = "#FFEBC4") => T("painted_plaster_wall", tile, { color, gain: 1.75, env: 0.5, ns: 1.7 });
const cache = new Map(); const one = (k, fn) => { if (!cache.has(k)) cache.set(k, fn()); return cache.get(k); };
const glass = () => one("glass", () => new THREE.MeshPhysicalMaterial({ color: "#1C2C3C", roughness: 0.06, metalness: 0.1, clearcoat: 1, envMap: envDay(), envMapIntensity: 1.25 }));
const paintM = (color, rough = 0.5) => one("p" + color + rough, () => { const m = TN("rusty_painted_metal", 0.7, color, { rough, ns: 0.35, env: 0.8 }); return m; });

// ── the sky: a strip of real cumulus on the inside of a cylinder, a dome behind it ──────────────────────────────────────────────────────
const Sky = () => {
  const g = useMemo(() => { const n = 60, m = 24, P = [], U = [], I = [], a0 = -0.62, a1 = 1.30, e0 = -0.10, e1 = 0.70, r = 380; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const a = a0 + ((a1 - a0) * i) / n, e = e0 + ((e1 - e0) * j) / m; P.push(r * Math.cos(e) * Math.sin(a), r * Math.sin(e), -r * Math.cos(e) * Math.cos(a)); U.push(i / n, j / m); if (i < n && j < m) { const k = j * (n + 1) + i; I.push(k, k + 1, k + n + 1, k + 1, k + n + 2, k + n + 1); } } const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); q.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); q.setIndex(I); return q; }, []);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: IMG("sky_clouds.jpg"), side: THREE.DoubleSide, fog: false, depthWrite: false, toneMapped: false }), []);
  return <mesh geometry={g} material={mat} userData={{ noShadow: true }} renderOrder={-10} frustumCulled={false} />;
};

// ── barrel tiles along a wall top ───────────────────────────────────────────────────────────────────────────────────────────────────
const tileG = () => memo("c49tile", () => { const g = new THREE.CylinderGeometry(0.075, 0.09, 0.42, 12, 1, true, -Math.PI / 2, Math.PI); g.rotateX(Math.PI / 2); return boxUV(g); });
const Tiles = ({ x0, x1, y, z, tilt = 0.32, ry = 0 }) => { const L = useMemo(() => { const l = [], c = []; for (let x = x0 + 0.09, i = 0; x < x1; x += 0.172, i++) { for (const s of [0, 1]) l.push(mat4([x + (s ? 0.086 : 0), y + (s ? 0.05 : 0.004), z], [tilt, 0, s ? 0 : Math.PI], [1, 1, 1])); for (const s of [0, 1]) c.push(["#C4683F", "#B4583A", "#D07E50", "#A94E33", "#C97248"][Math.floor(rnd(i * 3 + s + x0) * 5)]); } return { l, c }; }, []);
  return <group rotation={[0, ry, 0]}><Inst g={tileG()} m={one("tile", () => { const m = T("sandstone_blocks_04", 0.6, { color: "#FFFFFF", env: 0.4 }); m.side = THREE.DoubleSide; return m; })} list={L.l} colors={L.c} /></group>; };

// ── palms: a ringed trunk and thirty real fronds, each a curved rib with leaflets ─────────────────────────────────────────────────────────────
const frondG = (v) => memo("c49frond" + v, () => {
  const P = [], C = [], U = [], I = [], L = 1.0, droop = [0.55, 0.95, 1.35][v], rib = (t) => [t * L * (1 - 0.18 * droop * t), 0.34 * t - droop * t * t * 0.75, 0], N = 34; let n = 0;
  const quad = (a, b, c, d, g1, g2) => { P.push(...a, ...b, ...c, ...d); for (const g of [g1, g1, g2, g2]) C.push(g * 0.92, g, g * 0.72); U.push(0, 0, 1, 0, 0, 1, 1, 1); I.push(n, n + 1, n + 2, n + 1, n + 3, n + 2); n += 4; };
  for (let i = 0; i < 8; i++) { const a = rib(i / 8), b = rib((i + 1) / 8), w = 0.011 * (1.15 - i / 8); quad([a[0], a[1], -w], [a[0], a[1], w], [b[0], b[1], -w], [b[0], b[1], w], 0.9, 0.95); quad([a[0], a[1] - w, 0], [a[0], a[1] + w, 0], [b[0], b[1] - w, 0], [b[0], b[1] + w, 0], 0.8, 0.85); }
  for (let i = 0; i < N; i++) for (const s of [-1, 1]) { const t = 0.16 + 0.83 * (i / (N - 1)), o = rib(t), l = 0.36 * Math.sin(Math.PI * Math.min(1, 0.22 + 0.72 * t)) * (0.88 + 0.24 * rnd(i * 3 + s + v)), f = 0.55 + 0.35 * t, dy = -0.16 - 0.35 * droop * t, w = 0.014, g = 0.62 + 0.42 * rnd(i * 7 + s);
    const m = [o[0] + l * f * 0.5, o[1] + 0.04 * l, s * l * 0.52], e = [o[0] + l * f, o[1] + dy * l, s * l * 0.95]; quad([o[0] - w * 0.6, o[1], 0], [o[0] + w * 0.6, o[1], 0], [m[0] - w, m[1], m[2]], [m[0] + w, m[1], m[2]], g * 0.8, g); quad([m[0] - w, m[1], m[2]], [m[0] + w, m[1], m[2]], [e[0], e[1], e[2]], [e[0] + 0.002, e[1], e[2]], g, g * 1.1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
  const nn = g.attributes.normal; for (let i = 0; i < nn.count; i++) { const y = nn.getY(i), s = y < 0 ? -1 : 1; nn.setXYZ(i, nn.getX(i) * s * 0.6, Math.abs(y) * 0.6 + 0.5, nn.getZ(i) * s * 0.6); } return g;
});
const Palms = ({ list }) => {
  const o = useMemo(() => {
    const tr = [], fr = [[], [], []], col = [[], [], []], dead = [], dc = [];
    list.forEach(({ p, h, s = 2.3, lean = 0.05, a = 0 }, k) => {
      const top = [p[0] + h * lean * Math.cos(a), h, p[2] + h * lean * Math.sin(a)]; const pts = []; for (let i = 0; i <= 26; i++) { const t = i / 26; pts.push([t, 0.16 + 0.10 * (1 - t) ** 3 + (i % 2 ? 0.012 : 0)]); }
      const c = new THREE.CatmullRomCurve3([[p[0], 0, p[2]], [p[0] + (top[0] - p[0]) * 0.35, h * 0.5, p[2] + (top[2] - p[2]) * 0.35], top].map((q) => new THREE.Vector3(...q))), seg = Math.round(h * 9), g = new THREE.TubeGeometry(c, seg, 1, 14), ps = g.attributes.position, uv = g.attributes.uv;
      for (let i = 0; i < ps.count; i++) { const t = uv.getX(i), q = c.getPointAt(t), ring = Math.round(t * seg), r = 0.15 + 0.11 * (1 - t) ** 4 + (ring % 2 ? 0.013 : 0) + (t > 0.94 ? 0.07 * (t - 0.94) / 0.06 : 0); ps.setXYZ(i, q.x + (ps.getX(i) - q.x) * r, q.y + (ps.getY(i) - q.y) * r, q.z + (ps.getZ(i) - q.z) * r); uv.setXY(i, uv.getY(i) * 1.1, t * h); } g.computeVertexNormals(); tr.push(g);
      for (let i = 0; i < 34; i++) { const t = i / 34, v = t < 0.4 ? 0 : t < 0.75 ? 1 : 2, ya = i * 2.39996 + k, el = 0.95 - 1.35 * t + 0.16 * (rnd(i + k * 9) - 0.5), sc = s * (0.86 + 0.28 * rnd(i * 3 + k)); fr[v].push(new THREE.Matrix4().compose(new THREE.Vector3(top[0], top[1] + 0.12 - 0.22 * t, top[2]), new THREE.Quaternion().setFromEuler(new THREE.Euler((rnd(i * 5) - 0.5) * 0.5, ya, el, "YZX")), new THREE.Vector3(sc, sc, sc))); const g0 = 0.8 + 0.35 * rnd(i * 7 + k); col[v].push(new THREE.Color(0.105 * g0, 0.235 * g0, 0.075 * g0)); }
      for (let i = 0; i < 22; i++) { const sc = s * 0.62 * (0.8 + 0.4 * rnd(i + 3)); dead.push(new THREE.Matrix4().compose(new THREE.Vector3(top[0], top[1] - 0.25 - 0.3 * rnd(i * 3), top[2]), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, i * 2.39996, -1.25 - 0.25 * rnd(i), "YZX")), new THREE.Vector3(sc, sc, sc * 0.7))); const q = 0.7 + 0.5 * rnd(i * 11); dc.push(new THREE.Color(0.32 * q, 0.19 * q, 0.085 * q)); }
    });
    return { tr: merge(tr), fr, col, dead, dc };
  }, []);
  const leaf = one("leaf", () => new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.52, envMapIntensity: 0.8, bumpMap: null }));
  return <group><M g={o.tr} m={T("bark_brown_02", 0.8, { color: "#CDBBA4", ns: 1.4 })} />{[0, 1, 2].map((v) => <Inst key={v} g={frondG(v)} m={leaf} list={o.fr[v]} colors={o.col[v]} />)}<Inst g={frondG(2)} m={leaf} list={o.dead} colors={o.dc} /></group>;
};

// ── the gate ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const arcY = (x) => 0.30 * (1 - (x / 2.15) ** 2), BH = 0.50, B0 = 3.12;
const bandTex = () => canvasTex("c49_gate", 4096, 900, (c, w, h) => {   // 4.55 m wide, y 3.05 … 4.05
  const k = 900; const X = (x) => w / 2 + x * k, Y = (y) => h - (y - 3.05) * k;
  c.fillStyle = "#0E4896"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 700; i++) { const v = rnd(i * 3); c.fillStyle = v < 0.5 ? `rgba(4,24,66,${0.05 + 0.12 * rnd(i)})` : `rgba(130,180,235,${0.04 + 0.08 * rnd(i)})`; c.fillRect(rnd(i * 7) * w, rnd(i * 5) * h, 4 + 6 * rnd(i * 2), 20 + 220 * rnd(i * 11)); }
  c.strokeStyle = "#F3E6C6"; c.lineWidth = 12; for (const o of [0.055, BH - 0.055]) { c.beginPath(); for (let i = 0; i <= 80; i++) { const x = -2.2 + (4.4 * i) / 80; c.lineTo(X(x), Y(B0 + arcY(x) + o)); } c.stroke(); }
  const s = "STUDIO GATE", px = (0.208 * k) / 0.7; c.font = `900 ${px}px ${FIG}`; c.fillStyle = "#FFF9EA"; c.textAlign = "center"; c.textBaseline = "alphabetic"; const tr = 16, ws = [...s].map((ch) => c.measureText(ch).width + tr), tot = ws.reduce((a, b) => a + b, 0); let x = -tot / 2;
  [...s].forEach((ch, i) => { const m = (x + ws[i] / 2) / k; x += ws[i]; c.save(); c.translate(X(m), Y(B0 + arcY(m) + (BH - 0.208) / 2)); c.rotate(Math.atan((0.6 * m) / (2.15 * 2.15))); c.shadowColor = "rgba(0,10,34,0.75)"; c.shadowOffsetX = 9; c.shadowOffsetY = 12; c.shadowBlur = 5; c.fillText(ch, 0, 0); c.restore(); });
  for (let i = 0; i < 30; i++) for (const o of [0.024, BH - 0.024]) { const m = -2.1 + (4.2 * i) / 29; c.fillStyle = "#C9D4E2"; c.beginPath(); c.arc(X(m), Y(B0 + arcY(m) + o), 9, 0, 7); c.fill(); c.fillStyle = "rgba(0,12,40,0.55)"; c.beginPath(); c.arc(X(m) + 3, Y(B0 + arcY(m) + o) + 5, 8, 0, 7); c.globalCompositeOperation = "destination-over"; c.fill(); c.globalCompositeOperation = "source-over"; }
});
const Gate = () => {
  const G = useMemo(() => {
    const s = new THREE.Shape(), n = 60, X = 2.25; for (let i = 0; i <= n; i++) { const x = -X + (2 * X * i) / n; i ? s.lineTo(x, B0 + arcY(x)) : s.moveTo(x, B0 + arcY(x)); } for (let i = n; i >= 0; i--) { const x = -X + (2 * X * i) / n; s.lineTo(x, B0 + arcY(x) + BH); } s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: false }); g.translate(0, 0, -0.05); uvXY(g, -4096 / 1800, 3.05, 4096 / 900, 1);
    const rail = (o) => tube(Array.from({ length: 25 }, (_, i) => { const x = -X + (2 * X * i) / 24; return [x, B0 + arcY(x) + o, 0.0]; }), 0.036, 80, 10);
    const lamp = []; for (const x of [-1.35, 0, 1.35]) { const y = B0 + arcY(x) + BH; lamp.push(tube([[x, y, 0], [x, y + 0.30, 0.02], [x, y + 0.38, 0.16], [x, y + 0.30, 0.34]], 0.013, 24, 8)); }
    return { band: g, rails: merge([rail(-0.02), rail(BH + 0.02)]), lamp: merge(lamp), shade: lathe([[0.02, 0.10], [0.035, 0.08], [0.05, 0.05], [0.14, 0], [0.135, -0.004], [0.045, 0.04], [0, 0.05]], 32) };
  }, []);
  const st = stucco(1.6);
  return (
    <group>
      {/* the arch, its lamps and the raised boom cast nothing: their shadows crossed the reel for 3 frames just before the awning's shade, and $540M blinked */}
      <mesh geometry={G.band} userData={{ noCast: true }} material={one("band", () => [new THREE.MeshPhysicalMaterial({ map: bandTex(), roughness: 0.42, clearcoat: 0.4, envMap: envDay(), envMapIntensity: 0.5 }), new THREE.MeshStandardMaterial({ color: "#0B3C80", roughness: 0.5 })])} />
      <M g={G.rails} m={paintM("#F0E2C2")} userData={{ noCast: true }} /><M g={G.lamp} m={paintM("#0B3C80")} userData={{ noCast: true }} />
      {[-1.35, 0, 1.35].map((x) => <M key={x} g={G.shade} m={paintM("#0B3C80")} p={[x, B0 + arcY(x) + BH + 0.25, 0.37]} userData={{ noCast: true }} r={[-0.35, 0, 0]} />)}
      {/* the right pier with its cap, plinth, plaque and lantern */}
      <M g={useMemo(() => boxes([[2.14, 2.05, 0, 0.66, 4.1, 0.6]], 0.02), [])} m={st} /><M g={useMemo(() => boxes([[2.14, 0.22, 0, 0.8, 0.44, 0.74], [2.14, 4.14, 0, 0.82, 0.12, 0.76], [2.14, 4.02, 0, 0.74, 0.1, 0.68]], 0.02), [])} m={T("sandstone_blocks_04", 1.6, { color: "#F3E6CF", gain: 1.25, env: 0.5 })} />
      <group position={[1.79, 2.35, 0.1]}><M g={rb(0.05, 0.16, 0.1, 0.01)} m={paintM("#10233F")} /><M g={rb(0.17, 0.3, 0.17, 0.012)} m={PH("#F7E7BF", { roughness: 0.25, transmission: 0, envMapIntensity: 1 })} p={[-0.13, -0.1, 0]} /><M g={useMemo(() => boxes([[-0.13, 0.07, 0, 0.21, 0.035, 0.21], [-0.13, -0.265, 0, 0.19, 0.03, 0.19], ...[-1, 1].flatMap((a) => [-1, 1].map((b) => [-0.13 + a * 0.088, -0.1, b * 0.088, 0.016, 0.31, 0.016]))]), [])} m={paintM("#10233F")} /></group>
      <Hut />
    </group>
  );
};
const hutSign = (s, bg, fg, w = 1024, h = 256, px = 150) => canvasTex("c49_hs" + s, w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); grainPx(c, w, h, s.length, 1400, 0.10); c.strokeStyle = fg; c.lineWidth = 9; c.strokeRect(18, 18, w - 36, h - 36); s.split("|").forEach((t, i, a) => say(c, t, w / 2, h / 2 + px * 0.35 + (i - (a.length - 1) / 2) * px * 1.12, px, { w: 900, color: fg, track: 8, maxW: w - 90 })); });
const boomTex = () => { const t = canvasTex("c49_boom", 128, 1024, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#F6F3EC" : "#C8202A"; c.fillRect(0, i * 128, w, 128); } grainPx(c, w, h, 9, 900, 0.14); }); return t; };
const Hut = () => {
  const cx = -2.44, W = 1.42, D = 1.25, z0 = -0.05, st = stucco(1.6), fr = paintM("#0F4A97");
  return (
    <group position={[cx, 0, z0]}>
      <M g={useMemo(() => boxes([[0, 0.5, 0, W, 1.0, D], [0, 2.62, 0, W, 0.44, D], [W / 2 - 0.09, 1.7, D / 2 - 0.09, 0.18, 1.4, 0.18], [-W / 2 + 0.09, 1.7, D / 2 - 0.09, 0.18, 1.4, 0.18], [W / 2 - 0.09, 1.7, -D / 2 + 0.09, 0.18, 1.4, 0.18], [-W / 2 + 0.09, 1.7, -D / 2 + 0.09, 0.18, 1.4, 0.18]], 0.012), [])} m={st} />
      <M g={useMemo(() => boxes([[0, 0.12, 0, W + 0.1, 0.24, D + 0.1], [0, 1.03, 0, W + 0.12, 0.07, D + 0.12], [0, 2.86, 0, W + 0.5, 0.07, D + 0.5]], 0.012), [])} m={T("sandstone_blocks_04", 1.6, { color: "#F3E6CF", gain: 1.25, env: 0.5 })} />
      {/* blue window frames */}
      <M g={useMemo(() => boxes([...[-1, 1].flatMap((s) => [[0, 1.10, s * (D / 2 - 0.05), W - 0.36, 0.06, 0.05], [0, 2.37, s * (D / 2 - 0.05), W - 0.36, 0.06, 0.05], [0, 1.73, s * (D / 2 - 0.05), 0.045, 1.24, 0.05], [0, 1.98, s * (D / 2 - 0.05), W - 0.36, 0.035, 0.045]]), ...[-1, 1].flatMap((s) => [[s * (W / 2 - 0.05), 1.10, 0, 0.05, 0.06, D - 0.36], [s * (W / 2 - 0.05), 2.37, 0, 0.05, 0.06, D - 0.36], [s * (W / 2 - 0.05), 1.73, 0, 0.05, 1.24, 0.045]])], 0.004), [])} m={fr} />
      <mesh position={[0, 1.73, D / 2 - 0.05]} userData={{ noShadow: true }} renderOrder={3}><planeGeometry args={[W - 0.36, 1.24]} /><meshPhysicalMaterial color="#BFD8EE" transparent opacity={0.22} roughness={0.04} envMap={envDay()} envMapIntensity={2.2} depthWrite={false} /></mesh>
      {/* inside: the back wall with keys and a clipboard, a counter with a phone, a lamp and a cap on its hook */}
      <M g={rb(W - 0.3, 0.05, 0.42, 0.006)} m={T("walnut_veneer", 0.8, { color: "#C99C6C" })} p={[0, 1.13, 0.30]} />
      <M g={rb(0.17, 0.06, 0.2, 0.01)} m={S("#1C2128", 0.45)} p={[-0.3, 1.185, 0.34]} /><M g={rb(0.06, 0.045, 0.22, 0.02)} m={S("#1C2128", 0.4)} p={[-0.3, 1.235, 0.34]} r={[0, 0.1, 0]} />
      <M g={lathe([[0.07, 0], [0.07, 0.015], [0.012, 0.03], [0.012, 0.22], [0.03, 0.23], [0.09, 0.17], [0.095, 0.165], [0.03, 0.25], [0, 0.25]], 28)} m={BRASS()} p={[0.3, 1.155, 0.30]} />
      <M g={rb(0.24, 0.32, 0.012, 0.004)} m={T("walnut_veneer", 0.4, { color: "#9C6B42" })} p={[0.02, 1.7, -D / 2 + 0.13]} /><M g={rb(0.2, 0.26, 0.004, 0.001)} m={S("#F3EFE4", 0.9)} p={[0.02, 1.68, -D / 2 + 0.14]} />
      <Tiles x0={-W / 2 - 0.24} x1={W / 2 + 0.24} y={2.99} z={D / 2 + 0.08} tilt={0.42} /><M g={useMemo(() => boxes([[0, 3.04, 0, W + 0.3, 0.28, D + 0.05]], 0.01), [])} m={T("sandstone_blocks_04", 0.7, { color: "#C77650" })} />
      <mesh position={[0, 2.63, D / 2 + 0.004]}><planeGeometry args={[1.1, 0.27]} /><meshStandardMaterial map={hutSign("SECURITY", "#F4EAD3", "#123D7C", 1024, 252, 150)} roughness={0.6} /></mesh>
      <mesh position={[0, 0.62, D / 2 + 0.004]}><planeGeometry args={[0.98, 0.5]} /><meshStandardMaterial map={hutSign("ALL VISITORS|STOP HERE", "#0F4A97", "#FFF7E6", 1024, 522, 128)} roughness={0.55} /></mesh>
      {/* the barrier: cabinet and its raised boom */}
      <group position={[1.02, 0, 0.42]}><M g={rb(0.3, 0.98, 0.3, 0.02)} m={paintM("#E9B63C")} p={[0, 0.5, 0]} /><M g={rb(0.34, 0.05, 0.34, 0.01)} m={paintM("#10233F")} p={[0, 1.01, 0]} /><M g={rb(0.4, 0.06, 0.4, 0.01)} m={T("concrete_pavement", 1)} p={[0, 0.03, 0]} />
        <M g={cyl(0.05, 0.05, 0.12, 24)} m={STEEL()} p={[0, 0.92, 0.2]} r={[Math.PI / 2, 0, 0]} />
        <group position={[0, 0.92, 0.23]} rotation={[0, 0, -0.10]}><mesh position={[0, 1.42, 0]} userData={{ noCast: true }} geometry={memo("c49boom", () => new THREE.BoxGeometry(0.085, 3.3, 0.045))} material={one("boom", () => new THREE.MeshStandardMaterial({ map: boomTex(), roughness: 0.5 }))} /><M g={rb(0.16, 0.34, 0.09, 0.01)} m={paintM("#10233F")} p={[0, -0.32, 0]} /></group>
      </group>
    </group>
  );
};

// ── the office: stucco front, tiled coping, blue awning, the open double door and the dark hall behind it ──────────────────────────────────────
const awn = () => canvasTex("c49_awn", 2048, 1024, (c, w, h) => { for (let i = 0; i < 13; i++) { c.fillStyle = i % 2 ? "#F4ECD8" : "#14539F"; c.fillRect((i * w) / 13, 0, w / 13 + 1, h); } for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "255,255,255" : "20,20,30"},${0.03 + 0.05 * rnd(i * 3)})`; c.fillRect(rnd(i * 5) * w, rnd(i * 7) * h, 2, 40 + 160 * rnd(i * 9)); } const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(20,16,20,0.28)"); g.addColorStop(0.3, "rgba(20,16,20,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
const val = () => canvasTex("c49_val", 2048, 236, (c, w, h) => { c.fillStyle = "#14539F"; c.fillRect(0, 0, w, h); grainPx(c, w, h, 4, 2600, 0.12); c.fillStyle = "#F4ECD8"; c.fillRect(0, h - 26, w, 10); say(c, "STUDIO OFFICES", w / 2, 160, 138, { w: 800, color: "#FFF7E4", track: 16 }); });
const Office = () => {
  const { z, hw, h } = DOOR, H = 3.26, x0 = -1.52, x1 = 6.5, D = 5.2, th = 0.3, st = stucco(2.2), trim = T("sandstone_blocks_04", 1.6, { color: "#F3E6CF", gain: 1.25, env: 0.5 }), blue = paintM("#0F4A97"), wood = T("smoked_walnut_veneer", 1.2, { color: "#B08A68", env: 0.5 });
  const W = { x0: 2.0, x1: 3.5, y0: 0.95, y1: 2.3 };
  const G = useMemo(() => ({
    wall: boxes([[(x0 - hw) / 2, H / 2, z - th / 2, -hw - x0, H, th], [(hw + W.x0) / 2, H / 2, z - th / 2, W.x0 - hw, H, th], [0, (h + H) / 2, z - th / 2, 2 * hw, H - h, th], [(W.x0 + W.x1) / 2, W.y0 / 2, z - th / 2, W.x1 - W.x0, W.y0, th], [(W.x0 + W.x1) / 2, (W.y1 + H) / 2, z - th / 2, W.x1 - W.x0, H - W.y1, th], [(W.x1 + x1) / 2, H / 2, z - th / 2, x1 - W.x1, H, th], [x0 + th / 2, H / 2, z - D / 2 - th / 2, th, H, D - th], [x1 / 2 + hw, H - 0.1, z - D / 2 - th / 2, x1, 0.2, D - th], [(x0 + hw) / 2, H - 0.1, z - D / 2 - th / 2, hw - x0, 0.2, D - th]]),
    trim: boxes([[(x0 - hw) / 2 - 0.02, 0.16, z + 0.02, -hw - x0 + 0.04, 0.32, 0.06], [(hw + x1) / 2, 0.16, z + 0.02, x1 - hw, 0.32, 0.06], [0, H + 0.03, z - 0.1, 0.1, 0.02, 0.02], [(x0 + x1) / 2, H + 0.05, z - 0.13, x1 - x0 + 0.2, 0.1, 0.46], [(W.x0 + W.x1) / 2, W.y0 - 0.04, z + 0.05, W.x1 - W.x0 + 0.2, 0.08, 0.16], ...[-1, 1].map((s) => [s * (hw + 0.07), h / 2, z + 0.02, 0.14, h, 0.07]), [0, h + 0.07, z + 0.02, 2 * hw + 0.28, 0.14, 0.07]], 0.006),
    hall: boxes([[-hw - 0.05, 1.5, z - 4.8, 0.1, 3.0, 9], [hw + 0.05, 1.5, z - 4.8, 0.1, 3.0, 9], [0, h + 0.06, z - 4.8, 2.6, 0.1, 9], [0, 1.5, z - 9.2, 2.6, 3.0, 0.1]]),
    win: boxes([[W.x0 + 0.03, 1.62, z - 0.14, 0.06, 1.35, 0.06], [W.x1 - 0.03, 1.62, z - 0.14, 0.06, 1.35, 0.06], [2.75, 1.62, z - 0.14, 0.05, 1.35, 0.05], [2.75, W.y0 + 0.03, z - 0.14, 1.5, 0.06, 0.06], [2.75, W.y1 - 0.03, z - 0.14, 1.5, 0.06, 0.06], [2.75, 1.85, z - 0.14, 1.5, 0.04, 0.05]], 0.003),
    blind: boxes(Array.from({ length: 22 }, (_, i) => [2.75, W.y1 - 0.08 - i * 0.034, z - 0.23, 1.42, 0.003, 0.028]), 0),
  }), []);
  const aw = useMemo(() => { const w = 1.46, y1 = 3.16, y0 = 2.72, d = 1.2, g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([-w, y1, z + 0.03, w, y1, z + 0.03, -w, y0, z + d, w, y0, z + d], 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 1, 1, 1, 0, 0, 1, 0], 2)); g.setIndex([0, 2, 1, 1, 2, 3]); g.computeVertexNormals(); return g; }, []);
  const leaf = useMemo(() => merge([rb(0.05, 2.7, 0.14, 0.004)].flatMap(() => [at(rb(0.05, 2.7, 0.13, 0.004), [0, 0, 0.5]), at(rb(0.05, 2.7, 0.13, 0.004), [0, 0, -0.5]), at(rb(0.05, 0.16, 0.9, 0.004), [0, 1.27, 0]), at(rb(0.05, 0.3, 0.9, 0.004), [0, -1.2, 0]), at(rb(0.05, 0.14, 0.9, 0.004), [0, -0.3, 0]), at(rb(0.028, 0.78, 0.9, 0.004), [0, -0.73, 0])])), []);
  return (
    <group>
      <M g={G.wall} m={st} /><M g={G.trim} m={trim} /><Tiles x0={x0 - 0.1} x1={x1} y={H + 0.13} z={z + 0.04} tilt={0.34} />
      <M g={G.hall} m={one("hall", () => T("floral_jacquard", 0.62, { color: "#5FC0A6", gain: 1.5, env: 0.08, ns: 0.7, rough: 0.85 }))} /><M g={memo("c49hallf", () => { const g = new THREE.PlaneGeometry(2.4, 9), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 2.4, u.getY(i) * 9); return g; })} m={T("Carpet012", 0.85, { color: "#A8E0C4", gain: 1.3, env: 0.06, ns: 1.2 })} p={[0, 0.011, z - 4.7]} r={[-Math.PI / 2, 0, 0]} />
      <DarkHall z={z} hw={hw} h={h} />
      {[-1, 1].map((s) => <group key={s} position={[s * (hw - 0.04), 1.37, z - th - 0.58]}><M g={leaf} m={wood} /><M g={rb(0.012, 1.5, 0.9, 0.002)} m={glass()} p={[0, 0.48, 0]} /><M g={rb(0.02, 0.3, 0.09, 0.003)} m={BRASS()} p={[-s * 0.03, -0.28, 0.5]} /><M g={tube([[0, -0.14, 0], [0, -0.14, 0.0], [-s * 0.06, -0.12, 0], [-s * 0.06, 0.12, 0], [0, 0.14, 0]], 0.012, 30, 8)} m={BRASS()} p={[-s * 0.03, -0.28, 0.5]} /></group>)}
      <M g={G.win} m={blue} /><mesh position={[2.75, 1.62, z - 0.17]}><planeGeometry args={[1.46, 1.3]} /><primitive object={glass()} attach="material" /></mesh><M g={G.blind} m={S("#D9CDB4", 0.7)} />
      <mesh geometry={aw} material={one("awn", () => new THREE.MeshStandardMaterial({ map: awn(), side: THREE.DoubleSide, roughness: 0.85 }))} /><mesh position={[0, 2.60, z + 1.204]}><planeGeometry args={[2.92, 0.25]} /><meshStandardMaterial map={val()} side={THREE.DoubleSide} roughness={0.85} /></mesh>
      <M g={useMemo(() => merge([...[-1.43, 1.43].map((x) => tube([[x, 2.70, z + 0.02], [x, 2.70, z + 0.6], [x, 2.70, z + 1.18]], 0.012, 8, 8)), ...[-1.43, 1.43].map((x) => tube([[x, 3.14, z + 0.02], [x, 2.93, z + 0.6], [x, 2.70, z + 1.18]], 0.012, 8, 8)), tube([[-1.43, 2.70, z + 1.18], [0, 2.70, z + 1.18], [1.43, 2.70, z + 1.18]], 0.012, 8, 8)]), [])} m={STEEL()} />
      {/* wall lamps and clipped shrubs in blue glazed pots */}
      {[1.78].map((x) => <group key={x} position={[x, 2.1, z + 0.02]}><M g={rb(0.1, 0.2, 0.03, 0.006)} m={BRASS()} /><M g={lathe([[0.03, 0.12], [0.075, 0.1], [0.085, -0.1], [0.03, -0.13], [0, -0.13]], 24)} m={PH("#FFF1CF", { roughness: 0.3 })} p={[0, 0, 0.1]} /></group>)}
      {[1.62].map((x, i) => <Shrub key={x} p={[x, 0, z + 0.42]} seed={i * 40 + 3} />)}
    </group>
  );
};
// the hall behind the doors: panelled, carpeted, its one lamp far down on the left (the corridor of the next scene); thin veils take the daylight away
const DarkHall = ({ z, hw, h }) => {
  const G = useMemo(() => { const l = []; for (const s of [-1, 1]) { l.push([s * (hw - 0.02), 1.0, z - 4.8, 0.05, 0.08, 9], [s * (hw - 0.015), 0.1, z - 4.8, 0.04, 0.2, 9], [s * (hw - 0.03), h - 0.05, z - 4.8, 0.08, 0.1, 9]); for (let i = 0; i < 11; i++) l.push([s * (hw - 0.012), 0.56, z - 0.75 - i * 0.8, 0.03, 0.8, 0.09]); } for (let i = 0; i < 4; i++) l.push([0, h - 0.05, z - 1.9 - i * 2, 2 * hw, 0.14, 0.16]); l.push([0, 1.02, z - 9.12, 0.96, 2.04, 0.04], [0, 1.0, z - 9.14, 2.4, 0.08, 0.04]); return boxes(l, 0.004); }, []);
  return (
    <group><M g={G} m={one("hallw", () => T("walnut_veneer", 1.1, { color: "#8A5E43", env: 0.12, rough: 0.72 }))} />
      <mesh position={[-hw + 0.13, 1.8, z - 6.6]} userData={{ noShadow: true }} renderOrder={40}><cylinderGeometry args={[0.075, 0.055, 0.15, 24]} /><meshBasicMaterial color="#FFDFA4" transparent opacity={0.95} toneMapped={false} fog={false} /></mesh>
      <pointLight position={[-hw + 0.34, 1.86, z - 6.6]} color="#FFB766" intensity={5} distance={8} decay={1.7} />
      {Array.from({ length: 10 }, (_, i) => <mesh key={i} position={[0, h / 2, z - 0.34 - i * 0.19]} renderOrder={20 - i} userData={{ noShadow: true }}><planeGeometry args={[2 * hw + 0.02, h]} /><meshBasicMaterial color="#04100F" transparent opacity={0.1} depthWrite={false} fog={false} /></mesh>)}
      <Glow position={[-hw + 0.2, 1.82, z - 6.6]} size={1.1} color="#FFB45E" opacity={0.5} /></group>
  );
};
const Shrub = ({ p, seed }) => { const L = useMemo(() => { const l = [], c = []; for (let i = 0; i < 1500; i++) { const a = rnd(seed + i * 1.1) * 6.283, u = Math.acos(1 - 1.75 * rnd(seed + i * 2.3)), r = 0.27 * (0.78 + 0.24 * rnd(seed + i * 3.7)), n = [Math.sin(u) * Math.cos(a), Math.cos(u), Math.sin(u) * Math.sin(a)]; const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd(i) * 6, rnd(i * 2) * 6, rnd(i * 3) * 6)), s = 0.7 + 0.7 * rnd(i * 5); l.push(new THREE.Matrix4().compose(new THREE.Vector3(n[0] * r, 0.72 + n[1] * r, n[2] * r), q, new THREE.Vector3(s, s, s))); const g = (0.55 + 0.6 * rnd(i * 7)) * (0.7 + 0.4 * n[1]); c.push(new THREE.Color(0.22 * g, 0.42 * g, 0.16 * g)); } return { l, c }; }, []);
  return <group position={p}><Inst g={memo("c49leaf", () => { const g = new THREE.CircleGeometry(0.026, 6); g.scale(0.62, 1.25, 1); return g; })} m={one("shl", () => new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.55 }))} list={L.l} colors={L.c} /><M g={memo("c49pot", () => lathe([[0, 0], [0.15, 0], [0.17, 0.03], [0.215, 0.42], [0.24, 0.43], [0.24, 0.48], [0.205, 0.48], [0.2, 0.44], [0, 0.44]], 40))} m={PH("#1C5CA8", { roughness: 0.28, clearcoat: 0.8, envMapIntensity: 0.9 })} /><M g={cyl(0.02, 0.025, 0.24, 8)} m={T("bark_brown_02", 0.4)} p={[0, 0.52, 0]} /><M g={memo("c49shc", () => new THREE.SphereGeometry(0.225, 20, 14))} m={S("#16260F", 1)} p={[0, 0.72, 0]} /><Blob p={[0, 0.012, 0]} w={0.9} k={0.45} /></group>; };

// ── the sound stage: a vast stucco box, a bowed roof, pilasters, vents, a caged ladder, painted STAGE 7 ─────────────────────────────────────────
const stageTex = (s, stain = 1) => canvasTex("c49_stage" + s, 4096, 1024, (c, w, h) => { c.clearRect(0, 0, w, h); say(c, s, w / 2, 860, 1010, { w: 900, color: "#123F80", track: 30, maxW: w - 120 }); c.globalCompositeOperation = "destination-out"; for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(0,0,0,${0.15 + 0.6 * rnd(i * 3)})`; const r = 2 + 12 * rnd(i * 5) ** 4; c.beginPath(); c.ellipse(rnd(i) * w, rnd(i * 7) * h, r, r * (0.6 + rnd(i * 9)), 0, 0, 7); c.fill(); } for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(0,0,0,${0.08 + 0.14 * rnd(i)})`; c.fillRect(rnd(i * 13) * w, 0, 3 + 22 * rnd(i * 5), h); } });
const streak = () => canvasTex("c49_streak", 2048, 1024, (c, w, h) => { c.clearRect(0, 0, w, h); for (let i = 0; i < 60; i++) { const x = rnd(i * 3.3) * w, l = h * (0.05 + 0.3 * rnd(i * 5.1) ** 2), g = c.createLinearGradient(0, 0, 0, l); g.addColorStop(0, `rgba(96,72,50,${0.06 + 0.14 * rnd(i)})`); g.addColorStop(1, "rgba(96,72,50,0)"); c.fillStyle = g; c.fillRect(x, 0, 6 + 34 * rnd(i * 7), l); } });
const Stage = ({ p, w, h, d = 14, sign, sx = 0, sy, sw, seed = 1 }) => {
  const st = T("painted_plaster_wall", 3.6, { color: "#FFE9BE", gain: 1.62, env: 0.5, ns: 1.4 }), G = useMemo(() => {
    const roof = new THREE.Shape(), n = 40, bow = 1.0; roof.moveTo(-w / 2, 0); for (let i = 0; i <= n; i++) { const x = -w / 2 + (w * i) / n; roof.lineTo(x, 0.12 + bow * (1 - (2 * x / w) ** 2)); } roof.lineTo(w / 2, 0); roof.closePath(); const rg = new THREE.ExtrudeGeometry(roof, { depth: d, bevelEnabled: false }); rg.translate(0, h, -d);
    const np = Math.round(w / 3.6), pil = []; for (let i = 0; i <= np; i++) pil.push([-w / 2 + (w * i) / np, h / 2, 0.06, 0.42, h, 0.14]);
    const cap = []; for (let i = 0; i < n; i++) { const x = -w / 2 + (w * (i + 0.5)) / n, y = h + 0.14 + bow * (1 - (2 * x / w) ** 2); cap.push([x, y, 0.02, w / n + 0.02, 0.16, 0.36]); }
    const vent = []; for (let k = 0; k < 3; k++) for (let i = 0; i < 9; i++) vent.push([(sx < 0 ? 1 : -1) * (1.6 + 2 * k), h - 0.75 + i * 0.075, 0.03, 1.3, 0.02, 0.1]);
    const lad = [[w / 2 - 1.2, h / 2, 0.24, 0.05, h, 0.05], [w / 2 - 0.75, h / 2, 0.24, 0.05, h, 0.05]]; for (let y = 0.4; y < h; y += 0.32) lad.push([w / 2 - 0.975, y, 0.24, 0.42, 0.03, 0.03]);
    return { box: boxes([[0, h / 2, -d / 2, w, h, d], ...pil]), roof: boxUV(rg), cap: boxes(cap), vent: boxes(vent), vb: boxes([1.6, 3.6, 5.6].map((k) => [(sx < 0 ? k : -k), h - 0.45, 0.005, 1.4, 0.8, 0.02])), lad: boxes(lad), pipe: merge([tube([-1, 0, 1].map((q) => [sx < 0 ? 0.66 : -0.66, h * (0.5 - 0.5 * q), 0.16]), 0.06, 10, 10), tube([[w * 0.36, h, 0.16], [w * 0.36, h * 0.6, 0.16], [w * 0.36, 0, 0.16]], 0.06, 10, 10)]) };
  }, []);
  return (
    <group position={p}>
      <M g={G.box} m={st} /><M g={G.roof} m={T("grey_roof_01", 2, { color: "#C8CCD2" })} /><M g={G.cap} m={T("sandstone_blocks_04", 1.6, { color: "#D9C4A0" })} /><M g={G.vent} m={paintM("#8FA0B4")} /><M g={G.vb} m={S("#2A2F36", 0.9)} /><M g={G.lad} m={paintM("#7C8894")} /><M g={G.pipe} m={paintM("#D9C49C")} />
      <mesh position={[0, h / 2, 0.075 + 0.07]} userData={{ noShadow: true }} renderOrder={1}><planeGeometry args={[w, h]} /><meshStandardMaterial map={streak()} transparent roughness={0.95} depthWrite={false} polygonOffset polygonOffsetFactor={-2} polygonOffsetUnits={-4} /></mesh>
      <mesh position={[sx, sy, 0.17]} userData={{ noShadow: true }} renderOrder={2}><planeGeometry args={[sw, sw / 4]} /><meshStandardMaterial map={stageTex(sign)} transparent roughness={0.9} depthWrite={false} polygonOffset polygonOffsetFactor={-4} polygonOffsetUnits={-8} /></mesh>
    </group>
  );
};

// ── the false-front street: painted flats, braced from behind ─────────────────────────────────────────────────────────────────────────────
const shopTex = (name, bg, fg) => canvasTex("c49_shop" + name, 1600, 300, (c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); grainPx(c, w, h, name.length, 1600, 0.12); c.strokeStyle = fg; c.lineWidth = 8; c.strokeRect(22, 22, w - 44, h - 44); say(c, name, w / 2, 208, 168, { w: 800, color: fg, track: 26 }); });
const Flat = ({ x = 0, w = 3.6, h = 5.6, wall, tile = 1.8, color = "#FFFFFF", trim = "#F0E4CC", name, bg, fg, door = "#7A2E22", awnC = "#B3343A" }) => {
  const G = useMemo(() => {
    const tr = [[0, h + 0.09, 0.12, w + 0.16, 0.18, 0.34], [0, h - 0.18, 0.08, w + 0.06, 0.12, 0.2], [0, 2.62, 0.09, w, 0.08, 0.22], [0, 3.14, 0.09, w, 0.08, 0.22]], gl = [], fr = [], br = []; for (let i = 0; i < Math.round(w / 0.28); i++) tr.push([-w / 2 + 0.14 + i * 0.28, h - 0.04, 0.17, 0.12, 0.14, 0.16]);
    const nx = 3; for (let i = 0; i < nx; i++) { const X = -w / 2 + (w * (i + 0.5)) / nx, y = 4.15; gl.push([X, y, 0.045, 0.62, 1.15, 0.02]); tr.push([X, y - 0.64, 0.1, 0.86, 0.09, 0.2], [X, y + 0.66, 0.08, 0.84, 0.14, 0.16]); fr.push([X, y, 0.07, 0.62, 0.05, 0.03], [X, y, 0.07, 0.04, 1.15, 0.03], [X - 0.33, y, 0.07, 0.06, 1.2, 0.05], [X + 0.33, y, 0.07, 0.06, 1.2, 0.05], [X, y + 0.57, 0.07, 0.7, 0.05, 0.05]); }
    gl.push([-w * 0.18, 1.4, 0.045, w * 0.5, 1.75, 0.02]); fr.push([-w * 0.18, 0.5, 0.08, w * 0.54, 0.08, 0.08], [-w * 0.18, 2.3, 0.08, w * 0.54, 0.06, 0.06], [-w * 0.44, 1.4, 0.08, 0.07, 1.85, 0.06], [w * 0.08, 1.4, 0.08, 0.07, 1.85, 0.06], [-w * 0.18, 1.4, 0.08, 0.05, 1.8, 0.05]);
    for (const s of [-0.4, 0, 0.4]) { br.push([s * w, h / 2, -0.12, 0.09, h, 0.09]); } for (const y of [0.5, 2.0, 3.6, 5.1]) br.push([0, y, -0.12, w, 0.09, 0.07]);
    return { tr: boxes(tr, 0), gl: boxes(gl), fr: boxes(fr), br: boxes(br), strut: merge([-0.42, 0.42].flatMap((s) => [at(new THREE.BoxGeometry(0.09, h * 1.02, 0.09), [s * w, h * 0.42, -1.15], [0.42, 0, 0]), at(new THREE.BoxGeometry(0.09, 0.09, 2.3), [s * w, 0.06, -1.2]), at(new THREE.BoxGeometry(0.07, 0.07, 1.35), [s * w, h * 0.45, -0.72])])) };
  }, []);
  return (
    <group position={[x, 0, 0]}>
      <M g={memo("c49fl" + w + h, () => boxes([[0, h / 2, 0, w, h, 0.05]]))} m={T(wall, tile, { color, env: 0.5 })} /><M g={G.tr} m={TN("white_plaster_02", 1, trim)} /><M g={G.gl} m={glass()} /><M g={G.fr} m={paintM(door)} /><M g={G.br} m={T("rough_wood", 0.8, { color: "#E8CFA4" })} /><M g={G.strut} m={T("rough_wood", 0.8, { color: "#E8CFA4" })} />
      <M g={memo("c49fd", () => merge([at(rb(0.86, 2.1, 0.06, 0.006), [0, 1.05, 0]), at(rb(0.6, 0.62, 0.03, 0.008), [0, 0.5, 0.035])]))} m={paintM(door)} p={[w * 0.32, 0, 0.06]} /><M g={memo("c49fdg", () => new THREE.BoxGeometry(0.56, 0.9, 0.01))} m={glass()} p={[w * 0.32, 1.45, 0.1]} />
      <mesh position={[0, 2.88, 0.16]}><planeGeometry args={[w * 0.92, 0.44]} /><meshStandardMaterial map={shopTex(name, bg, fg)} roughness={0.6} /></mesh>
      <M g={memo("c49faw" + w, () => { const g = new THREE.BoxGeometry(w * 0.56, 0.03, 0.9); g.rotateX(0.5); return boxUV(g); })} m={T("rough_linen", 0.6, { color: awnC })} p={[-w * 0.18, 2.36, 0.46]} />
    </group>
  );
};
const truckT = () => canvasTex("c49_truck", 1024, 1024, (c, w, h) => { c.fillStyle = "#EDEFF1"; c.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(90,84,74,${0.03 + 0.08 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h, 3 + 8 * rnd(i), 30 + 160 * rnd(i * 7)); } c.strokeStyle = "#B9C0C8"; c.lineWidth = 10; c.strokeRect(12, 12, w - 24, h - 24); say(c, "GRIP", w / 2, 330, 250, { w: 900, color: "#14479A", track: 12 }); });
const Truck = ({ p, ry = 0 }) => { const wh = paintM("#EEF0F2"), G = useMemo(() => ({ body: boxes([[0, 2.12, -2.6, 2.36, 2.5, 5.2]], 0.03), cab: (() => { const s = new THREE.Shape(); s.moveTo(0, 0.55); s.lineTo(1.75, 0.55); s.lineTo(1.75, 1.25); s.lineTo(1.35, 1.42); s.lineTo(0.72, 2.32); s.lineTo(0, 2.38); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 2.0, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3 }); g.rotateY(-Math.PI / 2); g.translate(1.0, 0, 0.05); return boxUV(g); })(), dark: boxes([[0, 0.52, -2.2, 1.9, 0.2, 6.4], [0, 0.95, 1.86, 1.3, 0.34, 0.05], [0, 0.5, 1.9, 2.1, 0.2, 0.16], [-1.24, 1.72, 1.0, 0.24, 0.34, 0.08], [1.24, 1.72, 1.0, 0.24, 0.34, 0.08]], 0.01) }), []);
  return <group position={p} rotation={[0, ry, 0]}><M g={G.body} m={wh} /><mesh position={[0, 2.86, 0.005]}><planeGeometry args={[2.28, 0.98]} /><meshStandardMaterial map={truckT()} roughness={0.5} /></mesh><M g={G.cab} m={wh} /><M g={G.dark} m={S("#22262C", 0.6)} />
    <M g={memo("c49ws", () => new THREE.BoxGeometry(1.72, 0.98, 0.02))} m={glass()} p={[0, 1.87, 1.13]} r={[-0.61, 0, 0]} />{[-0.78, 0.78].map((x) => <M key={x} g={rb(0.34, 0.2, 0.06, 0.02)} m={PH("#F3F6FA", { roughness: 0.1, clearcoat: 1 })} p={[x, 0.95, 1.86]} />)}
    {[[-0.98, 1.1], [0.98, 1.1], [-0.98, -3.8], [0.98, -3.8]].map(([x, z]) => <group key={x + "" + z} position={[x, 0.42, z]} rotation={[0, 0, Math.PI / 2]}><M g={cyl(0.42, 0.42, 0.28, 32)} m={S("#17181B", 0.9)} /><M g={cyl(0.23, 0.23, 0.3, 20)} m={STEEL()} /></group>)}<Blob p={[0, 0.012, -2]} w={3.6} d={9} k={0.6} /></group>; };

// ── grip and lighting kit by the office door ─────────────────────────────────────────────────────────────────────────────────────────────
const lensT = () => canvasTex("c49_lens", 512, 512, (c, w) => { const g = c.createRadialGradient(256, 256, 10, 256, 256, 256); g.addColorStop(0, "#F2F7FF"); g.addColorStop(0.6, "#AFC6DE"); g.addColorStop(1, "#5E7690"); c.fillStyle = g; c.fillRect(0, 0, w, w); for (let r = 14; r < 256; r += 11) { c.strokeStyle = "rgba(255,255,255,0.7)"; c.lineWidth = 3; c.beginPath(); c.arc(256, 256, r, 0, 7); c.stroke(); c.strokeStyle = "rgba(24,44,70,0.55)"; c.lineWidth = 3; c.beginPath(); c.arc(256, 256, r + 4, 0, 7); c.stroke(); } });
const Stand = ({ h, m }) => <M g={memo("c49stand" + h, () => merge([at(new THREE.CylinderGeometry(0.02, 0.02, h * 0.55, 14), [0, h * 0.3, 0]), at(new THREE.CylinderGeometry(0.014, 0.014, h * 0.5, 14), [0, h * 0.76, 0]), at(new THREE.CylinderGeometry(0.03, 0.03, 0.05, 14), [0, h * 0.57, 0]), ...[0, 1, 2].flatMap((i) => { const a = i * 2.094 + 0.4, c = Math.cos(a), s = Math.sin(a); return [tube([[0, 0.42, 0], [c * 0.25, 0.21, s * 0.25], [c * 0.48, 0.015, s * 0.48]], 0.011, 8, 8), tube([[0, 0.12, 0], [c * 0.13, 0.16, s * 0.13], [c * 0.26, 0.2, s * 0.26]], 0.008, 6, 6)]; })]))} m={m} />;
const Fresnel = ({ p, ry = 0, h = 2.0, tilt = 0.12 }) => { const bl = paintM("#1E5FAE", 0.5), dk = S("#1A1D22", 0.6); return (
  <group position={p} rotation={[0, ry, 0]}><Stand h={h} m={STEEL()} /><M g={memo("c49yoke", () => tube([[-0.24, 0.12, 0], [-0.24, -0.06, 0], [-0.12, -0.2, 0], [0.12, -0.2, 0], [0.24, -0.06, 0], [0.24, 0.12, 0]], 0.012, 40, 8))} m={dk} p={[0, h + 0.2, 0]} />
    <group position={[0, h + 0.28, 0]} rotation={[tilt, 0, 0]}><M g={rb(0.36, 0.4, 0.34, 0.03)} m={bl} /><M g={cyl(0.175, 0.175, 0.06, 40)} m={dk} p={[0, 0, 0.19]} r={[Math.PI / 2, 0, 0]} /><mesh position={[0, 0, 0.222]}><circleGeometry args={[0.158, 40]} /><meshPhysicalMaterial map={lensT()} roughness={0.12} clearcoat={1} envMap={envDay()} /></mesh>
      {Array.from({ length: 6 }, (_, i) => <M key={i} g={memo("c49fin", () => new THREE.BoxGeometry(0.3, 0.008, 0.36))} m={dk} p={[0, 0.215, 0]} r={[0, 0, 0]} s={[1 - i * 0.12, 1 + i, 1 - i * 0.1]} />)}
      {[[0, 0.27, 0.3, -0.9, 0, 0.36, 0.2], [0, -0.27, 0.3, 0.9, 0, 0.36, 0.2]].map(([x, y, z, rx, r, w, l], i) => <M key={i} g={rb(w, 0.006, l, 0.002)} m={dk} p={[x, y, z]} r={[rx, 0, 0]} />)}{[-1, 1].map((s) => <M key={s} g={rb(0.006, 0.34, 0.2, 0.002)} m={dk} p={[s * 0.265, 0, 0.3]} r={[0, s * 0.72, 0]} />)}</group><Blob p={[0, 0.012, 0]} w={1.2} k={0.35} /></group>); };
const Chair = ({ p, ry }) => { const w = T("fine_grained_wood", 0.4, { color: "#B98650" }), cl = T("rough_linen", 0.4, { color: "#1B5AA6", extra: { side: THREE.DoubleSide } }); return (
  <group position={p} rotation={[0, ry, 0]}><M g={memo("c49chw", () => merge([...[-1, 1].flatMap((s) => [at(rb(0.03, 0.03, 0.48, 0.004), [s * 0.27, 0.02, 0]), at(rb(0.03, 0.03, 0.46, 0.004), [s * 0.27, 0.45, 0]), at(rb(0.045, 0.022, 0.5, 0.004), [s * 0.27, 0.66, 0]), at(rb(0.028, 0.46, 0.028, 0.004), [s * 0.27, 0.66, -0.2]), at(rb(0.028, 0.22, 0.028, 0.004), [s * 0.27, 0.55, 0.2])]), ...[-1, 1].flatMap((s) => [-0.17, 0.17].map((z) => at(rb(0.026, 0.68, 0.02, 0.003), [0, 0.235, z + s * 0.012], [0, 0, s * 0.905])))]))} m={w} /><M g={memo("c49chs", () => { const g = new THREE.PlaneGeometry(0.54, 0.4, 12, 1), q = g.attributes.position; g.rotateX(-Math.PI / 2); for (let i = 0; i < q.count; i++) q.setY(i, 0.465 - 0.045 * (1 - (q.getX(i) / 0.27) ** 2)); g.computeVertexNormals(); return boxUV(g); })} m={cl} /><M g={rb(0.57, 0.17, 0.012, 0.004)} m={cl} p={[0, 0.8, -0.2]} /><Blob p={[0, 0.012, 0]} w={0.9} k={0.4} /></group>); };

const groundLines = () => canvasTex("c49_line", 512, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = "#F3EBD6"; c.fillRect(0, 0, w, h); c.globalCompositeOperation = "destination-out"; for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(0,0,0,${0.3 + 0.7 * rnd(i)})`; const r = 1 + 7 * rnd(i * 3) ** 3; c.beginPath(); c.arc(rnd(i * 5) * w, rnd(i * 7) * h, r, 0, 7); c.fill(); } });
const Paint = ({ p, w, d, ry = 0, color = "#FFFFFF" }) => <mesh position={[p[0], 0.012, p[1]]} rotation={[-Math.PI / 2, 0, ry]} userData={{ noShadow: true }} receiveShadow renderOrder={1}><planeGeometry args={[w, d]} /><meshStandardMaterial map={groundLines()} color={color} transparent roughness={0.85} depthWrite={false} polygonOffset polygonOffsetFactor={-2} polygonOffsetUnits={-4} /></mesh>;
const Ground = () => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} geometry={useMemo(() => { const g = new THREE.PlaneGeometry(150, 130); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 150, uv.getY(i) * 130); return g; }, [])} material={T("asphalt_02", 2.6, { color: "#D6D4D0", env: 0.5, ns: 1.1 })} position={[0, 0, -30]} />
    {/* the concrete threshold under the arch, kerbs along the office, a drain, painted lines */}
    <M g={useMemo(() => boxes([[0, 0.004, -0.02, 6.4, 0.008, 1.3]]), [])} m={T("concrete_pavement", 1.5, { color: "#EDE6D8" })} />
    <M g={useMemo(() => boxes([[-1.42, 0.05, DOOR.z + 0.42, 0.3, 0.1, 0.86], [3.9, 0.05, DOOR.z + 0.42, 5.2, 0.1, 0.86]], 0.012), [])} m={T("concrete_pavement", 1.2, { color: "#EDE6D8" })} />
    <Paint p={[0, 0.98]} w={4.1} d={0.24} /><Paint p={[-1.28, -1.45]} w={0.1} d={1.9} color="#F0B93A" /><Paint p={[1.28, -1.45]} w={0.1} d={1.9} color="#F0B93A" /><Paint p={[-3.4, -12]} w={0.12} d={16} />
    <M g={useMemo(() => boxes([[0.95, 0.006, 3.15, 0.62, 0.012, 0.42], ...Array.from({ length: 9 }, (_, i) => [0.69 + i * 0.065, 0.014, 3.15, 0.022, 0.012, 0.36])]), [])} m={S("#3E444C", 0.6, 0.7)} />
  </group>
);
export const Lot = React.memo(() => (
  <group>
    <Sky /><Ground /><group position={[-0.44, 0, 0]}><Gate /></group><Office />
    <Stage p={[2.0, 0, -17]} w={13.6} h={8.6} sign="STAGE 7" sx={-2.75} sy={7.72} sw={7.0} />
    <Stage p={[-13.5, 0, -31]} w={15} h={9.4} sign="STAGE 5" sx={2.6} sy={6.4} sw={7.6} seed={4} />
    <group position={[-6.3, 0, -8.2]} rotation={[0, Math.PI / 2 - 0.10, 0]}>
      <Flat x={2.9} wall="red_brick_03" name="BAKERY" bg="#123A2C" fg="#F3DDA6" door="#1C5A44" awnC="#E9DFC8" />
      <Flat x={-1.0} w={4.0} h={6.4} wall="painted_plaster_wall" color="#8FB4D6" name="GRAND HOTEL" bg="#7C1F22" fg="#F6E3B4" door="#7A2E22" awnC="#A8242C" />
      <Flat x={-4.9} wall="brown_brick_02" h={5.2} name="BOOKS" bg="#1C2E57" fg="#F1E4C6" door="#24406F" awnC="#1F4E8C" />
      <Flat x={-8.8} wall="painted_plaster_wall" color="#E3A070" h={6.0} name="TAILOR" bg="#20242C" fg="#EBD3A0" door="#2B2F38" awnC="#3C6A54" />
    </group>
    <Truck p={[-4.55, 0, -12.6]} ry={0.10} />
    <Palms list={[{ p: [-3.5, 0, -9.6], h: 8.0, a: 2.9 }, { p: [3.9, 0, -9.6], h: 8.4, s: 2.5, a: 0.2, lean: 0.03 }, { p: [-5.6, 0, -19.5], h: 9.6, a: 1.1 }, { p: [-2.9, 0, -23], h: 11.2, s: 2.7, a: 3.4 }, { p: [-8.2, 0, -26], h: 11.8, s: 2.7, a: 5 }, { p: [-6.9, 0, -4.6], h: 6.6, a: 3.0 }]} />
    <Fresnel p={[1.98, 0.0, -1.55]} ry={-0.55} h={1.75} /><Fresnel p={[2.55, 0, -2.0]} ry={-0.9} h={1.35} tilt={0.2} /><Chair p={[1.72, 0, -0.75]} ry={-0.75} /><AppleBox p={[2.35, 0, -0.95]} ry={0.3} /><AppleBox p={[2.35, 0.2, -0.95]} ry={0.12} />
    <M g={memo("c49cup", () => lathe([[0, 0], [0.028, 0], [0.038, 0.1], [0.041, 0.1], [0.041, 0.112], [0, 0.114]], 24))} m={S("#F2EBDD", 0.7)} p={[2.3, 0.4, -0.8]} />
  </group>
));
