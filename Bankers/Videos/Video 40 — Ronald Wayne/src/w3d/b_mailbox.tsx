// @ts-nocheck
// ★ V39 builder B (Timur, 2026-11-29: "make the mailbox on second 8 a bit more detailed and realistic, and also the snow on it") —
//   a real US RURAL TUNNEL MAILBOX (standard T1 size: ≈ 18½ × 6½ × 8¾ in), galvanised steel, on a weathered 4×4 post and a 2×6 arm.
//   The body is one sheet wrapped over a flat floor: flat sides, a half-round top, a ROLLED BEAD where the arch meets each side, a
//   lock-seamed floor flange, the back cap with its rolled rim; the door at the front: a curled lip round its edge, two embossed
//   reinforcing ribs following the arch, U.S. MAIL / APPROVED BY THE POSTMASTER GENERAL embossed (a bump map, real text), a cast pull
//   with its catch, the hinge along its bottom; the red flag (down) on a riveted pivot plate with its stop; a galvanised saddle strap
//   screwed to the arm. Galvanised spangle, a little dulled, faint rust bloom along the seams, a few soft dents. READ / DUMMERSTON, VT.
//   is hand-brushed black enamel on the lane side (a slightly uneven, worn paint layer on the metal: the body's own bead and floor seam
//   frame it). The SNOW (casts the key's shadow but does not receive it: at the shadow map's 2 cm texel the metal under a 4 cm cap
//   self-shadowed it grey) is one displaced shell over the arch: thicker along the crown, a wind-blown lean, ragged edges, rounded
//   overhangs past both ends, a few clumps; tiny clumps on the arm's ends; a soft contact shade on the metal along its edges.
//   Local frame: the box's floor at y = 0 (its lettered side +x, the door +z), the group placed by the station at the arm's top.
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd } from "./kit";
import { fbm } from "./b_winter";
import { SIGNF } from "./b_pump";

// T1: 0.47 long, 0.165 wide, 0.222 tall (flat sides 0.14 + the arch's 0.0825 radius)
export const MBOX = { L: 0.47, R: 0.0825, HB: 0.14 };
const { L, R, HB } = MBOX;
export const MBOX_H = HB + R;

