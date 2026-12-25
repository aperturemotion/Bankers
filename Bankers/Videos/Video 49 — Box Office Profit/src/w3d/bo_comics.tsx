// @ts-nocheck
// ★ V49 builder F — THE COMIC SHOP (window "comics"): "In 2019, Avengers: Endgame sold $2.8 billion of tickets. Deadline estimated Disney's share at $1.18 billion."
//   The film's one LIGHT place: a white, sunny comic shop. Through the gap between two racks (the ticket slot's dark) into the light; on the counter one stack of comics
//   piles up book by book under its card $2.8B TICKETS (on "$2.8 billion"), then the camera glides over while the second stack piles up under $1.18B DISNEY'S SHARE,
//   DEADLINE EST. (on "$1.18 billion."). 64 books against 27, the heights exactly 2.797 : 1.18. The film is its plain name on a hanging board: AVENGERS: ENDGAME, 2019.
//   Every comic is our own (f49_covers.ts). Out: a comic page turns across the lens; its next page is warm terracotta (the running track's colour).
import React from "react";
import * as THREE from "three";
import { WIN, wAt } from "./windows";
import { glide } from "./cameq_glide";
import { clamp01, smoother, lerp } from "./kit";
import { T, TN, S, P, B, M, box, cyl, plane, tube, mtx, inst, once, Blob, fit, canvasTex, rnd, Sun, FRedraw, FIG } from "./f49_kit";
import { Rack, Spinner, Robot, LongBox, Room, Aisle, COVM, SPM, covCell, spnCell, pageM } from "./f49_shop";
import { COVERS, drawCover } from "./f49_covers";
const O = [5000, 0, 400], W0 = WIN().comics, t0 = W0.start, END = W0.end, LEN = END - t0;
const IN = wAt("In", t0), BIL = wAt("$2.8 billion", t0), DEAD = wAt("Deadline", t0), SHARE = wAt("$1.18 billion.", t0);

// ── two stacks to scale ─────────────────────────────────────────────────────────────────────────────────────────────────────
const CT = 0.95, H1 = 0.443, H2 = (H1 * 1.18) / 2.797, N1 = 64, N2 = 27, BL = 0.26, BWd = 0.17, X1 = -0.18, X2 = 0.177;   // H1 : H2 = 2.797 : 1.18 exactly
const FL = 10, sm = (t) => { t = clamp01(t); return t * t * (3 - 2 * t); };
const BOOKS = (() => { const L = [], perm = [...Array(32)].map((_, i) => i).sort((a, b) => rnd(a * 5.1 + 2) - rnd(b * 5.1 + 2)); const add = (st, n, x, h, a, b, dir) => { for (let i = 0; i < n; i++) { const j = L.length, back = i !== n - 1 && rnd(j * 2.3 + 7) > 0.86; L.push({ st, x: x + 0.007 * (rnd(j) - 0.5), z: 0.007 * (rnd(j + 200) - 0.5) + (back ? -0.002 : 0), y: CT + (i * h) / n, th: h / n, ry: 0.075 * (rnd(j + 400) - 0.5) + (back ? Math.PI : 0), at: lerp(a, b, Math.pow(i / (n - 1), 0.94)), dir, c: perm[(j + (st ? 11 : 0)) % 32] }); } };
  add(0, N1, X1, H1, t0 + 0.055 * LEN, BIL - 6, -1); add(1, N2, X2, H2, DEAD + 2, SHARE - 8, 1); return L; })();
