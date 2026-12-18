// @ts-nocheck
// ★ V45 builder A — THE TRILLION LINE: the gauge tower, its rack-and-pinion carriage with the rocket, the FORTUNE drum counter, the
//   headline prism, the caliper, the price tag and the confetti. Dimensions and timelines live in a45_geo.ts; print in a45_tex.ts.
//   · the tower: twin square brass columns on navy marble plinths (a "high striker" portal), an engraved scale up each column
//     ($0 → $1.5 TRILLION, 5 m per trillion), a steel rack down each column's inner front edge, X-braced at the back, an entablature
//     engraved FORTUNE with urn finials; a finer central rule behind the rocket;
//   · THE LINE at $1,000,000,000,000 (y 6.000): a brass beam, a glowing glass tube slung under it (its underside IS the line), the
//     engraved plaque $1,000,000,000,000 standing on the beam, and above it the three-faced headline prism turning in two posts;
//   · the carriage: a brass yoke (its top edge = the rocket's nose tip = the reading), two steel staffs down to the cross-head, a 27-tooth
//     pinion at each end of the cross-head meshing with the racks (they really roll: θ = y / r), a ratchet wheel and sprung pawl on the
//     left pinion, guide rollers on the columns, pointer blades over the column scales; the rocket in a two-ring cradle in front; the
//     FORTUNE counter (three enamel number wheels behind a roll-top shutter, "$" and BILLION plates) hung under the yoke; the month
//     drum (MAY … DEC, 2026) on the cross-head.
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Glow, rnd, clamp01, canvasTex } from "./kit";
import { bevelBox } from "./mx";
import { Rocket45, LOOK, brass, steel, darkSteel } from "./p45_props";
import { marbleTex } from "./h_tex";
import { D, Y_LINE, EMBER } from "./a45_geo";
import { PL, colScaleTex, ruleTex, digitTex, monthTex, vernierTex, tagTex } from "./a45_tex";

const softTex = () => canvasTex("a45_soft", 128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.3, "rgba(255,255,255,0.5)"); g.addColorStop(0.65, "rgba(255,255,255,0.12)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.clearRect(0, 0, w, h); c.fillStyle = g; c.fillRect(0, 0, w, h); });
// a soft additive sprite with its own width and height (order-independent: additive, no depth write)
const Soft = ({ position, w = 1, h = 1, color = "#FFC97A", opacity = 0.5, normal = false, order = 6 }) => {
  const tex = useMemo(softTex, []);
  return <sprite position={position} scale={[w, h, 1]} renderOrder={order}><spriteMaterial map={tex} color={color} transparent opacity={opacity} blending={normal ? THREE.NormalBlending : THREE.AdditiveBlending} depthWrite={false} fog={false} /></sprite>;
};
// the plume as a soft teardrop (a blurred taper, full at the nozzle, gone at the tip) — drawn on camera-facing sprites
const plumeTex = () => canvasTex("a45_plume2", 128, 512, (c, w, h) => {
  c.clearRect(0, 0, w, h); c.save(); c.filter = "blur(7px)";
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.5, "rgba(255,255,255,0.7)"); g.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = g; c.beginPath(); c.moveTo(w * 0.16, 10); c.quadraticCurveTo(w * 0.5, -6, w * 0.84, 10); c.quadraticCurveTo(w * 0.66, h * 0.5, w * 0.5, h - 14); c.quadraticCurveTo(w * 0.34, h * 0.5, w * 0.16, 10); c.closePath(); c.fill(); c.restore();
});
const Plume = ({ y, w, h, color, opacity, order }) => {
  const tex = useMemo(plumeTex, []);
  return <sprite position={[0, y - h / 2, 0]} scale={[w, h, 1]} renderOrder={order}><spriteMaterial map={tex} color={color} transparent opacity={opacity} depthWrite={false} fog={false} toneMapped={false} /></sprite>;
};

