// @ts-nocheck
// ★ V40 builder A — THE MUSEUM VITRINE (hook): the founding contract (p_props ContractPages, its real typed pages, fan 0.3) lying on navy
//   velvet in a black-lacquer and walnut display case with brass trim, under a glass hood (thin glass panes in a brass frame, a white fresnel
//   rim on the glass), a brass plaque in plain type PARTNERSHIP AGREEMENT · APRIL 1, 1976. On "10%" Wayne's row on page 1
//   (RONALD G. WAYNE … 10%, OWN_ROWS_UV.wayne) lights with a soft Bankers-blue glow.
//   Local frame: the case's foot centre on the floor, facing +z. No coplanar faces: parts overlap volumes or keep ≥ 5 mm apart.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, clamp01 } from "./kit";
import { BODY } from "./fonts3d";
import { ContractPages, LETTER, OWN_ROWS_UV } from "./p_props";
import { Shade } from "./a_shade";

export const VIT = { w: 0.86, d: 0.62, h: 0.9, hood: { w: 0.78, d: 0.54, h: 0.24 }, fan: 0.3, pagesX: -0.045, pagesZ: 0.0 };
export const DECK_Y = VIT.h + 0.004;            // the velvet's top
export const PAGES_Y = DECK_Y + 0.0012;         // the contract's group origin
export const HOOD_Y0 = VIT.h + 0.002;
export const HOOD_TOP = HOOD_Y0 + VIT.hood.h + 0.007;
/** a point on page 1 (u, v from its top-left, 0..1) → local (page 1 = the contract group's origin page) */
export const page1Pt = (u, v, dy = 0) => [VIT.pagesX + (u - 0.5) * LETTER.w, PAGES_Y + 0.0037 + dy, VIT.pagesZ + (v - 0.5) * LETTER.h];