const _m = new THREE.Matrix4();
const bookM = (b, f) => { const p = clamp01((f - (b.at - FL)) / FL), q = 1 - p; if (f < b.at - FL) return null; const x = b.x + b.dir * 0.72 * Math.pow(q, 1.12), y = b.y + 0.30 * (1 - p * p), rz = b.dir * -0.20 * q * (0.6 + 0.4 * q); return mtx([x, y, b.z + 0.03 * q], [0.05 * q, b.ry + b.dir * 0.35 * q, rz]); };
const bodyG = () => once("cm_body", () => box(BL - 0.003, 0.88, BWd - 0.004, 0));
const topG = () => once("cm_top", () => { const g = new THREE.PlaneGeometry(BL, BWd, 1, 1).rotateX(-Math.PI / 2), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, 0.5 - p.getZ(i) / BWd, 0.5 - p.getX(i) / BL); return g; });
const botG = () => once("cm_bot", () => { const g = new THREE.PlaneGeometry(BL, BWd).rotateX(Math.PI / 2), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getY(i), 1 - u.getX(i)); return g; });   // the back cover: another of our drawings, seen from below as a book flies in
const spnG = () => once("cm_spn", () => { const g = new THREE.PlaneGeometry(BL, 1, 1, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, BWd / 2 + 0.0011 * (1 - (2 * y) ** 2) ** 0.5 - 0.0002); } g.computeVertexNormals(); return g; });
const Books = ({ f }) => {
  const O3 = once("cm_inst", () => { const n = BOOKS.length, mk = (g, m, cells) => { const q = g.clone(); if (cells) q.setAttribute("aCell", new THREE.InstancedBufferAttribute(new Float32Array(cells.flat()), 2)); const o = new THREE.InstancedMesh(q, m, n); o.frustumCulled = false; return o; }; return { body: mk(bodyG(), pageM()), top: mk(topG(), COVM(), BOOKS.map((b) => covCell(b.c))), spn: mk(spnG(), SPM(), BOOKS.map((b) => spnCell(b.c))), bot: mk(botG(), COVM(), BOOKS.map((b) => covCell((b.c + 13) % 32))) }; });
  const hide = mtx([0, -50, 0], [0, 0, 0], 0.0001); BOOKS.forEach((b, i) => { const m = bookM(b, f); if (!m) { for (const k of ["body", "top", "spn", "bot"]) O3[k].setMatrixAt(i, hide); return; } O3.body.setMatrixAt(i, _m.copy(m).multiply(mtx([0, b.th / 2, 0], [0, 0, 0], [1, b.th, 1]))); O3.top.setMatrixAt(i, _m.copy(m).multiply(mtx([0, b.th - 0.0002, 0]))); O3.bot.setMatrixAt(i, _m.copy(m).multiply(mtx([0, 0.0002, 0]))); O3.spn.setMatrixAt(i, _m.copy(m).multiply(mtx([0, b.th / 2, 0], [0, 0, 0], [1, b.th * 0.985, 1]))); });
  for (const k of ["body", "top", "spn", "bot"]) O3[k].instanceMatrix.needsUpdate = true;
  return (<><primitive object={O3.body} /><primitive object={O3.top} /><primitive object={O3.bot} /><primitive object={O3.spn} /></>);
};
// ── the cards: white stock, navy Figtree, a comic halftone corner ──────────────────────────────────────────────────────────────────
const NAVY = "#0F1F46", card = (key, w, h, acc, acc2, lines) => canvasTex("cm_card" + key, 2048, Math.round((2048 * h) / w), (c, W, H) => { const K = W / w; c.fillStyle = "#FFFFFF"; c.fillRect(0, 0, W, H);
  c.save(); c.fillStyle = acc2; for (let j = 0; j < 26; j++) for (let i = 0; i < 40; i++) { const x = W - i * 30 - (j % 2) * 15, y = H - j * 26, d = Math.hypot((W - x) / (W * 0.34), (H - y) / (H * 0.62)); const r = 14 * (1 - d); if (r > 1.5) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } } for (let j = 0; j < 20; j++) for (let i = 0; i < 30; i++) { const x = i * 30 + (j % 2) * 15, y = j * 26, d = Math.hypot(x / (W * 0.22), y / (H * 0.42)), r = 14 * (1 - d); if (r > 1.5) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } } c.restore();
  const F = lines.map(([s, base, cap]) => { let px = (cap / 0.7) * K; c.font = `800 ${px}px ${FIG}`; const m = c.measureText(s).width; if (m > W * 0.945) px = (px * W * 0.945) / m; return px; });
  lines.forEach(([s, base], i) => { c.lineJoin = "round"; c.font = `800 ${F[i]}px ${FIG}`; c.textAlign = "center"; c.textBaseline = "alphabetic"; c.strokeStyle = "#FFFFFF"; c.lineWidth = F[i] * 0.16; c.strokeText(s, W / 2, base * K); });   // a clean halo in the halftone
  c.strokeStyle = acc; c.lineWidth = 0.0066 * K; c.strokeRect(0.0045 * K, 0.0045 * K, W - 0.009 * K, H - 0.009 * K);
  lines.forEach(([s, base, , color], i) => fit(c, s, W / 2, base * K, F[i], W, { color: color || NAVY })); });
