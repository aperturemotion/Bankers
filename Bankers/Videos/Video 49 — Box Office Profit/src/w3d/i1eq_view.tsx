// @ts-nocheck
// ★ V47 rev 2 builder I1 — THE VIEW FROM THE HOME-OFFICE WINDOW (Timur, 27 s: "the view from the window should be a lot more detailed. Right
//   now it's just like some really weird shadows. The trees should be really detailed. The houses … a lot more detailed").
//   A real 3-D street at dusk, in office-local metres (the window wall is at z −1.6, the view runs to −60): our front lawn with a big
//   leafy maple and a boxwood hedge, the sidewalk with its joints, the kerb, the asphalt street, a lamp post with its lit lantern, and across
//   the street three two-storey houses (clapboard / brick, shingled gable roofs, brick chimneys, trimmed windows with shutters — some lit
//   with a warm interior behind them —, a front door under a porch light, foundation, shrubs, a walk), two more street trees and spruces,
//   a far tree line and the dusk sky with clouds. Everything textured (Poly Haven CC0), deterministic, static.
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd } from "./kit";
import { pbr, grain } from "./i1eq_pbr";
import { bx, Mx, lathe } from "./i1eq_kit";

// ── canvases ───────────────────────────────────────────────────────────────────────────────────────────────────────────
const skyTex = () => canvasTex("i1eq_sky", 2048, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#0E2347"); g.addColorStop(0.42, "#2B4E86"); g.addColorStop(0.66, "#5D78A8"); g.addColorStop(0.8, "#C79A86"); g.addColorStop(0.9, "#E2A877"); g.addColorStop(1, "#9C7A80");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  // soft layered clouds, lit warm from below near the horizon
  for (let i = 0; i < 70; i++) {
    const x = rnd(i * 3.1) * w, y = h * (0.18 + 0.5 * rnd(i * 5.7)), rx = 90 + 220 * rnd(i * 7.3), ry = 14 + 26 * rnd(i * 2.2);
    const warm = y / h;
    const gg = c.createRadialGradient(x, y, 2, x, y, rx);
    gg.addColorStop(0, `rgba(${Math.round(120 + 110 * warm)},${Math.round(130 + 60 * warm)},${Math.round(170 - 20 * warm)},0.38)`); gg.addColorStop(1, "rgba(0,0,0,0)");
    c.save(); c.translate(x, y); c.scale(1, ry / rx); c.translate(-x, -y); c.fillStyle = gg; c.beginPath(); c.arc(x, y, rx, 0, 7); c.fill(); c.restore();
  }
  for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(230,236,255,${0.4 + 0.5 * rnd(i)})`; c.fillRect(rnd(i * 9.3) * w, rnd(i * 4.1) * h * 0.25, 2, 2); }
});
// a far tree line: many small crowns, dark blue, with a lighter rim on top
const treelineTex = () => canvasTex("i1eq_treeline", 2048, 512, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) {
    const x = rnd(i * 1.7) * w, top = h * (0.25 + 0.4 * rnd(Math.floor(x / 60) * 3.3) + 0.12 * rnd(i * 4.4)), r = 10 + 26 * rnd(i * 6.1);
    c.fillStyle = `rgb(${18 + 10 * rnd(i)},${30 + 14 * rnd(i * 2)},${52 + 16 * rnd(i * 3)})`; c.beginPath(); c.arc(x, top + r, r, 0, 7); c.fill();
    c.fillRect(x - r, top + r, 2 * r, h);
  }
  for (let i = 0; i < 26; i++) { const x = rnd(i * 8.8) * w; c.fillStyle = "rgba(255,206,140,0.85)"; c.fillRect(x, h * 0.86, 6, 5); }
});
// leaves: a cluster of small maple-ish leaves (alpha cut-out), dusk-graded
const leafTex = () => canvasTex("i1eq_leaves", 512, 512, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  for (let i = 0; i < 150; i++) {
    const a = rnd(i * 3.3) * Math.PI * 2, d = Math.sqrt(rnd(i * 5.1)) * 200, x = 256 + Math.cos(a) * d, y = 256 + Math.sin(a) * d, s = 16 + 14 * rnd(i * 7.7), r = rnd(i * 9.9) * 7;
    const t = rnd(i * 2.9);
    c.save(); c.translate(x, y); c.rotate(r);
    c.fillStyle = t < 0.5 ? `rgb(${46 + 30 * t},${82 + 40 * t},${52 + 10 * t})` : t < 0.8 ? "#3A6A3F" : "#6B8A45";
    c.beginPath(); c.moveTo(0, -s); c.quadraticCurveTo(s * 0.9, -s * 0.4, s * 0.55, s * 0.5); c.quadraticCurveTo(0, s * 0.95, -s * 0.55, s * 0.5); c.quadraticCurveTo(-s * 0.9, -s * 0.4, 0, -s); c.fill();
    c.strokeStyle = "rgba(20,40,20,0.5)"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, -s * 0.8); c.lineTo(0, s * 0.7); c.stroke();
    c.restore();
  }
});
// spruce needles: a fan of needle strokes (alpha)
const needleTex = () => canvasTex("i1eq_needles", 256, 256, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { const x = rnd(i * 2.3) * w, y = rnd(i * 4.7) * h, a = -1.2 + 2.4 * rnd(i * 6.1), l = 8 + 10 * rnd(i); c.strokeStyle = `rgb(${24 + 20 * rnd(i * 3)},${50 + 30 * rnd(i * 5)},${42 + 16 * rnd(i * 7)})`; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(a) * l, y + Math.cos(a) * l); c.stroke(); }
});
// a lit window's interior: a warm room (ceiling light, a framed picture, a curtain each side, a sofa back, a lamp)
const roomTex = (k) => canvasTex("i1eq_room" + k, 256, 384, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, k % 2 ? "#F7D9A4" : "#F3CE95"); g.addColorStop(1, k % 2 ? "#B9814E" : "#A9733F"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const lg = c.createRadialGradient(w * 0.5, 30, 4, w * 0.5, 30, 140); lg.addColorStop(0, "rgba(255,250,225,1)"); lg.addColorStop(1, "rgba(255,240,200,0)"); c.fillStyle = lg; c.fillRect(0, 0, w, 200);
  c.fillStyle = "rgba(90,60,40,0.55)"; c.fillRect(w * 0.3, h * 0.3, w * 0.4, h * 0.2); c.fillStyle = "rgba(240,220,180,0.8)"; c.fillRect(w * 0.33, h * 0.32, w * 0.34, h * 0.16);
  c.fillStyle = k % 3 === 0 ? "rgba(70,40,40,0.85)" : "rgba(50,60,80,0.85)"; c.fillRect(0, h * 0.68, w, h * 0.12);   // sofa back
  c.fillStyle = "rgba(40,30,25,0.6)"; c.fillRect(0, h * 0.8, w, h * 0.2);
  c.fillStyle = "rgba(140,60,50,0.75)"; c.fillRect(0, 0, w * 0.14, h); c.fillRect(w * 0.86, 0, w * 0.14, h);   // curtains
  if (k % 2) { c.fillStyle = "rgba(255,245,210,1)"; c.beginPath(); c.moveTo(w * 0.72, h * 0.52); c.lineTo(w * 0.82, h * 0.52); c.lineTo(w * 0.8, h * 0.6); c.lineTo(w * 0.74, h * 0.6); c.fill(); }
});
const darkWinTex = () => canvasTex("i1eq_darkwin", 128, 192, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#2A4168"); g.addColorStop(0.5, "#13223D"); g.addColorStop(1, "#1C2E4E"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = "rgba(170,190,230,0.18)"; c.beginPath(); c.moveTo(0, 0); c.lineTo(w * 0.5, 0); c.lineTo(0, h * 0.5); c.fill();
});
// the street lamp's glow pool on the ground (additive)
const poolTex = () => canvasTex("i1eq_pool", 256, 256, (c, w, h) => { const g = c.createRadialGradient(128, 128, 4, 128, 128, 128); g.addColorStop(0, "rgba(255,200,130,0.55)"); g.addColorStop(1, "rgba(255,200,130,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
const haloTex = () => canvasTex("i1eq_halo", 256, 256, (c, w, h) => { const g = c.createRadialGradient(128, 128, 2, 128, 128, 128); g.addColorStop(0, "rgba(255,226,170,0.9)"); g.addColorStop(0.25, "rgba(255,200,130,0.35)"); g.addColorStop(1, "rgba(255,200,130,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });

// ── a deciduous tree: trunk + recursive branches (bark tubes, merged) + leaf clusters (instanced cut-out quads) ───────────────
const treeGeo = (seed, H = 7, spread = 1) => {
  const tubes = [], tips = [];
  const grow = (p, dir, len, rad, depth) => {
    const pts = [p.clone()];
    let q = p.clone(), d = dir.clone();
    for (let k = 1; k <= 4; k++) { d.add(new THREE.Vector3((rnd(seed + depth * 13 + k * 7 + p.x) - 0.5) * 0.25, 0.04, (rnd(seed + depth * 17 + k * 3 + p.z) - 0.5) * 0.25)).normalize(); q = q.clone().addScaledVector(d, len / 4); pts.push(q); }
    tubes.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 6, rad, Math.max(5, 9 - depth), false));
    if (depth >= 4 || rad < 0.012) { tips.push(q); return; }
    const n = depth === 0 ? 4 : 3;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rnd(seed + depth * 5 + i) * 1.4, up = depth === 0 ? 0.55 : 0.35 + 0.3 * rnd(seed + i * 3 + depth);
      const nd = new THREE.Vector3(Math.cos(a) * spread, up * 2, Math.sin(a) * spread).normalize().lerp(d, 0.3).normalize();
      const at = pts[2 + Math.floor(rnd(seed + i * 11 + depth) * 2.99)];
      grow(at, nd, len * (0.62 + 0.12 * rnd(seed + i + depth * 9)), rad * 0.58, depth + 1);
      if (depth >= 2) tips.push(at);
    }
  };
  grow(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0), H * 0.42, H * 0.032, 0);
  return { wood: mergeGeometries(tubes), tips };
};
const Tree = ({ p, seed = 1, H = 7, spread = 1, leafN = 900 }) => {
  const T = useMemo(() => treeGeo(seed, H, spread), [seed, H, spread]);
  const M = useMemo(() => ({
    bark: pbr("bark_brown_02", [1, 4], { color: "#7C7A86", ns: 1.4, rough: 1, env: 0.2 }),
    leaf: new THREE.MeshStandardMaterial({ map: leafTex(), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.8, color: "#9FB0C4" }),
  }), []);
  const leaves = useMemo(() => {
    const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), M.leaf, leafN);
    for (let i = 0; i < leafN; i++) {
      const t = T.tips[i % T.tips.length], r = H * 0.09;
      const v = new THREE.Vector3(t.x + (rnd(seed * 7 + i * 1.3) - 0.5) * r * 2.2, t.y + (rnd(seed * 3 + i * 2.1) - 0.35) * r * 1.6, t.z + (rnd(seed * 5 + i * 3.7) - 0.5) * r * 2.2);
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd(i * 4.1 + seed) * 6.28, rnd(i * 5.3 + seed) * 6.28, rnd(i * 6.7 + seed) * 6.28));
      const s = H * (0.07 + 0.05 * rnd(i * 8.9 + seed));
      im.setMatrixAt(i, new THREE.Matrix4().compose(v, q, new THREE.Vector3(s, s, s)));
    }
    im.instanceMatrix.needsUpdate = true; return im;
  }, [T, M, leafN, H, seed]);
  return (
    <group position={p}>
      <mesh geometry={T.wood} material={M.bark} />
      <primitive object={leaves} />
    </group>
  );
};
// a spruce: a trunk and stacked needle cones
const Spruce = ({ p, H = 8, seed = 2 }) => {
  const G = useMemo(() => {
    const tiers = [];
    for (let i = 0; i < 9; i++) { const t = i / 9, r = H * 0.22 * (1 - t) + 0.15, hh = H * 0.22; const g = new THREE.ConeGeometry(r, hh, 14, 1, true); g.rotateY(rnd(seed + i) * 3); g.translate(0, H * 0.12 + t * H * 0.8 + hh / 2, 0); tiers.push(g); }
    return { cones: mergeGeometries(tiers), trunk: new THREE.CylinderGeometry(H * 0.02, H * 0.03, H * 0.3, 8).translate(0, H * 0.15, 0) };
  }, [H, seed]);
  const M = useMemo(() => ({ n: new THREE.MeshStandardMaterial({ map: (() => { const t = needleTex().clone(); t.source = needleTex().source; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 2); t.needsUpdate = true; return t; })(), color: "#8EA2B8", roughness: 0.9, side: THREE.DoubleSide }),
    bark: pbr("bark_brown_02", [1, 2], { color: "#5E5A62", ns: 1.2 }) }), []);
  return <group position={p}><mesh geometry={G.trunk} material={M.bark} /><mesh geometry={G.cones} material={M.n} /></group>;
};

// ── a two-storey house across the street (front faces +z) ───────────────────────────────────────────────────────────────
const House = ({ x, z, w = 8, d = 7, h = 5.6, kind = 0, lit = [1, 0, 0, 1, 0, 1], seed = 1 }) => {
  const M = useMemo(() => ({
    clap: pbr("white_planks_clean", [w / 1.6, h / 1.6], { color: ["#A9B6C8", "#C9BFA8", "#9FB0A4"][kind], ns: 1.3, rough: 0.9, env: 0.3, rot: Math.PI / 2 }),
    brick: pbr("red_brick_03", [w / 2.2, h / 1.4], { color: "#B49A92", ns: 1.2, rough: 1, env: 0.2 }),
    roof: pbr("grey_roof_01", [w / 2.4, 2.6], { color: "#7E8796", ns: 1.4, rough: 1, env: 0.2 }),
    chim: pbr("red_brick_03", [0.6, 2], { color: "#A88A82", ns: 1.2 }),
    trim: grain("white_oak_veneer", [1, 1], { color: "#E6E9EE", rough: 0.6, ns: 0.3 }),
    shut: grain("white_oak_veneer", [0.3, 1], { color: ["#22344F", "#3B2D2A", "#263D33"][kind], rough: 0.6, ns: 0.4 }),
    door: grain("white_oak_veneer", [0.5, 1], { color: ["#7A1F24", "#1F3150", "#2E4A3A"][kind], rough: 0.45, ns: 0.5 }),
    found: pbr("concrete_pavement", [w / 2, 0.3], { color: "#8C8F96", ns: 1 }),
    dark: new THREE.MeshStandardMaterial({ map: darkWinTex(), roughness: 0.15, metalness: 0.3, envMapIntensity: 1.2 }),
    brass: new THREE.MeshStandardMaterial({ color: "#B79A5A", roughness: 0.35, metalness: 1 }),
    lamp: new THREE.MeshBasicMaterial({ color: "#FFE0A8" }),
    halo: new THREE.MeshBasicMaterial({ map: haloTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }),
    rooms: [0, 1, 2, 3, 4, 5].map((k) => new THREE.MeshBasicMaterial({ map: roomTex(seed * 7 + k) })),
  }), [w, h, kind, seed]);
  const wall = kind === 1 ? M.brick : M.clap;
  const z1 = z + d / 2, roofH = 2.6;
  const roofGeo = useMemo(() => {
    const s = Math.hypot(d / 2 + 0.5, roofH), a = Math.atan2(roofH, d / 2 + 0.5);
    const g1 = new THREE.BoxGeometry(w + 0.6, 0.12, s); g1.translate(0, 0, s / 2); g1.rotateX(-a); g1.translate(0, 0, -(d / 2 + 0.5));
    const g2 = g1.clone(); g2.rotateY(Math.PI);
    return mergeGeometries([g1, g2]);
  }, [w, d]);
  const gableGeo = useMemo(() => { const sh = new THREE.Shape(); sh.moveTo(-d / 2, 0); sh.lineTo(d / 2, 0); sh.lineTo(0, roofH * (d / 2) / (d / 2 + 0.5)); sh.closePath(); const g = new THREE.ShapeGeometry(sh); g.rotateY(Math.PI / 2); return g; }, [d]);
  const wins = [];
  const cols = [-w * 0.33, 0, w * 0.33];
  [1.1, 3.6].forEach((wy, row) => cols.forEach((wx, ci) => { if (row === 0 && ci === 1) return; wins.push([wx, wy, lit[(row * 3 + ci) % lit.length], row * 3 + ci]); }));
  return (
    <group>
      <Mx g={bx(x - w / 2, x + w / 2, 0.35, h, z - d / 2, z1, 0.01)} m={wall} />
      <Mx g={bx(x - w / 2 - 0.05, x + w / 2 + 0.05, 0, 0.4, z - d / 2 - 0.05, z1 + 0.05, 0.01)} m={M.found} />
      <mesh geometry={roofGeo} material={M.roof} position={[x, h, z]} />
      {[-1, 1].map((s) => <mesh key={s} geometry={gableGeo} material={wall} position={[x + s * (w / 2 + 0.002), h, z]} rotation={[0, s < 0 ? Math.PI : 0, 0]} />)}
      <Mx g={bx(x + w * 0.28, x + w * 0.28 + 0.7, h, h + roofH + 0.6, z - 0.4, z + 0.4, 0.01)} m={M.chim} />
      <Mx g={bx(x + w * 0.28 - 0.06, x + w * 0.28 + 0.76, h + roofH + 0.6, h + roofH + 0.72, z - 0.46, z + 0.46, 0.01)} m={M.found} />
      {/* fascia and corner boards */}
      <Mx g={bx(x - w / 2 - 0.3, x + w / 2 + 0.3, h - 0.18, h, z1 + 0.0, z1 + 0.5, 0.01)} m={M.trim} />
      {[-1, 1].map((s) => <Mx key={s} g={bx(x + s * w / 2 - 0.09, x + s * w / 2 + 0.09, 0.35, h, z1 - 0.02, z1 + 0.04, 0.01)} m={M.trim} />)}
      {/* windows: trim, sill, glass (a lit room or dark glass), muntins, shutters */}
      {wins.map(([wx, wy, on, k], i) => (
        <group key={i} position={[x + wx, wy, z1]}>
          <Mx g={bx(-0.62, 0.62, -0.08, 1.62, 0.0, 0.08, 0.01)} m={M.trim} />
          <Mx g={bx(-0.72, 0.72, -0.16, -0.06, 0.0, 0.16, 0.01)} m={M.trim} />
          <mesh position={[0, 0.77, 0.085]} material={on ? M.rooms[k % 6] : M.dark}><planeGeometry args={[1.1, 1.56]} /></mesh>
          <Mx g={bx(-0.55, 0.55, 0.74, 0.8, 0.09, 0.12, 0.004)} m={M.trim} />
          <Mx g={bx(-0.03, 0.03, 0.0, 1.55, 0.09, 0.12, 0.004)} m={M.trim} />
          {[-1, 1].map((s) => <Mx key={s} g={bx(s * 0.68 - 0.24, s * 0.68 + 0.24, -0.05, 1.6, 0.02, 0.07, 0.01)} m={M.shut} p={[s * 0.22, 0, 0]} />)}
        </group>
      ))}
      {/* the front door with its trim, a knob, a porch roof on brackets and the porch light */}
      <group position={[x, 0.4, z1]}>
        <Mx g={bx(-0.62, 0.62, 0, 2.35, 0, 0.08, 0.01)} m={M.trim} />
        <Mx g={bx(-0.5, 0.5, 0.02, 2.2, 0.06, 0.12, 0.01)} m={M.door} />
        {[[-0.4, 0.4, 0.3, 1.05], [-0.4, 0.4, 1.2, 2.05]].map(([a, b, c0, c1], i) => <Mx key={i} g={bx(a, b, c0, c1, 0.12, 0.15, 0.02)} m={M.door} />)}
        <mesh position={[0.38, 1.05, 0.17]} material={M.brass}><sphereGeometry args={[0.04, 16, 12]} /></mesh>
        <Mx g={bx(-1.0, 1.0, 2.55, 2.68, 0, 1.0, 0.01)} m={M.trim} />
        {[-0.9, 0.9].map((s) => <Mx key={s} g={bx(s - 0.06, s + 0.06, 0, 2.55, 0.85, 0.97, 0.01)} m={M.trim} />)}
        <Mx g={bx(-1.1, 1.1, -0.4, 0.0, 0, 1.2, 0.01)} m={M.found} />
        <mesh position={[0.82, 1.9, 0.14]} material={M.lamp}><cylinderGeometry args={[0.07, 0.09, 0.26, 16]} /></mesh>
        <mesh position={[0.82, 1.9, 0.3]} material={M.halo}><planeGeometry args={[1.2, 1.2]} /></mesh>
      </group>
    </group>
  );
};
const Shrub = ({ p, s = 1, seed = 1 }) => {
  const M = useMemo(() => new THREE.MeshStandardMaterial({ map: leafTex(), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.85, color: "#7F96A8" }), []);
  const im = useMemo(() => {
    const n = 60, m = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), M, n);
    for (let i = 0; i < n; i++) { const a = rnd(seed + i * 1.3) * 6.28, r = Math.sqrt(rnd(seed + i * 2.7)) * 0.5 * s, y = 0.15 * s + rnd(seed + i * 4.1) * 0.7 * s;
      m.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(p[0] + Math.cos(a) * r, p[1] + y, p[2] + Math.sin(a) * r), new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd(i * 3 + seed) * 6, rnd(i * 5 + seed) * 6, 0)), new THREE.Vector3(0.6 * s, 0.6 * s, 0.6 * s))); }
    m.instanceMatrix.needsUpdate = true; return m;
  }, [M, p, s, seed]);
  return <primitive object={im} />;
};
const LampPost = ({ p }) => {
  const G = useMemo(() => ({
    post: lathe([[0, 0], [0.16, 0], [0.16, 0.08], [0.1, 0.16], [0.075, 0.4], [0.055, 3.0], [0.07, 3.06], [0.07, 3.12], [0, 3.12]], 32),
    cage: new THREE.CylinderGeometry(0.2, 0.13, 0.5, 6, 1, true),
    cap: new THREE.ConeGeometry(0.28, 0.25, 6),
  }), []);
  const M = useMemo(() => ({
    iron: grain("Metal009", [1, 2], { color: "#1C2330", rough: 0.5, metal: 0.8, ns: 0.4 }),
    glass: new THREE.MeshBasicMaterial({ color: "#FFE2A8", side: THREE.DoubleSide }),
    halo: new THREE.MeshBasicMaterial({ map: haloTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }),
    pool: new THREE.MeshBasicMaterial({ map: poolTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
  }), []);
  return (
    <group position={p}>
      <mesh geometry={G.post} material={M.iron} />
      <mesh geometry={G.cage} material={M.glass} position={[0, 3.37, 0]} />
      <mesh geometry={G.cap} material={M.iron} position={[0, 3.74, 0]} />
      <mesh material={M.halo} position={[0, 3.4, 0.3]}><planeGeometry args={[2.6, 2.6]} /></mesh>
      <mesh material={M.pool} position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[7, 7]} /></mesh>
    </group>
  );
};

export const WindowView = () => {
  const M = useMemo(() => ({
    sky: new THREE.MeshBasicMaterial({ map: skyTex(), fog: false }),
    line: new THREE.MeshBasicMaterial({ map: treelineTex(), transparent: true, alphaTest: 0.5, color: "#8E9CB8" }),
    lawn: pbr("leafy_grass", [8, 3], { color: "#7A9077", ns: 1.4, rough: 1, env: 0.1 }),
    lawn2: pbr("leafy_grass", [14, 4], { color: "#6E8470", ns: 1.4, rough: 1, env: 0.1 }),
    walk: pbr("concrete_pavement", [16, 1], { color: "#9AA0AA", ns: 1.2, rough: 1 }),
    kerb: pbr("concrete_pavement", [20, 0.2], { color: "#8E949E", ns: 1 }),
    road: pbr("asphalt_02", [10, 3], { color: "#6E7380", ns: 1.2, rough: 1 }),
    paint: new THREE.MeshStandardMaterial({ color: "#D8C27A", roughness: 0.8 }),
    core: new THREE.MeshStandardMaterial({ color: "#253A30", roughness: 1 }),
    hedge: new THREE.MeshStandardMaterial({ map: leafTex(), alphaTest: 0.45, side: THREE.DoubleSide, color: "#7F96A8", roughness: 0.85 }),
  }), []);
  return (
    <group>
      <mesh position={[0, 6, -70]} material={M.sky}><planeGeometry args={[150, 60]} /></mesh>
      <mesh position={[0, 6.5, -46]} material={M.line}><planeGeometry args={[110, 26]} /></mesh>
      {/* our lawn, the hedge, the sidewalk and kerb, the street with its centre line, the far kerb, sidewalk and lawns */}
      <Mx g={bx(-30, 30, -0.06, -0.02, -6.2, -1.8, 0.002)} m={M.lawn} />
      <Mx g={bx(-30, 30, -0.06, 0.0, -7.8, -6.2, 0.002)} m={M.walk} />
      <Mx g={bx(-30, 30, -0.2, 0.02, -8.0, -7.8, 0.01)} m={M.kerb} />
      <Mx g={bx(-30, 30, -0.24, -0.16, -16.0, -8.0, 0.002)} m={M.road} />
      {Array.from({ length: 12 }, (_, i) => <Mx key={i} g={bx(-29 + i * 5, -26.6 + i * 5, -0.16, -0.155, -12.08, -11.92, 0.001)} m={M.paint} />)}
      <Mx g={bx(-30, 30, -0.2, 0.02, -16.2, -16.0, 0.01)} m={M.kerb} />
      <Mx g={bx(-30, 30, -0.06, 0.0, -17.8, -16.2, 0.002)} m={M.walk} />
      <Mx g={bx(-30, 30, -0.06, -0.02, -40, -17.8, 0.002)} m={M.lawn2} />
      {/* the houses across the street, their walks and shrubs */}
      <House x={-9.5} z={-25.5} kind={1} lit={[1, 0, 1, 0, 1, 0]} seed={1} />
      <House x={0.5} z={-26} kind={0} lit={[0, 1, 1, 1, 0, 1]} seed={2} w={8.6} />
      <House x={10.5} z={-25.2} kind={2} lit={[1, 1, 0, 0, 0, 1]} seed={3} />
      {[-9.5, 0.5, 10.5].map((hx, i) => <Mx key={i} g={bx(hx - 0.6, hx + 0.6, -0.05, 0.01, -22, -17.8, 0.002)} m={M.walk} />)}
      {[[-12, -21.3], [-7, -21.3], [-2.5, -21.6], [3.5, -21.6], [8, -21], [13, -21]].map(([sx, sz], i) => <Shrub key={i} p={[sx, 0, sz]} s={1.2 + 0.4 * rnd(i)} seed={i * 9 + 1} />)}
      {/* trees: our maple at the left, street trees across, spruces between the houses */}
      <Tree p={[-3.4, 0, -4.6]} seed={11} H={8.5} leafN={1300} />
      <Tree p={[5.6, 0, -18.6]} seed={23} H={7.5} leafN={900} />
      <Tree p={[-5.2, 0, -19.0]} seed={37} H={6.8} leafN={800} />
      <Spruce p={[-14.5, 0, -27]} H={9} seed={4} />
      <Spruce p={[5.4, 0, -30]} H={10} seed={6} />
      <Spruce p={[15.6, 0, -28]} H={8} seed={8} />
      {/* the boxwood hedge along our lawn (leaf cut-outs over a dark core) */}
      <Mx g={bx(-12, 12, 0, 0.75, -6.05, -5.55, 0.2)} m={M.core} />
      <Shrub p={[-1.5, 0, -5.8]} s={1.1} seed={71} /><Shrub p={[1.2, 0, -5.8]} s={1.1} seed={73} /><Shrub p={[3.8, 0, -5.8]} s={1.0} seed={75} /><Shrub p={[-4.2, 0, -5.8]} s={1.05} seed={77} />
      <LampPost p={[2.4, 0, -7.2]} />
    </group>
  );
};