const TAU = Math.PI * 2, HP = Math.PI / 2;
const prep = (g) => { const n = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(n.attributes)) if (!["position", "normal", "uv"].includes(k)) n.deleteAttribute(k); return n; };
const merge = (list) => mergeGeometries(list.map(prep));
const box = (w, h, d, x, y, z) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); return g; };
const cyl = (r, h, seg = 32, r2 = r) => new THREE.CylinderGeometry(r2, r, h, seg);
// a cylinder shell about the x-axis: φ from +z toward +y; uv = (x across, φ along) or as given
const arcShell = (r, x0, x1, p0, p1, seg, uvf) => {
  const P = [], N = [], U = [], I = [];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, p = p0 + (p1 - p0) * t, s = Math.sin(p), c = Math.cos(p);
    P.push(x0, r * s, r * c, x1, r * s, r * c); N.push(0, s, c, 0, s, c);
    const [ua, va] = uvf ? uvf(0, t, p) : [0, t], [ub, vb] = uvf ? uvf(1, t, p) : [1, t]; U.push(ua, va, ub, vb);
    if (i < seg) { const a = i * 2; I.push(a, a + 1, a + 3, a, a + 3, a + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2));
  g.setIndex(I); return g;
};
const gearGeo = (N, rRoot, rTip, thick, holes = 3) => {
  const s = new THREE.Shape(), st = TAU / N, P = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
  for (let k = 0; k < N; k++) {
    const a = k * st;
    for (const [r, da] of [[rRoot, -0.3], [rTip, -0.13], [rTip, 0.13], [rRoot, 0.3]]) { const [x, y] = P(r, a + da * st); if (k === 0 && da === -0.3) s.moveTo(x, y); else s.lineTo(x, y); }
  }
  s.closePath();
  for (let k = 0; k < holes; k++) { const a = (k / holes) * TAU + 0.5, h = new THREE.Path(); h.absarc(Math.cos(a) * rRoot * 0.56, Math.sin(a) * rRoot * 0.56, rRoot * 0.25, 0, TAU, true); s.holes.push(h); }
  const g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.0015, bevelSegments: 1, curveSegments: 20 });
  g.translate(0, 0, -thick / 2); return g;
};
const RAT = { n: 18, rin: 0.105, rout: 0.125, P: [0.215, 0.02], phi: (66.2 * Math.PI) / 180, L: 0.1886, beta: (-23.8 * Math.PI) / 180 };
const ratchetGeo = () => {
  const s = new THREE.Shape(), st = TAU / RAT.n;
  for (let k = 0; k < RAT.n; k++) {
    const a = k * st, b = a + st * 0.88;
    if (k === 0) s.moveTo(RAT.rout * Math.cos(a), RAT.rout * Math.sin(a)); else s.lineTo(RAT.rout * Math.cos(a), RAT.rout * Math.sin(a));
    s.lineTo(RAT.rin * Math.cos(b), RAT.rin * Math.sin(b)); s.lineTo(RAT.rin * Math.cos(a + st), RAT.rin * Math.sin(a + st));
  }
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.014, bevelEnabled: false }); g.translate(0, 0, -0.007); return g;
};
const pawlGeo = () => {
  const L = RAT.L, s = new THREE.Shape();
  s.moveTo(0.02, 0.034); s.lineTo(-L + 0.03, 0.03); s.lineTo(-L - 0.006, 0.02); s.lineTo(-L, 0); s.lineTo(-L + 0.022, 0.013); s.lineTo(0.02, 0.004); s.closePath();
  const a = new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: false }); a.translate(0, 0, -0.006);
  const b = cyl(0.024, 0.012, 24); b.rotateX(HP);
  return merge([a, b]);
};
let _G = null;
const GEO = () => (_G ??= (() => {
  const tooth = (() => { const p = D.rackP, s = new THREE.Shape(); s.moveTo(0, -0.3 * p); s.lineTo(-0.023, -0.13 * p); s.lineTo(-0.023, 0.13 * p); s.lineTo(0, 0.3 * p); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false }); g.translate(0, 0, -0.025); return g; })();
  const urn = new THREE.LatheGeometry([[0, 0], [0.11, 0], [0.12, 0.03], [0.06, 0.07], [0.05, 0.12], [0.13, 0.24], [0.15, 0.34], [0.12, 0.44], [0.05, 0.5], [0.04, 0.54], [0.07, 0.6], [0.05, 0.66], [0, 0.7]].map(([r, y]) => new THREE.Vector2(r, y)), 48);
  const rivet = new THREE.SphereGeometry(0.009, 12, 6, 0, TAU, 0, HP); rivet.rotateX(HP);
  const brace = (() => {
    const gs = [], z1 = -0.366, z2 = -0.384, bar = (x0, y0, x1, y1, z) => { const L = Math.hypot(x1 - x0, y1 - y0), g = new THREE.BoxGeometry(L, 0.05, 0.01); g.rotateZ(Math.atan2(y1 - y0, x1 - x0)); g.translate((x0 + x1) / 2, (y0 + y1) / 2, z); return g; };
    for (const [y0, y1] of [[0.95, 3.25], [3.25, 5.55], [7.6, 8.9]]) {
      gs.push(bar(-1.02, y0, 1.02, y1, z1), bar(-1.02, y1, 1.02, y0, z2));
      const b = cyl(0.07, 0.04, 32); b.rotateX(HP); b.translate(0, (y0 + y1) / 2, -0.37); gs.push(b);
    }
    for (const y of [0.95, 3.25, 5.55, 7.6, 8.9]) gs.push(box(2.04, 0.07, 0.036, 0, y, -0.375));
    return merge(gs);
  })();
  return { tooth, urn, rivet, brace, pinion: gearGeo(D.pinN, 0.166, 0.189, 0.04), ratchet: ratchetGeo(), pawl: pawlGeo() };
})());
let _M = null;
const MAT = () => (_M ??= (() => {
  const mar = marbleTex().clone(); mar.wrapS = mar.wrapT = THREE.RepeatWrapping; mar.repeat.set(0.4, 0.4); mar.needsUpdate = true;
  return {
    plinth: new THREE.MeshPhysicalMaterial({ map: mar, color: "#A9BCE0", roughness: 0.3, clearcoat: 0.9, clearcoatRoughness: 0.08, envMapIntensity: 0.5 }),
    brassSat: brass(0.4), brassPol: brass(0.2), brassD: new THREE.MeshStandardMaterial({ color: LOOK.brassDark, metalness: 1, roughness: 0.45 }),
    steel: steel(0.3), steelD: darkSteel(0.45),
    glass: new THREE.MeshPhysicalMaterial({ color: "#FFE9C4", transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0, clearcoat: 1, depthWrite: false }),
    rope: new THREE.MeshStandardMaterial({ color: "#D8CDB0", roughness: 0.9 }),
    ivory: new THREE.MeshPhysicalMaterial({ color: "#F1ECDC", roughness: 0.35, clearcoat: 0.5 }),
  };
})());
// an engraved plate's material: brushed brass, the cut letters light themselves (emissiveMap = the letter mask)
const plateMat = (P, k = 0) => new THREE.MeshStandardMaterial({ map: P.col, emissiveMap: P.mask, emissive: new THREE.Color("#FFC56E"), emissiveIntensity: k, metalness: 0.35, roughness: 0.36, envMapIntensity: 0.8 });
const useM = (fn) => useMemo(fn, []);
// a printed plate: a bevelled slab whose front (+z) carries the print
const Plate = ({ mat, w, h, t = 0.012, position, rotation, edge }) => {
  const e = edge ?? MAT().brassSat;
  const arr = useMemo(() => [e, e, e, e, mat, e], [mat, e]);
  return <mesh geometry={bevelBox(w, h, t, Math.min(0.004, t / 3), 2)} material={arr} position={position} rotation={rotation} />;
};
const Rivets = ({ pts, material }) => {
  const im = useMemo(() => { const m = new THREE.InstancedMesh(GEO().rivet, material ?? MAT().brassPol, pts.length), M = new THREE.Matrix4(); pts.forEach((p, i) => { M.makeTranslation(p[0], p[1], p[2]); m.setMatrixAt(i, M); }); m.instanceMatrix.needsUpdate = true; m.frustumCulled = false; return m; }, []);
  return <primitive object={im} />;
};

// ── THE TOWER (static) + the line, the plaque and the prism ────────────────────────────────────────────────────────────────────
/** glow: the line's light (1 = its steady level); plaque: the plaque's letters (0…); prism: its angle (0 = face A, +120° = B, −120° = C);
 *  faces: the letter light of each face { a, b, date, bloom } */
