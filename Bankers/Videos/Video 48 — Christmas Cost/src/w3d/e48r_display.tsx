// @ts-nocheck
// ★ V48 revision 1, builder E — THE AAA BOOKINGS DISPLAY on the check-in counter: a deep walnut case with brass corners, fillet and screws on two brass
//   posts; behind its glass a relief map of the United States (real outline, real heights, brass state lines, engraved water lines), two red pins and a
//   closed brass rail of small bulbs between them. A model airliner rides the rail out and back while the voice names the round trip, the bulbs
//   lighting behind it; it comes to rest at the top of the rail as the price comes. The figures are raised lit letters with brass returns, standing off the map.
//   Local frame: the map's sea at z 0, the case's front at z 0.058, centre of the visible map at (0, 0). Metres.
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd } from "./kit";
import { S, T, TN, Cyl, B } from "./req_kit";
import { V, planeIcon, screenMat, Tube } from "./e48_kit";
import { rmap, Letters, textW, frameGeo, arcRun, Soft } from "./e48r_kit";
import { GLYPH } from "./e48r_glyphs";
import { MAP_W, MAP_H, GW, GH, OUTLINE, CITY, HEIGHTS } from "./e48r_mapdata";

const cl = (x) => Math.max(0, Math.min(1, x)), ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
// the case: outer size, the moulding's face, the header rail; the map's visible centre is the group's origin
export const CASE = { w: 0.83, h: 0.672, f: 0.036, head: 0.07 };
const IW = CASE.w - 2 * CASE.f, IH = CASE.h - 2 * CASE.f, VH = IH - CASE.head - 0.007, CYO = (CASE.head + 0.007) / 2;    // the case's middle above the map's
const HY = VH / 2 + 0.007 + CASE.head / 2;
const RAIL = 0.027;
// ── the rail: a slim closed loop from pin to pin, bowed north as a long flight is drawn on a flat map ─────────────────────────────
const EAST = [0.3126, 0.1527]; // the eastern pin: Portland, Maine, in the map's own projection (its rail clears the figures; Boston's ran against the last 0)
const railCurve = (() => { let c; return () => (c ??= (() => {
  const A = EAST, Bp = CITY.SEA, dx = Bp[0] - A[0], dy = Bp[1] - A[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, e = 0.016, pts = [];
  // starts at the crown of the northern line, out to the western pin, back along the southern line, round the eastern pin and up to the crown
  for (let i = 0; i < 72; i++) { const a = (i / 72 + 0.25) * 2 * Math.PI, s = (1 - Math.cos(a)) / 2, q = -e + (L + 2 * e) * s, sn = Math.sin(a), off = sn > 0 ? 0.021 * Math.pow(sn, 0.66) : -0.021 * Math.pow(-sn, 0.5), bow = 0.013 * Math.sin(Math.PI * s); pts.push(new THREE.Vector3(A[0] + ux * q + uy * off * -1 * -1, A[1] + uy * q - ux * off + bow, RAIL)); }
  const k = new THREE.CatmullRomCurve3(pts, true, "centripetal"); k.arcLengthDivisions = 800; k.updateArcLengths(); return k; })()); })();
const NB = 60;

const hAt = (i, j) => (parseInt(HEIGHTS.substr((j * GW + i) * 2, 2), 16) / 255) * 1.3;
const reliefGeo = () => {
  const g = new THREE.PlaneGeometry(MAP_W, MAP_H, GW - 1, GH - 1), P = g.attributes.position;
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) P.setZ(j * GW + i, 0.0062 + 0.0125 * hAt(i, j)); return g;   // shading comes from the normal map, so the plane's own normals stay
};
const landEdge = () => mergeGeometries(OUTLINE.map((o) => { const s = new THREE.Shape(); for (let i = 0; i < o.length; i += 2) s[i ? "lineTo" : "moveTo"](o[i], o[i + 1]); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 0.0052, bevelEnabled: true, bevelThickness: 0.0006, bevelSize: 0.0013, bevelOffset: 0, bevelSegments: 2 }); }));

