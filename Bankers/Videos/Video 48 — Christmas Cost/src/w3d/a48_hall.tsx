// @ts-nocheck
// ★ V48 builder A — THE DEPARTURES HALL (depart), built in its own units (≈ metres) and placed at HALL with scale HALL.k at the end of the main street.
//   The board's face is z = 0, the glazed front z = 36 (+z looks back at the town), 30 wide, 14 high. In it: the hung split-flap board (DEPARTURES;
//   HOLIDAY → AIRFARE, then +29.7%), check-in desks, belts with bags, rope lanes full of parked luggage and trolleys, clad pillars wound with
//   lit fir, garlands and stars from the oak beams, light strips, the big tree with presents, tall windows on the snowy apron.
//   (No figures: the approved people models are not on this machine; the luggage stands for the queue.)
import React, { useMemo } from "react";
import * as THREE from "three";
import { rnd } from "./kit";
import { canvasTex, mats48, built, frame, B48, rb, Lm, fir, sprigGeo, sprigMat, mesh, slab, glows, garland, swag, bow, gift, papers, txt, FIG } from "./a48_kit";
import { HALL } from "./a48_town";
import { Travelers, taken, OWN } from "./a48_people";
import { T48, path48 } from "./a48_cam";

const TR = "#E3E8EF", STEEL = "#8995A5";
// ── the split-flap board ────────────────────────────────────────────────────────────────────────────────────────────────────
export const BOARD = { y: 8.9, w: 9.5, h: 5.7 };
const CH = 1.72, GAP = 0.05;                                                   // card height, gap between cards
const COLS1 = Array(7).fill(1.24), COLS2 = [1.24, 1.24, 1.24, 0.62, 1.24, 1.66];
const cells = (cols, y) => { const t = cols.reduce((a, b) => a + b, 0); let x = -t / 2; return cols.map((w) => { const c = { x: x + w / 2, y, w: w - GAP }; x += w; return c; }); };
const R1 = cells(COLS1, 9.33), R2 = cells(COLS2, 7.42);
// card atlas: 8 × 4, each cell 512 × 512 (a card is drawn to its own width in the middle)
const GL = [..."HOLIDAYRFE+297%.KMTSNBCG "], ACOL = 8, AROW = 4, AC = 512;
const atlas = () => canvasTex("a48_flaps", AC * ACOL, AC * AROW, (c, W, H) => {
  c.fillStyle = "#141A24"; c.fillRect(0, 0, W, H);
  GL.forEach((g, i) => { const x = (i % ACOL) * AC, y = Math.floor(i / ACOL) * AC; const gr = c.createLinearGradient(0, y, 0, y + AC); gr.addColorStop(0, "#1D2531"); gr.addColorStop(0.49, "#161C27"); gr.addColorStop(0.5, "#1B222E"); gr.addColorStop(1, "#121721"); c.fillStyle = gr; c.fillRect(x, y, AC, AC);
    for (let k = 0; k < 240; k++) { c.fillStyle = `rgba(190,205,230,${0.012 + 0.025 * rnd(k + i * 300)})`; c.fillRect(x + rnd(k * 3 + i) * AC, y + rnd(k * 5 + i) * AC, 2 + 26 * rnd(k * 7), 1.5); }
    if (g === " ") return; const num = "+297%.".includes(g); c.save(); c.beginPath(); c.rect(x, y, AC, AC); c.clip(); c.translate(x + AC / 2, 0); let px = 540; c.font = `800 ${px}px ${FIG}`; const mw = g === "%" ? 470 : 350, w = c.measureText(g).width; c.scale(Math.min(1, mw / w), 1); txt(c, g, 0, y + AC / 2 + px * 0.35, px, { w: 800, color: num ? "#FFB732" : "#F8F4E8" }); c.restore(); });
});
const _qg = {};
/** half a card: the half's own rectangle (from the axis up or down), printed with that half of glyph g; flip = drawn for the falling card's back */
const half = (w, g, top) => (_qg[[w, g, top]] ??= (() => {
  const h = CH / 2 - 0.008, q = new THREE.PlaneGeometry(w, h); q.translate(0, top ? h / 2 + 0.008 : -h / 2 - 0.008, 0);
  const i = Math.max(0, GL.indexOf(g)), cx = (i % ACOL) + 0.5, cy = Math.floor(i / ACOL), uw = (w / CH) / 2, uv = q.attributes.uv; for (let k = 0; k < 4; k++) { const u = uv.getX(k) - 0.5, v = uv.getY(k), vv = top ? 0.5 + v * 0.496 : 0.004 + v * 0.496; uv.setXY(k, (cx + u * 2 * uw) / ACOL, 1 - (cy + 1 - vv) / AROW); }
  return q;
})());
/** the flip programme: each cell steps through its characters, one card every STEP frames, its last card lying at its landing frame */
const STEP = 3;
const programme = () => { const t = T48();
  const mk = (from, to, L0, dl, n) => [...to].map((ch, i) => { const land = L0 + i * dl, seq = [from[i] ?? " "]; for (let k = 1; k < n; k++) seq.push("KMTSNBCGLYD"[Math.floor(rnd(i * 17 + k * 5 + to.length) * 11)]); seq.push(ch); return { land, seq }; });
  const b = mk("      ", "+29.7%", t.main - 3, 0.8, 5); b[3].seq = b[3].seq.map((x, k) => (k === b[3].seq.length - 1 ? "." : " "));
  return [...mk("HOLIDAY", "AIRFARE", t.main - 11, 0.8, 4).map((c, i) => ({ ...c, ...R1[i] })), ...b.map((c, i) => ({ ...c, ...R2[i] }))]; };
