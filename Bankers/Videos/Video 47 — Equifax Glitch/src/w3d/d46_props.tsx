// @ts-nocheck
// ★ V45 v5 builder D — the desk's working things (REBUILD48: "a keyboard, a mouse, a coffee cup"): a low aluminium keyboard with real
//   printed key legends, a wireless mouse, a white porcelain cup of coffee on its saucer, a fountain pen. Desk-local metres (d46_lay).
//   Everything rests ON the blotter or the walnut (contact y measured from TOP46 + BLOT46.t), nothing moves.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";
import { TOP46, BLOT46 } from "./d46_lay";
import { brushed46 } from "./d46_tex";
import { ShadeLayer } from "./b_shade41";

const Y0 = TOP46 + BLOT46.t;                       // the blotter's top
export const MOUSE46 = { x: 0.07, z: 0.11, yaw: -0.1 };   // ★ v6: beside the keyboard (now under the left, main, monitor)
export const CUP46 = { x: -0.5, z: -0.04 };
export const PEN46 = { x: -0.265, z: 0.31, yaw: 0.75 };   // ★ v6: lying on the notepad

// ★ v6 (Timur: "make the keyboard more detailed"): a real 75 % mechanical keyboard. A machined aluminium case (rounded, a 6 mm wall
//   round a dark switch plate), 82 individual SCULPTED caps (each a tapered, rounded frustum: the skirt 18 mm, the top 13.6 mm, the sides
//   catching light), two-tone (graphite alphas, charcoal modifiers, a single accent Esc), legends printed on each top (the atlas maps
//   every cap's top face to its own cell, its skirt to the cell's darker rim), a proper inverted-T arrow cluster and nav column, and a
//   braided USB-C cable running from the back edge to the monitors.
const R16 = [
  [["esc", 1, "acc"], ["F1", 1], ["F2", 1], ["F3", 1], ["F4", 1], ["F5", 1], ["F6", 1], ["F7", 1], ["F8", 1], ["F9", 1], ["F10", 1], ["F11", 1], ["F12", 1], ["prt", 1, "mod"], ["del", 1, "mod"], ["home", 1, "mod"]],
  [["~", 1], ["1", 1], ["2", 1], ["3", 1], ["4", 1], ["5", 1], ["6", 1], ["7", 1], ["8", 1], ["9", 1], ["0", 1], ["-", 1], ["=", 1], ["back", 2, "mod"], ["pgup", 1, "mod"]],
  [["tab", 1.5, "mod"], ["Q", 1], ["W", 1], ["E", 1], ["R", 1], ["T", 1], ["Y", 1], ["U", 1], ["I", 1], ["O", 1], ["P", 1], ["[", 1], ["]", 1], ["\\", 1.5, "mod"], ["pgdn", 1, "mod"]],
  [["caps", 1.75, "mod"], ["A", 1], ["S", 1], ["D", 1], ["F", 1], ["G", 1], ["H", 1], ["J", 1], ["K", 1], ["L", 1], [";", 1], ["'", 1], ["return", 2.25, "mod"], ["end", 1, "mod"]],
  [["shift", 2.25, "mod"], ["Z", 1], ["X", 1], ["C", 1], ["V", 1], ["B", 1], ["N", 1], ["M", 1], [",", 1], [".", 1], ["/", 1], ["shift", 1.75, "mod"], ["↑", 1, "mod"], [null, 1]],
  [["ctrl", 1.25, "mod"], ["opt", 1.25, "mod"], ["cmd", 1.25, "mod"], ["", 6.25], ["cmd", 1, "mod"], ["fn", 1, "mod"], ["ctrl", 1, "mod"], ["←", 1, "mod"], ["↓", 1, "mod"], ["→", 1, "mod"]],
];
const U = 0.019, NU = 16, CAPB = 0.0178, INSET = 0.0021, CAPH = 0.0078;
export const KB46 = { x: -0.21, z: 0.08, w: NU * U + 0.014, d: 6 * U + 0.016, yaw: 0.0 };
const plateY = (z) => 0.0102 + 0.004 * (0.5 - z / (6 * U));
const layout = () => {
  const keys = [];
  R16.forEach((row, r) => { let x = 0; row.forEach(([lab, wu, kind]) => { if (lab !== null) keys.push({ lab, r, x0: x, wu, kind: kind || "alpha" }); x += wu; }); });
  return keys;
};
const CAPCOL = { alpha: ["#3B3E44", "#2C2F34"], mod: ["#26282C", "#1B1D20"], acc: ["#B8553A", "#8E3F2A"] };
const legendTex = () => canvasTex("d46_keys75", 2048, 768, (c, w, h) => {
  c.fillStyle = "#15161A"; c.fillRect(0, 0, w, h);
  const cw = w / NU, rh = h / 6;
  for (const k of layout()) {
    const x = k.x0 * cw, y = k.r * rh, ww = k.wu * cw, [top, side] = CAPCOL[k.kind];
    c.fillStyle = side; c.fillRect(x, y, ww, rh);                                    // the skirt
    const ix = (INSET / (k.wu * U - (U - CAPB))) * ww, iy = (INSET / CAPB) * rh;      // the top face's share of the cell
    const g = c.createLinearGradient(0, y + iy, 0, y + rh - iy); g.addColorStop(0, top); g.addColorStop(0.5, top); g.addColorStop(1, side);
    c.fillStyle = g; c.fillRect(x + ix, y + iy, ww - 2 * ix, rh - 2 * iy);
    // the dish: a soft darker centre
    const d = c.createRadialGradient(x + ww / 2, y + rh / 2, 2, x + ww / 2, y + rh / 2, Math.min(ww, rh) * 0.45); d.addColorStop(0, "rgba(0,0,0,0.12)"); d.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = d; c.fillRect(x + ix, y + iy, ww - 2 * ix, rh - 2 * iy);
    if (!k.lab) continue;
    const long = k.lab.length > 2;
    c.fillStyle = k.kind === "acc" ? "#F4E6DC" : "#E4E7EC";
    c.font = `600 ${long ? 22 : k.r === 0 ? 26 : 36}px ${BODY}`; c.textBaseline = "middle";
    if (long) { c.textAlign = "left"; c.fillText(k.lab, x + ix + 10, y + rh - iy - 20); }
    else { c.textAlign = "left"; c.fillText(k.lab, x + ix + 12, y + iy + 26); }
  }
});

