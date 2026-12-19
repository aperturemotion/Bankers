// @ts-nocheck
// ★ V46 story rebuild, builder V — THREE REAL HQ SIGNS AT NIGHT (station FAIR, one hard cut per name). Only the sign and its real place:
//   · AmazonSet: a dark slate monument sign with the "amazon" wordmark and its orange smile, on a paved plaza; behind it, glowing in the
//     blue fog, the Spheres (Amazon's three glass domes in Seattle, their five-sided steel lattice, the plants lit inside);
//   · MetaSet: the big white sign with the blue infinity mark on its concrete base, on the lawn at 1 Hacker Way, the low office blocks behind;
//   · GoogleSet: the white Googleplex sign with the six-colour wordmark on its plinth, on the lawn, the office building behind.
//   Each sign faces +z, its base on y 0, centred on x 0; two ground uplights wash it (the practicals of a real sign at night). No figures.
import React, { useMemo } from "react";
import * as THREE from "three";
import { bevelBox } from "./mx";
import { canvasTex, rnd } from "./kit";
import { ENV_MATS } from "./v46_cash";
import { amazonSign, metaSign, googleSign, spheresTex, officeTex, asphaltTex } from "./v46_tex2";

const grassTex = () => canvasTex("v46h_grass", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#14301F"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 90000; i++) { const k = rnd(i * 1.3 + 2); c.fillStyle = k < 0.5 ? `rgba(6,18,10,${0.3 + rnd(i + 3) * 0.5})` : `rgba(70,120,80,${0.1 + rnd(i + 5) * 0.3})`; c.fillRect(rnd(i + 7) * w, rnd(i * 3 + 1) * h, 1.5, 3 + rnd(i) * 3); }
});
const paverTex = () => canvasTex("v46h_paver", 1024, 1024, (c, w, h) => {
  c.fillStyle = "#3A4452"; c.fillRect(0, 0, w, h);
  const n = 8, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const k = rnd(i * 17 + j * 5); c.fillStyle = `hsl(215, 12%, ${22 + k * 6}%)`; c.fillRect(i * s + 3, j * s + 3, s - 6, s - 6); }
  for (let i = 0; i < 40000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "0,0,0" : "200,210,225"},${rnd(i + 1) * 0.12})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
});
const rep = (t, rx, ry) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(rx, ry); c.needsUpdate = true; return c; };
let MM = null;
const mats = () => {
  if (MM) return MM;
  const face = (t) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.42, metalness: 0.05, envMapIntensity: 0.35 });
  MM = {
    amz: face(amazonSign()), meta: face(metaSign()), goo: face(googleSign()),
    gooDim: null,
    slate: new THREE.MeshStandardMaterial({ color: "#18212D", roughness: 0.38, metalness: 0.2, envMapIntensity: 0.4 }),
    white: new THREE.MeshStandardMaterial({ color: "#E8ECF2", roughness: 0.4, metalness: 0.05, envMapIntensity: 0.35 }),
    conc: new THREE.MeshStandardMaterial({ color: "#7E8794", roughness: 0.75, envMapIntensity: 0.25 }),
    grass: new THREE.MeshStandardMaterial({ map: rep(grassTex(), 10, 10), roughness: 0.95, envMapIntensity: 0.1 }),
    pavers: new THREE.MeshStandardMaterial({ map: rep(paverTex(), 10, 10), roughness: 0.3, metalness: 0.1, envMapIntensity: 0.45 }),
    path: new THREE.MeshStandardMaterial({ map: rep(asphaltTex(), 2, 6), color: "#9AA3B0", roughness: 0.5, envMapIntensity: 0.3 }),
    spheres: new THREE.MeshStandardMaterial({ map: spheresTex(), emissiveMap: spheresTex(), emissive: "#FFFFFF", emissiveIntensity: 0.75, roughness: 0.2, metalness: 0.3, envMapIntensity: 0.5 }),
    off1: new THREE.MeshStandardMaterial({ map: officeTex(1), emissiveMap: officeTex(1), emissive: "#FFFFFF", emissiveIntensity: 0.7, roughness: 0.4, envMapIntensity: 0.3 }),
    off2: new THREE.MeshStandardMaterial({ map: officeTex(2), emissiveMap: officeTex(2), emissive: "#FFFFFF", emissiveIntensity: 0.7, roughness: 0.4, envMapIntensity: 0.3 }),
    off3: new THREE.MeshStandardMaterial({ map: officeTex(3), emissiveMap: officeTex(3), emissive: "#FFFFFF", emissiveIntensity: 0.7, roughness: 0.4, envMapIntensity: 0.3 }),
    fixture: new THREE.MeshStandardMaterial({ color: "#10161F", roughness: 0.45, metalness: 0.7, envMapIntensity: 0.4 }),
    lensOn: new THREE.MeshBasicMaterial({ color: "#F6F1E6", toneMapped: false }),
  };
  MM.goo.color.set("#B4B4B4"); MM.meta.color.set("#D0D0D0");
  delete MM.gooDim;
  for (const m of Object.values(MM)) if (!m.isMeshBasicMaterial) ENV_MATS.add(m);
  return MM;
};
// a ground uplight in front of the sign (a real in-ground fixture: a short dark can, its lens lit), aimed at the face
const Uplight = ({ x, z, aim, I = 30, color = "#F4EEE2" }) => {
  const M = mats();
  const tgt = useMemo(() => { const o = new THREE.Object3D(); o.position.set(...aim); return o; }, [aim[0], aim[1], aim[2]]);
  return (
    <group>
      <mesh position={[x, 0.04, z]} material={M.fixture}><cylinderGeometry args={[0.09, 0.1, 0.08, 32]} /></mesh>
      <mesh position={[x, 0.0805, z]} rotation={[-Math.PI / 2, 0, 0]} material={M.lensOn}><circleGeometry args={[0.07, 32]} /></mesh>
      <primitive object={tgt} />
      <spotLight position={[x, 0.12, z]} target={tgt} color={color} intensity={I} angle={0.62} penumbra={0.7} decay={2} distance={10} />
    </group>
  );
};
const Ground = ({ mat, size = 60 }) => <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -size / 2 + 12]} material={mat} ref={(o) => { if (o) { o.userData.noShadow = true; o.receiveShadow = true; } }}><planeGeometry args={[size, size]} /></mesh>;
// a sign block: w × h × d, its face texture 6 mm proud of the front
const SignBlock = ({ w, h, d, y0, body, face, faceW, faceH, faceY }) => (
  <group>
    <mesh geometry={bevelBox(w, h, d, 0.03)} material={body} position={[0, y0 + h / 2, 0]} />
    <mesh material={face} position={[0, faceY, d / 2 + 0.006]}><planeGeometry args={[faceW, faceH]} /></mesh>
  </group>
);