export const Tower45 = ({ glow = 1, segs = null, plaque = 0.9, prism = 0, faces = {}, glint = null }) => {
  const G = GEO(), M = MAT();
  const racks = useMemo(() => {
    const n = Math.floor((8.92 - 0.9) / D.rackP), k0 = Math.ceil(0.9 / D.rackP), im = new THREE.InstancedMesh(G.tooth, M.steel, n * 2), A = new THREE.Matrix4(), Rm = new THREE.Matrix4().makeRotationY(Math.PI);
    for (let i = 0; i < n; i++) { const y = (k0 + i) * D.rackP; A.makeTranslation(D.inner, y, 0.03); im.setMatrixAt(i * 2, A); A.makeTranslation(-D.inner, y, 0.03).multiply(Rm); im.setMatrixAt(i * 2 + 1, A); }
    im.instanceMatrix.needsUpdate = true; im.frustumCulled = false; return im;
  }, []);
  const m = useM(() => ({
    scaleR: new THREE.MeshStandardMaterial({ map: colScaleTex(false), metalness: 0.55, roughness: 0.42 }), scaleL: new THREE.MeshStandardMaterial({ map: colScaleTex(true), metalness: 0.55, roughness: 0.42 }),
    rule0: new THREE.MeshStandardMaterial({ map: ruleTex(0, 500, 1024), metalness: 0.55, roughness: 0.42 }), rule1: new THREE.MeshStandardMaterial({ map: ruleTex(500, 997, 2048), metalness: 0.55, roughness: 0.42 }), rule2: new THREE.MeshStandardMaterial({ map: ruleTex(1320, 1500, 640), metalness: 0.55, roughness: 0.42 }), rule3: new THREE.MeshStandardMaterial({ map: ruleTex(1036, 1136, 512), metalness: 0.55, roughness: 0.42 }),
    plaque: plateMat(PL.plaque()), a: plateMat(PL.faceA()), b: plateMat(PL.faceB()), date: plateMat(PL.date()), bloom: plateMat(PL.bloom()), fortune: plateMat(PL.fortune(), 0.25),
    cores: D.segX.map(() => new THREE.MeshBasicMaterial({ color: "#FFD9A0", toneMapped: false })),
  }));
  m.plaque.emissiveIntensity = plaque; m.a.emissiveIntensity = faces.a ?? 0.35; m.b.emissiveIntensity = faces.b ?? 0; m.date.emissiveIntensity = faces.date ?? 0; m.bloom.emissiveIntensity = faces.bloom ?? 0;
  // the line's five tubes, each with its own level (upgrade): an amber ember at rest, warm white at 1, blown out on the flare
  const sg = (segs ?? D.segX.map(() => glow)).map((x) => Math.max(0, x)), gk = sg.reduce((a, b) => a + b, 0) / sg.length;
  sg.forEach((g, i) => m.cores[i].color.setRGB(Math.min(1.7, 0.2 + 0.9 * g), Math.min(1.5, 0.08 + 0.72 * g), Math.min(1.3, 0.01 + 0.47 * g)));
  const ph = D.prismS - 0.015, pk = ph / 0.385;   // the prism's face height (the faces were laid out for 0.385)
  const rivets = useMemo(() => {
    const o = [];
    for (const s of [-1, 1]) {
      for (let y = 1.0; y < 8.95; y += 0.25) o.push([s * 1.047, y, 0.06]);
      for (const dx of [-0.14, 0, 0.14]) o.push([s * D.colX + dx, 0.86, 0.0005]);
      for (const dy of [-(D.plaqueH / 2 - 0.03), D.plaqueH / 2 - 0.03]) o.push([s * 0.822, D.plaqueY + dy, D.plaqueZ + 0.0005]);
    }
    for (let x = -1.3; x <= 1.31; x += 0.2) o.push([x, 9.045, 0.0805], [x, 9.455, 0.0805]);
    return o;
  }, []);
  const rho = D.prismS / (2 * Math.sqrt(3));   // the prism's inradius
  return (
    <group>
      {[-1, 1].map((s) => (
        <group key={s}>
          {/* plinth: navy marble with a brass collar; the column: satin brass, its base and necking mouldings */}
          <mesh geometry={bevelBox(0.66, 0.7, 0.66, 0.015)} material={M.plinth} position={[s * D.colX, 0.35, -0.2]} />
          <mesh geometry={bevelBox(0.7, 0.05, 0.7, 0.012)} material={M.brassPol} position={[s * D.colX, 0.725, -0.2]} />
          <mesh geometry={bevelBox(0.52, 0.07, 0.52, 0.02)} material={M.brassSat} position={[s * D.colX, 0.785, -0.2]} />
          <mesh geometry={bevelBox(D.colW, D.colTop - 0.8, D.colD, 0.012)} material={M.brassSat} position={[s * D.colX, (D.colTop + 0.8) / 2, -0.2]} />
          <mesh geometry={bevelBox(0.48, 0.06, 0.48, 0.015)} material={M.brassPol} position={[s * D.colX, 8.94, -0.2]} />
          {/* the rack's bar on the inner front edge and the engraved scale beside it */}
          <mesh geometry={bevelBox(0.05, 8.1, 0.06, 0.004, 2)} material={M.steelD} position={[s * 1.046, 4.92, 0.03]} />
          <mesh material={s > 0 ? m.scaleR : m.scaleL} position={[s * 1.175, 4.75, 0.006]} scale={[1, 1, 1]}><planeGeometry args={[0.17, 7.5]} /></mesh>
          {/* the line's outer stub and its ball finial */}
          <mesh geometry={bevelBox(0.42, 0.12, 0.12, 0.012)} material={M.brassPol} position={[s * 1.63, D.beamY, -0.35]} />
          <mesh material={M.brassPol} position={[s * 1.88, D.beamY, -0.35]}><sphereGeometry args={[0.075, 32, 20]} /></mesh>
          <mesh geometry={G.urn} material={M.brassPol} position={[s * D.colX, 9.58, -0.2]} />
          {/* the prism's post with its pivot boss */}
          <mesh geometry={bevelBox(0.05, D.prismY + 0.07 - 6.18, 0.07, 0.008)} material={M.brassSat} position={[s * 0.9, (D.prismY + 0.07 + 6.18) / 2, D.prismZ]} />
          <mesh material={M.brassPol} position={[s * 0.9, D.prismY, D.prismZ]} rotation={[0, 0, HP]}><cylinderGeometry args={[0.045, 0.045, 0.07, 32]} /></mesh>
          <mesh material={M.steel} position={[s * 0.868, D.prismY, D.prismZ]} rotation={[0, 0, HP]}><cylinderGeometry args={[0.016, 0.016, 0.04, 20]} /></mesh>
          <mesh material={M.brassPol} position={[s * 0.9, D.prismY + 0.1, D.prismZ]}><cylinderGeometry args={[0.042, 0.026, 0.06, 32, 1, true]} /></mesh>
          {/* the tube's end ferrule */}
          <mesh material={M.brassPol} position={[s * 0.99, D.tubeY, D.tubeZ]} rotation={[0, 0, HP]}><cylinderGeometry args={[0.03, 0.03, 0.06, 32]} /></mesh>
        </group>
      ))}
      <primitive object={racks} />
      <Rivets pts={rivets} />
      <mesh geometry={G.brace} material={M.brassD} />
      {/* the entablature: FORTUNE */}
      <mesh geometry={bevelBox(3.24, 0.5, 0.56, 0.015)} material={M.brassSat} position={[0, 9.25, -0.2]} />
      <mesh geometry={bevelBox(3.4, 0.08, 0.7, 0.012)} material={M.brassPol} position={[0, 9.54, -0.2]} />
      <mesh geometry={bevelBox(3.3, 0.04, 0.62, 0.01)} material={M.brassPol} position={[0, 8.99, -0.2]} />
      <Plate mat={m.fortune} w={2.2} h={0.322} position={[0, 9.25, 0.086]} />
      <mesh material={M.brassPol} position={[0, 9.58 + 0.13, -0.2]}><sphereGeometry args={[0.13, 40, 24]} /></mesh>
      <mesh material={M.brassPol} position={[0, 9.6, -0.2]}><cylinderGeometry args={[0.07, 0.1, 0.06, 32]} /></mesh>
      {/* the central rule behind the rocket (a finer scale, in $ billions) */}
      <mesh material={m.rule0} position={[0.17, 2.25, -0.2]}><planeGeometry args={[0.14, 2.5]} /></mesh>
      <mesh material={m.rule1} position={[0.17, 4.7425, -0.2]}><planeGeometry args={[0.14, 2.485]} /></mesh>
      <mesh material={m.rule2} position={[0.17, 8.05, -0.2]}><planeGeometry args={[0.14, 0.9]} /></mesh>
      {/* the stretch between the line and its plaque: the nose hangs here at 1,100 (integrator: the plaque raised clear of the rocket) */}
      <mesh material={m.rule3} position={[0.17, 6.43, -0.2]}><planeGeometry args={[0.14, 0.5]} /></mesh>
      <mesh geometry={box(0.16, 0.5, 0.012, 0.17, 6.43, -0.212)} material={M.brassD} />
      <mesh geometry={box(0.16, 4.99, 0.012, 0.17, 3.4925, -0.212)} material={M.brassD} />
      <mesh geometry={box(0.16, 0.92, 0.012, 0.17, 8.05, -0.212)} material={M.brassD} />
      {[1.2, 2.4, 3.6, 4.8, 5.9, 7.75, 8.4].map((y) => <mesh key={y} geometry={box(0.03, 0.03, 0.17, 0.17, y, -0.29)} material={M.brassD} />)}
      {/* THE LINE: the beam, the glowing tube slung under it, the plaque */}
      <mesh geometry={bevelBox(2.04, 0.12, 0.12, 0.012)} material={M.brassPol} position={[0, D.beamY, -0.35]} />
      {D.segX.map(([x0, x1], i) => <mesh key={i} material={m.cores[i]} position={[(x0 + x1) / 2, D.tubeY, D.tubeZ]} rotation={[0, 0, HP]} userData={{ noShadow: true }}><cylinderGeometry args={[0.0125, 0.0125, x1 - x0 - 0.012, 24]} /></mesh>)}
      <mesh material={M.glass} position={[0, D.tubeY, D.tubeZ]} rotation={[0, 0, HP]} renderOrder={3}><cylinderGeometry args={[D.tubeR, D.tubeR, 1.96, 48]} /></mesh>
      {[-0.66, -0.22, 0.22, 0.66].map((x) => (
        <group key={x} position={[x, D.tubeY, D.tubeZ]}>
          <mesh material={M.brassPol} rotation={[0, HP, 0]}><torusGeometry args={[0.026, 0.005, 12, 48]} /></mesh>
          <mesh geometry={box(0.012, 0.02, 0.012, 0, 0.034, 0)} material={M.brassPol} />
        </group>
      ))}
      {D.segX.map(([x0, x1], i) => { const g = sg[i], k = Math.max(0, g - EMBER); return <Soft key={i} position={[(x0 + x1) / 2, D.tubeY, D.tubeZ + 0.03]} w={(x1 - x0) * 1.9} h={0.2 + 0.2 * Math.min(3, g)} color="#FFAE55" opacity={Math.min(0.85, 0.3 * k)} />; })}
      <pointLight position={[0, Y_LINE - 0.1, 0.25]} color="#FFC27A" intensity={0.55 * gk} distance={2.6} decay={2} />
      {glint && <Soft position={[glint.x * D.plaqueW * 0.46, D.plaqueY, D.plaqueZ + 0.02]} w={0.5} h={0.5} color="#FFE2A8" opacity={0.5 * glint.k} />}
      <Plate mat={m.plaque} w={D.plaqueW} h={D.plaqueH} t={0.03} position={[0, D.plaqueY, D.plaqueZ - 0.015]} edge={M.brassPol} />
      {[-0.6, 0.6].map((x) => <group key={x}><mesh geometry={box(0.1, 0.022, 0.05, x, 6.19, D.plaqueZ - 0.015)} material={M.brassD} /><mesh material={M.brassPol} position={[x, (6.18 + D.plaqueY - D.plaqueH / 2) / 2, D.plaqueZ - 0.015]}><cylinderGeometry args={[0.013, 0.013, D.plaqueY - D.plaqueH / 2 - 6.18, 24]} /></mesh><mesh geometry={box(0.1, 0.022, 0.05, x, D.plaqueY - D.plaqueH / 2 - 0.012, D.plaqueZ - 0.015)} material={M.brassD} /></group>)}
      {/* the headline prism */}
      <group position={[0, D.prismY, D.prismZ]} rotation={[prism, 0, 0]}>
        <group rotation={[Math.PI / 3, 0, 0]}><mesh material={M.brassD} rotation={[0, 0, HP]}><cylinderGeometry args={[D.prismS / Math.sqrt(3) - 0.004, D.prismS / Math.sqrt(3) - 0.004, 1.7, 3]} /></mesh></group>
        <mesh material={M.steel} rotation={[0, 0, HP]}><cylinderGeometry args={[0.014, 0.014, 1.74, 20]} /></mesh>
        <group><Plate mat={m.a} w={1.7} h={ph} t={0.006} position={[0, 0, rho + 0.002]} /></group>
        <group rotation={[-TAU / 3, 0, 0]}><Plate mat={m.b} w={1.7} h={ph} t={0.006} position={[0, 0, rho + 0.002]} /></group>
        <group rotation={[TAU / 3, 0, 0]}>
          <Plate mat={m.date} w={1.656} h={0.31} t={0.006} position={[0, ph / 2 - 0.155 - 0.005, rho + 0.002]} />
          <Plate mat={m.bloom} w={1.654} h={ph - 0.31 - 0.015} t={0.006} position={[0, -ph / 2 + (ph - 0.325) / 2 + 0.005, rho + 0.002]} />
        </group>
      </group>
    </group>
  );
};

