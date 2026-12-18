// @ts-nocheck
// ★ V41 builder B — REV 1: THE DESK's ROOM (the back wall, its wainscot, the window, the bookcase), rebuilt on Timur's 46 s notes
//   (REV1_41.md B2, the ages scene f 1340–1410):
//   · "the low brown part a bit more detailed" → a real wainscot: a skirting with its moulding, raised-and-fielded walnut panels set into
//     stiles and rails, an applied moulding round every field, a chair rail (cap + bead);
//   · "the white parts of the window overlap with the wall, and the top vertical one glitches" → the cause: the old casing boxes sank into
//     the wall box, so their faces were COPLANAR with it (the side casings' inner faces with the wall's opening faces, the head casing's
//     underside with the plaster head's underside: 1 cm strips that z-fought as the camera moved) and the sill ran through the wainscot's
//     cap rail. Now the wall has a real opening lined by jambs (a reveal), the casings sit ON the wall's face (their backs 4 mm inside
//     it, hidden; no visible face shares a plane with another), the head casing and its cap stand proud of the side casings by ≥ 7 mm,
//     the stool (sill) and apron sit above the chair rail, and two double-hung windows (each sash with stiles, rails and muntins that never
//     overlap: horizontal muntins are cut between the verticals) stand at two depths 3 cm apart behind a centre post;
//   · "the blue wall — make it more textured and detailed" → a blue woven wallcovering (linen weave, slubs, a tone-on-tone stripe), reeded
//     pilasters with plinths and capitals flanking the window, a picture rail, a cornice, and soft fake shadows under every moulding.
//   Desk-local metres (as b_desk41): the back wall's centre plane at z = WALL_Z, its face at WALL_Z + 0.06.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd } from "./kit";
import { ShadeLayer } from "./b_shade41";
import { walnutTex, carpetTex, plasterTex, nightTex, leatherTex } from "./b_tex41";

export const WALL_Z = -1.75;
const FACE = WALL_Z + 0.06;                       // the wall's face
const OP = { x: 0.97, y0: 0.885, y1: 2.57 };      // the rough opening in the wall
const JT = 0.02;                                  // jamb lining thickness
const rbox = (w, h, d, r = 0.004, s = 2) => new RoundedBoxGeometry(w, h, d, s, r);
/** a box from its min/max corners (rounded) */
const B = (x0, x1, y0, y1, z0, z1, r = 0.003) => { const g = rbox(x1 - x0, y1 - y0, z1 - z0, Math.min(r, (x1 - x0) / 2.2, (y1 - y0) / 2.2, (z1 - z0) / 2.2)); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return g; };
const P = (x0, x1, y0, y1, z0, z1) => { const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return g; };

// ── textures ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const tile = (key, w, h, draw, rep, srgb = true) => {
  const base = canvasTex("b41r_" + key, w, h, draw);
  const t = base.clone(); t.source = base.source; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.anisotropy = 8; t.needsUpdate = true; return t;
};
/** a blue woven wallcovering: linen weave (periodic, so it tiles), slubs, a tone-on-tone stripe every 128 px (one tile = 0.5 m) */
const wallDraw = (bump) => (c, w, h) => {
  c.fillStyle = bump ? "#808080" : "#2F4A74"; c.fillRect(0, 0, w, h);
  // the stripe (wide satin band + two pin lines), tone on tone
  for (let x = 0; x < w; x += 128) {
    c.fillStyle = bump ? "rgba(255,255,255,0.10)" : "rgba(120,160,215,0.07)"; c.fillRect(x + 18, 0, 46, h);
    c.fillStyle = bump ? "rgba(0,0,0,0.25)" : "rgba(10,20,40,0.16)"; c.fillRect(x + 10, 0, 2, h); c.fillRect(x + 70, 0, 2, h);
  }
  // the weave: warp and weft threads (2 px pitch, periodic)
  for (let y = 0; y < h; y += 3) { c.fillStyle = `rgba(${bump ? "0,0,0" : "8,16,34"},${0.10 + 0.06 * rnd(y)})`; c.fillRect(0, y, w, 1); }
  for (let x = 0; x < w; x += 3) { c.fillStyle = `rgba(${bump ? "255,255,255" : "150,180,225"},${0.05 + 0.04 * rnd(x + 7)})`; c.fillRect(x, 0, 1, h); }
  // slubs (thicker thread runs) — wrapped so the tile stays seamless
  for (let i = 0; i < 700; i++) {
    const x = rnd(i * 3 + 1) * w, y = Math.floor(rnd(i * 5 + 2) * h / 3) * 3, L = 8 + rnd(i * 7) * 40;
    c.fillStyle = `rgba(${rnd(i) < 0.5 ? (bump ? "255,255,255" : "140,175,225") : (bump ? "0,0,0" : "6,12,28")},${0.10 + rnd(i + 4) * 0.12})`;
    c.fillRect(x, y, L, 1.4); if (x + L > w) c.fillRect(x - w, y, L, 1.4);
  }
  if (!bump) { // gentle mottling (large, low contrast), drawn at ±w/±h so it wraps
    for (let i = 0; i < 30; i++) {
      const x = rnd(i * 9 + 3) * w, y = rnd(i * 11 + 5) * h, r = 80 + rnd(i) * 160;
      for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) {
        const g = c.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
        g.addColorStop(0, rnd(i + 2) < 0.5 ? "rgba(0,0,0,0.07)" : "rgba(160,190,235,0.05)"); g.addColorStop(1, "rgba(0,0,0,0)");
        c.fillStyle = g; c.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
      }
    }
  }
};
const wallTex = (rep) => tile("wall", 512, 512, wallDraw(false), rep);
const wallBump = (rep) => tile("wallbump", 512, 512, wallDraw(true), rep, false);

