// @ts-nocheck
// ★ V47 rev 2 builder I2 — QUESTION (1856–2078): "So be honest. How often do you check your credit score? Tell us below."
//   THE LIVING ROOM AT NIGHT, rebuilt to Timur's rev-2 note ("make the couch a lot more detailed and texturized … the pillows … the
//   paintings … more realistic, not just circle blur … frames … the wall itself should be texturized … the table at least wooden … the
//   plate, add some fruits … realistic … the books … the TV remote … the phone … as realistic as possible to a real phone … the screen
//   actually on the phone … a normal home screen … the check your score as a notification … with a nice animation"):
//   · walls: painted wainscoting (rails, stiles, raised panels, chair rail, skirting) under textured plaster, crown moulding; oak plank floor;
//     a wool rug with a border; a sash window with curtains and a real night street outside (houses with lit windows, trees, a lamp, a car);
//   · two oil paintings (a dusk coast, a mountain lake — brush strokes, canvas weave) in moulded frames with linen liners, a brass
//     picture light over them;
//   · a velvet three-seat sofa: crowned seat and back cushions with piping, rolled arms, a plinth, tapered walnut legs; two throw
//     pillows (striped linen, ochre velvet, both piped) and a cable-knit throw;
//   · a walnut coffee table (bevelled top, apron, tapered legs, a lower shelf) with a stoneware plate of fruit (red and green apples with
//     stems and a leaf, two oranges with pores, two bananas), a stack of cloth-bound books with titled covers and page edges, a TV remote
//     with every button modelled and labelled, and the PHONE: a modern phone as the real product (rounded aluminium body with bevelled
//     edges, side buttons, the front glass, the display set INTO the glass) lying face up;
//   · a brass floor lamp (the warm practical), a side table with a plant.
//   The phone wakes on "How" to a real home screen (status bar, widgets, app icons with names, dock); on "check" a notification banner
//   drops in from the top — "CREDIT SCORE · now / Check your score / Your credit score was updated today." — and stays to the close.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { rnd, ease, smoother, clamp01 } from "./kit";
import { DustMotes } from "./mx";
import { ShadeLayer } from "./b_shade41";
import { pbr, grain } from "./i2eq_pbr";
import { Parts, worldUV } from "./ceq_kit";
import { lathe, Plant } from "./ieq_kit";
import { wAt } from "./windows";
import { paintingCoast, paintingLake, homeTex, notifTex, PS, NB, coverTex, spineTexL, pagesTex, remoteTex, RM, REMOTE_BTN, DPAD, rugTex, knitTex, pillowStripeTex,
  appleTex, orangeTex, poreBump, bananaTex, plateTex, nightTex } from "./i2eq_lprint";

export const TT = 0.42;                                  // the coffee table's top surface
export const PH = { w: 0.0716, h: 0.1476, t: 0.0083, c: [0.1, TT, 0.07], yaw: 0.14 };   // the phone, lying face up, its top toward −z
const DSP = { w: 0.0672, h: 0.0672 * PS.h / PS.w };     // the display, inset in the glass (≈ 1.9 mm side borders)
// a point on the phone's glass (u −0.5…0.5 across, v −0.5 bottom … 0.5 top)
export const phPt = (u, v, dy = 0) => {
  const x = u * PH.w, z = -v * PH.h, c = Math.cos(PH.yaw), s = Math.sin(PH.yaw);
  return [PH.c[0] + x * c + z * s, PH.c[1] + PH.t + dy, PH.c[2] - x * s + z * c];
};
/** a display-canvas point (px) → a world-local point on the glass */
export const dspPt = (cx, cy) => phPt((cx / PS.w - 0.5) * DSP.w / PH.w, (0.5 - cy / PS.h) * DSP.h / PH.h);
const BW = -2.1;   // the back wall

// rounded-rectangle shape (centred)
const rrShape = (w, h, r) => { const s = new THREE.Shape(); s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); return s; };
/** a flat rounded rectangle lying in XZ (top toward −z), uv 0..1 over its extent */
const flatRR = (w, h, r, seg = 24) => { const g = new THREE.ShapeGeometry(rrShape(w, h, r), seg); const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5); g.rotateX(-Math.PI / 2); return g; };
/** planar uv from x/z over a w × d rectangle starting at the origin (canvas top = z 0) */
const planarUV = (g, w, d, x0 = 0, z0 = 0) => { const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - x0) / w, 1 - (p.getZ(i) - z0) / d); return g; };
/** a tube along points pts with a per-point radius fn (rings of n verts) */
const varTube = (curve, n, segs, radius, squash = 1) => {
  const frames = curve.computeFrenetFrames(segs, false), pos = [], uv = [], idx = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs, P = curve.getPointAt(t), N = frames.normals[i], B = frames.binormals[i], r = radius(t);
    for (let j = 0; j <= n; j++) { const a = j / n * Math.PI * 2, k = 1 + 0.06 * Math.cos(a * 5); const cx = Math.cos(a) * r * k, cy = Math.sin(a) * r * k * squash; pos.push(P.x + N.x * cx + B.x * cy, P.y + N.y * cx + B.y * cy, P.z + N.z * cx + B.z * cy); uv.push(j / n, t); }
  }
  for (let i = 0; i < segs; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
};
/** a cushion: a rounded box with a crowned top face (bulge b) — world-scale uv */
const cushion = (x0, x1, y0, y1, z0, z1, r, b, front = false) => {
  const w = x1 - x0, h = y1 - y0, d = z1 - z0;
  const g = new RoundedBoxGeometry(w, h, d, 9, Math.min(r, w / 2.2, h / 2.2, d / 2.2)); const p = g.attributes.position;   // rev 3: 9 segments (5 showed stepped bands on the rounded edges)
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) / (w / 2), y = p.getY(i) / (h / 2), z = p.getZ(i) / (d / 2);
    if (!front && y > 0) p.setY(i, p.getY(i) + b * (1 - x * x) * (1 - z * z) * y);
    if (front && z > 0) p.setZ(i, p.getZ(i) + b * (1 - x * x) * (1 - y * y) * z);
  }
  g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.computeVertexNormals(); worldUV(g); return g.toNonIndexed();
};
/** piping: a thin tube around a rounded rectangle in a plane (axis "y": horizontal ring at height y; axis "z": vertical ring at depth z) */
const piping = (cx, cy, cz, w, h, r, axis, rad = 0.0055) => {
  const s = rrShape(w, h, r), pts = s.getSpacedPoints(160).map((p) => axis === "y" ? new THREE.Vector3(cx + p.x, cy, cz - p.y) : new THREE.Vector3(cx + p.x, cy + p.y, cz));
  const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 240, rad, 8, true); return g;
};