// ── THE CARRIAGE ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
const wheelGeo = (() => { let g; return () => (g ??= arcShell(D.wheelR, -D.wheelW / 2, D.wheelW / 2, 0, TAU, 96, (u, t) => [u, 0.5 + t])); })();
/** nose: the reading (the nose tip's height); flame 0…1; shutter 0 (closed) … 1; wheels: the three digit values; month: steps from JUN;
 *  pawl 0 (riding the ratchet) … 1 (lifted clear); fig: the counter's light; caliperSide: leave the right clear */
export const Carriage45 = ({ f, nose, flame = 0, shutter = 0, wheels = [0, 9, 4, 6], month = 0, pawl = 0, fig = 0, monthDim = 0, warm = 0, shake = 0 }) => {
  const G = GEO(), M = MAT();
  const m = useM(() => {
    const dt = digitTex(); dt.wrapT = THREE.RepeatWrapping; dt.anisotropy = 8;
    const dk = digitTex(true); dk.wrapT = THREE.RepeatWrapping; dk.anisotropy = 8;
    return {
      wheel: new THREE.MeshPhysicalMaterial({ map: dt, emissiveMap: dt, emissive: new THREE.Color("#FFDFA8"), emissiveIntensity: 0, roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
      wheelK: new THREE.MeshPhysicalMaterial({ map: dk, emissiveMap: dk, emissive: new THREE.Color("#FFDFA8"), emissiveIntensity: 0, roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
      shutter: (() => { const p = PL.shutter(); const mm = plateMat(p, 0.2); mm.side = THREE.DoubleSide; return mm; })(),
      shell: new THREE.MeshStandardMaterial({ color: LOOK.brass, metalness: 1, roughness: 0.36, side: THREE.DoubleSide }),
      dollar: plateMat(PL.dollar(), 0.15), billion: plateMat(PL.billion(), 0.15), yr: plateMat(PL.yr(), 0.2),
      months: Array.from({ length: 8 }, (_, k) => new THREE.MeshPhysicalMaterial({ map: monthTex(k), roughness: 0.4, clearcoat: 0.4 })),
    };
  });
  m.wheel.emissiveIntensity = 0.1 + 0.3 * fig; m.wheelK.emissiveIntensity = 0.1 + 0.3 * fig; m.dollar.emissiveIntensity = 0.15 + 0.75 * fig; m.billion.emissiveIntensity = 0.15 + 0.75 * fig;
  const yc = nose + D.crossDY, th = (yc - 0.5 * D.rackP) / D.pinR;
  // the pawl rides the ratchet: lifted by the tooth under its tip, clear when `pawl` is 1
  const st = TAU / RAT.n, frac = ((((RAT.phi - (th + Math.PI)) / st) % 1) + 1) % 1;
  const lift = (0.02 * (frac > 0.88 ? (frac - 0.88) / 0.12 : 1 - frac / 0.88)) / RAT.L + 0.32 * pawl;
  const shell = useMemo(() => arcShell(D.hubR, -0.295, 0.295, (28 * Math.PI) / 180, (332 * Math.PI) / 180, 72), []);
  const shut = useMemo(() => arcShell(0.385, -0.2435, 0.2435, (-25 * Math.PI) / 180, (25 * Math.PI) / 180, 24, (u, t) => [u, t]), []);
  const slat = useMemo(() => merge(Array.from({ length: 9 }, (_, k) => { const p = ((-25 + k * 6.25) * Math.PI) / 180, g = new THREE.BoxGeometry(0.487, 0.004, 0.004); g.translate(0, 0.3875 * Math.sin(p), 0.3875 * Math.cos(p)); return g; })), []);
  const drum = useMemo(() => { const g = new THREE.CylinderGeometry(D.mdR - 0.006, D.mdR - 0.006, 0.34, 8); g.rotateZ(HP); g.rotateX(Math.PI / 8); return g; }, []);
  
  const rv = useMemo(() => { const o = []; for (let x = -0.9; x <= 0.91; x += 0.15) o.push([x, -0.03, -0.029]); for (const x of [-0.78, -0.62, 0.62, 0.78]) for (const dy of [-0.05, 0.05]) o.push([x, D.crossDY + dy, 0.001]); return o; }, []);
  const hx = D.hubX, hy = D.hubDY, hz = D.hubZ, bz = 0.705;
  const mR = D.mdR * Math.cos(Math.PI / 8);   // the month drum's inradius
  const mH = 2 * D.mdR * Math.sin(Math.PI / 8) - 0.004, mdY = D.mdDY;
  // the strain of the burn (upgrade): the whole carriage trembles a hair on its rollers while the engine drives it (two incommensurate sines)
  const shx = shake * (0.0016 * Math.sin(f * 2.3) + 0.0011 * Math.sin(f * 3.7 + 1)), shr = shake * 0.0011 * Math.sin(f * 2.9 + 0.5);
  const flick = 1 + 0.05 * Math.sin(f * 1.31) + 0.035 * Math.sin(f * 2.17 + 1.3);
  return (
    <group position={[shx, nose, 0]} rotation={[0, 0, shr]}>
      {/* the yoke (its top edge is the reading), the pointer blades over the column scales */}
      <mesh geometry={bevelBox(1.98, 0.055, 0.05, 0.006)} material={M.brassPol} position={[0, -0.0325, -0.055]} />
      <mesh geometry={box(1.96, 0.005, 0.03, 0, -0.0025, -0.055)} material={M.steel} />
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh geometry={bevelBox(0.04, 0.05, 0.12, 0.005)} material={M.brassPol} position={[s * 0.95, -0.027, 0.028]} />
          <mesh geometry={box(0.23, 0.006, 0.012, s * 1.06, -0.003, 0.074)} material={M.steel} />
          <mesh geometry={box(0.2, 0.03, 0.01, s * 1.045, -0.02, 0.073)} material={M.brassD} />
          {/* the staff */}
          <mesh material={M.steel} position={[s * 0.8, (D.crossDY + 0.08 - 0.06) / 2, -0.055]}><cylinderGeometry args={[0.018, 0.018, -D.crossDY - 0.14, 32]} /></mesh>
          <mesh material={M.brassPol} position={[s * 0.8, -0.075, -0.055]}><cylinderGeometry args={[0.03, 0.03, 0.03, 32]} /></mesh>
          <mesh material={M.brassPol} position={[s * 0.8, D.crossDY + 0.095, -0.055]}><cylinderGeometry args={[0.03, 0.03, 0.03, 32]} /></mesh>
          {/* the pinion on its axle (rolls on the rack) */}
          <group position={[s * D.pinX, D.crossDY, 0.03]} rotation={[0, 0, s > 0 ? -th : th + Math.PI]}>
            <mesh geometry={G.pinion} material={M.brassPol} />
            <mesh material={M.steel} rotation={[HP, 0, 0]} position={[0, 0, 0.012]}><cylinderGeometry args={[0.034, 0.034, 0.07, 6]} /></mesh>
            {s < 0 && <mesh geometry={G.ratchet} material={M.steel} position={[0, 0, 0.029]} />}
          </group>
          {/* guide rollers on the column's inner face */}
          {[-0.16, 0.16].map((dy) => (
            <group key={dy} position={[s * 0.985, D.crossDY + dy, -0.2]}>
              <mesh material={M.steel} rotation={[HP, 0, 0]}><cylinderGeometry args={[0.035, 0.035, 0.05, 32]} /></mesh>
              <mesh geometry={box(0.11, 0.03, 0.03, -s * 0.045, 0, 0)} material={M.steelD} />
            </group>
          ))}
          <mesh geometry={box(0.03, 0.36, 0.12, s * 0.9, D.crossDY, -0.16)} material={M.steelD} />
        </group>
      ))}
      {/* the pawl on its post (left) */}
      <group position={[-D.pinX + RAT.P[0], D.crossDY + RAT.P[1], 0]}>
        <mesh material={M.steel} rotation={[HP, 0, 0]} position={[0, 0, 0.036]}><cylinderGeometry args={[0.011, 0.011, 0.072, 20]} /></mesh>
        <mesh geometry={G.pawl} material={M.brassD} position={[0, 0, 0.059]} rotation={[0, 0, RAT.beta - lift]} />
        <mesh material={M.brassPol} rotation={[HP, 0, 0]} position={[0, 0, 0.069]}><cylinderGeometry args={[0.016, 0.016, 0.008, 20]} /></mesh>
      </group>
      {/* the cross-head */}
      <mesh geometry={bevelBox(1.8, 0.16, 0.1, 0.012)} material={M.steelD} position={[0, D.crossDY, -0.05]} />
      <mesh geometry={bevelBox(1.5, 0.05, 0.012, 0.004, 2)} material={M.brassSat} position={[0, D.crossDY + 0.045, 0.004]} />
      <Rivets pts={rv} />
      {/* the month drum (upgrade: moved clear of the plume and up out of the caption zone): hung from the yoke on two rods to the right
          of the rocket, a steel housing with a brass-framed window, the year on a plate under the window */}
      {[-0.16, 0.16].map((dx) => <mesh key={dx} material={M.steel} position={[D.mdX + dx, (-0.06 + mdY + 0.175) / 2, -0.055]}><cylinderGeometry args={[0.008, 0.008, -0.06 - mdY - 0.175, 16]} /></mesh>)}
      {[-0.16, 0.16].map((dx) => <mesh key={dx} material={M.brassPol} position={[D.mdX + dx, -0.068, -0.055]}><cylinderGeometry args={[0.018, 0.018, 0.016, 20]} /></mesh>)}
      <group position={[D.mdX, mdY, D.mdZ]}>
        <mesh geometry={merge([box(0.44, 0.03, 0.33, 0, 0.16, 0), box(0.44, 0.03, 0.33, 0, -0.16, 0), box(0.03, 0.29, 0.33, -0.205, 0, 0), box(0.03, 0.29, 0.33, 0.205, 0, 0), box(0.38, 0.081, 0.012, 0, 0.1045, 0.159), box(0.38, 0.081, 0.012, 0, -0.1045, 0.159), box(0.44, 0.03, 0.17, 0, 0.16, -0.25)])} material={M.steelD} />
        <mesh geometry={merge([box(0.35, 0.007, 0.007, 0, 0.0605, 0.168), box(0.35, 0.007, 0.007, 0, -0.0605, 0.168), box(0.007, 0.128, 0.007, -0.175, 0, 0.168), box(0.007, 0.128, 0.007, 0.175, 0, 0.168)])} material={M.brassPol} />
        {[[-0.19, 0.16], [0.19, 0.16], [-0.19, -0.16], [0.19, -0.16]].map(([x, y]) => <mesh key={x + "m" + y} geometry={GEO().rivet} material={M.brassPol} position={[x, y, 0.1655]} />)}
        {(() => { const k = 1 - 0.8 * monthDim; for (const mm of m.months) mm.color.setScalar(k); return null; })() /* integrator: the ivory month plate can go dark where captions run over it (not needed any more: it now sits above them) */}
        <group rotation={[month * (TAU / 8), 0, 0]}>
          <mesh geometry={drum} material={M.ivory} />
          <mesh material={M.steel} rotation={[0, 0, HP]}><cylinderGeometry args={[0.012, 0.012, 0.38, 16]} /></mesh>
          {m.months.map((mm, k) => (
            <group key={k} rotation={[-k * (TAU / 8), 0, 0]}><mesh material={mm} position={[0, 0, mR + 0.001]}><planeGeometry args={[0.336, mH]} /></mesh></group>
          ))}
        </group>
        <Plate mat={m.yr} w={0.2} h={0.062} t={0.006} position={[0, -0.104, 0.1685]} />
      </group>
      {/* the rocket in its cradle */}
      {/* upgrade: the cradle's spine hangs from the yoke (it stood on the month drum's housing): an arm forward from the yoke, the rod down to the lower ring */}
      <mesh geometry={bevelBox(0.05, 0.026, 0.36, 0.005)} material={M.brassPol} position={[0, -0.045, 0.1]} />
      <mesh material={M.steel} position={[0, (-0.058 - 0.87) / 2, 0.25]}><cylinderGeometry args={[0.013, 0.013, 0.87 - 0.058, 20]} /></mesh>
      <mesh material={M.brassPol} position={[0, -0.875, 0.25]}><sphereGeometry args={[0.02, 20, 12]} /></mesh>
      {[-0.84, -0.4].map((y) => (
        <group key={y} position={[0, y, 0]}>
          <mesh material={M.brassPol} position={[0, 0, D.rocketZ]} rotation={[HP, 0, 0]}><torusGeometry args={[0.062, 0.008, 14, 48]} /></mesh>
          <mesh geometry={box(0.02, 0.02, 0.11, 0, 0, 0.305)} material={M.brassPol} />
        </group>
      ))}
      <Rocket45 scale={D.rocketS} position={[0, -D.rocketS, D.rocketZ]} flame={flame} f={f} />
      {/* upgrade: the plume's warm core and mantle (additive cones round the shared rocket's white streak), its glow, and the engine's
          warm practical on the carriage brass (no shadow; it follows the burn, eased) */}
      {flame > 0.01 && (
        <group position={[0, -D.rocketS, D.rocketZ]} scale={[0.6 + 0.4 * flame, flame * flick, 0.6 + 0.4 * flame]}>
          {/* an additive orange turns grey-violet over the blue hall, so the plume's body is three ordinary (alpha) soft teardrops in a FIXED order */}
          <Plume y={0.01} w={0.21} h={0.84} color="#FF6410" opacity={0.92} order={7} />
          <Plume y={0.005} w={0.125} h={0.6} color="#FFBE3A" opacity={0.95} order={8} />
          <Plume y={0} w={0.06} h={0.34} color="#FFF4D2" opacity={1} order={9} />
        </group>
      )}
      {flame > 0.01 && <Soft normal order={5} position={[0, -D.rocketS - 0.27, D.rocketZ - 0.03]} w={0.86} h={1.15 + 0.04 * Math.sin(f * 1.31)} color="#FF6410" opacity={0.62 * flame} />}
      {flame > 0.01 && <Soft position={[0, -D.rocketS - 0.18, D.rocketZ + 0.07]} w={0.5} h={0.66 + 0.03 * Math.sin(f * 1.31)} color="#FF8A30" opacity={0.8 * flame} />}
      {flame > 0.01 && <Soft position={[0, -D.rocketS - 0.05, D.rocketZ + 0.08]} w={0.3} h={0.26} color="#FFD9A0" opacity={0.8 * flame} />}
      <pointLight position={[0, -D.rocketS - 0.22, D.rocketZ + 0.25]} color="#FF8E3C" intensity={3.4 * warm} distance={2.6} decay={2} />
      {/* the FORTUNE counter under the yoke */}
      {[-0.2, 0.2].map((dx) => (
        <group key={dx}>
          <mesh geometry={box(0.05, 0.026, 0.38, hx + dx, -0.045, 0.16)} material={M.brassD} />
          <mesh material={M.steel} position={[hx + dx, (hy + D.hubR - 0.058) / 2 + 0.004, hz]}><cylinderGeometry args={[0.007, 0.007, -hy - D.hubR - 0.05, 16]} /></mesh>
          <mesh geometry={box(0.07, 0.03, 0.12, hx + dx, hy + D.hubR + 0.005, hz)} material={M.brassPol} />
        </group>
      ))}
      <group position={[hx, hy, hz]}>
        <mesh geometry={shell} material={m.shell} />
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.295, 0, 0]} rotation={[0, s * HP, 0]}>
            <mesh material={M.brassSat}><circleGeometry args={[D.hubR, 64]} /></mesh>
            <mesh material={M.brassPol} position={[0, 0, 0.004]}><torusGeometry args={[D.hubR - 0.012, 0.012, 12, 64]} /></mesh>
            <mesh material={M.brassPol} position={[0, 0, 0.003]}><torusGeometry args={[0.2, 0.006, 10, 48]} /></mesh>
            <mesh material={M.steel} position={[0, 0, 0.012]} rotation={[HP, 0, 0]}><cylinderGeometry args={[0.05, 0.06, 0.024, 6]} /></mesh>
          </group>
        ))}
        {D.wheelX.map((x, i) => <mesh key={i} geometry={wheelGeo()} material={i === 0 ? m.wheelK : m.wheel} position={[x - hx, 0, 0]} rotation={[(wheels[i] / 10) * TAU, 0, 0]} />)}
        {[D.wheelX[0] - D.wheelP / 2, ...D.wheelX.map((x) => x + D.wheelP / 2)].map((x) => <mesh key={x} material={M.brassD} position={[x - hx, 0, 0]} rotation={[0, 0, HP]}><cylinderGeometry args={[0.37, 0.37, 0.004, 64]} /></mesh>)}
        <group position={[0.0455, 0, 0]} rotation={[-0.96 * clamp01(shutter), 0, 0]}>
          <mesh geometry={shut} material={m.shutter} />
          <mesh geometry={slat} material={M.brassD} />
          <mesh geometry={box(0.2, 0.014, 0.012, 0, -0.385 * Math.sin(0.4), 0.39 * Math.cos(0.4))} material={M.brassPol} />
        </group>
        {/* the bezel: a flat brass frame, "$" to the left of the window, BILLION under it */}
        <mesh geometry={merge([box(0.62, 0.095, 0.02, 0.005, 0.1825, bz - hz - 0.01), box(0.62, 0.165, 0.02, 0.005, -0.2175, bz - hz - 0.01), box(0.105, 0.27, 0.02, -0.2525, 0, bz - hz - 0.01), box(0.024, 0.27, 0.02, 0.303, 0, bz - hz - 0.01)])} material={M.brassSat} />
        <Plate mat={m.dollar} w={0.09} h={0.24} t={0.008} position={[-0.2525, 0, bz - hz + 0.003]} />
        <Plate mat={m.billion} w={0.4} h={0.121} t={0.008} position={[0.065, -0.2175, bz - hz + 0.003]} />
        {[[-0.29, 0.2], [0.3, 0.2], [-0.29, -0.27], [0.3, -0.27]].map(([x, y]) => <mesh key={x + "" + y} geometry={GEO().rivet} material={M.brassPol} position={[x, y, bz - hz]} />)}
        {/* standoffs from the drum to the bezel */}
        {[[-0.26, 0.2], [0.27, 0.2], [-0.26, -0.26], [0.27, -0.26]].map(([x, y]) => <mesh key={x + "s" + y} geometry={box(0.03, 0.03, 0.1, x, y, bz - hz - 0.065)} material={M.brassD} />)}
      </group>
    </group>
  );
};

