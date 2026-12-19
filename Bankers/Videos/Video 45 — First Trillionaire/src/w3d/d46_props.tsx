// @ts-nocheck
// ★ V45 v5 builder D — the desk's working things (REBUILD48: "a keyboard, a mouse, a coffee cup"): a low aluminium keyboard with real
//   printed key legends, a wireless mouse, a white porcelain cup of coffee on its saucer, a fountain pen. Desk-local metres (d46_lay).
//   Everything rests ON the blotter or the walnut (contact y measured from TOP46 + BLOT46.t), nothing moves.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex } from "./kit";
import { BODY } from "./fonts3d";
import { TOP46, BLOT46 } from "./d46_lay";
import { brushed46 } from "./d46_tex";
import { ShadeLayer } from "./b_shade41";

const Y0 = TOP46 + BLOT46.t;                       // the blotter's top
export const KB46 = { x: 0, z: 0.075, w: 0.36, d: 0.12, yaw: 0.0 };
export const MOUSE46 = { x: 0.45, z: 0.13, yaw: -0.12 };
export const CUP46 = { x: -0.5, z: -0.04 };
export const PEN46 = { x: -0.27, z: -0.0, yaw: 0.5 };

// the key rows (units of 1 key = 18.5 mm pitch): [width in units …] per row, the legends
const ROWS = [
  [["esc", 1], ["F1", 1], ["F2", 1], ["F3", 1], ["F4", 1], ["F5", 1], ["F6", 1], ["F7", 1], ["F8", 1], ["F9", 1], ["F10", 1], ["F11", 1], ["F12", 1], ["", 1]],
  [["`", 1], ["1", 1], ["2", 1], ["3", 1], ["4", 1], ["5", 1], ["6", 1], ["7", 1], ["8", 1], ["9", 1], ["0", 1], ["-", 1], ["=", 1], ["delete", 1.5]],
  [["tab", 1.5], ["Q", 1], ["W", 1], ["E", 1], ["R", 1], ["T", 1], ["Y", 1], ["U", 1], ["I", 1], ["O", 1], ["P", 1], ["[", 1], ["]", 1], ["\\", 1]],
  [["caps", 1.75], ["A", 1], ["S", 1], ["D", 1], ["F", 1], ["G", 1], ["H", 1], ["J", 1], ["K", 1], ["L", 1], [";", 1], ["'", 1], ["return", 1.75]],
  [["shift", 2.25], ["Z", 1], ["X", 1], ["C", 1], ["V", 1], ["B", 1], ["N", 1], ["M", 1], [",", 1], [".", 1], ["/", 1], ["shift", 2.25]],
  [["fn", 1], ["ctrl", 1], ["opt", 1], ["cmd", 1.25], ["", 5], ["cmd", 1.25], ["opt", 1], ["◀", 1], ["▲▼", 1], ["▶", 1]],
];
const U = 0.0185, CAP = 0.0158;
const layout = () => {
  const keys = [];
  ROWS.forEach((row, r) => {
    let x = 0; const tot = row.reduce((a, k) => a + k[1], 0);
    row.forEach(([lab, wu]) => { keys.push({ lab, r, x0: x, wu, tot, h: r === 0 ? 0.6 : 1 }); x += wu; });
  });
  return keys;
};
const legendTex = () => canvasTex("d46_keys2", 2048, 768, (c, w, h) => {
  c.fillStyle = "#1A1C21"; c.fillRect(0, 0, w, h);
  const keys = layout(), cw = w / 15, rh = h / 6;
  for (const k of keys) {
    const x = k.x0 * cw, y = k.r * rh, ww = k.wu * cw;
    const g = c.createLinearGradient(0, y, 0, y + rh); g.addColorStop(0, "#2A2D33"); g.addColorStop(1, "#202227");
    c.fillStyle = g; c.fillRect(x + 6, y + 6, ww - 12, rh - 12);
    if (!k.lab) continue;
    c.fillStyle = "#D8DCE4"; c.font = `500 ${k.lab.length > 2 ? 30 : 44}px ${BODY}`;
    c.textAlign = k.lab.length > 2 ? "left" : "center"; c.textBaseline = "middle";
    c.fillText(k.lab, k.lab.length > 2 ? x + 22 : x + ww / 2, k.lab.length > 2 ? y + rh - 36 : y + rh / 2);
  }
});