export const flipSpan = () => { const P = programme(); return { a: Math.min(...P.map((c) => c.land - (c.seq.length - 1) * STEP)), b: Math.max(...P.map((c) => c.land)) }; };
const Board = ({ f }) => {
  const P = useMemo(programme, []);
  const M = useMemo(() => { const t = atlas(); return new THREE.MeshStandardMaterial({ map: t, emissive: "#FFFFFF", emissiveMap: t, emissiveIntensity: 0.62, roughness: 0.55, metalness: 0.05 }); }, []);
  return <group>{P.map((c, i) => { const n = c.seq.length - 1, u = Math.max(0, Math.min(n, (f - (c.land - n * STEP)) / STEP)), k = Math.min(n, Math.floor(u)), v = u - k, cur = c.seq[k], nxt = c.seq[Math.min(n, k + 1)], a = v * v * (1.6 - 0.6 * v) * Math.PI;   // the card falls (gravity: slow, then fast)
    return <group key={i} position={[c.x, c.y, 0.07]}>
      <mesh geometry={half(c.w, v > 0 ? nxt : cur, true)} material={M} /><mesh geometry={half(c.w, cur, false)} material={M} />
      {v > 0 && a < Math.PI / 2 && <mesh geometry={half(c.w, cur, true)} material={M} position={[0, 0, 0.02]} rotation={[a, 0, 0]} />}
      {v > 0 && a >= Math.PI / 2 && <mesh geometry={half(c.w, nxt, false)} material={M} position={[0, 0, 0.02]} rotation={[a - Math.PI, 0, 0]} />}
    </group>; })}</group>;
};
const headTex = () => canvasTex("a48_boardhead", 3072, 384, (c, w, h) => {
  c.fillStyle = "#0F4C97"; c.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(255,255,255,${0.02 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h, 120 * rnd(i * 7), 2); }
  txt(c, "DEPARTURES", w / 2 + 130, h * 0.5 + 84, 240, { w: 800, color: "#FFFFFF", track: 22 });
  c.save(); c.translate(560, h / 2); c.rotate(-0.5); c.fillStyle = "#FFFFFF"; c.beginPath(); c.ellipse(0, 0, 118, 15, 0, 0, 7); c.fill(); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(26, 0); c.lineTo(-34, s * 100); c.lineTo(-62, s * 100); c.lineTo(-22, 0); c.fill(); c.beginPath(); c.moveTo(-82, 0); c.lineTo(-112, s * 42); c.lineTo(-130, s * 42); c.lineTo(-112, 0); c.fill(); } c.restore();
});
const signTex = (word, bg = "#0F4C97") => canvasTex("a48_sign_" + word, 2048, 384, (c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); let px = 230; c.font = `800 ${px}px ${FIG}`; px = Math.min(px, (px * (w - 260)) / c.measureText(word).width); txt(c, word, w / 2, h / 2 + px * 0.35, px, { w: 800, color: "#FFFFFF", track: 8 }); });
const SIGNS = ["CHECK-IN", "BAG DROP", "DEPARTURES", "GATES"];