// ── the model airliner, seen from above: nose +y, back toward +z, span ≈ 0.074 m
const airliner = () => {
  const pts = [[0, 0.0425], [0.0011, 0.0418], [0.0027, 0.0395], [0.0041, 0.0355], [0.0047, 0.03], [0.0048, 0.018], [0.0048, -0.012], [0.0043, -0.022], [0.003, -0.033], [0.0014, -0.0405], [0, -0.0425]].map(([r, y]) => new THREE.Vector2(r, y)).reverse();
  const body = new THREE.LatheGeometry(pts, 28), slab = (p, d, z, bev = 0.0005) => { const s = new THREE.Shape(); p.forEach(([x, y], i) => s[i ? "lineTo" : "moveTo"](x, y)); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 2 }); g.translate(0, 0, z); return g; };
  const wing = (s) => { const w = [[0.003, 0.0125], [0.0135, 0.0035], [0.0365, -0.0135], [0.037, -0.0175], [0.0165, -0.0085], [0.003, -0.0075]].map(([x, y]) => [x * s, y]); const g = slab(s > 0 ? w.reverse() : w, 0.0011, -0.0018), P = g.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, P.getZ(i) + 0.075 * Math.abs(P.getX(i))); g.computeVertexNormals(); return g; };
  const tail = (s) => { const w = [[0.001, -0.0285], [0.0145, -0.0385], [0.0147, -0.0412], [0.001, -0.0375]].map(([x, y]) => [x * s, y]); return slab(s > 0 ? w.reverse() : w, 0.0008, 0.0005, 0.0004); };
  const fin = slab([[-0.026, 0.002], [-0.0395, 0.0148], [-0.0432, 0.0148], [-0.0395, 0.002]], 0.001, -0.0005, 0.0003); { const P = fin.attributes.position; for (let i = 0; i < P.count; i++) { const a = P.getX(i), b = P.getY(i), c = P.getZ(i); P.setXYZ(i, c, a, b); } fin.computeVertexNormals(); }
  const lets = [1, -1].map((s) => slab(s > 0 ? [[0.0364, -0.0168], [0.0378, -0.0182], [0.0378, -0.0152], [0.0366, -0.0128]] : [[-0.0366, -0.0128], [-0.0378, -0.0152], [-0.0378, -0.0182], [-0.0364, -0.0168]], 0.0034, 0.0008, 0.0002));
  const eng = [1, -1].map((s) => { const g = new THREE.CylinderGeometry(0.00235, 0.0019, 0.0105, 18); g.translate(s * 0.0142, 0.0055, -0.0028); return g; }), cowl = [1, -1].map((s) => { const g = new THREE.TorusGeometry(0.00205, 0.00055, 8, 20); g.rotateX(Math.PI / 2); g.translate(s * 0.0142, 0.0108, -0.0028); return g; });
  const wind = new THREE.CylinderGeometry(0.00355, 0.00445, 0.0024, 20, 1, true, -0.95, 1.9); wind.translate(0, 0.0364, 0.00028);
  const nl = (gs) => mergeGeometries(gs.map((g) => { const q = g.index ? g.toNonIndexed() : g; for (const a of Object.keys(q.attributes)) if (!["position", "normal", "uv"].includes(a)) q.deleteAttribute(a); return q; }));
  return { white: nl([body, wing(1), wing(-1), ...eng]), navy: nl([fin, tail(1), tail(-1), ...lets]), brass: nl(cowl), glass: nl([wind]) };
};

