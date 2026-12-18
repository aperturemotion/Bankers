// @ts-nocheck
// ★ V45 builder A — THE GREAT HALL of the trillion-line tower (one room for hook / now / line; local frame = the station origin, the tower
//   at the origin facing +z):
//   · the floor: polished navy-black marble slabs (clear-coated), a 7.6 m inlaid compass rose in pale and navy marble with brass rings
//     round the tower, a low navy marble dais under the plinths, a ring of brass stanchions with deep-blue velvet rope;
//   · three two-storey walls (back z −9, sides x ±11): a navy marble dado, raised steel-blue panelling, stone pilasters every 4 m with
//     bases and capitals, a three-step cornice, tall arched windows of blue night in every bay (stone surrounds, bronze glazing bars),
//     a gallery at 7.5 m (stone slab on consoles, a brass balustrade of turned balusters), a second storey of pilasters and arched
//     windows, an upper cornice, and the dark above; warm brass sconces on the pilasters (the small warm practicals);
//   · a soft shaft of light down the tower's axis; contact shadows under everything that stands on the floor.
//   Architecture never casts the key's shadow (userData.noShadow); the floor and the dais receive it.
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Glow } from "./kit";
import { Shaft, bevelBox } from "./mx";
import { marbleTex, stoneTex, washTex } from "./h_tex";
import { Shade } from "./a_shade";
import { wallPanelTex, nightTex, compassTex } from "./a45_tex";

export const ROOM = { zb: -9, xs: 11, zf: 23, H: 14, bay: 4, corn: 7.0, gal: 7.5 };
const ns = { noShadow: true };
const prep = (g) => { const n = g.index ? g.toNonIndexed() : g; if (!n.attributes.uv) n.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n.attributes.position.count * 2), 2)); for (const k of Object.keys(n.attributes)) if (!["position", "normal", "uv"].includes(k)) n.deleteAttribute(k); return n; };
const merge = (list) => mergeGeometries(list.map(prep));
const box = (w, h, d, x, y, z) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); return g; };
// a box whose UVs are in metres (u along x, v up; the top in x/z)
const boxM = (w, h, d, x, y, z, per = 1, perV = per) => {
  const g = new THREE.BoxGeometry(w, h, d); const p = g.attributes.position, uv = g.attributes.uv, n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const nx = Math.abs(n.getX(i)), ny = Math.abs(n.getY(i)), px = p.getX(i) + x, py = p.getY(i) + y, pz = p.getZ(i) + z;
    if (ny > 0.5) uv.setXY(i, px / per, pz / per); else if (nx > 0.5) uv.setXY(i, pz / per, py / perV); else uv.setXY(i, px / per, py / perV);
  }
  g.translate(x, y, z); return g;
};
const archShape = (w, sill, spring) => { const s = new THREE.Shape(), hw = w / 2; s.moveTo(-hw, sill); s.lineTo(hw, sill); s.lineTo(hw, spring); s.absarc(0, spring, hw, 0, Math.PI, false); s.lineTo(-hw, sill); return s; };
const archRing = (w, sill, spring, t) => { const s = archShape(w + 2 * t, sill - t, spring); s.holes.push(archShape(w, sill, spring)); return s; };

