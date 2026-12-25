// @ts-nocheck
// ★ V49 build 2, builder H — THE TWO ON THE RIGGERS' TOWER of the effects stage, moving: one drives the winch (a long lever that takes the wires in, the other hand on the desk's
//   faders), one follows the flight with the arm and calls it into a headset. Captured clips on the approved cast, 30 baked keys, one every three frames (scratchpad/h50_bake.ts;
//   handcheck passed on every key), blended per frame: the pose depends on the frame only.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { delayRender, continueRender, staticFile } from "remotion";
import { usePeople, workMat, built, bx, rbox, bar, tube, Lm, canvasTex, txt } from "./d49_kit";

let _C = null, _p = null;
const load = () => (_p ??= (async () => {
  const [J, buf] = await Promise.all([fetch(staticFile("h50_people/crew.json")).then((r) => r.json()), fetch(staticFile("h50_people/crew.bin")).then((r) => r.arrayBuffer())]), out = {};
  for (const [k, q] of Object.entries(J)) out[k] = { ...q, parts: q.parts.map((p) => { const n = p.n * 3 * q.keys, a = new Int16Array(buf, p.pos, n), b = new Int8Array(buf, p.nor, n), pos = new Float32Array(n), nor = new Float32Array(n); for (let i = 0; i < n; i++) { pos[i] = a[i] / 10000; nor[i] = b[i] / 127; } const A = (o, s) => new THREE.BufferAttribute(new Float32Array(buf, o, p.n * s), s);
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos.slice(0, p.n * 3), 3)); g.setAttribute("normal", new THREE.BufferAttribute(nor.slice(0, p.n * 3), 3)); g.setAttribute("uv", A(p.uv, 2)); g.setAttribute("aCls", A(p.cls, 1)); g.setAttribute("aRest", A(p.rest, 3)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(buf, p.idx, p.ni), 1)); return { kind: p.kind, n: p.n, g, pos, nor }; }) };
  return (_C = out);
})());
const useCrew = () => { const [ok, set] = useState(!!_C), advance = useThree((s) => s.advance); useEffect(() => { if (_C) return undefined; const h = delayRender("h50 crew", { timeoutInMilliseconds: 230000 }); load().then(() => { set(true); requestAnimationFrame(() => requestAnimationFrame(() => { try { advance(performance.now(), true); } catch (e) {} continueRender(h); })); }, (e) => { console.error("h50 crew", e); continueRender(h); }); return undefined; }, []); return ok ? _C : null; };

