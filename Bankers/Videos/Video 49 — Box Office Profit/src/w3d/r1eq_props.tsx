// @ts-nocheck
// ★ V47 rev 2 builder R1 — the real small things on the loan table (Timur: "the card … should not be squared … more rounded"; "small
//   visuals of the other services … really detailed … realistic"): a paper sheet with real thickness, an ISO credit card (rounded corners,
//   chip, embossed digits as a bump map), a modern smartphone (rounded aluminium body, the screen INSIDE the glass front, side buttons,
//   the lock screen lit), a car key fob (rubber buttons with icons, key ring), a pair of house keys on a split ring, a ballpoint pen.
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { cardTex, cardBump, CARD, lockTex, fobIcon } from "./r1eq_print";

const rrShape = (w, l, r) => {
  const s = new THREE.Shape(), x0 = -w / 2, y0 = -l / 2;
  s.moveTo(x0 + r, y0); s.lineTo(x0 + w - r, y0); s.absarc(x0 + w - r, y0 + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x0 + w, y0 + l - r); s.absarc(x0 + w - r, y0 + l - r, r, 0, Math.PI / 2, false);
  s.lineTo(x0 + r, y0 + l); s.absarc(x0 + r, y0 + l - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x0, y0 + r); s.absarc(x0 + r, y0 + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
};
/** a flat rounded slab lying on its back (caps face ±y), cap UVs 0..1 across the rect with the canvas top toward −z */
export const slabGeo = (w, l, r, th, bevel = 0) => {
  const g = new THREE.ExtrudeGeometry(rrShape(w - 2 * bevel, l - 2 * bevel, Math.max(0.0005, r - bevel)), { depth: th - 2 * bevel, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 24 });
  g.translate(0, 0, bevel);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + w / 2) / w, (p.getY(i) + l / 2) / l);
  uv.needsUpdate = true;
  g.rotateX(-Math.PI / 2);
  g.computeVertexNormals();
  return g;
};
const flatRR = (w, l, r) => {
  const g = new THREE.ShapeGeometry(rrShape(w, l, r), 24);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + w / 2) / w, (p.getY(i) + l / 2) / l);
  g.rotateX(-Math.PI / 2); return g;
};

/** a printed sheet (w × l, its top face up, canvas top toward −z), real thickness, a warm off-white edge */
export const PaperSheet = ({ tex, w, l, p, ry = 0, th = 0.00045 }) => {
  const mats = useMemo(() => {
    const edge = new THREE.MeshStandardMaterial({ color: "#EAE8E2", roughness: 0.9 });
    const top = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.82, metalness: 0 });
    return [edge, edge, top, edge, edge, edge];
  }, [tex]);
  const g = useMemo(() => new THREE.BoxGeometry(w, th, l), [w, l, th]);
  return <mesh position={[p[0], p[1] + th / 2, p[2]]} rotation={[0, ry, 0]} geometry={g} material={mats} />;
};

/** the credit card (ISO ID-1, corner radius 3.18 mm, 0.76 mm thick): printed face with the embossing as a bump, a pale core edge */
export const CreditCard = ({ p, ry = 0 }) => {
  const g = useMemo(() => slabGeo(CARD.w, CARD.l, CARD.r, CARD.th), []);
  const mats = useMemo(() => [
    new THREE.MeshPhysicalMaterial({ map: cardTex(), bumpMap: cardBump(), bumpScale: 1.2, roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.25, metalness: 0.05 }),
    new THREE.MeshStandardMaterial({ color: "#C9D3E2", roughness: 0.5 }),
  ], []);
  return <mesh position={p} rotation={[0, ry, 0]} geometry={g} material={mats} />;
};

