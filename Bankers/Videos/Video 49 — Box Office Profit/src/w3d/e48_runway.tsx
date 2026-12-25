// @ts-nocheck
// ★ V48 builder E — THE QUIET RUNWAY AT DAWN: a ploughed strip with its centre line and edge lines, edge lights down both sides, cleared snow banks,
//   snow fields, a windsock, hangars and a tower, fir belts and hills, one aeroplane far off climbing away; the lit airfield sign on its frangible
//   legs. Local: runway along −z, centre line x = 0, ground y = 0.
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd, Glow } from "./kit";
import { B, Cyl, Blob, T, TN, S, planeG } from "./req_kit";
import { Snow } from "./req_snow";
import { V, Pl, Print, Bar, Tube, line, planeIcon, bankG, snowM, lathe, baked, BakedRedraw } from "./e48_kit";
import { Airliner } from "./e48_plane";

export const RW = 7.5, SX = 9.3, SZ = -40;                          // half width; the sign's place
export const SIGN = { w: 2.7, a: 1.12, b: 0.74, y: 0.45, gap: 0.07 }; // the two panels
const upper = () => canvasTex("e48_rs_up3", 2430, 1008, (c, w, h) => { c.fillStyle = "#FFB90A"; c.fillRect(0, 0, w, h); c.strokeStyle = "#14130E"; c.lineWidth = 18; c.strokeRect(34, 34, w - 68, h - 68); line(c, "7.94M", w / 2, 605, 465, { w: 900, color: "#14130E", max: 2140 }); line(c, "FLYERS", w / 2, 870, 175, { w: 800, color: "#14130E", track: 0.08 }); });
const lower = (n) => canvasTex("e48_rs_lo4_" + n, 2430, 666, (c, w, h) => { c.fillStyle = "#0C0D0F"; c.fillRect(0, 0, w, h); c.strokeStyle = "#FFC629"; c.lineWidth = 14; c.strokeRect(30, 30, w - 60, h - 60); line(c, "DOWN", 130, 300, 156, { align: "left", w: 800, color: "#FFC629" }); line(c, "FROM", 130, 532, 156, { align: "left", w: 800, color: "#FFC629" }); if (n) line(c, "8.1M", w - 120, 530, 392, { align: "right", w: 900, color: "#FFC629", max: 1500 }); });
const face = (t, k) => { const m = new THREE.MeshStandardMaterial({ color: "#0A0B0D", roughness: 0.35, emissive: "#FFE9C0", emissiveMap: t, emissiveIntensity: k }); return m; };
const Sign = ({ lit, m }) => {
  const mats = useMemo(() => { const u = upper(), l0 = lower(0), l1 = lower(1); return { off: S("#101215", 0.35), u: [0.55, 1.2].map((k) => face(u, k)), l: [0.55, 1.2].map((k) => face(l0, k)), n: face(l1, 1.2) }; }, []);
  const { w, a, b, y, gap } = SIGN, yb = y + b / 2, ya = y + b + gap + a / 2, H = a + b + gap;
  const up = lit.a <= 0 ? mats.off : mats.u[Math.min(1, lit.a - 1)], lo = lit.b <= 0 ? mats.off : lit.c > 0 ? mats.n : mats.l[Math.min(1, lit.b - 1)];
  return (
    <group position={[SX, 0, SZ]} rotation={[0, -0.12, 0]}>
      <B s={[2.8, 0.1, 0.8]} p={[0, 0.03, -0.05]} m={m.conc} />
      {[-1.12, 0, 1.12].map((x) => <group key={x}><Cyl p={[x, 0.29, -0.1]} r0={0.04} h={0.42} m={m.yellow} /><Cyl p={[x, 0.1, -0.1]} r0={0.085} h={0.03} m={m.steel} /><Cyl p={[x, 0.17, -0.1]} r0={0.052} h={0.04} m={m.steel} /></group>)}
      <V s={[w + 0.16, H + 0.14, 0.26]} p={[0, y + H / 2, -0.14]} m={m.housing} bev={0.02} />
      {[[w + 0.16, 0.075, 0, H + 0.032], [w + 0.16, 0.075, 0, -0.032], [w + 0.16, gap, 0, b + gap / 2]].map(([sw, sh, x, yy], i) => <V key={i} s={[sw, sh, 0.05]} p={[x, y + yy, 0.0]} m={m.alu} bev={0.008} />)}
      {[-1, 1].map((s) => <V key={s} s={[0.08, H + 0.14, 0.05]} p={[s * (w / 2 + 0.04), y + H / 2, 0.0]} m={m.alu} bev={0.008} />)}
      <Print w={w} h={a} p={[0, ya, 0.004]} m={up} /><Print w={w} h={b} p={[0, yb, 0.004]} m={lo} />
      <mesh position={[0, y + H + 0.075, -0.14]} rotation={[0, Math.PI / 2, 0]} scale={[1, 1, 1]} geometry={useMemo(() => bankG(w + 0.14, 0.27, 0.075, 9, 8, 50), [])} material={m.snow} />
      <Tube pts={[[1.3, 0.62, -0.3], [1.38, 0.3, -0.36], [1.5, 0.09, -0.4], [2.0, 0.015, -0.48], [2.5, -0.08, -0.6]]} r={0.018} m={m.rubber} />
      <Blob p={[0, 0.09, 0.1]} w={3.4} d={1.0} k={0.4} />
    </group>
  );
};
// the light's ribbed glass: a warm white core fading to amber at its collar and crown
const lensTex = () => canvasTex("e48_lens", 64, 256, (c, w, h) => { const g = c.createLinearGradient(0, h, 0, 0); g.addColorStop(0, "#C9832E"); g.addColorStop(0.16, "#FFD58E"); g.addColorStop(0.45, "#FFF6E2"); g.addColorStop(0.72, "#FFE3AE"); g.addColorStop(1, "#D9953C"); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let i = 0; i < 23; i += 2) { c.fillStyle = "rgba(150,92,30,0.28)"; c.fillRect(0, h - (i / 27) * h - 3, w, 5); } });
// one conifer: five skirts with ragged hems, snow on their upper faces (vertex colours)
const firG = () => { const parts = [], col = new THREE.Color(); for (let k = 0; k < 6; k++) { const r = 1.55 - k * 0.235, y = 1.0 + k * 0.95, g = new THREE.ConeGeometry(r, 1.75, 18, 3, true); const P = g.attributes.position, C = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) { const t = (P.getY(i) + 0.875) / 1.75, a = Math.atan2(P.getZ(i), P.getX(i)); const j = 1 + 0.2 * Math.sin(a * 7 + k * 2) * (1 - t) + 0.12 * Math.sin(a * 13 + k); P.setXYZ(i, P.getX(i) * j, P.getY(i) - 0.28 * (1 - t) * (0.5 + 0.5 * Math.sin(a * 9 + k)), P.getZ(i) * j); const sn = 0.35 + 0.5 * rnd(i * 7 + k) - 0.55 * (1 - t) + (Math.sin(a * 5 + k * 3) > 0.1 ? 0.25 : 0); col.set("#233C38").lerp(new THREE.Color("#DCE7F5"), Math.max(0, Math.min(0.9, sn))); C.set([col.r, col.g, col.b], i * 3); } g.translate(0, y + 0.875, 0); g.setAttribute("color", new THREE.BufferAttribute(C, 3)); parts.push(g); }
  const tr = new THREE.CylinderGeometry(0.14, 0.2, 1.6, 10, 3, true); tr.translate(0, 0.7, 0); const C = new Float32Array(tr.attributes.position.count * 3); for (let i = 0; i < C.length; i += 3) C.set([0.12, 0.08, 0.06], i); tr.setAttribute("color", new THREE.BufferAttribute(C, 3)); parts.push(tr); const g = mergeGeometries(parts); g.computeVertexNormals(); return g; };