const mixA = (a, b, w) => a.map((v, i) => v + (b[i] - v) * w);
/** the headset: band, padded cups, a boom with its foam microphone on the left cheek (local to the head's bone, unturned) */
const headset = () => built((m) => { m.add("rubber", new THREE.TorusGeometry(0.099, 0.0085, 8, 28, Math.PI), Lm([0, 0.078, 0.004], [1, 1.16, 1]), "#101317", {}); for (const s of [-1, 1]) { m.sph("rubber", [s * 0.094, 0.072, 0.006], [0.021, 0.043, 0.037], "#15181D", { seg: 14 }); m.sph("alu", [s * 0.110, 0.072, 0.006], [0.009, 0.026, 0.022], "#7F8892", { seg: 12 }); } m.add("rubber", tube([[0.104, 0.055, 0.02], [0.100, 0.012, 0.07], [0.070, -0.012, 0.112], [0.034, -0.014, 0.128]], 0.0042, 20, 6), Lm([0, 0, 0]), "#15181D", {}); m.sph("rubber", [0.030, -0.014, 0.130], [0.015, 0.012, 0.012], "#0C0E11", { seg: 10 }); });
const Figure = ({ C, B, k, from, f, p, ry, s, dye, extra }) => {
  const o = useMemo(() => { const q = C[k], mats = Object.fromEntries(B[from].parts.map((e) => [e.kind, e.mat])), g = new THREE.Group(), hs = headset(); for (const e of q.parts) { const m = new THREE.Mesh(e.g, e.kind === "body" ? workMat(mats.body, dye) : mats[e.kind]); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; g.add(m); } g.add(hs); return { q, g, hs }; }, []);
  const u = Math.max(0, Math.min(o.q.keys - 1.0001, (f + 2) / 3)), a = Math.floor(u), w = u - a;
  for (const e of o.q.parts) { const P = e.g.attributes.position, N = e.g.attributes.normal, L = e.n * 3, x = a * L, y = x + L; for (let i = 0; i < L; i++) { P.array[i] = e.pos[x + i] + (e.pos[y + i] - e.pos[x + i]) * w; N.array[i] = e.nor[x + i] + (e.nor[y + i] - e.nor[x + i]) * w; } P.needsUpdate = N.needsUpdate = true; }
  const A = o.q.meta[a], D = o.q.meta[a + 1]; o.hs.position.fromArray(mixA(A.head, D.head, w)); o.hs.quaternion.fromArray(A.hq).slerp(new THREE.Quaternion().fromArray(D.hq), w);
  return <group position={p} rotation={[0, ry, 0]} scale={s}><primitive object={o.g} />{extra?.(A.a !== undefined ? A.a + (D.a - A.a) * w : 0)}</group>;
};
const deskT = () => canvasTex("h50_desk", 1024, 512, (c, w, h) => { c.fillStyle = "#2A313B"; c.fillRect(0, 0, w, h); c.strokeStyle = "#55606E"; c.lineWidth = 4; c.strokeRect(14, 14, w - 28, h - 28); for (let i = 0; i < 9; i++) { const x = 90 + i * 74; c.fillStyle = "#11151A"; c.fillRect(x - 5, 120, 10, 260); c.fillStyle = "#8B96A3"; for (let j = 0; j < 9; j++) c.fillRect(x + 12, 124 + j * 31, 12, 3); } txt(c, "WIRE WINCH", 330, 84, 54, { w: 800, color: "#E8EDF3" }); txt(c, "UP", 860, 120, 44, { w: 800, color: "#7FE09A" }); txt(c, "DOWN", 860, 430, 44, { w: 800, color: "#F2B45A" }); });
/** the winch desk (in the driver's own frame: they stand at 0, facing +z): cabinet, sloped top with faders, lamps, a pivot box with the long lever, the drum behind */
const Desk = ({ a, slide }) => {
  const o = useMemo(() => {
    const g = built((m) => { rbox(m, "iron", [0.13, 0.46, 0.50], [0.52, 0.92, 0.34], "#39434F", { rad: 0.015 }); for (const y of [0.2, 0.45, 0.70]) bx(m, "iron", [0.13, y, 0.676], [0.44, 0.16, 0.012], "#2C343E"); for (const y of [0.2, 0.45, 0.70]) for (let i = 0; i < 5; i++) bx(m, "rubber", [0.13, y - 0.05 + i * 0.025, 0.684], [0.32, 0.007, 0.006], "#0E1115"); bx(m, "iron", [0.13, 0.94, 0.45], [0.56, 0.04, 0.44], "#4A5563"); bar(m, "alu", [-0.13, 0.95, 0.70], [0.39, 0.95, 0.70], 0.012, "#C9D0D8");
      for (let i = 0; i < 6; i++) m.sph("lamp", [-0.09 + i * 0.05, 0.985, 0.63], [0.010, 0.008, 0.010], ["#6BE08C", "#6BE08C", "#F2B45A", "#6BE08C", "#E8553F", "#6BE08C"][i], { seg: 8 });
      rbox(m, "iron", [-0.215, 0.33, 0.345], [0.20, 0.66, 0.26], "#C98F1E", { rad: 0.015 }); m.add("iron", new THREE.CylinderGeometry(0.05, 0.05, 0.24, 20), Lm([-0.215, 0.66, 0.345], [1, 1, 1], [0, 0, Math.PI / 2]), "#2A3038", {}); for (let i = 0; i < 7; i++) { const t = -0.5 + i * 0.167; bx(m, "alu", [-0.104, 0.66 + 0.075 * Math.cos(t), 0.345 + 0.075 * Math.sin(t)], [0.006, 0.022, 0.008], "#D5DBE3", { r: [t, 0, 0] }); }
      m.add("galv", new THREE.CylinderGeometry(0.15, 0.15, 0.30, 28), Lm([0.13, 0.17, 0.90], [1, 1, 1], [0, 0, Math.PI / 2]), "#9AA4AF", {}); for (const x of [-0.03, 0.29]) m.add("iron", new THREE.CylinderGeometry(0.19, 0.19, 0.02, 28), Lm([x, 0.19, 0.90], [1, 1, 1], [0, 0, Math.PI / 2]), "#2B323C", {}); });
    const top = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.38), new THREE.MeshStandardMaterial({ map: deskT(), roughness: 0.5 })); top.rotation.x = -Math.PI / 2; top.rotation.z = Math.PI; top.position.set(0.13, 0.9625, 0.45); g.add(top);
    const lev = built((m) => { bar(m, "alu", [0, 0, 0], [0, 0.56, 0], 0.0105, "#D5DBE3", 14); bar(m, "rubber", [0, 0.42, 0], [0, 0.62, 0], 0.0135, "#B9333A", 18); m.sph("rubber", [0, 0.625, 0], [0.018, 0.016, 0.018], "#B9333A", { seg: 14 }); }); return { g, lev };
  }, []);
  return <><primitive object={o.g} /><primitive object={o.lev} position={[-0.215, 0.66, 0.345]} rotation={[(a * Math.PI) / 180, 0, 0]} /></>;
};
/** f = frames from the scene's cut; y = the deck */
export const TowerCrew = ({ f, y }) => {
  const B = usePeople(), C = useCrew(); if (!B || !C) return null;
  return <group><Figure C={C} B={B} k="winch" from="crewA" f={f} p={[-4.36, y + 0.004, -11.28]} ry={Math.PI / 2 - 0.10} s={1.02} dye={{ top: "#C96A2B", legs: "#30363F" }} extra={(a) => <Desk a={a} />} />
    <Figure C={C} B={B} k="caller" from="crewB" f={f} p={[-3.11, y + 0.004, -11.18]} ry={Math.PI / 2 - 0.30} s={1.0} dye={{ top: "#2F6FA8", legs: "#2B3038" }} /></group>;
};