// ── materials ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
const useRM = () => useMemo(() => ({
  wall: new THREE.MeshStandardMaterial({ map: wallTex([8, 6.4]), bumpMap: wallBump([8, 6.4]), bumpScale: 0.35, roughness: 0.82, color: "#C4D2EA" }),
  ceil: new THREE.MeshStandardMaterial({ map: plasterTex([4, 4]), roughness: 0.9 }),
  carpet: new THREE.MeshStandardMaterial({ map: carpetTex([6, 6]), roughness: 0.95 }),
  panel: new THREE.MeshPhysicalMaterial({ map: walnutTex([1.2, 0.6], 9), color: "#A88A74", roughness: 0.4, clearcoat: 0.35, clearcoatRoughness: 0.35 }),
  stile: new THREE.MeshPhysicalMaterial({ map: walnutTex([3, 0.4], 11), color: "#8E7260", roughness: 0.42, clearcoat: 0.3, clearcoatRoughness: 0.4 }),
  mould: new THREE.MeshPhysicalMaterial({ map: walnutTex([4, 0.2], 13), color: "#7A604E", roughness: 0.36, clearcoat: 0.4, clearcoatRoughness: 0.3 }),
  trim: new THREE.MeshStandardMaterial({ color: "#B9C6D8", roughness: 0.5 }),
  trimShade: new THREE.MeshStandardMaterial({ color: "#A2B1C6", roughness: 0.55 }),
  sash: new THREE.MeshStandardMaterial({ color: "#AEBBCD", roughness: 0.42 }),
  glass: new THREE.MeshPhysicalMaterial({ color: "#9FB8D8", roughness: 0.04, metalness: 0, transparent: true, opacity: 0.1, clearcoat: 1, depthWrite: false }),
  brass: new THREE.MeshStandardMaterial({ color: "#C9A55A", roughness: 0.3, metalness: 0.9 }),
  night: new THREE.MeshBasicMaterial({ map: nightTex(), fog: false, color: "#C8D6EA" }),
  walnutDark: new THREE.MeshStandardMaterial({ map: walnutTex([0.5, 0.5], 7), color: "#8A7060", roughness: 0.45 }),
  bookA: new THREE.MeshStandardMaterial({ map: leatherTex("bka", "#1C2E4E", [1, 1]), roughness: 0.55 }),
  bookB: new THREE.MeshStandardMaterial({ map: leatherTex("bkb", "#3B1E16", [1, 1]), roughness: 0.55 }),
}), []);

