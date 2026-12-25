// @ts-nocheck
// ★ V47 rev 2 builder R2 — detailed reusable parts for the porch, the post office and the hall (Timur: "the Christmas thing on the door
//   looks bold … the wall looks bold"): real lap-siding boards (each board its own tilted plank with a shadow line, painted wood grain),
//   a full evergreen wreath (three layers of needle sprays, pine cones built from scales, berry clusters, a velvet ribbon bow with tails,
//   a wire hanger), evergreen shrubs with snow on their tops, and the canvas → bump helper for embossed lettering.
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { rnd } from "./kit";
import { T as TX, TN, S } from "./req_kit";

// ── lap siding: rows of boards from y0 to y1 between x0..x1, skipping the openings (x0,x1,y0,y1). Each board: exposure `ex`, a 4 mm
//    tilt so its bottom edge stands 16 mm off the sheathing (the shadow line under every board). UVs in metres along the board.
export const sidingG = (x0, x1, y0, y1, holes = [], ex = 0.118) => {
  const parts = [];
  for (let y = y0, row = 0; y < y1 - 0.01; y += ex, row++) {
    const yc = y + ex / 2 + 0.008, hb = ex + 0.025;
    const cuts = holes.filter((h) => yc + hb / 2 > h.y0 && yc - hb / 2 < h.y1).map((h) => [h.x0, h.x1]).sort((a, b) => a[0] - b[0]);
    let xs = x0; const segs = [];
    for (const [a, b] of cuts) { if (a > xs) segs.push([xs, a]); xs = Math.max(xs, b); }
    if (x1 > xs) segs.push([xs, x1]);
    for (const [a, b] of segs) {
      // butt joints: long runs are split into boards of 2.4–3.6 m, staggered per row
      let s = a; const off = rnd(row * 7.3) * 1.6;
      const joints = []; for (let j = a + 1.0 + off; j < b - 0.4; j += 2.4 + rnd(row * 3 + j) * 1.2) joints.push(j);
      for (const e of [...joints, b]) {
        const w = e - s - 0.002; if (w < 0.02) { s = e; continue; }
        const g = new THREE.BoxGeometry(w, hb, 0.014, 1, 1, 1);
        g.rotateX(-0.12); g.translate((s + e) / 2, yc, 0.011);
        const p = g.attributes.position, uv = g.attributes.uv;
        const v0 = rnd(row * 13 + s * 5) * 3;
        for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), p.getY(i) * 0.25 + v0);
        parts.push(g); s = e;
      }
    }
  }
  return mergeGeometries(parts);
};

// ── evergreen needle sprays as one InstancedMesh: `pts` = [x,y,z,dirx,diry,dirz] anchors; each spray = 1 twig + needles
const needleGeo = (() => { let g = null; return () => g || (g = (() => { const c = new THREE.ConeGeometry(0.0024, 0.034, 4); c.rotateX(Math.PI / 2); c.translate(0, 0, 0.017); return c; })()); })();
export const Needles = ({ pts, per = 14, colors = ["#203F28", "#2C5233", "#355E3A", "#1A3321"], seed = 1, len = 1 }) => {
  const mesh = useMemo(() => {
    const n = pts.length * per;
    const mat = new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0, color: "#FFFFFF" });
    const o = new THREE.InstancedMesh(needleGeo(), mat, n), m = new THREE.Matrix4(), c = new THREE.Color(), q = new THREE.Quaternion(), e = new THREE.Euler();
    let k = 0;
    pts.forEach((pt, i) => {
      const [x, y, z, dx, dy, dz] = pt; const dir = new THREE.Vector3(dx, dy, dz).normalize();
      const base = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
      for (let j = 0; j < per; j++) {
        const t = j / per, r = rnd(seed + i * 31 + j * 7);
        // needles step along the twig, splayed ±50° around it
        const along = dir.clone().multiplyScalar(t * 0.07 * len);
        e.set((r - 0.5) * 1.6, (rnd(seed + i * 17 + j * 3) - 0.5) * 1.6, 0); q.setFromEuler(e).premultiply(base);
        const s = (0.7 + 0.5 * rnd(i * 5 + j)) * len;
        m.compose(new THREE.Vector3(x + along.x, y + along.y, z + along.z), q, new THREE.Vector3(1, 1, s)); o.setMatrixAt(k, m);
        c.set(colors[Math.floor(rnd(seed + i * 3 + j * 11) * colors.length)]); o.setColorAt(k, c); k++;
      }
    });
    o.instanceMatrix.needsUpdate = true; o.instanceColor && (o.instanceColor.needsUpdate = true);
    return o;
  }, [pts, per]);
  return <primitive object={mesh} />;
};