// THE FAR VIEW, baked by ray casting a real height field (scratchpad/e48_bake.py): ridges with rock through the snow and conifers to the treeline, three
// ranges into the haze; over it the dawn sky, two cloud decks in true perspective. Two shells round the runway: u = azimuth, v = elevation (degrees).
const FAR = { az: [-28, 42], c: [3, 1.6, -24] };
const shellG = (R, e0, e1) => { const g = new THREE.PlaneGeometry(1, 1, 70, 24), P = g.attributes.position, uv = g.attributes.uv, D = Math.PI / 180; for (let i = 0; i < P.count; i++) { const a = (FAR.az[0] + (FAR.az[1] - FAR.az[0]) * uv.getX(i)) * D, e = (e0 + (e1 - e0) * uv.getY(i)) * D; P.setXYZ(i, FAR.c[0] + R * Math.cos(e) * Math.sin(a), FAR.c[1] + R * Math.sin(e), FAR.c[2] - R * Math.cos(e) * Math.cos(a)); } return g; };
const FarView = () => {
  const sky = baked("sky.png"), rid = baked("ridges.png");
  const o = useMemo(() => ({ gs: shellG(480, -1, 31), gr: shellG(440, -0.8, 13.2), ms: new THREE.MeshBasicMaterial({ map: sky, side: THREE.DoubleSide, fog: false, toneMapped: false, depthWrite: false }), mr: new THREE.MeshBasicMaterial({ map: rid, side: THREE.DoubleSide, fog: false, toneMapped: false, transparent: true, depthWrite: false }) }), [sky, rid]);
  return <group><mesh geometry={o.gs} material={o.ms} renderOrder={-6} frustumCulled={false} userData={{ noShadow: true }} /><mesh geometry={o.gr} material={o.mr} renderOrder={-4} frustumCulled={false} userData={{ noShadow: true }} /></group>;
};
// the row is phased so that one light stands where the settled camera ends (→ the hall lamp of the next picture)
const LX = 8.7, LZ = -33.547;
export const LIGHTS = [...Array(24)].flatMap((_, i) => [-1, 1].map((s) => [s * LX, LZ + 36 - i * 18]));
/** the edge light standing nearest the settled camera */
export const NEAR_LIGHT = [LX, 0.45, LZ];
export const RunwaySet = ({ f, f0, lit }) => {
  const m = useMemo(() => ({
    asph: T("asphalt_02", 5, { color: "#8A93A3", rough: 0.9 }), snow: snowM(1.8, "#E2E9F4"), field: snowM(7, "#DBE4F1"), white: TN("asphalt_02", 3, "#DCE3EC", { rough: 0.85 }), conc: T("concrete_floor_02", 2, { color: "#A9B2BE" }),
    alu: TN("Metal009", 0.4, "#AEB7C2", { rough: 0.35, metal: 0.8 }), steel: TN("Metal009", 0.4, "#7B8694", { rough: 0.45, metal: 0.7 }), housing: TN("Metal009", 0.6, "#2A3038", { rough: 0.55, metal: 0.4 }), yellow: TN("Metal009", 0.4, "#E2B02B", { rough: 0.5, metal: 0.1 }), rubber: S("#17181A", 0.85),
    lens: new THREE.MeshStandardMaterial({ color: "#4A3C28", roughness: 0.2, emissive: "#FFFFFF", emissiveMap: lensTex(), emissiveIntensity: 0.92 }), wall: TN("box_profile_metal_sheet", 3, "#8FA6C6", { rough: 0.6, metal: 0.2 }), roof: TN("box_profile_metal_sheet", 3, "#4E6485", { rough: 0.6, metal: 0.2 }), plaster: T("concrete_floor_02", 4, { color: "#D3DAE4" }), glass: S("#1A2B44", 0.08, 0.3), door: TN("painted_metal_shutter", 3, "#B9C6D8", { rough: 0.6, metal: 0.2 }),
    orange: TN("Fabric030", 0.3, "#E85A1C", { rough: 0.75 }), sockW: TN("Fabric030", 0.3, "#EEF1F5", { rough: 0.75 }), warm: new THREE.MeshStandardMaterial({ color: "#2A2118", emissive: "#FFD08A", emissiveIntensity: 1.1 }),
  }), []);
  const mk = baked("marks.png", { wrap: true }), mkM = useMemo(() => { mk.repeat.set(1, 440 / 32); return new THREE.MeshStandardMaterial({ map: mk, transparent: true, depthWrite: false, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); }, [mk]);
  const inst = useMemo(() => {
    const mkI = (g, mt, n, fn, ns) => { const o = new THREE.InstancedMesh(g, mt, n), M4 = new THREE.Matrix4(); for (let i = 0; i < n; i++) { fn(i, M4); o.setMatrixAt(i, M4); } o.frustumCulled = false; if (ns) o.userData.noShadow = true; return o; };
    const L = LIGHTS, at = (y) => (i, M4) => M4.makeTranslation(L[i][0], y, L[i][1]);
    const stripes = mkI(planeG(0.9, 11).clone().rotateX(-Math.PI / 2), m.white, 24, (i, M4) => M4.makeTranslation(0, 0.012, 22 - i * 18));
    const fir = new THREE.InstancedMesh(firG(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide }), 420), M4 = new THREE.Matrix4();
    for (let i = 0; i < 420; i++) { const sd = i % 2 ? 1 : -1, back = i >= 300; const x = back ? (rnd(i * 3) - 0.5) * 260 : sd * (42 + 46 * rnd(i * 3)), z = back ? -372 - 34 * rnd(i * 5) : -30 - 330 * rnd(i * 5), s = 1.0 + 0.9 * rnd(i * 7); M4.compose(new THREE.Vector3(x, -0.1, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd(i) * 6), new THREE.Vector3(s, s * (1 + 0.25 * rnd(i * 11)), s)); fir.setMatrixAt(i, M4); } fir.frustumCulled = false;
    return [stripes, fir,
      mkI(new THREE.CylinderGeometry(0.16, 0.18, 0.06, 28), m.steel, L.length, at(0.03)), mkI(new THREE.CylinderGeometry(0.028, 0.028, 0.26, 16), m.yellow, L.length, at(0.18)), mkI(lathe([[0.03, 0], [0.085, 0.02], [0.09, 0.07], [0.075, 0.085]], 32), m.yellow, L.length, at(0.3)),
      mkI(lathe([...[...Array(23)].map((_, i) => { const q = i / 22; return [(0.074 - 0.018 * q * q) * (1 + (i % 2 ? 0.035 : -0.02)), 0.1 * q]; }), [0.05, 0.112], [0.036, 0.126], [0.018, 0.134], [0.001, 0.137]], 32), m.lens, L.length, at(0.383), true)];
  }, []);
  const g = useMemo(() => ({ banks: [bankG(430, 3.6, 0.95, 1, 16, 720), bankG(430, 3.6, 1.05, 7, 16, 720)], low: bankG(9, 2.2, 0.32, 13, 28, 90), lip: bankG(58, 0.9, 0.055, 21, 18, 460), collar: bankG(0.62, 0.4, 0.05, 5, 16, 26), humps: [...Array(9)].map((_, i) => bankG(5 + 5 * rnd(i), 3 + 2 * rnd(i * 3), 0.3 + 0.25 * rnd(i * 5), i * 5, 12, 20)), arch: (() => { const s = new THREE.Shape(); s.moveTo(-15, 0); s.lineTo(-15, 6); s.quadraticCurveTo(0, 12.5, 15, 6); s.lineTo(15, 0); return new THREE.ExtrudeGeometry(s, { depth: 34, bevelEnabled: false, curveSegments: 24 }); })() }), []);
  const t = f - f0, sway = 0.12 * Math.sin(f / 31) + 0.06 * Math.sin(f / 13.7);
  return (
    <group>
      <BakedRedraw /><FarView />
      <Pl w={620} h={620} p={[0, -0.03, -170]} r={[-Math.PI / 2, 0, 0]} m={m.field} ns={false} /><Pl w={14} h={60} p={[15, -0.018, -42]} r={[-Math.PI / 2, 0, 0]} m={m.snow} ns={false} />
      <Pl w={RW * 2 + 1.0} h={440} p={[0, 0, -190]} r={[-Math.PI / 2, 0, 0]} m={m.asph} ns={false} />
      <mesh position={[0, 0.006, -190]} rotation={[-Math.PI / 2, 0, 0]} material={mkM} userData={{ noShadow: true }} renderOrder={1}><planeGeometry args={[RW * 2 + 1.0, 440]} /></mesh>
      {[-1, 1].map((s) => <Pl key={s} w={0.45} h={440} p={[s * (RW - 0.35), 0.012, -190]} r={[-Math.PI / 2, 0, 0]} m={m.white} ns={false} />)}
      {inst.map((o, i) => <primitive key={i} object={o} />)}
      {LIGHTS.slice(0, 40).map(([x, z], i) => <Glow key={i} position={[x, 0.46, z + 0.1]} size={(Math.abs(z - LZ) < 1 ? 0.52 : 0.9) + Math.min(1.6, Math.max(0, -z / 90))} color="#FFE2AE" opacity={Math.abs(z - LZ) < 1 ? 0.13 : 0.5} />)}
      {/* the ploughed banks: left one unbroken; the right one opens round the sign */}
      <mesh position={[-RW - 3.6, -0.03, -190]} geometry={g.banks[0]} material={m.snow} /><mesh position={[RW + 6.6, -0.03, -190]} geometry={g.banks[1]} material={m.snow} />
      <mesh position={[SX + 4.3, -0.02, SZ - 3.4]} rotation={[0, Math.PI / 2, 0]} geometry={g.low} material={m.snow} /><mesh position={[SX + 1.6, -0.03, SZ + 2.1]} rotation={[0, 1.3, 0]} scale={[0.5, 0.6, 0.36]} geometry={g.low} material={m.snow} />
      {g.humps.map((q, i) => <mesh key={i} position={[(i % 2 ? 1 : -1) * (17 + 14 * rnd(i * 3)), -0.04, -20 - 14 * i]} rotation={[0, rnd(i) * 3, 0]} geometry={q} material={m.field} />)}
      {/* the plough's ragged lip along the tarmac's edge, and what the nearest light is made of: bolts, a coupling ring, a cable, a little snow */}
      <mesh position={[RW + 0.62, -0.012, -38]} geometry={g.lip} material={m.snow} />
      <group position={[LX, 0, LZ]}>{[0, 1, 2, 3, 4, 5].map((i) => <Cyl key={i} p={[0.132 * Math.cos(i * 1.047 + 0.3), 0.064, 0.132 * Math.sin(i * 1.047 + 0.3)]} r0={0.011} h={0.012} m={m.alu} seg={6} />)}<Cyl p={[0, 0.082, 0]} r0={0.044} r1={0.05} h={0.045} m={m.steel} /><Cyl p={[0, 0.286, 0]} r0={0.04} h={0.022} m={m.steel} /><Cyl p={[0, 0.384, 0]} r0={0.083} h={0.012} m={m.steel} />{[0, 1, 2, 3].map((i) => <Cyl key={i} p={[0.088 * Math.cos(i * 1.571 + 0.5), 0.36, 0.088 * Math.sin(i * 1.571 + 0.5)]} r0={0.008} h={0.02} m={m.alu} seg={6} />)}<Tube pts={[[0.03, 0.27, 0.02], [0.09, 0.2, 0.05], [0.11, 0.1, 0.06], [0.2, 0.03, 0.02], [0.5, 0.0, -0.1]]} r={0.009} m={m.rubber} /><mesh position={[0.1, -0.012, 0.16]} rotation={[0, 1.2, 0]} geometry={g.collar} material={m.snow} /></group>
      <Sign lit={lit} m={m} />
      {/* the windsock on its mast */}
      <group position={[-12.5, 0, -92]}><Cyl p={[0, 3, 0]} r0={0.06} r1={0.09} h={6} m={m.sockW} /><group position={[0, 5.9, 0]} rotation={[0, 0.5 + sway, -0.28 + sway * 0.4]}>{[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[0.45 + i * 0.7, -0.03 * i * i, 0]} rotation={[0, 0, Math.PI / 2]} material={i % 2 ? m.sockW : m.orange}><cylinderGeometry args={[0.42 - i * 0.055, 0.42 - (i + 1) * 0.055 + 0.055, 0.7, 28, 1, true]} /></mesh>)}</group></group>
      {/* hangars and the tower beyond the left bank */}
      {[[-50, -190], [-86, -200]].map(([x, z], i) => <group key={i} position={[x, 0, z]} rotation={[0, 0.35, 0]}><mesh geometry={g.arch} material={i ? m.roof : m.wall} position={[0, 0, -34]} /><B s={[22, 7, 0.3]} p={[0, 3.5, 0.2]} m={m.door} />{[-7.3, 0, 7.3].map((q) => <B key={q} s={[0.3, 7, 0.4]} p={[q, 3.5, 0.3]} m={m.steel} />)}{[-6, 0, 6].map((q) => <B key={q} s={[2.4, 0.5, 0.2]} p={[q, 7.6, 0.2]} m={m.warm} />)}</group>)}
      <group position={[-25, 0, -205]}><B s={[5, 19, 5]} p={[0, 9.5, 0]} m={m.plaster} /><mesh position={[0, 20.4, 0]} material={m.glass}><cylinderGeometry args={[4.9, 3.9, 3.4, 8]} /></mesh>{[...Array(8)].map((_, i) => { const a = (i + 0.0) * Math.PI / 4; return <Bar key={i} a={[Math.sin(a) * 3.95, 18.7, Math.cos(a) * 3.95]} b={[Math.sin(a) * 4.95, 22.1, Math.cos(a) * 4.95]} r={0.12} m={m.sockW} seg={8} />; })}<Cyl p={[0, 18.5, 0]} r0={4.4} h={0.5} m={m.plaster} seg={8} /><Cyl p={[0, 22.4, 0]} r0={5.2} h={0.6} m={m.snow} seg={8} /><Cyl p={[0, 25, 0]} r0={0.08} h={5} m={m.steel} /><B s={[16, 5, 9]} p={[-7, 2.5, 3]} m={m.plaster} /><B s={[16.4, 0.5, 9.4]} p={[-7, 5.2, 3]} m={m.snow} />{[-13, -10, -7, -4, -1].map((x) => <B key={x} s={[1.8, 1.4, 0.1]} p={[x, 2.8, 7.53]} m={m.warm} />)}</group>
      {/* one aeroplane, far off, climbing away */}
      <Airliner p={[13 + 0.02 * t, 52 + 0.217 * t, -300 - 0.6 * t]} ry={-Math.PI / 2} rz={-0.24} gear={false} lit={0.8} ns />
      <Snow f={t + 300} box={{ c: [4, 6, -44], s: [34, 14, 56] }} n={2200} size={0.05} opacity={0.5} fog={0.01} speed={0.6} />
    </group>
  );
};
