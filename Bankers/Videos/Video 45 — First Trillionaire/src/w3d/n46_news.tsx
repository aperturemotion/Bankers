// @ts-nocheck
// ★ V45 v5 (2026-12-19 evening) builder N — THE NEWSPAPER ON A WET SIDEWALK (station `news`, "Three days later, he was below $700 billion.")
//   Night, after rain, a city side street: the wet concrete-paver sidewalk (Poly Haven concrete_pavement, glossed by the water), a granite
//   kerb, the wet asphalt street (asphalt_02) with puddles, a cast-iron bishop's-crook lamp post whose lantern throws the warm pool the
//   paper lies in (a real spot light with its shadow), a fire hydrant, and across the street a row of brick buildings with lit windows and
//   shop fronts sinking into the blue fog. On the paving, a folded broadsheet — an invented neutral masthead THE DAILY LEDGER (never a
//   real outlet), MONDAY, JULY 27, 2026, the headline MUSK BELOW $700 BILLION with the FORBES credit — paper with fibre, damp edges, a
//   slight curl. Local coords: the paper at the origin, its masthead toward +z (the street); the camera stands on the building side (−z).
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, Glow, Sky } from "./kit";
import { Kit } from "./bld_kit";
import { FIGURE, BODY } from "./fonts3d";
import { SERIF, SANS, line, para, rule } from "./print_type";
import { LightPool } from "./e_fx";
import { pbr, useN46Invalidate } from "./n46_tex";
import { FogAt, WetStreak, Facades, Spot } from "./n46_city";