// ── THE PHONE ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Phone = ({ f }) => {
  const G = useMemo(() => {
    const bev = 0.0011;
    const body = new THREE.ExtrudeGeometry(rrShape(PH.w - 2 * bev, PH.h - 2 * bev, 0.0105), { depth: PH.t - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 5, curveSegments: 32 });
    body.rotateX(-Math.PI / 2); body.translate(0, bev, 0);
    const glass = flatRR(PH.w - 0.0019, PH.h - 0.0019, 0.0103, 32);
    const disp = flatRR(DSP.w, DSP.h, 0.0088, 32);
    const btn = (len) => new RoundedBoxGeometry(0.0012, 0.0026, len, 2, 0.0005);
    return { body, glass, disp, bR: btn(0.017), bL1: btn(0.0105), bL2: btn(0.0105), bA: btn(0.006), notif: new THREE.PlaneGeometry(NB.w / PS.w * DSP.w, NB.h / PS.w * DSP.w).rotateX(-Math.PI / 2) };
  }, []);
  const fHow = wAt("how", 1880), fCheck = wAt("check", 1905);
  const on = ease(f, fHow - 2, fHow + 7);
  const M = useMemo(() => {
    const ht = homeTex(); ht.center.set(0.5, 0.5);
    return {
      frame: grain("Metal009", [40, 40], { color: "#4A5260", rough: 0.32, metal: 1, ns: 0.15, env: 1.1 }),
      glass: new THREE.MeshPhysicalMaterial({ color: "#05070B", roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.3 }),
      disp: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFFFFF", emissiveMap: ht, emissiveIntensity: 0, roughness: 0.08, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }),
      notif: new THREE.MeshStandardMaterial({ color: "#000000", map: notifTex(), emissive: "#FFFFFF", emissiveMap: notifTex(), emissiveIntensity: 0.95, roughness: 0.08, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }),
      ht,
    };
  }, []);
  // wake: brightness up and the home screen settles from a slight zoom (8 f, eased)
  M.disp.emissiveIntensity = 0.95 * on;
  const z = 1 + 0.07 * (1 - on); M.ht.repeat.set(1 / z, 1 / z);
  // the notification: drops 52 px from under the status bar, a small overshoot, fades in over its first 5 f, scales 0.95 → 1
  const a = fCheck - 6, e = ease(f, a, a + 10), op = ease(f, a, a + 5);
  const yOff = -52 * (1 - e) + 7 * Math.sin(Math.PI * e) * (1 - e), sc = 0.95 + 0.05 * e;
  M.notif.opacity = op;
  const np = dspPt(PS.w / 2, 196 + NB.h / 2 + yOff), lp = [np[0] - PH.c[0], 0, np[2] - PH.c[2]];
  const cy = Math.cos(-PH.yaw), sy = Math.sin(-PH.yaw), nl = [lp[0] * cy + lp[2] * sy, PH.t + 0.0006, -lp[0] * sy + lp[2] * cy];
  return (
    <group position={PH.c} rotation={[0, PH.yaw, 0]}>
      <mesh geometry={G.body} material={M.frame} />
      <mesh geometry={G.glass} material={M.glass} position={[0, PH.t + 0.0001, 0]} />
      <mesh geometry={G.disp} material={M.disp} position={[0, PH.t + 0.0003, 0]} />
      {op > 0.003 && <mesh geometry={G.notif} material={M.notif} position={nl} scale={[sc, 1, sc]} renderOrder={4} />}
      <mesh geometry={G.bR} material={M.frame} position={[PH.w / 2 + 0.0002, PH.t * 0.55, -0.026]} />
      <mesh geometry={G.bL1} material={M.frame} position={[-PH.w / 2 - 0.0002, PH.t * 0.55, -0.022]} />
      <mesh geometry={G.bL2} material={M.frame} position={[-PH.w / 2 - 0.0002, PH.t * 0.55, -0.008]} />
      <mesh geometry={G.bA} material={M.frame} position={[-PH.w / 2 - 0.0002, PH.t * 0.55, -0.038]} />
      <ShadeLayer build={(s) => s.floor("rect", [0, 0.0004, 0], PH.w + 0.022, PH.h + 0.022, 0, 0.62)} />
    </group>
  );
};