// ── the back wall: plaster round a real opening, the wainscot, pilasters, picture rail, cornice ───────────────────────────────────
const WS = { skirt: 0.14, cap0: 0.775, cap1: 0.825, top: 0.82 };   // wainscot heights
const PIL_X = [-1.42, 1.42], PIC_Y = 2.82, CEIL = 3.2;
const BackWall = ({ M }) => {
  const G = useMemo(() => {
    // the wall itself, round the opening (no face of it is shared by anything visible)
    const wall = mergeGeometries([
      P(-4, -OP.x, 0, CEIL, WALL_Z - 0.06, FACE), P(OP.x, 4, 0, CEIL, WALL_Z - 0.06, FACE),
      P(-OP.x, OP.x, OP.y1, CEIL, WALL_Z - 0.06, FACE), P(-OP.x, OP.x, 0, OP.y0, WALL_Z - 0.06, FACE),
    ]);
    // the wainscot: a backing (its back 5 mm inside the wall), the skirting + its moulding, stiles and rails = the backing's face,
    // raised-and-fielded panels rising out of it, an applied moulding round each field, the chair rail (bead + cap)
    const bz0 = FACE - 0.005, bz1 = FACE + 0.03;                    // backing face at FACE + 0.03
    const backing = P(-4, 4, 0, WS.top, bz0, bz1);
    const skirt = mergeGeometries([B(-4, 4, 0, WS.skirt, bz1 - 0.004, bz1 + 0.02, 0.004), B(-4, 4, WS.skirt - 0.004, WS.skirt + 0.018, bz1 - 0.004, bz1 + 0.028, 0.008)]);
    const cap = mergeGeometries([B(-4, 4, WS.cap0, WS.cap0 + 0.018, bz1 - 0.004, bz1 + 0.022, 0.007), B(-4, 4, WS.cap0 + 0.022, WS.cap1, FACE - 0.004, bz1 + 0.04, 0.009)]);
    // panel layout: bays 0.56 wide across the wall, the field from 0.21 to 0.71 m high
    const fields = [], moulds = [];
    const fy0 = WS.skirt + 0.07, fy1 = WS.cap0 - 0.06;
    for (let x = -3.92; x < 3.6; x += 0.56) {
      const fx0 = x + 0.07, fx1 = x + 0.56 - 0.01;
      const bs = 0.028, sh = new THREE.Shape();
      sh.moveTo(fx0 + bs, fy0 + bs); sh.lineTo(fx1 - bs, fy0 + bs); sh.lineTo(fx1 - bs, fy1 - bs); sh.lineTo(fx0 + bs, fy1 - bs); sh.closePath();
      const g = new THREE.ExtrudeGeometry(sh, { depth: 0.002, bevelEnabled: true, bevelThickness: 0.011, bevelSize: bs, bevelSegments: 1, curveSegments: 1 });
      g.translate(0, 0, bz1 - 0.003); fields.push(g);                 // the widest ring 3 mm under the stile face → the bevel rises out of it
      const mz0 = bz1 - 0.004, mz1 = bz1 + 0.0085, t = 0.014;         // the applied moulding over the junction (front 6.5 mm off the field's ring, 4.5 under the field)
      moulds.push(B(fx0 - t, fx1 + t, fy0 - t, fy0 + 0.002, mz0, mz1, 0.005), B(fx0 - t, fx1 + t, fy1 - 0.002, fy1 + t, mz0, mz1, 0.005),
        B(fx0 - t, fx0 + 0.002, fy0 + 0.002, fy1 - 0.002, mz0, mz1, 0.005), B(fx1 - 0.002, fx1 + t, fy0 + 0.002, fy1 - 0.002, mz0, mz1, 0.005));
    }
    // reeded pilasters flanking the window: plinth, shaft, five reeds, capital
    const pil = [], reeds = [];
    for (const px of PIL_X) {
      pil.push(B(px - 0.13, px + 0.13, WS.cap1 - 0.004, WS.cap1 + 0.11, FACE - 0.004, FACE + 0.05, 0.006));          // plinth on the chair rail
      pil.push(B(px - 0.11, px + 0.11, WS.cap1 + 0.11, PIC_Y - 0.1, FACE - 0.004, FACE + 0.028, 0.004));              // shaft
      pil.push(B(px - 0.125, px + 0.125, PIC_Y - 0.1, PIC_Y - 0.065, FACE - 0.004, FACE + 0.04, 0.006));               // capital (necking)
      pil.push(B(px - 0.14, px + 0.14, PIC_Y - 0.065, PIC_Y - 0.03, FACE - 0.004, FACE + 0.052, 0.008));               // capital (abacus)
      for (let k = -2; k <= 2; k++) {
        const r = new THREE.CylinderGeometry(0.0125, 0.0125, PIC_Y - 0.1 - (WS.cap1 + 0.11) - 0.05, 14, 1); r.translate(px + k * 0.036, (WS.cap1 + 0.11 + PIC_Y - 0.1) / 2, FACE + 0.026); reeds.push(r);
      }
    }
    const rail = mergeGeometries([B(-4, 4, PIC_Y - 0.03, PIC_Y + 0.012, FACE - 0.004, FACE + 0.026, 0.007), B(-4, 4, PIC_Y + 0.012, PIC_Y + 0.03, FACE - 0.004, FACE + 0.016, 0.005)]);
    const cornice = mergeGeometries([B(-4, 4, CEIL - 0.16, CEIL - 0.11, FACE - 0.004, FACE + 0.035, 0.008), B(-4, 4, CEIL - 0.11, CEIL - 0.06, FACE - 0.004, FACE + 0.075, 0.012), B(-4, 4, CEIL - 0.06, CEIL - 0.002, FACE - 0.004, FACE + 0.11, 0.01)]);
    return { wall, backing, skirt, cap, fields: mergeGeometries(fields), moulds: mergeGeometries(moulds), pil: mergeGeometries(pil), reeds: mergeGeometries(reeds), rail, cornice };
  }, []);
  return (
    <group>
      <mesh geometry={G.wall} material={M.wall} />
      <mesh geometry={G.backing} material={M.stile} />
      <mesh geometry={G.skirt} material={M.mould} />
      <mesh geometry={G.cap} material={M.mould} />
      <mesh geometry={G.fields} material={M.panel} />
      <mesh geometry={G.moulds} material={M.mould} />
      <mesh geometry={G.pil} material={M.trimShade} />
      <mesh geometry={G.reeds} material={M.trim} />
      <mesh geometry={G.rail} material={M.trim} />
      <mesh geometry={G.cornice} material={M.trim} />
      <ShadeLayer build={(s) => {
        const wz = FACE + 0.0025;
        s.edge([0, PIC_Y - 0.03, wz], [1, 0, 0], [0, -1, 0], 8, 0.09, 0.4);         // under the picture rail
        s.edge([0, CEIL - 0.16, wz], [1, 0, 0], [0, -1, 0], 8, 0.14, 0.45);         // under the cornice
        s.edge([0, WS.cap1, wz], [1, 0, 0], [0, 1, 0], 8, 0.05, 0.3);               // the wall just above the chair rail (its top in shade from the room)
        s.edge([0, WS.cap0 - 0.001, FACE + 0.0335], [1, 0, 0], [0, -1, 0], 8, 0.06, 0.45);   // the wainscot under the cap
        s.edge([0, WS.skirt + 0.018, FACE + 0.0335], [1, 0, 0], [0, 1, 0], 8, 0.03, 0.25);
        for (const px of PIL_X) for (const sx of [-1, 1]) s.edge([px + sx * 0.11, (WS.cap1 + PIC_Y) / 2, wz], [0, 1, 0], [sx, 0, 0], PIC_Y - WS.cap1 - 0.05, 0.05, 0.35);
        // the casings' shade on the wall (left, right, under the head) and the stool's shade on the apron's wall
        for (const sx of [-1, 1]) s.edge([sx * 1.075, (OP.y0 + OP.y1) / 2 + 0.06, wz], [0, 1, 0], [sx, 0, 0], OP.y1 - OP.y0 + 0.1, 0.05, 0.4);
        s.edge([0, 2.696, wz], [1, 0, 0], [0, 1, 0], 2.22, 0.03, 0.25);
        s.edge([0, 0.885, wz], [1, 0, 0], [0, -1, 0], 2.2, 0.05, 0.45);
      }} />
    </group>
  );
};

