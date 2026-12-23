// @ts-nocheck
// ★ V45 builder D — a generic modern FASTBACK SALOON as a desk model (no badge, no lettering, no real marque's face): pearl-white
//   clear-coated body, dark glass, five-spoke wheels in real wheel wells, light bars, shut lines, mirrors, handles, a splitter.
//   Built in real metres (4.7 m long, front toward +x, wheels on y 0) and scaled by `len` / 4.7; origin = the middle of the wheelbase on the ground.
import React, { useMemo } from "react";
import * as THREE from "three";
import { enamel, steel, darkSteel } from "./p45_props";

const L = 4.7, W = 1.86, WB = 1.45, WR = 0.345;      // length, width, half wheelbase, wheel radius
let _g = null;
const geo = () => {
  if (_g) return _g;
  // the lower body in profile, with the two wheel arches cut in (traversed clockwise: up the tail, along the belt, down the nose, back along the sill)
  const b = new THREE.Shape();
  b.moveTo(-2.26, 0.2); b.quadraticCurveTo(-2.36, 0.24, -2.35, 0.46); b.lineTo(-2.33, 0.82); b.quadraticCurveTo(-2.32, 0.98, -2.2, 1.0);
  b.quadraticCurveTo(-1.2, 1.0, 0.0, 0.985); b.quadraticCurveTo(0.9, 0.96, 1.5, 0.87); b.quadraticCurveTo(2.08, 0.77, 2.26, 0.62);
  b.quadraticCurveTo(2.36, 0.52, 2.35, 0.36); b.quadraticCurveTo(2.34, 0.22, 2.22, 0.2);
  b.lineTo(WB + 0.44, 0.2); b.absarc(WB, 0.3, 0.44, -0.23, Math.PI + 0.23, false); b.lineTo(-WB + 0.44, 0.2); b.absarc(-WB, 0.3, 0.44, -0.23, Math.PI + 0.23, false); b.lineTo(-2.26, 0.2);
  const bt = 0.2, bs = 0.11;
  const body = new THREE.ExtrudeGeometry(b, { depth: W - 2 * bt, bevelEnabled: true, bevelThickness: bt, bevelSize: bs, bevelOffset: -bs, bevelSegments: 7, curveSegments: 28 });
  body.translate(0, 0, -(W - 2 * bt) / 2);
  // the cabin: screen, roof, the long fastback
  const c = new THREE.Shape();
  c.moveTo(0.98, 0.93); c.quadraticCurveTo(0.62, 1.16, 0.2, 1.37); c.quadraticCurveTo(-0.3, 1.46, -0.85, 1.4); c.quadraticCurveTo(-1.55, 1.3, -2.18, 0.98); c.lineTo(-2.18, 0.9); c.lineTo(0.98, 0.9); c.closePath();
  const cw = 1.5, ct = 0.17, cs = 0.09;
  const cabin = new THREE.ExtrudeGeometry(c, { depth: cw - 2 * ct, bevelEnabled: true, bevelThickness: ct, bevelSize: cs, bevelOffset: -cs, bevelSegments: 7, curveSegments: 28 });
  cabin.translate(0, 0, -(cw - 2 * ct) / 2);
  // side glass (two lights with a pillar between), set just proud of the cabin's flat side
  const g1 = new THREE.Shape(); g1.moveTo(0.66, 1.02); g1.quadraticCurveTo(0.42, 1.17, 0.14, 1.3); g1.lineTo(-0.3, 1.345); g1.lineTo(-0.3, 1.02); g1.closePath();
  const g2 = new THREE.Shape(); g2.moveTo(-0.39, 1.02); g2.lineTo(-0.39, 1.348); g2.quadraticCurveTo(-0.9, 1.34, -1.3, 1.24); g2.quadraticCurveTo(-1.6, 1.15, -1.82, 1.02); g2.closePath();
  const glassOpt = { depth: 0.012, bevelEnabled: false, curveSegments: 16 };
  const side1 = new THREE.ExtrudeGeometry(g1, glassOpt), side2 = new THREE.ExtrudeGeometry(g2, glassOpt);
  // a wheel: tyre (a lathe with rounded shoulders), rim, five spokes
  const tp = [[0.19, -0.115], [0.3, -0.12], [WR - 0.02, -0.105], [WR, -0.07], [WR, 0.07], [WR - 0.02, 0.105], [0.3, 0.12], [0.19, 0.115]].map(([r, y]) => new THREE.Vector2(r, y));
  const tyre = new THREE.LatheGeometry(tp, 56); tyre.rotateX(Math.PI / 2);
  const rim = new THREE.CylinderGeometry(0.235, 0.235, 0.2, 48); rim.rotateX(Math.PI / 2);
  const dish = new THREE.TorusGeometry(0.212, 0.024, 10, 48);
  const hub = new THREE.CylinderGeometry(0.055, 0.06, 0.05, 24); hub.rotateX(Math.PI / 2);
  const spoke = new THREE.BoxGeometry(0.2, 0.05, 0.03); spoke.translate(0.125, 0, 0);
  const disc = new THREE.CylinderGeometry(0.17, 0.17, 0.02, 40); disc.rotateX(Math.PI / 2);
  return (_g = { body, cabin, side1, side2, tyre, rim, dish, hub, spoke, disc, sideZ: cw / 2 });
};
const slope = (p0, p1) => ({ pos: [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, 0], rot: Math.atan2(p1[1] - p0[1], p1[0] - p0[0]), len: Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) });