// ── THE ROOM: wainscoting, plaster, mouldings, the window with the night street, curtains, rug, floor ─────────────────────────
const Room = () => {
  const M = useMemo(() => ({
    floor: pbr("plank_flooring_04", [1 / 2.0, 1 / 2.0], { color: "#B9A48C", ns: 0.8, rough: 0.85, env: 0.35 }),
    plaster: pbr("painted_plaster_wall", [1 / 1.6, 1 / 1.6], { color: "#5C7397", ns: 1.4, env: 0.25 }),
    plasterS: pbr("painted_plaster_wall", [1 / 1.6, 1 / 1.6], { color: "#556C8F", ns: 1.4, env: 0.25 }),
    paint: grain("white_oak_veneer", [1 / 0.8, 1 / 0.8], { color: "#E4E8EE", rough: 0.5, ns: 0.35, env: 0.4 }),
    paintB: grain("white_oak_veneer", [1 / 0.8, 1 / 0.8], { color: "#2F466C", rough: 0.45, ns: 0.35, env: 0.4 }),
    rug: (() => { const m = grain("Carpet012", [6, 4.4], { color: "#FFFFFF", ns: 1.4, rough: 1, env: 0.15 }); m.map = rugTex(); return m; })(),
    curtain: pbr("rough_linen", [1.4, 2.4], { color: "#C9D4E4", ns: 1.0, env: 0.2, extra: { side: THREE.DoubleSide } }),
    night: new THREE.MeshBasicMaterial({ map: nightTex(), fog: false }),
    brass: grain("Metal009", [6, 6], { color: "#B99556", rough: 0.3, metal: 1, ns: 0.2 }),
    sash: grain("white_oak_veneer", [4, 4], { color: "#EEF0F3", rough: 0.45, ns: 0.25 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#B8C8DC", transparent: true, opacity: 0.1, roughness: 0.05, clearcoat: 1, depthWrite: false }),
  }), []);
  const G = useMemo(() => {
    const P = new Parts();
    P.box("floor", -3, 3, -0.02, 0, BW, 3);
    // the back wall: plaster above the chair rail, painted wainscoting below (except under the window: wainscot to the sill)
    P.box("plaster", -3, 1.35, 0.95, 2.7, BW - 0.15, BW); P.box("plaster", 2.45, 3, 0.95, 2.7, BW - 0.15, BW);
    P.box("plaster", 1.35, 2.45, 2.25, 2.7, BW - 0.15, BW); P.box("plaster", 1.35, 2.45, 0.95, 0.98, BW - 0.15, BW);
    P.box("paintB", -3, 3, 0, 0.95, BW - 0.15, BW);
    P.box("plasterS", -3.15, -3, 0, 2.7, BW - 0.15, 3);
    P.box("plasterS", -3, 3, 2.7, 2.8, BW - 0.15, 3);
    // wainscot frame: rails, stiles, raised panels; chair rail; skirting; crown moulding
    P.box("paintB", -3, 3, 0.14, 0.2, BW, BW + 0.012); P.box("paintB", -3, 3, 0.82, 0.88, BW, BW + 0.012);
    for (let x = -3; x <= 3.01; x += 0.6) P.box("paintB", x - 0.03, x + 0.03, 0.14, 0.88, BW, BW + 0.012);
    for (let x = -2.7; x < 3; x += 0.6) P.box("paintB", x - 0.24, x + 0.24, 0.24, 0.78, BW, BW + 0.006, 0.004);
    P.box("paint", -3, 3, 0.9, 0.95, BW, BW + 0.028, 0.008); P.box("paint", -3, 3, 0.95, 0.965, BW, BW + 0.018, 0.004);
    P.box("paint", -3, 3, 0, 0.14, BW, BW + 0.02, 0.004); P.box("paint", -3, 3, 0.14, 0.155, BW, BW + 0.012, 0.003);
    P.box("paint", -3, 3, 2.62, 2.7, BW, BW + 0.05, 0.01); P.box("paint", -3, 3, 2.58, 2.62, BW, BW + 0.025, 0.006);
    P.box("paint", -3, -2.98, 0, 0.14, BW, 3);
    return P.build();
  }, []);
  // the window opening in the back wall (x 1.35…2.45, y 0.95…2.25): reveal, sill, sash bars; the night street 4 m out
  const W0 = 1.35, W1 = 2.45, Y0 = 1.02, Y1 = 2.25;
  const win = useMemo(() => {
    const P = new Parts();
    P.box("sash", W0 - 0.06, W0, Y0, Y1 + 0.06, BW - 0.15, BW + 0.02); P.box("sash", W1, W1 + 0.06, Y0, Y1 + 0.06, BW - 0.15, BW + 0.02);
    P.box("sash", W0 - 0.06, W1 + 0.06, Y1, Y1 + 0.07, BW - 0.15, BW + 0.02);
    P.box("sash", W0 - 0.1, W1 + 0.1, Y0 - 0.04, Y0, BW - 0.15, BW + 0.07, 0.006);
    P.box("sash", W0, W1, Y0, Y0 + 0.05, BW - 0.1, BW - 0.06); P.box("sash", W0, W1, Y1 - 0.05, Y1, BW - 0.1, BW - 0.06);
    P.box("sash", W0, W1, (Y0 + Y1) / 2 - 0.025, (Y0 + Y1) / 2 + 0.025, BW - 0.1, BW - 0.05);
    P.box("sash", (W0 + W1) / 2 - 0.02, (W0 + W1) / 2 + 0.02, Y0, Y1, BW - 0.1, BW - 0.06);
    P.box("sash", W0, W0 + 0.05, Y0, Y1, BW - 0.1, BW - 0.06); P.box("sash", W1 - 0.05, W1, Y0, Y1, BW - 0.1, BW - 0.06);
    return P.build();
  }, []);
  const curtainGeo = useMemo(() => {
    const g = new THREE.PlaneGeometry(0.55, 2.3, 64, 8); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.04 * Math.sin((x + 0.3) * 40) + 0.015 * Math.sin((x + 0.3) * 13 + y * 0.5)); }
    g.computeVertexNormals(); return g;
  }, []);
  return (
    <group>
      {Object.entries(G).map(([k, g]) => <mesh key={k} geometry={g} material={M[k]} userData={k.startsWith("plaster") ? { noShadow: true } : undefined} receiveShadow />)}
      {/* the wall around the window is cut: a frame of plaster covers the hole's edges, the night beyond */}
      {Object.entries(win).map(([k, g]) => <mesh key={k} geometry={g} material={M[k]} />)}
      <mesh position={[(W0 + W1) / 2, (Y0 + Y1) / 2, BW - 0.075]} material={M.glass} renderOrder={2} userData={{ noShadow: true }}><planeGeometry args={[W1 - W0, Y1 - Y0]} /></mesh>
      <mesh position={[(W0 + W1) / 2, 1.5, BW - 3.5]} material={M.night} userData={{ noShadow: true }}><planeGeometry args={[5.2, 5.2]} /></mesh>
      <mesh position={[0, 0.006, 0]} material={M.rug}><boxGeometry args={[2.6, 0.012, 1.9]} /></mesh>
      <mesh position={[(W0 + W1) / 2, 2.42, BW + 0.12]} rotation={[0, 0, Math.PI / 2]} material={M.brass}><cylinderGeometry args={[0.012, 0.012, 1.9, 32]} /></mesh>
      {[W0 - 0.32, W1 + 0.32].map((x, i) => <mesh key={i} geometry={curtainGeo} material={M.curtain} position={[x, 1.24, BW + 0.13]} />)}
      <ShadeLayer build={(s) => { s.edge([0, 0.002, BW + 0.02], [1, 0, 0], [0, 0, 1], 6, 0.3, 0.45); }} />
    </group>
  );
};

