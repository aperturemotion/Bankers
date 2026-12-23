// @ts-nocheck
// ★ V47 rev 3 builder CP — THE GAVEL, ITS SOUND BLOCK AND THE BENCH TOP (Timur, 2026-12-22: "add more texture to the thing that the
//   hammer and the settlement is located on, make sure that the hammer hits the wooden thing with the right side, and also make the design
//   of the hammer and the wooden thing a lot more detailed with some carvings").
//   · THE BENCH TOP: a solid rosewood-walnut slab (real PBR wood, grain along the bench at true scale, a varnish clearcoat, a moulded
//     round-over on its edges) with a navy leather desk pad (grained leather, a gold-tooled double border and corner fleurons, a stitched
//     welt) under the papers; the sound block stands on the bare wood.
//   · THE GAVEL: a lathe-turned hardwood head (domed striking faces with a chamfer, two inset brass bands, incised rings, a swelling
//     body and a CARVED REEDED centre collar), a turned handle (brass ferrule, bead and cove at the head, a slim tapered shaft, a carved
//     fluted grip, a bead and a brass end cap). Real geometry carvings (vertex-displaced), not a texture.
//   · THE SOUND BLOCK: 160 mm turned block — a foot bead, a fillet, a CARVED TWISTED-GADROON band round its side, a bead, a round-over,
//     a routed groove on the top with an inlaid brass ring, flat-sawn grain across the top, green felt under it.
//   · The strike: the gavel is held at its handle end (the hand stays out of frame); it rises off the block rolling upright, then swings
//     down about the wrist so its FLAT FACE lands square on the block (head axis vertical at impact — pose(), checked frame by frame).
import React, { useMemo } from "react";
import * as THREE from "three";
import { pbrMat } from "./ceq_pbr";
import { canvasTex } from "./kit";
import { bevelBox } from "./mx";

const GL = 0.2765;   // head centre → the handle's end cap (the hand holds it there)
export const HEAD_HALF = 0.0625;
export const BLOCK_H = 0.036;

// rev 3b: the wood maps sharp at 1080×1920 — trilinear mipmaps and 16× anisotropic filtering on every map (the shared loader sets 8)
const sharp = (m) => { for (const t of [m.map, m.normalMap, m.roughnessMap]) if (t) { t.anisotropy = 16; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; } return m; };
export const useGavelMats = () => useMemo(() => ({
  wood: sharp(pbrMat("wood_table_001_2k", [1 / 0.22, 1 / 0.22], { color: "#E8D2C0", rough: 0.42, ns: 0.8, env: 0.9, phys: { clearcoat: 0.75, clearcoatRoughness: 0.22 } })),
  woodTop: sharp(pbrMat("wood_table_001_2k", [1 / 0.32, 1 / 0.32], { color: "#E8D2C0", rough: 0.45, ns: 0.8, env: 0.9, phys: { clearcoat: 0.7, clearcoatRoughness: 0.25 } })),
  // the bench top: the 4096² Poly Haven map (CC0) at 1.25 m a tile — ≈ 1.8 texels per screen pixel at the close-up, so the grain is always
  // minified through the mip chain (smooth, no stair-steps), never magnified; a gentler normal
  slab: sharp(pbrMat("wood_table_001_4k", [1 / 1.25, 1 / 1.25], { color: "#DCC2AE", rough: 0.5, ns: 0.45, env: 0.8, phys: { clearcoat: 0.6, clearcoatRoughness: 0.34 } })),
  brass: pbrMat("Metal009", [6, 6], { color: "#CDA45C", rough: 0.26, metal: 1, env: 1.3, ns: 0.25 }),
  felt: pbrMat("Fabric030", [1 / 0.08, 1 / 0.08], { color: "#2C5A3C", rough: 1, ns: 0.6 }),
}), []);