// ── the paper ──────────────────────────────────────────────────────────────────────────────────────────────────────────
export const PAPER = { w: 0.38, d: 0.58, ry: 0.06 };   // a broadsheet folded in half; turned 3.4° on the paving
const PW = 2048, PH = Math.round((2048 * PAPER.d) / PAPER.w);   // 3126 px; 5390 px per metre
const INK = "#16181C";
const frontTex = () => canvasTex("n46_paper_front", PW, PH, (c, w, h) => {
  // newsprint: warm grey stock with fibre and mottling
  c.fillStyle = "#E4DFD2"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { const v = rnd(i * 3 + 1); c.fillStyle = v < 0.5 ? `rgba(120,110,90,${0.03 + 0.05 * rnd(i)})` : `rgba(255,252,240,${0.05 + 0.06 * rnd(i + 7)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 3 + 2) * h, 1 + 7 * rnd(i + 3), 1 + 1.5 * rnd(i + 5)); }
  for (let i = 0; i < 26; i++) { const x = rnd(i + 300) * w, y = rnd(i + 301) * h, r = 120 + 380 * rnd(i + 302); const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(150,140,115,${0.05 + 0.05 * rnd(i)})`); g.addColorStop(1, "rgba(150,140,115,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  const M = 96, X0 = M, X1 = w - M;
  // ear line
  line(c, "LATE CITY EDITION", X0, 122, { w: 700, px: 34, fam: SANS, color: INK, track: 4 });
  line(c, "NEW YORK", X1, 122, { w: 700, px: 34, fam: SANS, color: INK, track: 4, align: "right" });
  rule(c, X0, 150, X1, 3, INK);
  // the masthead (invented, neutral)
  line(c, "The Daily Ledger", w / 2, 330, { w: 700, px: 190, fam: SERIF, color: INK, align: "center", maxW: X1 - X0 });
  rule(c, X0, 384, X1, 6, INK); rule(c, X0, 398, X1, 2, INK);
  line(c, "MONDAY, JULY 27, 2026", X0, 458, { w: 700, px: 44, fam: SERIF, color: INK, track: 2 });
  line(c, "BUSINESS & MARKETS", X1, 458, { w: 700, px: 40, fam: SANS, color: INK, track: 3, align: "right" });
  rule(c, X0, 486, X1, 2, INK); rule(c, X0, 498, X1, 6, INK);
  // the headline: two lines of condensed caps, cap height 0.046 m (≈ 248 px)
  const capPx = 248, emPx = capPx / 0.735;
  c.font = `400 ${emPx}px ${FIGURE}`; c.fillStyle = INK; c.textAlign = "center"; c.textBaseline = "alphabetic";
  const fit = (s, y) => { const mw = c.measureText(s).width, k = Math.min(1, (X1 - X0) / mw); c.save(); c.translate(w / 2, y); c.scale(k, 1); c.fillText(s, 0, 0); c.restore(); };
  fit("MUSK BELOW", 800); fit("$700 BILLION", 1100);
  // the deck and the credit
  line(c, "Forbes puts his fortune under the mark for the first time since December", w / 2, 1212, { w: 400, px: 62, fam: SERIF, style: "italic", color: INK, align: "center", maxW: X1 - X0 });
  line(c, "NET WORTH ESTIMATE: FORBES", w / 2, 1290, { w: 700, px: 36, fam: SANS, color: "#2B2D33", align: "center", track: 6 });
  rule(c, X0, 1330, X1, 3, INK);
  // three columns of body copy (only facts from FACTCHECK.md) and a printed chart in the right column
  const cw = (X1 - X0 - 2 * 44) / 3, cx = [X0, X0 + cw + 44, X0 + 2 * (cw + 44)];
  for (const x of [cx[1] - 22, cx[2] - 22]) rule(c, x, 1360, x, 1, INK), c.fillRect(x - 1, 1360, 2, h - 1460);
  const P = [
    "Elon Musk's fortune fell below $700 billion on Monday, July 27, 2026, according to Forbes.",
    "SpaceX shares started trading on the Nasdaq on June 12, 2026, under the symbol SPCX. The first trade was at $150, and the shares closed that day at $160.95.",
    "By the closing bell that day, Bloomberg and Forbes agreed that Mr. Musk was worth about $1.1 trillion, the first trillionaire in history.",
    "Four days later, on June 16, 2026, the stock hit its all-time high, and Forbes had him at $1.45 trillion.",
    "Then the shares started falling. On June 25, Forbes put his fortune at $962 billion.",
    "On July 24, 2026, he posted two words: (Former) Trillionaire.",
    "Almost all of his fortune is two things: a rocket company and a car company. It is not cash. Every morning the market opens, it gets a new price.",
  ];
  let y = 1420, col = 0;
  for (const s of P) {
    c.font = `400 40px ${SERIF}`;
    const ny = para(c, s, cx[col], y, cw, { px: 40, lh: 1.32, justify: true, indent: 40, color: INK });
    y = ny + 14;
    if (y > h - 520 && col < 1) { col++; y = 1420; }
  }
  // right column: the printed chart "NET WORTH" (Forbes) from June 16 to July 27
  const gx = cx[2], gw = cw, gy = 1400;
  line(c, "NET WORTH", gx, gy + 30, { w: 700, px: 40, fam: SANS, color: INK, track: 3 });
  line(c, "Forbes estimates", gx, gy + 80, { w: 400, px: 34, fam: SERIF, style: "italic", color: INK });
  const px0 = gx + 10, px1 = gx + gw - 10, py0 = gy + 140, py1 = gy + 640;
  c.strokeStyle = "rgba(22,24,28,0.35)"; c.lineWidth = 2; for (let k = 0; k <= 4; k++) { const yy = py0 + ((py1 - py0) * k) / 4; c.beginPath(); c.moveTo(px0, yy); c.lineTo(px1, yy); c.stroke(); }
  const pts = [[0, 0.06], [0.22, 0.42], [1, 0.9]];
  c.strokeStyle = INK; c.lineWidth = 7; c.lineJoin = "round"; c.beginPath(); pts.forEach(([u, v], i) => { const X = px0 + u * (px1 - px0), Y = py0 + v * (py1 - py0); i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.stroke();
  pts.forEach(([u, v]) => { c.beginPath(); c.arc(px0 + u * (px1 - px0), py0 + v * (py1 - py0), 13, 0, 6.283); c.fillStyle = INK; c.fill(); });
  line(c, "$1.45 TRILLION", px0 + 30, py0 + 0.06 * (py1 - py0) + 14, { w: 700, px: 32, fam: SANS, color: INK });
  line(c, "JUNE 16", px0 + 30, py0 + 0.06 * (py1 - py0) + 54, { w: 400, px: 30, fam: SANS, color: INK });
  line(c, "$962 BILLION", px0 + 0.22 * (px1 - px0) + 28, py0 + 0.42 * (py1 - py0) + 10, { w: 700, px: 32, fam: SANS, color: INK });
  line(c, "JUNE 25", px0 + 0.22 * (px1 - px0) + 28, py0 + 0.42 * (py1 - py0) + 48, { w: 400, px: 30, fam: SANS, color: INK });
  line(c, "BELOW $700 BILLION", px1, py1 + 66, { w: 700, px: 32, fam: SANS, color: INK, align: "right" });
  line(c, "JULY 27", px1, py1 + 104, { w: 400, px: 30, fam: SANS, color: INK, align: "right" });
  rule(c, gx, py1 + 150, gx + gw, 2, INK);
  line(c, "INSIDE", gx, py1 + 210, { w: 700, px: 40, fam: SANS, color: INK, track: 4 });
  let iy = py1 + 270;
  for (const s of ["Markets", "Business", "Technology", "Opinion", "Weather"]) { line(c, s, gx, iy, { w: 400, px: 38, fam: SERIF, color: INK }); iy += 52; }
  // the fold line near the foot, and the damp: water soaking in from the edges and a few rain spots
  const fy = h - 70; c.fillStyle = "rgba(60,55,45,0.18)"; c.fillRect(0, fy, w, 6);
  const edge = (x0, y0, x1, y1, a) => { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, `rgba(70,66,58,${a})`); g.addColorStop(1, "rgba(70,66,58,0)"); c.fillStyle = g; c.fillRect(Math.min(x0, x1), Math.min(y0, y1), Math.abs(x1 - x0) || w, Math.abs(y1 - y0) || h); };
  edge(0, h, 0, h - 260, 0.42); edge(w, 0, w - 150, 0, 0.3); edge(0, 0, 120, 0, 0.26);
  for (let i = 0; i < 70; i++) { const x = rnd(i + 700) * w, yy = rnd(i + 701) * h, r = 6 + 34 * rnd(i + 702) * rnd(i + 703); c.fillStyle = `rgba(80,74,62,${0.1 + 0.16 * rnd(i + 704)})`; c.beginPath(); c.ellipse(x, yy, r, r * (0.7 + 0.3 * rnd(i)), rnd(i) * 3, 0, 6.283); c.fill(); }
  for (let i = 0; i < 6; i++) { const x = (i % 2 ? 0.86 : 0.1) * w + 80 * rnd(i), yy = (0.62 + 0.3 * rnd(i + 40)) * h, r = 90 + 160 * rnd(i + 41); const g = c.createRadialGradient(x, yy, 0, x, yy, r); g.addColorStop(0, "rgba(80,74,62,0.22)"); g.addColorStop(0.8, "rgba(80,74,62,0.12)"); g.addColorStop(1, "rgba(80,74,62,0)"); c.fillStyle = g; c.fillRect(x - r, yy - r, 2 * r, 2 * r); }
});
const edgeTex = () => canvasTex("n46_paper_edge", 64, 256, (c, w, h) => {
  c.fillStyle = "#CFC9BB"; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 3) { c.fillStyle = `rgba(90,84,70,${0.15 + 0.25 * rnd(y)})`; c.fillRect(0, y, w, 1); }
});
// the paper: a 6 mm slab (twelve folded sheets) bent into a soft curl: the right corner and the fold edge lift off the wet paving
const paperH = (x, z) => {
  const u = x / PAPER.w + 0.5, v = z / PAPER.d + 0.5;   // 0..1 across, 0 (foot / fold) … 1 (top)
  return 0.002 + 0.016 * Math.pow(Math.max(0, u - 0.72) / 0.28, 2) * (0.4 + 0.6 * v) + 0.007 * Math.pow(Math.max(0, 0.12 - v) / 0.12, 2) + 0.002 * Math.sin(u * 7.1 + v * 3.3) * Math.sin(v * 5.2);
};
export const Paper = () => {
  const g = useMemo(() => {
    const geo = new THREE.BoxGeometry(PAPER.w, 0.006, PAPER.d, 48, 1, 72);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + 0.003 + paperH(p.getX(i), p.getZ(i)));
    geo.computeVertexNormals();
    return geo;
  }, []);
  const m = useMemo(() => {
    const front = new THREE.MeshStandardMaterial({ map: frontTex(), roughness: 0.82, metalness: 0, normalScale: new THREE.Vector2(0.15, 0.15) });
    front.map.anisotropy = 16;
    const edge = new THREE.MeshStandardMaterial({ map: edgeTex(), roughness: 0.9 });
    const back = new THREE.MeshStandardMaterial({ color: "#9A958A", roughness: 0.95 });
    // BoxGeometry groups: +x, −x, +y (top), −y, +z, −z. The top face's uv runs u along +x, v along −z → the print's top is at −z;
    // the slab is turned 180° so the masthead faces the street (+z) and reads upright from the camera on the −z side
    return [edge, edge, front, back, edge, edge];
  }, []);
  return <mesh geometry={g} material={m} rotation={[0, Math.PI + PAPER.ry, 0]} />;
};
/** a point on the paper's printed face: u across (0 left … 1 right as read), v down from the masthead (0 top … 1 foot) */
export const paperPt = (u, v, origin = [0, 0, 0]) => {
  const x = (u - 0.5) * PAPER.w, z = (0.5 - v) * PAPER.d, c = Math.cos(PAPER.ry), s = Math.sin(PAPER.ry);
  // the slab's +π turn: as read, +u is −x of the slab frame turned back; the print's top (v 0) lies toward +z
  const X = x * c + z * s, Z = -x * s + z * c;
  return [origin[0] + X, origin[1] + 0.012, origin[2] + Z];
};

