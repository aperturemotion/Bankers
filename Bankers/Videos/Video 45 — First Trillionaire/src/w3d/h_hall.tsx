// @ts-nocheck
// ★ V41 builder H — THE BANKING HALL the domino line runs through (the station's local frame; the line starts at the origin, runs −z):
//   · the floor: polished black and deep-navy marble slabs (1.2 m, veined, hairline joints), clear-coated, with a soft mirror of the
//     room laid over it (three's Reflector at 0.22) — the blocks stand in their own reflections;
//   · inlaid brass lines either side of the whole domino path (0.36 m off its centre line, 22 mm wide, 12 mm proud: a brass edging);
//   · at the near edge: brass stanchions (weighted foot, turned post, ball finial) with a deep-blue velvet rope, left of the lane;
//   · the left wall (x −5.2) and the far right wall (x 29): a walnut dado of raised panels with skirting and chair rail, deep-blue silk
//     damask above, stone pilasters every 4 m (base, shaft, capital), a three-step cornice at 7.6 m, arched openings in every other bay
//     (stone surrounds, deep reveals) onto a further gallery that dissolves into the blue fog; warm brass wall sconces on the pilasters
//     (backplate, curved arm, fabric drum shade lit from within, a soft wash on the wall) — the small warm practicals;
//   · no ceiling in view (the walls rise into the dark blue above the cornice) and an end wall at z −58 deep in the fog (no visible edge).
//   Architecture never casts the key's shadow (userData.noShadow; only the floor receives it).
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { canvasTex, rnd, Glow, FOG } from "./kit";
import { BLK, pathAt, PATH_LEN } from "./h_chain";
import { marbleTex, marbleLightTex, marbleRough, panelTex, damaskTex, stoneTex, washTex, blobTex } from "./h_tex";
import { Shade } from "./a_shade";

// the pale marble runner under the start of the line (its far edge falls in the gap between blocks 20 and 21, before the gold plinth)
export const RUNNER = { x0: -1.05, x1: 1.05, z0: -6.15, z1: 2.6 };
export const HALL = { xl: -5.2, xr: 29, z0: -58, z1: 9, h: 9.6, dado: 1.05, cornice: 7.6, pil: 4 };
const ns = { noShadow: true };
// ── geometry helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────
const prep = (g) => { const n = g.index ? g.toNonIndexed() : g; if (!n.attributes.uv) n.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n.attributes.position.count * 2), 2)); return n; };
const merge = (list) => mergeGeometries(list.map(prep));
const box = (w, h, d, x, y, z) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); return g.toNonIndexed(); };
// a box whose UVs are in metres (u along its long horizontal axis, v up), so textures repeat by size
const boxM = (w, h, d, x, y, z, per = 1, perV = per) => {
  const g = new THREE.BoxGeometry(w, h, d); const p = g.attributes.position, uv = g.attributes.uv, n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const nx = Math.abs(n.getX(i)), ny = Math.abs(n.getY(i)), px = p.getX(i) + x, py = p.getY(i) + y, pz = p.getZ(i) + z;
    if (ny > 0.5) uv.setXY(i, px / per, pz / per); else if (nx > 0.5) uv.setXY(i, pz / per, py / perV); else uv.setXY(i, px / per, py / perV);
  }
  g.translate(x, y, z); return g.toNonIndexed();
};
/** move every vertex of g (non-indexed) through fn(x, y, z) → [x, y, z]; flip = the map is a reflection (swap each triangle's winding);
 *  uvf(x, y, z) → [u, v] from the ORIGINAL coordinates */
