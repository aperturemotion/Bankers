// @ts-nocheck
// ★ V45 v5 builder D — THE OFFICE AT NIGHT (REBUILD48): a high-floor corner office. A floor-to-ceiling window wall along the back (−z) from
//   the walnut-panelled left wall to the glass CORNER on the right (x = XR46), where a second glass wall turns toward the camera; slim black
//   aluminium mullions, a walnut window-seat cabinet along the glass; real PBR surfaces everywhere (CC0, d46_pbr): the blue wool carpet
//   (ambientCG Carpet012), walnut veneer panelling (Poly Haven american_walnut_veneer / walnut_veneer), a painted-plaster ceiling with
//   recessed downlights. Outside: the night city — towers with lit and dark windows, red aviation lights, and far below the street grid with
//   its lamps and car lights — falling off into the Bankers-blue haze. Two places in one room: the DESK (x ≈ 0, PEAK) and the WINDOW CORNER
//   (x ≈ 5.2, POST).
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { rnd, Sky, canvasTex } from "./kit";
import { ShadeLayer } from "./b_shade41";
import { towerTex46 } from "./d46_tex";
import { WIN_Z46 } from "./d46_lay";
import { pbr } from "./d46_pbr";

const B = (x0, x1, y0, y1, z0, z1, r = 0.003) => { const g = new RoundedBoxGeometry(x1 - x0, y1 - y0, z1 - z0, 2, Math.min(r, (x1 - x0) / 2.2, (y1 - y0) / 2.2, (z1 - z0) / 2.2)); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return g; };
export const CEIL46 = 3.0, XL46 = -2.4, XR46 = 6.6, ZB46 = 3.4;   // left wall, the glass corner, the back wall behind the camera

