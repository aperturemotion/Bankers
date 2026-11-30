// @ts-nocheck
// ★ V40 builder A — THE APPLE TREE (hook): an old apple tree at night in the blue world — a gnarled trunk with real bark (ridged furrows,
//   lichen), a forked crown of tapering limbs and twigs (procedural, merged into ONE mesh), ~3,600 instanced leaves (leaf-shaped, with a
//   midrib, double-sided, a few tones), a handful of apples hanging among them, and the HERO limb reaching right to the point where the
//   glowing apple hangs (HANG). The crown sways a hair (wind); sway() gives the same transform to the station's apple.
//   Local frame: the trunk's foot at TREE.base; +y up. Nothing is a copy of Apple's first logo artwork (no person, no frame, no ribbon).
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd } from "./kit";

export const TREE = { base: [0.17, 0, -0.325] };   // (rev 3: the trunk stands right behind the reader, whose back leans on it)
export const HANG = [0.27, 2.3, 0.02];       // (rev 3: lower — it hangs 1.4 m over the reader's head, on a drooping limb)      // where the hero limb's twig ends (the glowing apple's stem hangs from here), world-local
// the crown's sway (a slow wind, rotation about the trunk's foot): the station applies the same to the hero apple
export const swayAt = (f) => ({ rz: 0.0045 * Math.sin(f / 37) + 0.0022 * Math.sin(f / 13.3 + 1), rx: 0.003 * Math.sin(f / 51 + 2) });
const _e = new THREE.Euler(), _v = new THREE.Vector3();
export const swayPt = (p, f) => {
  const s = swayAt(f); _e.set(s.rx, 0, s.rz); _v.set(p[0] - TREE.base[0], p[1] - TREE.base[1], p[2] - TREE.base[2]).applyEuler(_e);
  return [_v.x + TREE.base[0], _v.y + TREE.base[1], _v.z + TREE.base[2]];
};
// ── textures ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const barkTex = () => canvasTex("t_bark", 512, 1024, (c, w, h) => {
  c.fillStyle = "#3B3530"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 140; i++) {   // vertical furrows that wander and branch
    let x = rnd(i) * w; const wd = 3 + rnd(i + 1) * 9; c.strokeStyle = `rgba(14,12,10,${0.45 + rnd(i + 2) * 0.4})`; c.lineWidth = wd; c.beginPath(); c.moveTo(x, 0);
    for (let y = 0; y <= h; y += 24) { x += (rnd(i * 31 + y) - 0.5) * 14; c.lineTo(x, y); } c.stroke();
  }
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "120,112,100" : "20,18,16"},${0.1 + rnd(i + 3) * 0.2})`; c.fillRect(rnd(i + 5) * w, rnd(i + 7) * h, 2 + rnd(i + 8) * 8, 1 + rnd(i + 9) * 3); }
  for (let i = 0; i < 160; i++) { c.fillStyle = rnd(i + 5) < 0.5 ? `rgba(80,120,60,${0.18 + rnd(i + 4) * 0.25})` : `rgba(140,155,120,${0.15 + rnd(i + 4) * 0.2})`; c.beginPath(); c.arc(rnd(i + 40) * w, rnd(i + 41) * h, 3 + rnd(i + 42) * 12, 0, Math.PI * 2); c.fill(); }   // lichen
});
export const leafTex = () => canvasTex("t_leaf", 128, 192, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "#3E6B34"); g.addColorStop(0.5, "#5A8A48"); g.addColorStop(1, "#365F2E");
  c.fillStyle = g; c.beginPath(); c.moveTo(w / 2, h - 4);
  c.bezierCurveTo(w * 1.02, h * 0.62, w * 0.86, h * 0.12, w / 2, 4); c.bezierCurveTo(w * 0.14, h * 0.12, -w * 0.02, h * 0.62, w / 2, h - 4); c.fill();
  c.strokeStyle = "rgba(200,230,170,0.55)"; c.lineWidth = 3; c.beginPath(); c.moveTo(w / 2, h - 4); c.lineTo(w / 2, 10); c.stroke();
  c.lineWidth = 1.4; for (let k = 1; k < 7; k++) { const y = h - 10 - k * 22; c.beginPath(); c.moveTo(w / 2, y); c.lineTo(w * 0.2, y - 18); c.moveTo(w / 2, y); c.lineTo(w * 0.8, y - 18); c.stroke(); }
});
export const appleTex = (key = "t_apple", hue = 0) => canvasTex(key, 512, 256, (c, w, h) => {
  // canvas x = round the apple, y = foot (top of canvas) … stalk (bottom): a deep red body flushing to yellow-green at the shoulders and foot,
  // soft broken streaks, pale lenticels
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#7E6A22"); g.addColorStop(0.12, "#9E2A18"); g.addColorStop(0.5, "#B3241A"); g.addColorStop(0.85, "#9A2416"); g.addColorStop(1, "#A88A2E");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) { const x = rnd(i + hue) * w, y0 = rnd(i + 11) * h * 0.6, l = 30 + rnd(i + 12) * 120; c.strokeStyle = `rgba(${rnd(i + 1) < 0.5 ? "200,60,35" : "110,14,12"},${0.08 + rnd(i + 2) * 0.14})`; c.lineWidth = 2 + rnd(i + 3) * 6; c.beginPath(); c.moveTo(x, y0); c.lineTo(x + (rnd(i + 4) - 0.5) * 12, y0 + l); c.stroke(); }
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(190,150,60,${0.06 + rnd(i + 20) * 0.08})`; c.beginPath(); c.ellipse(rnd(i + 21) * w, rnd(i + 22) * h, 10 + rnd(i + 23) * 30, 6 + rnd(i + 24) * 14, 0, 0, Math.PI * 2); c.fill(); }
  for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(240,220,160,${0.18 + rnd(i + 6) * 0.3})`; c.fillRect(rnd(i + 7) * w, rnd(i + 8) * h, 1.5, 1.5); }   // lenticels
});
// an apple: a lathe of a real apple's profile (wide shoulders, a dimpled top and a smaller dimpled foot) — radius ~4.5 cm, height ~8 cm;
// its origin at its centre; APPLE.bottom = the lowest point of the geometry (for resting it on a surface)
export const APPLE = { r: 0.046, top: 0.037, bottom: -0.0395 };
let AG = null;
export const appleGeo = () => AG ??= (() => {
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24, a = -Math.PI / 2 + t * Math.PI;                         // from the foot to the top
    let r = Math.cos(a) * APPLE.r * (1 + 0.1 * Math.sin(a + 0.6)), y = Math.sin(a) * 0.04 * (a > 0 ? 0.95 : 1.0);
    if (t < 0.08) y += (0.08 - t) * 0.06; if (t > 0.92) y -= (t - 0.92) * 0.1;   // the dimples
    pts.push(new THREE.Vector2(Math.max(0.0005, r), y));
  }
  const g = new THREE.LatheGeometry(pts, 40); g.computeVertexNormals(); g.computeBoundingBox();
  APPLE.bottom = g.boundingBox.min.y; APPLE.top = g.boundingBox.max.y;
  return g;
})();
export const appleMat = (key = "t_apple", glow = false) => new THREE.MeshPhysicalMaterial({ map: appleTex(key), roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.35, envMapIntensity: 0.8,
  ...(glow ? { emissive: new THREE.Color("#FF6A3A"), emissiveMap: appleTex(key), emissiveIntensity: 0 } : {}) });
const stemMat = () => new THREE.MeshStandardMaterial({ color: "#4A3420", roughness: 0.8 });
/** an apple with its stem (and a small leaf on the stem); origin = the apple's centre */
export const Apple = ({ mat, position = [0, 0, 0], rotation = [0, 0, 0], stem = true }) => {
  const sm = useMemo(stemMat, []);
  return (
    <group position={position} rotation={rotation}>
      <mesh geometry={appleGeo()} material={mat} castShadow />
      {stem && <mesh position={[0.002, APPLE.top + 0.008, 0]} rotation-z={-0.18} material={sm}><cylinderGeometry args={[0.0018, 0.0026, 0.026, 6]} /></mesh>}
    </group>
  );
};
// ── the tree's wood: a recursive set of tapered limb segments (each a short cylinder, slightly bent), merged ──────────────────────
const seg = (parts, a, b, r0, r1) => {
  const d = new THREE.Vector3().subVectors(b, a), L = d.length();
  const g = new THREE.CylinderGeometry(r1, r0, L, 10, 1, false);
  g.translate(0, L / 2, 0);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()));
  g.translate(a.x, a.y, a.z);
  // UVs along the limb scale with its length (so the bark keeps its size)
  const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * L * 1.6);
  parts.push(g);
};
const limb = (parts, tips, p, dir, len, r, depth, seed) => {
  let cur = p.clone(), d = dir.clone().normalize(), rr = r;
  const n = 3;
  for (let k = 0; k < n; k++) {
    const bend = new THREE.Vector3(rnd(seed + k) - 0.5, (rnd(seed + k + 9) - 0.35) * 0.6, rnd(seed + k + 17) - 0.5).multiplyScalar(0.35);
    d.add(bend).normalize();
    const nxt = cur.clone().add(d.clone().multiplyScalar(len / n)), r1 = rr * 0.86;
    seg(parts, cur, nxt, rr, r1); cur = nxt; rr = r1;
  }
  if (depth <= 0 || rr < 0.008) { tips.push(cur.clone()); return; }
  const kids = depth > 2 ? 3 : 2;
  for (let i = 0; i < kids; i++) {
    const a = (i / kids) * Math.PI * 2 + rnd(seed + 40 + i) * 1.4;
    const nd = d.clone().add(new THREE.Vector3(Math.cos(a), 0.35 + rnd(seed + 50 + i) * 0.5, Math.sin(a)).multiplyScalar(0.8)).normalize();
    limb(parts, tips, cur, nd, len * (0.62 + rnd(seed + 60 + i) * 0.16), rr * 0.78, depth - 1, seed * 3 + i * 101 + 7);
  }
  tips.push(cur.clone());
};
// a tapered tube along a smooth curve through pts (r0 → r1, swelling at the knots), its bark UVs scaled to its length
const heroTube = (parts, pts, r0, r1, knots) => {
  const cv = new THREE.CatmullRomCurve3(pts.map((p) => p.clone()), false, "centripetal"), segs = 48, rad = 12;
  const g = new THREE.TubeGeometry(cv, segs, 1, rad, false), p = g.attributes.position, uv = g.attributes.uv, L = cv.getLength();
  for (let i = 0; i <= segs; i++) {
    const u = i / segs, c = cv.getPointAt(u); let r = r0 + (r1 - r0) * Math.pow(u, 0.8);
    for (const k of knots) r *= 1 + 0.22 * Math.exp(-(((u - k) / 0.035) ** 2));
    for (let j = 0; j <= rad; j++) { const q = i * (rad + 1) + j; const ridge = 1 + 0.06 * Math.sin(j * 2.1 + i * 0.4); p.setXYZ(q, c.x + (p.getX(q) - c.x) * r * ridge, c.y + (p.getY(q) - c.y) * r * ridge, c.z + (p.getZ(q) - c.z) * r * ridge); uv.setY(q, uv.getY(q)); uv.setX(q, u * L * 1.6); }
  }
  g.computeVertexNormals();
  // swap the UV axes so the bark's furrows run along the limb (as on the cylinder segments)
  for (let q = 0; q < uv.count; q++) { const a = uv.getX(q), b = uv.getY(q); uv.setXY(q, b, a); }
  parts.push(g);
};
let TG = null;
const treeGeo = () => {
  if (TG) return TG;
  const parts = [], tips = [], B = new THREE.Vector3(...TREE.base);
  // the trunk: a leaning, slightly twisted column with a flared foot
  // a gnarled, leaning trunk (many short segments that wander and swell at the knots)
  const T = [[0, -0.05, 0, 0.26], [0.02, 0.25, 0.01, 0.2], [0.05, 0.55, 0.03, 0.165], [0.1, 0.85, -0.01, 0.17], [0.12, 1.15, -0.04, 0.15], [0.15, 1.45, 0.0, 0.155], [0.18, 1.75, 0.03, 0.14], [0.2, 2.0, 0.0, 0.13]].map(([x, y, z, r]) => [new THREE.Vector3(x, y, z).add(B), r]);
  for (let i = 0; i < T.length - 1; i++) seg(parts, T[i][0], T[i + 1][0], T[i][1], T[i + 1][1]);
  // the root flare: six roots spreading into the grass
  for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2 + rnd(k + 90) * 0.6, L = 0.45 + rnd(k + 91) * 0.3;
    if (Math.sin(a) > 0.15) continue;   // no root runs out under the reader (he sits on the +z side)
    const p0 = B.clone().add(new THREE.Vector3(Math.cos(a) * 0.08, 0.28, Math.sin(a) * 0.08)), p1 = B.clone().add(new THREE.Vector3(Math.cos(a) * 0.35, 0.05, Math.sin(a) * 0.35)), p2 = B.clone().add(new THREE.Vector3(Math.cos(a) * L, -0.03, Math.sin(a) * L));
    seg(parts, p0, p1, 0.12, 0.07); seg(parts, p1, p2, 0.07, 0.025); }
  const top = T[T.length - 1][0];
  // the crown: five main limbs and the HERO limb (reaching right toward HANG)
  [[-0.9, 0.7, -0.2], [-0.3, 0.9, 0.6], [0.2, 1.0, -0.7], [-0.6, 0.8, -0.8], [0.1, 1.0, 0.2], [-1.0, 0.5, 0.5]].forEach((v, i) => limb(parts, tips, top, new THREE.Vector3(...v), 1.05, 0.095, 4, 11 + i * 37));
  // the HERO limb: one organically curved, tapering limb (a tube along a smooth curve, its radius easing from 8.5 cm to 6 mm, swelling at
  // two knots), forking near its end — one fork rises with its own twigs and leaves, the other curves down to the twig the apple hangs from
  const hang = new THREE.Vector3(...HANG);
  // (rev 3) the limb leaves the trunk, arches out to the right and up, and curves back in over the reader's head to the twig
  const fork = hang.clone().add(new THREE.Vector3(0.25, 0.17, -0.02));
  const LP = [top, top.clone().add(new THREE.Vector3(0.3, 0.32, 0.1)), new THREE.Vector3(hang.x + 0.5, hang.y + 0.12, hang.z - 0.07), fork];
  const limbCv = new THREE.CatmullRomCurve3(LP.map((p) => p.clone()), false, "centripetal");
  heroTube(parts, LP, 0.085, 0.03, [0.35, 0.7]);
  heroTube(parts, [fork, fork.clone().lerp(hang, 0.45).add(new THREE.Vector3(0.02, 0.06, 0)), hang.clone().add(new THREE.Vector3(-0.03, 0.06, -0.005)), hang.clone().add(new THREE.Vector3(0, 0.004, 0))], 0.026, 0.0045, [0.5]);
  const up = [fork, fork.clone().add(new THREE.Vector3(0.12, 0.2, -0.06)), fork.clone().add(new THREE.Vector3(0.22, 0.42, -0.1))];
  heroTube(parts, up, 0.022, 0.006, []);
  tips.push(up[2].clone(), up[1].clone().add(new THREE.Vector3(0.06, 0.02, 0.05)), fork.clone().lerp(hang, 0.4).add(new THREE.Vector3(-0.02, 0.12, 0.08)));
  // side twigs off the limb, each with its leaves
  for (let k = 0; k < 4; k++) { const b0 = limbCv.getPointAt(0.3 + k * 0.17), dir = new THREE.Vector3((rnd(k + 70) - 0.3) * 0.6, 0.5 + rnd(k + 71) * 0.4, (rnd(k + 72) - 0.5) * 0.8);
    const e = b0.clone().add(dir.multiplyScalar(0.32)); heroTube(parts, [b0, b0.clone().lerp(e, 0.5).add(new THREE.Vector3(0, 0.03, 0)), e], 0.014, 0.004, []); tips.push(e.clone()); }
  limb(parts, tips, limbCv.getPointAt(0.42), new THREE.Vector3(0.3, 0.8, -0.4), 0.6, 0.035, 3, 777);
  const g = mergeGeometries(parts.map((p) => p.toNonIndexed()));
  TG = { g, tips: tips.filter((t) => t.y > 1.9) };
  return TG;
};
// the leaves: clustered round every twig tip (each leaf hangs from its tip by its stalk, turned at random, a little drooped)
const LEAF = new THREE.PlaneGeometry(0.055, 0.085); LEAF.translate(0, 0.0425, 0);
let LM = null;
const leaves = () => {
  if (LM) return LM;
  const { tips } = treeGeo(), N = 7200, m = new THREE.InstancedMesh(LEAF, new THREE.MeshStandardMaterial({ map: leafTex(), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.55, color: "#B5CDB0", emissive: new THREE.Color("#24461E"), emissiveMap: leafTex(), emissiveIntensity: 0.35 }), N);   // (a faint emissive = light through the leaves)
  const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _V = new THREE.Vector3(), _S = new THREE.Vector3(), _C = new THREE.Color(), hang = new THREE.Vector3(...HANG);
  for (let i = 0; i < N; i++) {
    const t = tips[i % tips.length], rad = 0.08 + rnd(i * 3) * 0.32;
    const a = rnd(i * 5) * Math.PI * 2, e = (rnd(i * 7) - 0.4) * 1.6;
    _V.set(t.x + Math.cos(a) * Math.cos(e) * rad, t.y + Math.sin(e) * rad * 0.8, t.z + Math.sin(a) * Math.cos(e) * rad);
    if (_V.distanceTo(hang) < 0.11 && _V.y < hang.y + 0.02) _V.y += 0.12;   // keep the hero apple clear
    _Q.setFromEuler(_E.set(rnd(i * 11) * Math.PI * 2, rnd(i * 13) * Math.PI * 2, rnd(i * 17) * Math.PI * 2));
    const s = 0.6 + rnd(i * 19) * 0.8; _S.set(s, s * (0.9 + rnd(i * 37) * 0.25), s);
    _M.compose(_V, _Q, _S); m.setMatrixAt(i, _M);
    { const two = rnd(i * 41) < 0.35; _C.setHSL(two ? 0.2 + rnd(i * 23) * 0.04 : 0.28 + rnd(i * 23) * 0.06, two ? 0.4 : 0.48, two ? 0.42 + rnd(i * 29) * 0.12 : 0.26 + rnd(i * 29) * 0.14); } m.setColorAt(i, _C);
  }
  m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; m.frustumCulled = false; m.castShadow = false; m.receiveShadow = true; m.userData.noShadow = true;   // (alpha-tested leaves would cast square shadows)
  LM = m;
  return LM;
};
// a few apples hanging in the crown (not the hero)
const APPLES_IN = [[-1.6, 2.7, -0.2], [-0.5, 3.4, -0.9], [-1.2, 3.6, 0.3], [-0.3, 2.85, 0.35], [-1.9, 3.2, -0.8], [-0.8, 2.6, 0.55], [-2.2, 2.9, 0.1], [-1.4, 3.0, -1.0], [-0.1, 3.3, -0.4], [-1.0, 3.9, -0.4], [-2.0, 2.6, 0.6], [-0.6, 3.05, 0.75]];
/** <Tree f /> — the tree (sways with swayAt(f)) */
export const Tree = ({ f = 0 }) => {
  const { g } = treeGeo();
  const lv = leaves();
  const bark = useMemo(() => { const t = barkTex(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 0.6); return new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 4.0, roughness: 0.93, color: "#C8C2BA" }); }, []);   // the bark's furrows as relief (bump)
  const am = useMemo(() => appleMat("t_apple_b"), []);
  const s = swayAt(f), B = TREE.base;
  return (
    <group position={B} rotation={[s.rx, 0, s.rz]}>
      <group position={[-B[0], -B[1], -B[2]]}>
        <mesh geometry={g} material={bark} castShadow receiveShadow />
        <primitive object={lv} />
        {APPLES_IN.map((p, i) => <Apple key={i} mat={am} position={[p[0] + 1.32, p[1], p[2] + 0.225]} rotation={[0.3 * rnd(i), rnd(i + 3) * 6, 0.2 * (rnd(i + 5) - 0.5)]} />)}
      </group>
    </group>
  );
};
// ── the ground: dark night grass (a texture of blades and earth) and instanced tufts of real blades round the scene ────────────────
const grassTex = () => canvasTex("t_grass", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#1A2A22"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000; i++) { const x = rnd(i) * w, y = rnd(i + 1) * h, l = 4 + rnd(i + 2) * 12; c.strokeStyle = `rgba(${60 + rnd(i + 3) * 50},${90 + rnd(i + 4) * 60},${60 + rnd(i + 5) * 40},${0.25 + rnd(i + 6) * 0.35})`; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rnd(i + 7) - 0.5) * 4, y - l); c.stroke(); }
  for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(30,22,14,${0.2 + rnd(i + 9) * 0.3})`; c.beginPath(); c.arc(rnd(i + 10) * w, rnd(i + 11) * h, 3 + rnd(i + 12) * 10, 0, Math.PI * 2); c.fill(); }
});
const BLADE = (() => { const g = new THREE.PlaneGeometry(0.008, 0.11, 1, 3); g.translate(0, 0.055, 0); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setX(i, p.getX(i) * (1 - y / 0.12)); p.setZ(i, (y / 0.11) ** 2 * 0.03); } g.computeVertexNormals(); return g; })();
let GM = null;
export const Ground = ({ holes = [] }) => {
  const mats = useMemo(() => { const t = grassTex(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(60, 60); return { ground: new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, color: "#B9C8C0" }) }; }, []);
  const tufts = useMemo(() => {
    if (GM) return GM;
    const N = 9000, m = new THREE.InstancedMesh(BLADE, new THREE.MeshStandardMaterial({ color: "#4F7A52", roughness: 0.8, side: THREE.DoubleSide }), N);
    const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _V = new THREE.Vector3(), _S = new THREE.Vector3(), _C = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const cx = -3 + rnd(i * 3) * 7.5, cz = -2.5 + rnd(i * 5) * 5.5;   // round the tree, the steps and the crate
      _V.set(cx + (rnd(i * 7) - 0.5) * 0.08, 0, cz + (rnd(i * 11) - 0.5) * 0.08);
      if (holes.some(([x0, x1, z0, z1]) => _V.x > x0 && _V.x < x1 && _V.z > z0 && _V.z < z1)) _V.y = -1;   // no blades through the steps or the crate
      _Q.setFromEuler(_E.set((rnd(i * 13) - 0.5) * 0.5, rnd(i * 17) * 6.28, (rnd(i * 19) - 0.5) * 0.5));
      const s = 0.6 + rnd(i * 23) * 0.9; _S.set(s, s, s); _M.compose(_V, _Q, _S); m.setMatrixAt(i, _M);
      _C.setHSL(0.28 + rnd(i * 29) * 0.06, 0.35, 0.22 + rnd(i * 31) * 0.14); m.setColorAt(i, _C);
    }
    m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; m.frustumCulled = false; m.castShadow = false; m.receiveShadow = true; m.userData.noShadow = true;
    GM = m; return m;
  }, []);
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} material={mats.ground} receiveShadow><planeGeometry args={[240, 240]} /></mesh>
      <primitive object={tufts} />
    </group>
  );
};