export const Keyboard46 = () => {
  const G = useMemo(() => {
    const parts = [];
    const ox = -(NU * U) / 2, oz = -(6 * U) / 2;
    for (const k of layout()) {
      const wq = k.wu * U - (U - CAPB), dq = CAPB;
      const g = new RoundedBoxGeometry(wq, CAPH, dq, 2, 0.0011);
      const uv = g.attributes.uv, p = g.attributes.position;
      const u0 = k.x0 / NU, u1 = (k.x0 + k.wu) / NU, v0 = 1 - (k.r + 1) / 6, v1 = 1 - k.r / 6;
      for (let i = 0; i < p.count; i++) {
        const fy = (p.getY(i) + CAPH / 2) / CAPH;                                       // 0 at the skirt's foot … 1 at the top
        const sx = 1 - (2 * INSET / wq) * fy, sz = 1 - (2 * INSET / dq) * fy;
        p.setX(i, p.getX(i) * sx); p.setZ(i, p.getZ(i) * sz + 0.0006 * fy);          // tapered, the top leaning a touch back
        const a = p.getX(i) / wq + 0.5, b = 0.5 - p.getZ(i) / dq;
        uv.setXY(i, u0 + (u1 - u0) * Math.min(1, Math.max(0, a)), v0 + (v1 - v0) * Math.min(1, Math.max(0, b)));
      }
      g.computeVertexNormals();
      const zz = oz + (k.r + 0.5) * U + (k.r === 0 ? -0.0025 : 0);
      const lift = plateY(zz) + 0.001;                                                   // the plate rises toward the back (≈ 2°)
      g.translate(ox + (k.x0 + k.wu / 2) * U, lift + CAPH / 2, zz);
      parts.push(g);
    }
    const caps = mergeGeometries(parts);
    // the case: a rounded wedge (front 15 mm, back 22 mm) with the dark plate sunk 4 mm inside its 7 mm wall
    const W = KB46.w, D = KB46.d;
    const prof = new THREE.Shape(); prof.moveTo(-D / 2, 0); prof.lineTo(D / 2, 0); prof.lineTo(D / 2, 0.0075); prof.lineTo(-D / 2, 0.0115); prof.lineTo(-D / 2, 0);
    const body = new THREE.ExtrudeGeometry(prof, { depth: W - 0.004, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.0018, bevelSegments: 4 });
    body.rotateY(-Math.PI / 2); body.translate((W - 0.004) / 2, 0.0005, 0);
    // the switch plate (dark) and the case's raised machined rim round it (its top 3 mm above the plate)
    const slope = (g, top, mid = 0) => { const pp = g.attributes.position; for (let i = 0; i < pp.count; i++) { if (pp.getY(i) > mid) pp.setY(i, plateY(pp.getZ(i)) + top); else pp.setY(i, 0.004); } g.computeVertexNormals(); return g; };
    const PW2 = NU * U / 2 + 0.001, PD2 = 3 * U + 0.001;
    const plate = slope(new THREE.BoxGeometry(2 * PW2, 0.01, 2 * PD2, 1, 1, 4), 0.001);
    const rimW = (W - 0.004) / 2 - PW2, rimD = D / 2 - PD2;
    const rim = mergeGeometries([
      new RoundedBoxGeometry(W - 0.002, 0.01, rimD, 2, 0.0015).translate(0, 0.005, PD2 + rimD / 2), new RoundedBoxGeometry(W - 0.002, 0.01, rimD, 2, 0.0015).translate(0, 0.005, -PD2 - rimD / 2),
      new RoundedBoxGeometry(rimW, 0.01, 2 * PD2, 2, 0.0015).translate(PW2 + rimW / 2, 0.005, 0), new RoundedBoxGeometry(rimW, 0.01, 2 * PD2, 2, 0.0015).translate(-PW2 - rimW / 2, 0.005, 0),
    ].map((g) => g.toNonIndexed()));
    slope(rim, 0.0035, 0.005);
    // the braided cable out of the back edge, left of centre, over the blotter to the monitors
    const cable = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.09, 0.012, -D / 2 - 0.002), new THREE.Vector3(-0.092, 0.006, -D / 2 - 0.03), new THREE.Vector3(-0.11, 0.0035, -D / 2 - 0.09),
      new THREE.Vector3(-0.16, 0.0035, -D / 2 - 0.15), new THREE.Vector3(-0.22, 0.0035, -D / 2 - 0.2),
    ], false, "centripetal"), 80, 0.0021, 10, false);
    const plug = new RoundedBoxGeometry(0.0105, 0.0055, 0.016, 2, 0.002).translate(-0.09, 0.012, -D / 2 - 0.006);
    return { caps, body, plate, rim, cable, plug };
  }, []);
  const M = useMemo(() => {
    const br = brushed46(); const bt = br.clone(); bt.source = br.source; bt.wrapS = bt.wrapT = THREE.RepeatWrapping; bt.repeat.set(3, 1); bt.needsUpdate = true;
    const lt = legendTex(); lt.anisotropy = 16;
    const braid = canvasTex("d46_braid", 64, 256, (c, w, h) => { c.fillStyle = "#16171A"; c.fillRect(0, 0, w, h); c.strokeStyle = "#34363C"; c.lineWidth = 3; for (let y = -64; y < h + 64; y += 10) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y + 22); c.stroke(); } });
    const bb = braid.clone(); bb.source = braid.source; bb.wrapS = bb.wrapT = THREE.RepeatWrapping; bb.repeat.set(1, 60); bb.needsUpdate = true;
    return {
      alu: new THREE.MeshPhysicalMaterial({ map: bt, color: "#6E737B", roughness: 0.36, metalness: 0.9, clearcoat: 0.2, clearcoatRoughness: 0.3 }),
      caps: new THREE.MeshStandardMaterial({ map: lt, roughness: 0.62, metalness: 0.0, envMapIntensity: 0.5 }),
      plate: new THREE.MeshStandardMaterial({ color: "#0B0C0E", roughness: 0.7, metalness: 0.3 }),
      cable: new THREE.MeshStandardMaterial({ map: bb, roughness: 0.75 }),
      plug: new THREE.MeshStandardMaterial({ color: "#8E949C", roughness: 0.3, metalness: 0.9 }),
    };
  }, []);
  return (
    <group position={[KB46.x, Y0 + 0.0001, KB46.z]} rotation={[0, KB46.yaw, 0]}>
      <mesh geometry={G.body} material={M.alu} />
      <mesh geometry={G.plate} material={M.plate} />
      <mesh geometry={G.rim} material={M.alu} />
      <mesh geometry={G.caps} material={M.caps} />
      <mesh geometry={G.cable} material={M.cable} />
      <mesh geometry={G.plug} material={M.plug} />
      <ShadeLayer build={(s) => s.floor("rect", [0, 0.0004, 0], KB46.w + 0.03, KB46.d + 0.03, 0, 0.6)} />
    </group>
  );
};