// ── the city: towers as boxes whose UVs are in world metres / one façade tile (18 m × 115 m) ─────────────────────────────────────
const towerBox = (x, z, w, d, y0, y1) => {
  const g = new THREE.BoxGeometry(w, y1 - y0, d);
  g.translate(x, (y0 + y1) / 2, z);
  const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const nx = n.getX(i), ny = n.getY(i);
    const along = Math.abs(nx) > 0.5 ? p.getZ(i) : p.getX(i);
    if (Math.abs(ny) > 0.5) uv.setXY(i, 0.999, 0.001);
    else uv.setXY(i, along / 10 + x * 0.013, p.getY(i) / 80);
  }
  return g;
};
// the street grid seen from high above: dark blocks, streets lit by sodium and white lamps, car head/tail lights (static, a night photo)
const streetTex = () => canvasTex("d46_streets2", 2048, 2048, (c, w, h) => {
  c.fillStyle = "#03070F"; c.fillRect(0, 0, w, h);
  const blk = 128, st = 22;
  for (let y = 0; y < h; y += blk) for (let x = 0; x < w; x += blk) {
    const k = rnd(x * 0.37 + y * 1.13);
    c.fillStyle = `rgb(${8 + 10 * k},${14 + 14 * k},${26 + 22 * k})`; c.fillRect(x + st, y + st, blk - st, blk - st);
    for (let i = 0; i < 5; i++) { if (rnd(x + y * 3 + i) < 0.5) continue; c.fillStyle = `rgba(255,${200 + 40 * rnd(i + x)},${150 + 60 * rnd(i + y)},0.5)`; c.fillRect(x + st + rnd(i * 7 + x) * (blk - st - 6), y + st + rnd(i * 11 + y) * (blk - st - 6), 3, 3); }
  }
  for (let y = 0; y < h; y += blk) { const g = c.createLinearGradient(0, y, 0, y + st); g.addColorStop(0, "rgba(255,170,80,0.10)"); g.addColorStop(0.5, "rgba(255,190,110,0.45)"); g.addColorStop(1, "rgba(255,170,80,0.10)"); c.fillStyle = g; c.fillRect(0, y, w, st); }
  for (let x = 0; x < w; x += blk) { const g = c.createLinearGradient(x, 0, x + st, 0); g.addColorStop(0, "rgba(255,170,80,0.10)"); g.addColorStop(0.5, "rgba(255,190,110,0.45)"); g.addColorStop(1, "rgba(255,170,80,0.10)"); c.fillStyle = g; c.fillRect(x, 0, st, h); }
  for (let i = 0; i < 2600; i++) {
    const horiz = rnd(i * 3.1) < 0.5, lane = Math.floor(rnd(i * 5.7) * (w / blk)) * blk, along = rnd(i * 9.3) * w;
    const red = rnd(i * 2.2) < 0.45;
    c.fillStyle = red ? "rgba(255,60,50,0.9)" : rnd(i) < 0.3 ? "rgba(255,230,180,0.95)" : "rgba(255,200,120,0.8)";
    const o = (red ? 7 : 14) + rnd(i * 4.4) * 3;
    if (horiz) c.fillRect(along, lane + o, 4, 2); else c.fillRect(lane + o, along, 2, 4);
  }
});
export const City46 = () => {
  const { geos, mats, beacons } = useMemo(() => {
    const groups = [[], [], []], beacons = [];
    let k = 0;
    const rows = [{ z: -70, n: 9, sx: 260 }, { z: -115, n: 11, sx: 340 }, { z: -170, n: 13, sx: 420 }];
    rows.forEach((r, ri) => {
      for (let i = 0; i < r.n; i++) {
        const fx = (i + 0.5) / r.n - 0.5, x = fx * r.sx + (rnd(k * 3 + 1) - 0.5) * 10 + 40;
        const w = 16 + rnd(k * 5 + 2) * 18, d = 16 + rnd(k * 7 + 3) * 14;
        const top = (ri === 0 ? -2 : ri === 1 ? 4 : 14) + rnd(k * 11 + 4) * (ri === 0 ? 22 : 32);
        const z = r.z + (rnd(k * 13 + 5) - 0.5) * 14;
        groups[ri].push(towerBox(x, z, w, d, -120, top));
        if (rnd(k * 17) < 0.45) groups[ri].push(towerBox(x, z, w * 0.62, d * 0.62, top, top + 6 + rnd(k) * 12));
        if (rnd(k * 19 + 2) < 0.5) beacons.push([x + w * 0.3, top + (rnd(k * 17) < 0.45 ? 18.5 : 0.6), z]);
        k++;
      }
    });
    // towers off the corner (seen through the side glass at the window corner)
    for (let i = 0; i < 6; i++) { const z = -40 + i * 28, x = 70 + rnd(i * 3.3) * 40; groups[i % 2].push(towerBox(x, z, 18, 18, -120, -6 + rnd(i * 7) * 26)); }
    const mats = [1, 2, 3].map((s, i) => {
      const t0 = towerTex46(s, [0.34, 0.28, 0.3][i]); const t = t0.clone(); t.source = t0.source;
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true;
      return new THREE.MeshBasicMaterial({ map: t, color: ["#C2CEE2", "#8C9BBA", "#6474A0"][i], fog: false });
    });
    return { geos: groups.map((g) => mergeGeometries(g)), mats, beacons };
  }, []);
  const bm = useMemo(() => new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 0.1, 0.08), toneMapped: false, fog: false }), []);
  const bg = useMemo(() => new THREE.SphereGeometry(0.4, 12, 8), []);
  const sm = useMemo(() => { const t = streetTex(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); t.anisotropy = 16; return new THREE.MeshBasicMaterial({ map: t, color: "#9AA8C8", fog: false }); }, []);
  return (
    <group>
      {geos.map((g, i) => <mesh key={i} geometry={g} material={mats[i]} userData={{ noShadow: true }} />)}
      {beacons.map((p, i) => <mesh key={"b" + i} geometry={bg} material={bm} position={p} userData={{ noShadow: true }} />)}
      <mesh material={sm} rotation={[-Math.PI / 2, 0, 0]} position={[40, -120, -120]} userData={{ noShadow: true }}><planeGeometry args={[600, 600]} /></mesh>
    </group>
  );
};

// recessed downlights: a trim ring and a warm lens in the plaster ceiling
const DOWN46 = [[-1.2, 0.2], [1.2, 0.2], [-1.2, 2.0], [1.2, 2.0], [3.4, 0.6], [5.2, 0.4], [3.4, 2.2], [5.2, 2.2]];

