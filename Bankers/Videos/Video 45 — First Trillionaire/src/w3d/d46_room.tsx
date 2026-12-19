// @ts-nocheck
// ★ V45 REBUILD builder D — THE OFFICE AT NIGHT: a high-floor office with a floor-to-ceiling window wall (slim black aluminium mullions,
//   a walnut window-seat cabinet along its foot), walnut-panelled side walls, a dark ceiling; outside, the night city — office towers with
//   lit and dark windows, red aviation lights on a few roofs — falling off into the Bankers-blue fog. Desk-local metres (d46_lay).
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { rnd, Sky } from "./kit";
import { walnutTex, carpetTex, plasterTex } from "./b_tex41";
import { ShadeLayer } from "./b_shade41";
import { towerTex46 } from "./d46_tex";
import { WIN_Z46 } from "./d46_lay";

const B = (x0, x1, y0, y1, z0, z1, r = 0.003) => { const g = new RoundedBoxGeometry(x1 - x0, y1 - y0, z1 - z0, 2, Math.min(r, (x1 - x0) / 2.2, (y1 - y0) / 2.2, (z1 - z0) / 2.2)); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return g; };
const CEIL = 3.0, XW = 2.4;

// ── the city: towers as boxes whose UVs are in world metres / one façade tile (18 m × 115 m) ─────────────────────────────────────
const towerBox = (x, z, w, d, y0, y1) => {
  const g = new THREE.BoxGeometry(w, y1 - y0, d);
  g.translate(x, (y0 + y1) / 2, z);
  const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const nx = n.getX(i), ny = n.getY(i);
    const along = Math.abs(nx) > 0.5 ? p.getZ(i) : p.getX(i);
    if (Math.abs(ny) > 0.5) uv.setXY(i, 0.999, 0.001);   // roof / underside: a dark corner of the tile
    else uv.setXY(i, along / 18 + x * 0.013, p.getY(i) / 115);
  }
  return g;
};
const City = () => {
  const { geos, mats, beacons } = useMemo(() => {
    const groups = [[], [], []], beacons = [];
    let k = 0;
    // three rows of towers, nearer ones lower in the frame; base far below (a high floor), tops into the fog
    const rows = [{ z: -70, n: 7, sx: 190 }, { z: -115, n: 9, sx: 280 }, { z: -170, n: 11, sx: 360 }];
    rows.forEach((r, ri) => {
      for (let i = 0; i < r.n; i++) {
        const fx = (i + 0.5) / r.n - 0.5, x = fx * r.sx + (rnd(k * 3 + 1) - 0.5) * 10;
        const w = 16 + rnd(k * 5 + 2) * 18, d = 16 + rnd(k * 7 + 3) * 14;
        const top = (ri === 0 ? -2 : ri === 1 ? 4 : 14) + rnd(k * 11 + 4) * (ri === 0 ? 22 : 32);
        const z = r.z + (rnd(k * 13 + 5) - 0.5) * 14;
        groups[ri].push(towerBox(x, z, w, d, -120, top));
        // a setback crown on some
        if (rnd(k * 17) < 0.45) groups[ri].push(towerBox(x, z, w * 0.62, d * 0.62, top, top + 6 + rnd(k) * 12));
        if (rnd(k * 19 + 2) < 0.5) beacons.push([x + w * 0.3, top + (rnd(k * 17) < 0.45 ? 18.5 : 0.6), z]);
        k++;
      }
    });
    const mats = [1, 2, 3].map((s, i) => {
      const t = towerTex46(s, [0.15, 0.11, 0.19][i]).clone(); t.source = towerTex46(s, [0.15, 0.11, 0.19][i]).source;
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true;
      return new THREE.MeshBasicMaterial({ map: t, color: ["#B4C2DA", "#8494B4", "#5E6E92"][i], fog: false });   // unlit, real distances (70–170 m): the façade is its texture, dimmed per row for the night haze (the world fog would erase it)
    });
    return { geos: groups.map((g) => mergeGeometries(g)), mats, beacons };
  }, []);
  const bm = useMemo(() => new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 0.1, 0.08), toneMapped: false, fog: false }), []);
  const bg = useMemo(() => new THREE.SphereGeometry(0.4, 12, 8), []);
  return (
    <group>
      {geos.map((g, i) => <mesh key={i} geometry={g} material={mats[i]} userData={{ noShadow: true }} />)}
      {beacons.map((p, i) => <mesh key={"b" + i} geometry={bg} material={bm} position={p} userData={{ noShadow: true }} />)}
    </group>
  );
};