const C1 = [0.35, 0.169], C2 = [0.382, 0.215];
const cardT = { a: () => card("a", ...C1, "#D8232E", "#FFC21F", [["$2.8B", 0.1025, 0.079], ["TICKETS", 0.1495, 0.034]]), b: () => card("b", ...C2, "#1C63C8", "#7FD0F5", [["$1.18B", 0.1015, 0.078], ["DISNEY'S SHARE", 0.1475, 0.0308], ["DEADLINE EST.", 0.1935, 0.0308]]) };
/** a folded tent card dropped from above, landing on `land`, a small rock as it settles */
const Tent = ({ k, size: [w, h], x, y, land, f, acc }) => { const DR = 9, a = land - DR; if (f < a) return null; const t = clamp01((f - a) / DR), q = 0.42 * (1 - t * t), s = f - land, rk = s > 0 ? 0.035 * Math.exp(-s / 5) * Math.sin(s * 0.9) : 0, L = 0.13; return (
  <group position={[x, y + q, 0.012]} rotation={[rk + 0.10 * (1 - t), 0.02, 0]}>
    <group position={[0, h * Math.cos(L), 0]}><group rotation={[-L, 0, 0]}><B p={[0, -h / 2, 0]} s={[w, h, 0.0022]} m={S("#FFFFFF", 0.7)} b={0.0008} /><M g={plane(w - 0.002, h - 0.002)} m={P("card" + k, cardT[k](), 0.85, { envMapIntensity: 0.12, color: "#DADADA" })} p={[0, -h / 2, 0.0014]} /></group><group rotation={[L, 0, 0]}><B p={[0, -h / 2, -0.0024]} s={[w, h, 0.0022]} m={S("#EDEFF4", 0.75)} b={0.0008} /></group></group>
  </group>); };
// ── the hanging board: the film by its plain name ──
const Board = ({ p }) => { const w = 0.66, h = 0.212; const t = canvasTex("cm_board", 2560, Math.round((2560 * h) / w), (c, W, H) => { const K = W / w; c.fillStyle = "#12275C"; c.fillRect(0, 0, W, H); c.strokeStyle = "#FFFFFF"; c.lineWidth = 0.003 * K; c.strokeRect(0.011 * K, 0.011 * K, W - 0.022 * K, H - 0.022 * K); fit(c, "AVENGERS: ENDGAME", W / 2, 0.082 * K, (0.048 / 0.7) * K, 0.60 * K, { color: "#FFFFFF" }); fit(c, "2019", W / 2, 0.178 * K, (0.074 / 0.7) * K, 0.6 * K, { color: "#FFD23B", track: 0.02 }); });
  return (<group position={p}><B p={[0, 0, -0.012]} s={[w + 0.03, h + 0.03, 0.022]} m={T("white_oak_veneer", 0.9, { color: "#FFE3BE", rough: 0.8 })} b={0.006} /><M g={plane(w, h)} m={P("board", t, 0.8, { envMapIntensity: 0.1, color: "#D2D2D2" })} p={[0, 0, 0.0045]} />
    {[-1, 1].map((s) => <group key={s} position={[s * 0.27, h / 2 + 0.015, -0.012]}><M g={once("cm_eye", () => new THREE.TorusGeometry(0.008, 0.002, 10, 24))} m={S("#C9CFD8", 0.3, 1)} p={[0, 0.006, 0]} /><primitive object={inst("cm_chain" + s, once("cm_link", () => new THREE.TorusGeometry(0.0075, 0.0017, 8, 18).scale(0.72, 1.25, 1)), S("#C9CFD8", 0.3, 1), [...Array(66)].map((_, i) => mtx([0, 0.02 + i * 0.0152, 0], [0, i % 2 ? Math.PI / 2 : 0, 0])))} /></group>)}</group>); };

