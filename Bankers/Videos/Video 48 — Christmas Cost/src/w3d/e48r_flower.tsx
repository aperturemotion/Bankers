// @ts-nocheck
// ★ V48 revision 1, builder E — THE POINSETTIA on the check-in counter, modelled as the plant grows: six flower heads on their own stems, each three
//   whorls of veined, folded, wavy-edged bracts (small and steep inside, broad and flat outside, deep red in the throat) round a tuft of yellow-lipped
//   buds; broad veined green leaves on red stalks below; a nursery pot with soil in a wrap of crinkled gold foil, tied with a navy satin ribbon.
//   Stands on y = 0 at p, about 0.30 wide and 0.27 high.
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex, rnd } from "./kit";
import { S, T, TN } from "./req_kit";
import { rmap, ribbonGeo, Soft } from "./e48r_kit";

const cl = (x) => Math.max(0, Math.min(1, x)), ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
/** a blade of length 1 along +y, its face toward +z: outline with a drawn-out tip and a few shallow teeth, a fold along the midrib, wavy margins, a drooping tip */
const bladeGeo = ({ wide = 0.29, bend = 0.55, fold = 0.32, wave = 0.05, tooth = 0.09, twist = 0, ph = 0, nu = 22, nv = 10, dark = 0.2 }) => {
  const P = [], U = [], C = [], I = []; let y = 0, z = 0;
  for (let i = 0; i <= nu; i++) {
    const t = i / nu, a = bend * (1.35 * t * t - 0.18); if (i) { y += Math.cos(a) / nu; z -= Math.sin(a) / nu; }
    let w = wide * 2.42 * Math.pow(t + 0.004, 0.62) * Math.pow(1 - t, 0.82) * (0.35 + 0.65 * ss(0, 0.2, t));
    for (let j = 0; j <= nv; j++) {
      const q = (j / nv) * 2 - 1, aq = Math.abs(q), sd = q < 0 ? 0 : 1.7;
      const te = 1 + tooth * aq * aq * (Math.exp(-(((t - 0.36 - 0.05 * sd) / 0.05) ** 2)) + 0.85 * Math.exp(-(((t - 0.56 - 0.04 * sd) / 0.045) ** 2)) - 0.55 * Math.exp(-(((t - 0.47 - 0.045 * sd) / 0.045) ** 2)));
      const x = q * w * te, up = fold * aq * w * (1 - 0.55 * aq) * (1 - 0.35 * t) + wave * aq * aq * Math.sin(t * 13 + ph + sd * 2.1) * ss(0.05, 0.3, t) * (1 - 0.5 * t) - 0.05 * aq * aq * w;
      const tw = twist * t; P.push(x * Math.cos(tw) - up * Math.sin(tw), y - up * Math.sin(a) * 0.0, z + x * Math.sin(tw) + up * Math.cos(tw)); U.push((q + 1) / 2, t);
      const k = (dark + (1 - dark) * ss(0.02, 0.5, t)) * (0.94 + 0.06 * aq); C.push(k, k, k);
    }
  }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + 1, c = a + nv + 1, d = c + 1; I.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
};
const Y = new THREE.Vector3(0, 1, 0), qe = (x, y, z, o = "XYZ") => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, o));
// the heads: [azimuth, how far out, height, size]; the first stands highest in the middle
const HEADS = [[0, 0.004, 0.236, 1.0], [0.55, 0.062, 0.205, 0.95], [1.75, 0.066, 0.212, 0.9], [2.95, 0.063, 0.2, 0.96], [4.2, 0.066, 0.207, 0.9], [5.4, 0.064, 0.196, 0.97]];
// the whorls of a head: [count, length, lift from the flat (rad), start angle, height above the head]
const WHORL = [[8, 0.079, 0.06, 0, -0.004], [6, 0.062, 0.42, 0.42, 0.001], [5, 0.041, 0.82, 0.1, 0.005]];