/** a modern smartphone lying face up: aluminium body with rounded corners, black glass front, the lit screen inside its bezel */
export const PHONE = { w: 0.0716, l: 0.1476, th: 0.0078, r: 0.0105 };
export const Phone = ({ p, ry = 0 }) => {
  const body = useMemo(() => slabGeo(PHONE.w, PHONE.l, PHONE.r, PHONE.th, 0.0011), []);
  const glass = useMemo(() => flatRR(PHONE.w - 0.0016, PHONE.l - 0.0016, PHONE.r - 0.0008), []);
  const screen = useMemo(() => flatRR(PHONE.w - 0.0062, PHONE.l - 0.0062, PHONE.r - 0.0031), []);
  const island = useMemo(() => flatRR(0.019, 0.0056, 0.0028), []);
  const M = useMemo(() => ({
    frame: new THREE.MeshStandardMaterial({ color: "#5D6B80", roughness: 0.28, metalness: 0.9, envMapIntensity: 1.2 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#05070B", roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.04, metalness: 0.1 }),
    screen: new THREE.MeshStandardMaterial({ map: lockTex(), emissive: "#FFFFFF", emissiveMap: lockTex(), emissiveIntensity: 0.85, roughness: 0.12, metalness: 0 }),
    black: new THREE.MeshStandardMaterial({ color: "#020203", roughness: 0.2 }),
  }), []);
  const btn = (x, z, len) => <mesh position={[x, PHONE.th * 0.55, z]} geometry={useMemo(() => new RoundedBoxGeometry(0.0012, 0.0026, len, 2, 0.0005), [len])} material={M.frame} />;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh geometry={body} material={[M.frame, M.frame]} />
      <mesh position={[0, PHONE.th + 0.00006, 0]} geometry={glass} material={M.glass} />
      <mesh position={[0, PHONE.th + 0.00012, 0]} geometry={screen} material={M.screen} />
      <mesh position={[0, PHONE.th + 0.00018, -PHONE.l / 2 + 0.0098]} geometry={island} material={M.black} />
      {btn(-PHONE.w / 2 - 0.0002, -0.035, 0.009)}{btn(-PHONE.w / 2 - 0.0002, -0.022, 0.012)}{btn(-PHONE.w / 2 - 0.0002, -0.006, 0.012)}{btn(PHONE.w / 2 + 0.0002, -0.016, 0.02)}
    </group>
  );
};

/** a car key fob: a black soft-touch body, a chrome band, four rubber buttons with their icons, a key ring through the loop */
export const KeyFob = ({ p, ry = 0 }) => {
  const M = useMemo(() => ({
    body: new THREE.MeshPhysicalMaterial({ color: "#16181C", roughness: 0.45, clearcoat: 0.4, clearcoatRoughness: 0.4 }),
    chrome: new THREE.MeshStandardMaterial({ color: "#D7DCE3", roughness: 0.18, metalness: 1, envMapIntensity: 1.4 }),
    rubber: new THREE.MeshStandardMaterial({ color: "#24272D", roughness: 0.85 }),
  }), []);
  const body = useMemo(() => new RoundedBoxGeometry(0.033, 0.012, 0.064, 4, 0.0055), []);
  const band = useMemo(() => new RoundedBoxGeometry(0.0342, 0.0026, 0.0652, 4, 0.0012), []);
  const btnG = useMemo(() => new THREE.CylinderGeometry(0.0058, 0.0062, 0.0016, 48), []);
  const tops = useMemo(() => [0, 1, 2, 3].map((k) => new THREE.MeshStandardMaterial({ map: fobIcon(k), roughness: 0.8 })), []);
  const ring = useMemo(() => new THREE.TorusGeometry(0.014, 0.0011, 16, 96), []);
  const loop = useMemo(() => new THREE.TorusGeometry(0.0045, 0.0016, 16, 48), []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh position={[0, 0.006, 0]} geometry={body} material={M.body} />
      <mesh position={[0, 0.006, 0]} geometry={band} material={M.chrome} />
      {[[-0.0075, -0.012], [0.0075, -0.012], [-0.0075, 0.004], [0.0075, 0.004]].map(([x, z], k) => (
        <mesh key={k} position={[x, 0.0122, z]} rotation={[0, Math.PI, 0]} geometry={btnG} material={[M.rubber, tops[k], M.rubber]} />
      ))}
      <mesh position={[0, 0.006, -0.034]} rotation={[0, 0, 0]} geometry={loop} material={M.chrome} />
      <mesh position={[0.004, 0.0012, -0.05]} rotation={[Math.PI / 2, 0, 0]} geometry={ring} material={M.chrome} />
    </group>
  );
};

/** a house key: round bow with its hole, the shoulder, a cut blade (teeth on one edge, a groove) */
const keyShape = () => {
  const s = new THREE.Shape();
  s.absarc(0, 0, 0.0125, Math.PI * 0.32, Math.PI * 2 - Math.PI * 0.32, false);   // the bow (opening toward +x into the shoulder)
  s.lineTo(0.016, -0.0048); s.lineTo(0.016, -0.0036);
  const teeth = [0.0, 0.0022, 0.0008, 0.0026, 0.001, 0.0024, 0.0004];
  let x = 0.018; for (const t of teeth) { s.lineTo(x, -0.0036 - t); x += 0.0024; s.lineTo(x, -0.0036 - t * 0.4); x += 0.0012; }
  s.lineTo(0.0465, -0.0036); s.lineTo(0.0485, -0.0005); s.lineTo(0.0485, 0.0028); s.lineTo(0.016, 0.0036); s.lineTo(0.016, 0.0048);
  s.closePath();
  const hole = new THREE.Path(); hole.absarc(-0.005, 0, 0.0034, 0, Math.PI * 2, true); s.holes.push(hole);
  return s;
};
export const HouseKeys = ({ p, ry = 0 }) => {
  const g = useMemo(() => { const q = new THREE.ExtrudeGeometry(keyShape(), { depth: 0.0016, bevelEnabled: true, bevelThickness: 0.0003, bevelSize: 0.0003, bevelSegments: 2, curveSegments: 32 }); q.rotateX(-Math.PI / 2); return q; }, []);
  const M = useMemo(() => ({
    nickel: new THREE.MeshStandardMaterial({ color: "#CDD2D8", roughness: 0.3, metalness: 1, envMapIntensity: 1.3 }),
    brass: new THREE.MeshStandardMaterial({ color: "#D2AE62", roughness: 0.32, metalness: 1, envMapIntensity: 1.3 }),
  }), []);
  const ring = useMemo(() => new THREE.TorusGeometry(0.013, 0.0011, 16, 96), []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh position={[0, 0.0012, 0]} rotation={[Math.PI / 2, 0, 0]} geometry={ring} material={M.nickel} />
      {/* the keys hang off the ring: their holes on the ring's line */}
      <group position={[0.012, 0.0004, 0.004]} rotation={[0, -0.35, 0]}><mesh position={[0.005, 0, 0]} geometry={g} material={M.brass} /></group>
      <group position={[0.004, 0.0024, 0.012]} rotation={[0, -1.05, 0]}><mesh position={[0.005, 0, 0]} geometry={g} material={M.nickel} /></group>
    </group>
  );
};

/** a ballpoint pen: barrel, grip, chrome clip and tip, a click button */
export const Pen = ({ p, ry = 0 }) => {
  const M = useMemo(() => ({
    barrel: new THREE.MeshPhysicalMaterial({ color: "#14284A", roughness: 0.3, clearcoat: 0.8 }),
    grip: new THREE.MeshStandardMaterial({ color: "#1A1C20", roughness: 0.9 }),
    chrome: new THREE.MeshStandardMaterial({ color: "#E1E5EA", roughness: 0.15, metalness: 1, envMapIntensity: 1.4 }),
  }), []);
  return (
    <group position={[p[0], p[1] + 0.0048, p[2]]} rotation={[0, ry, 0]}>
      <group rotation={[0, 0, Math.PI / 2]}>
        <mesh position={[0, 0.02, 0]} material={M.barrel}><cylinderGeometry args={[0.0046, 0.0046, 0.1, 48]} /></mesh>
        <mesh position={[0, -0.045, 0]} material={M.grip}><cylinderGeometry args={[0.0046, 0.0042, 0.03, 48]} /></mesh>
        <mesh position={[0, -0.0655, 0]} material={M.chrome}><cylinderGeometry args={[0.0038, 0.0008, 0.011, 48]} /></mesh>
        <mesh position={[0, 0.0725, 0]} material={M.chrome}><cylinderGeometry args={[0.0046, 0.0046, 0.005, 48]} /></mesh>
        <mesh position={[0, 0.0775, 0]} material={M.chrome}><cylinderGeometry args={[0.0028, 0.0032, 0.006, 32]} /></mesh>
        <mesh position={[0.0052, 0.05, 0]} material={M.chrome}><boxGeometry args={[0.0012, 0.042, 0.0028]} /></mesh>
      </group>
    </group>
  );
};
