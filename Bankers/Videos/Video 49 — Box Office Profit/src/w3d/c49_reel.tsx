// @ts-nocheck
// ★ V49 builder C — HALF A FILM REEL on a grip cart. A real 35 mm reel at giant size (Ø 1.7 m), cut clean through its middle: two pressed-steel flanges in
//   worn blue enamel, a steel hub with half its spindle hole, the wound film between them; it lies in a timber cradle, the cut face up.
//   Local: the hub's axis = z, the cut plane = y 0, everything below it. The flange at +z carries the print.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { T, TN, S, PH, STEEL, M, Inst, IMG, FIG, say, txtArc, uvXY, ribbon, rb, boxes, cyl, tube, at, mat4, merge, memo, boxUV, fbmT, Blob } from "./c49_kit";

export const R = 0.85, RF = 0.795, HW = 0.13;   // flange radius, film radius, half the film's width
const FT = 0.012;
// ── prints ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
const K = 2000;   // px per metre on the flange
const HOLES = [[-0.66, -0.13, 0.1], [0.66, -0.13, 0.1], [-0.245, -0.095, 0.05], [0.245, -0.095, 0.05]];
const enamel = (print) => canvasTex("c49_enamel" + print, 2 * R * K, R * K, (c, w, h) => {
  c.fillStyle = "#0D4C9C"; c.fillRect(0, 0, w, h);
  // the enamel's own tone: broad clouds, then rub marks
  const n = 170, m = 85; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const v = fbmT(i / 12, j / 12, 32, 5, 4) - 0.5; c.fillStyle = v > 0 ? `rgba(70,140,215,${v * 0.55})` : `rgba(2,16,48,${-v * 0.8})`; c.fillRect((i * w) / n, (j * h) / m, w / n + 1, h / m + 1); }
  c.save(); c.translate(R * K, 0);
  // two thin cream lines round the rim and one round the hub, as pressed reels carry
  c.strokeStyle = "rgba(240,232,212,0.92)"; c.lineWidth = 9; c.beginPath(); c.arc(0, 0, 0.798 * K, 0, Math.PI); c.stroke(); c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 0.178 * K, 0, Math.PI); c.stroke();
  if (print) {
    say(c, "$540M", 0, 0.463 * K, (0.238 * K) / 0.7, { w: 900, color: "#FFFDF6", track: 4 });
    txtArc(c, "DISNEY'S SHARE", 0, 0, 0.757 * K, (0.077 * K) / 0.7, { w: 800, color: "#FFE9B8", track: 9 });
  }
  c.restore();
  // scratches, chips to bare steel round the holes and the rim, grime running down
  for (let i = 0; i < 420; i++) { const x = rnd(i * 1.7) * w, y = rnd(i * 2.3) * h, a = rnd(i * 3.1) * 6.28, l = 20 + 150 * rnd(i * 4.7) ** 3; c.strokeStyle = rnd(i) < 0.6 ? `rgba(200,218,240,${0.05 + 0.16 * rnd(i * 5)})` : `rgba(4,14,34,${0.12 + 0.2 * rnd(i * 5)})`; c.lineWidth = 1 + 2 * rnd(i * 9); c.beginPath(); c.moveTo(x, y); c.lineTo(x + l * Math.cos(a), y + l * Math.sin(a)); c.stroke(); }
  const chip = (x, y, r, sd) => { c.fillStyle = "#9CA6B2"; c.beginPath(); for (let k = 0; k < 9; k++) { const a = k * 0.698, q = r * (0.5 + 0.8 * rnd(sd + k)); c.lineTo(x + q * Math.cos(a), y + q * Math.sin(a) * 0.8); } c.closePath(); c.fill(); c.strokeStyle = "rgba(92,48,24,0.55)"; c.lineWidth = 2.2; c.stroke(); };
  for (let i = 0; i < 90; i++) { const a = rnd(i * 7.7) * Math.PI, r = (0.835 - 0.016 * rnd(i * 2)) * K; chip(R * K + r * Math.cos(a), r * Math.sin(a), 4 + 13 * rnd(i * 3) ** 2, i); }
  for (let i = 0; i < 46; i++) { const H = HOLES[i % 4], a = rnd(i * 5.1) * 6.28, r = (H[2] + 0.006) * K; chip(R * K + H[0] * K + r * Math.cos(a), -H[1] * K + r * Math.sin(a), 4 + 8 * rnd(i * 3.3), i + 200); }
  for (let i = 0; i < 60; i++) chip(rnd(i * 11.3) * w, rnd(i * 3) * 34, 4 + 13 * rnd(i * 4), i + 400);   // along the cut
  for (let i = 0; i < 26; i++) { const H = HOLES[i % 2], x = R * K + H[0] * K + (rnd(i * 6.1) - 0.5) * 0.17 * K, y0 = (-H[1] + 0.07) * K, l = (0.05 + 0.13 * rnd(i * 2.9)) * K, g = c.createLinearGradient(0, y0, 0, y0 + l); g.addColorStop(0, "rgba(30,20,14,0.26)"); g.addColorStop(1, "rgba(30,20,14,0)"); c.fillStyle = g; c.fillRect(x, y0, 5 + 10 * rnd(i), l); }
});
// four frames of 35 mm film (0.564 × 0.26 m), baked by scratchpad/c49_film.py: perforations, dark base, a country road at sunrise in every frame
const filmTex = () => { const t = IMG("film.jpg"); t.wrapS = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
// the wound film seen from its side: thousands of turns, some proud, some shiny
const packTex = () => canvasTex("c49_pack", 1700, 850, (c, w, h) => {
  c.fillStyle = "#17110E"; c.fillRect(0, 0, w, h);
  for (let r = 120; r < 850; r += 1.6) { const v = rnd(r * 3.3), b = Math.floor(r / 37); c.strokeStyle = v > 0.975 ? "rgba(236,214,180,0.75)" : v > 0.55 ? `rgba(${108 + 50 * rnd(b)},${76 + 34 * rnd(b)},${54 + 22 * rnd(b)},${0.25 + 0.5 * v})` : `rgba(8,6,6,${0.4 + v})`; c.lineWidth = 1.1; c.beginPath(); c.arc(w / 2, 0, r, 0, Math.PI); c.stroke(); }
  for (const a of [0.5, 1.15, 2.05, 2.7]) { c.save(); c.translate(w / 2, 0); c.rotate(a); const g = c.createLinearGradient(0, -120, 0, 120); g.addColorStop(0, "rgba(255,226,190,0)"); g.addColorStop(0.5, "rgba(255,226,190,0.17)"); g.addColorStop(1, "rgba(255,226,190,0)"); c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.lineTo(850, -130); c.lineTo(850, 130); c.fill(); c.restore(); }
});
// the cut through the wound film: every layer an edge, right across the width
const cutTex = () => canvasTex("c49_cut", 2048, 512, (c, w, h) => {
  c.fillStyle = "#3A2718"; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 2) { const v = rnd(x * 1.31), b = rnd(Math.floor(x / 46) * 7.1); c.fillStyle = v > 0.955 ? "#F3E1BE" : v > 0.90 ? "#D98B3A" : v > 0.45 ? `rgb(${118 + 74 * b + 34 * v},${80 + 50 * b + 24 * v},${48 + 30 * b + 14 * v})` : `rgb(${38 + 30 * v},${25 + 18 * v},${18 + 10 * v})`; c.fillRect(x, 0, 1.6, h); }
  for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(255,240,214,${0.05 + 0.12 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 7) * h, 3 + 26 * rnd(i * 5), 2); }
  for (const y of [0, h - 62]) { c.fillStyle = "rgba(10,6,4,0.55)"; for (let i = 0; i < 5; i++) c.fillRect(0, y + 14, w, 32); }
});
// ── geometry ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
const flangeG = () => memo("c49flange", () => {
  const s = new THREE.Shape(); s.moveTo(-R, 0); s.absarc(0, 0, R, Math.PI, 2 * Math.PI, false); s.lineTo(0.046, 0); s.absarc(0, 0, 0.046, 0, -Math.PI, true); s.lineTo(-R, 0);
  for (const [x, y, r] of HOLES) { const p = new THREE.Path(); p.absarc(x, y, r, 0, Math.PI * 2, true); s.holes.push(p); }
  const g = new THREE.ExtrudeGeometry(s, { depth: FT, curveSegments: 72, bevelEnabled: true, bevelSize: 0.0025, bevelThickness: 0.0025, bevelSegments: 2 }); g.translate(0, 0, -FT / 2);
  return uvXY(g, -R, -R, 2 * R, R);
});
const halfTorus = (r, t, seg = 96) => memo(`c49ht${r}|${t}`, () => { const g = new THREE.TorusGeometry(r, t, 10, seg, Math.PI); g.rotateZ(Math.PI); return g; });
const hubG = () => memo("c49hub", () => { const s = new THREE.Shape(); s.absarc(0, 0, 0.13, Math.PI, 2 * Math.PI, false); s.lineTo(0.046, 0); s.absarc(0, 0, 0.046, 0, -Math.PI, true); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 0.33, curveSegments: 40, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 2 }); g.translate(0, 0, -0.165); return boxUV(g); });
const wrapG = () => memo("c49wrap", () => { const n = 110, P = [], U = [], I = [], L = Math.PI * RF; for (let i = 0; i <= n; i++) { const a = Math.PI + (Math.PI * i) / n; for (const s of [-1, 1]) { P.push(RF * Math.cos(a), RF * Math.sin(a), s * HW); U.push(((i / n) * L) / 0.564, (s + 1) / 2); } if (i < n) { const k = i * 2; I.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; });
const packG = () => memo("c49packg", () => { const g = new THREE.RingGeometry(0.125, RF, 90, 1, Math.PI, Math.PI); return uvXY(g, -0.85, -0.85, 1.7, 0.85); });
const cutG = (s) => memo("c49cut" + s, () => { const w = RF - 0.128, g = new THREE.PlaneGeometry(w, 2 * HW); g.rotateX(-Math.PI / 2); g.translate(s * (0.128 + w / 2), -0.0008, 0); return g; });
const cradleG = () => memo("c49cradle", () => { const s = new THREE.Shape(), yc = 0.07 + R, r = R + 0.017, X = 0.62; s.moveTo(-X - 0.05, 0); s.lineTo(X + 0.05, 0); s.lineTo(X + 0.05, yc - Math.sqrt(r * r - X * X) - 0.03); for (let i = 0; i <= 40; i++) { const x = X - (2 * X * i) / 40; s.lineTo(x, yc - Math.sqrt(r * r - x * x)); } s.lineTo(-X - 0.05, yc - Math.sqrt(r * r - X * X) - 0.03); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 0.055, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 2 }); g.translate(0, 0, -0.0275); return boxUV(g); });

