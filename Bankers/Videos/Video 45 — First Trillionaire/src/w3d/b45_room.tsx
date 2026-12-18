// @ts-nocheck
// ★ V45 builder B — THE EXCHANGE HALL and THE BELL ROSTRUM (station-local metres; the camera looks toward −z).
//   · the rostrum: a navy-marble pedestal on a plinth, a brass band, a pale veined marble top (so the key's shadows read on it), a brass
//     frame and roundel on its front;
//   · the hall behind: a steel-blue panelled nave (walls ±2.8 m) with stone pilasters, warm brass sconces on each, a cornice, ceiling
//     beams, brass pendant globes down both sides, a brass balustrade with two globe newels across the floor behind the rostrum, a tall
//     night window in the end wall — all of it going into the blue fog. Background parts take no shadow map (userData.noShadow).
import React, { useMemo } from "react";
import * as THREE from "three";
import { Glow } from "./kit";
import { LOOK, brass } from "./p45_props";
import { bevelBox } from "./mx";
import { marbleTex, marbleLightTex, stoneTex, washTex, blobTex } from "./h_tex";
import { wallTex, nightWindow } from "./b45_tex";

const NS = { noShadow: true };
const HALL = { x: 2.8, z0: 5, z1: -30, h: 7.2, top: 9.2 };
const PIL_Z = [-2, -6.5, -11, -15.5, -20, -24.5, -29];
let RM = null;
const rmats = () => {
  if (RM) return RM;
  const rep = (t, x, y) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };
  RM = {
    floor: new THREE.MeshPhysicalMaterial({ map: rep(marbleTex(), 5, 15), roughness: 0.2, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 0.9 }),
    body: new THREE.MeshPhysicalMaterial({ map: rep(marbleTex(), 0.5, 0.5), color: "#C9D6EE", roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.1 }),
    top: new THREE.MeshPhysicalMaterial({ map: rep(marbleLightTex(), 1, 0.5), color: "#E9EEF8", roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.12, envMapIntensity: 0.8 }),
    wallL: new THREE.MeshStandardMaterial({ map: rep(wallTex(), (HALL.z0 - HALL.z1) / 1.5, HALL.h / 1.3), roughness: 0.6, envMapIntensity: 0.5 }),
    wallE: new THREE.MeshStandardMaterial({ map: rep(wallTex(), 4, HALL.h / 1.3), roughness: 0.6, envMapIntensity: 0.5 }),
    stone: new THREE.MeshStandardMaterial({ map: rep(stoneTex(), 1, 6), color: "#7F9CCB", roughness: 0.7 }),
    stoneH: new THREE.MeshStandardMaterial({ map: rep(stoneTex(), 8, 1), color: "#6E8BBB", roughness: 0.7 }),
    ceil: new THREE.MeshStandardMaterial({ color: "#0B2147", roughness: 0.9 }),
    globe: new THREE.MeshStandardMaterial({ color: "#E9A050", emissive: new THREE.Color("#FF9A3A"), emissiveIntensity: 1.15, roughness: 0.4 }),
    wash: new THREE.MeshBasicMaterial({ map: washTex(), color: "#FFB46A", transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false }),
    lampGlobe: new THREE.MeshStandardMaterial({ color: "#F4C27E", emissive: new THREE.Color("#FFA448"), emissiveIntensity: 1.5, roughness: 0.4 }),
    night: new THREE.MeshBasicMaterial({ map: nightWindow(), color: "#BFD6FF" }),
    blob: new THREE.MeshBasicMaterial({ map: blobTex(), transparent: true, opacity: 0.5, depthWrite: false }),
  };
  return RM;
};
const lathe = (pts, seg = 36) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);