export const Room46 = () => {
  const M = useMemo(() => ({
    floor: new THREE.MeshStandardMaterial({ map: carpetTex([7, 7]), color: "#6C7C98", roughness: 0.95 }),
    panel: new THREE.MeshPhysicalMaterial({ map: walnutTex([1.4, 0.8], 9), color: "#7A6252", roughness: 0.42, clearcoat: 0.3, clearcoatRoughness: 0.35 }),
    walnut: new THREE.MeshPhysicalMaterial({ map: walnutTex([2.6, 0.4], 11), color: "#8A6E5C", roughness: 0.36, clearcoat: 0.45, clearcoatRoughness: 0.25 }),
    ceil: new THREE.MeshStandardMaterial({ map: plasterTex([5, 5]), color: "#5A6A84", roughness: 0.92 }),
    mull: new THREE.MeshStandardMaterial({ color: "#1A1E26", roughness: 0.35, metalness: 0.75 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#6F90C0", roughness: 0.04, metalness: 0, transparent: true, opacity: 0.08, depthWrite: false, envMapIntensity: 0.12 }),
  }), []);
  const G = useMemo(() => {
    const z = WIN_Z46;
    // the window wall: sill rail, head rail, mullions at ±0.6 and ±1.8 (the desk sits between the two middle ones), a transom at 2.55 m
    const mull = mergeGeometries([
      B(-XW, XW, 0.44, 0.5, z - 0.05, z + 0.03, 0.004), B(-XW, XW, CEIL - 0.08, CEIL, z - 0.05, z + 0.03, 0.004), B(-XW, XW, 2.55, 2.59, z - 0.05, z + 0.02, 0.004),
      ...[-1.8, -0.6, 0.6, 1.8].map((x) => B(x - 0.026, x + 0.026, 0.5, CEIL - 0.08, z - 0.06, z + 0.035, 0.004)),
    ]);
    // the walnut window-seat cabinet along the foot of the glass (doors with a shadow gap, a top with a nosing)
    const cab = mergeGeometries([B(-XW, XW, 0, 0.42, z + 0.03, z + 0.45, 0.006)]);
    const cabTop = B(-XW, XW, 0.42, 0.455, z + 0.02, z + 0.48, 0.008);
    const doors = mergeGeometries(Array.from({ length: 8 }, (_, i) => { const x0 = -XW + 0.04 + i * 0.6, x1 = x0 + 0.56; return B(x0, x1, 0.06, 0.39, z + 0.45, z + 0.462, 0.004); }));
    // side walls: walnut panelling (stiles and fields) up to 2.4 m
    const side = (sx) => mergeGeometries([B(sx * XW - 0.05, sx * XW + 0.05, 0, CEIL, z, 3.2, 0.004)]);
    const fields = (sx) => mergeGeometries(Array.from({ length: 6 }, (_, i) => { const z0 = z + 0.12 + i * 0.68, z1 = z0 + 0.56; return B(sx * (XW - 0.0575) - 0.0125, sx * (XW - 0.0575) + 0.0125, 0.12, 2.35, z0, z1, 0.006); }));
    return { mull, cab, cabTop, doors, sideL: side(-1), sideR: side(1), fieldsL: fields(-1), fieldsR: fields(1) };
  }, []);
  return (
    <group>
      <mesh material={M.floor} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 1]}><planeGeometry args={[2 * XW, 4.2]} /></mesh>
      <mesh material={M.ceil} rotation={[Math.PI / 2, 0, 0]} position={[0, CEIL, 1]}><planeGeometry args={[2 * XW, 4.2]} /></mesh>
      <mesh geometry={G.mull} material={M.mull} />
      <mesh geometry={G.cab} material={M.walnut} />
      <mesh geometry={G.cabTop} material={M.walnut} />
      <mesh geometry={G.doors} material={M.panel} />
      <mesh geometry={G.sideL} material={M.panel} /><mesh geometry={G.sideR} material={M.panel} />
      <mesh geometry={G.fieldsL} material={M.walnut} /><mesh geometry={G.fieldsR} material={M.walnut} />
      <mesh material={M.glass} position={[0, (0.5 + CEIL) / 2, WIN_Z46 - 0.01]} userData={{ noShadow: true }}><planeGeometry args={[2 * XW, CEIL - 0.5]} /></mesh>
      <City />
      <Sky zenith="#020F24" mid="#0A2A55" horizon="#3F72B4" glowAt={0.5} radius={300} />
      {/* the night's cool spill through the glass onto the desk's far edge and the monitors' backs */}
      <pointLight position={[0, 1.7, WIN_Z46 + 0.3]} intensity={0.55} distance={3.2} decay={2} color="#7FA8EE" />
      <ShadeLayer build={(s) => {
        s.edge([0, 0.003, WIN_Z46 + 0.462], [1, 0, 0], [0, 0, 1], 2 * XW, 0.3, 0.5);   // the floor at the cabinet's foot
        s.edge([-XW + 0.05, 0.003, 0.9], [0, 0, 1], [1, 0, 0], 4, 0.3, 0.45);
        s.edge([XW - 0.05, 0.003, 0.9], [0, 0, 1], [-1, 0, 0], 4, 0.3, 0.45);
      }} />
    </group>
  );
};