const env = () => { const t = IMG("env_day.jpg"); t.mapping = THREE.EquirectangularReflectionMapping; return t; };
export const HalfReel = () => {
  const m = useMemo(() => {
    const e = env(), film = filmTex(), side = TN("Metal009", 0.3, "#C9D2DC", { metal: 1, rough: 0.35, ns: 0.2, env: 1.1 });
    const en = (p) => new THREE.MeshPhysicalMaterial({ map: enamel(p), roughness: 0.42, metalness: 0, clearcoat: 0.55, clearcoatRoughness: 0.22, envMap: e, envMapIntensity: 0.55 });
    return { front: [en(1), side], back: [en(0), side], side, film: new THREE.MeshStandardMaterial({ map: film, roughness: 0.3, metalness: 0.05, side: THREE.DoubleSide, envMap: e, envMapIntensity: 0.7 }),
      pack: new THREE.MeshStandardMaterial({ map: packTex(), roughness: 0.38, metalness: 0.25, side: THREE.DoubleSide, envMap: e, envMapIntensity: 0.8 }), cut: new THREE.MeshStandardMaterial({ map: cutTex(), roughness: 0.5, envMap: e, envMapIntensity: 0.6 }),
      lay: new THREE.MeshStandardMaterial({ color: "#A9713F", roughness: 0.42, envMap: e, envMapIntensity: 0.8 }), rim: new THREE.MeshPhysicalMaterial({ color: "#0B4288", roughness: 0.35, clearcoat: 0.7, envMap: e, envMapIntensity: 0.7 }), hub: new THREE.MeshStandardMaterial({ color: "#C4CCD6", metalness: 1, roughness: 0.32, envMap: e, envMapIntensity: 1.15 }) };
  }, []);
  const lay = useMemo(() => { const l = [], c = []; for (let i = 0; i < 130; i++) { const s = i % 2 ? 1 : -1, r = 0.15 + 0.64 * rnd(i * 3.7), h = 0.002 + 0.013 * rnd(i * 5.3) ** 2; l.push(mat4([s * r, h / 2 - 0.001, (rnd(i) - 0.5) * 0.006], [0, 0, (rnd(i * 9) - 0.5) * 0.25], [0.0016, h, 2 * HW - 0.012])); c.push(["#5A3A22", "#8D5C33", "#E8D2A8", "#2A1B12", "#B5783F"][Math.floor(rnd(i * 13) * 5)]); } return { l, c }; }, []);
  const ends = useMemo(() => [[-1, 0.0, 0.11, 0.09], [1, 0.0, 0.10, 0.075], [-1, 0.012, 0.075, 0.03], [1, 0.016, 0.055, 0.02], [1, 0.03, 0.04, -0.02], [-1, 0.05, 0.03, -0.012]].map(([s, dr, h, o]) => ribbon([[s * (RF - dr), -0.03], [s * (RF - dr), 0.005], [s * (RF - dr + o * 0.25), h * 0.55], [s * (RF - dr + o * 0.8), h * 0.95], [s * (RF - dr + o * 1.35), h * 0.9]], 2 * HW - 0.008, 26, 0.564)), []);
  return (
    <group>
      {[1, -1].map((s) => <group key={s}>
        <mesh geometry={flangeG()} material={s > 0 ? m.front : m.back} position={[0, 0, s * (HW + 0.012)]} />
        <mesh geometry={halfTorus(R - 0.002, 0.0125)} material={m.rim} position={[0, 0, s * (HW + 0.012)]} />
        <mesh geometry={halfTorus(0.152, 0.009)} material={m.hub} position={[0, 0, s * (HW + 0.02)]} />
        {[...HOLES].map((h, i) => <mesh key={i} geometry={memo("c49hr" + h[2], () => new THREE.TorusGeometry(h[2] + 0.002, 0.006, 8, 40))} material={m.rim} position={[h[0], h[1], s * (HW + 0.02)]} />)}
        {[0.35, 0.95, 1.57, 2.19, 2.79].map((a, i) => <mesh key={i} geometry={cyl(0.011, 0.011, 0.012, 6)} material={m.hub} rotation={[Math.PI / 2, 0, 0]} position={[0.1 * Math.cos(a), -0.1 * Math.sin(a), s * 0.172]} />)}
        <mesh geometry={packG()} material={m.pack} position={[0, 0, s * (HW - 0.002)]} />
        <mesh geometry={cutG(s)} material={m.cut} />
      </group>)}
      <mesh geometry={hubG()} material={m.hub} /><mesh geometry={wrapG()} material={m.film} />
      <Inst g={memo("c49u", () => new THREE.BoxGeometry(1, 1, 1))} m={m.lay} list={lay.l} colors={lay.c} />
      {ends.map((g, i) => <mesh key={i} geometry={g} material={m.film} />)}
    </group>
  );
};