// ── textures ────────────────────────────────────────────────────────────────────────────────────────────────────────────
// galvanised spangle: soft crystalline patches in cool greys, a little dulling haze (tiles every 0.16 m; UVs are in metres)
const spangleDraw = (bump) => (c, w, h) => {
  c.fillStyle = bump ? "#808080" : "#A3ACB6"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    const cx = rnd(i * 3 + 1) * w, cy = rnd(i * 3 + 2) * h, r = 18 + rnd(i * 5) * 46, n = 5 + Math.floor(rnd(i * 7) * 4), a0 = rnd(i) * 6;
    const v = rnd(i * 11);
    c.fillStyle = bump ? `rgba(${v < 0.5 ? "0,0,0" : "255,255,255"},0.05)` : `rgba(${v < 0.5 ? "150,160,172" : "196,204,214"},${0.25 + rnd(i * 13) * 0.3})`;
    c.beginPath();
    for (let k = 0; k <= n; k++) { const a = a0 + (k / n) * Math.PI * 2, rr = r * (0.7 + rnd(i * 17 + k) * 0.5); c.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
    c.fill();
    // the spangle's dendrite lines (fine, low contrast)
    if (!bump) { c.strokeStyle = "rgba(120,130,142,0.18)"; c.lineWidth = 1; for (let k = 0; k < 3; k++) { const a = a0 + k * 2.1; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * r * 0.8, cy + Math.sin(a) * r * 0.8); c.stroke(); } }
  }
  // dulling: a fine oxide haze and a few soft water streaks
  for (let i = 0; i < 9000; i++) { c.fillStyle = bump ? `rgba(0,0,0,${rnd(i) * 0.04})` : `rgba(${rnd(i + 3) < 0.5 ? "90,98,108" : "220,226,232"},${rnd(i) * 0.06})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); }
  if (!bump) for (let i = 0; i < 14; i++) { const x = rnd(i * 19) * w, g = c.createLinearGradient(x, 0, x + 8, 0); g.addColorStop(0, "rgba(110,116,124,0)"); g.addColorStop(0.5, "rgba(110,116,124,0.12)"); g.addColorStop(1, "rgba(110,116,124,0)"); c.fillStyle = g; c.fillRect(x, rnd(i * 23) * h * 0.5, 8, h * 0.6); }
  // soft dents (bump only): shallow dished patches
  if (bump) for (let i = 0; i < 5; i++) { const cx = rnd(i * 29 + 4) * w, cy = rnd(i * 31 + 5) * h, r = 30 + rnd(i) * 50; const g = c.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, "rgba(0,0,0,0.35)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(cx - r, cy - r, 2 * r, 2 * r); }
};
const tile = (t, s) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(s, s); return t; };
// the hand-brushed lettering: black enamel, each glyph laid down on its own with a hair of tilt and wander, the brush's ridges and
// a softer edge from a second thin pass, the paint worn through in a few specks and along the lower edge (only the ink is drawn: the
// metal round it is the body itself)
const inkTex = () => canvasTex("b_mbox_ink_v2", 2048, 620, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  const word = (s, cx, base, px, track, seed) => {
    c.font = `700 ${px}px ${SIGNF}`; c.textBaseline = "alphabetic"; c.textAlign = "left";
    const ws = [...s].map((ch) => c.measureText(ch).width), tot = ws.reduce((a, b) => a + b, 0) + track * (s.length - 1);
    let x = cx - tot / 2;
    [...s].forEach((ch, i) => {
      const rot = (rnd(seed + i * 7) - 0.5) * 0.035, dy = (rnd(seed + i * 11) - 0.5) * px * 0.03, sc = 1 + (rnd(seed + i * 13) - 0.5) * 0.03;
      c.save(); c.translate(x + ws[i] / 2, base + dy); c.rotate(rot); c.scale(sc, sc);
      // a soft first pass (the brush's feathered edge), then the body of the stroke
      c.fillStyle = "rgba(16,18,20,0.35)"; for (const [ox, oy] of [[-1.6, 0.8], [1.4, -1.0], [0.6, 1.6]]) c.fillText(ch, -ws[i] / 2 + ox, oy);
      c.fillStyle = "rgba(18,20,23,0.94)"; c.fillText(ch, -ws[i] / 2, 0);
      c.restore();
      x += ws[i] + track;
    });
  };
  word("READ", w / 2, 330, 300, 26, 101);
  word("DUMMERSTON, VT.", w / 2, 520, 118, 7, 303);
  // brush ridges (lighter lines along the stroke direction, inside the paint only), worn specks and a scuffed lower edge
  c.globalCompositeOperation = "source-atop";
  for (let i = 0; i < 260; i++) { c.strokeStyle = `rgba(70,74,80,${0.10 + rnd(i) * 0.12})`; c.lineWidth = 1 + rnd(i + 1) * 1.5; const y = rnd(i + 2) * h; c.beginPath(); c.moveTo(rnd(i + 3) * w, y); c.lineTo(rnd(i + 3) * w + 40 + rnd(i + 4) * 120, y + (rnd(i + 5) - 0.5) * 6); c.stroke(); }
  c.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(0,0,0,${0.3 + rnd(i) * 0.7})`; c.beginPath(); c.arc(rnd(i * 3 + 1) * w, rnd(i * 3 + 2) * h, 0.8 + Math.pow(rnd(i * 5), 3) * 6, 0, 7); c.fill(); }
  const g = c.createLinearGradient(0, h - 130, 0, h); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.45)"); c.fillStyle = g; c.fillRect(0, h - 130, w, 130);
  c.globalCompositeOperation = "source-over";
});
// the door: spangle with the embossed legend as a BUMP (raised letters catch the key) and a faint highlight on their tops
const doorBumpTex = () => canvasTex("b_mbox_doorB_v1", 512, 512, (c, w, h) => {
  c.fillStyle = "#808080"; c.fillRect(0, 0, w, h);
  c.textAlign = "center"; c.textBaseline = "middle";
  for (const [blur, col] of [[6, "rgba(255,255,255,0.5)"], [0, "#FFFFFF"]]) {
    c.filter = blur ? `blur(${blur}px)` : "none"; c.fillStyle = col;
    c.font = `700 70px ${SIGNF}`; c.fillText("U.S. MAIL", w / 2, h * 0.47);
    c.font = `600 22px ${SIGNF}`; c.fillText("APPROVED BY THE", w / 2, h * 0.62); c.fillText("POSTMASTER GENERAL", w / 2, h * 0.67);
  }
  c.filter = "none";
});
const doorTex = () => canvasTex("b_mbox_door_v1", 512, 512, (c, w, h) => {
  spangleDraw(false)(c, w, h);
  c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "rgba(225,232,240,0.35)";
  c.font = `700 70px ${SIGNF}`; c.fillText("U.S. MAIL", w / 2 - 1, h * 0.47 - 1);
  c.font = `600 22px ${SIGNF}`; c.fillText("APPROVED BY THE", w / 2, h * 0.62); c.fillText("POSTMASTER GENERAL", w / 2, h * 0.67);
});
// weathered wood (the post and the arm): silver-grey, open grain, a few long checks, end-grain darker
const woodTex = (key, checks) => canvasTex(key + "b", 256, 1024, (c, w, h) => {
  c.fillStyle = "#77706A"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 120; i++) { const x = rnd(i) * w, a = 0.04 + rnd(i + 1) * 0.09; c.strokeStyle = rnd(i + 2) < 0.6 ? `rgba(40,36,34,${a})` : `rgba(170,164,156,${a})`; c.lineWidth = 0.8 + rnd(i + 3) * 2.2; c.beginPath(); for (let y = 0; y <= h; y += 24) c.lineTo(x + Math.sin(y / 140 + i) * 5 + Math.sin(y / 37 + i * 2) * 1.2, y); c.stroke(); }
  for (let i = 0; i < checks; i++) { const x = 20 + rnd(i * 9) * (w - 40), y0 = rnd(i * 7) * h * 0.7, len = 120 + rnd(i * 5) * 300; c.strokeStyle = "rgba(18,14,12,0.85)"; c.lineWidth = 1.2 + rnd(i) * 1.6; c.beginPath(); for (let y = 0; y <= len; y += 8) c.lineTo(x + Math.sin((y0 + y) / 60) * 2, y0 + y); c.stroke(); }
  for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "30,28,26" : "190,186,178"},${rnd(i + 1) * 0.08})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 3); }
});
// the snow's very fine sparkle: a roughness map of rare low-roughness specks on a rough ground
const sparkTex = () => canvasTex("b_snow_spark_v1", 256, 256, (c, w, h) => {
  c.fillStyle = "#D8D8D8"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { c.fillStyle = `rgb(${20 + rnd(i) * 60},${20 + rnd(i) * 60},${20 + rnd(i) * 60})`; c.fillRect(rnd(i * 3 + 1) * w, rnd(i * 3 + 2) * h, 1, 1); }
});