const remap = (g0, fn, flip, uvf) => {
  const g = g0.index ? g0.toNonIndexed() : g0, p = g.attributes.position, n = p.count;
  const P = new Float32Array(n * 3), U = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), q = fn(x, y, z); P.set(q, i * 3); if (uvf) U.set(uvf(x, y, z), i * 2); }
  if (flip) for (let t = 0; t < n; t += 3) for (let k = 0; k < 3; k++) { const a = (t + 1) * 3 + k, b = (t + 2) * 3 + k; const v = P[a]; P[a] = P[b]; P[b] = v; if (k < 2) { const a2 = (t + 1) * 2 + k, b2 = (t + 2) * 2 + k; const w = U[a2]; U[a2] = U[b2]; U[b2] = w; } }
  const o = new THREE.BufferGeometry(); o.setAttribute("position", new THREE.BufferAttribute(P, 3)); o.setAttribute("uv", new THREE.BufferAttribute(uvf ? U : new Float32Array(n * 2), 2));
  o.computeVertexNormals(); return o;
};
const lathe = (pts, seg = 28) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg).toNonIndexed();

// ── materials ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
let MT = null;
const mats = () => {
  if (MT) return MT;
  const rep = (t, x, y) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.anisotropy = 8; c.needsUpdate = true; return c; };
  const fl = marbleTex(); fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.anisotropy = 8;
  const fr = marbleRough(); fr.wrapS = fr.wrapT = THREE.RepeatWrapping;
  MT = {
    floor: new THREE.MeshPhysicalMaterial({ map: fl, color: "#E2E8F4", roughness: 0.42, metalness: 0, clearcoat: 0.75, clearcoatRoughness: 0.07, envMapIntensity: 0.3 }),
    runner: (() => { const t = marbleLightTex(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return new THREE.MeshPhysicalMaterial({ map: t, color: "#FFFFFF", roughness: 0.38, metalness: 0, clearcoat: 0.8, clearcoatRoughness: 0.07, envMapIntensity: 0.25 }); })(),
    brass: new THREE.MeshStandardMaterial({ color: "#C99C4E", metalness: 0.9, roughness: 0.28, envMapIntensity: 1.2 }),
    brassD: new THREE.MeshStandardMaterial({ color: "#8E6A2E", metalness: 0.85, roughness: 0.4 }),
    rope: new THREE.MeshStandardMaterial({ color: "#16306A", roughness: 0.82, envMapIntensity: 0.4 }),
    wall: new THREE.MeshStandardMaterial({ map: rep(damaskTex(), 1 / 0.9, 1 / 0.9), color: "#C8D2E6", roughness: 0.82 }),
    panel: new THREE.MeshStandardMaterial({ map: rep(panelTex(), 1 / 1.6, 1 / 0.84), color: "#D9CABA", roughness: 0.5, envMapIntensity: 0.55 }),
    wood: new THREE.MeshStandardMaterial({ color: "#2A190E", roughness: 0.45, envMapIntensity: 0.55 }),
    stone: new THREE.MeshStandardMaterial({ map: rep(stoneTex(), 1, 1), color: "#B4C0D4", roughness: 0.6 }),
    trim: new THREE.MeshStandardMaterial({ map: rep(stoneTex(), 1, 1), color: "#A4B0C6", roughness: 0.6 }),
    reveal: new THREE.MeshStandardMaterial({ color: "#1E2E4E", roughness: 0.85 }),
    ceil: new THREE.MeshStandardMaterial({ color: "#14223C", roughness: 0.9 }),
    beam: new THREE.MeshStandardMaterial({ color: "#22324F", roughness: 0.85 }),
    shade: new THREE.MeshStandardMaterial({ color: "#D9A15C", roughness: 0.9, emissive: new THREE.Color("#FF9A3C"), emissiveIntensity: 1.5, side: THREE.DoubleSide }),
    shadeIn: new THREE.MeshBasicMaterial({ color: "#FFD9A0", side: THREE.BackSide, toneMapped: false }),
    wash: new THREE.MeshBasicMaterial({ map: washTex(), color: "#FFB46A", transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  };
  return MT;
};
// the further gallery seen through the arches: a haze card (the blue fog thickening into a dim room: floor glow, a far arcade)
const hazeTex = () => canvasTex("h_haze", 512, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0A2347"); g.addColorStop(0.55, "#123A72"); g.addColorStop(0.86, "#1B4A86"); g.addColorStop(1, "#173F75");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  // a far arcade's ghost (pilasters and arches) in the haze
  c.fillStyle = "rgba(6,22,48,0.35)";
  for (let k = 0; k < 3; k++) { const x = (k + 0.5) * w / 3; c.fillRect(x - 18, h * 0.3, 36, h * 0.7); }
  c.strokeStyle = "rgba(6,22,48,0.3)"; c.lineWidth = 14; for (let k = 0; k < 2; k++) { const x = (k + 1) * w / 3; c.beginPath(); c.arc(x, h * 0.46, w / 6 - 18, Math.PI, 0); c.stroke(); }
  const s = c.createRadialGradient(w / 2, h * 0.62, 10, w / 2, h * 0.62, w * 0.7); s.addColorStop(0, "rgba(120,160,220,0.16)"); s.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = s; c.fillRect(0, 0, w, h);
});

// ── the walls (merged per material, built once) ───────────────────────────────────────────────────────────────────────────────
let ARCH = null;
const ARCH_W = 2.3, ARCH_SPRING = 4.1, ARCH_SILL = 0.0;
export const PIL_Z = (() => { const o = []; for (let z = 7; z >= HALL.z0 + 1; z -= HALL.pil) o.push(z); return o; })();
const arch = () => {
  if (ARCH) return ARCH;
  const G = { wall: [], panel: [], wood: [], stone: [], trim: [], reveal: [], ceil: [], beam: [] };
  const L = HALL.z1 - HALL.z0, zc = (HALL.z0 + HALL.z1) / 2, T = 0.35, Hh = HALL.h;
  for (const [xi, s] of [[HALL.xl, -1], [HALL.xr, 1]]) {
    // the wall itself (an extruded shape with an arched opening in every other bay), its outer face at xi + s·T
    const sh = new THREE.Shape(); sh.moveTo(HALL.z0, 0); sh.lineTo(HALL.z1, 0); sh.lineTo(HALL.z1, Hh); sh.lineTo(HALL.z0, Hh); sh.lineTo(HALL.z0, 0);
    const holes = [];
    for (let k = 0; k < PIL_Z.length - 1; k++) if (k % 2 === 1) {
      const zcen = (PIL_Z[k] + PIL_Z[k + 1]) / 2, hw = ARCH_W / 2;
      const p = new THREE.Path(); p.moveTo(zcen - hw, ARCH_SILL); p.lineTo(zcen + hw, ARCH_SILL); p.lineTo(zcen + hw, ARCH_SPRING); p.absarc(zcen, ARCH_SPRING, hw, 0, Math.PI, false); p.lineTo(zcen - hw, ARCH_SILL);
      sh.holes.push(p); holes.push(zcen);
    }
    // the shape is (z, y); its extrusion (0 … T) becomes the thickness, outward from the inner face xi
    const eg = remap(new THREE.ExtrudeGeometry(sh, { depth: T, bevelEnabled: false, curveSegments: 20 }), (X, Y, Z) => [xi + s * Z, Y, X], s > 0, (X, Y) => [X, Y]);
    G.wall.push(eg);
    const fx = (d) => xi - s * d;   // a point d metres in front of the wall's inner face
    // dado: skirting, panels, chair rail (broken by the arches)
    const runs = []; let z0 = HALL.z0;
    for (const zc2 of [...holes].sort((a, b) => a - b)) { runs.push([z0, zc2 - ARCH_W / 2 - 0.22]); z0 = zc2 + ARCH_W / 2 + 0.22; }
    runs.push([z0, HALL.z1]);
    for (const [a, b] of runs) {
      const len = b - a, m = (a + b) / 2; if (len <= 0.05) continue;
      G.wood.push(box(0.06, 0.22, len, fx(0.03), 0.11, m));
      G.panel.push(boxM(0.03, 0.8, len, fx(0.015), 0.22 + 0.4 + 0.0, m, 1));
      G.wood.push(box(0.08, 0.07, len, fx(0.04), HALL.dado - 0.02, m));
      G.wood.push(box(0.05, 0.03, len, fx(0.025), HALL.dado + 0.03, m));
    }
    // pilasters: base, shaft (stone), capital
    for (const z of PIL_Z) {
      G.stone.push(boxM(0.16, HALL.cornice - 0.9, 0.56, fx(0.08), 0.45 + (HALL.cornice - 0.9) / 2, z, 1));
      G.stone.push(box(0.24, 0.42, 0.7, fx(0.12), 0.21, z));
      G.trim.push(box(0.26, 0.06, 0.74, fx(0.13), 0.45, z));
      G.trim.push(box(0.24, 0.16, 0.68, fx(0.12), HALL.cornice - 0.52, z));
      G.trim.push(box(0.28, 0.08, 0.76, fx(0.14), HALL.cornice - 0.4, z));
    }
    // the cornice: three steps
    G.trim.push(box(0.2, 0.18, L, fx(0.1), HALL.cornice - 0.27, zc));
    G.trim.push(box(0.32, 0.12, L, fx(0.16), HALL.cornice - 0.12, zc));
    G.trim.push(box(0.46, 0.14, L, fx(0.23), HALL.cornice + 0.01, zc));
    G.wall.push(boxM(0.04, Hh - HALL.cornice - 0.08, L, fx(0.02), HALL.cornice + 0.08 + (Hh - HALL.cornice - 0.08) / 2, zc, 1));
    // the arches: a stone surround (an arched ring, two jambs) proud of the wall, the reveal lining the opening
    for (const zc2 of holes) {
      const hw = ARCH_W / 2;
      const ring = new THREE.Shape(); ring.absarc(0, 0, hw + 0.2, 0, Math.PI, false); ring.lineTo(-hw, 0); ring.absarc(0, 0, hw, Math.PI, 0, true); ring.lineTo(hw + 0.2, 0);
      const rg = remap(new THREE.ExtrudeGeometry(ring, { depth: 0.07, bevelEnabled: false, curveSegments: 20 }), (X, Y, Z) => [xi - s * Z, ARCH_SPRING + Y, zc2 + X], s < 0, (X, Y) => [X, Y]);
      G.stone.push(rg);
      for (const q of [-1, 1]) G.stone.push(box(0.07, ARCH_SPRING, 0.2, fx(0.035), ARCH_SPRING / 2, zc2 + q * (hw + 0.1)));
      G.stone.push(box(0.1, 0.38, 0.32, fx(0.05), ARCH_SPRING + hw + 0.16, zc2));   // the keystone
    }
  }
  // the ceiling and its beams (a 4 m grid, deep in the dark above the cornice)
  // the end wall (deep in the fog)
  G.wall.push(boxM(HALL.xr - HALL.xl + 0.8, Hh, 0.35, (HALL.xl + HALL.xr) / 2, Hh / 2, HALL.z0 - 0.17, 1));
  const out = {}; for (const k of Object.keys(G)) out[k] = G[k].length ? merge(G[k]) : null;
  out.holes = PIL_Z.slice(0, -1).map((z, k) => (k % 2 === 1 ? (z + PIL_Z[k + 1]) / 2 : null)).filter((z) => z !== null);
  ARCH = out; return ARCH;
};

// ── the brass inlays along the domino path (two lines, ±0.36 m, 22 mm wide, 12 mm proud) ──────────────────────────────────────
const INLAY = { off: 0.36, w: 0.022, h: 0.012, step: 0.15 };
let INL = null;
const inlayGeo = () => {
  if (INL) return INL;
  const pos = [], nor = [];
  const S0 = -0.7, S1 = PATH_LEN - 0.25;
  const at = (s) => { if (s < 0) { const p = pathAt(0); return { x: p.x - p.hx * s * -1, z: p.z - p.hz * -s, hx: p.hx, hz: p.hz }; } return pathAt(s); };
  for (const side of [-1, 1]) {
    let prev = null;
    for (let s = S0; s <= S1 + 1e-6; s += INLAY.step) {
      const p = at(Math.min(s, S1)), rx = -p.hz, rz = p.hx;       // right of heading
      const cx = p.x + side * INLAY.off * rx, cz = p.z + side * INLAY.off * rz;
      const a = [cx - rx * INLAY.w / 2, cz - rz * INLAY.w / 2], b = [cx + rx * INLAY.w / 2, cz + rz * INLAY.w / 2];
      if (prev) {
        const [pa, pb] = prev, y = INLAY.h;
        // top
        pos.push(pa[0], y, pa[1], a[0], y, a[1], pb[0], y, pb[1], pb[0], y, pb[1], a[0], y, a[1], b[0], y, b[1]); for (let q = 0; q < 6; q++) nor.push(0, 1, 0);
        // the two sides (outward normals ± right)
        pos.push(pa[0], 0, pa[1], a[0], 0, a[1], pa[0], y, pa[1], pa[0], y, pa[1], a[0], 0, a[1], a[0], y, a[1]); for (let q = 0; q < 6; q++) nor.push(-rx, 0, -rz);
        pos.push(pb[0], 0, pb[1], pb[0], y, pb[1], b[0], 0, b[1], b[0], 0, b[1], pb[0], y, pb[1], b[0], y, b[1]); for (let q = 0; q < 6; q++) nor.push(rx, 0, rz);
      }
      prev = [a, b];
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2)); g.computeBoundingSphere();
  INL = g; return g;
};

// ── stanchions with a velvet rope (left of the lane) ──────────────────────────────────────────────────────────────────────────
export const STAN = { x: -4.3, z: [2.4, 0.2, -2.0, -4.2, -6.4, -8.6, -10.8], h: 0.86 };
const Stanchions = () => {
  const M = mats();
  const post = useMemo(() => lathe([[0.001, 0], [0.12, 0], [0.125, 0.012], [0.11, 0.028], [0.055, 0.042], [0.022, 0.058], [0.017, 0.08], [0.017, STAN.h - 0.07], [0.024, STAN.h - 0.06], [0.019, STAN.h - 0.045], [0.001, STAN.h - 0.045]], 32), []);
  const ropes = useMemo(() => {
    const out = [];
    for (let i = 0; i < STAN.z.length - 1; i++) {
      const a = STAN.z[i], b = STAN.z[i + 1], top = STAN.h - 0.09;
      const pts = Array.from({ length: 21 }, (_, j) => { const t = j / 20; return new THREE.Vector3(STAN.x, top - 0.17 * 4 * t * (1 - t), a + (b - a) * t); });
      out.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.016, 10, false));
    }
    return mergeGeometries(out);
  }, []);
  const shade = useMemo(() => { const s = new Shade(); STAN.z.forEach((z) => s.floor("blob", [STAN.x + 0.04, 0.0085, z - 0.03], 0.36, 0.36, 0, 0.55)); return s.meshes(); }, []);
  return (
    <group>
      {shade.map((m, i) => <primitive key={i} object={m} />)}
      {STAN.z.map((z, i) => (
        <group key={i} position={[STAN.x, 0, z]}>
          <mesh geometry={post} material={M.brass} />
          <mesh position={[0, STAN.h - 0.01, 0]} material={M.brass}><sphereGeometry args={[0.038, 20, 14]} /></mesh>
          <mesh position={[0, STAN.h - 0.09, 0]} rotation-y={Math.PI / 2} material={M.brassD}><torusGeometry args={[0.027, 0.006, 8, 18]} /></mesh>
        </group>
      ))}
      <mesh geometry={ropes} material={M.rope} />
    </group>
  );
};