// a pine cone: stacked rings of woody scales around a tapering core (≥ 48 scales)
const PineCone = ({ p, r = [0, 0, 0], s = 1 }) => {
  const mesh = useMemo(() => {
    const g = new THREE.SphereGeometry(0.0075, 8, 6); g.scale(1, 0.45, 1.25);
    const o = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: "#6B4426", roughness: 0.85 }), 72), m = new THREE.Matrix4(), c = new THREE.Color();
    for (let i = 0; i < 72; i++) {
      const t = i / 72, a = i * 2.39996, y = -0.03 + t * 0.06, rad = 0.016 * Math.sin(Math.PI * (0.15 + 0.85 * t)) + 0.004;
      m.compose(new THREE.Vector3(Math.cos(a) * rad, y, Math.sin(a) * rad), new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.7, -a + Math.PI / 2, 0, "YXZ")), new THREE.Vector3(1, 1, 1));
      o.setMatrixAt(i, m); c.set(rnd(i) > 0.5 ? "#7A5030" : "#5A3820"); o.setColorAt(i, c);
    }
    return o;
  }, []);
  return <group position={p} rotation={r} scale={s}><primitive object={mesh} /><mesh geometry={useMemo(() => new THREE.CylinderGeometry(0.004, 0.009, 0.06, 12), [])} material={S("#4A3018", 0.9)} /></group>;
};

// ── THE WREATH (≈ 56 cm across): a grapevine/wire ring, three layers of fir sprays, 6 pine cones, berry clusters, a velvet bow
export const Wreath = ({ p, R = 0.22, bow = "#7C1F2B" }) => {
  const pts = useMemo(() => {
    const out = []; let i = 0;
    for (const [rr, zz, n, tilt] of [[R - 0.045, 0.02, 90, -0.35], [R, 0.04, 120, 0], [R + 0.045, 0.02, 90, 0.35], [R, 0.065, 70, 0.0]]) {
      for (let j = 0; j < n; j++, i++) {
        const a = (j / n) * Math.PI * 2 + rnd(i) * 0.08, rad = rr + (rnd(i * 3) - 0.5) * 0.02;
        const tan = [-Math.sin(a), Math.cos(a)], out_ = [Math.cos(a), Math.sin(a)];
        // sprays point along the ring (clockwise) and a little outward/forward
        out.push([Math.cos(a) * rad, Math.sin(a) * rad, zz + rnd(i * 7) * 0.015, tan[0] + out_[0] * tilt + (rnd(i * 5) - 0.5) * 0.6, tan[1] + out_[1] * tilt + (rnd(i * 9) - 0.5) * 0.6, 0.35 + rnd(i * 11) * 0.4]);
      }
    }
    return out;
  }, [R]);
  const berries = useMemo(() => {
    const g = new THREE.SphereGeometry(0.0065, 12, 8), o = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: "#8E1B22", roughness: 0.3 }), 60), m = new THREE.Matrix4();
    for (let i = 0; i < 60; i++) { const cl = Math.floor(i / 6), a = cl * 0.63 + 0.4 + (rnd(i) - 0.5) * 0.1, rad = R + (rnd(i * 3) - 0.5) * 0.06; m.makeTranslation(Math.cos(a) * rad + (rnd(i * 5) - 0.5) * 0.02, Math.sin(a) * rad + (rnd(i * 7) - 0.5) * 0.02, 0.075 + rnd(i * 2) * 0.01); o.setMatrixAt(i, m); }
    return o;
  }, [R]);
  const velvet = useMemo(() => new THREE.MeshPhysicalMaterial({ color: bow, roughness: 0.65, sheen: 1, sheenColor: new THREE.Color("#E07080"), sheenRoughness: 0.4, normalMap: TX("Fabric030", 0.05).normalMap, normalScale: new THREE.Vector2(0.4, 0.4) }), [bow]);
  const loop = useMemo(() => { const g = new THREE.TorusGeometry(0.042, 0.012, 16, 48); g.scale(1.3, 0.75, 0.45); return g; }, []);
  return (
    <group position={p}>
      {/* the wire hanger over the door top and the ring base */}
      <mesh geometry={useMemo(() => new THREE.TorusGeometry(R, 0.03, 16, 96), [R])} material={S("#3A2C1E", 0.9)} position={[0, 0, 0.015]} />
      <mesh position={[0, R + 0.25, 0.008]} geometry={useMemo(() => new THREE.CylinderGeometry(0.0015, 0.0015, 0.5, 8), [])} material={S("#8A8F96", 0.4, 0.8)} />
      <Needles pts={pts} per={12} seed={3} />
      <primitive object={berries} />
      {[0.35, 1.3, 2.25, 3.2, 4.1, 5.2].map((a, i) => <PineCone key={i} p={[Math.cos(a) * (R + 0.01), Math.sin(a) * (R + 0.01), 0.075]} r={[0.4, 0.2, a + 1.2]} s={1.0 + 0.2 * rnd(i)} />)}
      {/* the bow at the bottom: two loops, a knot, two tails cut in a V */}
      <group position={[0, -R + 0.005, 0.095]}>
        <mesh geometry={loop} material={velvet} position={[-0.05, 0.012, 0]} rotation={[0, 0.25, 0.15]} />
        <mesh geometry={loop} material={velvet} position={[0.05, 0.012, 0]} rotation={[0, -0.25, -0.15]} />
        <mesh geometry={useMemo(() => new THREE.SphereGeometry(0.019, 24, 16), [])} scale={[1.1, 1, 0.7]} material={velvet} />
        {[-1, 1].map((sd) => {
          const sh = new THREE.Shape(); sh.moveTo(-0.014, 0); sh.lineTo(0.014, 0); sh.lineTo(0.016, -0.13); sh.lineTo(0, -0.115); sh.lineTo(-0.016, -0.13); sh.lineTo(-0.014, 0);
          return <mesh key={sd} position={[sd * 0.012, -0.01, -0.004]} rotation={[0.1, sd * 0.25, sd * 0.28]} geometry={useMemo(() => new THREE.ExtrudeGeometry(sh, { depth: 0.003, bevelEnabled: false }), [])} material={velvet} />;
        })}
      </group>
    </group>
  );
};