export const AmazonSet = () => {
  const M = mats();
  return (
    <group>
      <Ground mat={M.pavers} />
      <mesh geometry={bevelBox(3.6, 0.18, 0.9, 0.02)} material={M.conc} position={[0, 0.09, 0]} />
      <SignBlock w={3.3} h={1.25} d={0.55} y0={0.18} body={M.slate} face={M.amz} faceW={3.2} faceH={1.2} faceY={0.18 + 0.625} />
      <Uplight x={-0.9} z={1.15} aim={[-0.6, 0.85, 0.28]} I={26} />
      <Uplight x={0.9} z={1.15} aim={[0.6, 0.85, 0.28]} I={26} />
      {/* the Spheres: three intersecting glass domes on the plaza, lit from inside */}
      <mesh material={M.spheres} position={[-3, 2.0, -30]}><sphereGeometry args={[13.5, 96, 48]} /></mesh>
      <mesh material={M.spheres} position={[14, 1.0, -36]} rotation={[0, 1.3, 0]}><sphereGeometry args={[11, 96, 48]} /></mesh>
      <mesh material={M.spheres} position={[-17, 0.0, -38]} rotation={[0, 2.4, 0]}><sphereGeometry args={[9.5, 96, 48]} /></mesh>
      <mesh material={M.off1} position={[4, 12, -52]}><planeGeometry args={[40, 24]} /></mesh>
      <pointLight position={[0, 3.2, 3.2]} color="#9FBFEA" intensity={3} distance={10} decay={2} />
    </group>
  );
};
export const MetaSet = () => {
  const M = mats();
  return (
    <group>
      <Ground mat={M.grass} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 4]} material={M.path}><planeGeometry args={[2.2, 8]} /></mesh>
      <mesh geometry={bevelBox(4.4, 0.4, 0.8, 0.03)} material={M.conc} position={[0, 0.2, 0]} />
      <SignBlock w={4.0} h={2.0} d={0.4} y0={0.4} body={M.white} face={M.meta} faceW={3.92} faceH={1.96} faceY={1.4} />
      <Uplight x={-1.2} z={1.4} aim={[-0.8, 1.4, 0.2]} I={18} />
      <Uplight x={1.2} z={1.4} aim={[0.8, 1.4, 0.2]} I={18} />
      <mesh material={M.off2} position={[-6, 9, -30]}><planeGeometry args={[40, 24]} /></mesh>
      <mesh material={M.off3} position={[22, 9, -38]} rotation={[0, -0.5, 0]}><planeGeometry args={[40, 24]} /></mesh>
      <pointLight position={[0, 3.5, 3.4]} color="#A8C4EC" intensity={3} distance={10} decay={2} />
    </group>
  );
};
export const GoogleSet = () => {
  const M = mats();
  return (
    <group>
      <Ground mat={M.grass} />
      <mesh geometry={bevelBox(3.9, 0.22, 0.8, 0.03)} material={M.conc} position={[0, 0.11, 0]} />
      <SignBlock w={3.6} h={1.35} d={0.5} y0={0.22} body={M.white} face={M.goo} faceW={3.5} faceH={1.31} faceY={0.22 + 0.675} />
      <Uplight x={-1.0} z={1.2} aim={[-0.6, 0.9, 0.25]} I={7} />
      <Uplight x={1.0} z={1.2} aim={[0.6, 0.9, 0.25]} I={7} />
      <mesh material={M.off3} position={[2, 9, -28]}><planeGeometry args={[40, 24]} /></mesh>
      <pointLight position={[0, 3.2, 3.2]} color="#A8C4EC" intensity={3} distance={10} decay={2} />
    </group>
  );
};