// one wall in its own frame: u along it (x), y up, the room side toward +z, its face at z = 0
const wallGeo = (L) => {
  const G = { plaster: [], panel: [], dado: [], stone: [], trim: [], brass: [], bronze: [], glass: [], slab: [] };
  const R = ROOM, n = Math.round(L / R.bay), pil = Array.from({ length: n + 1 }, (_, k) => -L / 2 + k * R.bay), bays = pil.slice(0, -1).map((u) => u + R.bay / 2);
  G.plaster.push(box(L, R.H, 0.3, 0, R.H / 2, -0.15));
  G.dado.push(boxM(L, 1.1, 0.08, 0, 0.55, 0.04, 1.4)); G.brass.push(box(L, 0.04, 0.1, 0, 1.12, 0.05)); G.dado.push(box(L, 0.16, 0.12, 0, 0.08, 0.06));
  G.panel.push(boxM(L, 5.3, 0.03, 0, 1.14 + 2.65, 0.015, 0.88));
  for (const u of pil) {
    G.stone.push(boxM(0.6, 6.0, 0.2, u, 3.5, 0.1, 1)); G.trim.push(box(0.74, 0.5, 0.28, u, 0.25, 0.14)); G.trim.push(box(0.68, 0.08, 0.25, u, 0.54, 0.125));
    G.trim.push(box(0.7, 0.2, 0.26, u, 6.6, 0.13)); G.trim.push(box(0.8, 0.1, 0.32, u, 6.75, 0.16));
    // the flutes: three shallow shadow strips down the shaft
    for (const du of [-0.15, 0, 0.15]) G.trim.push(box(0.05, 5.2, 0.012, u + du, 3.5, 0.206));
    // the second storey's pilaster
    G.stone.push(boxM(0.5, 5.1, 0.16, u, 7.62 + 2.55, 0.08, 1)); G.trim.push(box(0.6, 0.16, 0.22, u, 12.8, 0.11));
    // a console under the gallery
    G.trim.push(box(0.34, 0.42, 0.95, u, 7.26, 0.55)); G.trim.push(box(0.28, 0.2, 0.5, u, 6.96, 0.4));
    // a balustrade post with its cap
    G.stone.push(box(0.2, 1.02, 0.2, u, 8.13, 1.16)); G.trim.push(box(0.26, 0.06, 0.26, u, 8.67, 1.16));
  }
  // the entablature and the gallery
  G.trim.push(box(L, 0.36, 0.2, 0, 7.0, 0.1)); G.trim.push(box(L, 0.14, 0.34, 0, 7.25, 0.17)); G.trim.push(box(L, 0.18, 0.5, 0, 7.41, 0.25));
  G.slab.push(box(L, 0.12, 1.34, 0, 7.56, 0.67)); G.brass.push(box(L, 0.03, 0.03, 0, 7.5, 1.35));
  G.stone.push(box(L, 0.07, 0.14, 0, 7.655, 1.16)); G.brass.push(box(L, 0.07, 0.16, 0, 8.6, 1.16));
  // the second storey: dado rail, upper cornice
  G.trim.push(box(L, 0.1, 0.08, 0, 8.3, 0.04)); G.trim.push(box(L, 0.3, 0.22, 0, 13.0, 0.11)); G.trim.push(box(L, 0.16, 0.4, 0, 13.23, 0.2));
  const ex = (shape, depth, u, z0) => { const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 24 }); g.translate(u, 0, z0); return g; };
  for (const u of bays) {
    // the tall window of the ground storey and the smaller one above it
    for (const [w, sill, spring] of [[2.2, 1.5, 5.0], [1.8, 8.5, 11.1]]) {
      G.stone.push(ex(archRing(w, sill, spring, 0.2), 0.14, u, 0.03));
      G.trim.push(box(w + 0.6, 0.1, 0.24, u, sill - 0.25, 0.12));
      const gl = new THREE.ShapeGeometry(archShape(w, sill, spring), 24); const p = gl.attributes.position, uv = gl.attributes.uv, top = spring + w / 2;
      for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + w / 2) / w, (p.getY(i) - sill) / (top - sill));
      gl.translate(u, 0, 0.05); G.glass.push(gl);
      for (const du of [-w / 6, w / 6]) G.bronze.push(box(0.05, spring - sill + w * 0.44, 0.05, u + du, (sill + spring + w * 0.44) / 2, 0.08));
      for (let y = sill + 0.85; y < spring + 0.2; y += 0.85) G.bronze.push(box(w, 0.045, 0.045, u, y, 0.08));
      G.bronze.push(box(0.07, spring - sill + w * 0.5 - 0.02, 0.06, u, (sill + spring + w * 0.5) / 2, 0.085));
    }
  }
  const out = {}; for (const k of Object.keys(G)) out[k] = merge(G[k]);
  return { geo: out, pil, bays };
};
let _W = {};
const wall = (L) => (_W[L] ??= wallGeo(L));
const baluster = (() => { let g; return () => (g ??= new THREE.LatheGeometry([[0.045, 0], [0.045, 0.05], [0.025, 0.09], [0.05, 0.3], [0.058, 0.4], [0.03, 0.62], [0.024, 0.8], [0.04, 0.84], [0.04, 0.88]].map(([r, y]) => new THREE.Vector2(r, y)), 12)); })();