/** the paintings in moulded frames with linen liners, and a brass picture light */
const Paintings = () => {
  const M = useMemo(() => ({
    gilt: grain("Metal009", [8, 8], { color: "#B08D4E", rough: 0.35, metal: 1, ns: 0.4 }),
    walnut: pbr("wood_table_001", [1 / 0.5, 1 / 0.5], { color: "#9A7A5E", rough: 0.45, ns: 0.6 }),
    liner: pbr("rough_linen", [1 / 0.3, 1 / 0.3], { color: "#E9E2D2", rough: 1, ns: 0.8 }),
    c0: new THREE.MeshStandardMaterial({ map: paintingCoast(), roughness: 0.55, bumpMap: paintingCoast(), bumpScale: 0.6 }),
    c1: new THREE.MeshStandardMaterial({ map: paintingLake(), roughness: 0.55, bumpMap: paintingLake(), bumpScale: 0.6 }),
    brass: grain("Metal009", [6, 6], { color: "#B99556", rough: 0.3, metal: 1, ns: 0.2 }),
    shade: new THREE.MeshStandardMaterial({ color: "#FFE2B0", emissive: "#FFC87A", emissiveIntensity: 1.2 }),
  }), []);
  const frame = (w, h, mat) => {
    const P = new Parts();
    // a rectangular ring of four bevelled rails: outer half-size (ow, oh), inner half-size (iw, ih)
    const ring = (m, ow, oh, iw, ih, z0, z1, r) => { P.box(m, -ow, ow, ih, oh, z0, z1, r); P.box(m, -ow, ow, -oh, -ih, z0, z1, r); P.box(m, -ow, -iw, -ih, ih, z0, z1, r); P.box(m, iw, ow, -ih, ih, z0, z1, r); };
    const W2 = w / 2, H2 = h / 2;
    ring(mat, W2 + 0.08, H2 + 0.08, W2 + 0.062, H2 + 0.062, 0, 0.05, 0.008);       // the outer bead
    ring(mat, W2 + 0.066, H2 + 0.066, W2 + 0.04, H2 + 0.04, 0, 0.04, 0.012);       // the cove
    ring(mat, W2 + 0.043, H2 + 0.043, W2 + 0.034, H2 + 0.034, 0, 0.047, 0.003);    // the inner lip
    ring("liner", W2 + 0.036, H2 + 0.036, W2, H2, 0, 0.03, 0.003);                 // the linen liner
    P.box("liner", -W2, W2, -H2, H2, 0, 0.026);                                     // the stretcher behind the canvas
    return P.build();
  };
  const G0 = useMemo(() => frame(0.5, 0.64, "gilt"), []);
  const G1 = useMemo(() => frame(0.5, 0.64, "walnut"), []);
  return (
    <group>
      {[[-0.95, G0, M.c0], [0.0, G1, M.c1]].map(([x, G, cm], i) => (
        <group key={i} position={[x, 1.68, BW]}>
          {Object.entries(G).map(([k, g]) => <mesh key={k} geometry={g} material={M[k]} />)}
          <mesh position={[0, 0, 0.0315]} material={cm}><planeGeometry args={[0.5, 0.64]} /></mesh>
        </group>
      ))}
      {/* the picture light over the pair: wall plate, arm, the brass hood with its warm slot */}
      <group position={[-0.475, 2.13, BW]}>
        <mesh material={M.brass} position={[0, 0, 0.01]}><boxGeometry args={[0.1, 0.06, 0.02]} /></mesh>
        <mesh material={M.brass} position={[0, -0.01, 0.08]} rotation={[Math.PI / 2 - 0.3, 0, 0]}><cylinderGeometry args={[0.008, 0.008, 0.15, 24]} /></mesh>
        <mesh material={M.brass} position={[0, -0.03, 0.15]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.03, 0.03, 0.62, 48, 1, false, 0, Math.PI * 1.4]} /></mesh>
        <mesh material={M.shade} position={[0, -0.05, 0.15]}><boxGeometry args={[0.6, 0.004, 0.03]} /></mesh>
        <pointLight position={[0, -0.12, 0.3]} intensity={0.9} distance={1.5} decay={2} color="#FFC98A" />
      </group>
    </group>
  );
};