export const PoinsettiaR = ({ p, s = 1, ry = 0 }) => {
  const parts = useMemo(() => {
    const bm = new THREE.MeshPhysicalMaterial({ color: "#9C6A6C", specularIntensity: 0.45, map: rmap("bract_diff.jpg", { srgb: true }), normalMap: rmap("bract_nor.jpg"), normalScale: new THREE.Vector2(1.5, 1.5), roughness: 0.6, side: THREE.DoubleSide, vertexColors: true, envMapIntensity: 0.35, emissive: "#FFFFFF", emissiveMap: rmap("bract_diff.jpg", { srgb: true }), emissiveIntensity: 0.05 });
    const lm = new THREE.MeshStandardMaterial({ color: "#B9C4B4", map: rmap("leaf_diff.jpg", { srgb: true }), normalMap: rmap("leaf_nor.jpg"), normalScale: new THREE.Vector2(1, 1), roughness: 0.42, side: THREE.DoubleSide, vertexColors: true, envMapIntensity: 0.6 });
    const bg = [0, 1, 2, 3].map((v) => bladeGeo({ wide: 0.27 + 0.03 * rnd(v * 7), bend: 0.5 + 0.35 * rnd(v * 3 + 1), fold: 0.3 + 0.14 * rnd(v * 5), wave: 0.03 + 0.028 * rnd(v * 11), tooth: v % 2 ? 0.13 : 0.05, twist: 0.4 * (rnd(v * 13) - 0.5), ph: v * 2.3 }));
    const lg = [0, 1, 2].map((v) => bladeGeo({ wide: 0.31, bend: 0.75 + 0.3 * rnd(v * 3), fold: 0.34, wave: 0.03, tooth: 0.16, twist: 0.3 * (rnd(v * 17) - 0.5), ph: v * 1.9, dark: 0.55 }));
    const B = bg.map(() => []), L = lg.map(() => []), buds = [], lips = [], tips = [], stalk = [], stems = [];
    HEADS.forEach(([az, out, h, sz], hi) => {
      const c = new THREE.Vector3(Math.sin(az) * out, h, Math.cos(az) * out), lean = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(Math.cos(az), 0, -Math.sin(az)), out ? 0.5 + 0.12 * rnd(hi) : 0.06);
      WHORL.forEach(([n, len, lift, a0, dy], w) => { for (let i = 0; i < n; i++) {
        const r = rnd(hi * 31 + w * 7 + i), r2 = rnd(hi * 17 + w * 13 + i * 3), a = a0 + hi * 0.7 + ((i + 0.34 * (r - 0.5)) / n) * 6.2832, l = len * sz * (0.86 + 0.24 * r2);
        // the blade lies out along its azimuth, face up, then lifts toward the head's axis
        const q = lean.clone().multiply(qe(0, a, 0)).multiply(qe(Math.PI / 2 - 0.0, 0, 0)).multiply(qe(-(lift + 0.2 * (r - 0.5)), 0, 0)).multiply(qe(0, 0.22 * (r2 - 0.5), 0));
        // rx(π/2) turns +y to +z and +z to −y: turn the face up again
        const f = q.multiply(qe(0, Math.PI, 0)), base = new THREE.Vector3(0, dy + 0.0016 * (i % 3), 0.0045).applyQuaternion(lean.clone().multiply(qe(0, a, 0))).add(c);
        const shade = (w === 0 ? 0.74 : w === 1 ? 0.95 : 1.1) * (0.88 + 0.2 * r), cc = new THREE.Color(shade, shade * (0.93 + 0.1 * r2), shade * (0.95 + 0.1 * r));
        B[(hi + i + w) % bg.length].push([new THREE.Matrix4().compose(base, f, new THREE.Vector3(l, l, l)), cc]);
      } });
      // the buds: green cups with a yellow lip and red threads
      for (let i = 0; i < 9; i++) { const a = i * 2.4, rr = 0.0024 * Math.sqrt(i) * 1.25, o = new THREE.Vector3(Math.cos(a) * rr, 0.0085 - rr * 0.35 + 0.001 * rnd(i + hi), Math.sin(a) * rr).applyQuaternion(lean).add(c), k = 0.0031 * (0.85 + 0.3 * rnd(i * 3 + hi)), tilt = lean.clone().multiply(qe(Math.sin(a) * rr * 60, 0, -Math.cos(a) * rr * 60));
        buds.push(new THREE.Matrix4().compose(o, tilt, new THREE.Vector3(k, k * 1.45, k))); const up = new THREE.Vector3(0, k * 1.3, 0).applyQuaternion(tilt).add(o); lips.push(new THREE.Matrix4().compose(up, tilt, new THREE.Vector3(k * 0.95, k * 0.62, k * 0.95)));
        for (let j = 0; j < 2; j++) { const b = j * 3.1 + i, u2 = new THREE.Vector3(Math.cos(b) * k * 0.45, k * 1.95, Math.sin(b) * k * 0.45).applyQuaternion(tilt).add(o); tips.push(new THREE.Matrix4().compose(u2, tilt, new THREE.Vector3(k * 0.3, k * 0.5, k * 0.3))); } }
      // the stem, and the green leaves under the head
      const root = new THREE.Vector3(Math.sin(az) * Math.min(out, 0.022), 0.1, Math.cos(az) * Math.min(out, 0.022)), mid = new THREE.Vector3(Math.sin(az) * out * 0.62, 0.155, Math.cos(az) * out * 0.62);
      stems.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([root, mid, c.clone().add(new THREE.Vector3(0, -0.003, 0))]), 18, 0.0034, 9));
      const nl = hi === 0 ? 0 : 5; for (let i = 0; i < nl; i++) {
        const r = rnd(hi * 41 + i * 5), a = az + (i - 2) * 0.62 + 0.3 * (r - 0.5), t = 0.42 + 0.4 * (((i * 2) % 5) / 5), at = root.clone().lerp(c, t), dir = new THREE.Vector3(Math.sin(a), 0.12, Math.cos(a)).normalize(), lp = 0.024 + 0.012 * r, tip = at.clone().addScaledVector(dir, lp), l = 0.076 + 0.018 * rnd(hi * 7 + i);
        stalk.push(new THREE.Matrix4().compose(at.clone().lerp(tip, 0.5), new THREE.Quaternion().setFromUnitVectors(Y, dir), new THREE.Vector3(0.0014, lp * 1.06, 0.0014)));
        const q = qe(0, a, 0).multiply(qe(Math.PI / 2 + 0.06 + 0.32 * r, 0, 0)).multiply(qe(0, Math.PI + 0.4 * (rnd(i * 9 + hi) - 0.5), 0)), k = 0.78 + 0.34 * rnd(hi * 3 + i * 11); L[(hi + i) % lg.length].push([new THREE.Matrix4().compose(tip, q, new THREE.Vector3(l, l, l)), new THREE.Color(k, k * 1.02, k * 0.94)]);
      }
    });
    const mk = (g, m, list) => { const o = new THREE.InstancedMesh(g, m, list.length); list.forEach((e, i) => { if (Array.isArray(e)) { o.setMatrixAt(i, e[0]); o.setColorAt(i, e[1]); } else o.setMatrixAt(i, e); }); o.frustumCulled = false; return o; };
    const ball = new THREE.SphereGeometry(1, 12, 9), lip = new THREE.TorusGeometry(0.62, 0.42, 8, 14); lip.rotateX(Math.PI / 2);
    return { list: [...bg.map((g, i) => mk(g, bm, B[i])), ...lg.map((g, i) => mk(g, lm, L[i])), mk(ball, S("#7C9A38", 0.5), buds), mk(lip, S("#F2C11E", 0.42, 0, { emissive: "#7A5200", emissiveIntensity: 0.35 }), lips), mk(ball, S("#C41E22", 0.5), tips), mk(new THREE.CylinderGeometry(1, 1.25, 1, 8), S("#8C2E30", 0.55), stalk)], stems: mergeGeometries(stems) };
  }, []);
  const pot = useMemo(() => {
    // the wrap: pinched under the ribbon, flaring into a ruffled double collar; the folds deepen upward
    const NU = 220, prof = [[0.0465, 0.0], [0.049, 0.002], [0.0525, 0.022], [0.056, 0.045], [0.0585, 0.063], [0.0588, 0.072], [0.0585, 0.081], [0.0635, 0.090], [0.074, 0.099], [0.086, 0.1065], [0.0965, 0.1115]];
    const wrap = (sd, k, dy) => { const P = [], U = [], I = [], nv = prof.length; for (let j = 0; j < nv; j++) for (let i = 0; i <= NU; i++) {
      const a = (i / NU) * 6.28319, [r0, y0] = prof[j], v = j / (nv - 1), up = ss(0.66, 1, v), am = 0.0022 * (1 - ss(0.3, 0.52, v)) + 0.0014 + 0.115 * up * k, fl = 0.62 * Math.sin(a * 17 + sd + 0.9 * Math.sin(a * 3 + sd)) + 0.38 * Math.sin(a * 29 + 2 * sd + 1.3 * Math.sin(a * 5));
      const r = r0 * (1 + am * fl * 0.62) * (up ? 1 + 0.02 * up : 1), y = y0 + dy * v + up * (0.0065 * Math.sin(a * 11 + sd * 3) + 0.0045 * Math.sin(a * 23 + sd)) - up * 0.004 * fl; P.push(Math.cos(a) * r, y, Math.sin(a) * r); U.push((i / NU) * 3, v * 1.15); }
      for (let j = 0; j + 1 < nv; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i; I.push(a, a + NU + 1, a + 1, a + 1, a + NU + 1, a + NU + 2); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; };
    const soil = new THREE.CircleGeometry(0.054, 40, 0, 6.2832); soil.rotateX(-Math.PI / 2); { const uv = soil.attributes.uv, q = soil.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, q.getX(i), q.getZ(i)); }
    const crumbs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), T("forrest_ground_01", 0.06, { color: "#8A6A50" }), 130), M = new THREE.Matrix4(); for (let i = 0; i < 130; i++) { const a = rnd(i * 3) * 6.283, r = 0.052 * Math.sqrt(rnd(i * 5 + 1)), k = 0.0014 + 0.003 * rnd(i * 7); M.compose(new THREE.Vector3(Math.cos(a) * r, 0.1015 + 0.001 * rnd(i), Math.sin(a) * r), qe(rnd(i) * 6, rnd(i + 2) * 6, 0), new THREE.Vector3(k, k * 0.7, k)); crumbs.setMatrixAt(i, M); } crumbs.frustumCulled = false;
    const rim = new THREE.LatheGeometry([[0.0572, 0.078], [0.0578, 0.106], [0.0572, 0.1083], [0.0556, 0.1088], [0.0542, 0.1078], [0.0536, 0.094]].map(([r, y]) => new THREE.Vector2(r, y)), 72);
    // the satin ribbon round the waist and its bow (front, a little to the right)
    const band = new THREE.CylinderGeometry(0.0618, 0.0612, 0.017, 90, 1, true); { const uv = band.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i), uv.getX(i) * 0.39); }
    const loop = (s) => ribbonGeo([[0, 0, 0.004], [s * 0.014, 0.004, 0.0125], [s * 0.030, 0.0085, 0.0135], [s * 0.0425, 0.010, 0.006], [s * 0.041, 0.008, -0.002], [s * 0.026, 0.004, 0.001], [s * 0.010, 0.0005, 0.0025], [0, 0, 0.0035]], (t) => 0.0075 + 0.0135 * Math.pow(Math.sin(Math.PI * t), 0.6), [s * -0.16, 1, 0.12], 44);
    const tail = (s, l) => ribbonGeo([[s * 0.001, -0.002, 0.004], [s * 0.008, -0.013, 0.0075], [s * 0.0155, -0.028, 0.0045], [s * 0.0215, -0.028 - l * 0.5, 0.0055], [s * 0.029, -0.028 - l, 0.002]], (t) => 0.0065 + 0.0095 * ss(0, 0.45, t), (t) => [1, s * (0.52 - 0.2 * t), 0.1 * Math.sin(t * 6)], 30);
    return { a: wrap(0.4, 1, 0), b: wrap(2.7, 0.8, -0.006), soil, crumbs, rim, band, knot: (() => { const g = new RoundedBoxGeometry(0.0125, 0.0155, 0.0085, 5, 0.0038); const q = g.attributes.position; for (let i = 0; i < q.count; i++) { const y = q.getY(i) / 0.0078; q.setX(i, q.getX(i) * (0.84 + 0.2 * y * y)); q.setZ(i, q.getZ(i) + 0.0007 * Math.sin(q.getX(i) * 900) * (1 - y * y)); } g.computeVertexNormals(); return g; })(), bow: mergeGeometries([loop(1), loop(-1), tail(1, 0.022), tail(-1, 0.018)]) };
  }, []);
  const m = useMemo(() => {
    const foil = new THREE.MeshStandardMaterial({ color: "#E2AE50", metalness: 0.92, roughness: 0.3, normalMap: rmap("foil_nor.jpg", { wrap: true }), normalScale: new THREE.Vector2(1.9, 1.9), side: THREE.DoubleSide, envMapIntensity: 1.0 }), foil2 = foil.clone(); foil2.color.set("#B98534");
    const st = canvasTex("e48r_satin", 256, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "#122F60"); g.addColorStop(0.3, "#1E4A8F"); g.addColorStop(0.55, "#2A5CA8"); g.addColorStop(1, "#143468"); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 2) { c.fillStyle = `rgba(${y % 4 ? "255,255,255" : "0,0,20"},${0.05 + 0.05 * rnd(y)})`; c.fillRect(0, y, w, 1); } for (const x of [0, w - 20]) { c.fillStyle = "#D8AE5E"; c.fillRect(x, 0, 20, h); c.fillStyle = "rgba(90,60,10,0.45)"; for (let y = 0; y < h; y += 8) c.fillRect(x, y, 20, 3); } });
    st.wrapS = THREE.ClampToEdgeWrapping; st.wrapT = THREE.RepeatWrapping; st.repeat.set(1, 60);
    return { foil, foil2, satin: new THREE.MeshPhysicalMaterial({ map: st, roughness: 0.42, metalness: 0.05, side: THREE.DoubleSide, sheen: 1, sheenRoughness: 0.35, sheenColor: new THREE.Color("#7FA8E8"), envMapIntensity: 0.8 }), soil: T("forrest_ground_01", 0.09, { color: "#5E4636" }), stem: T("bark_brown_02", 0.05, { color: "#7F9A62" }), pot: (() => { const q = TN("Metal009", 0.1, "#3A2A20", { rough: 0.7 }).clone(); q.side = THREE.DoubleSide; return q; })(), knot: new THREE.MeshPhysicalMaterial({ color: "#1B4688", roughness: 0.45, sheen: 0.4, sheenRoughness: 0.4, sheenColor: new THREE.Color("#5E86C8"), envMapIntensity: 0.6 }) };
  }, []);
  return (
    <group position={p} scale={s} rotation={[0, ry, 0]}>
      <mesh geometry={pot.b} material={m.foil2} /><mesh geometry={pot.a} material={m.foil} />
      <mesh position={[0, 0.1, 0]} geometry={pot.soil} material={m.soil} /><primitive object={pot.crumbs} /><mesh geometry={pot.rim} material={m.pot} />
      <mesh position={[0, 0.0725, 0]} geometry={pot.band} material={m.satin} />
      <group rotation={[0, 0.3 - ry, 0]}><group position={[0, 0.0725, 0.0615]}><mesh geometry={pot.bow} material={m.satin} /><mesh position={[0, 0, 0.0065]} material={m.knot} geometry={pot.knot} /></group></group>
      <mesh geometry={parts.stems} material={m.stem} />
      {parts.list.map((o, i) => <primitive key={i} object={o} />)}
      <Soft p={[0.012, 0.003, -0.004]} w={0.2} d={0.17} k={0.72} />
    </group>
  );
};