export const CAR45 = { L, W, H: 1.44 };
export const Car45 = ({ len = 0.28, position = [0, 0, 0], rotation = [0, 0, 0] }) => {
  const g = geo(), k = len / L;
  const M = useMemo(() => ({
    paint: enamel("#EEF1F5", 0.26),
    glass: new THREE.MeshPhysicalMaterial({ color: "#07101E", metalness: 0.3, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.04 }),
    tyre: new THREE.MeshStandardMaterial({ color: "#0C0E12", roughness: 0.82 }),
    dark: new THREE.MeshStandardMaterial({ color: "#0A0D14", roughness: 0.6, metalness: 0.2 }),
    lamp: new THREE.MeshStandardMaterial({ color: "#F4F8FF", emissive: "#CFE2FF", emissiveIntensity: 0.5, roughness: 0.2 }),
    tail: new THREE.MeshStandardMaterial({ color: "#6E0F1C", emissive: "#5A0A14", emissiveIntensity: 0.35, roughness: 0.25 }),
    seam: new THREE.MeshStandardMaterial({ color: "#1A212C", roughness: 0.7 }),
  }), []);
  const rimM = steel(0.22), discM = darkSteel(0.5);
  const ws = slope([0.93, 0.975], [0.24, 1.355]), rs = slope([-0.98, 1.385], [-2.06, 1.035]), roof = slope([0.12, 1.4], [-0.86, 1.412]);
  return (
    <group position={position} rotation={rotation} scale={k}>
      <mesh geometry={g.body} material={M.paint} />
      <mesh geometry={g.cabin} material={M.paint} />
      {/* the wheel wells' dark liner and the floor (nothing shows through an arch) */}
      <mesh material={M.dark} position={[0, 0.5, 0]}><boxGeometry args={[4.2, 0.56, W - 0.5]} /></mesh>
      {/* side glass, both sides */}
      {[1, -1].map((s) => (
        <group key={s} position={[0, 0, s > 0 ? g.sideZ - 0.004 : -g.sideZ - 0.008]}>
          <mesh geometry={g.side1} material={M.glass} /><mesh geometry={g.side2} material={M.glass} />
        </group>
      ))}
      {/* the windscreen, the glass roof and the long rear light, each lying on its slope just proud of the paint */}
      <mesh material={M.glass} position={[ws.pos[0] + 0.012, ws.pos[1] + 0.02, 0]} rotation={[0, 0, ws.rot]}><boxGeometry args={[ws.len * 0.9, 0.02, 1.2]} /></mesh>
      <mesh material={M.glass} position={[roof.pos[0], roof.pos[1] + 0.022, 0]} rotation={[0, 0, roof.rot]}><boxGeometry args={[roof.len, 0.02, 1.08]} /></mesh>
      <mesh material={M.glass} position={[rs.pos[0] - 0.006, rs.pos[1] + 0.024, 0]} rotation={[0, 0, rs.rot]}><boxGeometry args={[rs.len * 0.86, 0.02, 1.12]} /></mesh>
      {/* shut lines: bonnet, doors, boot (thin dark fillets standing 6 mm proud at full size) */}
      {[1, -1].map((s) => [0.99, -0.345, -1.62].map((x, i) => <mesh key={s + "d" + i} material={M.seam} position={[x, 0.63, s * (W / 2 + 0.002)]}><boxGeometry args={[0.014, i === 2 ? 0.5 : 0.62, 0.012]} /></mesh>))}
      {[1, -1].map((s) => [0.42, -0.86].map((x, i) => <mesh key={s + "h" + i} material={rimM} position={[x, 0.86, s * (W / 2 + 0.006)]}><boxGeometry args={[0.17, 0.022, 0.014]} /></mesh>))}
      <mesh material={M.seam} position={[1.52, 0.878, 0]} rotation={[0, 0, -0.15]}><boxGeometry args={[0.012, 0.012, 1.5]} /></mesh>
      <mesh material={M.seam} position={[-2.19, 1.004, 0]}><boxGeometry args={[0.012, 0.012, 1.4]} /></mesh>
      {/* sills, splitter, diffuser */}
      {[1, -1].map((s) => <mesh key={s} material={M.dark} position={[0, 0.235, s * (W / 2 - 0.05)]}><boxGeometry args={[1.95, 0.08, 0.09]} /></mesh>)}
      <mesh material={M.dark} position={[2.25, 0.3, 0]}><boxGeometry args={[0.2, 0.14, 1.36]} /></mesh>
      <mesh material={M.dark} position={[-2.27, 0.31, 0]}><boxGeometry args={[0.16, 0.16, 1.4]} /></mesh>
      {/* lights: two slim lamps on the nose's shoulders, one full-width bar across the tail */}
      {[1, -1].map((s) => <mesh key={s} material={M.lamp} position={[2.215, 0.665, s * 0.62]} rotation={[0, s * -0.32, -0.5]}><boxGeometry args={[0.05, 0.05, 0.4]} /></mesh>)}
      <mesh material={M.tail} position={[-2.345, 0.86, 0]}><boxGeometry args={[0.03, 0.05, 1.5]} /></mesh>
      {/* mirrors on their stalks */}
      {[1, -1].map((s) => (
        <group key={s} position={[0.74, 1.045, s * (W / 2 + 0.07)]}>
          <mesh material={M.paint}><sphereGeometry args={[0.085, 20, 14]} /></mesh>
          <mesh material={M.dark} position={[0.02, -0.03, -s * 0.09]} rotation={[s * 0.5, 0, 0]}><boxGeometry args={[0.05, 0.03, 0.16]} /></mesh>
        </group>
      ))}
      {/* the wheels */}
      {[[WB, 1], [WB, -1], [-WB, 1], [-WB, -1]].map(([x, s], i) => (
        <group key={i} position={[x, WR, s * (W / 2 - 0.135)]} rotation={[0, s > 0 ? 0 : Math.PI, 0]}>
          <mesh geometry={g.tyre} material={M.tyre} />
          <mesh geometry={g.rim} material={M.dark} />
          <mesh geometry={g.disc} material={discM} position={[0, 0, 0.075]} />
          <mesh geometry={g.dish} material={rimM} position={[0, 0, 0.1]} />
          {[0, 1, 2, 3, 4].map((q) => <mesh key={q} geometry={g.spoke} material={rimM} position={[0, 0, 0.112]} rotation={[0, 0, (q * 2 * Math.PI) / 5 + i]} />)}
          <mesh geometry={g.hub} material={rimM} position={[0, 0, 0.118]} />
        </group>
      ))}
    </group>
  );
};