const Counter = () => (<group>
  <B p={[0, CT - 0.02, 0]} s={[2.5, 0.04, 0.78]} m={T("white_oak_veneer", 1.0, { color: "#FFE2B8", rough: 0.75, env: 0.55, gain: 1.5 })} b={0.008} /><B p={[0, (CT - 0.04) / 2, 0.0]} s={[2.4, CT - 0.04, 0.68]} m={T("white_planks_clean", 0.9, { color: "#EAF1F6", env: 0.5 })} b={0.006} /><B p={[0, 0.06, 0.345]} s={[2.42, 0.12, 0.02]} m={S("#C8322E", 0.5)} b={0.004} />
  <Robot p={[-0.002, CT, -0.21]} h={0.15} c="#D8323A" c2="#FFD23B" ry={0.12} /><Blob p={[0.006, CT + 0.002, -0.205]} w={0.17} d={0.13} k={0.5} />
  {/* a mug of pencils */}
  <group position={[0.52, CT, -0.16]}><M g={once("cm_mug", () => new THREE.LatheGeometry([[0, 0.004], [0.036, 0.004], [0.04, 0.01], [0.04, 0.095], [0.036, 0.095], [0.035, 0.02], [0, 0.018]].map((q) => new THREE.Vector2(...q)), 40))} m={S("#2F9A8A", 0.3)} />{["#FFC21F", "#D8323A", "#1C63C8", "#FFC21F", "#7A4AB0"].map((c, i) => <M key={i} g={cyl(0.0037, 0.0037, 0.16, 6)} m={S(c, 0.4)} p={[0.02 * Math.cos(i * 1.3), 0.105, 0.02 * Math.sin(i * 1.3)]} r={[0.16 * Math.sin(i * 1.3), 0, -0.16 * Math.cos(i * 1.3)]} />)}</group><Blob p={[0.53, CT + 0.002, -0.15]} w={0.14} d={0.14} k={0.5} />
</group>);
/** each pile's contact shadow arrives with its first book and widens as the pile grows */
const PileShade = ({ f }) => [[0, N1, X1, 0.0018], [1, N2, X2, 0.0022]].map(([st, n, x, y]) => { const L = BOOKS.filter((b) => b.st === st), a = L[0].at, z = L[L.length - 1].at; if (f < a) return null; const t = Math.sqrt(clamp01((f - a) / (z - a))); return <Blob key={st} p={[x + 0.02 * t, CT + y, 0.005]} w={lerp(0.29, 0.40, t)} d={lerp(0.195, 0.30, t)} k={0.55} sq />; });
const Shop = ({ f }) => (<group>
  <Room /><Counter /><Aisle />
  <Rack k="bk" p={[0.92, 0, -2.18]} cols={9} rows={6} seed={11} y0={0.36} />
  <Spinner p={[0.60, 0, -1.28]} f={f} />
  {/* the long-box table under the window */}
  <B p={[-0.92, 0.60, -1.62]} s={[1.56, 0.04, 0.84]} m={T("white_oak_veneer", 1.0, { color: "#FFE2B8", gain: 1.4 })} b={0.006} />{[-1, 1].flatMap((s) => [-1, 1].map((q) => <B key={s + "" + q} p={[-0.92 + s * 0.72, 0.29, -1.62 + q * 0.36]} s={[0.05, 0.58, 0.05]} m={T("white_oak_veneer", 1.0, { color: "#FFE2B8", gain: 1.4 })} b={0.004} />))}
  {["A – C", "D – F", "G – K", "L – P", "R – S", "T – Z"].map((l, i) => <LongBox key={l} k={i + 1} label={l} p={[-1.56 + i * 0.225 + 0.03, 0.622, -1.6]} ry={0.02 * (rnd(i) - 0.5)} />)}
  {[[-1.38, "#1C63C8", "#FFD23B", 0.2, 0.3], [-1.02, "#2F9A5A", "#FFFFFF", 0.17, -0.1], [-0.70, "#F2B01F", "#E0322E", 0.22, 0.1], [-0.34, "#D8323A", "#FFD23B", 0.18, -0.25]].map(([x, c, c2, h, r]) => <Robot key={x} p={[x, 1.03, -2.30]} h={h} c={c} c2={c2} ry={r} />)}
</group>);