// ── luggage ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const LC = ["#1F4478", "#A8232D", "#20262F", "#5E7488", "#2B5A40", "#C49A4A", "#7C2F45", "#3B6FA8", "#D8DCE2"];
const suitcase = (m, p, ry, h, c, up = true, ext = 0.42) => frame(m, p, ry, 1, () => {   // hard shell: ribs, corner bumpers, four wheels, telescopic handle, a paper bag tag
  const w = h * 0.66, d = h * 0.38, y = 0.09 + h / 2; rb(m, "car", [0, y, 0], [w, h, d], c, { rad: 0.06, seg: 3 });
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) B48(m, "car", [(i - 2.5) * w * 0.145, y, s * (d / 2 + 0.004)], [w * 0.06, h * 0.84, 0.022], c);
  B48(m, "rubber", [0, y, 0], [w + 0.012, h + 0.012, 0.02], "#1A1E25"); for (const x of [-1, 1]) for (const z of [-1, 1]) m.cyl("rubber", [x * w * 0.38, 0.045, z * d * 0.33], 0.045, 0.04, "#14171C", { r: [0, 0, Math.PI / 2], seg: 10 });
  if (up) { for (const x of [-1, 1]) m.cyl("metal", [x * w * 0.24, 0.09 + h + ext / 2 - 0.01, -d * 0.3], 0.011, ext, "#C5CCD6", { seg: 6 }); rb(m, "rubber", [0, 0.09 + h + ext, -d * 0.3], [w * 0.56, 0.045, 0.045], "#1A1E25", { rad: 0.015, seg: 1 }); }
  B48(m, "paint", [w * 0.18, 0.09 + h - 0.1, d / 2 + 0.03], [0.05, 0.2, 0.004], "#F2F0EA"); rb(m, "rubber", [0, 0.09 + h + 0.03, 0.02], [w * 0.3, 0.03, 0.04], "#1A1E25", { rad: 0.012, seg: 1 });
});
const bagGift = (m, p, ry, c) => frame(m, p, ry, 1, () => { rb(m, "p_" + c, [0, 0.26, 0], [0.42, 0.52, 0.2], "#FFFFFF", { rad: 0.006 }); for (const z of [-1, 1]) m.add("rubber", new THREE.TorusGeometry(0.075, 0.008, 6, 14, Math.PI), Lm([0, 0.52, z * 0.09]), "#C9A050"); for (let i = 0; i < 5; i++) m.add("satin", new THREE.ConeGeometry(0.07, 0.18, 5), Lm([-0.14 + i * 0.07, 0.55, 0.02 * (i % 2)], [1, 1, 0.6], [0.2 * (i % 3 - 1), i, 0]), "#F4F0E8"); });
const trolley = (m, p, ry, k) => frame(m, p, ry, 1, () => {
  B48(m, "metal", [0, 0.2, 0], [0.62, 0.04, 1.05], "#B9C2CE"); for (const x of [-1, 1]) { m.cyl("metal", [x * 0.29, 0.65, -0.5], 0.018, 0.95, "#C9D1DC", { seg: 8 }); for (const z of [-0.42, 0.42]) m.cyl("rubber", [x * 0.26, 0.09, z], 0.09, 0.05, "#14171C", { r: [0, 0, Math.PI / 2], seg: 12 }); } m.cyl("rubber", [0, 1.12, -0.5], 0.026, 0.64, "#1D4078", { r: [0, 0, Math.PI / 2], seg: 10 }); B48(m, "metal", [0, 0.62, -0.5], [0.58, 0.02, 0.02], "#C9D1DC"); B48(m, "metal", [0, 0.85, -0.5], [0.58, 0.02, 0.02], "#C9D1DC");
  m.pushR([0, 0.24 + 0.17, 0], [Math.PI / 2, 0, 0]); m.pop(); rb(m, "car", [0, 0.39, 0.02], [0.6, 0.32, 0.86], LC[k % 9], { rad: 0.05, seg: 3 }); rb(m, "car", [0.02, 0.68, -0.02], [0.52, 0.25, 0.7], LC[(k + 4) % 9], { rad: 0.05, seg: 3 }); gift(m, [0, 0.81, 0.05], [0.36, 0.24, 0.36], 0.3, ["stripe", "stars", "dots", "flakes"][k % 4], ["#1F5A3E", "#A81F2A", "#1D4078", "#D9DEE6"][k % 4], { bw: 0.04, bs: 0.12 });
});

