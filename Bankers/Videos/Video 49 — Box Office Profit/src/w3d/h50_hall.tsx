// @ts-nocheck
// ★ V49 build 2, builder H — THE BUDGET DOOR and its corridor, late at night, rebuilt: a carved walnut door (acanthus scrolls, film reels in laurel, bead and reel, egg and dart),
//   fluted door frame, carved wainscot, flock damask, a woven carpet with real pile, brass with engraving. The carvings are baked height fields (scratchpad/h50_carve.py), the
//   carpet is one texel per tuft (scratchpad/h50_soft.py). Local coords (metres): the door's face is z 0, its middle x 0, the corridor comes from +z; left of the door
//   (x −1.6 … −0.6) the passage runs on to z −8.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, Glow } from "./kit";
import { T, TN, S, PH, M, Inst, IMG, FIG, say, grainPx, rb, boxes, cyl, lathe, tube, at, mat4, merge, memo, boxUV, uvXY, Blob } from "./c49_kit";
import { GLYPH } from "./c49_glyph";
import { relief, setMat, tileMat } from "./h50_kit";
import { Cart } from "./h50_cart";

export const KH = { x: 0.335, y: 0.80, z: 0.008 };            // the keyhole
export const GREEN = "#8FE59E";
const RW = 0.80, LW = -1.6, CO = -0.6, CEIL = 2.72, ZE = -8, ZF = 4.6, PILE = 0.0052;
const cache = new Map(); const one = (k, fn) => { if (!cache.has(k)) cache.set(k, fn()); return cache.get(k); };
const wal = () => T("walnut_veneer", 0.8, { color: "#7E5D48", env: 0.7, rough: 0.8, ns: 0.4 });
const brass = (r = 0.34) => TN("Metal009", 0.2, "#D9A84E", { metal: 1, rough: r, ns: 0.22, env: 2.6 });
const brassSet = (A, n) => setMat(A, n, { metalness: 1, envMapIntensity: 2.7, color: new THREE.Color("#FFF3DC").multiplyScalar(1.12), normalScale: new THREE.Vector2(1.15, 1.15) });
const woodSet = (A, n) => setMat(A, n, { envMapIntensity: 0.9, clearcoat: 0.22, clearcoatRoughness: 0.42, normalScale: new THREE.Vector2(1.12, 1.12) });
const basic = (k, o) => one("b" + k, () => new THREE.MeshBasicMaterial({ toneMapped: false, fog: false, ...o }));