let MT = null;
const mats = () => {
  if (MT) return MT;
  const rep = (t, x, y) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.anisotropy = 8; c.needsUpdate = true; return c; };
  MT = {
    floor: new THREE.MeshPhysicalMaterial({ map: rep(marbleTex(), 10, 10), color: "#DDE5F4", roughness: 0.4, metalness: 0, clearcoat: 0.8, clearcoatRoughness: 0.08, envMapIntensity: 0.35 }),
    dais: new THREE.MeshPhysicalMaterial({ map: rep(marbleTex(), 1, 0.5), color: "#B9C9E6", roughness: 0.35, clearcoat: 0.8, clearcoatRoughness: 0.1, envMapIntensity: 0.4 }),
    compass: new THREE.MeshPhysicalMaterial({ map: compassTex(), transparent: true, roughness: 0.38, clearcoat: 0.7, clearcoatRoughness: 0.1, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, depthWrite: false }),
    plaster: new THREE.MeshStandardMaterial({ color: "#294672", roughness: 0.85 }),
    panel: new THREE.MeshStandardMaterial({ map: rep(wallPanelTex(), 1, 1), color: "#C9D6EE", roughness: 0.6, envMapIntensity: 0.5 }),
    dado: new THREE.MeshPhysicalMaterial({ map: rep(marbleTex(), 0.35, 0.35), color: "#93A9D2", roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.15 }),
    stone: new THREE.MeshStandardMaterial({ map: rep(stoneTex(), 1, 1), color: "#B6C4DC", roughness: 0.62 }),
    trim: new THREE.MeshStandardMaterial({ map: rep(stoneTex(), 1, 1), color: "#9FAECA", roughness: 0.62 }),
    slab: new THREE.MeshStandardMaterial({ color: "#8697B6", roughness: 0.7 }),
    brass: new THREE.MeshStandardMaterial({ color: "#C9A24B", metalness: 1, roughness: 0.32, envMapIntensity: 1.1 }),
    bronze: new THREE.MeshStandardMaterial({ color: "#1B2940", metalness: 0.7, roughness: 0.5 }),
    glass: new THREE.MeshBasicMaterial({ map: nightTex(), color: "#B8CCF0" }),
    rope: new THREE.MeshStandardMaterial({ color: "#16306A", roughness: 0.85, envMapIntensity: 0.4 }),
    ceil: new THREE.MeshBasicMaterial({ color: "#061A3A" }),
    shade: new THREE.MeshStandardMaterial({ color: "#E0B070", roughness: 0.9, emissive: new THREE.Color("#FF9A3C"), emissiveIntensity: 1.6 }),
    globe: new THREE.MeshStandardMaterial({ color: "#FFE2B0", roughness: 0.4, emissive: new THREE.Color("#FFB45C"), emissiveIntensity: 1.5 }),
    wash: new THREE.MeshBasicMaterial({ map: washTex(), color: "#FFB46A", transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  };
  return MT;
};

const Wall = ({ L, position, rotation, sconceEvery = 1, sconce = 1 }) => {
  const m = mats(), { geo, pil } = wall(L);
  const bal = useMemo(() => {
    const us = []; for (let k = 0; k < pil.length - 1; k++) for (let j = 1; j < 16; j++) us.push(pil[k] + (j * ROOM.bay) / 16);
    const im = new THREE.InstancedMesh(baluster(), m.brass, us.length), M = new THREE.Matrix4();
    us.forEach((u, i) => { M.makeTranslation(u, 7.69, 1.16); im.setMatrixAt(i, M); });
    im.instanceMatrix.needsUpdate = true; im.userData.noShadow = true; im.frustumCulled = false; return im;
  }, [L]);
  return (
    <group position={position} rotation={rotation}>
      {Object.keys(geo).map((k) => <mesh key={k} geometry={geo[k]} material={m[k]} userData={ns} />)}
      <primitive object={bal} />
      {pil.filter((_, i) => i % sconceEvery === 0).map((u) => (
        <group key={u} position={[u, 3.5, 0.2]}>
          <mesh geometry={bevelBox(0.16, 0.3, 0.03, 0.01)} material={m.brass} position={[0, 0, 0.015]} userData={ns} />
          <mesh material={m.brass} position={[0, -0.02, 0.12]} rotation={[Math.PI / 2, 0, 0]} userData={ns}><cylinderGeometry args={[0.014, 0.014, 0.2, 12]} /></mesh>
          <mesh material={m.brass} position={[0, 0.03, 0.22]} userData={ns}><cylinderGeometry args={[0.05, 0.03, 0.05, 24]} /></mesh>
          <mesh material={m.shade} position={[0, 0.2, 0.22]} userData={ns}><cylinderGeometry args={[0.075, 0.105, 0.26, 32, 1, true]} /></mesh>
          <Glow position={[0, 0.22, 0.26]} size={1.5 + 0.5 * (sconce - 1)} color="#FFB060" opacity={Math.min(0.9, 0.42 * sconce)} />
          <mesh material={m.wash} position={[0, 0.5, 0.012]} userData={ns}><planeGeometry args={[1.5, 3.2]} /></mesh>
        </group>
      ))}
    </group>
  );
};

// the stanchion ring round the tower: turned brass posts on weighted feet, a velvet rope sagging between them
const POSTS = (() => { const o = []; for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 + Math.PI / 10; o.push([Math.sin(a) * 3.55, Math.cos(a) * 2.75 - 0.2]); } return o; })();
const Stanchions = () => {
  const m = mats();
  const post = useMemo(() => new THREE.LatheGeometry([[0.0, 0], [0.16, 0], [0.165, 0.018], [0.15, 0.036], [0.05, 0.06], [0.026, 0.1], [0.024, 0.86], [0.04, 0.88], [0.04, 0.91], [0.022, 0.93], [0.045, 0.975], [0.05, 1.0], [0.036, 1.035], [0.0, 1.045]].map(([r, y]) => new THREE.Vector2(r, y)), 32), []);
  const ropes = useMemo(() => {
    const gs = [];
    POSTS.forEach((p, i) => {
      if (i === 4 || i === 9) return;   // the two openings: front and back
      const q = POSTS[(i + 1) % POSTS.length], pts = [];
      for (let k = 0; k <= 12; k++) { const t = k / 12; pts.push(new THREE.Vector3(p[0] + (q[0] - p[0]) * t, 0.9 - 0.17 * 4 * t * (1 - t), p[1] + (q[1] - p[1]) * t)); }
      gs.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.019, 10, false));
    });
    return merge(gs);
  }, []);
  return (
    <group>
      {POSTS.map((p, i) => <mesh key={i} geometry={post} material={m.brass} position={[p[0], 0, p[1]]} />)}
      <mesh geometry={ropes} material={m.rope} />
    </group>
  );
};

