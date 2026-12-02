// @ts-nocheck
// ★ V40 rev 1 builder C — THE LOS ALTOS STREET round the garage (Timur: "make up a background … where it should have been located … not
//   just a blue plain screen"). The Jobs family garage was in Los Altos, California: 1950s single-storey ranch houses on a suburban
//   street. Neighbouring ranch houses (both sides and across the street) with lit windows, driveways and lawns; mature oaks and pines
//   behind the roofs; cobra-head street lamps on wooden poles with their pools of light; parked mid-1970s sedans; power lines along the
//   street; and the Santa Cruz Mountains' ridge as a dark silhouette in the blue fog behind (drawn past the fog, like the sky).
//   Local coordinates of the garage set: the garage door faces +z; the street runs along x at z 11.5–21.5.
import React, { useMemo } from "react";
import * as THREE from "three";
import { rnd, canvasTex, FOG } from "./kit";
import { Mesher, townMats, winRect } from "./town_parts";

const SIDING = ["#6E829E", "#7A8AA0", "#8494A8", "#687C96", "#8A8678", "#7E8E84"];
const ROOFS = ["#FFFFFF", "#D8DDE4", "#C8CDD4"];
/** a 1950s ranch house: low walls, a shallow gable roof along its width, an attached garage, lit windows, a door, shrubs */
const ranch = (m, x, z, w, face, seed, drv = 7.2) => {
  const s = (k) => rnd(seed * 31 + k * 7);
  const d = 9, H = 2.55, col = SIDING[Math.floor(s(1) * SIDING.length)];
  m.push([x, 0, z], face < 0 ? Math.PI : 0);   // local: front at +z/2 of the house body, facing +z (rotated for houses across)
  m.box("siding", [0, H / 2, 0], [w, H, d], col, { metric: true });
  const rise = 1.2, hw = d / 2 + 0.6, ang = Math.atan2(rise, hw), L = Math.hypot(rise, hw);
  for (const sd of [-1, 1]) m.box("shingle", [0, H + rise / 2 + 0.05, sd * hw / 2], [w + 1.0, 0.09, L], ROOFS[seed % 3], { metric: true, r: [sd * ang, 0, 0] });
  for (const sd of [-1, 1]) m.tri("siding", [sd * w / 2 + sd * 0.001, H, -d / 2], [sd * w / 2 + sd * 0.001, H, d / 2], [sd * w / 2 + sd * 0.001, H + rise, 0], col);
  // the attached garage door (closed) at one end, its drive
  const gx = (s(2) < 0.5 ? -1 : 1) * (w / 2 - 1.8);
  m.box("paint", [gx, 1.05, d / 2 + 0.03], [2.8, 2.1, 0.04], "#C9CED6");
  for (let k = 1; k < 4; k++) m.box("paint", [gx, k * 0.52, d / 2 + 0.055], [2.8, 0.02, 0.01], "#9AA2AE");
  m.box("drive", [gx, -0.04, d / 2 + drv / 2], [3.2, 0.1, drv], "#E8E8E8", { metric: true });
  // lit windows (two panes each) and the front door with its porch light
  const wins = [[-w / 2 + 1.6, 0], [gx > 0 ? -0.4 : 0.8, 1]];
  for (const [wx, k] of wins) { const cell = winRect(Math.floor(s(3 + k) * 8), s(5 + k) < 0.7 ? 0 : 1); for (const o of [-0.36, 0.36]) m.quad("win", [wx + o, 1.45, d / 2 + 0.005], 0.7, 1.15, "#FFFFFF", cell); m.box("trim", [wx, 0.84, d / 2 + 0.06], [1.6, 0.06, 0.12], "#D6DAE0"); }
  const dx = gx > 0 ? -2.4 : 2.6;
  m.quad("win", [dx, 1.03, d / 2 + 0.005], 0.95, 2.05, "#FFFFFF", winRect(Math.floor(s(7) * 4), 3));
  m.sph("bulb", [dx + 0.68, 1.9, d / 2 + 0.08], 0.05, "#FFE6BE", { seg: 8 }); m.glow([dx + 0.68, 1.9, d / 2 + 0.14], "#FFD49A", 0.8);
  for (let k = 0; k < 5; k++) { const sx = -w / 2 + 0.8 + k * (w - 1.6) / 4; if (Math.abs(sx - gx) < 1.8 || Math.abs(sx - dx) < 0.7) continue; m.ico("plant", [sx, 0.35, d / 2 + 0.5], [0.55, 0.45, 0.45], ["#1E3C3C", "#24443F", "#1A3438"][k % 3]); }
  m.pop();
};
/** a mature valley oak: a trunk and a broad, lumpy crown */
const oak = (m, x, z, h, seed) => {
  m.cyl("trunk", [x, h * 0.25, z], 0.28, h * 0.5, "#3A3028", { seg: 8 });
  for (let k = 0; k < 9; k++) { const a = rnd(seed + k) * 6.28, r = h * 0.28 * rnd(seed + k * 3); m.sph("leaf", [x + Math.cos(a) * r, h * (0.62 + rnd(seed + k * 5) * 0.28), z + Math.sin(a) * r], [h * (0.2 + rnd(seed + k * 7) * 0.12), h * (0.15 + rnd(seed + k * 9) * 0.08), h * (0.2 + rnd(seed + k * 11) * 0.12)], ["#13292A", "#173030", "#10242A"][k % 3]); }
};
/** a tall pine: a trunk and stacked cones */
const pine = (m, x, z, h, seed) => {
  m.cyl("trunk", [x, h * 0.3, z], 0.18, h * 0.6, "#3A3028", { seg: 6 });
  for (let k = 0; k < 5; k++) { const t = k / 5, r = h * (0.22 - t * 0.16); m.cyl("leaf", [x, h * (0.3 + t * 0.6), z], r, h * 0.28, ["#0F2428", "#132A2C"][k % 2], { rt: 0.05, rb: 1, seg: 9 }); }
};
/** a mid-1970s sedan, parked: body, greenhouse with dark glass, chrome bumpers, wheels with hubcaps, tail/head lamps */
const sedan = (m, x, z, ry, col) => {
  m.push([x, 0, z], ry);
  m.box("car", [0, 0.58, 0], [1.9, 0.56, 5.0], col);
  m.box("car", [0, 0.98, -0.2], [1.72, 0.44, 2.4], col);
  for (const sd of [-1, 1]) m.box("glass", [sd * 0.865, 0.99, -0.2], [0.01, 0.34, 2.2], "#2A3442");
  m.box("glass", [0, 0.99, 1.0], [1.6, 0.36, 0.06], "#2A3442", { r: [-0.5, 0, 0] }); m.box("glass", [0, 0.99, -1.4], [1.6, 0.36, 0.06], "#2A3442", { r: [0.5, 0, 0] });
  for (const sz of [-1, 1]) { m.box("chrome", [0, 0.42, sz * 2.53], [1.94, 0.12, 0.08], "#FFFFFF"); for (const sx of [-1, 1]) { m.cyl("tyre", [sx * 0.86, 0.33, sz * 1.5], 0.33, 0.22, "#15171B", { r: [0, 0, Math.PI / 2], seg: 16 }); m.cyl("chrome", [sx * 0.975, 0.33, sz * 1.5], 0.2, 0.01, "#FFFFFF", { r: [0, 0, Math.PI / 2], seg: 16 }); } }
  for (const sx of [-1, 1]) { m.box("taillamp", [sx * 0.72, 0.66, -2.505], [0.36, 0.12, 0.02], "#B02828"); m.box("chrome", [sx * 0.66, 0.66, 2.505], [0.36, 0.14, 0.02], "#DDE3EA"); }
  m.pop();
};
const streetLamp = (m, x, z, armDir = -1) => {
  m.cyl("trunk", [x, 3.8, z], 0.12, 7.6, "#4A3C30", { seg: 8 });
  m.box("metal", [x, 7.2, z + armDir * 0.9], [0.08, 0.08, 1.8], "#3A424E");
  m.box("metal", [x, 7.12, z + armDir * 1.9], [0.32, 0.16, 0.6], "#5A6270");
  m.box("lampglass", [x, 7.03, z + armDir * 1.9], [0.26, 0.02, 0.5], "#FFFFFF");
  m.glow([x, 6.95, z + armDir * 1.9], "#FFC48A", 2.2);
};
const buildStreet = (m) => {
  // more lawn and drive plates beyond the first block, the far sidewalk
  m.box("lawnX", [0, -0.08, 34], [120, 0.1, 24], "#FFFFFF", { metric: true });
  m.box("lawnX", [-42, -0.07, 0], [44, 0.1, 22.8], "#FFFFFF", { metric: true });
  m.box("lawnX", [44, -0.07, 0], [46, 0.1, 22.8], "#FFFFFF", { metric: true });
  m.box("drive", [0, -0.03, 21.75], [120, 0.14, 0.5], "#D8D8D8", { metric: true });
  // our side of the street: the neighbours left and right
  ranch(m, 13.5, -0.5, 13, 1, 3); ranch(m, 29, -0.5, 14, 1, 7); ranch(m, -24.5, -0.2, 13, 1, 11); ranch(m, -40, -0.5, 14, 1, 13);
  // across the street (facing −z)
  ranch(m, -16, 30.5, 14, -1, 17, 4.2); ranch(m, 0, 30.5, 13, -1, 19, 4.2); ranch(m, 15.5, 30.5, 14, -1, 23, 4.2); ranch(m, 31, 30.5, 13, -1, 29, 4.2);
  // trees: oaks and pines behind the roofs (their tops are the silhouettes as the camera rises), oaks on the lawns
  const back = [[-8, -10, 10, "o"], [4, -12, 12, "p"], [-1, -9, 9, "o"], [10, -11, 10, "o"], [18, -9, 12, "p"], [-16, -11, 11, "p"], [24, -12, 10, "o"], [-30, -10, 10, "o"], [34, -10, 12, "p"], [-4, -16, 12, "p"], [14, -17, 10, "o"], [-22, -16, 10, "o"]];
  back.forEach(([x, z, h, k], i) => (k === "o" ? oak : pine)(m, x, z, h, i * 13 + 5));
  [[-20, 7.0, 8, "o"], [-8, 38, 11, "o"], [8, 39, 13, "p"], [24, 38, 10, "o"], [-26, 38, 12, "p"]].forEach(([x, z, h, k], i) => (k === "o" ? oak : pine)(m, x, z, h, i * 17 + 3));
  // street lamps (both sides), power poles and their lines along our side
  for (const x of [-30, 10, 50]) streetLamp(m, x, 11.9, 1);
  for (const x of [-10, 30]) streetLamp(m, x, 22.2, -1);
  const poles = [-45, -15, 15, 45];
  for (const x of poles) { m.cyl("trunk", [x, 4.6, 12.4], 0.14, 9.2, "#4A3C30", { seg: 8 }); m.box("trunk", [x, 8.7, 12.4], [0.12, 0.12, 2.0], "#4A3C30"); for (const o of [-0.8, 0, 0.8]) m.cyl("metal", [x, 8.82, 12.4 + o], 0.04, 0.14, "#C8CDD4", { seg: 6 }); }
  for (let i = 0; i < poles.length - 1; i++) for (const o of [-0.8, 0, 0.8]) {
    const N = 8; for (let k = 0; k < N; k++) { const x0 = poles[i] + (k / N) * 30, x1 = poles[i] + ((k + 1) / N) * 30, sag = (t) => 8.9 - 0.9 * Math.sin(Math.PI * t), y0 = sag(k / N), y1 = sag((k + 1) / N);
      const a = new THREE.Vector3(x0, y0, 12.4 + o), b = new THREE.Vector3(x1, y1, 12.4 + o), mid = a.clone().add(b).multiplyScalar(0.5), dv = b.clone().sub(a);
      m.add("wire", new THREE.CylinderGeometry(0.012, 0.012, 1, 4), new THREE.Matrix4().compose(mid, new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dv.clone().normalize()), new THREE.Vector3(1, dv.length(), 1)), "#1A1E26"); }
  }
  // parked cars: two at the kerb, one in a drive across
  sedan(m, -7, 13.4, Math.PI / 2, "#5A6E8A"); sedan(m, 20, 13.3, Math.PI / 2, "#7A5A4A"); sedan(m, 2.4, 26.5, 0.02, "#C8C2B0");
};
let MATS = null;
const stMats = () => {
  if (MATS) return MATS;
  const T = townMats(), S = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
  const lawn = canvasTex("c40_lawnX", 512, 512, (c, w, h) => { c.fillStyle = "#1E3A36"; c.fillRect(0, 0, w, h); for (let i = 0; i < 30000; i++) { const v = rnd(i + 9); c.fillStyle = v < 0.5 ? `rgba(10,24,24,${0.2 + rnd(i + 1) * 0.3})` : `rgba(80,120,110,${0.1 + rnd(i + 1) * 0.2})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1.5, 3 + rnd(i + 4) * 4); } });
  lawn.wrapS = lawn.wrapT = THREE.RepeatWrapping; lawn.repeat.set(0.5, 0.5);
  const drive = canvasTex("c40_driveX", 512, 512, (c, w, h) => { c.fillStyle = "#8C949F"; c.fillRect(0, 0, w, h); for (let i = 0; i < 12000; i++) { const g = rnd(i + 7) * 40 - 20; c.fillStyle = `rgba(${g > 0 ? "255,255,255" : "0,0,0"},${Math.abs(g) / 230})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 3, 2); } c.fillStyle = "rgba(20,26,36,0.55)"; c.fillRect(0, 0, w, 3); });
  drive.wrapS = drive.wrapT = THREE.RepeatWrapping; drive.repeat.set(0.5, 0.5);
  MATS = {
    siding: T.siding, shingle: T.shingle, trim: T.trim, win: T.win, metal: T.metal, bulb: T.bulb, plant: T.plant, paint: S({ roughness: 0.55 }),
    lawnX: S({ map: lawn, roughness: 0.95 }), drive: S({ map: drive, roughness: 0.85 }),
    trunk: S({ roughness: 0.9 }), leaf: S({ roughness: 0.95 }),
    car: S({ roughness: 0.32, metalness: 0.35 }), glass: S({ roughness: 0.08, metalness: 0.6 }), chrome: S({ roughness: 0.2, metalness: 0.95 }), tyre: S({ roughness: 0.8 }),
    taillamp: S({ roughness: 0.3, emissive: new THREE.Color("#5A0A0A") }), wire: S({ roughness: 0.6 }),
    lampglass: new THREE.MeshBasicMaterial({ color: "#FFE2B8", vertexColors: true, toneMapped: false }),
  };
  return MATS;
};
// the pools of light under the street lamps (additive decals on the asphalt / sidewalk)
const poolTex = () => canvasTex("c40_pool", 256, 256, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(255,255,255,0.9)"); g.addColorStop(0.4, "rgba(255,255,255,0.35)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
const Pools = () => {
  const t = useMemo(poolTex, []);
  const P = [[-30, 13.8], [10, 13.8], [50, 13.8], [-10, 20.3], [30, 20.3]];
  return <>{P.map(([x, z], i) => <mesh key={i} position={[x, 0.03, z]} rotation={[-Math.PI / 2, 0, 0]} userData={{ noShadow: true }} renderOrder={3}><planeGeometry args={[9, 9]} /><meshBasicMaterial map={t} color="#8A6A40" transparent opacity={0.5} blending={THREE.AdditiveBlending} depthWrite={false} polygonOffset polygonOffsetFactor={-3} /></mesh>)}</>;
};
// the Santa Cruz Mountains: a ridge silhouette far behind the houses, drawn past the fog (a shade darker than the fog's blue)
const Ridge = () => {
  const geo = useMemo(() => {
    const pts = [], N = 120, R = 190;
    for (let i = 0; i <= N; i++) { const a = -1.25 + (2.5 * i) / N, x = Math.sin(a) * R, z = -Math.cos(a) * R + 10;
      const hgt = 20 + 7 * Math.sin(i * 0.11 + 1) + 4 * Math.sin(i * 0.29 + 0.4) + 1.2 * Math.sin(i * 0.9) + 8 * Math.exp(-(((i - 52) / 22) ** 2));   // rounded Coast Range ridges, not alps
      pts.push([x, hgt, z]); }
    const pos = [], col = [], idx = [];
    const top = new THREE.Color("#04122C"), bot = new THREE.Color(FOG.color);
    pts.forEach(([x, y, z], i) => { pos.push(x, y, z, x, y * 0.35, z); col.push(top.r, top.g, top.b, bot.r, bot.g, bot.b); if (i) { const b = (i - 1) * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } });
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); return g;
  }, []);
  return <mesh geometry={geo} userData={{ noShadow: true }}><meshBasicMaterial vertexColors fog={false} toneMapped={false} side={THREE.DoubleSide} /></mesh>;
};
export const RidgeLayer = Ridge;
/** <LosAltosStreet /> — the neighbourhood (merged), the lamps' pools; the ridge is drawn inside the set's LocalSky group */
export const LosAltosStreet = () => {
  const grp = useMemo(() => { const m = new Mesher(); buildStreet(m); return m.build(stMats()); }, []);
  return <><primitive object={grp} /><Pools /></>;
};