// ── THE CALIPER (NOW) ──────────────────────────────────────────────────────────────────────────────────────────────────────────
/** swing π (parked outboard) → 0 (measuring); seat 0…1 (up under the tube); jaw 0 (closed) … 1 (down on the pointer at `floorY`); glow: the plate's letters */
export const Caliper45 = ({ swing = Math.PI, seat = 0, jaw = 0, glow = 0, floorY = 5.73 }) => {
  const M = MAT();
  const m = useM(() => ({ short: plateMat(PL.short(), 0), vern: new THREE.MeshStandardMaterial({ map: vernierTex(), metalness: 0.6, roughness: 0.35 }), vern2: new THREE.MeshStandardMaterial({ map: vernierTex(true), metalness: 0.6, roughness: 0.35 }) }));
  const knurl = useMemo(() => { const gs = [cyl(0.024, 0.026, 32)]; for (let k = 0; k < 36; k++) { const a = (k / 36) * TAU, g = new THREE.BoxGeometry(0.004, 0.022, 0.003); g.rotateY(-a); g.translate(Math.cos(a) * 0.0255, 0, Math.sin(a) * 0.0255); gs.push(g); } return merge(gs); }, []);
  m.short.emissiveIntensity = 0.08 + 0.95 * glow;
  const top = Y_LINE - 0.025 * (1 - seat), jy = top - 0.043 - (top - 0.043 - floorY) * jaw, ax = -(D.calHingeX - D.calX);
  return (
    <group>
      {/* the hinge bracket on the column's face */}
      <mesh geometry={bevelBox(0.1, 0.26, 0.012, 0.004, 2)} material={M.brassPol} position={[D.calHingeX, 5.87, 0.006]} />
      {[-0.1, 0.1].map((dy) => <mesh key={dy} geometry={box(0.06, 0.024, 0.16, D.calHingeX, 5.87 + dy, 0.09)} material={M.brassPol} />)}
      <mesh material={M.steel} position={[D.calHingeX, 5.87, D.calZ]}><cylinderGeometry args={[0.012, 0.012, 0.25, 20]} /></mesh>
      <group position={[D.calHingeX, 0, D.calZ]} rotation={[0, swing, 0]}>
        <group position={[0, top - Y_LINE, 0]}>
          <mesh material={M.steel} position={[0, 5.87, 0]}><cylinderGeometry args={[0.028, 0.028, 0.15, 32]} /></mesh>
          <mesh geometry={bevelBox(-ax - 0.02, 0.04, 0.03, 0.006)} material={M.steel} position={[ax / 2 + 0.01, 5.87, 0]} />
          <mesh geometry={box(-ax - 0.1, 0.012, 0.034, ax / 2, 5.87, 0)} material={M.brassPol} />
          {/* the beam with its vernier and the fixed upper finger */}
          <mesh geometry={bevelBox(0.04, 0.4, 0.04, 0.005)} material={M.steel} position={[ax, Y_LINE - 0.2, 0]} />
          <mesh material={m.vern} position={[ax, Y_LINE - 0.2, 0.026]}><planeGeometry args={[0.03, 0.38]} /></mesh>
          <mesh geometry={box(0.034, 0.384, 0.006, ax, Y_LINE - 0.2, 0.0225)} material={M.brassD} />
          <mesh geometry={box(0.03, 0.02, 0.45, ax, Y_LINE - 0.01, -0.225)} material={M.steel} />
        </group>
        {/* the sliding jaw, its finger, the thumb wheel, and the plate hung from it */}
        <group position={[ax, jy, 0]}>
          <mesh geometry={bevelBox(0.09, 0.07, 0.075, 0.006)} material={M.brassPol} position={[0, -0.015, 0]} />
          <mesh geometry={box(0.03, 0.02, 0.45, 0, 0.01, -0.225)} material={M.steel} />
          <mesh material={M.steel} position={[0.056, -0.015, 0]} rotation={[0, 0, HP]}><cylinderGeometry args={[0.008, 0.008, 0.03, 16]} /></mesh>
          {/* upgrade: a knurled thumb wheel, a lock screw, a hardened steel tip under the finger, the vernier window on the slider */}
          <mesh geometry={knurl} material={M.brassPol} position={[0.082, -0.015, 0]} rotation={[0, 0, HP]} />
          <mesh material={M.steel} position={[0, -0.034, 0.042]} rotation={[HP, 0, 0]}><cylinderGeometry args={[0.011, 0.011, 0.012, 6]} /></mesh>
          <Plate mat={m.vern2} w={0.07} h={0.022} t={0.006} position={[0, 0.006, 0.0405]} edge={M.steel} />
          {[-0.19, 0.33].map((dx) => <mesh key={dx} material={M.steel} position={[dx, -0.128, 0.03]}><cylinderGeometry args={[0.005, 0.005, 0.135, 10]} /></mesh>)}
          <mesh geometry={box(0.58, 0.014, 0.014, 0.07, -0.057, 0.03)} material={M.brassD} />
          <Plate mat={m.short} w={0.66} h={0.62} t={0.012} position={[0.07, -0.19 - 0.31, 0.03]} edge={M.brassPol} />
        </group>
      </group>
    </group>
  );
};