// (upgrade) a brass chandelier for the hall's wide: a chain from the dark above, a turned stem, two rings of warm glass globes on
// scrolled arms, a finial — small warm practicals (emissive glass + a soft glow; no light of their own, no shadow)
const Chandelier = ({ position, drop = 3.2 }) => {
  const m = mats();
  const g = useMemo(() => {
    const stem = new THREE.LatheGeometry([[0, 0.9], [0.03, 0.9], [0.035, 0.6], [0.09, 0.5], [0.11, 0.36], [0.05, 0.24], [0.04, 0.05], [0.13, -0.05], [0.16, -0.18], [0.1, -0.3], [0.03, -0.36], [0.05, -0.43], [0, -0.5]].map(([r, y]) => new THREE.Vector2(r, y)), 32);
    const parts = [stem], globes = [], pts = [];
    for (const [n, R, y, a0] of [[8, 0.95, 0, 0], [4, 0.5, 0.42, Math.PI / 4]]) {
      const ring = new THREE.TorusGeometry(R, 0.018, 10, 64); ring.rotateX(Math.PI / 2); ring.translate(0, y - 0.1, 0); parts.push(ring);
      for (let k = 0; k < n; k++) {
        const a = a0 + (k / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
        const arm = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.06 * c, y - 0.16, 0.06 * s), new THREE.Vector3(0.45 * R * c, y - 0.3, 0.45 * R * s), new THREE.Vector3(0.85 * R * c, y - 0.22, 0.85 * R * s), new THREE.Vector3(R * c, y - 0.02, R * s)]), 16, 0.014, 8, false); parts.push(arm);
        const cup = new THREE.CylinderGeometry(0.06, 0.03, 0.05, 20); cup.translate(R * c, y + 0.0, R * s); parts.push(cup);
        const gl = new THREE.SphereGeometry(0.085, 20, 14); gl.translate(R * c, y + 0.1, R * s); globes.push(gl); pts.push([R * c, y + 0.1, R * s]);
      }
    }
    const chain = new THREE.CylinderGeometry(0.012, 0.012, drop, 8); chain.translate(0, 0.9 + drop / 2, 0); parts.push(chain);
    return { brass: merge(parts), globes: merge(globes), pts };
  }, [drop]);
  return (
    <group position={position}>
      <mesh geometry={g.brass} material={m.brass} userData={ns} />
      <mesh geometry={g.globes} material={m.globe} userData={ns} />
      {g.pts.filter((_, i) => i % 2 === 0).map((p, i) => <Glow key={i} position={p} size={0.9} color="#FFB868" opacity={0.3} />)}
      <Glow position={[0, 0.1, 0]} size={3.4} color="#FFA858" opacity={0.2} />
    </group>
  );
};