// ── THE SOFA ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Sofa = () => {
  const M = useMemo(() => ({
    vel: grain("velour_velvet", [1 / 0.4, 1 / 0.4], { color: "#34507F", rough: 0.9, ns: 0.9, env: 0.3, phys: { sheen: 1, sheenColor: new THREE.Color("#9BB4E0"), sheenRoughness: 0.45 } }),
    velD: grain("velour_velvet", [1 / 0.4, 1 / 0.4], { color: "#2B436C", rough: 0.9, ns: 0.9, env: 0.3, phys: { sheen: 1, sheenColor: new THREE.Color("#8CA6D4"), sheenRoughness: 0.5 } }),
    pipe: grain("velour_velvet", [1 / 0.1, 1 / 0.1], { color: "#25395C", rough: 0.8, ns: 0.6, phys: { sheen: 1, sheenColor: new THREE.Color("#8CA6D4"), sheenRoughness: 0.5 } }),
    leg: pbr("wood_table_001", [1 / 0.3, 1 / 0.3], { color: "#8A6A4E", rough: 0.4, ns: 0.5 }),
    brassCap: grain("Metal009", [6, 6], { color: "#B99556", rough: 0.3, metal: 1, ns: 0.2 }),
    pilA: (() => { const m = grain("rough_linen", [3, 3], { color: "#FFFFFF", rough: 1, ns: 1.2 }); m.map = pillowStripeTex(); return m; })(),
    pilB: grain("velour_velvet", [3, 3], { color: "#C99A3E", rough: 0.85, ns: 0.9, phys: { sheen: 1, sheenColor: new THREE.Color("#F3D79A"), sheenRoughness: 0.4 } }),
    navyPipe: new THREE.MeshStandardMaterial({ color: "#1F3256", roughness: 0.8 }),
    throw: (() => { const m = grain("Fabric030", [4, 4], { color: "#FFFFFF", rough: 1, ns: 1.6 }); m.map = knitTex(); m.map.wrapS = m.map.wrapT = THREE.RepeatWrapping; m.map.repeat.set(3, 5); return m; })(),
  }), []);
  const Z0 = -1.95, Z1 = -1.02, X0 = -1.15, X1 = 1.15, SEAT = 0.44;
  const G = useMemo(() => {
    const P = new Parts();
    // the plinth and the back frame
    P.geo("velD", cushion(X0 + 0.16, X1 - 0.16, 0.13, SEAT - 0.02, Z0 + 0.1, Z1, 0.03, 0));
    P.geo("velD", cushion(X0 + 0.15, X1 - 0.15, 0.13, 0.82, Z0 + 0.02, Z0 + 0.16, 0.05, 0.01));
    // rolled arms: the body and the roll
    for (const [a, b] of [[X0, X0 + 0.18], [X1 - 0.18, X1]]) {
      P.geo("vel", cushion(a, b, 0.13, 0.58, Z0 + 0.02, Z1 + 0.02, 0.05, 0.0));
      const roll = new THREE.CylinderGeometry(0.1, 0.1, Z1 - Z0 - 0.02, 48); roll.rotateX(Math.PI / 2); roll.translate((a + b) / 2, 0.58, (Z0 + Z1) / 2 + 0.01); worldUV(roll); P.geo("vel", roll);
      for (const z of [Z1 + 0.012, Z0 + 0.012]) { const t = new THREE.TorusGeometry(0.1, 0.006, 8, 64); t.translate((a + b) / 2, 0.58, z); P.geo("pipe", t); }
    }
    // three seat cushions (crowned, piped top and bottom) and three back cushions (leaning, crowned front, piped)
    // ★ rev 3 builder DQ (Timur: "at the start of the ending scene the sofa glitches between its pillows, fix that"): every part now
    //   stands clear of its neighbours — no coplanar or interpenetrating faces left to fight in depth:
    //   · the cushions span the inner width evenly with 12 mm gaps, 5 mm clear of the arm rolls (the rolls used to be TANGENT to the end
    //     cushions' side faces, and the right end left a 17 cm hole);
    //   · the seat cushions float 2 mm over the deck (their bottoms were coplanar with the plinth top) and start 9 mm in front of the back
    //     cushions' lowest front edge (the back cushions' bottoms and their piping used to sink 2–4 cm into the seat tops);
    //   · the back cushions lean 0.10 rad (was 0.14) against a thinner back frame: their rear faces clear it top to bottom (their tops
    //     used to cut 8 cm into it);
    //   · the throw is a folded blanket shaped to the cushion's crown (the flat wavy sheet sank into the crowned seat and flickered).
    const GAP = 0.012, IN0 = X0 + 0.195, IN1 = X1 - 0.195, CW = (IN1 - IN0 - 2 * GAP) / 3;
    const SZ0 = Z0 + 0.4, SZ1 = Z1 + 0.03, SY0 = SEAT - 0.018, SY1 = SEAT + 0.12, LEAN = 0.1, PIV = [SEAT + 0.1, Z0 + 0.3];
    for (let i = 0; i < 3; i++) {
      const xa = IN0 + i * (CW + GAP), xb = xa + CW;
      P.geo("vel", cushion(xa, xb, SY0, SY1, SZ0, SZ1, 0.045, 0.022));
      P.geo("pipe", piping((xa + xb) / 2, SY1 - 0.008, (SZ0 + SZ1) / 2, xb - xa - 0.02, SZ1 - SZ0 - 0.02, 0.04, "y"));
      P.geo("pipe", piping((xa + xb) / 2, SY0 + 0.008, (SZ0 + SZ1) / 2, xb - xa - 0.02, SZ1 - SZ0 - 0.02, 0.04, "y"));
      const bc = cushion(xa, xb, PIV[0], SEAT + 0.56, PIV[1] - 0.09, PIV[1] + 0.09, 0.05, 0.03, true);
      const piB = piping((xa + xb) / 2, SEAT + 0.33, PIV[1] + 0.085, xb - xa - 0.03, 0.43, 0.045, "z");
      for (const g of [bc, piB]) { g.translate(0, -PIV[0], -PIV[1]); g.rotateX(-LEAN); g.translate(0, PIV[0], PIV[1]); }
      P.geo("vel", bc); P.geo("pipe", piB);
    }
    // tapered walnut legs with brass caps
    for (const [x, z] of [[X0 + 0.08, Z0 + 0.1], [X1 - 0.08, Z0 + 0.1], [X0 + 0.08, Z1 - 0.06], [X1 - 0.08, Z1 - 0.06]]) {
      const l = new THREE.CylinderGeometry(0.022, 0.014, 0.12, 32); l.translate(x, 0.07, z); worldUV(l); P.geo("leg", l);
      const c = new THREE.CylinderGeometry(0.0145, 0.0145, 0.012, 32); c.translate(x, 0.006, z); P.geo("brassCap", c);
    }
    return P.build();
  }, []);
  // a square throw pillow: a puffed rounded square, piped at its seam; planar uv (so stripes stay straight)
  const pillow = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 64, 40); g.rotateX(Math.PI / 2); const p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i); const z = p.getZ(i); const r = Math.hypot(x, y), m = Math.max(Math.abs(x), Math.abs(y)); if (m > 1e-4) { const f = Math.pow(r / m, 0.9); x *= f; y *= f; } const k = Math.max(0.1, (1 - Math.pow(Math.abs(x), 3)) * (1 - Math.pow(Math.abs(y), 3))); p.setXYZ(i, x * 0.22, y * 0.22, z * 0.08 * Math.pow(k, 0.55)); uv.setXY(i, x * 0.5 + 0.5, y * 0.5 + 0.5); }
    g.computeVertexNormals();
    // rev 3: the piping follows the pillow's OWN seam (the same mapping as the body's equator) — the old rounded-square ring stood
    // 1–2 cm off the puffed corners, its corners poking out of the fabric
    const seam = []; for (let k = 0; k < 160; k++) { const a = (k / 160) * Math.PI * 2; let x = Math.cos(a), y = Math.sin(a); const m = Math.max(Math.abs(x), Math.abs(y)); const f = Math.pow(1 / m, 0.9); seam.push(new THREE.Vector3(x * f * 0.22, y * f * 0.22, 0)); }
    const pipe = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(seam, true), 240, 0.006, 8, true);
    return { g, pipe };
  }, []);
  // rev 3: the throw is a FOLDED knit blanket lying on the right seat cushion, its underside shaped to that cushion's crown (+ 2 mm),
  // soft (rounded edges, a gentle sag and a fold line) — it touches the velvet and never passes through it
  const throwGeo = useMemo(() => {
    const GAP = 0.012, IN0 = X0 + 0.195, IN1 = X1 - 0.195, CW = (IN1 - IN0 - 2 * GAP) / 3;
    const xa = IN0 + 2 * (CW + GAP), xb = xa + CW, SZ0 = Z0 + 0.4, SZ1 = Z1 + 0.03, top = SEAT + 0.12;
    const crown = (x, z) => { const xn = (x - (xa + xb) / 2) / ((xb - xa) / 2), zn = (z - (SZ0 + SZ1) / 2) / ((SZ1 - SZ0) / 2); return top + 0.022 * Math.max(0, 1 - xn * xn) * Math.max(0, 1 - zn * zn); };
    const W = 0.44, T = 0.032, D = 0.27, cx = xa + CW * 0.52, cz = Z1 - 0.19, yaw = 0.16;
    const g = new RoundedBoxGeometry(W, T, D, 8, 0.014); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      y += 0.0035 * Math.sin(x * 31 + 1.3) * Math.sin(z * 23) + (Math.abs(z + 0.02) < 0.012 && y > 0 ? -0.004 : 0);   // knit lumps and the fold line
      const wx = cx + x * Math.cos(yaw) + z * Math.sin(yaw), wz = cz - x * Math.sin(yaw) + z * Math.cos(yaw);
      p.setXYZ(i, wx, crown(wx, wz) + 0.002 + T / 2 + y, wz);
    }
    g.computeVertexNormals(); worldUV(g); return g;
  }, []);
  return (
    <group>
      {Object.entries(G).map(([k, g]) => <mesh key={k} geometry={g} material={M[k]} />)}
      <group position={[X0 + 0.44, SEAT + 0.365, Z0 + 0.51]} rotation={[-0.32, 0.22, 0.06]}>
        <mesh geometry={pillow.g} material={M.pilA} /><mesh geometry={pillow.pipe} material={M.navyPipe} />
      </group>
      <group position={[X1 - 0.44, SEAT + 0.37, Z0 + 0.51]} rotation={[-0.3, -0.26, -0.08]}>
        <mesh geometry={pillow.g} material={M.pilB} /><mesh geometry={pillow.pipe} material={M.navyPipe} />
      </group>
      <mesh geometry={throwGeo} material={M.throw} />
      <ShadeLayer build={(s) => s.floor("rect", [0, 0.002, (Z0 + Z1) / 2], X1 - X0 + 0.2, Z1 - Z0 + 0.2, 0, 0.6)} />
    </group>
  );
};