// ── the window: jambs (the reveal), casings, head + cap, stool + apron, a centre post, two double-hung windows ──────────────────────
const WIN_X = 0.95, POST = 0.04, SASH = { y0: 0.915, meet: 1.735, y1: 2.55 };
const sashGeo = (x0, x1, y0, y1, z1, cols = 3, rows = 2, meetAt = "top") => {
  // z1 = the sash's front face; members 3.5 cm deep, muntins 2.2 cm (their fronts 6 mm behind the stiles' fronts)
  const st = 0.052, rl = 0.058, mw = 0.018, zf = z1, zb = z1 - 0.035, mzf = z1 - 0.006, mzb = z1 - 0.028;
  const gs = [B(x0, x0 + st, y0, y1, zb, zf), B(x1 - st, x1, y0, y1, zb, zf),
    B(x0 + st, x1 - st, y0, y0 + rl, zb, zf), B(x0 + st, x1 - st, y1 - (meetAt === "top" ? 0.032 : rl), y1, zb, zf)];
  const ix0 = x0 + st, ix1 = x1 - st, iy0 = y0 + rl, iy1 = y1 - (meetAt === "top" ? 0.032 : rl);
  const vx = Array.from({ length: cols - 1 }, (_, i) => ix0 + ((i + 1) * (ix1 - ix0)) / cols);
  vx.forEach((x) => gs.push(B(x - mw / 2, x + mw / 2, iy0, iy1, mzb, mzf, 0.002)));
  const hy = Array.from({ length: rows - 1 }, (_, i) => iy0 + ((i + 1) * (iy1 - iy0)) / rows);
  const xs = [ix0, ...vx.map((x) => [x - mw / 2, x + mw / 2]).flat(), ix1];
  hy.forEach((y) => { for (let k = 0; k < xs.length; k += 2) gs.push(B(xs[k], xs[k + 1], y - mw / 2, y + mw / 2, mzb, mzf, 0.002)); });   // cut between the verticals: never two coplanar fronts overlapping
  return mergeGeometries(gs);
};
const Window = ({ M }) => {
  const G = useMemo(() => {
    const zb = WALL_Z - 0.06;
    const jambs = mergeGeometries([
      P(-OP.x, -WIN_X, SASH.y0, SASH.y1, zb, FACE), P(WIN_X, OP.x, SASH.y0, SASH.y1, zb, FACE),
      P(-OP.x, OP.x, SASH.y1, OP.y1, zb, FACE),
      P(-OP.x, OP.x, OP.y0, SASH.y0, zb, FACE - 0.004),                                         // the inner sill (its front under the stool)
    ]);
    const casing = mergeGeometries([
      B(-1.075, -0.956, SASH.y0, 2.556, FACE - 0.004, FACE + 0.02, 0.004), B(0.956, 1.075, SASH.y0, 2.556, FACE - 0.004, FACE + 0.02, 0.004),
      B(-1.095, 1.095, 2.556, 2.676, FACE - 0.004, FACE + 0.027, 0.004),                         // head casing: 7 mm proud of the sides
      B(-1.115, 1.115, 2.676, 2.698, FACE - 0.004, FACE + 0.039, 0.006),                         // its cap
      B(-1.13, 1.13, OP.y0, SASH.y0, FACE - 0.004, FACE + 0.066, 0.006),                         // the stool
      B(-1.0, 1.0, WS.cap1 - 0.005, OP.y0, FACE - 0.004, FACE + 0.016, 0.003),                   // the apron (sits into the chair rail's cap, no shared face)
    ]);
    const post = B(-POST, POST, SASH.y0, SASH.y1, WALL_Z - 0.045, WALL_Z + 0.01, 0.004);
    const sashes = mergeGeometries([
      sashGeo(-WIN_X, -POST, SASH.y0, SASH.meet + 0.03, WALL_Z + 0.0), sashGeo(POST, WIN_X, SASH.y0, SASH.meet + 0.03, WALL_Z + 0.0),       // lower sashes (front)
      sashGeo(-WIN_X, -POST, SASH.meet - 0.03, SASH.y1, WALL_Z - 0.036, 3, 2, "bot"), sashGeo(POST, WIN_X, SASH.meet - 0.03, SASH.y1, WALL_Z - 0.036, 3, 2, "bot"),
    ]);
    // a brass sash lock on each meeting rail
    const locks = mergeGeometries([B(-0.53, -0.45, SASH.meet + 0.03, SASH.meet + 0.04, WALL_Z - 0.004, WALL_Z + 0.012, 0.003), B(0.45, 0.53, SASH.meet + 0.03, SASH.meet + 0.04, WALL_Z - 0.004, WALL_Z + 0.012, 0.003)]);
    return { jambs, casing, post, sashes, locks };
  }, []);
  return (
    <group>
      <mesh geometry={G.jambs} material={M.trimShade} />
      <mesh geometry={G.casing} material={M.trim} />
      <mesh geometry={G.post} material={M.sash} />
      <mesh geometry={G.sashes} material={M.sash} />
      <mesh geometry={G.locks} material={M.brass} />
      {/* the panes (faint glass, a cool reflection) and the night beyond */}
      <mesh material={M.glass} position={[0, (SASH.y0 + SASH.meet) / 2, WALL_Z - 0.022]} userData={{ noShadow: true }}><planeGeometry args={[2 * WIN_X - 0.02, SASH.meet - SASH.y0]} /></mesh>
      <mesh material={M.glass} position={[0, (SASH.meet + SASH.y1) / 2, WALL_Z - 0.058]} userData={{ noShadow: true }}><planeGeometry args={[2 * WIN_X - 0.02, SASH.y1 - SASH.meet]} /></mesh>
      <mesh material={M.night} position={[0, 1.7, WALL_Z - 0.6]} userData={{ noShadow: true }}><planeGeometry args={[3.2, 2.6]} /></mesh>
    </group>
  );
};