// a lathe in metres (u round the circumference, v along the profile — the wood's long grain runs along v), with an optional carving:
// disp(y, θ) → radial offset (m)
const lathe = (pts, seg, disp = null) => {
  const g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
  const rMax = Math.max(...pts.map((q) => q[0])), uv = g.attributes.uv, p = g.attributes.position, n = pts.length;
  let len = 0; const cum = [0]; for (let i = 1; i < n; i++) { len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); cum.push(len); }
  for (let i = 0; i < uv.count; i++) { const j = i % n; uv.setXY(i, uv.getX(i) * 2 * Math.PI * rMax, cum[j]); }
  if (disp) for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.hypot(x, z);
    if (r < 1e-6) continue;
    const th = Math.atan2(x, z), s = (r + disp(y, th)) / r; p.setX(i, x * s); p.setZ(i, z * s);
  }
  uv.needsUpdate = true; g.computeVertexNormals(); return g;
};
const band = (y, a, b, e) => { const s = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t)); return s((y - a) / e) * s((b - y) / e); };
const range = (a, b, n, f) => [...Array(n + 1)].map((_, i) => f(a + ((b - a) * i) / n));

// ── the head: 125 mm, symmetric about its middle (y = 0); the striking faces at y = ±0.0625
const headPts = () => {
  const half = [[0, -0.0625], [0.012, -0.0624], [0.019, -0.0621], [0.024, -0.0616], [0.0262, -0.0607], [0.0276, -0.0593], [0.0281, -0.0578],
    [0.0281, -0.0562], [0.0272, -0.0558], [0.0272, -0.0492], [0.0281, -0.0488],   // the brass band's seat
    [0.0285, -0.046], [0.0278, -0.0445], [0.0286, -0.043], [0.0279, -0.0415], [0.0288, -0.040],   // two incised rings
    [0.0294, -0.034], [0.0299, -0.026], [0.0302, -0.018], [0.0303, -0.0135], [0.0296, -0.0125], [0.0296, -0.0115],   // the swell, a step
    ...range(-0.0108, 0, 18, (y) => [0.0309, y])];   // the reeded collar (rows for the carving)
  const mirror = half.slice(0, -1).reverse().map(([r, y]) => [r, -y]);
  return [...half, ...mirror];
};
const headGeo = () => {
  const g = lathe(headPts(), 160, (y, th) => {
    const w = band(y, -0.0104, 0.0104, 0.0016);
    if (w <= 0) return 0;
    const q = 0.5 + 0.5 * Math.cos(th * 24);   // 24 reeds round the collar
    return -0.00125 * Math.pow(q, 5) * w;
  });
  // the striking faces show end grain across them (planar UVs), not a sunburst
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) if (Math.abs(p.getY(i)) > 0.0612) uv.setXY(i, p.getX(i) * 0.6 + 0.2, p.getZ(i) * 0.6 + 0.2);
  uv.needsUpdate = true; return g;
};
const headBandGeo = () => lathe([[0.0271, -0.0557], [0.0289, -0.0556], [0.0293, -0.0545], [0.0294, -0.0525], [0.0293, -0.0505], [0.0289, -0.0494], [0.0271, -0.0493]], 96);
// ── the handle (y from the head's centre axis outward): a brass ferrule, a bead and cove, the shaft, a carved fluted grip, an end bead
const handlePts = () => [[0, 0.026], [0.0098, 0.026], [0.0098, 0.04], [0.0112, 0.042], [0.0118, 0.0455], [0.0108, 0.049], [0.0094, 0.052],
  [0.0103, 0.055], [0.0091, 0.059], [0.0082, 0.068], [0.0076, 0.10], [0.0077, 0.14], [0.0086, 0.17],
  ...range(0.176, 0.246, 28, (y) => [0.0095 + 0.0022 * Math.sin(Math.PI * (y - 0.176) / 0.07), y]),
  [0.0093, 0.252], [0.0105, 0.256], [0.0118, 0.261], [0.0112, 0.266], [0.0099, 0.268], [0, 0.268]];