// ── THE COFFEE TABLE AND WHAT IS ON IT ────────────────────────────────────────────────────────────────────────────────────
const Fruit = () => {
  const G = useMemo(() => {
    const plate = lathe([[0, 0], [0.07, 0], [0.072, 0.003], [0.074, 0.006], [0.115, 0.007], [0.135, 0.014], [0.152, 0.024], [0.156, 0.026], [0.153, 0.028], [0.134, 0.018], [0.114, 0.011], [0.074, 0.0095], [0, 0.0095]], 128);
    const apple = lathe([[0, 0.006], [0.012, 0.002], [0.025, 0.0], [0.035, 0.008], [0.041, 0.025], [0.04, 0.045], [0.034, 0.061], [0.022, 0.07], [0.01, 0.068], [0.004, 0.062], [0, 0.06]], 64);
    const stem = new THREE.CylinderGeometry(0.0014, 0.0018, 0.022, 12); stem.translate(0, 0.07, 0); stem.rotateZ(0.2);
    const leaf = new THREE.SphereGeometry(1, 16, 8); leaf.scale(0.009, 0.0012, 0.022); leaf.translate(0.006, 0.074, 0.016); leaf.rotateY(0.6);
    const orange = new THREE.SphereGeometry(0.037, 64, 40); orange.scale(1, 0.93, 1); orange.translate(0, 0.0345, 0);
    const navel = new THREE.CylinderGeometry(0.003, 0.003, 0.001, 16); navel.translate(0, 0.069, 0);
    const banana = (a0, a1, R, lift) => { const pts = []; for (let i = 0; i <= 20; i++) { const a = a0 + (a1 - a0) * i / 20; pts.push(new THREE.Vector3(R * Math.cos(a), lift + 0.006 * Math.sin(Math.PI * i / 20), R * Math.sin(a))); } return varTube(new THREE.CatmullRomCurve3(pts), 15, 80, (t) => 0.004 + 0.0135 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.05)), 0.45), 0.92); };
    return { plate, apple, stem, leaf, orange, navel, b1: banana(0.55, 2.6, 0.118, 0.031), b2: banana(0.7, 2.7, 0.118, 0.0585) };
  }, []);
  const M = useMemo(() => ({
    plate: new THREE.MeshPhysicalMaterial({ map: plateTex(), roughness: 0.25, clearcoat: 0.8, clearcoatRoughness: 0.15, side: THREE.DoubleSide }),
    apR: new THREE.MeshPhysicalMaterial({ map: appleTex(0), roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.3 }),
    apR2: new THREE.MeshPhysicalMaterial({ map: appleTex(1), roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.3 }),
    apG: new THREE.MeshPhysicalMaterial({ map: appleTex(2), roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.3 }),
    or: new THREE.MeshStandardMaterial({ map: orangeTex(), bumpMap: poreBump(), bumpScale: 1.2, roughness: 0.55 }),
    stem: new THREE.MeshStandardMaterial({ color: "#4A3420", roughness: 0.8 }),
    leaf: new THREE.MeshStandardMaterial({ color: "#3F6B2A", roughness: 0.5, side: THREE.DoubleSide }),
    navel: new THREE.MeshStandardMaterial({ color: "#8A5A20", roughness: 0.8 }),
    ban: new THREE.MeshStandardMaterial({ map: bananaTex(), roughness: 0.55 }),
  }), []);
  const fl = 0.0095;   // the plate's well surface
  const P = [-0.3, TT, -0.12];
  return (
    <group position={P}>
      <mesh geometry={G.plate} material={M.plate} />
      {[[-0.06, -0.035, M.apR, 0.3, true], [0.03, -0.06, M.apG, 2.0, false], [-0.012, 0.028, M.apR2, 4.1, false]].map(([x, z, m, ry, lf], i) => (
        <group key={i} position={[x, fl, z]} rotation={[0, ry, 0.05 * (i - 1)]}>
          <mesh geometry={G.apple} material={m} /><mesh geometry={G.stem} material={M.stem} />{lf && <mesh geometry={G.leaf} material={M.leaf} />}
        </group>
      ))}
      <group position={[0.08, fl, -0.004]} rotation={[0.1, 0.7, 0.05]}><mesh geometry={G.orange} material={M.or} /><mesh geometry={G.navel} material={M.navel} /></group>
      <mesh geometry={G.b1} material={M.ban} />
      <mesh geometry={G.b2} material={M.ban} />
      <ShadeLayer build={(s) => { s.floor("blob", [0, 0.0006, 0], 0.36, 0.36, 0, 0.55); [[-0.06, -0.035], [0.03, -0.06], [-0.012, 0.028], [0.08, -0.004]].forEach(([x, z]) => s.floor("blob", [x, fl + 0.0004, z], 0.085, 0.085, 0, 0.55)); }} />
    </group>
  );
};
/** a stack of cloth-bound hardcovers: boards, a spine with the title, the page block with its edges */
const Books = () => {
  const items = [{ k: 0, w: 0.24, d: 0.3, t: 0.032, ry: 0.06 }, { k: 1, w: 0.22, d: 0.27, t: 0.026, ry: -0.08 }, { k: 2, w: 0.17, d: 0.235, t: 0.03, ry: 0.15 }];
  const pages = useMemo(() => { const t = pagesTex(); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }); }, []);
  const mats = useMemo(() => items.map((b) => {
    const cloth = new THREE.MeshStandardMaterial({ color: ["#1F3A5F", "#D9CFB8", "#6B2730"][b.k], roughness: 0.85 });
    return { cloth, cover: new THREE.MeshStandardMaterial({ map: coverTex(b.k), roughness: 0.8 }), spine: new THREE.MeshStandardMaterial({ map: spineTexL(b.k), roughness: 0.8 }) };
  }), []);
  let y = TT;
  return (
    <group position={[0.34, 0, -0.13]} rotation={[0, -0.35, 0]}>
      {items.map((b, i) => {
        const m = mats[i], y0 = y; y += b.t + 0.0004; const bd = 0.0024;
        // board faces: +x, −x, +y (the cover), −y, +z, −z
        const top = [m.cloth, m.cloth, m.cover, m.cloth, m.cloth, m.cloth];
        return (
          <group key={i} position={[0, y0, 0]} rotation={[0, b.ry, 0]}>
            <mesh position={[0, b.t - bd / 2, 0]} material={top}><boxGeometry args={[b.w, bd, b.d]} /></mesh>
            <mesh position={[0, bd / 2, 0]} material={m.cloth}><boxGeometry args={[b.w, bd, b.d]} /></mesh>
            <mesh position={[0, b.t / 2, b.d / 2 - 0.004]} material={[m.cloth, m.cloth, m.cloth, m.cloth, m.spine, m.cloth]}><boxGeometry args={[b.w, b.t, 0.008]} /></mesh>
            <mesh position={[0, b.t / 2, -0.004]} material={pages}><boxGeometry args={[b.w - 0.008, b.t - 2 * bd - 0.0004, b.d - 0.012]} /></mesh>
          </group>
        );
      })}
      <ShadeLayer build={(s) => s.floor("rect", [0, TT + 0.0005, 0], 0.32, 0.36, 0, 0.5)} />
    </group>
  );
};
/** the TV remote: a body, the printed top, every button raised (planar uv into the printed top, so each legend sits on its button) */
const Remote = () => {
  const G = useMemo(() => {
    const body = new RoundedBoxGeometry(RM.w, 0.017, RM.d, 4, 0.0034); body.translate(RM.w / 2, 0.0085, RM.d / 2);
    const top = flatRR(RM.w - 0.0068, RM.d - 0.0068, 0.003); top.translate(RM.w / 2, 0.017 + 0.00015, RM.d / 2); planarUV(top, RM.w, RM.d);
    const btns = REMOTE_BTN.map(([x, z, w, d, kind]) => {
      const h = kind === "power" || kind === "rocker" ? 0.0022 : 0.0016; let g = new THREE.BoxGeometry(w, h, d); g.translate(x + w / 2, 0.017 + h / 2, z + d / 2);
      const p = g.attributes.position, cx = x + w / 2, cz = z + d / 2; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0.017 + h * 0.6) { p.setX(i, cx + (p.getX(i) - cx) * (1 - 0.0012 / w)); p.setZ(i, cz + (p.getZ(i) - cz) * (1 - 0.0012 / d)); }
      g = g.toNonIndexed(); planarUV(g, RM.w, RM.d); g.computeVertexNormals(); const c = new THREE.BufferGeometry(); for (const a of ["position", "normal", "uv"]) c.setAttribute(a, g.attributes[a]); return c;
    });
    const ring = new THREE.CylinderGeometry(DPAD.r, DPAD.r, 0.0016, 64); ring.translate(DPAD.x, 0.017 + 0.0008, DPAD.z);
    const ok = new THREE.CylinderGeometry(DPAD.ok, DPAD.ok, 0.0024, 48); ok.translate(DPAD.x, 0.017 + 0.0012, DPAD.z);
    for (const g of [ring, ok]) planarUV(g, RM.w, RM.d);
    const toPlain = (g) => { const n = g.toNonIndexed(); const c = new THREE.BufferGeometry(); for (const a of ["position", "normal", "uv"]) c.setAttribute(a, n.attributes[a]); return c; };
    return { body, top, btn: mergeGeometries([...btns, toPlain(ring), toPlain(ok)]) };
  }, []);
  const M = useMemo(() => ({ body: new THREE.MeshPhysicalMaterial({ color: "#16181C", roughness: 0.45, clearcoat: 0.3 }), top: new THREE.MeshStandardMaterial({ map: remoteTex(), roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), btn: new THREE.MeshStandardMaterial({ map: remoteTex(), roughness: 0.4 }) }), []);
  return (
    <group position={[-0.13, TT, 0.16]} rotation={[0, -0.55, 0]}>
      <group position={[-RM.w / 2, 0, -RM.d / 2]}>
        <mesh geometry={G.body} material={M.body} /><mesh geometry={G.top} material={M.top} /><mesh geometry={G.btn} material={M.btn} />
      </group>
      <ShadeLayer build={(s) => s.floor("rect", [0, 0.0005, 0], RM.w + 0.02, RM.d + 0.02, 0, 0.55)} />
    </group>
  );
};
const CoffeeTable = () => {
  const M = useMemo(() => ({
    top: pbr("wood_table_001", [1 / 0.9, 1 / 0.9], { color: "#C29C7C", rough: 0.55, ns: 0.6, env: 0.5, phys: { clearcoat: 0.45, clearcoatRoughness: 0.25 } }),
    wood: pbr("wood_table_001", [1 / 0.6, 1 / 0.6], { color: "#A9876A", rough: 0.6, ns: 0.5 }),
  }), []);
  const X = 0.6, Z = 0.35;
  const G = useMemo(() => {
    const P = new Parts();
    P.box("top", -X, X, TT - 0.03, TT, -Z, Z, 0.008);
    P.box("wood", -X + 0.04, X - 0.04, TT - 0.1, TT - 0.03, -Z + 0.04, -Z + 0.062); P.box("wood", -X + 0.04, X - 0.04, TT - 0.1, TT - 0.03, Z - 0.062, Z - 0.04);
    P.box("wood", -X + 0.04, -X + 0.062, TT - 0.1, TT - 0.03, -Z + 0.04, Z - 0.04); P.box("wood", X - 0.062, X - 0.04, TT - 0.1, TT - 0.03, -Z + 0.04, Z - 0.04);
    P.box("top", -X + 0.07, X - 0.07, 0.11, 0.13, -Z + 0.07, Z - 0.07, 0.004);
    for (const [x, z] of [[-X + 0.06, -Z + 0.06], [X - 0.06, -Z + 0.06], [-X + 0.06, Z - 0.06], [X - 0.06, Z - 0.06]]) { const l = new THREE.CylinderGeometry(0.026, 0.017, TT - 0.03, 32); l.translate(x, (TT - 0.03) / 2, z); worldUV(l); P.geo("wood", l); }
    return P.build();
  }, []);
  return (
    <group>
      {Object.entries(G).map(([k, g]) => <mesh key={k} geometry={g} material={M[k]} />)}
      <Fruit />
      <Books />
      <Remote />
      <ShadeLayer build={(s) => { s.floor("rect", [0, 0.002, 0], 2 * X + 0.12, 2 * Z + 0.12, 0, 0.55); }} />
    </group>
  );
};