// ── wall sconces on the pilasters (both walls), 2.9 m up ──────────────────────────────────────────────────────────────────────
const SC_Y = 2.9;
const Sconce = ({ x, z, s }) => {
  const M = mats();
  const arm = useMemo(() => {
    const pts = []; for (let k = 0; k <= 12; k++) { const t = k / 12; pts.push(new THREE.Vector3(0, -0.08 + 0.2 * Math.sin(t * Math.PI / 2), 0.03 + 0.2 * (1 - Math.cos(t * Math.PI / 2)) + 0.06 * t)); }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.011, 10, false);
  }, []);
  // local: +z out of the wall
  return (
    <group position={[x, SC_Y, z]} rotation-y={s < 0 ? Math.PI / 2 : -Math.PI / 2}>
      <mesh position={[0, -0.05, 0.012]} material={M.brass} userData={ns}><boxGeometry args={[0.11, 0.24, 0.024]} /></mesh>
      <mesh position={[0, -0.05, 0.026]} material={M.brassD} userData={ns}><cylinderGeometry args={[0.022, 0.022, 0.012, 16]} /></mesh>
      <mesh geometry={arm} material={M.brass} userData={ns} />
      <mesh position={[0, 0.13, 0.29]} material={M.brass} userData={ns}><cylinderGeometry args={[0.018, 0.022, 0.05, 14]} /></mesh>
      {/* the drum shade, lit from within (its inside a warm glow, its fabric lit through), the bulb hidden */}
      <mesh position={[0, 0.2, 0.29]} material={M.shade} userData={ns}><cylinderGeometry args={[0.085, 0.105, 0.16, 28, 1, true]} /></mesh>
      <mesh position={[0, 0.2, 0.29]} material={M.shadeIn} userData={ns}><cylinderGeometry args={[0.083, 0.103, 0.158, 28, 1, true]} /></mesh>
      <mesh position={[0, 0.12, 0.29]} rotation-x={-Math.PI / 2} material={M.brassD} userData={ns}><ringGeometry args={[0.1, 0.106, 28]} /></mesh>
      {/* its warm wash on the wall above and below */}
      <mesh position={[0, 0.2, 0.004]} material={M.wash} userData={ns}><planeGeometry args={[1.1, 1.6]} /></mesh>
      <Glow position={[0, 0.2, 0.3]} size={0.75} color="#FFA850" opacity={0.6} />
    </group>
  );
};