// ── the whole room ──────────────────────────────────────────────────────────────────────────────────────────────────────────
export const Room = () => {
  const M = useRM();
  const books = useMemo(() => {   // the bookcase on the left wall: leather-bound runs, merged per colour (as before)
    const out = { a: [], b: [] };
    for (let sh = 0; sh < 5; sh++) {
      let z = -1.6;
      const y = 0.12 + sh * 0.42;
      while (z < 0.9) {
        const t = 0.025 + rnd(z * 31 + sh) * 0.03, hh = 0.24 + rnd(z * 17 + sh * 3) * 0.1, dd = 0.2 + rnd(z * 7) * 0.04;
        const g = rbox(dd, hh, t, 0.004, 2); g.translate(-2.36 + dd / 2, y + hh / 2, z + t / 2);
        (rnd(z * 13 + sh * 5) < 0.55 ? out.a : out.b).push(g);
        z += t + 0.002;
        if (rnd(z * 3 + sh) < 0.05) z += 0.12;
      }
    }
    return { a: mergeGeometries(out.a), b: mergeGeometries(out.b) };
  }, []);
  return (
    <group>
      <mesh material={M.carpet} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[8, 8]} /></mesh>
      <BackWall M={M} />
      <Window M={M} />
      {/* the side walls: the bookcase on the left, panelling on the right (as before) */}
      <mesh material={M.wall} position={[-2.45, 1.6, 0]}><boxGeometry args={[0.1, 3.2, 5]} /></mesh>
      <mesh material={M.stile} position={[2.45, 1.0, 0]}><boxGeometry args={[0.1, 2.0, 5]} /></mesh>
      <mesh material={M.wall} position={[2.45, 2.6, 0]}><boxGeometry args={[0.1, 1.2, 5]} /></mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => <mesh key={i} material={M.walnutDark} position={[-2.25, 0.1 + i * 0.42, -0.35]}><boxGeometry args={[0.32, 0.025, 2.6]} /></mesh>)}
      {[-1.65, 0.95].map((z, i) => <mesh key={i} material={M.walnutDark} position={[-2.25, 1.15, z]}><boxGeometry args={[0.32, 2.3, 0.04]} /></mesh>)}
      <mesh geometry={books.a} material={M.bookA} />
      <mesh geometry={books.b} material={M.bookB} />
      <mesh material={M.ceil} position={[0, CEIL, 0]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[5, 5]} /></mesh>
      {/* the cool spill of the night through the window onto the chair and the desk's far edge */}
      <pointLight position={[0, 1.8, WALL_Z + 0.4]} intensity={0.9} distance={3.2} decay={2} color="#8FB4F0" />
      <ShadeLayer build={(s) => {
        s.edge([0, 0.003, FACE + 0.06], [1, 0, 0], [0, 0, 1], 8, 0.35, 0.45);
        s.edge([-2.4, 0.003, 0], [0, 0, 1], [1, 0, 0], 5, 0.35, 0.45);
        s.edge([2.4, 0.003, 0], [0, 0, 1], [-1, 0, 0], 5, 0.35, 0.45);
      }} />
    </group>
  );
};