// ── the grip cart: plywood deck on a painted steel frame, a lower shelf with its load, four swivel castors, a push bar at the front ──────────
export const DECK = 0.75, CW = 1.32, CL = 1.0;
const plate = () => canvasTex("c49_cartplate", 2048, 192, (c, w, h) => {
  c.fillStyle = "#E9DFC6"; c.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "120,96,60" : "255,255,255"},${0.05 + 0.1 * rnd(i * 3)})`; c.fillRect(rnd(i * 7) * w, rnd(i * 5) * h, 10 + 120 * rnd(i * 2), 2 + 6 * rnd(i * 11)); }
  say(c, "STUDIO GRIP DEPARTMENT", w / 2, 128, 96, { w: 800, color: "#12315E", track: 10 }); for (const x of [40, w - 40]) { c.fillStyle = "#6F7681"; c.beginPath(); c.arc(x, h / 2, 17, 0, 7); c.fill(); c.fillStyle = "#3C424C"; c.fillRect(x - 11, h / 2 - 3, 22, 6); }
});
export const GripCart = ({ roll = 0, steer = 0 }) => {
  const G = useMemo(() => {
    const p = [], x = CW / 2 - 0.03, z = CL / 2 - 0.03;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.push([sx * x, 0.47, sz * z, 0.045, 0.5, 0.045]);
    for (const y of [0.695, 0.245]) { for (const sz of [-1, 1]) p.push([0, y, sz * z, CW, 0.05, 0.05]); for (const sx of [-1, 1]) p.push([sx * x, y, 0, 0.05, 0.05, CL]); }
    return { frame: boxes(p, 0.004), coil: merge([0, 1, 2, 3, 4, 5].map((i) => { const g = new THREE.TorusGeometry(0.15 - 0.006 * (i % 3), 0.014, 10, 44); g.rotateX(Math.PI / 2); g.translate(0.004 * Math.sin(i * 2.2), 0.014 + 0.024 * i, 0.004 * Math.cos(i * 3.1)); return g; })),
      bar: merge([tube([[-0.42, 0.7, -0.47], [-0.42, 1.05, -0.49], [-0.36, 1.12, -0.5], [0, 1.12, -0.5], [0.36, 1.12, -0.5], [0.42, 1.05, -0.49], [0.42, 0.7, -0.47]], 0.017, 60, 10)]) };
  }, []);
  const fr = TN("rusty_painted_metal", 0.5, "#274F86", { rough: 0.65, metal: 0.25, ns: 0.5, env: 0.8 }), ply = T("plank_flooring_04", 1.1, { color: "#D9BE94", env: 0.5 }), rub = S("#1B1C1F", 0.85), st = STEEL();
  return (
    <group>
      <M g={G.frame} m={fr} /><M g={rb(CW + 0.02, 0.032, CL + 0.02, 0.005)} m={ply} p={[0, DECK - 0.017, 0]} /><M g={rb(CW - 0.05, 0.02, CL - 0.05, 0.003)} m={ply} p={[0, 0.282, 0]} />
      <M g={G.bar} m={st} />
      {[-1, 1].map((sx) => [-1, 1].map((sz) => <group key={sx + "" + sz} position={[sx * (CW / 2 - 0.09), 0, sz * (CL / 2 - 0.09)]} rotation={[0, steer, 0]}>
        <M g={cyl(0.045, 0.045, 0.012, 24)} m={st} p={[0, 0.214, 0]} />
        {[-1, 1].map((k) => <M key={k} g={rb(0.006, 0.13, 0.05, 0.002)} m={st} p={[k * 0.026, 0.145, 0.018]} r={[0.25, 0, 0]} />)}
        <group position={[0, 0.095, 0.035]} rotation={[-roll / 0.095, 0, 0]}><M g={cyl(0.095, 0.095, 0.036, 36)} m={rub} r={[0, 0, Math.PI / 2]} /><M g={cyl(0.062, 0.062, 0.039, 24)} m={S("#C2C8D0", 0.4, 0.7)} r={[0, 0, Math.PI / 2]} />{[0, 1, 2, 3, 4].map((i) => <M key={i} g={cyl(0.008, 0.008, 0.042, 10)} m={rub} r={[0, 0, Math.PI / 2]} p={[0, 0.04 * Math.cos(i * 1.2566), 0.04 * Math.sin(i * 1.2566)]} />)}</group>
      </group>))}
      {/* the load on the shelf: a cable coil, sandbags, apple boxes */}
      <M g={G.coil} m={S("#17181C", 0.55)} p={[-0.4, 0.292, 0.2]} />{/* folded quilted moving blankets */}{[0, 1, 2, 3].map((i) => <group key={i} position={[0.03 + 0.008 * (i % 2), 0.315 + i * 0.056, 0.25]} rotation={[0, [0.03, -0.05, 0.07, -0.02][i], 0]}><M g={rb(0.36, 0.052, 0.3, 0.024)} m={T("rough_linen", 0.16, { color: i % 2 ? "#8C99A8" : "#24508C", rough: 0.95, ns: 1.6 })} /><M g={memo("c49hem", () => boxes([[0, 0, 0.1505, 0.35, 0.006, 0.004]], 0.001))} m={S("#0E1D36", 0.9)} /></group>)}
      {[0, 1].map((i) => <AppleBox key={i} p={[0.42, 0.292 + i * 0.203, 0.24]} ry={i * 0.12} />)}
      {/* the cradle: two sawn timbers, the reel's flanges stand in their curve */}
      {[-1, 1].map((s) => <M key={"r" + s} g={memo("c49rub", () => { const r = R + 0.034, ph = Math.acos(0.62 / (R + 0.017)), q = new THREE.Shape(); q.absarc(0, 0.0865 + R, r, Math.PI + ph, 2 * Math.PI - ph, false); q.absarc(0, 0.0865 + R, r - 0.022, 2 * Math.PI - ph, Math.PI + ph, true); q.closePath(); const g = new THREE.ExtrudeGeometry(q, { depth: 0.064, curveSegments: 60, bevelEnabled: false }); g.translate(0, 0, -0.032); return g; })} m={S("#15171B", 0.8)} p={[0, DECK, s * (HW + 0.012)]} />)}
      {[-1, 1].map((s) => <M key={s} g={cradleG()} m={T("rough_wood", 0.9, { color: "#E2C79C", env: 0.5 })} p={[0, DECK, s * (HW + 0.012)]} />)}
      {[-0.52, 0.52].map((x) => <M key={x} g={rb(0.07, 0.07, 0.24, 0.004)} m={T("rough_wood", 0.9, { color: "#D3B486" })} p={[x, DECK + 0.05, 0]} />)}
      <group position={[0, DECK + 0.07 + R + 0.0165, 0]}><HalfReel /></group>
      <Blob p={[0, 0.012, 0]} w={CW * 1.35} d={CL * 1.45} k={0.5} />
    </group>
  );
};
const boxPr = () => canvasTex("c49_apple", 1024, 416, (c, w, h) => { c.fillStyle = "#D9B27C"; c.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(110,70,30,${0.05 + 0.12 * rnd(i)})`; c.fillRect(0, rnd(i * 3) * h, w, 1 + 2 * rnd(i * 5)); } c.fillStyle = "#3A2A1A"; c.beginPath(); c.roundRect(w / 2 - 190, 66, 380, 96, 48); c.fill(); say(c, "GRIP", w / 2, 330, 150, { w: 900, color: "#8E1F1B", track: 14 }); });
export const AppleBox = ({ p, ry = 0, r = [0, 0, 0] }) => (
  <group position={p} rotation={[r[0], ry, r[2]]}><M g={rb(0.3, 0.2, 0.5, 0.005)} m={T("fine_grained_wood", 0.5, { color: "#E6C798" })} p={[0, 0.1, 0]} />
    <mesh position={[0, 0.1, 0.2512]}><planeGeometry args={[0.285, 0.186]} /><meshStandardMaterial map={boxPr()} roughness={0.75} /></mesh></group>);