// ── the page that turns across the lens ─────────────────────────────────────────────────────────────────────────────────────────
const PG0 = END - Math.round(0.048 * LEN), PG1 = END - 1, PD = 0.42;   // the sweep: ≈ 13 f, full a frame before the cut
const pageArt = () => canvasTex("cm_pageart", 1024, 1584, (c, W, H) => { c.fillStyle = "#FFFDF6"; c.fillRect(0, 0, W, H); [[18, 40, 40, 460, 700], [4, 524, 40, 460, 700], [14, 40, 784, 300, 760], [24, 364, 784, 620, 760]].forEach(([i, x, y, w, h]) => { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); const s = Math.max(w / 512, h / 560), q = 792 * s; drawCover(c, i, x + (w - 512 * s) / 2, y - 200 * s, 512 * s, q); c.restore(); c.strokeStyle = "#14161F"; c.lineWidth = 9; c.strokeRect(x, y, w, h); }); });
const terra = () => canvasTex("cm_terra", 1024, 1584, (c, W, H) => { c.fillStyle = "#B64A2C"; c.fillRect(0, 0, W, H); for (let j = 0; j < 80; j++) for (let i = 0; i < 46; i++) { const x = i * 23 + (j % 2) * 11.5, y = j * 20, r = 7.4 * Math.max(0, (y / H - 0.25)) ; if (r > 0.8) { c.fillStyle = "#A03C20"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } } });
const DRIFT = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];   // the engine's idle drift (cameq_glide.ts), so the page rides the true lens
const poseAt = (f) => { const L = once("cm_shots", () => ST.shots()), s = L.find((q) => q.b === f && !q.cut) || L[L.length - 1], d = DRIFT(f); return { pos: s.pos.map((v, i) => v + d[i]), target: s.target }; };
const PageTurn = ({ f }) => {
  if (f < PG0) return null; const k = poseAt(f), t = clamp01((f - PG0) / (PG1 - PG0)), e = 0.35 * t + 0.65 * sm(t), R = 0.017, xf = lerp(0.115, -0.10, e), X0 = 0.13, Wp = 0.30, Hp = 0.34;
  const g = once("cm_pg", () => new THREE.PlaneGeometry(Wp, Hp, 120, 1)), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const col = i % 121, s = (col / 120) * Wp, y = i < 121 ? Hp / 2 : -Hp / 2, flat = X0 - xf; let x, z; if (s <= flat) { x = X0 - s; z = 0; } else { const a = (s - flat) / R; if (a < Math.PI * 0.94) { x = xf - R * Math.sin(a); z = R * (1 - Math.cos(a)); } else { const r = s - flat - R * Math.PI * 0.94, a0 = Math.PI * 0.94; x = xf - R * Math.sin(a0) + r * Math.cos(Math.PI - a0); z = R * (1 - Math.cos(a0)) + r * Math.sin(Math.PI - a0) * 0.9; } } p.setXYZ(i, x, y, z); g.attributes.uv.setXY(i, 1 - s / Wp, y / Hp + 0.5); }
  p.needsUpdate = true; g.attributes.uv.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere();
  const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(...k.pos), new THREE.Vector3(...k.target), new THREE.Vector3(0, 1, 0))), c = new THREE.Vector3(0, 0, -PD).applyQuaternion(q).add(new THREE.Vector3(...k.pos)).sub(new THREE.Vector3(...O));
  const m = (key, tex, side) => once("cm_pm" + key, () => new THREE.MeshStandardMaterial({ map: tex(), side, roughness: 0.85, envMapIntensity: 0.15, color: "#D8D8D8" }));
  return (<group position={c.toArray()} quaternion={q.toArray()}><mesh geometry={g} material={m("t", terra, THREE.BackSide)} userData={{ noShadow: true }} frustumCulled={false} /><mesh geometry={g} material={m("a", pageArt, THREE.FrontSide)} userData={{ noShadow: true }} frustumCulled={false} /></group>);
};
const Scene = ({ f }) => { const lit = f > W0.start && f <= W0.end; return (<group><FRedraw />
  {lit && <Sun p={[-2.9, 5.0, 2.75]} t={[0, 1.0, 0]} i={3.0} c="#FFF1DA" box={2.9} map={4096} nb={0.003} far={14} />}
  {lit && <hemisphereLight args={["#FFFFFF", "#F2DFC4", 0.95]} />}
  <Shop f={f} /><PileShade f={f} /><Books f={f} />
  <Board p={[0.0, 1.716, -0.15]} />
  <Tent k="a" size={C1} x={X1} y={CT + H1 + 0.0004} land={BIL + 1} f={f} /><Tent k="b" size={C2} x={X2} y={CT + H2 + 0.0004} land={SHARE + 1} f={f} />
  <PageTurn f={f} />
</group>); };
// ── one glide: through the gap → beside the first stack as it rises → over to the second → both whole ──────────────────────────────────
const w = (x, y, z) => [O[0] + x, O[1] + y, O[2] + z];
const KEYS = [
  { pos: w(0.0, 1.33, 3.08), target: w(0.0, 1.27, 0), fov: 50 },
  { pos: w(0.012, 1.28, 2.58), target: w(-0.06, 1.21, 0), fov: 46 },
  { pos: w(-0.46, 1.10, 1.98), target: w(-0.07, 1.19, 0), fov: 39 },
  { pos: w(-0.30, 1.46, 2.10), target: w(-0.04, 1.27, 0), fov: 35.5 },
  { pos: w(0.17, 1.37, 2.34), target: w(0.002, 1.236, 0), fov: 34 },
  { pos: w(0.50, 1.31, 2.24), target: w(0.008, 1.232, 0), fov: 34 },
];
export const ST = { id: "comics", origin: O, from: W0.start - 8, to: W0.end + 8, light: { target: [0, 1, 0], shadowBox: 3, keyI: 0.0, fillI: 0.55, rimI: 0.4, rim: [4, 5, -3] },
  shots: () => glide(KEYS, { a: W0.start, e: W0.end + 8, settle: { k: 4, f: SHARE - 6 }, v0: 1.0, ramp: [0.06, 0.94], report: true }),
  Scene, sfx: () => [
    { s: "n49_book1", at: Math.round(lerp(IN, BIL, 0.35)), dur: 12, vol: 0.386 }, { s: "n49_book3", at: BIL + 1, dur: 14, vol: 0.496 },   // books land; the first card lands on the pile
    { s: "n49_book2", at: SHARE + 1, dur: 13, vol: 0.525 }, { s: "n49_page", at: PG0 - 2, dur: 30, vol: 0.365 },                           // the second card; the page turns
  ] };