export const Room46 = () => {
  const M = useMemo(() => ({
    floor: pbr("Carpet012", [(XR46 - XL46) / 0.7, (ZB46 - WIN_Z46) / 0.7], { color: "#9AA8C2", ns: 2.6, env: 0.2 }),   // ★ v6: a deeper, finer pile (Timur: "the carpet more texturized")
    panel: pbr("american_walnut_veneer", [1.2, 1.4], { color: "#9A6A48", ns: 0.8, env: 0.5, phys: { clearcoat: 0.35, clearcoatRoughness: 0.4 } }),
    field: pbr("american_walnut_veneer", [0.5, 1.6], { color: "#A87452", ns: 0.8, env: 0.5, phys: { clearcoat: 0.35, clearcoatRoughness: 0.35 } }),
    cab: pbr("walnut_veneer", [5, 0.4], { color: "#7A4E34", ns: 0.7, env: 0.5, phys: { clearcoat: 0.45, clearcoatRoughness: 0.28 } }),
    door: pbr("walnut_veneer", [0.5, 0.35], { color: "#7A4E34", ns: 0.7, env: 0.5, phys: { clearcoat: 0.45, clearcoatRoughness: 0.28 } }),
    ceil: pbr("painted_plaster_wall", [(XR46 - XL46) / 2, (ZB46 - WIN_Z46) / 2], { color: "#6E7C96", env: 0.3 }),
    mull: new THREE.MeshStandardMaterial({ color: "#1A1E26", roughness: 0.35, metalness: 0.75 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#6F90C0", roughness: 0.04, metalness: 0, transparent: true, opacity: 0.07, depthWrite: false, envMapIntensity: 0.12 }),
    trim: new THREE.MeshStandardMaterial({ color: "#C9CDD4", roughness: 0.35, metalness: 0.6 }),
    lens: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.3, 0.95) }),
    brass: new THREE.MeshStandardMaterial({ color: "#C8A050", roughness: 0.3, metalness: 0.9 }),
  }), []);
  const G = useMemo(() => {
    const z = WIN_Z46, xs = [];
    for (let x = XL46 + 1.2; x < XR46 - 0.1; x += 1.2) xs.push(x);
    const mull = mergeGeometries([
      B(XL46, XR46, 0.44, 0.5, z - 0.05, z + 0.03, 0.004), B(XL46, XR46, CEIL46 - 0.08, CEIL46, z - 0.05, z + 0.03, 0.004), B(XL46, XR46, 2.55, 2.59, z - 0.05, z + 0.02, 0.004),
      ...xs.map((x) => B(x - 0.026, x + 0.026, 0.5, CEIL46 - 0.08, z - 0.06, z + 0.035, 0.004)),
      B(XR46 - 0.05, XR46 + 0.03, 0, CEIL46, z - 0.06, z + 0.04, 0.004),
      B(XR46 - 0.04, XR46 + 0.03, 0.44, 0.5, z + 0.04, ZB46, 0.004), B(XR46 - 0.04, XR46 + 0.03, CEIL46 - 0.08, CEIL46, z + 0.04, ZB46, 0.004), B(XR46 - 0.04, XR46 + 0.03, 2.55, 2.59, z + 0.04, ZB46, 0.004),
      ...[0.2, 1.4, 2.6].map((zz) => B(XR46 - 0.06, XR46 + 0.035, 0.5, CEIL46 - 0.08, zz - 0.026, zz + 0.026, 0.004)),
    ]);
    const CX1 = XR46 - 2.0, nd = Math.floor((CX1 - XL46 - 0.04) / 0.6);
    const cab = B(XL46, CX1, 0, 0.42, z + 0.03, z + 0.45, 0.006);
    const cabTop = B(XL46, CX1 + 0.02, 0.42, 0.455, z + 0.02, z + 0.48, 0.008);
    const doors = mergeGeometries(Array.from({ length: nd }, (_, i) => { const x0 = XL46 + 0.04 + i * 0.6, x1 = x0 + 0.56; return B(x0, x1, 0.06, 0.39, z + 0.45, z + 0.462, 0.004); }));
    const pulls = mergeGeometries(Array.from({ length: nd }, (_, i) => { const x = XL46 + 0.32 + i * 0.6; return B(x - 0.05, x + 0.05, 0.33, 0.342, z + 0.468, z + 0.482, 0.003); }));
    const side = B(XL46 - 0.05, XL46 + 0.05, 0, CEIL46, z, ZB46, 0.004);
    const fields = mergeGeometries(Array.from({ length: 6 }, (_, i) => { const z0 = z + 0.12 + i * 0.72, z1 = z0 + 0.6; return B(XL46 + 0.056, XL46 + 0.08, 0.12, 2.35, z0, z1, 0.006); }));
    const cornice = B(XL46 + 0.056, XL46 + 0.11, 2.42, 2.5, z + 0.035, ZB46 - 0.01, 0.01);
    const skirt = B(XL46 + 0.056, XL46 + 0.08, 0, 0.1, z + 0.46, ZB46 - 0.01, 0.004);
    const back = B(XL46 + 0.06, XR46 - 0.06, 0, CEIL46, ZB46, ZB46 + 0.1, 0.004);
    const ring = new THREE.TorusGeometry(0.075, 0.008, 10, 48); ring.rotateX(Math.PI / 2);
    const rings = mergeGeometries(DOWN46.map(([x, zz]) => ring.clone().translate(x, CEIL46 - 0.014, zz)));
    const lens = mergeGeometries(DOWN46.map(([x, zz]) => new THREE.CircleGeometry(0.068, 40).rotateX(Math.PI / 2).translate(x, CEIL46 - 0.008, zz)));
    return { mull, cab, cabTop, doors, pulls, side, fields, cornice, skirt, back, rings, lens };
  }, []);
  return (
    <group>
      <mesh material={M.floor} rotation={[-Math.PI / 2, 0, 0]} position={[(XL46 + XR46) / 2, 0, (WIN_Z46 + ZB46) / 2]}><planeGeometry args={[XR46 - XL46, ZB46 - WIN_Z46]} /></mesh>
      <mesh material={M.ceil} rotation={[Math.PI / 2, 0, 0]} position={[(XL46 + XR46) / 2, CEIL46, (WIN_Z46 + ZB46) / 2]}><planeGeometry args={[XR46 - XL46, ZB46 - WIN_Z46]} /></mesh>
      <mesh geometry={G.rings} material={M.trim} userData={{ noShadow: true }} />
      <mesh geometry={G.lens} material={M.lens} userData={{ noShadow: true }} />
      <mesh geometry={G.mull} material={M.mull} />
      <mesh geometry={G.cab} material={M.cab} />
      <mesh geometry={G.cabTop} material={M.cab} />
      <mesh geometry={G.doors} material={M.door} />
      <mesh geometry={G.pulls} material={M.brass} />
      <mesh geometry={G.side} material={M.panel} />
      <mesh geometry={G.fields} material={M.field} />
      <mesh geometry={G.cornice} material={M.panel} />
      <mesh geometry={G.skirt} material={M.panel} />
      <mesh geometry={G.back} material={M.panel} />
      <mesh material={M.glass} position={[(XL46 + XR46) / 2, (0.5 + CEIL46) / 2, WIN_Z46 - 0.01]} userData={{ noShadow: true }}><planeGeometry args={[XR46 - XL46, CEIL46 - 0.5]} /></mesh>
      <mesh material={M.glass} position={[XR46 + 0.012, (0.5 + CEIL46) / 2, (WIN_Z46 + ZB46) / 2]} rotation={[0, -Math.PI / 2, 0]} userData={{ noShadow: true }}><planeGeometry args={[ZB46 - WIN_Z46, CEIL46 - 0.5]} /></mesh>
      <City46 />
      <Sky zenith="#020F24" mid="#0A2A55" horizon="#3F72B4" glowAt={0.5} radius={300} />
      <pointLight position={[0, 1.7, WIN_Z46 + 0.3]} intensity={0.55} distance={3.2} decay={2} color="#7FA8EE" />
      <pointLight position={[5.0, 2.0, WIN_Z46 + 0.4]} intensity={0.5} distance={3.4} decay={2} color="#7FA8EE" />
      <ShadeLayer build={(s) => {
        s.edge([(XL46 + XR46 - 2.0) / 2, 0.003, WIN_Z46 + 0.462], [1, 0, 0], [0, 0, 1], XR46 - 2.0 - XL46, 0.3, 0.5);
        s.edge([XL46 + 0.08, 0.003, 1.0], [0, 0, 1], [1, 0, 0], 4.2, 0.3, 0.45);
        s.edge([XR46 - 1.0, 0.003, WIN_Z46 + 0.04], [1, 0, 0], [0, 0, 1], 2.0, 0.2, 0.35);
      }} />
    </group>
  );
};