export const Mouse46 = () => {
  const G = useMemo(() => {
    // a lathe-like dome stretched into a mouse: a sphere squashed and flattened at the base
    const g = new THREE.SphereGeometry(1, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2);
    g.scale(0.031, 0.022, 0.056);
    const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i); p.setX(i, p.getX(i) * (1 - 0.12 * Math.max(0, z / 0.056))); }
    g.computeVertexNormals();
    const split = new THREE.BoxGeometry(0.0012, 0.004, 0.03).translate(0, 0.0205, -0.034);
    const wheel = new THREE.CylinderGeometry(0.0045, 0.0045, 0.003, 32).rotateZ(Math.PI / 2).translate(0, 0.0215, -0.028);
    const foot = new THREE.CylinderGeometry(1, 1, 0.0015, 64).scale(0.03, 1, 0.054).translate(0, 0.00075, 0);
    return { g, split, wheel, foot };
  }, []);
  const M = useMemo(() => ({
    shell: new THREE.MeshPhysicalMaterial({ color: "#E9ECF0", roughness: 0.28, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
    dark: new THREE.MeshStandardMaterial({ color: "#1A1C20", roughness: 0.5 }),
  }), []);
  return (
    <group position={[MOUSE46.x, TOP46 + 0.0015, MOUSE46.z]} rotation={[0, MOUSE46.yaw, 0]}>
      <mesh geometry={G.foot} material={M.dark} position={[0, -0.0015, 0]} />
      <mesh geometry={G.g} material={M.shell} />
      <mesh geometry={G.split} material={M.dark} />
      <mesh geometry={G.wheel} material={M.dark} />
      <ShadeLayer build={(s) => s.floor("blob", [0, -0.0011, 0], 0.08, 0.13, 0, 0.6)} />
    </group>
  );
};

export const Cup46 = () => {
  const G = useMemo(() => {
    const cupPts = [[0, 0.0], [0.024, 0.0], [0.026, 0.003], [0.03, 0.012], [0.036, 0.04], [0.039, 0.066], [0.0405, 0.072], [0.0372, 0.072], [0.0358, 0.066], [0.033, 0.042], [0.028, 0.015], [0.0, 0.012]]
      .map(([x, y]) => new THREE.Vector2(x, y));
    const cup = new THREE.LatheGeometry(cupPts, 96);
    const saucerPts = [[0, 0], [0.05, 0], [0.056, 0.002], [0.07, 0.008], [0.074, 0.011], [0.071, 0.012], [0.06, 0.008], [0.03, 0.0055], [0, 0.0055]].map(([x, y]) => new THREE.Vector2(x, y));
    const saucer = new THREE.LatheGeometry(saucerPts, 96);
    const handle = new THREE.TorusGeometry(0.016, 0.0042, 16, 48, Math.PI * 1.25); handle.rotateZ(-Math.PI * 0.625 + Math.PI / 2); handle.rotateY(0); handle.translate(0.044, 0.04, 0);
    const coffee = new THREE.CircleGeometry(0.0352, 64).rotateX(-Math.PI / 2).translate(0, 0.061, 0);
    const crema = new THREE.RingGeometry(0.03, 0.0352, 64).rotateX(-Math.PI / 2).translate(0, 0.0612, 0);
    return { cup, saucer, handle, coffee, crema };
  }, []);
  const M = useMemo(() => ({
    china: new THREE.MeshPhysicalMaterial({ color: "#F4F2EC", roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, side: THREE.DoubleSide }),
    coffee: new THREE.MeshPhysicalMaterial({ color: "#2A160A", roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.02 }),
    crema: new THREE.MeshStandardMaterial({ color: "#7A4A26", roughness: 0.5 }),
  }), []);
  return (
    <group position={[CUP46.x, TOP46, CUP46.z]} rotation={[0, 0.7, 0]}>
      <mesh geometry={G.saucer} material={M.china} />
      <group position={[0, 0.0055, 0]}>
        <mesh geometry={G.cup} material={M.china} />
        <mesh geometry={G.handle} material={M.china} />
        <mesh geometry={G.coffee} material={M.coffee} />
        <mesh geometry={G.crema} material={M.crema} />
      </group>
      <ShadeLayer build={(s) => s.floor("blob", [0, 0.0004, 0], 0.17, 0.17, 0, 0.55)} />
    </group>
  );
};

export const Pen46 = () => {
  const G = useMemo(() => {
    const barrel = new THREE.CylinderGeometry(0.0062, 0.0058, 0.105, 48).rotateZ(Math.PI / 2);
    const cap = new THREE.CylinderGeometry(0.0066, 0.0064, 0.062, 48).rotateZ(Math.PI / 2).translate(-0.078, 0, 0);
    const band = new THREE.CylinderGeometry(0.0068, 0.0068, 0.004, 48).rotateZ(Math.PI / 2).translate(-0.05, 0, 0);
    const clip = new THREE.BoxGeometry(0.045, 0.0016, 0.0024).translate(-0.075, 0.0068, 0);
    const end = new THREE.SphereGeometry(0.0058, 32, 16).scale(0.6, 1, 1).translate(0.0525, 0, 0);
    return { barrel, cap, band, clip, end };
  }, []);
  const M = useMemo(() => ({
    resin: new THREE.MeshPhysicalMaterial({ color: "#0B0C10", roughness: 0.1, clearcoat: 1, clearcoatRoughness: 0.03 }),
    gold: new THREE.MeshStandardMaterial({ color: "#D4AF62", roughness: 0.22, metalness: 0.95 }),
  }), []);
  return (
    <group position={[PEN46.x, Y0 + 0.007 + 0.0064, PEN46.z]} rotation={[0, PEN46.yaw, 0]}>
      <mesh geometry={G.barrel} material={M.resin} />
      <mesh geometry={G.cap} material={M.resin} />
      <mesh geometry={G.band} material={M.gold} />
      <mesh geometry={G.clip} material={M.gold} />
      <mesh geometry={G.end} material={M.resin} />
      <ShadeLayer build={(s) => s.floor("rect", [-0.02, -0.006, 0], 0.18, 0.02, 0, 0.5)} />
    </group>
  );
};

// ★ v6 (Timur: "the rest of the scene a bit more detailed"): more real things on the desk, all resting on it, none moving.
import { pbr as pbr46 } from "./d46_pbr";
export const BOOKS46 = { x: -0.8, z: 0.16, yaw: 0.22 };
export const PLANT46 = { x: 0.68, z: -0.02 };
export const NOTE46 = { x: -0.27, z: 0.3, yaw: 0.18 };
const pageEdge = () => canvasTex("d46_pageedge", 256, 64, (c, w, h) => {
  c.fillStyle = "#E9E1CF"; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 1) { c.fillStyle = `rgba(120,100,70,${0.05 + 0.12 * rnd(y * 3.7)})`; c.fillRect(0, y, w, 1); }
});
/** a stack of three hardbound books (cloth covers, cream page blocks), the top one a little askew */
export const Books46 = () => {
  const B = [
    { w: 0.17, d: 0.245, h: 0.032, col: "#1E2A3E", rot: 0 },
    { w: 0.155, d: 0.23, h: 0.026, col: "#5A2420", rot: -0.05 },
    { w: 0.14, d: 0.215, h: 0.022, col: "#2F3B2C", rot: 0.09 },
  ];
  const M = useMemo(() => {
    const pe = pageEdge();
    return {
      covers: B.map((b) => pbr46("fabric_pattern_07", [1.2, 1.6], { color: b.col, ns: 0.8, env: 0.25 })),
      pages: new THREE.MeshStandardMaterial({ map: pe, roughness: 0.9 }),
      gilt: new THREE.MeshStandardMaterial({ color: "#C8A45A", roughness: 0.3, metalness: 0.9 }),
    };
  }, []);
  const G = useMemo(() => B.map((b) => ({ cover: new RoundedBoxGeometry(b.w, 0.0028, b.d, 2, 0.0012), spine: new RoundedBoxGeometry(0.008, b.h, b.d, 3, 0.0035), pages: new THREE.BoxGeometry(b.w - 0.008, b.h - 0.0056, b.d - 0.006) })), []);
  let y = 0;
  return (
    <group position={[BOOKS46.x, TOP46, BOOKS46.z]} rotation={[0, BOOKS46.yaw, 0]}>
      {B.map((b, i) => {
        const y0 = y; y += b.h;
        return (
          <group key={i} position={[0, y0, 0]} rotation={[0, b.rot, 0]}>
            <mesh geometry={G[i].cover} material={M.covers[i]} position={[0, 0.0014, 0]} />
            <mesh geometry={G[i].cover} material={M.covers[i]} position={[0, b.h - 0.0014, 0]} />
            <mesh geometry={G[i].spine} material={M.covers[i]} position={[-b.w / 2 + 0.002, b.h / 2, 0]} />
            <mesh geometry={G[i].pages} material={M.pages} position={[0.002, b.h / 2, 0]} />
            {[0.3, 0.7].map((v) => <mesh key={v} material={M.gilt} position={[-b.w / 2 - 0.0016, b.h * v, 0]}><boxGeometry args={[0.0004, 0.0014, b.d * 0.7]} /></mesh>)}
          </group>
        );
      })}
      <ShadeLayer build={(s) => s.floor("rect", [0, 0.0005, 0], 0.2, 0.27, 0, 0.6)} />
    </group>
  );
};
/** a small succulent in a cast-concrete pot */
export const Plant46 = () => {
  const G = useMemo(() => {
    const pot = new THREE.LatheGeometry([[0, 0], [0.042, 0], [0.046, 0.004], [0.05, 0.07], [0.052, 0.074], [0.046, 0.074], [0.044, 0.064], [0, 0.064]].map(([x, y]) => new THREE.Vector2(x, y)), 72);
    const soil = new THREE.CircleGeometry(0.044, 48).rotateX(-Math.PI / 2).translate(0, 0.066, 0);
    // the rosette: plump pointed leaves in three whorls, each a stretched, tapered sphere
    const leaves = [];
    const whorls = [[9, 0.034, 0.95, 0.0], [7, 0.026, 0.65, 0.35], [5, 0.017, 0.4, 0.7]];
    whorls.forEach(([n, len, tilt, off], wi) => {
      for (let i = 0; i < n; i++) {
        const g = new THREE.SphereGeometry(1, 16, 10);
        const p = g.attributes.position;
        for (let k = 0; k < p.count; k++) { const z = p.getZ(k); const tp = z > 0 ? 1 - 0.85 * z : 1; p.setX(k, p.getX(k) * tp); p.setY(k, p.getY(k) * tp * (1 - 0.3 * Math.max(0, z))); }
        g.scale(0.0105 - wi * 0.002, 0.0055, len / 2).translate(0, 0, len / 2);
        g.rotateX(-tilt); g.rotateY((i / n) * Math.PI * 2 + off); g.translate(0, 0.069 + wi * 0.004, 0);
        g.computeVertexNormals();
        leaves.push(g);
      }
    });
    return { pot, soil, leaves: mergeGeometries(leaves) };
  }, []);
  const M = useMemo(() => ({
    pot: pbr46("concrete_floor_02", [0.4, 0.2], { color: "#B9B6B0", ns: 1.2, env: 0.3, extra: { side: THREE.DoubleSide } }),
    soil: new THREE.MeshStandardMaterial({ color: "#2A2119", roughness: 1 }),
    leaf: new THREE.MeshPhysicalMaterial({ color: "#6F8F6A", roughness: 0.45, sheen: 0.4, sheenColor: new THREE.Color("#B9CDB0"), clearcoat: 0.2, clearcoatRoughness: 0.5 }),
  }), []);
  return (
    <group position={[PLANT46.x, TOP46, PLANT46.z]}>
      <mesh geometry={G.pot} material={M.pot} />
      <mesh geometry={G.soil} material={M.soil} />
      <mesh geometry={G.leaves} material={M.leaf} />
      <ShadeLayer build={(s) => s.floor("blob", [0, 0.0005, 0], 0.13, 0.13, 0, 0.6)} />
    </group>
  );
};
/** a ruled notepad on the blotter, the fountain pen lying on it */
const notePaper = () => canvasTex("d46_notepad", 512, 720, (c, w, h) => {
  c.fillStyle = "#F3EEE2"; c.fillRect(0, 0, w, h);
  c.fillStyle = "#1E2B44"; c.fillRect(0, 0, w, 54);                      // the binding strip
  for (let y = 120; y < h - 20; y += 30) { c.fillStyle = "rgba(90,130,190,0.45)"; c.fillRect(30, y, w - 60, 2); }
  c.fillStyle = "rgba(200,70,70,0.5)"; c.fillRect(70, 60, 2, h - 60);
});
export const Notepad46 = () => {
  const M = useMemo(() => ({ paper: new THREE.MeshStandardMaterial({ map: notePaper(), roughness: 0.92 }), edge: new THREE.MeshStandardMaterial({ map: pageEdge(), roughness: 0.92 }) }), []);
  const w = 0.148, d = 0.21, h = 0.007;
  return (
    <group position={[NOTE46.x, Y0, NOTE46.z]} rotation={[0, NOTE46.yaw, 0]}>
      <mesh material={[M.edge, M.edge, M.paper, M.edge, M.edge, M.edge]} position={[0, h / 2, 0]}><boxGeometry args={[w, h, d]} /></mesh>
      <ShadeLayer build={(s) => s.floor("rect", [0, 0.0004, 0], w + 0.02, d + 0.02, 0, 0.5)} />
    </group>
  );
};