// ── geometry ────────────────────────────────────────────────────────────────────────────────────────────────────────────
// the box's cross-section (x across, y up): floor, flat sides, the arch
const profilePts = (inset = 0, n = 28) => {
  const r = R - inset, hb = HB, pts = [[-r, inset], [r, inset], [r, hb]];
  for (let k = 1; k < n; k++) { const a = (k / n) * Math.PI; pts.push([Math.cos(a) * r, hb + Math.sin(a) * r]); }
  pts.push([-r, hb]);
  return pts;
};
const profileShape = (inset = 0) => { const s = new THREE.Shape(); profilePts(inset).forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
const tubeAlong = (pts, z, radius, closed = true) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, z)), closed, "catmullrom", 0.05), pts.length * 4, radius, 6, closed);
// the arch alone (for the door's ribs): from one side's top round the arch to the other
const archPts = (r, y0, n = 20) => Array.from({ length: n + 1 }, (_, k) => { const a = (k / n) * Math.PI; return [Math.cos(a) * r, y0 + Math.sin(a) * r]; });

// the snow shell: a grid over (φ = angle from the crown, v = along the box), lifted off the arch by a thickness field
const snowGeo = () => {
  const NU = 40, NV = 70, OV = 0.032;                // overhang past each end
  const edge = (side, z) => (side > 0 ? 0.92 : 1.22) + (fbm(z * 22 + (side > 0 ? 3 : 9), side * 2.3, 3) - 0.5) * 0.42;   // the lettered (+x) side is the lee
  const pos = [], col = [], uv = [], idx = [];
  for (let j = 0; j <= NV; j++) {
    const v = j / NV, zz = -L / 2 - OV + v * (L + 2 * OV), zc = Math.max(-L / 2, Math.min(L / 2, zz)), over = Math.abs(zz) > L / 2 ? (Math.abs(zz) - L / 2) / OV : 0;
    for (let i = 0; i <= NU; i++) {
      const u = i / NU * 2 - 1, side = u >= 0 ? 1 : -1, pm = edge(side, zz), phi = u * pm;   // −pm … +pm
      const q = Math.abs(u);
      // thickness: thick along the crown (leaning a little to the windward side), thin at the edges, ragged by noise; ends rounded
      let t = 0.044 * Math.pow(Math.max(0, 1 - q * q), 0.55) * (0.78 + 0.5 * fbm(phi * 3 + 5, zz * 18, 4)) * (1 + 0.12 * Math.sin(phi * 1.0 - 0.6));
      const endFall = Math.min(1, (L / 2 + OV - Math.abs(zz)) / (OV * 1.6));
      t *= Math.sqrt(Math.max(0, endFall));
      // a few clumps sitting on the crown
      for (const [cz, cp, cr, ch] of [[-0.13, -0.15, 0.028, 0.012], [0.06, 0.22, 0.022, 0.01], [0.17, -0.35, 0.02, 0.008], [-0.02, 0.4, 0.016, 0.007]]) {
        const d = Math.hypot((zz - cz) / cr, (phi - cp) * R / cr); if (d < 1) t += ch * Math.cos(d * Math.PI / 2) ** 2;
      }
      const rr = R + 0.0012 + t;
      // past the ends the cornice rolls down a little (it overhangs, it does not float)
      const droop = over * over * 0.012;
      pos.push(Math.sin(phi) * rr, HB + Math.cos(phi) * rr - droop, zz);
      const shade = 0.86 + 0.14 * Math.min(1, t / 0.035) - 0.08 * q * q;
      col.push(shade, shade, shade);
      uv.push(u * 2, v * 6);
    }
  }
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + 1, c2 = a + NU + 1, d = c2 + 1; idx.push(a, c2, b, b, c2, d); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return { g, edge };
};
// a small snow clump: an icosphere pushed about by noise, flattened where it sits
const clumpGeo = (r, seed, flat = 0.55) => {
  const g = new THREE.IcosahedronGeometry(r, 3), P = g.attributes.position, C = [];
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i), n = 0.75 + 0.5 * fbm(x / r * 1.7 + seed, z / r * 1.7 + y / r, 3);
    P.setXYZ(i, x * n, Math.max(-r * 0.15, y * n * flat), z * n); C.push(0.95, 0.95, 0.95);
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); g.computeVertexNormals();
  return g;
};
// the soft contact shade on the metal along the snow's edges (a black ribbon fading away from the snow, on the arch itself)
const shadeGeo = (edge) => {
  const NV = 60, pos = [], col = [], idx = [];
  let base = 0;
  for (const side of [1, -1]) {
    for (let j = 0; j <= NV; j++) {
      const zz = -L / 2 + 0.004 + (j / NV) * (L - 0.008), pm = edge(side, zz);
      for (const [dphi, a] of [[-0.03, 0.55], [0.2, 0]]) { const phi = side * (pm + dphi), rr = R + 0.0006; pos.push(Math.sin(phi) * rr, HB + Math.cos(phi) * Math.max(0, rr), zz); col.push(0, 0, 0, a); }
    }
    for (let j = 0; j < NV; j++) { const a = base + j * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    base += (NV + 1) * 2;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 4)); g.setIndex(idx);
  return g;
};