// ── the street ────────────────────────────────────────────────────────────────────────────────────────────────────────
// sidewalk z ∈ [−4, 1.7]; kerb 1.7–1.92; street 1.92–14; far sidewalk 14–18.5; façades from z 18.5
const KZ = 1.7;
const Street = () => {
  const built = useMemo(() => {
    const k = new Kit();
    k.box("pave", 40, 0.14, 5.7, 0, -0.07, KZ - 2.85);                 // the sidewalk slab, top at y 0
    k.box("kerb", 40, 0.16, 0.24, 0, -0.08 + 0.0, KZ + 0.12);           // the granite kerb, its top flush with the paving
    k.box("pave", 40, 0.14, 4.5, 0, -0.07, 16.25);                     // the far sidewalk
    k.box("kerb", 40, 0.16, 0.24, 0, -0.08, 13.88);
    return k.build(null, { pave: 1 / 2.4, kerb: 1 / 1.2 });
  }, []);
  const m = useMemo(() => ({
    pave: pbr("concrete_pavement", { tile: 1, tint: "#9AA0AC", wet: 0.8, nScale: 1.3, env: 0.1 }),
    kerb: pbr("granite_tile", { tile: 1, tint: "#8E96A4", wet: 0.7, env: 0.12 }),
  }), []);
  const road = useMemo(() => pbr("asphalt_02", { world: true, tile: 3.2, tint: "#7C8494", wet: 0.9, nScale: 1.4, env: 0.14 }), []);
  return (
    <group>
      {built.map((b, i) => <mesh key={i} geometry={b.geometry} material={m[b.key]} />)}
      <mesh material={road} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.16, 8]}><planeGeometry args={[80, 12.2]} /></mesh>
      <mesh material={road} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.16, 60]}><planeGeometry args={[200, 80]} /></mesh>
    </group>
  );
};
// puddles: still water in the low spots of the paving and along the kerb (a mirror-smooth dark film 6 mm over the stone)
const puddleGeo = (r, seed, sx = 1) => {
  const s = new THREE.Shape(), N = 40;
  for (let i = 0; i <= N; i++) { const a = (i / N) * Math.PI * 2, k = 1 + 0.22 * Math.sin(a * 3 + seed) + 0.12 * Math.sin(a * 5 + seed * 2.1) + 0.06 * Math.sin(a * 9 + seed); const x = Math.cos(a) * r * k * sx, y = Math.sin(a) * r * k; i ? s.lineTo(x, y) : s.moveTo(x, y); }
  const g = new THREE.ShapeGeometry(s, 4); g.rotateX(-Math.PI / 2); return g;
};
const Puddles = () => {
  const m = useMemo(() => new THREE.MeshStandardMaterial({ color: "#03060B", roughness: 0.14, metalness: 0.0 }), []);
  const P = useMemo(() => [[-1.1, 1.2, 0.5, 1, 2.0], [1.25, -0.6, 0.38, 2, 1.6], [0.2, 1.45, 0.3, 3, 3.2], [-1.6, -1.2, 0.45, 4, 1.4], [2.3, 1.3, 0.5, 5, 2.6], [-2.8, 0.9, 0.35, 6, 1.8]].map(([x, z, r, s, sx]) => ({ x, z, g: puddleGeo(r, s, sx) })), []);
  const road = useMemo(() => [[1.5, 3.4, 1.1, 7, 2.5], [-2.4, 5.6, 1.4, 8, 3], [3.6, 7.4, 0.9, 9, 2], [-0.6, 9.8, 1.6, 10, 3.4]].map(([x, z, r, s, sx]) => ({ x, z, g: puddleGeo(r, s, sx) })), []);
  return (
    <group>
      {P.map((p, i) => <mesh key={i} geometry={p.g} material={m} position={[p.x, 0.006, p.z]} />)}
      {road.map((p, i) => <mesh key={"r" + i} geometry={p.g} material={m} position={[p.x, -0.154, p.z]} />)}
    </group>
  );
};