// ── THE PRICE TAG (LINE) ───────────────────────────────────────────────────────────────────────────────────────────────────────
/** upgrade: tied to the rocket — a loop of string round its tail (just above the fins), two strands down in front of the engine to the
 *  reinforced hole, the tag hanging under the rocket and turning about the string (twist) and swinging in its own plane (swing) */
export const Tag45 = ({ nose, twist = 0, swing = 0 }) => {
  const M = MAT();
  const m = useM(() => { const e = new THREE.MeshStandardMaterial({ color: "#E6D9B8", roughness: 0.85 }); return [e, e, e, e, new THREE.MeshStandardMaterial({ map: tagTex(false), roughness: 0.78 }), new THREE.MeshStandardMaterial({ map: tagTex(true), roughness: 0.78 })]; });
  const hole = D.tagH / 2 - D.tagH * (150 / 1270);   // the hole's height above the tag's centre
  const tieY = nose + D.tagTieDY, L = D.tagTieDY - D.tagHoleDY, rr = 0.045 * D.rocketS + 0.004;
  return (
    <group>
      {/* the loop round the tail and its knot at the front */}
      <mesh material={M.rope} position={[0, tieY, D.rocketZ]} rotation={[HP, 0, 0]}><torusGeometry args={[rr, 0.003, 8, 40]} /></mesh>
      <mesh material={M.rope} position={[0, tieY, D.tagZ - 0.006]}><sphereGeometry args={[0.007, 12, 8]} /></mesh>
      <group position={[0, tieY, D.tagZ]} rotation={[0, 0, swing]}>
        <group rotation={[0, twist, 0]}>
          {[-1, 1].map((s) => <mesh key={s} material={M.rope} position={[s * 0.004, -L / 2, 0]} rotation={[0, 0, s * 0.03]}><cylinderGeometry args={[0.0025, 0.0025, L, 8]} /></mesh>)}
          <mesh geometry={bevelBox(D.tagW, D.tagH, 0.005, 0.0015, 1)} material={m} position={[0, -L - hole, 0]} />
          {[-1, 1].map((s) => <mesh key={s} material={M.brassPol} position={[0, -L, s * 0.0032]}><torusGeometry args={[0.019, 0.005, 10, 40]} /></mesh>)}
        </group>
      </group>
    </group>
  );
};