// ── the door ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const DW = 0.43, DH = 2.08, GAP = 0.024, TOP = 1.56, CAPH = 0.088, EM = CAPH / 0.7;
const letterG = () => memo("c49bud", () => {
  const sh = (cmds) => { const sp = new THREE.ShapePath(); for (const [t, ...a] of cmds) { const v = a.map((x) => x * EM); if (t === "M") sp.moveTo(v[0], v[1]); else if (t === "L") sp.lineTo(v[0], v[1]); else if (t === "Q") sp.quadraticCurveTo(v[0], v[1], v[2], v[3]); else if (t === "C") sp.bezierCurveTo(...v); else if (t === "Z") sp.currentPath.closePath(); } return sp.toShapes(false); };
  const tr = 0.012, W = [..."BUDGET"].reduce((a, c) => a + GLYPH[c].w * EM + tr, -tr); let x = -W / 2; const l = [];
  for (const ch of "BUDGET") { const g = new THREE.ExtrudeGeometry(sh(GLYPH[ch].c), { depth: 0.007, bevelEnabled: true, bevelSize: 0.0016, bevelThickness: 0.0018, bevelSegments: 3, curveSegments: 10 }); g.translate(x, 0, 0); l.push(g); x += GLYPH[ch].w * EM + tr; }
  return boxUV(merge(l));
});
const keyShape = () => { const p = new THREE.Path(), r = 0.0142, y0 = 0.013, a0 = -Math.PI / 2 + 0.52, a1 = -Math.PI / 2 - 0.52; p.absarc(KH.x, KH.y + y0, r, a0, a1 + 2 * Math.PI, false); p.lineTo(KH.x - 0.0125, KH.y - 0.033); p.lineTo(KH.x + 0.0125, KH.y - 0.033); p.closePath(); return p; };
const green = () => canvasTex("c49_green", 1024, 1024, (c, w, h) => { const g = c.createRadialGradient(w / 2, h * 0.45, 20, w / 2, h / 2, w * 0.7); g.addColorStop(0, "#8AD79A"); g.addColorStop(0.35, "#6CC581"); g.addColorStop(1, "#4DB26A"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(24,104,58,0.35)"; c.lineWidth = 7; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = (i + 0.5) * 256, y = (j + 0.5) * 256; c.beginPath(); c.moveTo(x - 24, y); c.lineTo(x + 24, y); c.moveTo(x, y - 24); c.lineTo(x, y + 24); c.stroke(); } });
const blank = () => canvasTex("c49_blank", 1600, 420, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#F6F0DF"); g.addColorStop(1, "#E2D8BF"); c.fillStyle = g; c.fillRect(0, 0, w, h); grainPx(c, w, h, 12, 9000, 0.09); for (let i = 0; i < 90; i++) { c.strokeStyle = `rgba(110,92,60,${0.05 + 0.13 * rnd(i)})`; c.lineWidth = 1 + 2 * rnd(i * 3); const x = rnd(i * 7) * w, y = rnd(i * 5) * h, a = rnd(i * 11) * 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 120 * Math.cos(a), y + 30 * Math.sin(a)); c.stroke(); } const e = c.createLinearGradient(0, 0, 0, h); e.addColorStop(0, "rgba(60,44,20,0.4)"); e.addColorStop(0.14, "rgba(60,44,20,0)"); c.fillStyle = e; c.fillRect(0, 0, w, h); });
const Scr = ({ x, y, z, r = 0.005 }) => <group position={[x, y, z]}><M g={memo("c49scr" + r, () => { const g = new THREE.SphereGeometry(r, 16, 8, 0, 6.283, 0, 1.2); g.rotateX(Math.PI / 2); g.scale(1, 1, 0.45); return g; })} m={brass(0.3)} /><M g={memo("c49slot" + r, () => new THREE.BoxGeometry(r * 1.7, r * 0.22, r * 0.3))} m={S("#2A1B0A", 0.9)} p={[0, 0, r * 0.32]} r={[0, 0, x * 40 + y * 9]} /></group>;
const Door = ({ A }) => {
  const G = useMemo(() => {
    const th = 0.045, kx = 0.019, face = relief(A.grid.door, 2 * DW, TOP - GAP, { hole: (x, y) => Math.abs(x - KH.x) < 0.0185 && y + GAP > KH.y - 0.040 && y + GAP < KH.y + 0.034 }); face.translate(0, GAP, 0);
    // the leaf behind the carving (split round the keyhole), its four edges, the plain part above the picture
    const zb = -0.0335, d = 0.023, L = [[(-DW + KH.x - kx) / 2, (GAP + TOP) / 2, zb, DW + KH.x - kx, TOP - GAP, d], [(DW + KH.x + kx) / 2, (GAP + TOP) / 2, zb, DW - KH.x - kx, TOP - GAP, d], [KH.x, (GAP + KH.y - 0.042) / 2, zb, 2 * kx, KH.y - 0.042 - GAP, d], [KH.x, (TOP + KH.y + 0.036) / 2, zb, 2 * kx, TOP - KH.y - 0.036, d]];
    for (const s of [-1, 1]) L.push([s * (DW - 0.0035), (GAP + TOP) / 2, -0.0115, 0.0068, TOP - GAP, 0.022]); L.push([0, GAP + 0.003, -0.0115, 2 * DW, 0.0058, 0.022]);
    L.push([0, 2.005, -th / 2, 2 * DW, 0.15, th], [-0.385, (TOP + 1.93) / 2, -th / 2, 0.09, 1.93 - TOP, th], [0.385, (TOP + 1.93) / 2, -th / 2, 0.09, 1.93 - TOP, th], [0, (TOP + 1.93) / 2, -0.03, 0.68, 1.93 - TOP, 0.027]);
    // over the picture: the head of the frame, the transom
    const C = [[0, DH + 0.045, 0.01, 2 * DW, 0.07, 0.05], [0, 2.625, 0.012, 2 * DW + 0.24, 0.08, 0.05], [0, 2.665, 0.02, 2 * DW + 0.3, 0.03, 0.08], [0, 2.37, 0, 0.03, 0.42, 0.03], ...[-1, 1].map((s) => [s * (DW + 0.0605), 2.15, 0.012, 0.115, 1.1, 0.04])];
    const pw = 0.039, y1 = KH.y - 0.064, y2 = KH.y + 0.202, r = 0.004, X = KH.x, esc = new THREE.Shape(); esc.moveTo(X - pw + r, y1); esc.lineTo(X + pw - r, y1); esc.quadraticCurveTo(X + pw, y1, X + pw, y1 + r); esc.lineTo(X + pw, y2 - pw); esc.absarc(X, y2 - pw, pw, 0, Math.PI, false); esc.lineTo(X - pw, y1 + r); esc.quadraticCurveTo(X - pw, y1, X - pw + r, y1); esc.holes.push(keyShape());
    const eg = new THREE.ExtrudeGeometry(esc, { depth: 0.0045, bevelEnabled: true, bevelSize: 0.0009, bevelThickness: 0.0012, bevelSegments: 3, curveSegments: 32 }); eg.translate(0, 0, 0.0020); uvXY(eg, X - pw, y1, 2 * pw, y2 - y1);
    const pts = keyShape().getPoints(24), tp = [], ti = []; pts.forEach((q, i) => { tp.push(q.x, q.y, 0.004, q.x, q.y, -0.06); if (i < pts.length - 1) { const k = i * 2; ti.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }); const tg = new THREE.BufferGeometry(); tg.setAttribute("position", new THREE.Float32BufferAttribute(tp, 3)); tg.setIndex(ti); tg.computeVertexNormals();
    const F = [[0, 0.043, 0.326, 0.012], [0, -0.043, 0.326, 0.012], [-0.157, 0, 0.012, 0.098], [0.157, 0, 0.012, 0.098]].map(([x, y, w, h]) => [x, y, -0.004, w, h, 0.012]);
    const kp = new THREE.BoxGeometry(0.82, 0.176, 0.0022); uvXY(kp, -0.41, -0.088, 0.82, 0.176);
    const hin = merge([...Array.from({ length: 5 }, (_, i) => at(new THREE.CylinderGeometry(0.0082, 0.0082, 0.0196, 18), [0, -0.041 + i * 0.0205, 0])), ...[-1, 1].flatMap((s) => [at(lathe([[0, 0], [0.0088, 0], [0.0088, 0.003], [0.005, 0.0055], [0.0075, 0.010], [0.0068, 0.015], [0.003, 0.019], [0, 0.021]], 18), [0, s * 0.0512, 0], [s < 0 ? Math.PI : 0, 0, 0])])]);
    const lf = new THREE.Shape(); lf.moveTo(0, -0.052); lf.lineTo(0.016, -0.052); lf.quadraticCurveTo(0.020, -0.034, 0.030, -0.030); lf.quadraticCurveTo(0.036, -0.014, 0.046, -0.010); lf.quadraticCurveTo(0.056, 0, 0.046, 0.010); lf.quadraticCurveTo(0.036, 0.014, 0.030, 0.030); lf.quadraticCurveTo(0.020, 0.034, 0.016, 0.052); lf.lineTo(0, 0.052); const lg = new THREE.ExtrudeGeometry(lf, { depth: 0.0014, bevelEnabled: true, bevelSize: 0.0006, bevelThickness: 0.0006, bevelSegments: 2 });
    return { face, L: boxes(L, 0.0012), C: boxes(C, 0.005), esc: eg, tun: tg, pf: boxes(F, 0.003), kp, hin: boxUV(hin), lf: boxUV(lg) };
  }, []);
  return (
    <group>
      <M g={G.face} m={woodSet(A, "door")} /><M g={G.L} m={wal()} /><M g={G.C} m={wal()} />
      {/* brass letters, the empty plate, the lock */}
      <M g={letterG()} m={one("bletter", () => { const m = brass(0.36).clone(); m.envMapIntensity = 4.6; m.emissive = new THREE.Color("#8A5E1A"); m.emissiveIntensity = 0.75; return m; })} p={[0, 1.205, -0.0085]} />
      <group position={[0, 1.082, 0]}><M g={G.pf} m={brass(0.32)} /><mesh position={[0, 0, -0.0095]}><planeGeometry args={[0.306, 0.078]} /><meshPhysicalMaterial map={blank()} roughness={0.32} clearcoat={0.6} clearcoatRoughness={0.2} envMapIntensity={0.7} /></mesh><M g={rb(0.322, 0.096, 0.006, 0.001)} m={wal()} p={[0, 0, -0.0135]} />{[-0.157, 0.157].map((x) => [-0.043, 0.043].map((y) => <Scr key={x + "" + y} x={x} y={y} z={0.0025} r={0.0045} />))}</group>
      <M g={G.esc} m={brassSet(A, "lock")} /><Scr x={KH.x} y={KH.y - 0.058} z={0.0076} r={0.0032} /><Scr x={KH.x} y={KH.y + 0.195} z={0.0076} r={0.0032} />
      <M g={G.kp} m={brassSet(A, "kick")} p={[0, 0.128, 0.0016]} />{[-0.402, -0.2, 0, 0.2, 0.402].map((x) => [0.0465, 0.2095].map((y) => <Scr key={x + "k" + y} x={x} y={y} z={0.0028} r={0.0042} />))}
      <mesh geometry={G.tun} material={basic("tun", { color: "#2F8A4C", side: THREE.DoubleSide })} userData={{ noShadow: true }} />
      <M g={memo("h50knob", () => { const g = lathe([[0, 0], [0.026, 0], [0.027, 0.004], [0.0225, 0.0062], [0.022, 0.0078], [0.013, 0.010], [0.0105, 0.017], [0.0125, 0.0195], [0.0125, 0.0215], [0.0105, 0.024], [0.016, 0.031], [0.0262, 0.040], [0.0282, 0.0435], [0.0272, 0.0452], [0.0292, 0.0475], [0.0288, 0.053], [0.0238, 0.0612], [0.0225, 0.0608], [0.0215, 0.0622], [0.012, 0.0665], [0.0112, 0.0658], [0.0104, 0.0667], [0, 0.0676]], 64); g.rotateX(Math.PI / 2); return g; })} m={brass(0.24)} p={[KH.x, KH.y + 0.118, 0.009]} />
      {[0.36, 1.13, 1.76].map((y) => <group key={y} position={[-DW - 0.0004, y, 0.0085]}><M g={G.hin} m={brass(0.34)} /><M g={G.lf} m={brass(0.4)} p={[0.004, 0, -0.0080]} />{[[0.014, 0.036], [0.014, -0.036], [0.036, 0]].map(([x, v]) => <Scr key={x + "" + v} x={x} y={v} z={-0.0058} r={0.0032} />)}</group>)}
      {/* the lit room behind: seen through the keyhole, under the door and as a dim glow in the frosted transom */}
      <mesh position={[0, 1.2, -0.12]} userData={{ noShadow: true }} material={basic("dark", { color: "#04100B" })}><planeGeometry args={[1.0, 2.5]} /></mesh>
      <mesh position={[KH.x, KH.y, -0.10]} userData={{ noShadow: true }}><planeGeometry args={[0.5, 0.5]} /><meshBasicMaterial map={green()} toneMapped={false} fog={false} /></mesh>
      <mesh position={[0, 0.012, -0.07]} userData={{ noShadow: true }} material={basic("gap", { color: GREEN })}><planeGeometry args={[0.86, 0.046]} /></mesh>
      <mesh position={[0, 2.35, -0.006]} material={one("trans", () => new THREE.MeshPhysicalMaterial({ color: "#2F6B4C", roughness: 0.62, clearcoat: 0.12, emissive: "#1F5A3A", emissiveIntensity: 0.32 }))}><planeGeometry args={[0.86, 0.46]} /></mesh>
    </group>
  );
};

// ── walls: carved wainscot by the bay, flock damask above it, a cornice ──────────────────────────────────────────────────────────────────────
const BAY = 0.72, WH = 1.08;
const Run = ({ A, p, ry, L, from = 0 }) => {
  const g = useMemo(() => memo("h50bay", () => relief(A.grid.wains, BAY, WH, { dec: 2, skirt: 0.024 })), []), n = Math.ceil(L / BAY), list = useMemo(() => Array.from({ length: n }, (_, i) => mat4([(i + 0.5) * BAY, -0.004, 0], [0, 0, 0], [1, 1, 1])).filter((_, i) => i >= from), []);
  const wp = useMemo(() => { const q = new THREE.PlaneGeometry(L, 1.7); q.translate(L / 2, 1.90, -0.002); const u = q.attributes.uv, P = q.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, P.getX(i) + p[0] + p[2], P.getY(i)); return q; }, []);
  return <group position={p} rotation={[0, ry, 0]}><Inst g={g} m={woodSet(A, "wains")} list={list} /><M g={wp} m={tileMat(A, "damask", 0.53, 0.70, { envMapIntensity: 0.5 })} /><M g={useMemo(() => boxes([[L / 2, CEIL - 0.05, 0.03, L, 0.1, 0.07], [L / 2, CEIL - 0.13, 0.014, L, 0.05, 0.034], [L / 2, 1.2, -0.05, L, 2.8, 0.05]], 0.004), [])} m={wal()} /></group>;
};
/** a gilt frame: four mitred lengths of the carved moulding, a picture under old varnish */
const Painting = ({ A, p, ry = 0, tex, w = 0.8, h = 0.56, light = false }) => {
  const b = 0.075, G = useMemo(() => { const P = [], U = [], N = [], I = []; const side = (ax, ay, bx, by, nx, ny) => { const k = P.length / 3, L = Math.hypot(bx - ax, by - ay), tx = (bx - ax) / L, ty = (by - ay) / L, z = 0.03; for (const [t, o] of [[0, 0], [L, 0], [L + b, 1], [-b, 1]]) { P.push(ax + tx * t + nx * o * b, ay + ty * t + ny * o * b, z); U.push(t / 0.24, 1 - o); N.push(0, 0, 1); } I.push(k, k + 1, k + 2, k, k + 2, k + 3); };
    side(w / 2, h / 2, -w / 2, h / 2, 0, 1); side(-w / 2, -h / 2, w / 2, -h / 2, 0, -1); side(-w / 2, h / 2, -w / 2, -h / 2, -1, 0); side(w / 2, -h / 2, w / 2, h / 2, 1, 0); for (let i = 0; i < I.length; i += 3) { const [a, c, d] = [I[i], I[i + 1], I[i + 2]], s = (P[c * 3] - P[a * 3]) * (P[d * 3 + 1] - P[a * 3 + 1]) - (P[c * 3 + 1] - P[a * 3 + 1]) * (P[d * 3] - P[a * 3]); if (s < 0) { I[i + 1] = d; I[i + 2] = c; } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return g; }, []);
  return <group position={p} rotation={[0, ry, 0]}><M g={G} m={setMat(A, "mould", { metalness: 0.9, envMapIntensity: 1.9, phys: false })} /><M g={useMemo(() => boxes([[0, h / 2 + b / 2, 0.0145, w + 2 * b, b, 0.029], [0, -h / 2 - b / 2, 0.0145, w + 2 * b, b, 0.029], [-w / 2 - b / 2, 0, 0.0145, b, h, 0.029], [w / 2 + b / 2, 0, 0.0145, b, h, 0.029]]), [])} m={S("#5E4218", 0.7)} /><mesh position={[0, 0, 0.012]}><planeGeometry args={[w, h]} /><meshPhysicalMaterial map={IMG(tex)} roughness={0.55} clearcoat={0.25} clearcoatRoughness={0.35} envMapIntensity={0.6} /></mesh>
    {light && <group position={[0, h / 2 + 0.14, 0]}><M g={tube([[0, 0, 0], [0, 0.05, 0.05], [0, 0.05, 0.13], [0, 0.02, 0.17]], 0.006, 20, 8)} m={brass()} /><M g={cyl(0.02, 0.02, 0.34, 20)} m={brass()} p={[0, 0.015, 0.18]} r={[0, 0, Math.PI / 2]} /></group>}</group>;
};

// ── the carpet: a woven Axminster runner; every texel of its picture is one tuft, fourteen shells of cut pile stand on it ────────────────────
const CX0 = -1.6, CX1 = 0.8, CZ0 = -8, CZ1 = 2.64, SH = 14;
const Carpet = ({ A }) => {
  const [g, m] = useMemo(() => {
    const P = [], U = [], La = [], N = [], I = [], quad = (x0, x1, z0, z1, l) => { const k = P.length / 3; for (const [x, z] of [[x0, z1], [x1, z1], [x1, z0], [x0, z0]]) { P.push(x, -PILE + l * PILE, z); U.push((x - CX0) / (CX1 - CX0), 1 - (z - CZ0) / (CZ1 - CZ0)); N.push(0, 1, 0); La.push(l); } I.push(k, k + 1, k + 2, k, k + 2, k + 3); };
    for (let i = SH - 1; i >= 0; i--) { const l = i / (SH - 1); quad(-1.46, 0.66, 0.046, CZ1, l); quad(-1.46, -0.74, -8, 0.046, l); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("aL", new THREE.Float32BufferAttribute(La, 1)); g.setIndex(I);
    const m = new THREE.MeshStandardMaterial({ map: A.tex.carpet, roughness: 1, envMapIntensity: 0.35, color: new THREE.Color(1.25, 1.25, 1.25) });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { uTf: { value: A.tex.tuft_h }, uTn: { value: A.tex.tuft_nor } });
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float aL; varying float vL; varying vec2 vW;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvL = aL; vW = vec2(position.x + 1.6, 2.64 - position.z) / 0.256;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vL; varying vec2 vW; uniform sampler2D uTf, uTn;")
        .replace("#include <map_fragment>", `vec4 cp = texture2D(map, vMapUv); float th = texture2D(uTf, vW).r; if (vL > 0.001 && th * (0.55 + 0.5 * cp.a) < vL) discard;
          diffuseColor.rgb *= cp.rgb * mix(0.20, 1.18, smoothstep(0.0, 0.8, vL)) * (0.86 + 0.3 * fract(sin(dot(floor(vW * 256.0), vec2(12.99, 78.23))) * 437.58));`)
        .replace("#include <normal_fragment_begin>", `#include <normal_fragment_begin>
          { vec3 q = texture2D(uTn, vW).xyz * 2.0 - 1.0; q.xy *= 0.75; vec3 wn = normalize(vec3(q.x, q.z, -q.y)); normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz); }`);
    };
    m.customProgramCacheKey = () => "h50carpet"; return [g, m];
  }, []);
  // the bound edge: a stitched tape round the runner, and lint, crumbs, a few clippings lying on the pile
  const bind = useMemo(() => { const w = 0.016, y = -0.0045, h = 0.0072, l = [[0.66, 1.343, 1.297 * 2], [-1.46, -2.7, 10.6]].map(([x, z, L]) => [x, y, z, w, h, L]); l.push([-0.04, y, 0.046, 1.4, h, w], [-0.74, y, -3.98, w, h, 8.04]); return boxes(l, 0.0032); }, []);
  const lint = useMemo(() => { const G = [0, 1, 2, 3].map((k) => { const r = (i) => rnd(k * 31 + i) - 0.5; return new THREE.TubeGeometry(new THREE.CatmullRomCurve3([0, 1, 2, 3, 4].map((i) => new THREE.Vector3((i - 2) * 0.0055 + r(i) * 0.004, 0.0004 + Math.abs(r(i + 9)) * 0.0016, r(i + 5) * 0.013))), 16, 0.00028, 4); }); return G.map((g, k) => ({ g, l: Array.from({ length: 26 }, (_, i) => { const j = i * 4 + k, x = -1.3 + 1.9 * rnd(j * 3.3), z = 0.1 + 2.3 * rnd(j * 5.7) ** 1.2; return mat4([x, 0.0002, z], [0, 6.28 * rnd(j * 7.7), 0], [1, 1, 1].map((v) => v * (0.7 + 0.8 * rnd(j * 9)))); }) })); }, []);
  const crumb = useMemo(() => Array.from({ length: 60 }, (_, j) => { const s = 0.0011 + 0.0019 * rnd(j * 3) ** 2; return mat4([-1.3 + 1.9 * rnd(j * 13.3), 0.0002, 0.1 + 2.3 * rnd(j * 15.7)], [rnd(j) * 6, rnd(j * 2) * 6, 0], [s, s * 0.6, s * 1.3]); }), []);
  return <group><M g={g} m={m} receiveShadow ns /><M g={bind} m={TN("hessian_230", 0.03, "#1C3F3A", { rough: 0.95, ns: 1.2 })} />
    {lint.map(({ g: q, l }, k) => <Inst key={k} g={q} m={S(["#D9D2C0", "#8FA39B", "#C7B68E", "#5C2B30"][k], 0.95)} list={l} ns />)}<Inst g={memo("h50cr", () => new THREE.IcosahedronGeometry(1, 0))} m={S("#B9AC8C", 0.9)} list={crumb} ns />
  </group>;
};

// ── the sconce: back plate, curled arm, drip pan, a fluted glass tulip ───────────────────────────────────────────────────────────────────────────
const Sconce = ({ p }) => (
  <group position={p}>
    <M g={memo("h50plate", () => { const g = lathe([[0, 0.014], [0.012, 0.014], [0.018, 0.010], [0.034, 0.009], [0.040, 0.005], [0.050, 0.004], [0.054, 0]], 32); g.rotateZ(-Math.PI / 2); g.scale(1, 1.9, 1); return g; })} m={brass(0.36)} />
    {[-0.05, 0.05].map((z) => <group key={z} position={[0, 0, z]}><M g={tube([[0.01, -0.02, -z * 0.8], [0.05, -0.075, -z * 0.3], [0.10, -0.075, 0], [0.128, -0.03, 0], [0.128, 0.0, 0]], 0.0062, 30, 8)} m={brass()} />
      <M g={memo("h50pan", () => lathe([[0, 0], [0.012, 0], [0.034, 0.010], [0.036, 0.014], [0.014, 0.012], [0.012, 0.05], [0, 0.05]], 28))} m={brass()} p={[0.128, 0, 0]} />
      <M g={memo("h50tulip", () => { const g = lathe([[0.016, 0], [0.034, 0.012], [0.046, 0.05], [0.050, 0.09], [0.062, 0.122], [0.060, 0.122], [0.048, 0.09], [0.044, 0.05], [0.032, 0.014], [0.014, 0.002]], 48), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const a = Math.atan2(q.getZ(i), q.getX(i)), k = 1 + 0.045 * Math.cos(a * 12); q.setX(i, q.getX(i) * k); q.setZ(i, q.getZ(i) * k); } g.computeVertexNormals(); return g; })} m={one("shade", () => new THREE.MeshPhysicalMaterial({ color: "#FFE8C2", emissive: "#FFC06A", emissiveIntensity: 1.5, roughness: 0.35, side: THREE.DoubleSide, toneMapped: true }))} p={[0.128, 0.016, 0]} ns />
      <M g={memo("h50bulb", () => new THREE.SphereGeometry(0.02, 16, 12))} m={basic("bulb", { color: "#FFF1CF" })} p={[0.128, 0.075, 0]} ns /></group>)}
  </group>
);
const spillT = () => canvasTex("c49_spill", 512, 512, (c, w, h) => { const im = c.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = (x / (w - 1)) * 2 - 1, v = y / (h - 1), sp = 0.62 + 0.38 * v, a = Math.pow(Math.max(0, 1 - (u / sp) ** 2), 1.1) * Math.exp(-v * 3.6) * (1 - v), o = (y * w + x) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = 255; im.data[o + 3] = 255 * a; } c.putImageData(im, 0, 0); });
const footT = () => canvasTex("h50_foot", 64, 128, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(0,0,0,0.85)"); g.addColorStop(0.35, "rgba(0,0,0,0.32)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
const Foot = ({ p, w, d = 0.10, ry = 0, k = 0.8 }) => <mesh position={p} rotation={[-Math.PI / 2, 0, ry]} renderOrder={1} userData={{ noShadow: true }}><planeGeometry args={[w, d]} /><meshBasicMaterial map={footT()} transparent opacity={k} depthWrite={false} polygonOffset polygonOffsetFactor={-2} polygonOffsetUnits={-2} /></mesh>;
const metreUV = (g, sx, sy) => { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * sx, u.getY(i) * sy); return g; };

export const Hall = React.memo(({ A }) => (
  <group>
    {/* parquet under and beside the runner, the brass threshold under the door */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.4, -0.008, (ZF + ZE) / 2]} geometry={useMemo(() => metreUV(new THREE.PlaneGeometry(2.6, ZF - ZE), 2.6, ZF - ZE), [])} material={T("herringbone_parquet", 0.9, { color: "#8C6A4E", env: 0.8, rough: 0.7 })} receiveShadow />
    <Carpet A={A} />
    <M g={useMemo(() => boxes([[0, -0.0035, 0.008, 0.90, 0.007, 0.056], ...[-0.012, -0.004, 0.004, 0.012].map((z) => [0, 0.0002, 0.008 + z, 0.90, 0.0009, 0.0034])], 0.0008), [])} m={brass(0.42)} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0045, 0.72]} userData={{ noShadow: true }} renderOrder={2}><planeGeometry args={[1.5, 1.4]} /><meshBasicMaterial map={spillT()} color="#7FE596" transparent opacity={0.42} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} fog={false} /></mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[-0.4, CEIL, (ZF + ZE) / 2]} geometry={useMemo(() => metreUV(new THREE.PlaneGeometry(2.6, ZF - ZE), 2.6, ZF - ZE), [])} material={T("painted_plaster_wall", 1.8, { color: "#B9D8CB", env: 0.4 })} />
    <M g={useMemo(() => boxes([1.9, -1.9, -3.9, -5.9].flatMap((z) => [[-0.4, CEIL - 0.07, z, 2.6, 0.14, 0.16], [-0.4, CEIL - 0.035, z, 2.6, 0.03, 0.26], [-0.4, CEIL - 0.15, z, 2.6, 0.02, 0.10]]), 0.006), [])} m={wal()} />
    <Run A={A} p={[LW, 0, ZF]} ry={Math.PI / 2} L={ZF - ZE} from={6} /><Run A={A} p={[LW - 0.2, 0, ZE]} ry={0} L={CO - LW + 0.3} /><Run A={A} p={[RW, 0, 0]} ry={-Math.PI / 2} L={ZF} /><M g={useMemo(() => boxes([[CO + 0.03, 1.36, (ZE - 0.05) / 2, 0.058, CEIL, -ZE - 0.05]]), [])} m={wal()} />
    {/* the wall round the door: a carved strip on the right, fluted frame, a beaded post on the corner */}
    <M g={useMemo(() => relief(A.grid.wainn, 0.253, WH, { skirt: 0.02 }), [])} m={woodSet(A, "wainn")} p={[0.6735, -0.004, 0.006]} />
    <M g={useMemo(() => { const q = new THREE.PlaneGeometry(0.28, 1.7); q.translate(0.68, 1.90, 0.002); const u = q.attributes.uv, P = q.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, P.getX(i) + 0.42, P.getY(i) + 0.1); return q; }, [])} m={tileMat(A, "damask", 0.53, 0.70, { envMapIntensity: 0.5 })} />
    <M g={useMemo(() => boxes([[(CO - DW - 0.02) / 2, 1.36, -0.035, -DW - 0.02 - CO, CEIL, 0.05], [(RW + DW + 0.02) / 2, 1.36, -0.035, RW - DW - 0.02, CEIL, 0.05], [0, 2.69, -0.03, 2 * DW + 0.1, 0.12, 0.06]]), [])} m={wal()} />
    {[-1, 1].map((s) => <M key={s} g={memo("h50cas", () => relief(A.grid.casing, 0.115, 1.6, { skirt: 0.045 }))} m={woodSet(A, "casing")} p={[s * (DW + 0.0595), 0, 0.034]} />)}
    <M g={useMemo(() => boxes([[-0.5735, 1.35, -0.018, 0.053, 2.7, 0.056], [-0.5735, 0.11, -0.012, 0.0545, 0.22, 0.062]], 0.004), [])} m={wal()} /><M g={cyl(0.0105, 0.0105, 2.45, 16)} m={wal()} p={[-0.592, 1.45, 0.006]} /><M g={cyl(0.0055, 0.0055, 2.45, 12)} m={wal()} p={[-0.556, 1.45, 0.010]} />
    <Foot p={[0, 0.0006, 0.082]} w={0.87} d={0.075} k={0.7} /><Foot p={[-0.49, 0.0006, 0.094]} w={0.24} d={0.10} /><Foot p={[0.62, 0.0006, 0.080]} w={0.38} d={0.10} /><Foot p={[0.735, -0.0055, 1.4]} w={2.7} d={0.12} ry={-Math.PI / 2} />
    <Door A={A} />
    <Painting A={A} p={[LW + 0.012, 1.62, -2.75]} ry={Math.PI / 2} tex="paint_hills.jpg" w={0.86} h={0.6} /><Painting A={A} p={[LW + 0.012, 1.62, -5.9]} ry={Math.PI / 2} tex="paint_lake.jpg" w={0.86} h={0.6} /><Painting A={A} p={[-1.1, 1.6, ZE + 0.012]} tex="paint_mesa.jpg" w={0.62} h={0.44} light />
    <Painting A={A} p={[RW - 0.012, 1.62, 1.35]} ry={-Math.PI / 2} tex="paint_mesa.jpg" w={0.86} h={0.6} />
    <Sconce p={[LW + 0.004, 1.84, -4.5]} /><Glow position={[LW + 0.15, 1.92, -4.5]} size={1.3} color="#FFB45E" opacity={0.5} />
    <Cart A={A} />
  </group>
));
