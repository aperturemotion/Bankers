// @ts-nocheck
// ★ V41 builder D — THE HOURGLASS HALL (station math): a quiet foundation hall at night round the hourglass's plinth (local origin).
//   · a polished dark-stone floor (0.9 m slabs, veining, fine joints) with a soft mirror pass (the plinth and the brass reflect);
//   · the back wall 3 m behind: steel-blue raised panelling (skirting, a dado with raised panels, tall upper panels, pilasters, a stepped
//     cornice), and behind the hourglass a recessed niche lit from above by a cool wash (the glass reads against it: refraction + rim);
//   · two warm brass wall sconces (frosted tulip shades) — the small practical lights in the blue world, each with its own pool;
//   · fake contact shadows: the plinth's foot on the floor, the wall's foot, the hourglass's feet on the plinth, the glass's faint shadow.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd } from "./kit";
import { Shade } from "./d_fakeshade";
import { PL, HG, rOut } from "./d_hourglass";
import { useEnvFix } from "./d_envfix";

export const ROOM = { wallZ: -3.0, halfW: 5, h: 4.4 };
export const D41_KEY = [-3.0, 5.0, 1.2];   // the station's key offset (shadows fall back-right)

const floorTex = () => canvasTex("d41_floor", 2048, 2048, (c, w, h) => {
  const n = 4, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const k = rnd(i * 7 + j * 13 + 5);
    const g = c.createLinearGradient(i * s, j * s, (i + 1) * s, (j + 1) * s);
    g.addColorStop(0, `hsl(216, 16%, ${27 + k * 4}%)`); g.addColorStop(1, `hsl(216, 14%, ${23 + k * 4}%)`);
    c.fillStyle = g; c.fillRect(i * s, j * s, s, s);
    for (let v = 0; v < 6; v++) {
      const r0 = i * 100 + j * 31 + v * 7;
      c.strokeStyle = `rgba(170,185,210,${0.05 + rnd(r0) * 0.1})`; c.lineWidth = 0.8 + rnd(r0 + 1) * 1.8;
      c.beginPath(); let x = i * s + rnd(r0 + 2) * s, y = j * s + rnd(r0 + 3) * s; c.moveTo(x, y); const a = rnd(r0 + 4) * Math.PI * 2;
      for (let q = 0; q < 24; q++) { x += Math.cos(a + (rnd(r0 + q * 3) - 0.5) * 1.5) * 15; y += Math.sin(a + (rnd(r0 + q * 5) - 0.5) * 1.5) * 15; c.lineTo(x, y); }
      c.stroke();
    }
  }
  for (let i = 0; i < 50000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "200,215,235"},${rnd(i + 1) * 0.06})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  c.fillStyle = "rgba(4,8,16,0.75)"; for (let i = 0; i <= n; i++) { c.fillRect(i * s - 2, 0, 4, h); c.fillRect(0, i * s - 2, w, 4); }
});
// the niche's wash: bright at the top (a concealed light), falling off down the back
const washTex = () => canvasTex("d41_wash", 256, 1024, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#9DBCE6"); g.addColorStop(0.12, "#5E86BE"); g.addColorStop(0.5, "#2B4C80"); g.addColorStop(1, "#172D52");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  const r = c.createRadialGradient(w / 2, 0, 0, w / 2, 0, w * 1.2); r.addColorStop(0, "rgba(255,255,255,0.18)"); r.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = r; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(0,0,0,${rnd(i) * 0.05})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 2, 2); }
});
const plasterTex = () => canvasTex("d41_plaster", 512, 512, (c, w, h) => {
  c.fillStyle = "#808080"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 30000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "255,255,255"},${rnd(i + 1) * 0.08})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 3, 3); }
});
const box = (w, h, d, x, y, z) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); return g; };
let MT = null;
const mats = () => {
  if (MT) return MT;
  const fl = floorTex(); fl.wrapS = fl.wrapT = THREE.RepeatWrapping;
  const pt = plasterTex(); pt.wrapS = pt.wrapT = THREE.RepeatWrapping; pt.repeat.set(4, 4);
  MT = {
    floor: new THREE.MeshPhysicalMaterial({ map: fl, roughness: 0.3, metalness: 0.0, clearcoat: 0.4, clearcoatRoughness: 0.18, envMapIntensity: 0.25 }),
    wall: new THREE.MeshStandardMaterial({ color: "#101B30", roughness: 0.82, envMapIntensity: 0.5, bumpMap: pt, bumpScale: 0.3 }),
    panel: new THREE.MeshStandardMaterial({ color: "#1A2A45", roughness: 0.6, metalness: 0.05, envMapIntensity: 0.5 }),
    trim: new THREE.MeshStandardMaterial({ color: "#2A3F61", roughness: 0.5, metalness: 0.08, envMapIntensity: 0.5 }),
    stone: new THREE.MeshStandardMaterial({ color: "#3A4C68", roughness: 0.55, envMapIntensity: 0.5 }),
    wash: new THREE.MeshStandardMaterial({ map: washTex(), emissiveMap: washTex(), emissive: new THREE.Color("#FFFFFF"), emissiveIntensity: 0.32, roughness: 0.9 }),
    brass: new THREE.MeshStandardMaterial({ color: "#C49A4C", roughness: 0.3, metalness: 0.92, envMapIntensity: 1.2 }),
    shade: new THREE.MeshStandardMaterial({ color: "#E9B97E", emissive: new THREE.Color("#FF9E45"), emissiveIntensity: 1.05, roughness: 0.6, transparent: false }),
    pool: new THREE.MeshBasicMaterial({ map: canvasTex("d41_pool", 256, 256, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.5, "rgba(255,255,255,0.45)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); }),
      color: "#FFB866", transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false }),
  };
  return MT;
};
const NICHE = { w: 1.5, h: 3.1, y0: 0.95, depth: 0.22 };
const SCONCE_X = 1.55, SCONCE_Y = 2.25;
const wallGeo = () => {
  const Z = ROOM.wallZ, W = ROOM.halfW, P = [], T = [], S = [];
  // the wall plane is drawn as boxes round the niche opening (its reveal is a recess, not a coplanar decal)
  const nx = NICHE.w / 2;
  P.push(box(W - nx, ROOM.h, 0.1, -(nx + (W - nx) / 2), ROOM.h / 2, Z - 0.05), box(W - nx, ROOM.h, 0.1, nx + (W - nx) / 2, ROOM.h / 2, Z - 0.05));
  P.push(box(2 * nx, NICHE.y0, 0.1, 0, NICHE.y0 / 2, Z - 0.05), box(2 * nx, ROOM.h - NICHE.y0 - NICHE.h, 0.1, 0, NICHE.y0 + NICHE.h + (ROOM.h - NICHE.y0 - NICHE.h) / 2, Z - 0.05));
  // skirting, dado rail, cornice (stepped)
  T.push(box(2 * W, 0.2, 0.05, 0, 0.1, Z + 0.025), box(2 * W, 0.03, 0.06, 0, 0.215, Z + 0.03));
  T.push(box(2 * W, 0.06, 0.05, 0, 0.93, Z + 0.025), box(2 * W, 0.025, 0.07, 0, 0.965, Z + 0.035));
  T.push(box(2 * W, 0.12, 0.08, 0, ROOM.h - 0.25, Z + 0.04), box(2 * W, 0.08, 0.16, 0, ROOM.h - 0.15, Z + 0.08), box(2 * W, 0.1, 0.24, 0, ROOM.h - 0.05, Z + 0.12));
  // raised panels: low (in the dado) and tall (above), between pilasters; skipping the niche's span
  const bays = [-4.1, -3.0, -1.9, 1.9, 3.0, 4.1];
  for (const x of bays) {
    S.push(box(0.84, 0.5, 0.024, x, 0.58, Z + 0.012), box(0.7, 0.38, 0.02, x, 0.58, Z + 0.03));
    S.push(box(0.84, 2.3, 0.024, x, 2.3, Z + 0.012), box(0.7, 2.14, 0.02, x, 2.3, Z + 0.03));
  }
  // the low panel under the niche
  S.push(box(1.36, 0.5, 0.024, 0, 0.58, Z + 0.012), box(1.2, 0.38, 0.02, 0, 0.58, Z + 0.03));
  // pilasters either side of the niche and between bays
  for (const x of [-(nx + 0.14), nx + 0.14, -2.45, 2.45, -3.55, 3.55]) T.push(box(0.2, ROOM.h - 0.4, 0.07, x, (ROOM.h - 0.4) / 2 + 0.1, Z + 0.035), box(0.24, 0.12, 0.09, x, 0.06, Z + 0.045), box(0.26, 0.1, 0.1, x, ROOM.h - 0.36, Z + 0.05));
  // the niche: a stone surround (architrave) and its reveals
  const nz = Z - NICHE.depth;
  const st = [box(0.1, NICHE.h + 0.1, 0.06, -nx - 0.05, NICHE.y0 + NICHE.h / 2, Z + 0.03), box(0.1, NICHE.h + 0.1, 0.06, nx + 0.05, NICHE.y0 + NICHE.h / 2, Z + 0.03),
    box(2 * nx + 0.2, 0.12, 0.08, 0, NICHE.y0 + NICHE.h + 0.06, Z + 0.04), box(2 * nx + 0.24, 0.07, 0.12, 0, NICHE.y0 - 0.035, Z + 0.06),
    box(0.04, NICHE.h, NICHE.depth, -nx + 0.02, NICHE.y0 + NICHE.h / 2, Z - NICHE.depth / 2), box(0.04, NICHE.h, NICHE.depth, nx - 0.02, NICHE.y0 + NICHE.h / 2, Z - NICHE.depth / 2),
    box(2 * nx, 0.04, NICHE.depth, 0, NICHE.y0 + 0.02, Z - NICHE.depth / 2), box(2 * nx, 0.04, NICHE.depth, 0, NICHE.y0 + NICHE.h - 0.02, Z - NICHE.depth / 2)];
  const m = (L) => mergeGeometries(L.map((g) => g.toNonIndexed()));
  return { wall: m(P), trim: m(T), panel: m(S), stone: m(st), nicheZ: nz };
};
const Sconce = ({ x, M }) => {
  const Z = ROOM.wallZ;
  return (
    <group position={[x, SCONCE_Y, Z]}>
      {/* the backplate (an oval rose), the curved arm, the cup, the frosted tulip shade, a warm point light */}
      <mesh material={M.brass} position={[0, 0, 0.012]} scale={[0.7, 1, 1]}><cylinderGeometry args={[0.07, 0.07, 0.024, 32]} /></mesh>
      <mesh material={M.brass} position={[0, 0, 0.012]} rotation={[Math.PI / 2, 0, 0]} scale={[0.7, 1, 1]}><cylinderGeometry args={[0.07, 0.075, 0.022, 32]} /></mesh>
      <mesh material={M.brass} position={[0, 0.03, 0.11]} rotation={[Math.PI / 2 - 0.5, 0, 0]}><cylinderGeometry args={[0.011, 0.011, 0.22, 12]} /></mesh>
      <mesh material={M.brass} position={[0, 0.085, 0.2]}><cylinderGeometry args={[0.03, 0.022, 0.04, 20]} /></mesh>
      <mesh material={M.shade} position={[0, 0.16, 0.2]} userData={{ noShadow: true }}><cylinderGeometry args={[0.085, 0.04, 0.13, 28, 1, true]} /></mesh>
      <mesh material={M.shade} position={[0, 0.1, 0.2]} userData={{ noShadow: true }}><sphereGeometry args={[0.04, 16, 10]} /></mesh>
      <pointLight position={[0, 0.2, 0.26]} intensity={0.9} distance={4.5} decay={2} color="#FFB86B" />
      {/* the warm splash on the wall above and below the shade */}
      <mesh material={M.pool} position={[0, 0.25, 0.035]} userData={{ noShadow: true }}><planeGeometry args={[0.9, 1.1]} /></mesh>
    </group>
  );
};
export const HgRoom = () => {
  const M = mats(), A = useMemo(wallGeo, []);
  useEnvFix([M.floor, M.wall, M.panel, M.trim, M.stone, M.brass]);
  const floorGeo = useMemo(() => { const g = new THREE.PlaneGeometry(14, 12); g.rotateX(-Math.PI / 2); g.translate(0, 0, 2.6);
    const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 0.45) / 3.6, (p.getZ(i) + 0.45) / 3.6); return g; }, []);
  const refl = useMemo(() => {
    const sh = { ...Reflector.ReflectorShader, fragmentShader: Reflector.ReflectorShader.fragmentShader.replace("blendOverlay( base.rgb, color ), 1.0 )", "blendOverlay( base.rgb, color ), 0.22 )") };
    const r = new Reflector(new THREE.PlaneGeometry(14, 12), { textureWidth: 540, textureHeight: 960, color: 0x8A94A4, clipBias: 0.003, multisample: 0, shader: sh });
    r.material.transparent = true; r.material.depthWrite = false;
    r.rotation.x = -Math.PI / 2; r.position.set(0, 0.004, 2.6); r.userData.noShadow = true; r.renderOrder = 1;
    return r;
  }, []);
  // fake contact shadows (they lean back-right, away from the key)
  const shade = useMemo(() => {
    const s = new Shade(), Z = ROOM.wallZ;
    s.floor("rect", [0.05, 0.006, -0.04], PL.base + 0.22, PL.base + 0.22, 0, 0.62);               // the plinth's foot
    s.edge([0, 0.007, Z + 0.05], [1, 0, 0], [0, 0, 1], 2 * ROOM.halfW, 0.45, 0.45);               // the wall's foot
    const top = PL.h + 0.003;
    s.floor("rect", [0.02, top, -0.02], HG.plate + 0.08, HG.plate + 0.08, 0, 0.5);                 // under the brass base
    for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) s.floor("blob", [a * 0.267, top + 0.0005, b * 0.267], 0.11, 0.11, 0, 0.7);   // each bun foot
    s.edge([0, 0.007, Z - NICHE.depth + 0.02], [1, 0, 0], [0, 0, 1], NICHE.w, 0.15, 0.3);
    return s.meshes();
  }, []);
  const ns = { noShadow: true };
  return (
    <group>
      <mesh geometry={floorGeo} material={M.floor} />
      <primitive object={refl} />
      {shade.map((m, i) => <primitive key={i} object={m} />)}
      <mesh geometry={A.wall} material={M.wall} userData={ns} />
      <mesh geometry={A.trim} material={M.trim} />
      <mesh geometry={A.panel} material={M.panel} />
      <mesh geometry={A.stone} material={M.stone} />
      {/* the niche's back, washed from a concealed light at its head */}
      <mesh position={[0, NICHE.y0 + NICHE.h / 2, A.nicheZ + 0.005]} material={M.wash} userData={ns}><planeGeometry args={[NICHE.w - 0.04, NICHE.h - 0.04]} /></mesh>
      <Sconce x={-SCONCE_X} M={M} />
      <Sconce x={SCONCE_X} M={M} />
    </group>
  );
};