// ── THE EXHAUST HAZE (hook, upgrade): soft warm puffs shed by the plume, drifting down and thinning (additive sprites, deterministic) ──
export const Haze45 = ({ f, noseAt, flameAt, n = 14 }) => {
  const out = [];
  for (let i = 0; i < n; i++) {
    const life = 30 + 16 * rnd(i * 3.3 + 1), ph = rnd(i * 7.1 + 2) * life, age = (((f + ph) % life) + life) % life, born = f - age, fl = flameAt(born);
    if (fl < 0.05) continue;
    const a = age / life, y0 = noseAt(born) - D.rocketS - 0.3, dx = (rnd(i * 5.7 + 3) - 0.5) * 0.5 * a + 0.05 * Math.sin(age * 0.11 + i), y = y0 - 0.9 * a - 0.25 * a * a;
    const op = 0.3 * fl * Math.sin(Math.PI * Math.min(1, a * 1.15)) * (1 - 0.3 * a);
    out.push(<Soft key={i} position={[dx, y, D.rocketZ + 0.04 + 0.2 * a * (rnd(i * 2.9) - 0.3)]} w={0.3 + 0.7 * a} h={0.34 + 0.8 * a} color="#FFC08A" opacity={op} />);
  }
  return <group>{out}</group>;
};