// ── the lamp post: a New York bishop's-crook post (cast-iron fluted base, tapered shaft, the crook, a lantern under it) ─────
export const LAMP = { x: 0.95, z: 1.32, crookY: 4.12, bowlTop: 4.12 - 0.34 + 0.13, reach: 0.95 };   // post foot; the lantern hangs `reach` toward −x over the sidewalk
const BOWL_Y = LAMP.bowlTop - 0.3, GLOW_Y = LAMP.bowlTop - 0.15;
const LampPost = () => {
  const g = useMemo(() => {
    const k = new Kit();
    const base = new THREE.LatheGeometry([[0.2, 0], [0.2, 0.05], [0.17, 0.08], [0.17, 0.12], [0.14, 0.16], [0.135, 0.6], [0.12, 0.66], [0.1, 0.7], [0.09, 0.78], [0.075, 0.82]].map(([r, y]) => new THREE.Vector2(r, y)), 48);
    k.add("iron", base, [0, 0, 0]);
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; k.add("iron", new THREE.CylinderGeometry(0.012, 0.012, 0.42, 8), [Math.cos(a) * 0.137, 0.38, Math.sin(a) * 0.137]); }   // the flutes
    k.add("iron", new THREE.CylinderGeometry(0.052, 0.07, 3.3, 32), [0, 0.82 + 1.65, 0]);
    k.add("iron", new THREE.TorusGeometry(0.075, 0.016, 12, 32), [0, 1.6, 0], [Math.PI / 2, 0, 0]);
    k.add("iron", new THREE.TorusGeometry(0.066, 0.014, 12, 32), [0, 3.2, 0], [Math.PI / 2, 0, 0]);
    // the crook: a half-arc from the top of the shaft (y 4.12) out over the sidewalk, down to the lantern's cap at x = −reach
    const R = LAMP.reach / 2, Y = LAMP.crookY;
    const curve = new THREE.CatmullRomCurve3(Array.from({ length: 16 }, (_, i) => { const a = (i / 15) * Math.PI; return new THREE.Vector3(-R + R * Math.cos(a), Y + R * 1.1 * Math.sin(a), 0); }));
    k.add("iron", new THREE.TubeGeometry(curve, 64, 0.036, 16, false), [0, 0, 0]);
    k.add("iron", new THREE.TorusGeometry(0.11, 0.013, 10, 40, Math.PI * 1.5), [-R, Y + 0.2, 0], [0, 0, -0.4]);   // the scroll inside the crook
    // the lantern: a cast cap hung from the crook's end, the glass bowl below it, a ring between
    const cap = new THREE.LatheGeometry([[0.001, 0.34], [0.04, 0.33], [0.06, 0.3], [0.17, 0.2], [0.2, 0.16], [0.19, 0.13]].map(([r, y]) => new THREE.Vector2(r, y)), 48);
    k.add("iron", cap, [-LAMP.reach, Y - 0.34, 0]);
    k.add("iron", new THREE.TorusGeometry(0.19, 0.014, 10, 48), [-LAMP.reach, LAMP.bowlTop, 0], [Math.PI / 2, 0, 0]);
    return k.build(null, { iron: 3 });
  }, []);
  const m = useMemo(() => ({
    iron: new THREE.MeshStandardMaterial({ color: "#1C2A22", roughness: 0.38, metalness: 0.55 }),
    glass: new THREE.MeshStandardMaterial({ color: "#2B2418", emissive: "#FFC27A", emissiveIntensity: 2.4, roughness: 0.2, transparent: false }),
  }), []);
  const bowl = useMemo(() => new THREE.LatheGeometry([[0.001, 0], [0.06, 0.004], [0.11, 0.03], [0.17, 0.12], [0.19, 0.2], [0.19, 0.24], [0.17, 0.3]].map(([r, y]) => new THREE.Vector2(r, y)), 48), []);
  return (
    <group position={[LAMP.x, 0, LAMP.z]}>
      {g.map((b, i) => <mesh key={i} geometry={b.geometry} material={m.iron} />)}
      <mesh geometry={bowl} material={m.glass} position={[-LAMP.reach, BOWL_Y, 0]} userData={{ noShadow: true }} />
      <Glow position={[-LAMP.reach, GLOW_Y, 0]} size={2.2} color="#FFC98A" opacity={0.6} />
      <Glow position={[-LAMP.reach, GLOW_Y, 0]} size={0.7} color="#FFE4BC" opacity={0.85} />
    </group>
  );
};
// the fire hydrant beside the post (a New York hydrant: domed bonnet, two side caps, chain)
const Hydrant = ({ position }) => {
  const g = useMemo(() => {
    const k = new Kit();
    k.add("b", new THREE.CylinderGeometry(0.15, 0.17, 0.06, 40), [0, 0.03, 0]);
    k.add("b", new THREE.CylinderGeometry(0.11, 0.12, 0.5, 40), [0, 0.31, 0]);
    k.add("b", new THREE.CylinderGeometry(0.14, 0.14, 0.05, 40), [0, 0.56, 0]);
    k.add("b", new THREE.SphereGeometry(0.115, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2), [0, 0.585, 0]);
    k.add("b", new THREE.CylinderGeometry(0.025, 0.035, 0.06, 5), [0, 0.72, 0]);
    for (const s of [-1, 1]) { k.add("b", new THREE.CylinderGeometry(0.05, 0.05, 0.1, 24), [s * 0.14, 0.4, 0], [0, 0, Math.PI / 2]); k.add("c", new THREE.CylinderGeometry(0.058, 0.058, 0.03, 6), [s * 0.2, 0.4, 0], [0, 0, Math.PI / 2]); }
    k.add("b", new THREE.CylinderGeometry(0.065, 0.065, 0.1, 24), [0, 0.4, 0.13], [Math.PI / 2, 0, 0]); k.add("c", new THREE.CylinderGeometry(0.072, 0.072, 0.03, 6), [0, 0.4, 0.19], [Math.PI / 2, 0, 0]);
    return k.build(null, {});
  }, []);
  const m = useMemo(() => ({ b: new THREE.MeshPhysicalMaterial({ color: "#8E1F1A", roughness: 0.45, metalness: 0.2, clearcoat: 0.6, clearcoatRoughness: 0.3 }), c: new THREE.MeshStandardMaterial({ color: "#C9C4B6", roughness: 0.4, metalness: 0.7 }) }), []);
  return <group position={position} rotation={[0, 0.5, 0]}>{g.map((b, i) => <mesh key={i} geometry={b.geometry} material={m[b.key]} />)}</group>;
};