const FloorLamp = () => {
  const G = useMemo(() => ({
    base: lathe([[0, 0], [0.16, 0], [0.165, 0.008], [0.15, 0.025], [0.02, 0.03], [0, 0.03]], 96),
    pole: new THREE.CylinderGeometry(0.011, 0.011, 1.42, 32),
    shade: new THREE.CylinderGeometry(0.19, 0.23, 0.3, 96, 1, true),
  }), []);
  const M = useMemo(() => ({
    brass: grain("Metal009", [6, 6], { color: "#B99556", rough: 0.3, metal: 1, ns: 0.2 }),
    shadeO: pbr("rough_linen", [1.4, 0.5], { color: "#F2E5CC", ns: 0.8, extra: { side: THREE.FrontSide, emissive: new THREE.Color("#FFB866"), emissiveIntensity: 0.6 } }),
    shadeI: new THREE.MeshBasicMaterial({ color: "#FFD9A0", side: THREE.BackSide }),
  }), []);
  return (
    <group position={[1.5, 0.0, -1.45]}>
      <mesh geometry={G.base} material={M.brass} />
      <mesh geometry={G.pole} material={M.brass} position={[0, 0.74, 0]} />
      <mesh geometry={G.shade} material={M.shadeO} position={[0, 1.55, 0]} />
      <mesh geometry={G.shade} material={M.shadeI} position={[0, 1.55, 0]} />
      <pointLight position={[0, 1.5, 0]} color="#FFC27A" intensity={3.2} distance={8} decay={2} />
      <ShadeLayer build={(s) => s.floor("blob", [0, 0.002, 0], 0.5, 0.5, 0, 0.5)} />
    </group>
  );
};
const SideTable = () => {
  const M = useMemo(() => ({ wood: pbr("wood_table_001", [1, 1], { color: "#A9876A", rough: 0.6, ns: 0.6 }) }), []);
  return (
    <group position={[-1.55, 0.0, -1.35]}>
      <mesh position={[0, 0.27, 0]} material={M.wood}><cylinderGeometry args={[0.24, 0.24, 0.03, 72]} /></mesh>
      <mesh position={[0, 0.13, 0]} material={M.wood}><cylinderGeometry args={[0.03, 0.05, 0.26, 32]} /></mesh>
      <mesh position={[0, 0.01, 0]} material={M.wood}><cylinderGeometry args={[0.16, 0.17, 0.02, 64]} /></mesh>
      <Plant p={[0, 0.285, 0]} s={0.9} seed={8} potColor="#E8E2D6" />
    </group>
  );
};

export const LivingSet = ({ f }) => (
  <group>
    <Room />
    <Paintings />
    <Sofa />
    <CoffeeTable />
    <Phone f={f} />
    <FloorLamp />
    <SideTable />
    <DustMotes f={f} position={[1.2, 1.3, -1.2]} box={[1.0, 1.2, 0.8]} n={60} size={0.007} color="#FFD9A8" opacity={0.3} seed={12} />
  </group>
);