let _g = null;
const hallGroup = () => {
  if (_g) return _g;
  const root = new THREE.Group(), W = [], S = [], G = [], extra = { ...papers() };
  for (const s of SIGNS) extra["s_" + s] = new THREE.MeshBasicMaterial({ map: signTex(s), color: "#E6EAF0", toneMapped: false, vertexColors: true, fog: false }); extra.s_head = new THREE.MeshBasicMaterial({ map: headTex(), color: "#EEF1F5", toneMapped: false, vertexColors: true });
  root.add(built((m) => {
    const X = 15, H = 14, Z0 = -7, Z1 = 36;
    // floor: terrazzo bays with brass strips, entrance matting; the forecourt outside with a canopy
    B48(m, "terrazzo", [0, -0.06, (Z0 + Z1) / 2], [2 * X, 0.12, Z1 - Z0], "#D8DCE2"); for (let z = -4; z < 36; z += 4) B48(m, "gold", [0, 0.004, z], [2 * X, 0.008, 0.04], "#B99252"); for (let x = -12; x <= 12; x += 4) B48(m, "gold", [x, 0.005, 14.5], [0.04, 0.008, 43], "#B99252"); B48(m, "rug", [0, 0.012, 32.6], [9, 0.024, 5], "#3A4350");
    B48(m, "road", [0, -0.62, 39.1], [44, 1.28, 6.2], "#FFFFFF"); B48(m, "stone", [0, -0.5, 42.3], [44, 1.14, 0.35], "#AEB6C1"); for (const s of [-1, 1]) B48(m, "snow", [s * 19.4, -0.6, 14], [8.4, 1.26, 46], "#FFFFFF"); B48(m, "snow", [0, -0.6, -12.4], [48, 1.26, 10.4], "#FFFFFF");   // the kerbed forecourt, the banked snow round the building
    // ceiling: panels between oak beams, light strips running to the board
    B48(m, "ceil", [0, H + 0.1, (Z0 + Z1) / 2], [2 * X, 0.2, Z1 - Z0], "#C9D2DE"); for (let z = -5; z < 36; z += 4.5) { rb(m, "oak", [0, H - 0.4, z], [2 * X, 0.8, 0.42], "#C9A47C", { rad: 0.03 }); for (const x of [-7.4, -2.5, 2.5, 7.4]) { if (z < 31) m.box("lampFar", [x, H - 0.05, z + 2.25], [0.5, 0.08, 3.4], "#FFE9C8"); if (z < 31) for (const s of [-1, 1]) B48(m, "metal", [x + s * 0.29, H - 0.06, z + 2.25], [0.07, 0.14, 3.5], STEEL); } }
    // back wall: clad base, tall windows between mullions on the snowy apron; side walls likewise
    B48(m, "marble", [0, 1.6, Z0 - 0.1], [2 * X, 3.2, 0.3], "#B9C6D8"); B48(m, "oak", [0, H - 0.9, Z0 - 0.1], [2 * X, 1.8, 0.3], "#C9A47C"); for (let i = 0; i <= 10; i++) rb(m, "plate", [-X + i * 3, 7.6, Z0 - 0.1], [0.24, 9.6, 0.42], "#DDE4EC", { rad: 0.02 }); for (const y of [3.3, 6.2, 9.2, 12]) rb(m, "plate", [0, y, Z0 - 0.1], [2 * X, 0.16, 0.36], "#DDE4EC", { rad: 0.02 }); G.push([slab(2 * X, 0.4, 0.16, 3, 60, 4, 0.4), Lm([0, 3.36, Z0 - 0.42])]);
    for (const s of [-1, 1]) { B48(m, "marble", [s * X, 1.6, (Z0 + Z1) / 2], [0.3, 3.2, Z1 - Z0], "#B9C6D8"); B48(m, "oak", [s * X, H - 0.9, (Z0 + Z1) / 2], [0.3, 1.8, Z1 - Z0], "#C9A47C"); for (let z = Z0; z <= Z1; z += 3.07) rb(m, "plate", [s * X, 7.6, z], [0.4, 9.6, 0.24], "#DDE4EC", { rad: 0.02 }); for (const y of [6.2, 9.2]) B48(m, "plate", [s * X, y, (Z0 + Z1) / 2], [0.3, 0.16, Z1 - Z0], "#DDE4EC"); }
    // the glazed front, seen from the town: portal frames, mullions, fascia, canopy with snow, doors, letters
    for (const x of [-15, -9.6, -4.2, 4.2, 9.6, 15]) rb(m, "plate", [x, H / 2, Z1], [0.7, H, 0.8], "#D5DCE6", { rad: 0.04 }); for (const s of [-1, 1]) for (const x of [6, 7.8, 11.4, 13.2]) rb(m, "plate", [s * x, 6.8, Z1], [0.14, 11, 0.26], "#C6CFDB", { rad: 0.02 }); for (const s of [-1, 1]) for (const y of [5.6, 8.6]) B48(m, "plate", [s * 9.6, y, Z1], [10.4, 0.16, 0.26], "#C6CFDB");
    rb(m, "plate", [0, 12.6, Z1 + 0.1], [31, 2.8, 1.1], "#C3CCD9", { rad: 0.05 }); B48(m, "stone", [0, H + 0.35, (Z0 + Z1) / 2], [31.4, 0.5, Z1 - Z0 + 1.6], "#AEB7C4"); G.push([slab(31.6, Z1 - Z0 + 1.8, 0.75, 5, 160, 50, 0.16), Lm([0, H + 0.6, (Z0 + Z1) / 2])]);
    m.quad("s_DEPARTURES", [0, 12.6, Z1 + 0.672], 11.5, 2.15, "#FFFFFF", [0, 0, 1, 1]);
    rb(m, "plate", [0, 3.35, Z1 + 1.9], [30, 0.34, 4], "#C3CCD9", { rad: 0.05 }); G.push([slab(30.2, 4.1, 0.42, 6, 60, 10, 0.35), Lm([0, 3.52, Z1 + 1.9])]); for (const x of [-12, -7, 7, 12]) { m.cyl("metal", [x, 1.6, Z1 + 3.4], 0.16, 3.3, "#A9B4C2", { seg: 14 }); } for (let i = 0; i < 7; i++) { m.box("lamp", [-12 + i * 4, 3.16, Z1 + 2], [1.6, 0.05, 0.4], "#FFE2B4"); W.push([-12 + i * 4, 3.0, Z1 + 2, 5, "#FFC98A"]); }
    const fg = garland(swag([-14, 11.0, Z1 + 0.75], [-4.4, 11.0, Z1 + 0.75], 0.5, 9), { size: 0.7, n: 16, thick: 0.6, seed: 3 }), fh = garland(swag([4.4, 11.0, Z1 + 0.75], [14, 11.0, Z1 + 0.75], 0.5, 9), { size: 0.7, n: 16, thick: 0.6, seed: 8 }); for (const g of [fg, fh]) { S.push(...g.list); for (let i = 0; i < 26; i++) { const p = g.curve.getPointAt((i + 0.5) / 26); m.sph("lamp", [p.x, p.y, p.z + 0.35], 0.07, "#FFE0A0", { seg: 6 }); W.push([p.x, p.y, p.z + 0.4, 1.1, "#FFC574"]); } }
    // pillars, wound with fir and lights
    for (const s of [-1, 1]) for (const z of [-3.4, 5.6, 14.6, 23.6]) { m.cyl("marble", [s * 6.5, H / 2, z], 0.48, H, "#D8DEE8", { seg: 28, metric: true }); m.cyl("metal", [s * 6.5, 0.2, z], 0.54, 0.4, STEEL, { seg: 28 }); const pts = Array.from({ length: 30 }, (_, i) => { const a = i * 0.72; return [s * 6.5 + Math.cos(a) * 0.55, 0.8 + i * 0.4, z + Math.sin(a) * 0.55]; }); const g = garland(pts, { size: 0.3, n: 26, thick: 0.26, seed: z + s + 40 }); S.push(...g.list); for (let i = 0; i < 60; i++) { const p = g.curve.getPointAt((i + 0.5) / 60); const dx = p.x - s * 6.5, dz = p.z - z; m.sph("lamp", [p.x + dx * 0.4, p.y, p.z + dz * 0.4], 0.032, "#FFE0A0", { seg: 6 }); W.push([p.x + dx * 0.45, p.y, p.z + dz * 0.45, 0.55, "#FFC574"]); } }
    // swags from beam to beam overhead, with stars on wires
    for (const z of [3.6, 8.1, 17.1, 26.1]) for (const [a, b] of [[-7, 0], [0, 7]]) { const g = garland(swag([a, H - 0.9, z], [b, H - 0.85, z], 0.42, 9), { size: 0.4, n: 24, thick: 0.34, seed: z + a, out: [0, -0.5, 1] }); S.push(...g.list); for (let i = 0; i < 24; i++) { const p = g.curve.getPointAt((i + 0.5) / 24); m.sph("lamp", [p.x, p.y - 0.08, p.z + 0.2], 0.036, "#FFE0A0", { seg: 6 }); W.push([p.x, p.y - 0.08, p.z + 0.24, 0.6, "#FFC574"]); } bow(m, [a || 0, H - 0.95, z + 0.3], 0.5, "#B3202A", 0, { loops: 0, tilt: [Math.PI / 2 - 0.15, 0, 0] }); }
    // the board: steel case, header panel, a dark field, hangers up to the beams, a fir swag on its top edge
    const { y, w, h } = BOARD; rb(m, "metal", [0, y, -0.28], [w + 0.36, h + 0.36, 0.5], "#6F7D90", { rad: 0.06 }); rb(m, "rubber", [0, y, 0.0], [w, h, 0.06], "#0A0E15", { rad: 0.02 }); m.quad("s_head", [0, y + h / 2 - 0.68, 0.06], w - 0.24, (w - 0.24) / 8, "#FFFFFF", [0, 0, 1, 1]);
    for (const c of [...R1, ...R2]) { B48(m, "rubber", [c.x, c.y, 0.045], [c.w + 0.02, CH + 0.02, 0.03], "#04070C"); for (const s of [-1, 1]) m.cyl("metal", [c.x + s * (c.w / 2 - 0.02), c.y, 0.1], 0.035, 0.05, "#AEB8C6", { r: [0, 0, Math.PI / 2], seg: 8 }); }
    for (const x of [-3.6, 3.6]) m.cyl("metal", [x, (y + h / 2 + H) / 2, -0.28], 0.07, H - y - h / 2, "#A9B4C2", { seg: 12 });
    { const g = garland([[-w / 2 - 0.25, y + h / 2 - 1.0, 0.05], ...swag([-w / 2 - 0.1, y + h / 2 + 0.24, 0.05], [0, y + h / 2 + 0.24, 0.05], 0.1, 7), ...swag([0, y + h / 2 + 0.24, 0.05], [w / 2 + 0.1, y + h / 2 + 0.24, 0.05], 0.1, 7).slice(1), [w / 2 + 0.25, y + h / 2 - 1.0, 0.05]], { size: 0.4, n: 26, thick: 0.3, seed: 31 }); S.push(...g.list); for (let i = 0; i < 40; i++) { const p = g.curve.getPointAt((i + 0.5) / 40); m.sph("lamp", [p.x, p.y + 0.06, p.z + 0.24], 0.034, "#FFE0A0", { seg: 6 }); W.push([p.x, p.y + 0.06, p.z + 0.28, 0.55, "#FFC574"]); } bow(m, [0, y + h / 2 + 0.2, 0.36], 0.6, "#B3202A", 0, { loops: 0, tilt: [Math.PI / 2 - 0.15, 0, 0] }); }
    // check-in: oak desks with stone tops, a lit sign over each, scales with bags on, garland along the fronts
    for (let i = 0; i < 6; i++) { const x = -7.5 + i * 3, z = -3.2; rb(m, "oak", [x - 0.45, 0.55, z], [1.7, 1.1, 0.7], "#D2AE86", { rad: 0.03 }); rb(m, "marble", [x - 0.45, 1.13, z + 0.02], [1.8, 0.07, 0.82], "#E3E7EE", { rad: 0.02 }); rb(m, "metal", [x + 0.95, 0.16, z], [0.92, 0.32, 1.1], "#AEB8C6", { rad: 0.03 }); B48(m, "rubber", [x + 0.95, 0.33, z], [0.8, 0.02, 1.0], "#1A1E25"); suitcase(m, [x + 0.95, 0.3, z], 0.2 * (i % 3 - 1), 0.72, LC[i % 9], false);
      rb(m, "metal", [x - 0.6, 1.45, z - 0.05], [0.6, 0.42, 0.05], "#20262F", { rad: 0.02, r: [0.12, 0, 0] }); m.quad("lamp", [x - 0.6, 1.45, z - 0.081], 0.54, 0.36, "#5E94D8", null, { r: [-0.12, Math.PI, 0] });
      const s = i % 2 ? "BAG DROP" : "CHECK-IN"; rb(m, "metal", [x, 3.5, z - 0.5], [2.6, 0.58, 0.16], "#5B6879", { rad: 0.03 }); m.quad("s_" + s, [x, 3.5, z - 0.412], 2.46, 0.46, "#FFFFFF", [0, 0, 1, 1]); for (const q of [-1, 1]) m.cyl("metal", [x + q * 1.22, 1.7, z - 0.52], 0.045, 3.4, "#A9B4C2", { seg: 10 });
      const g = garland(swag([x - 1.25, 1.04, z + 0.4], [x + 0.36, 1.04, z + 0.4], 0.16, 7), { size: 0.24, n: 15, thick: 0.13, seed: i }); S.push(...g.list); for (let k = 0; k < 9; k++) { const p = g.curve.getPointAt((k + 0.5) / 9); m.sph("lamp", [p.x, p.y, p.z + 0.1], 0.022, "#FFE0A0", { seg: 6 }); W.push([p.x, p.y, p.z + 0.12, 0.4, "#FFC574"]); } }
    // the rope lanes and the luggage queue in them
    for (let l = -2; l <= 2; l++) for (let k = 0; k < 6; k++) { const x = l * 2.1, z = 0.6 + k * 1.9; m.cyl("metal", [x, 0.02, z], 0.18, 0.04, "#AEB8C6", { seg: 20 }); m.cyl("metal", [x, 0.5, z], 0.032, 1.0, "#C9D1DC", { seg: 10 }); m.sph("metal", [x, 1.02, z], 0.05, "#C9D1DC", { seg: 10 }); if (k < 5) B48(m, "rug", [x, 0.93, z + 0.95], [0.012, 0.055, 1.86], "#1D4078"); }
    for (let l = 0; l < 4; l++) for (let k = 0; k < 9; k++) { const x = -3.15 + l * 2.1, z = 0.9 + k * 1.12 + 0.3 * rnd(l * 9 + k), q = l * 31 + k * 7; if ((l === 3 && k > 3 && k < 7) || taken(x, z)) continue; if (q % 5 === 1) trolley(m, [x, 0, z], Math.PI + 0.2 * (rnd(q) - 0.5), q); else { suitcase(m, [x - 0.34 + 0.12 * rnd(q), 0, z], 0.5 * (rnd(q * 3) - 0.5), 0.66 + 0.24 * rnd(q * 5), LC[q % 9]); if (q % 3) suitcase(m, [x + 0.36, 0, z + 0.2 * rnd(q * 7)], 0.6 * (rnd(q * 9) - 0.5), 0.5 + 0.16 * rnd(q * 11), LC[(q + 3) % 9]); else bagGift(m, [x + 0.36, 0, z + 0.1], 0.4 * (rnd(q) - 0.5), ["stripe", "stars", "dots", "plaid", "flakes"][q % 5]); } }
    for (const q of OWN) frame(m, q.p, 0, q.s, () => suitcase(m, [0, 0, 0], q.ry, q.h, LC[(q.i * 4 + 1) % 9], true, q.ext));
    for (const [x, z, k] of [[-4.9, 12.6, 2], [-3.9, 15.2, 5], [4.8, 12.4, 1], [2.9, 16.4, 7]]) trolley(m, [x, 0, z], Math.PI + 0.3 * (rnd(k) - 0.5), k);
    // the big tree by the lanes: balls, warm lights, star, wrapped boxes round its foot
    { const tx = 4.35, tz = 5.2, th = 5.3, F = fir({ h: th, r: 1.65, y0: 0.7, whorls: 20, per: 15, card: 0.46, seed: 9 }); for (const s of F.list) S.push([s[0] + tx, s[1], s[2] + tz, ...s.slice(3)]); m.cyl("wood", [tx, 0.4, tz], 0.1, 0.8, "#6E4E38", { seg: 12 }); m.cyl("rug", [tx, 0.05, tz], 1.2, 0.1, "#A3262F", { seg: 40, rt: 0.7 });
      F.tips.forEach(([x, y, z], i) => { if (i % 2) m.sph("ball", [x * 0.97 + tx, y - 0.12, z * 0.97 + tz], 0.075 + 0.045 * rnd(i), ["#B3202A", "#D7A545", "#2F5FA8", "#C9D3DF"][i % 4], { seg: 14 }); });
      for (let i = 0; i < 230; i++) { const t = i / 230, a = t * 6.283 * 11, y = 0.85 + (th - 1.1) * t, r = 1.65 * Math.pow(1 - (y - 0.7) / (th - 0.7), 0.85) + 0.07, p = [tx + Math.cos(a) * r, y - 0.1 * r, tz + Math.sin(a) * r]; m.sph("lamp", p, 0.026, "#FFDF9E", { seg: 6 }); W.push([p[0], p[1], p[2] + 0.03, 0.5, "#FFC574"]); }
      const st = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 0.14 : 0.32; st[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); } st.closePath(); m.add("gold", new THREE.ExtrudeGeometry(st, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 }), Lm([tx, th + 0.16, tz]), "#F0C35E"); W.push([tx, th + 0.16, tz + 0.15, 2, "#FFC66A"]);
      [["flakes", "#D9DEE6"], ["stripe", "#1F5A3E"], ["stars", "#A81F2A"], ["plaid", "#D8B25C"], ["dots", "#1D4078"], ["gold", "#A81F2A"], ["pines", "#A81F2A"]].forEach(([p, c], i) => { const a = 0.1 + i * 0.52, r = 1.5 + 0.3 * rnd(i); gift(m, [tx + Math.cos(a) * r, 0.01, tz + Math.sin(a) * r], [0.5 + 0.3 * rnd(i * 3), 0.35 + 0.35 * rnd(i * 5), 0.5], a, p, c, { bw: 0.07, bs: 0.2 }); }); }
    for (const [g, mx] of G) m.add("snow", g, mx, "#FFFFFF");
  }, extra));
  root.add(mesh(sprigGeo(S, 1), sprigMat(0)));
  { const b = new THREE.MeshStandardMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide }); for (const [p, s] of [[[-15.4, 7, 14.5], [0.1, 14.6, 45]], [[-9.8, 7.2, 36.3], [11, 14.4, 0.1]], [[0, 12, 36.3], [9, 4, 0.1]], [[9.8, 7.2, 36.3], [11, 14.4, 0.1]]]) { const q = new THREE.Mesh(new THREE.BoxGeometry(...s), b); q.position.set(...p); q.castShadow = true; root.add(q); } }   // the tinted glazing keeps the moonlight out of the lit hall
  { const g = glows(W.map(([x, y, z, s, c]) => [x, y, z, s * HALL.k * 0.62, c]), { opacity: 0.5 }); root.add(g); }
  return (_g = root);
};
/** the lit hall seen from afar through the haze: a warm glow at its front that thins out as the camera comes near (from the path, so a pure function of f) */
const FarGlow = ({ f }) => {
  const o = useMemo(() => glows([[0, 8, 37.4, 5.2, "#FFB060"], [-7, 6, 37.4, 3.4, "#FFB870"], [7, 6, 37.4, 3.4, "#FFB870"], [0, 5, 37.4, 11, "#C9742E"]], { opacity: 1 }), []);
  const z = path48().pose(f).pos[2] - (HALL.z + 37.4 * HALL.k), k = Math.max(0, Math.min(1, (z - 3) / 20)); o.children.forEach((p) => { p.material.opacity = 0.62 * k * k * (3 - 2 * k); });
  return <primitive object={o} />;
};
export const Hall = ({ f }) => (
  <group position={[HALL.x, HALL.y, HALL.z]} scale={HALL.k}>
    <primitive object={useMemo(hallGroup, [])} /><Board f={f} /><FarGlow f={f} /><Travelers />
    <pointLight position={[0, 11.5, 11]} color="#FFE3BE" intensity={11} distance={9} decay={2} /><pointLight position={[-2, 10.5, 27]} color="#FFDDB4" intensity={9} distance={9} decay={2} /><pointLight position={[3, 3.2, 1.2]} color="#FFD9A8" intensity={3.4} distance={6} decay={2} />
  </group>
);