const handleGeo = () => lathe(handlePts(), 96, (y, th) => {
  const w = band(y, 0.179, 0.243, 0.008);
  if (w <= 0) return 0;
  const g = 0.5 + 0.5 * Math.cos(th * 10 + (y - 0.176) * 0);   // ten flutes along the grip
  return -0.0011 * Math.pow(g, 3) * w;
});
const ferruleGeo = () => lathe([[0.0096, 0.0272], [0.0106, 0.0275], [0.0108, 0.031], [0.0108, 0.0372], [0.0106, 0.0398], [0.0096, 0.0402]], 64);
const capGeo = () => lathe([[0.0096, 0.2665], [0.0106, 0.2672], [0.0109, 0.2715], [0.0098, 0.2745], [0.007, 0.276], [0, 0.2765]], 64);
// ── the sound block
const blockPts = () => [[0, 0], [0.074, 0], [0.0772, 0.001], [0.0789, 0.0028], [0.0791, 0.0045], [0.078, 0.0063], [0.0756, 0.0072], [0.0752, 0.0088],
  [0.0762, 0.0098], ...range(0.0105, 0.0255, 30, (y) => [0.0764, y]), [0.0752, 0.0262], [0.0756, 0.0278], [0.0765, 0.0292], [0.0758, 0.0306],
  [0.0744, 0.0315], [0.0735, 0.0332], [0.0716, 0.0347], [0.069, 0.0357], [0.066, 0.036], [0.0578, 0.036], [0.0574, 0.0352], [0.0556, 0.0349],
  [0.0538, 0.0352], [0.0534, 0.036], [0.034, 0.036], [0.0333, 0.0355], [0.0327, 0.036], [0.0, 0.0358]];
const blockGeo = () => {
  const g = lathe(blockPts(), 192, (y, th) => {
    const w = band(y, 0.0102, 0.0258, 0.0012);
    if (w <= 0) return 0;
    const g2 = 0.5 + 0.5 * Math.cos(th * 40 + (y - 0.0105) * 260);   // forty twisted gadroons
    return -0.0016 * Math.pow(g2, 2.5) * w;
  });
  // flat-sawn grain across the top (planar UVs in metres), not a sunburst
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) if (p.getY(i) >= 0.0345 && Math.hypot(p.getX(i), p.getZ(i)) < 0.07) uv.setXY(i, p.getZ(i) + 0.3, p.getX(i) + 0.3);
  uv.needsUpdate = true; return g;
};

/** the gavel's pose: hand (the handle end, world-local), yaw (handle direction), pitch (−: head up), roll (π/2: head lying on its side) */
export const gavelHeadAt = (hand, yaw, pitch) => {
  const x = -GL * Math.cos(pitch), y = -GL * Math.sin(pitch);
  return [hand[0] + x * Math.cos(yaw), hand[1] + y, hand[2] - x * Math.sin(yaw)];
};
export const handFor = (head, yaw, pitch) => { const h0 = gavelHeadAt([0, 0, 0], yaw, pitch); return [head[0] - h0[0], head[1] - h0[1], head[2] - h0[2]]; };

export const GavelSet = ({ at, pose }) => {
  const M = useGavelMats();
  const head = useMemo(headGeo, []), hb = useMemo(headBandGeo, []), handle = useMemo(handleGeo, []), fer = useMemo(ferruleGeo, []), cap = useMemo(capGeo, []), block = useMemo(blockGeo, []);
  const ring = useMemo(() => new THREE.TorusGeometry(0.0556, 0.0009, 12, 192), []);
  const { hand, yaw, pitch, roll } = pose;
  return (
    <group position={at}>
      {/* felt pad and the block */}
      <mesh position={[0, 0.001, 0]} material={M.felt}><cylinderGeometry args={[0.0775, 0.0775, 0.002, 96]} /></mesh>
      <mesh position={[0, 0.002, 0]} geometry={block} material={M.woodTop} />
      <mesh position={[0, 0.002 + 0.0352, 0]} rotation={[Math.PI / 2, 0, 0]} geometry={ring} material={M.brass} />
      {/* the gavel, about the hand at its handle end */}
      <group position={hand} rotation={[0, yaw, 0]}><group rotation={[0, 0, pitch]}><group rotation={[roll, 0, 0]}><group position={[-GL, 0, 0]}>
        <mesh geometry={head} material={M.wood} />
        <mesh geometry={hb} material={M.brass} />
        <mesh geometry={hb} material={M.brass} rotation={[Math.PI, 0, 0]} />
        {/* the handle's axis is local +x: the lathe's y turned onto x */}
        <group rotation={[0, 0, -Math.PI / 2]}>
          <mesh geometry={handle} material={M.wood} />
          <mesh geometry={fer} material={M.brass} />
          <mesh geometry={cap} material={M.brass} />
        </group>
      </group></group></group></group>
    </group>
  );
};