// the soft shadow the figures throw on the map (the lamp above and to the left), one small sheet a figure
const shadowTex = (key, s, cap, track, w, h) => canvasTex("e48r_sh_" + key, 1024, Math.round((1024 * h) / w), (c, W, H) => {
  const k = W / w, em = cap / 0.7; c.clearRect(0, 0, W, H); c.save(); c.shadowColor = "rgba(1,6,18,0.95)"; c.shadowBlur = 0.0085 * k; c.shadowOffsetX = W * 2 + 0.004 * k; c.shadowOffsetY = 0.0055 * k; c.fillStyle = "#000"; c.translate(W / 2 - W * 2, H / 2 + (cap / 2) * k);
  let x = -textW(s, track) / 2; for (const ch of s) { c.beginPath(); for (const q of GLYPH[ch].c) { for (let i = 0; i < q.length; i += 2) c[i ? "lineTo" : "moveTo"]((q[i] + x) * em * k, -q[i + 1] * em * k); c.closePath(); } c.fill("nonzero"); x += GLYPH[ch].w + track; } c.restore();
});
const Figure = ({ s, cap, track = 0, y, face, side, q, z = 0.0235, depth = 0.0125, k = 1 }) => {
  const w = (textW(s, track) * cap) / 0.7 + 0.05, h = cap + 0.055, t = shadowTex(s, s, cap, track, w, h), sm = useMemo(() => new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, fog: false }), [t]);
  const on = q > 0, e = 1 - (1 - q) * (1 - q);
  return (
    <group visible={on} position={[0, y, 0]}>
      <mesh position={[0, 0, 0.0215]} renderOrder={3} material={sm} userData={{ noShadow: true }}><planeGeometry args={[w, h]} /></mesh>
      <group position={[0, 0, z - 0.014 * (1 - e)]} scale={0.94 + 0.06 * e}><Letters s={s} cap={cap} track={track} depth={depth} p={[0, -cap / 2, 0]} face={face} side={side} /></group>
    </group>
  );
};
/** q1, q2: 0…1 how far each figure has come up; fly 0…1 the plane's way round the rail */
export const BookingsDisplay = ({ p, fly, q1, q2, floor }) => {
  const m = useMemo(() => ({
    walnut: T("walnut_veneer", 0.5, { color: "#8A6A54", rough: 0.5, env: 0.9 }), dark: T("american_walnut_veneer", 0.6, { color: "#5A4334", rough: 0.6 }), brass: TN("Metal009", 0.12, "#CE9F50", { rough: 0.26, metal: 0.94, ns: 0.25, env: 1.1 }), bright: TN("Metal009", 0.12, "#E2B765", { rough: 0.22, metal: 0.95, ns: 0.2, env: 1.25 }),
    sea: new THREE.MeshStandardMaterial({ map: rmap("map_diff.jpg", { srgb: true }), normalMap: rmap("map_nor.jpg"), roughnessMap: rmap("map_mr.jpg"), metalnessMap: rmap("map_mr.jpg"), metalness: 0.5, roughness: 1.15, envMapIntensity: 0.5, emissive: "#FFFFFF", emissiveMap: rmap("map_diff.jpg", { srgb: true }), emissiveIntensity: 0.1, color: "#A6B7D4" }),
    enamel: TN("painted_plaster_wall", 0.4, "#0B2B62", { rough: 0.6, ns: 0.15, env: 0.5 }), lamp: new THREE.MeshStandardMaterial({ color: "#FFF3DA", emissive: "#FFE2AE", emissiveIntensity: 1.5, roughness: 0.5 }), pin: new THREE.MeshPhysicalMaterial({ color: "#B3121C", roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1 }), steel: S("#C9D0D8", 0.25, 0.9),
    ivory: new THREE.MeshStandardMaterial({ color: "#FFF6E4", emissive: "#FFF0D2", emissiveIntensity: 0.62, roughness: 0.45 }), gold: new THREE.MeshStandardMaterial({ color: "#F2AC3A", emissive: "#FF9E1C", emissiveIntensity: 0.5, roughness: 0.4 }), head: new THREE.MeshStandardMaterial({ color: "#FFF4DE", emissive: "#FFEFD0", emissiveIntensity: 0.5, roughness: 0.45 }),
    white: new THREE.MeshPhysicalMaterial({ color: "#F4F7FB", roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 0.9 }), navy: new THREE.MeshPhysicalMaterial({ color: "#C4252B", roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.1 }), black: S("#0A0E14", 0.2, 0.2),
    glass: new THREE.MeshPhysicalMaterial({ color: "#DCE8F8", roughness: 0.04, transparent: true, opacity: 0.045, depthWrite: false, envMapIntensity: 1.6, clearcoat: 1, clearcoatRoughness: 0.03 }), socket: S("#8A6630", 0.35, 0.85),
  }), []);
  const land = useMemo(() => { const q = m.sea.clone(); q.alphaMap = rmap("map_mask.png"); q.alphaTest = 0.5; return q; }, [m]);
  const g = useMemo(() => {
    const { w, h, f } = CASE;
    return { relief: reliefGeo(), edge: landEdge(), plane: airliner(),
      wood: frameGeo(w, h, [[[0, -0.034], [0, 0.043]], [[0, 0.043], ...arcRun(0.009, 0.046, 0.009, Math.PI, Math.PI / 2, 10).map(([a, b]) => [a, b + 0.003]), [0.0225, 0.058]], [[0.0225, 0.058], [0.0232, 0.0545]], arcRun(0.0305, 0.0545, 0.0073, Math.PI, 1.5 * Math.PI, 8)]),
      fillet: frameGeo(w, h, [arcRun(0.0325, 0.0465, 0.0025, Math.PI, 0, 10), [[0.035, 0.0465], [0.036, 0.0]]]),
      rail: new THREE.TubeGeometry(railCurve(), 420, 0.0017, 9, true),
      bulbs: (() => { const o = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0043, 16, 12), new THREE.MeshBasicMaterial({ color: "#FFFFFF", toneMapped: false }), NB), k = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0025, 0.0031, 0.0055, 12), S("#8A6630", 0.35, 0.85), NB), M = new THREE.Matrix4(); for (let i = 0; i < NB; i++) { const q = railCurve().getPointAt((i + 0.5) / NB); M.makeTranslation(q.x, q.y, RAIL + 0.0065); o.setMatrixAt(i, M); o.setColorAt(i, new THREE.Color("#553C1C")); M.makeRotationX(Math.PI / 2).setPosition(q.x, q.y, RAIL + 0.0015); k.setMatrixAt(i, M); } o.frustumCulled = k.frustumCulled = false; o.userData.noShadow = true; return [o, k]; })(),
      studs: (() => { const l = Object.keys(CITY).filter((k) => k !== "BOS" && k !== "SEA"), o = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0026, 14, 10), m.bright, l.length), M = new THREE.Matrix4(); l.forEach((k, i) => { const [x, y] = CITY[k], u = Math.round((x / MAP_W + 0.5) * (GW - 1)), v = Math.round((0.5 - y / MAP_H) * (GH - 1)); M.makeTranslation(x, y, 0.0068 + 0.0125 * hAt(u, v)); o.setMatrixAt(i, M); }); o.frustumCulled = false; return o; })() };
  }, []);
  // the plane on the rail, the bulbs lit behind it
  const c = railCurve(), t = cl(fly), P = c.getPointAt(t % 1), D0 = c.getTangentAt(t % 1), hd = Math.atan2(D0.y, D0.x) - Math.PI / 2;
  const lit = useMemo(() => new THREE.Color("#FFE3A6"), []), off = useMemo(() => new THREE.Color("#5A3F1C"), []), tmp = useMemo(() => new THREE.Color(), []);
  for (let i = 0; i < NB; i++) { tmp.copy(off).lerp(lit, ss(0, 0.03, t - (i + 0.5) / NB + 0.004)); g.bulbs[0].setColorAt(i, tmp); } g.bulbs[0].instanceColor.needsUpdate = true;
  const { w, h, f, head } = CASE, post = [-0.105, 0.105], bot = CYO - h / 2, wl = (textW("AAA BOOKINGS", 0.045) * 0.043) / 0.7;
  const icon = canvasTex("e48r_hicon", 256, 256, (k, W, H) => { k.clearRect(0, 0, W, H); planeIcon(k, W / 2, H / 2, 236, Math.PI / 2, "#F0C36C"); }), im = useMemo(() => new THREE.MeshStandardMaterial({ map: icon, alphaTest: 0.5, emissive: "#FFFFFF", emissiveMap: icon, emissiveIntensity: 0.45, roughness: 0.4 }), [icon]);
  return (
    <group position={p}>
      {/* the case: walnut moulding, brass fillet, the back board, corner plates and screws */}
      <group position={[0, CYO, 0]}>
        <mesh geometry={g.wood} material={m.walnut} /><mesh geometry={g.fillet} material={m.brass} /><B s={[w - 0.004, h - 0.004, 0.012]} p={[0, 0, -0.028]} m={m.dark} />
        {[-1, 1].map((sx) => [-1, 1].map((sy) => <group key={sx + "" + sy}>{[[0.062, 0.0125, sx * (w / 2 - 0.0165 - 0.0232), sy * (h / 2 - 0.0152)], [0.0125, 0.062, sx * (w / 2 - 0.0152), sy * (h / 2 - 0.0165 - 0.0232)]].map(([a, b, x, y], i) => <V key={i} s={[a, b, 0.0022 + i * 0.0006]} p={[x, y, 0.0592]} m={m.brass} bev={0.0009} />)}
          {[[0.0555, 0.0152], [0.0152, 0.0555], [0.0152, 0.0152]].map(([a, b], i) => <group key={i} position={[sx * (w / 2 - a), sy * (h / 2 - b), 0.061]} rotation={[0, 0, 0.5 + i * 1.1 + sx]}><mesh rotation={[Math.PI / 2, 0, 0]} material={m.bright}><cylinderGeometry args={[0.0034, 0.0038, 0.0018, 22]} /></mesh><mesh position={[0, 0, 0.0009]} material={m.black}><boxGeometry args={[0.0058, 0.0009, 0.0006]} /></mesh></group>)}</group>))}
      </group>
      {/* the header: navy enamel, a brass bead, AAA BOOKINGS in raised lit letters */}
      <V s={[IW, head, 0.03]} p={[0, HY, 0.012]} m={m.enamel} bev={0.002} />{[[IW - 0.018, 0.0012, 0, head / 2 - 0.008], [IW - 0.018, 0.0012, 0, -head / 2 + 0.008], [0.0012, head - 0.016, -IW / 2 + 0.009, 0], [0.0012, head - 0.016, IW / 2 - 0.009, 0]].map(([a, b, x, y], i) => <mesh key={i} position={[x, HY + y, 0.0275]} material={m.brass}><boxGeometry args={[a, b, 0.0014]} /></mesh>)}
      <Letters s="AAA BOOKINGS" cap={0.043} track={0.045} depth={0.008} bev={0.001} p={[0.031, HY - 0.0215, 0.0272]} face={m.head} side={m.brass} /><mesh position={[0.031 - wl / 2 - 0.04, HY, 0.0285]} material={im} userData={{ noShadow: true }}><planeGeometry args={[0.05, 0.05]} /></mesh>
      {/* the lamp bar under the header, shining down the map */}
      <mesh position={[0, VH / 2 + 0.0035, 0.034]} rotation={[0, 0, Math.PI / 2]} material={m.brass}><cylinderGeometry args={[0.0062, 0.0062, IW - 0.002, 24, 1, false, 0, Math.PI * 2]} /></mesh><mesh position={[0, VH / 2 - 0.0022, 0.032]} material={m.lamp} userData={{ noShadow: true }}><boxGeometry args={[IW - 0.03, 0.0026, 0.0056]} /></mesh>
      {/* the map */}
      <mesh material={m.sea} position={[0, 0, 0]}><planeGeometry args={[MAP_W, MAP_H]} /></mesh><mesh geometry={g.edge} material={m.brass} /><mesh geometry={g.relief} material={land} /><primitive object={g.studs} />
      {/* pins, rail, bulbs, plane */}
      {[CITY.SEA, EAST].map((k, i) => <group key={i} position={[k[0], k[1], 0.006]} rotation={[-0.16, i ? 0.12 : -0.12, 0]}><mesh position={[0, 0, 0.015]} rotation={[Math.PI / 2, 0, 0]} material={m.steel}><cylinderGeometry args={[0.0012, 0.0005, 0.03, 12]} /></mesh><mesh position={[0, 0, 0.034]} material={m.pin}><sphereGeometry args={[0.0088, 32, 24]} /></mesh></group>)}
      <mesh geometry={g.rail} material={m.brass} /><primitive object={g.bulbs[1]} /><primitive object={g.bulbs[0]} />
      {[0.13, 0.37, 0.63, 0.87].map((q) => { const a = c.getPointAt(q); return <mesh key={q} position={[a.x, a.y, RAIL / 2]} rotation={[Math.PI / 2, 0, 0]} material={m.brass}><cylinderGeometry args={[0.0013, 0.0013, RAIL, 10]} /></mesh>; })}
      <group position={[P.x, P.y, RAIL + 0.0115]} rotation={[0, 0, hd]} scale={[0.82, 0.82, 1]}><mesh position={[0, 0, -0.006]} material={m.brass}><boxGeometry args={[0.004, 0.012, 0.006]} /></mesh>
        <group rotation={[0, 0.2, 0]} scale={0.98}><mesh geometry={g.plane.white} material={m.white} /><mesh geometry={g.plane.navy} material={m.navy} /><mesh geometry={g.plane.brass} material={m.bright} /><mesh geometry={g.plane.glass} material={m.black} /></group></group>
      {/* the figures */}
      {/* air: a third of the +14% cap height above it and below it; the price clears the rail and ROUND TRIP */}
      <Figure s="$1,000" cap={0.128} y={0.0663} q={q1} face={m.ivory} side={m.bright} /><Figure s="ROUND TRIP" cap={0.0445} track={0.05} y={-0.0553} q={q1} face={m.ivory} side={m.bright} depth={0.009} />
      <Figure s="+14%" cap={0.111} y={-0.1685} q={q2} face={m.gold} side={m.bright} />
      {/* the glass */}
      <mesh position={[0, 0, 0.0525]} renderOrder={8} material={m.glass} userData={{ noShadow: true }}><planeGeometry args={[IW, VH]} /></mesh>
      {/* two turned brass posts on the counter, the cable running off its back edge */}
      {post.map((x) => { const y0 = floor - p[1], y1 = bot; return <group key={x} position={[x, 0, 0.004]}><Cyl p={[0, y0 + 0.004, 0]} r0={0.04} r1={0.043} h={0.008} m={m.brass} /><Cyl p={[0, y0 + 0.013, 0]} r0={0.018} r1={0.03} h={0.012} m={m.brass} /><Cyl p={[0, (y0 + y1) / 2, 0]} r0={0.0095} h={y1 - y0} m={m.brass} /><mesh position={[0, y0 + 0.07, 0]} scale={[1, 0.6, 1]} material={m.bright}><sphereGeometry args={[0.0165, 28, 18]} /></mesh><Cyl p={[0, y1 - 0.004, 0]} r0={0.026} r1={0.016} h={0.012} m={m.brass} /><Soft p={[0.006, y0 + 0.002, 0]} w={0.15} d={0.13} k={0.55} /></group>; })}
      <Tube pts={[[0.26, bot + 0.004, -0.02], [0.262, bot - 0.08, -0.03], [0.264, floor - p[1] + 0.04, -0.06], [0.268, floor - p[1] + 0.006, -0.13], [0.272, floor - p[1] + 0.005, -0.24], [0.274, floor - p[1] + 0.003, -0.325], [0.275, floor - p[1] - 0.05, -0.345], [0.275, floor - p[1] - 0.3, -0.35]]} r={0.0035} m={m.black} />
    </group>
  );
};