// ── SPARKS AND DUST (hook, upgrade) ───────────────────────────────────────────────────────────────────────────────────────────
/** a short shower of sparks from a point (the pawl catching the ratchet): tiny hot streaks on ballistic paths, fading */
export const Sparks45 = ({ f, t0, origin, n = 26, dir = 1 }) => {
  const im = useMemo(() => { const o = new THREE.InstancedMesh(new THREE.BoxGeometry(0.004, 0.022, 0.004), new THREE.MeshBasicMaterial({ color: "#FFC56E", toneMapped: false }), n); o.frustumCulled = false; o.userData.noShadow = true; return o; }, [n]);
  const tau = f - t0; if (tau < 0 || tau > 26) return null;
  const M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    const tt = tau - rnd(i * 4.1) * 3, life = 9 + 12 * rnd(i * 2.3 + 5);
    if (tt <= 0 || tt > life) { sc.set(0, 0, 0); p.set(origin[0], origin[1], origin[2]); q.identity(); }
    else {
      const a = (rnd(i * 6.7 + 1) - 0.5) * 2.4, sp = 0.02 + 0.035 * rnd(i * 3.9 + 2), vx = dir * Math.cos(a) * sp, vy0 = Math.sin(a) * sp + 0.012, vz = 0.006 + 0.02 * rnd(i * 8.3), g = 0.0032;
      p.set(origin[0] + vx * tt, origin[1] + vy0 * tt - 0.5 * g * tt * tt, origin[2] + vz * tt);
      v.set(vx, vy0 - g * tt, vz).normalize(); q.setFromUnitVectors(up, v);
      const k = 1 - tt / life; sc.set(k, 0.6 + 1.2 * k, k);
    }
    M4.compose(p, q, sc); im.setMatrixAt(i, M4);
  }
  im.instanceMatrix.needsUpdate = true;
  return <primitive object={im} />;
};
/** dust shaken off the beam by the catch: pale motes sifting down from under the line, spreading and thinning */
export const BeamDust45 = ({ f, t0, n = 90 }) => {
  const geo = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); return g; }, [n]);
  const tex = useMemo(softTex, []);
  const tau = f - t0; if (tau < 0 || tau > 70) return null;
  const P = geo.attributes.position.array;
  for (let i = 0; i < n; i++) {
    const tt = Math.max(0, tau - rnd(i * 3.1) * 5), x = (rnd(i * 7.7 + 1) - 0.5) * 2.0, vt = 0.012 + 0.014 * rnd(i * 5.3 + 2), k = 0.09;
    P[i * 3] = x + 0.03 * Math.sin(tt * 0.2 + i); P[i * 3 + 1] = D.beamY - 0.06 - (vt * tt - (vt / k) * (1 - Math.exp(-k * tt)) * 0.35); P[i * 3 + 2] = -0.3 + (rnd(i * 9.1) - 0.3) * 0.12 + 0.004 * tt * (rnd(i * 1.9) - 0.2);
  }
  geo.attributes.position.needsUpdate = true;
  const op = 0.5 * Math.min(1, tau / 3) * (1 - Math.min(1, Math.max(0, (tau - 22) / 48)));
  return <points geometry={geo} frustumCulled={false} renderOrder={5}><pointsMaterial map={tex} size={0.03} sizeAttenuation transparent opacity={op} color="#DCE8FF" depthWrite={false} blending={THREE.AdditiveBlending} fog /></points>;
};

// ── THE CONFETTI (the crossing): paper slips thrown from the two posts' tops, tumbling down through the frame ─────────────────────
export const Confetti45 = ({ f, t0, n = 150 }) => {
  const im = useMemo(() => {
    const g = new THREE.PlaneGeometry(0.04, 0.022), mat = new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.6, metalness: 0.2, side: THREE.DoubleSide });
    const o = new THREE.InstancedMesh(g, mat, n), c = new THREE.Color();
    for (let i = 0; i < n; i++) { const r = rnd(i * 5.3 + 2); c.set(r < 0.34 ? "#F4F6FA" : r < 0.62 ? "#7FB4F2" : r < 0.82 ? "#E8C56A" : "#2F6FD0"); o.setColorAt(i, c); }
    o.instanceColor.needsUpdate = true; o.frustumCulled = false; o.userData.noShadow = true; return o;
  }, [n]);
  const M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), sc = new THREE.Vector3();
  const k = 0.055, g = 0.0042;
  for (let i = 0; i < n; i++) {
    const s = i % 2 ? 1 : -1, tau = f - t0 - rnd(i * 3.7) * 5;
    if (tau <= 0) { sc.set(0, 0, 0); p.set(s * 0.9, 6.96, -0.36); q.identity(); }
    else {
      const vx = -s * (0.004 + 0.05 * rnd(i * 1.3 + 9)) + 0.012 * (rnd(i * 7.7) - 0.5), vy = 0.06 + 0.075 * rnd(i * 2.9 + 4), vz = 0.012 + 0.06 * rnd(i * 4.1 + 1), d = (1 - Math.exp(-k * tau)) / k;
      const flut = 0.05 * Math.sin(tau * (0.16 + 0.1 * rnd(i)) + i);
      p.set(s * 0.9 + vx * d + flut, 6.96 + (vy + g / k) * d - (g * tau) / k, -0.36 + vz * d + flut * 0.6);
      e.set(tau * (0.2 + 0.25 * rnd(i * 9.1)) + i, tau * (0.12 + 0.2 * rnd(i * 6.3)) + i * 2, tau * 0.1 + i); q.setFromEuler(e);
      const a = Math.min(1, tau / 2); sc.set(a, a, a);
    }
    M4.compose(p, q, sc); im.setMatrixAt(i, M4);
  }
  im.instanceMatrix.needsUpdate = true;
  if (f < t0 - 1 || f > t0 + 150) return null;
  return <primitive object={im} />;
};