const walnutTex = () => canvasTex("a_v_walnut", 512, 512, (c, w, h) => {
  c.fillStyle = "#4E321F"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 240; i++) { const y = rnd(i) * h; c.fillStyle = `rgba(${rnd(i + 2) < 0.5 ? "25,12,6" : "120,82,52"},${0.12 + rnd(i + 3) * 0.2})`; c.beginPath(); c.moveTo(0, y);
    for (let x = 0; x <= w; x += 32) c.lineTo(x, y + 5 * Math.sin(x / 60 + i)); c.lineTo(w, y + 1.5 + rnd(i) * 2); c.lineTo(0, y + 2); c.fill(); }
});
const velvetTex = () => canvasTex("a_v_velvet", 256, 256, (c, w, h) => {
  c.fillStyle = "#0E1D3A"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "90,120,180"},${0.05 + rnd(i + 1) * 0.08})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 1, 1); }
});
const plaqueTex = () => canvasTex("a_v_plaque", 2048, 256, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#E0C078"); g.addColorStop(0.5, "#BE9444"); g.addColorStop(1, "#9A7432");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(255,240,200,${rnd(i) * 0.1})`; c.fillRect(rnd(i + 3) * w, rnd(i + 4) * h, 10 + rnd(i + 5) * 60, 1); }
  c.strokeStyle = "rgba(70,45,10,0.55)"; c.lineWidth = 6; c.strokeRect(14, 14, w - 28, h - 28);
  c.textAlign = "center"; c.textBaseline = "middle"; c.font = `700 104px ${BODY}`; if ("letterSpacing" in c) c.letterSpacing = "14px";
  c.fillStyle = "rgba(255,245,215,0.5)"; c.fillText("PARTNERSHIP AGREEMENT · APRIL 1, 1976", w / 2 + 3, h / 2 + 7);
  c.fillStyle = "#2A1C08"; c.fillText("PARTNERSHIP AGREEMENT · APRIL 1, 1976", w / 2, h / 2 + 4);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
});
const glowRowTex = () => canvasTex("a_v_rowglow", 512, 64, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  const g = c.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.6, "rgba(255,255,255,0.55)"); g.addColorStop(1, "rgba(255,255,255,0)");
  c.save(); c.scale(1, h / w * 4); c.fillStyle = g; c.fillRect(0, 0, w, w / 4 * (w / h)); c.restore();
  const v = c.createLinearGradient(0, 0, 0, h); v.addColorStop(0, "rgba(0,0,0,1)"); v.addColorStop(0.5, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,1)");
  c.globalCompositeOperation = "destination-out"; c.fillStyle = v; c.globalAlpha = 0.85; c.fillRect(0, 0, w, h); c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
});
const rimShader = () => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  uniforms: { k: { value: 0.32 }, col: { value: new THREE.Color("#E6F1FF") } },
  vertexShader: "varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
  fragmentShader: "uniform float k;\nuniform vec3 col;\nvarying vec3 vN;\nvarying vec3 vV;\nvoid main(){\n float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.6);\n gl_FragColor = vec4(col * f * k, 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"
});
let VM = null;
const vitMats = () => {
  if (VM) return VM;
  const wt = walnutTex(); wt.wrapS = wt.wrapT = THREE.RepeatWrapping;
  const vt = velvetTex(); vt.wrapS = vt.wrapT = THREE.RepeatWrapping; vt.repeat.set(3, 2);
  VM = {
    lacquer: new THREE.MeshStandardMaterial({ color: "#0B0E14", roughness: 0.16, metalness: 0.2, envMapIntensity: 1.2 }),
    walnut: new THREE.MeshStandardMaterial({ map: wt, roughness: 0.35, envMapIntensity: 0.8 }),
    brass: new THREE.MeshStandardMaterial({ color: "#C9A24E", roughness: 0.25, metalness: 0.92, envMapIntensity: 1.2 }),
    velvet: new THREE.MeshStandardMaterial({ map: vt, roughness: 0.95, envMapIntensity: 0.2 }),
    glass: new THREE.MeshStandardMaterial({ color: "#D6E8FF", transparent: true, opacity: 0.05, roughness: 0.02, metalness: 0.1, envMapIntensity: 0.7, depthWrite: false, side: THREE.DoubleSide }),
    rim: rimShader(),
    plaque: new THREE.MeshStandardMaterial({ map: plaqueTex(), roughness: 0.3, metalness: 0.75 }),
    rowGlow: new THREE.MeshBasicMaterial({ map: glowRowTex(), color: "#4D8ED9", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }),
    rowTint: new THREE.MeshBasicMaterial({ map: glowRowTex(), color: "#2F74D0", transparent: true, opacity: 0, depthWrite: false, toneMapped: false }),
  };
  return VM;
};
const panesGeo = () => {
  const { w, d, h } = VIT.hood, y0 = HOOD_Y0;
  const P = [];
  const add = (g, x, y, z, ry = 0, rx = 0) => { g.rotateX(rx); g.rotateY(ry); g.translate(x, y, z); P.push(g); };
  add(new THREE.PlaneGeometry(w, h), 0, y0 + h / 2, d / 2);
  add(new THREE.PlaneGeometry(w, h), 0, y0 + h / 2, -d / 2, Math.PI);
  add(new THREE.PlaneGeometry(d, h), w / 2, y0 + h / 2, 0, Math.PI / 2);
  add(new THREE.PlaneGeometry(d, h), -w / 2, y0 + h / 2, 0, -Math.PI / 2);
  add(new THREE.PlaneGeometry(w, d), 0, y0 + h, 0, 0, -Math.PI / 2);
  return P;
};
/** <Vitrine rowGlow={0..1} /> */
export const Vitrine = ({ rowGlow = 0, position = [0, 0, 0] }) => {
  const M = vitMats();
  M.rowGlow.opacity = 0.38 * clamp01(rowGlow); M.rowTint.opacity = 0.34 * clamp01(rowGlow);
  const panes = useMemo(panesGeo, []);
  const { w, d, h } = VIT, H = VIT.hood, y0 = HOOD_Y0;
  // the hood's brass frame: 12 edges (vertical posts at the corners, rails top and bottom), each a slim square bar
  const frame = useMemo(() => {
    const out = [], t = 0.014;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) out.push({ p: [sx * H.w / 2, y0 + H.h / 2, sz * H.d / 2], s: [t, H.h + t, t] });
    for (const y of [y0 + 0.004, y0 + H.h]) { for (const sz of [-1, 1]) out.push({ p: [0, y, sz * H.d / 2], s: [H.w - t, t * 0.98, t * 0.98] }); for (const sx of [-1, 1]) out.push({ p: [sx * H.w / 2, y, 0], s: [t * 0.97, t * 0.97, H.d - t] }); }
    return out;
  }, []);
  const shade = useMemo(() => { const s = new Shade(); s.floor("rect", [0, 0.0009, 0.02], w + 0.18, d + 0.18, 0, 0.6); return s.meshes(); }, []);
  const glowP = page1Pt((OWN_ROWS_UV.x0 + OWN_ROWS_UV.x1) / 2, OWN_ROWS_UV.wayne + 0.008, 0.0012);   // (centred on the row's letters, just under the measured baseline value)
  return (
    <group position={position}>
      {shade.map((m, i) => <primitive key={i} object={m} />)}
      {/* the cabinet: a recessed black kick, the lacquered body, a brass band, the walnut top frame with its inset velvet deck */}
      <mesh position={[0, 0.03, 0]} material={M.lacquer}><boxGeometry args={[w - 0.06, 0.07, d - 0.06]} /></mesh>
      <mesh position={[0, (0.055 + h - 0.04) / 2, 0]} material={M.lacquer}><boxGeometry args={[w, h - 0.04 - 0.055, d]} /></mesh>
      <mesh position={[0, h - 0.069, 0]} material={M.brass}><boxGeometry args={[w + 0.012, 0.022, d + 0.012]} /></mesh>
      <mesh position={[0, h - 0.025, 0]} material={M.walnut}><boxGeometry args={[w + 0.03, 0.05, d + 0.03]} /></mesh>
      <mesh position={[0, h + 0.002 - 0.004, 0]} material={M.velvet}><boxGeometry args={[H.w - 0.02, 0.012, H.d - 0.02]} /></mesh>
      <mesh position={[0, 0.075, 0]} material={M.brass}><boxGeometry args={[w + 0.008, 0.016, d + 0.008]} /></mesh>
      {/* the plaque on the cabinet's front, tilted back a little */}
      <group position={[0, h - 0.17, d / 2 + 0.012]} rotation-x={-0.12}>
        <mesh material={M.plaque}><boxGeometry args={[0.62, 0.078, 0.008]} /></mesh>
        {[-1, 1].map((s) => <mesh key={s} position={[s * 0.29, 0, 0.006]} rotation-x={Math.PI / 2} material={M.brass}><cylinderGeometry args={[0.006, 0.006, 0.006, 10]} /></mesh>)}
      </group>
      {/* the contract on the velvet */}
      <ContractPages fan={VIT.fan} position={[VIT.pagesX, PAGES_Y, VIT.pagesZ]} />
      {/* Wayne's row lighting on page 1 */}
      {rowGlow > 0.002 && <>
        <mesh position={glowP} rotation-x={-Math.PI / 2} material={M.rowTint} renderOrder={3} userData={{ noShadow: true }}><planeGeometry args={[(OWN_ROWS_UV.x1 - OWN_ROWS_UV.x0) * LETTER.w * 1.12, 0.016]} /></mesh>
        <mesh position={[glowP[0], glowP[1] + 0.0006, glowP[2]]} rotation-x={-Math.PI / 2} material={M.rowGlow} renderOrder={4} userData={{ noShadow: true }}><planeGeometry args={[(OWN_ROWS_UV.x1 - OWN_ROWS_UV.x0) * LETTER.w * 1.25, 0.024]} /></mesh>
      </>}
      {/* the glass hood and its brass frame; the glass carries a white fresnel rim */}
      {frame.map((e, i) => <mesh key={i} position={e.p} scale={e.s} material={M.brass}><boxGeometry args={[1, 1, 1]} /></mesh>)}
      {panes.map((g, i) => <mesh key={"g" + i} geometry={g} material={M.glass} renderOrder={4} userData={{ noShadow: true }} />)}
      {panes.map((g, i) => <mesh key={"r" + i} geometry={g} material={M.rim} renderOrder={5} userData={{ noShadow: true }} />)}
    </group>
  );
};