export const NEWS_FOG = 0.04;
export const NewsSet = ({ f }) => { useN46Invalidate(); return (
  <group>
    <FogAt density={NEWS_FOG} env={0.08} />
    <Sky zenith="#020C1E" mid="#06224A" horizon="#2E5C98" />
    <Street />
    <Puddles />
    <Paper />
    <LampPost />
    <Hydrant position={[2.15, 0, 1.15]} />
    <Facades z0={18.5} />
    {/* the lantern's light: a warm spot straight down with its shadow (the post, the hydrant, the paper's curl), and its pool */}
    <Spot position={[LAMP.x - LAMP.reach, GLOW_Y - 0.05, LAMP.z]} target={[LAMP.x - LAMP.reach - 0.1, 0, LAMP.z - 0.9]} angle={1.0} penumbra={0.85} intensity={16} distance={16} decay={1.6} color="#FFC48A" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0006} />
    <LightPool position={[LAMP.x - LAMP.reach, 0.004, LAMP.z - 0.5]} r={2.6} color="#FFB870" opacity={0.12} />
    {/* the lantern's reflection lying across the wet paving and the street toward the lens */}
    <WetStreak foot={[LAMP.x - LAMP.reach, LAMP.z]} len={5} wid={0.9} color="#FFB870" opacity={0.6} y={0.008} />
    {/* the shop fronts across the street, mirrored in the wet road */}
    {[[-9, "#FFC27A"], [-2.5, "#9CC4F5"], [4.5, "#FFC27A"], [11, "#FFD9A8"]].map(([x, c], i) => <WetStreak key={i} foot={[x, 17.6]} len={14} wid={2.4} color={c} opacity={0.32} y={-0.15} />)}
    <pointLight position={[0, 3.5, 9]} intensity={14} distance={20} decay={1.5} color="#4D8ED9" />
  </group>
); };