const Sconce = ({ x, z, s }) => {
  const M = rmats(), B = brass(0.3);
  return (
    <group position={[x, 3.0, z]}>
      <mesh geometry={bevelBox(0.03, 0.34, 0.14, 0.01, 2)} material={B} userData={NS} />
      <mesh position={[-s * 0.09, -0.02, 0]} rotation={[0, 0, Math.PI / 2]} material={B} userData={NS}><cylinderGeometry args={[0.012, 0.012, 0.18, 12]} /></mesh>
      <mesh position={[-s * 0.18, -0.02, 0]} material={B} userData={NS}><cylinderGeometry args={[0.05, 0.03, 0.05, 20]} /></mesh>
      <mesh position={[-s * 0.18, 0.1, 0]} material={M.globe} userData={NS}><sphereGeometry args={[0.085, 24, 16]} /></mesh>
      <mesh position={[-s * 0.012, 0.15, 0]} rotation={[0, -s * Math.PI / 2, 0]} material={M.wash} userData={NS}><planeGeometry args={[1.5, 2.6]} /></mesh>
      <Glow position={[-s * 0.2, 0.1, 0]} size={0.9} color="#FFC27A" opacity={0.55} />
    </group>
  );
};
const Hall = React.memo(() => {
  const M = rmats(), B = brass(0.3), L = HALL.z0 - HALL.z1, zc = (HALL.z0 + HALL.z1) / 2;
  const bal = useMemo(() => lathe([[0, 0], [0.05, 0], [0.052, 0.03], [0.03, 0.05], [0.026, 0.12], [0.05, 0.3], [0.054, 0.4], [0.03, 0.62], [0.024, 0.78], [0.036, 0.84], [0.04, 0.88], [0, 0.88]]), []);
  const newel = useMemo(() => lathe([[0, 0], [0.11, 0], [0.115, 0.05], [0.07, 0.09], [0.06, 0.3], [0.075, 0.5], [0.08, 0.62], [0.05, 0.9], [0.045, 1.1], [0.07, 1.16], [0.075, 1.22], [0.04, 1.27], [0.03, 1.36], [0, 1.36]], 40), []);
  const balX = []; for (let k = 0; k < 9; k++) { balX.push(-2.62 + k * 0.19, 2.62 - k * 0.19); }
  return (
    <group>
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * HALL.x, HALL.h / 2, zc]} rotation={[0, -s * Math.PI / 2, 0]} material={M.wallL} userData={NS}><planeGeometry args={[L, HALL.h]} /></mesh>
          <mesh geometry={bevelBox(0.34, 0.36, L, 0.04, 2)} material={M.stoneH} position={[s * (HALL.x - 0.12), HALL.h + 0.16, zc]} userData={NS} />
          <mesh position={[s * HALL.x, (HALL.h + 0.3 + HALL.top) / 2, zc]} rotation={[0, -s * Math.PI / 2, 0]} material={M.ceil} userData={NS}><planeGeometry args={[L, HALL.top - HALL.h - 0.3]} /></mesh>
          <mesh geometry={bevelBox(0.05, 0.16, L, 0.01, 2)} material={M.stoneH} position={[s * (HALL.x - 0.02), 0.08, zc]} userData={NS} />
          {PIL_Z.map((z, i) => (
            <group key={i}>
              <mesh geometry={bevelBox(0.2, HALL.h, 0.5, 0.02, 2)} material={M.stone} position={[s * (HALL.x - 0.09), HALL.h / 2, z]} userData={NS} />
              <mesh geometry={bevelBox(0.28, 0.3, 0.62, 0.03, 2)} material={M.stone} position={[s * (HALL.x - 0.09), 0.15, z]} userData={NS} />
              <mesh geometry={bevelBox(0.3, 0.24, 0.64, 0.03, 2)} material={M.stone} position={[s * (HALL.x - 0.09), HALL.h - 0.14, z]} userData={NS} />
              {/* ★ upgrade: no sconce on the third pilaster — in the last framing its globe sat cut in half by the frame edge */}
              {i !== 2 && <Sconce x={s * (HALL.x - 0.205)} z={z} s={s} />}
            </group>
          ))}
          {/* pendant globes down the side of the nave */}
          {/* ★ upgrade: the first pair (z −7.5) is gone — it hung half hidden behind the board's top corners in the last framing */}
          {[-12, -16.5, -21, -25.5].map((z, i) => (
            <group key={"p" + i} position={[s * 1.6, 0, z]}>
              <mesh position={[0, (HALL.top + 5.5) / 2, 0]} material={B} userData={NS}><cylinderGeometry args={[0.012, 0.012, HALL.top - 5.5, 10]} /></mesh>
              <mesh position={[0, 5.46, 0]} material={B} userData={NS}><cylinderGeometry args={[0.03, 0.09, 0.1, 20]} /></mesh>
              <mesh position={[0, 5.28, 0]} material={M.globe} userData={NS}><sphereGeometry args={[0.15, 24, 16]} /></mesh>
              <Glow position={[0, 5.28, 0]} size={1.5} color="#FFC27A" opacity={0.5} />
            </group>
          ))}
        </group>
      ))}
      {/* ceiling and its beams; the end wall with the night window */}
      <mesh position={[0, HALL.top, zc]} rotation={[Math.PI / 2, 0, 0]} material={M.ceil} userData={NS}><planeGeometry args={[2 * HALL.x, L]} /></mesh>
      {PIL_Z.map((z, i) => <mesh key={i} geometry={bevelBox(2 * HALL.x, 0.4, 0.4, 0.03, 2)} material={M.stoneH} position={[0, HALL.top - 0.22, z]} userData={NS} />)}
      <mesh position={[0, HALL.top / 2, HALL.z1]} material={M.wallE} userData={NS}><planeGeometry args={[2 * HALL.x, HALL.top]} /></mesh>
      <mesh geometry={bevelBox(2.5, 6.0, 0.16, 0.04, 2)} material={M.stone} position={[0, 3.6, HALL.z1 + 0.09]} userData={NS} />
      <mesh position={[0, 3.6, HALL.z1 + 0.18]} material={M.night} userData={NS}><planeGeometry args={[2.1, 5.6]} /></mesh>
      {/* the balustrade behind the rostrum: turned brass balusters on a stone kerb, a brass rail, two globe newels by the gate */}
      {[-1, 1].map((s) => (
        <group key={"b" + s}>
          <mesh geometry={bevelBox(1.85, 0.1, 0.22, 0.02, 2)} material={M.stone} position={[s * 1.875, 0.05, -7.0]} userData={NS} />
          <mesh geometry={bevelBox(1.85, 0.06, 0.1, 0.02, 3)} material={B} position={[s * 1.875, 1.01, -7.0]} userData={NS} />
          <mesh geometry={newel} material={B} position={[s * 0.95, 0, -7.0]} userData={NS} />
          <mesh material={M.globe} position={[s * 0.95, 1.46, -7.0]} userData={NS}><sphereGeometry args={[0.1, 28, 18]} /></mesh>
          <Glow position={[s * 0.95, 1.46, -7.0]} size={0.9} color="#FFB060" opacity={0.5} />
        </group>
      ))}
      {balX.map((x, i) => <mesh key={"bl" + i} geometry={bal} material={B} position={[x, 0.1, -7.0]} userData={NS} />)}
    </group>
  );
});
export const ROST = { x: 0.95, z0: -0.6, z1: 0.35, y: 1.05 };
const Rostrum = React.memo(() => {
  const M = rmats(), B = brass(0.26), zc = (ROST.z0 + ROST.z1) / 2, d = ROST.z1 - ROST.z0;
  const roundel = useMemo(() => { const g = lathe([[0, 0.016], [0.05, 0.016], [0.06, 0.01], [0.1, 0.012], [0.12, 0.006], [0.14, 0.008], [0.15, 0]], 64); g.rotateX(Math.PI / 2); return g; }, []);
  const zf = zc + (d - 0.1) / 2;      // the pedestal's front face
  return (
    <group>
      <mesh geometry={bevelBox(2 * ROST.x + 0.06, 0.08, d + 0.06, 0.012, 3)} material={M.body} position={[0, 0.04, zc]} />
      <mesh geometry={bevelBox(2 * ROST.x - 0.1, 0.9, d - 0.1, 0.012, 3)} material={M.body} position={[0, 0.53, zc]} />
      <mesh geometry={bevelBox(2 * ROST.x - 0.06, 0.022, d - 0.06, 0.006, 3)} material={B} position={[0, 0.989, zc]} />
      <mesh geometry={bevelBox(2 * ROST.x, 0.05, d, 0.012, 4)} material={M.top} position={[0, ROST.y - 0.025, zc]} />
      {/* the front: a brass frame and a roundel */}
      {[[0, 0.86, 1.5, 0.014], [0, 0.2, 1.5, 0.014]].map(([x, y, w, h], i) => <mesh key={i} geometry={bevelBox(w, h, 0.012, 0.004, 2)} material={B} position={[x, y, zf + 0.003]} />)}
      {[-0.757, 0.757].map((x, i) => <mesh key={"v" + i} geometry={bevelBox(0.014, 0.674, 0.012, 0.004, 2)} material={B} position={[x, 0.53, zf + 0.003]} />)}
      <mesh geometry={roundel} material={B} position={[0, 0.53, zf]} />
    </group>
  );
});
// ★ upgrade — THE TWO ROSTRUM LAMPS: slender turned-brass standards at the front corners of the bell's bay, each with a glass globe that
//   burns warm (the station gives each a constant point light): the practicals that light the bell, yoke and clockwork, and the
//   foreground pair that frames the foot of the last picture.
// (x is fixed by the two framings: outside the strike framing, whole inside the last one — 47 px to spare on both)
export const LAMPS = { x: 0.47, z: 0.28, y: 2.46 };
const RostrumLamps = React.memo(() => {
  const M = rmats(), B = brass(0.24), BP = brass(0.2), H = LAMPS.y - ROST.y;
  const g = useMemo(() => ({
    std: lathe([[0, 0], [0.052, 0], [0.054, 0.006], [0.05, 0.014], [0.03, 0.022], [0.026, 0.034], [0.034, 0.046], [0.02, 0.06], [0.013, 0.09], [0.0115, 0.3], [0.02, 0.315], [0.022, 0.33], [0.012, 0.345], [0.0105, 0.7], [0.019, 0.712], [0.019, 0.724], [0.0105, 0.736], [0.0095, H - 0.16], [0.018, H - 0.145], [0.012, H - 0.125], [0.016, H - 0.1], [0.03, H - 0.066], [0.033, H - 0.05], [0.027, H - 0.04], [0, H - 0.04]], 48),
    cap: lathe([[0, 0], [0.024, 0], [0.026, 0.005], [0.012, 0.012], [0.008, 0.024], [0.013, 0.034], [0.006, 0.05], [0, 0.054]], 32),
    globe: new THREE.SphereGeometry(0.045, 40, 28),
  }), []);
  return (
    <group>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * LAMPS.x, ROST.y, LAMPS.z]}>
          <mesh geometry={g.std} material={B} />
          <mesh geometry={g.globe} material={M.lampGlobe} position={[0, H, 0]} userData={NS} />
          <mesh geometry={g.cap} material={BP} position={[0, H + 0.042, 0]} />
          <Glow position={[0, H, 0]} size={0.4} color="#FFC27A" opacity={0.5} />
        </group>
      ))}
    </group>
  );
});
export const Room = () => {
  const M = rmats();
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -15]} material={M.floor}><planeGeometry args={[12, 44]} /></mesh>
      <Rostrum />
      <RostrumLamps />
      <Hall />
      {/* soft contact shade where the rostrum meets the floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, -0.125]} material={M.blob} userData={NS}><planeGeometry args={[3.0, 2.0]} /></mesh>
    </group>
  );
};