export const Keyboard46 = () => {
  const G = useMemo(() => {
    const keys = layout(), parts = [];
    const ox = -(15 * U) / 2, oz = -(6 * U) / 2 - 0.002;
    keys.forEach((k) => {
      const wq = k.wu * U - (U - CAP), dq = k.h * CAP, hq = 0.006;
      const g = new RoundedBoxGeometry(wq, hq, dq, 2, 0.0016);
      // every vertex of this cap reads its own cell of the legend atlas (top face = the cell, sides = the cell's dark edge)
      const uv = g.attributes.uv, p = g.attributes.position;
      const u0 = k.x0 / 15, u1 = (k.x0 + k.wu) / 15, v0 = 1 - (k.r + 1) / 6, v1 = 1 - k.r / 6;
      for (let i = 0; i < p.count; i++) { const a = (p.getX(i) / wq) + 0.5, b = 0.5 - (p.getZ(i) / dq); uv.setXY(i, u0 + (u1 - u0) * Math.min(1, Math.max(0, a)), v0 + (v1 - v0) * Math.min(1, Math.max(0, b))); }
      const zc = oz + k.r * U + (k.r === 0 ? -0.002 : 0);
      const zz = zc + U / 2, top = 0.008 + 0.0035 * (0.5 - zz / KB46.d);   // the case's sloped top under this key
      g.translate(ox + (k.x0 + k.wu / 2) * U * (15 / k.tot), top + 0.0006 + hq / 2, zz);
      parts.push(g);
    });
    const caps = mergeGeometries(parts);
    // the aluminium case: a low wedge (front 8 mm, back 14 mm)
    const s = new THREE.Shape(); s.moveTo(-KB46.d / 2, 0); s.lineTo(KB46.d / 2, 0); s.lineTo(KB46.d / 2, 0.005); s.lineTo(-KB46.d / 2, 0.0085); s.lineTo(-KB46.d / 2, 0);
    const body = new THREE.ExtrudeGeometry(s, { depth: KB46.w, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.0015, bevelSegments: 3 });
    body.rotateY(-Math.PI / 2); body.translate(KB46.w / 2, 0.0015, 0);
    return { caps, body };
  }, []);
  const M = useMemo(() => {
    const br = brushed46(); const bt = br.clone(); bt.source = br.source; bt.wrapS = bt.wrapT = THREE.RepeatWrapping; bt.repeat.set(3, 1); bt.needsUpdate = true;
    const lt = legendTex(); lt.anisotropy = 16;
    return {
      alu: new THREE.MeshStandardMaterial({ map: bt, color: "#C2C8D2", roughness: 0.32, metalness: 0.9 }),
      caps: new THREE.MeshStandardMaterial({ map: lt, roughness: 0.55, metalness: 0.05 }),
      well: new THREE.MeshStandardMaterial({ color: "#0D0E11", roughness: 0.8 }),
    };
  }, []);
  return (
    <group position={[KB46.x, Y0 + 0.0001, KB46.z]} rotation={[0, KB46.yaw, 0]}>
      <mesh geometry={G.body} material={M.alu} />
      <mesh geometry={G.caps} material={M.caps} />
      <ShadeLayer build={(s) => s.floor("rect", [0, 0.0004, 0], KB46.w + 0.03, KB46.d + 0.03, 0, 0.55)} />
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
    <group position={[PEN46.x, Y0 + 0.0064, PEN46.z]} rotation={[0, PEN46.yaw, 0]}>
      <mesh geometry={G.barrel} material={M.resin} />
      <mesh geometry={G.cap} material={M.resin} />
      <mesh geometry={G.band} material={M.gold} />
      <mesh geometry={G.clip} material={M.gold} />
      <mesh geometry={G.end} material={M.resin} />
      <ShadeLayer build={(s) => s.floor("rect", [-0.02, -0.006, 0], 0.18, 0.02, 0, 0.5)} />
    </group>
  );
};