/** <Hall /> — the room (static) */
export const Hall = () => {
  const M = mats(), A = arch();
  const W = HALL.xr - HALL.xl, Lz = HALL.z1 - HALL.z0, xc = (HALL.xl + HALL.xr) / 2, zc = (HALL.z0 + HALL.z1) / 2;
  // (the floor and runner only RECEIVE: flagged noShadow so ShadowAll never makes the floor cast onto itself — under the near spot's
  //  perspective shadow camera that self-shadowing blacked the whole pool out)
  // the floor: the dark slabs everywhere except the RUNNER (rev 1b) — a band of pale blue-grey veined marble under the start of the line,
  // framed in brass, so the near blocks' shadows read on polished stone (on the black slabs only the mirror showed)
  const rect = (x0, x1, z0, z1) => { const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0, 1, 1); g.rotateX(-Math.PI / 2); g.translate((x0 + x1) / 2, 0, (z0 + z1) / 2);
    const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 0.6) / 2.4, (p.getZ(i) + 0.6) / 2.4); return g; };
  const R = RUNNER;
  const floorGeo = useMemo(() => mergeGeometries([rect(HALL.xl, R.x0, HALL.z0, HALL.z1), rect(R.x1, HALL.xr, HALL.z0, HALL.z1), rect(R.x0, R.x1, HALL.z0, R.z0), rect(R.x0, R.x1, R.z1, HALL.z1)]), []);
  const runnerGeo = useMemo(() => { const g = new THREE.PlaneGeometry(R.x1 - R.x0, R.z1 - R.z0, 1, 1); g.rotateX(-Math.PI / 2); g.translate((R.x0 + R.x1) / 2, 0, (R.z0 + R.z1) / 2);
    const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - R.x0) / 2.1, (p.getZ(i) - R.z0) / 2.1); return g; }, []);
  const runnerEdge = useMemo(() => { const e = 0.024, h = 0.01, L = R.z1 - R.z0, Wd = R.x1 - R.x0;
    return merge([box(e, h, L + e, R.x0, h / 2, (R.z0 + R.z1) / 2), box(e, h, L + e, R.x1, h / 2, (R.z0 + R.z1) / 2), box(Wd + e, h, e, (R.x0 + R.x1) / 2, h / 2, R.z0), box(Wd + e, h, e, (R.x0 + R.x1) / 2, h / 2, R.z1)]); }, []);
  // the polished marble's mirror: a Reflector pass laid over the floor at low opacity (half resolution)
  const refl = useMemo(() => {
    const sh = { ...Reflector.ReflectorShader, fragmentShader: Reflector.ReflectorShader.fragmentShader.replace("blendOverlay( base.rgb, color ), 1.0 )", "blendOverlay( base.rgb, color ), 0.17 )") };
    const r = new Reflector(new THREE.PlaneGeometry(W, Lz), { textureWidth: 540, textureHeight: 960, color: 0x8A94A4, clipBias: 0.003, multisample: 0, shader: sh });
    r.material.transparent = true; r.material.depthWrite = false; r.material.polygonOffset = true; r.material.polygonOffsetFactor = -1; r.material.polygonOffsetUnits = -1;
    r.rotation.x = -Math.PI / 2; r.position.set(xc, 0.004, zc); r.userData.noShadow = true; r.renderOrder = 1;
    return r;
  }, []);
  // contact darks: every wall's foot, every pilaster's base
  const shade = useMemo(() => {
    const s = new Shade();
    for (const [xi, sg] of [[HALL.xl, -1], [HALL.xr, 1]]) {
      s.edge([xi - sg * 0.06, 0.009, zc], [0, 0, 1], [-sg, 0, 0], Lz, 0.5, 0.5);
      PIL_Z.forEach((z) => s.floor("rect", [xi - sg * 0.2, 0.009, z], 0.55, 1.0, 0, 0.45));
    }
    return s.meshes();
  }, []);
  const haze = useMemo(() => new THREE.MeshBasicMaterial({ map: hazeTex(), fog: true }), []);
  return (
    <group>
      <mesh geometry={floorGeo} material={M.floor} receiveShadow userData={ns} />
      <mesh geometry={runnerGeo} material={M.runner} receiveShadow userData={ns} />
      <mesh geometry={runnerEdge} material={M.brass} />
      <primitive object={refl} />
      {shade.map((m, i) => <primitive key={i} object={m} />)}
      <mesh geometry={inlayGeo()} material={M.brass} />
      {["wall", "panel", "wood", "stone", "trim", "reveal", "ceil", "beam"].map((k) => A[k] && <mesh key={k} geometry={A[k]} material={M[k]} userData={ns} />)}
      {/* the further galleries through the arches: a haze card 3 m behind each wall */}
      {[[HALL.xl - 3.2, Math.PI / 2], [HALL.xr + 3.2, -Math.PI / 2]].map(([x, ry], i) => A.holes.map((z, j) => (
        <mesh key={i + "_" + j} position={[x, ARCH_SPRING * 0.62, z]} rotation-y={ry} material={haze} userData={ns}><planeGeometry args={[4.2, ARCH_SPRING * 1.6]} /></mesh>
      )))}
      {/* the floor beyond the arches (dark marble running on into the haze) */}
      {[HALL.xl - 1.8, HALL.xr + 1.8].map((x, i) => <mesh key={"bf" + i} position={[x, 0.0, zc]} rotation-x={-Math.PI / 2} material={M.floor} userData={ns}><planeGeometry args={[3.2, Lz]} /></mesh>)}
      {PIL_Z.map((z, i) => <Sconce key={"l" + i} x={HALL.xl - 0.16} z={z} s={-1} />)}
      {PIL_Z.map((z, i) => <Sconce key={"r" + i} x={HALL.xr + 0.16} z={z} s={1} />)}
      <Stanchions />
    </group>
  );
};