// ── the mailbox ─────────────────────────────────────────────────────────────────────────────────────────────────────────
//   props: postH = the arm's top above the ground (the box sits on the saddle on it)
export const RuralMailbox = ({ postH }) => {
  const R3 = useMemo(() => {
    const sp = tile(canvasTex("b_mbox_galv_v1", 512, 512, spangleDraw(false)), 6.2), spB = tile(canvasTex("b_mbox_galvB_v1", 512, 512, spangleDraw(true)), 6.2);
    spB.colorSpace = THREE.NoColorSpace;
    const galv = new THREE.MeshStandardMaterial({ map: sp, bumpMap: spB, bumpScale: 0.6, roughness: 0.48, metalness: 0.62, envMapIntensity: 0.9 });
    const dB = doorBumpTex(); dB.colorSpace = THREE.NoColorSpace;
    const door = new THREE.MeshStandardMaterial({ map: doorTex(), bumpMap: dB, bumpScale: 3, roughness: 0.48, metalness: 0.62, envMapIntensity: 0.9, side: THREE.DoubleSide });
    const ink = new THREE.MeshStandardMaterial({ map: inkTex(), transparent: true, alphaTest: 0.02, roughness: 0.42, metalness: 0.05, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false });
    ink.userData = {};
    const rust = new THREE.MeshBasicMaterial({ color: "#6E4A30", transparent: true, opacity: 0.28, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const wpost = tile(woodTex("b_mbox_post_v1", 7), 1); wpost.repeat.set(1, 1);
    const post = new THREE.MeshStandardMaterial({ map: wpost, roughness: 0.92 });
    const arm = new THREE.MeshStandardMaterial({ map: tile(woodTex("b_mbox_arm_v1", 4), 1), roughness: 0.92 });
    const red = new THREE.MeshStandardMaterial({ color: "#A0301F", roughness: 0.55, metalness: 0.1 });
    const dark = new THREE.MeshStandardMaterial({ color: "#3A3E44", roughness: 0.4, metalness: 0.8 });
    const snow = new THREE.MeshPhysicalMaterial({ vertexColors: true, color: "#F2F7FF", roughness: 0.82, roughnessMap: tile(sparkTex(), 3), metalness: 0, sheen: 0.5, sheenColor: new THREE.Color("#C8DCFF"), sheenRoughness: 0.55,
      emissive: new THREE.Color("#2A4670"), emissiveIntensity: 0.35, envMapIntensity: 0.5, side: THREE.DoubleSide });
    const shade = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });

    const body = new THREE.ExtrudeGeometry(profileShape(0), { depth: L, bevelEnabled: false, curveSegments: 1 }); body.translate(0, 0, -L / 2);
    const doorPlate = new THREE.ShapeGeometry(profileShape(-0.003)); doorPlate.translate(0, 0, L / 2 + 0.0025);
    // door UVs: map the plate's x,y to 0–1 for the legend
    { const P = doorPlate.attributes.position, U = doorPlate.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, (P.getX(i) + R + 0.003) / (2 * R + 0.006), P.getY(i) / (HB + R + 0.003)); }
    const lip = tubeAlong(profilePts(-0.003), L / 2 + 0.0035, 0.0032);
    const backRim = tubeAlong(profilePts(-0.0015), -L / 2 - 0.001, 0.003);
    const ribs = mergeGeometries([0.6, 0.8].map((k) => tubeAlong(archPts(R * k, HB, 18), L / 2 + 0.0038, 0.0019, false)).map((g) => g.toNonIndexed()));
    const beads = mergeGeometries([1, -1].map((sd) => { const g = new THREE.CylinderGeometry(0.0026, 0.0026, L, 8); g.rotateX(Math.PI / 2); g.translate(sd * (R + 0.0008), HB, 0); return g.toNonIndexed(); }));
    const flange = mergeGeometries([1, -1].map((sd) => { const g = new THREE.BoxGeometry(0.0045, 0.006, L); g.translate(sd * (R + 0.0018), 0.003, 0); return g.toNonIndexed(); }));
    const { g: snowG, edge } = snowGeo();
    const shadeG = shadeGeo(edge);
    const armClumps = [1, -1].map((sd) => clumpGeo(0.034, sd * 3.7 + 9, 0.42));
    return { galv, door, ink, rust, post, arm, red, dark, snow, shade, body, doorPlate, lip, backRim, ribs, beads, flange, snowG, shadeG, armClumps };
  }, []);
  const S = R3, W = 2 * R, armL = L + 0.1, armT = 0.038, armW = 0.14, saddleZ = [-0.15, 0.15];
  const boxY = postH + 0.006;   // the box floor sits on the saddle straps on the arm
  return (
    <group>
      {/* the 4×4 post (set a hair off plumb), the 2×6 arm across its top, a cleat under the arm */}
      <mesh position={[0, (postH - armT) / 2 - 0.15, -0.04]} rotation-z={0.012} material={S.post}><boxGeometry args={[0.089, postH - armT + 0.3, 0.089]} /></mesh>
      <mesh position={[0, postH - armT / 2, 0]} material={S.arm}><boxGeometry args={[armW, armT, armL]} /></mesh>
      <mesh position={[0, postH - armT - 0.03, -0.04]} material={S.arm}><boxGeometry args={[0.095, 0.06, 0.13]} /></mesh>
      {/* snow on the arm's two exposed ends, a skim along its edge */}
      {[1, -1].map((sd, i) => <mesh key={sd} geometry={S.armClumps[i]} position={[sd * 0.012, postH + 0.004, sd * (armL / 2 - 0.03)]} material={S.snow} castShadow userData={{ noShadow: true }} />)}
      <group position={[0, boxY, 0]}>
        {/* the saddle straps under the floor, their tabs up the sides with a screw each, the screws into the arm */}
        {saddleZ.map((z) => (
          <group key={z} position={[0, 0, z]}>
            <mesh position={[0, -0.003, 0]} material={S.galv}><boxGeometry args={[W + 0.014, 0.004, 0.035]} /></mesh>
            {[1, -1].map((sd) => <mesh key={sd} position={[sd * (R + 0.0055), 0.016, 0]} material={S.galv}><boxGeometry args={[0.003, 0.036, 0.035]} /></mesh>)}
            {[1, -1].map((sd) => <mesh key={"s" + sd} position={[sd * (R + 0.0075), 0.022, 0]} rotation-z={Math.PI / 2} material={S.dark}><cylinderGeometry args={[0.0042, 0.0042, 0.002, 10]} /></mesh>)}
            {[1, -1].map((sd) => <mesh key={"a" + sd} position={[sd * (R + 0.003), -0.006, 0.012]} material={S.dark}><cylinderGeometry args={[0.004, 0.004, 0.002, 10]} /></mesh>)}
          </group>
        ))}
        {/* the body: the wrapped sheet, its rolled beads where the arch meets the sides, the lock-seamed floor flange */}
        <mesh geometry={S.body} material={S.galv} />
        <mesh geometry={S.beads} material={S.galv} />
        <mesh geometry={S.flange} material={S.galv} />
        {/* rust bloom along the floor seam and the back rim (faint) */}
        {[1, -1].map((sd) => <mesh key={sd} position={[sd * (R + 0.0005), 0.012, 0]} rotation-y={sd * Math.PI / 2} material={S.rust}><planeGeometry args={[L * 0.96, 0.018]} /></mesh>)}
        {/* the hand-brushed lettering on the lane side (+x) */}
        <mesh position={[R + 0.0006, HB * 0.52, 0]} rotation-y={Math.PI / 2} material={S.ink}><planeGeometry args={[L * 0.9, (L * 0.9) * 620 / 2048]} /></mesh>
        {/* the back cap's rolled rim */}
        <mesh geometry={S.backRim} material={S.galv} />
        {/* the door: the plate, its curled lip, the two reinforcing ribs, the cast pull and its catch, the hinge along its foot */}
        <mesh geometry={S.doorPlate} material={S.door} />
        <mesh geometry={S.lip} material={S.galv} />
        <mesh geometry={S.ribs} material={S.galv} />
        <mesh position={[0, HB + R - 0.012, L / 2 + 0.008]} rotation-x={Math.PI / 2} material={S.dark}><torusGeometry args={[0.011, 0.0032, 8, 16, Math.PI]} /></mesh>
        <mesh position={[0, HB + R + 0.004, L / 2 - 0.004]} material={S.dark}><boxGeometry args={[0.022, 0.006, 0.016]} /></mesh>
        <mesh position={[0, 0.004, L / 2 + 0.004]} rotation-z={Math.PI / 2} material={S.galv}><cylinderGeometry args={[0.0042, 0.0042, W, 10]} /></mesh>
        {/* the red flag on the far side (down): the riveted pivot plate, the arm, the blade, the stop */}
        <group position={[-R - 0.0015, HB * 0.62, -0.05]}>
          <mesh rotation-y={Math.PI / 2} material={S.galv}><boxGeometry args={[0.05, 0.045, 0.003]} /></mesh>
          {[[-0.017, 0.014], [0.017, 0.014], [0, -0.016]].map(([z, y], i) => <mesh key={i} position={[-0.003, y, z]} material={S.dark}><sphereGeometry args={[0.0028, 8, 6]} /></mesh>)}
          <mesh position={[-0.006, -0.004, -0.09]} material={S.red}><boxGeometry args={[0.004, 0.013, 0.2]} /></mesh>
          <mesh position={[-0.006, 0.026, -0.175]} material={S.red}><boxGeometry args={[0.004, 0.07, 0.085]} /></mesh>
          <mesh position={[-0.006, 0.012, 0.012]} rotation-z={Math.PI / 2} material={S.dark}><cylinderGeometry args={[0.0028, 0.0028, 0.012, 8]} /></mesh>
        </group>
        {/* the snow cap, the contact shade where it meets the metal */}
        <mesh geometry={S.snowG} material={S.snow} castShadow userData={{ noShadow: true }} />
        <mesh geometry={S.shadeG} material={S.shade} renderOrder={3} userData={{ noShadow: true }} />
      </group>
    </group>
  );
};