// ── the bench top: the slab with planar UVs in metres (grain along x), a round-over on its edges, the leather desk pad
const slabGeo = (w, h, d) => {
  const g = bevelBox(w, h, d, 0.012, 4).clone(), p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    if (ay >= ax && ay >= az) uv.setXY(i, p.getZ(i), p.getX(i));
    else if (az >= ax) uv.setXY(i, p.getY(i), p.getX(i));
    else uv.setXY(i, p.getZ(i), p.getY(i));
  }
  uv.needsUpdate = true; return g;
};
const padTex = () => canvasTex("cp_deskpad_v2", 1536, 1344, (c, w, h) => {
  c.fillStyle = "#1D2A42"; c.fillRect(0, 0, w, h);
  // aniline dye: a few broad soft tone shifts (no spots), and the hide's fine pores
  for (let i = 0; i < 14; i++) { const x = ((i * 0.618) % 1) * w, y = ((i * 0.377 + 0.2) % 1) * h, r = 260 + (i % 5) * 70; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${i % 2 ? "255,255,255" : "0,0,0"},0.05)`); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); }
  for (let i = 0; i < 26000; i++) { const x = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1, y = ((Math.sin(i * 78.233) * 12543.123) % 1 + 1) % 1; c.fillStyle = `rgba(0,0,0,0.10)`; c.fillRect(x * w, y * h, 1, 1); }
  const gold = (lw, inset) => { c.strokeStyle = "#C9A55A"; c.lineWidth = lw; c.strokeRect(inset, inset, w - 2 * inset, h - 2 * inset); };
  // the stitched welt round the edge, then a double gold-tooled border and a dotted roll between
  c.strokeStyle = "rgba(10,16,28,0.8)"; c.lineWidth = 10; c.strokeRect(14, 14, w - 28, h - 28);
  c.setLineDash([14, 10]); c.strokeStyle = "#B7BCC6"; c.lineWidth = 3; c.strokeRect(30, 30, w - 60, h - 60); c.setLineDash([]);
  gold(7, 64); gold(3, 84);
  c.fillStyle = "#C9A55A"; for (let x = 104; x < w - 100; x += 18) { c.beginPath(); c.arc(x, 96, 3, 0, 7); c.fill(); c.beginPath(); c.arc(x, h - 96, 3, 0, 7); c.fill(); }
  for (let y = 114; y < h - 100; y += 18) { c.beginPath(); c.arc(96, y, 3, 0, 7); c.fill(); c.beginPath(); c.arc(w - 96, y, 3, 0, 7); c.fill(); }
  gold(3, 110);
  // corner fleurons: a tooled four-petal flower with a dot centre
  for (const [x, y] of [[150, 150], [w - 150, 150], [150, h - 150], [w - 150, h - 150]]) {
    c.save(); c.translate(x, y); c.fillStyle = "#C9A55A";
    for (let k = 0; k < 4; k++) { c.rotate(Math.PI / 2); c.beginPath(); c.ellipse(0, -16, 7, 15, 0, 0, 7); c.fill(); }
    c.beginPath(); c.arc(0, 0, 5, 0, 7); c.fillStyle = "#1D2A42"; c.fill(); c.restore();
  }
});
export const PAD = { x0: -0.44, x1: 0.15, z0: -6.75, z1: -6.18, th: 0.003 };
export const BenchTop = ({ y0 = 1.2, y1 = 1.266 }) => {
  const M = useGavelMats();
  const slab = useMemo(() => slabGeo(6.0, y1 - y0, 1.45), [y0, y1]);
  const leather = useMemo(() => {
    const t = padTex(), m = pbrMat("brown_leather", [1 / 0.18, 1 / 0.18], { rough: 0.62, ns: 1.1, env: 0.6, noDiff: true });
    m.map = t; m.color = new THREE.Color("#FFFFFF"); return m;
  }, []);
  const pw = PAD.x1 - PAD.x0, pd = PAD.z1 - PAD.z0;
  const padG = useMemo(() => { const g = bevelBox(pw, PAD.th, pd, 0.0014, 2).clone(); const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / pw + 0.5, 0.5 - p.getZ(i) / pd); uv.needsUpdate = true; return g; }, []);
  return (
    <group>
      <mesh position={[0, (y0 + y1) / 2, -6.475]} geometry={slab} material={M.slab} />
      <mesh position={[(PAD.x0 + PAD.x1) / 2, y1 + PAD.th / 2, (PAD.z0 + PAD.z1) / 2]} geometry={padG} material={leather} />
    </group>
  );
};