// ── an evergreen shrub (boxwood/yew, rounded) with snow lying on its top: needle sprays over an ellipsoid, a dark core
export const Shrub = ({ p, r = 0.7, seed = 1, snowM }) => {
  const pts = useMemo(() => {
    const out = []; const n = Math.round(380 * r * r + 80);
    for (let i = 0; i < n; i++) {
      const u = rnd(seed * 97 + i * 3), v = rnd(seed * 41 + i * 7), th = u * Math.PI * 2, ph = Math.acos(1 - 1.7 * v);   // upper ~85 % of the sphere
      const d = [Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th)];
      const k = r * (0.92 + 0.1 * rnd(i * 13));
      out.push([d[0] * k, d[1] * k * 0.78 + r * 0.7, d[2] * k, d[0] + (rnd(i) - 0.5), d[1] + 0.3, d[2] + (rnd(i * 5) - 0.5)]);
    }
    return out;
  }, [r, seed]);
  return (
    <group position={p}>
      <mesh position={[0, r * 0.7, 0]} scale={[1, 0.78, 1]} geometry={useMemo(() => new THREE.SphereGeometry(r * 0.93, 32, 20), [r])} material={S("#15281A", 0.95)} />
      <Needles pts={pts} per={9} seed={seed * 5} len={2.2} colors={["#1E3A24", "#28482D", "#33573A", "#183020"]} />
      {/* snow cap: a flattened dome sitting on the top */}
      <mesh position={[0, r * 0.7 + r * 0.6, 0]} scale={[0.82, 0.22, 0.82]} geometry={useMemo(() => new THREE.SphereGeometry(r, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2), [r])} material={snowM} />
    </group>
  );
};

// ── a canvas used both as colour and as a bump map (embossed lettering on a mailbox, raised letters on bronze)
export const embossMat = (tex, o = {}) => new THREE.MeshStandardMaterial({ map: tex, bumpMap: tex, bumpScale: o.bump ?? 1.5, roughness: o.rough ?? 0.5, metalness: o.metal ?? 0.3, roughnessMap: o.roughMap || null, normalMap: o.normalMap || null });