export const Room45 = ({ sconce = 1 }) => {
  const m = mats(), R = ROOM;
  m.shade.emissiveIntensity = 1.6 * sconce; m.wash.opacity = Math.min(0.5, 0.2 * sconce);
  const shade = useMemo(() => {
    const s = new Shade();
    s.floor("rect", [0, 0.003, -0.2], 4.6, 2.4, 0, 0.62);
    for (const p of POSTS) s.floor("blob", [p[0] + 0.05, 0.004, p[1] - 0.04], 0.62, 0.62, 0, 0.6);
    s.edge([0, 0.002, R.zb + 0.12], [1, 0, 0], [0, 0, 1], 2 * R.xs, 0.9, 0.5);
    s.edge([-R.xs + 0.12, 0.002, 7], [0, 0, 1], [1, 0, 0], 32, 0.9, 0.5);
    s.edge([R.xs - 0.12, 0.002, 7], [0, 0, 1], [-1, 0, 0], 32, 0.9, 0.5);
    return s.meshes();
  }, []);
  const sideL = R.zf - R.zb, zc = (R.zf + R.zb) / 2;
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 6]} material={m.floor} receiveShadow><planeGeometry args={[40, 44]} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, -0.2]} material={m.compass} userData={ns} renderOrder={1}><planeGeometry args={[7.6, 7.6]} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, R.H, 6]} material={m.ceil} userData={ns}><planeGeometry args={[40, 44]} /></mesh>
      {/* the dais: two steps of navy marble with a brass nosing */}
      <mesh geometry={bevelBox(4.2, 0.09, 1.9, 0.012)} material={m.dais} position={[0, 0.045, -0.2]} />
      <mesh geometry={bevelBox(3.7, 0.09, 1.4, 0.012)} material={m.dais} position={[0, 0.135, -0.2]} />
      <mesh geometry={bevelBox(3.74, 0.012, 1.44, 0.004)} material={m.brass} position={[0, 0.094, -0.2]} />
      <Wall L={2 * R.xs} position={[0, 0, R.zb]} rotation={[0, 0, 0]} sconce={sconce} />
      <Wall L={sideL} position={[-R.xs, 0, zc]} rotation={[0, Math.PI / 2, 0]} sconceEvery={2} sconce={sconce} />
      <Wall L={sideL} position={[R.xs, 0, zc]} rotation={[0, -Math.PI / 2, 0]} sconceEvery={2} sconce={sconce} />
      {/* (upgrade) two chandeliers between the tower and the back wall — they come into the frame on the last pull-back */}
      <Chandelier position={[-3.6, 9.6, -4.4]} drop={3.5} />
      <Chandelier position={[3.6, 9.6, -4.4]} drop={3.5} />
      <Stanchions />
      {shade.map((o, i) => <primitive key={i} object={o} />)}
      <Shaft position={[0, 7, 0.2]} r0={0.6} r1={2.6} h={14} opacity={0.045} />
    </group>
  );
};
