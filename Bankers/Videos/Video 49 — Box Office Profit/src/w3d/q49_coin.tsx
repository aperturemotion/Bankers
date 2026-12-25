// @ts-nocheck
// ★★ FROZEN COPY for the LAST SCENE only (Timur 2026-12-25: "no matter what, we need to keep the last scene. It's awesome"). Never edit; the hook uses the a49_ files.
// ★ V49 builder A — THE PENNY (hook's last picture and the question's macro share it): 19.05 × 1.52 mm, raised rim, plain edge, copper with wear.
//   The relief is our own height field, modelled in scratchpad/a49_coinbake.py (no photo): reverse = union shield, ONE CENT on its scroll, E PLURIBUS UNUM,
//   UNITED STATES OF AMERICA; obverse = a low-relief bust, IN GOD WE TRUST, LIBERTY, 2025. Baked to normal, colour (dark recesses, rubbed high points,
//   fingerprints, scratches) and roughness maps in public/tex/a49_coin/. Units: 1 = one coin radius, so any scene can scale it.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { canvasTex, rnd } from "./kit";
import { own } from "./q49_kit";

const maps = (id) => ({ map: own(`tex/a49_coin/${id}_diff.jpg`, true), normalMap: own(`tex/a49_coin/${id}_nor.jpg`), roughnessMap: own(`tex/a49_coin/${id}_rough.jpg`) });
// the light the metal sees: a dark blue hall, one warm soft window of light from the upper left behind the lens, the pale screen far ahead
const _E = new WeakMap();
export const coinEnv = (gl) => {
  if (_E.has(gl)) return _E.get(gl);
  const s = new THREE.Scene(), m = (c, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }), add = (c, k, p, w, h) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m(c, k)); q.position.set(...p); q.lookAt(0, 0, 0); s.add(q); };
  s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.MeshBasicMaterial({ color: "#39405A", side: THREE.BackSide })));
  add("#FFE2BC", 11, [-6, 6.5, 7.5], 6.5, 4.4); add("#FFD2A6", 3.1, [-7, 1.6, 8], 7, 9); add("#FFC08A", 0.95, [1, 0.6, 10], 8, 8); add("#FFCDA0", 2.0, [8.4, 1.5, 6.4], 5, 8); add("#FFD9A8", 3.4, [7.5, 2.4, 5], 1.6, 5); add("#9CC4FF", 3.2, [0, 1.6, -11], 8, 4.6); add("#7FB0FF", 1.6, [-10, 1, -3], 2, 7); add("#5A3018", 0.9, [0, -7, 0], 14, 14); add("#FFF1DC", 5, [3, 9, -2], 3, 1.2);
  const p = new THREE.PMREMGenerator(gl), t = p.fromScene(s, 0.02).texture; p.dispose(); _E.set(gl, t); return t;
};
const T2 = 0.0798;   // half thickness / radius
let _G = null; const geos = () => (_G ??= (() => {
  const f = new THREE.CircleGeometry(0.944, 128), uv = f.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.5 + (uv.getX(i) - 0.5) * 0.944, 0.5 + (uv.getY(i) - 0.5) * 0.944);
  const pr = [[0.936, T2 - 0.016], [0.95, T2 - 0.004], [0.962, T2], [0.982, T2], [0.994, T2 - 0.004], [1, T2 - 0.014], [1, 0.02], [1, -0.02], [1, -T2 + 0.014], [0.994, -T2 + 0.004], [0.982, -T2], [0.962, -T2], [0.95, -T2 + 0.004], [0.936, -T2 + 0.016]].reverse().map(([x, y]) => new THREE.Vector2(x, y));
  const r = new THREE.LatheGeometry(pr, 160); r.rotateX(Math.PI / 2); return { f, r }; })());
const edgeTex = () => canvasTex("a49_coinedge", 2048, 64, (c, w, h) => { c.fillStyle = "#C27A50"; c.fillRect(0, 0, w, h); for (let i = 0; i < 46; i++) { const x = rnd(i * 3.7) * w, r = 40 + 130 * rnd(i * 5.3), g = c.createRadialGradient(x, h / 2, 0, x, h / 2, r); g.addColorStop(0, i % 3 ? "rgba(110,56,36,0.20)" : "rgba(255,196,150,0.16)"); g.addColorStop(1, "rgba(110,56,36,0)"); c.fillStyle = g; c.fillRect(x - r, 0, 2 * r, h); } for (let i = 0; i < 500; i++) { c.fillStyle = i % 2 ? "rgba(84,42,26,0.13)" : "rgba(255,210,170,0.10)"; c.fillRect(rnd(i * 3.1) * w, rnd(i * 5.1) * h, 4 + 30 * rnd(i * 9), 1); } });
let _mat = null;
export const coinMats = (gl) => { const env = coinEnv(gl); if (!_mat) { const mk = (o) => new THREE.MeshStandardMaterial({ metalness: 1, roughness: 1, envMapIntensity: 1.45, ...o }); const a = maps("rev"), b = maps("obv"); _mat = { a: mk({ ...a, normalScale: new THREE.Vector2(1, 1) }), b: mk({ ...b, normalScale: new THREE.Vector2(1, 1) }), e: mk({ map: edgeTex(), roughness: 0.3 }) }; } for (const m of Object.values(_mat)) m.envMap = env; return _mat; };
/** the penny, radius 1, lying in its own xy plane (reverse toward +z). ghost: the faint mirror image on polished wood */
export const Penny = ({ order = 3, ghost = 0 }) => {
  const gl = useThree((s) => s.gl), M = useMemo(() => { const m = coinMats(gl); if (!ghost) return m; const o = {}; for (const k in m) { o[k] = m[k].clone(); Object.assign(o[k], { transparent: true, opacity: ghost, depthTest: false, depthWrite: false, envMapIntensity: 0.7 }); o[k].envMap = m[k].envMap; } return o; }, [gl, ghost]), g = geos(), ud = ghost ? { noShadow: true } : undefined;
  return (<group>
    <mesh geometry={g.f} material={M.a} position={[0, 0, T2 - 0.015]} renderOrder={order} userData={ud} castShadow={!ghost} receiveShadow={!ghost} />
    <mesh geometry={g.f} material={M.b} position={[0, 0, -T2 + 0.015]} rotation={[0, Math.PI, 0]} renderOrder={order} userData={ud} castShadow={!ghost} receiveShadow={!ghost} />
    <mesh geometry={g.r} material={M.e} renderOrder={order} userData={ud} castShadow={!ghost} receiveShadow={!ghost} />
  </group>);
};
/** the penny standing on a surface: pose from coinPose (metres), `home` = the contact point's home, k = world units per metre */
export const poseMatrix = (p, home, k = 1, R = 0.009525, mirror = false) => {
  // the disc's plane leans by θ about a horizontal axis that turns with ψ; the rim rolls by φ in its own plane
  const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), p.psi).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), p.th)).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), p.phi));
  const m = new THREE.Matrix4().compose(new THREE.Vector3(home[0], home[1] + p.y * k, home[2]), q, new THREE.Vector3(R * k, R * k, R * k));
  if (!mirror) return m; const h = home[1]; return new THREE.Matrix4().set(1, 0, 0, 0, 0, -1, 0, 2 * h, 0, 0, 1, 0, 0, 0, 0, 1).multiply(m);
};
