// @ts-nocheck
// ★ V45 REBUILD (2026-12-19) builder L — STARSHIP ON SUPER HEAVY, the real stack (9 m diameter, ≈ 121.5 m tall), stainless steel.
//   Super Heavy (69 m): the 33 Raptor bells under the aft skirt (3 centre, 10 inner ring, 20 outer ring), the frost on the loaded
//   liquid-oxygen tank, two chines and the raceway down its side, the four grid fins near its top; the vented hot-staging ring;
//   Starship (50.3 m): the ogive nose, the black hexagonal heat-shield tiles on its windward half, the two forward and two aft flaps at
//   the edge of the tile field, the SPACEX wordmark in black running down its leeward side (facing +z, the camera side).
//   Local: the booster's base at y 0 on the axis x = z = 0. World azimuth φ: direction (sin φ, 0, cos φ) — φ 0 faces +z.
import React, { useMemo } from "react";
import * as THREE from "three";
import { std } from "./kit";
import { R_STACK, BOOST_H, HOT_H, SHIP_H, SHIP_CYL, shipTex, boosterTex, hotTex, finTex } from "./l46_tex";

const D2R = Math.PI / 180;
// the ship is turned −40° on the booster: its wordmark faces φ −40° (toward the close camera, the tower behind), its tile field φ 75°–255°
export const SHIP_TURN = -40 * D2R;
const SEG = 128;
// a lathe whose v runs linearly with height (so the skins' metres map 1 : 1)
const lathe = (pts, H) => {
  const g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), SEG);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setY(i, p.getY(i) / H);
  uv.needsUpdate = true;
  return g;
};
const shipProfile = () => {
  const pts = [[R_STACK - 0.02, 0], [R_STACK, 0.12]];
  for (let y = 1; y <= SHIP_CYL; y += 1) pts.push([R_STACK, y]);
  const L = SHIP_H - SHIP_CYL, R = R_STACK, rho = (R * R + L * L) / (2 * R);
  for (let i = 1; i <= 40; i++) {
    const x = (L * i) / 40;
    let r = Math.sqrt(Math.max(0, rho * rho - x * x)) + R - rho;
    if (i === 40) r = 0;
    else r = Math.max(r, 0.55 * Math.sqrt(1 - x / L) * 1.6);   // the blunt, rounded tip
    pts.push([Math.min(R, r), SHIP_CYL + x]);
  }
  return pts;
};
const boostProfile = () => {
  const pts = [[R_STACK - 0.15, 0], [R_STACK - 0.02, 0.25], [R_STACK, 0.6]];
  for (let y = 2; y <= BOOST_H; y += 2) pts.push([R_STACK, Math.min(y, BOOST_H)]);
  if (pts[pts.length - 1][1] < BOOST_H) pts.push([R_STACK, BOOST_H]);
  return pts;
};
// a flat flap outline (radial extent `out`, root chord `root`, tip chord `tip`), extruded `th` thick
const flapGeo = (root, tip, out, th, sweep) => {
  const s = new THREE.Shape();
  s.moveTo(0, 0); s.lineTo(out, sweep); s.lineTo(out, sweep + tip); s.lineTo(0, root); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2, curveSegments: 4 });
  g.translate(0, 0, -th / 2);
  return g;   // x = outward, y = up, z = thickness
};

export const useStackMats = (env) => useMemo(() => {
  const e = { envMap: env, envMapIntensity: 1.1 };
  const ship = std("#FFFFFF", 0.36, 0.66, { map: shipTex(), ...e });
  const boost = std("#FFFFFF", 0.38, 0.64, { map: boosterTex(), ...e });
  const hot = std("#FFFFFF", 0.42, 0.62, { map: hotTex(), ...e });
  const plain = std("#B9BEC6", 0.36, 0.66, e);
  const tile = std("#16171A", 0.72, 0.1, { envMap: env, envMapIntensity: 0.4 });
  const fin = std("#FFFFFF", 0.5, 0.7, { map: finTex(), alphaTest: 0.5, side: THREE.DoubleSide, ...e });
  const finSide = std("#55595F", 0.45, 0.75, e);
  const bell = std("#3B3D42", 0.42, 0.75, { envMap: env, envMapIntensity: 0.8, side: THREE.DoubleSide });
  const raptor = std("#8A8E95", 0.3, 0.75, { envMap: env, envMapIntensity: 1.1, side: THREE.DoubleSide });
  const dark = std("#1E2024", 0.6, 0.4, { envMap: env, envMapIntensity: 0.5 });
  const flap = std("#8E949C", 0.4, 0.7, e);
  const raptorLip = std("#8A7A66", 0.38, 0.8, e);
  return { ship, boost, hot, plain, tile, fin, finSide, bell, dark, flap, raptorLip, raptor };
}, [env]);

export const Stack = ({ y = 0, env, glow = 0, aft = false }) => {
  const M = useStackMats(env);
  const G = useMemo(() => {
    const ship = lathe(shipProfile(), SHIP_H);
    const boost = lathe(boostProfile(), BOOST_H);
    const hot = new THREE.CylinderGeometry(R_STACK + 0.01, R_STACK + 0.01, HOT_H, SEG, 1, true);
    const bellG = new THREE.CylinderGeometry(0.42, 0.66, 1.7, 32, 1, true);
    const bells = [];
    const ring = (n, r, a0) => { for (let i = 0; i < n; i++) { const a = a0 + (i / n) * Math.PI * 2; bells.push([Math.sin(a) * r, Math.cos(a) * r]); } };
    ring(3, 0.85, 0); ring(10, 2.35, 0.2); ring(20, 3.75, 0.1);
    const aft = flapGeo(9.2, 4.6, 3.6, 0.42, 3.4);
    const fwd = flapGeo(6.4, 2.2, 2.5, 0.36, 3.2);
    const fin = new THREE.BoxGeometry(4.0, 1.2, 5.2);   // x = outward, y = up (cell depth), z = width
    const chine = new THREE.BoxGeometry(1.0, 30, 1.0);
    const raceway = new THREE.BoxGeometry(0.7, 60, 0.55);
    // v6 (Starbase on the mount): the Raptor 2 as it hangs under the booster — a bell (throat Ø 0.44 → exit Ø 1.3 over 2.2 m) under its
    //   powerhead; the aft skirt below the hull's base ring with the engine-bay heat shield
    const bellPts = []; for (let i = 0; i <= 24; i++) { const t = i / 24; bellPts.push(new THREE.Vector2(0.22 + 0.43 * Math.pow(t, 0.62), -t * 2.2)); }
    const raptor = new THREE.LatheGeometry(bellPts, 40);
    const lipG = new THREE.TorusGeometry(0.652, 0.03, 8, 40).rotateX(Math.PI / 2).translate(0, -2.2, 0);
    const head = new THREE.CylinderGeometry(0.32, 0.26, 1.1, 20);
    const skirt = new THREE.CylinderGeometry(R_STACK, R_STACK, 1.6, SEG, 1, true);
    return { ship, boost, hot, bellG, bells, aft, fwd, fin, chine, raceway, raptor, lipG, head, skirt };
  }, []);
  const yHot = BOOST_H, yShip = BOOST_H + HOT_H;
  // azimuth helpers: a part on the hull at world azimuth φ (deg), its local +x pointing outward
  const at = (phi, r, yy, el) => <group rotation={[0, (phi - 90) * D2R, 0]}><group position={[r, yy, 0]}>{el}</group></group>;
  // the aft flaps and forward flaps sit at the two edges of the tile field (φ 115° and 295°); the tile field's centre is φ 205°
  return (
    <group position={[0, y, 0]}>
      {/* SUPER HEAVY */}
      <mesh geometry={G.boost} material={M.boost} rotation={[0, Math.PI, 0]} />
      <mesh position={[0, 0.05, 0]} rotation={[Math.PI / 2, 0, 0]} material={M.dark}><circleGeometry args={[R_STACK - 0.14, 64]} /></mesh>
      {!aft && G.bells.map(([x, z], i) => <mesh key={i} geometry={G.bellG} material={M.bell} position={[x, -0.8, z]} />)}
      {aft && (
        <group>
          <mesh geometry={G.skirt} material={M.boost} position={[0, -0.8, 0]} />
          <mesh position={[0, -1.58, 0]} rotation={[Math.PI / 2, 0, 0]} material={M.dark}><circleGeometry args={[R_STACK - 0.02, 64]} /></mesh>
          {G.bells.map(([x, z], i) => (
            <group key={i} position={[x * 0.97, -1.6, z * 0.97]}>
              <mesh geometry={G.head} material={M.dark} position={[0, 0.3, 0]} />
              <mesh geometry={G.raptor} material={M.raptor} position={[0, -0.25, 0]} />
              <mesh geometry={G.lipG} material={M.raptorLip} position={[0, -0.25, 0]} />
            </group>
          ))}
        </group>
      )}
      {at(20, R_STACK + 0.12, 21, <mesh geometry={G.chine} material={M.plain} rotation={[0, Math.PI / 4, 0]} />)}
      {at(200, R_STACK + 0.12, 21, <mesh geometry={G.chine} material={M.plain} rotation={[0, Math.PI / 4, 0]} />)}
      {at(-62, R_STACK + 0.2, 34, <mesh geometry={G.raceway} material={M.plain} />)}
      {[45, 135, 225, 315].map((p) => (
        <React.Fragment key={p}>
          {at(p, R_STACK + 2.05, 65.6, <mesh geometry={G.fin} material={[M.finSide, M.finSide, M.fin, M.fin, M.finSide, M.finSide]} rotation={[0, 0, -0.06]} />)}
          {at(p, R_STACK + 0.25, 65.6, <mesh material={M.dark}><boxGeometry args={[0.7, 1.6, 1.8]} /></mesh>)}
        </React.Fragment>
      ))}
      {/* the hot-staging ring */}
      <mesh geometry={G.hot} material={M.hot} position={[0, yHot + HOT_H / 2, 0]} />
      {/* STARSHIP */}
      <group position={[0, yShip, 0]} rotation={[0, SHIP_TURN, 0]}>
        <mesh geometry={G.ship} material={M.ship} rotation={[0, Math.PI, 0]} />
        {[115, 295].map((p) => (
          <React.Fragment key={p}>
            {at(p, R_STACK - 0.1, 0.8, <mesh geometry={G.aft} material={M.flap} />)}
            {at(p, R_STACK - 0.1, 0.8, <mesh geometry={G.aft} material={M.tile} position={[0.05, 0.1, p === 115 ? -0.26 : 0.26]} scale={[0.97, 0.97, 0.4]} />)}
            {at(p + (p === 115 ? 18 : -18), R_STACK - 0.6, 34.6, <mesh geometry={G.fwd} material={M.flap} />)}
            {at(p + (p === 115 ? 18 : -18), R_STACK - 0.6, 34.6, <mesh geometry={G.fwd} material={M.tile} position={[0.05, 0.1, p === 115 ? -0.23 : 0.23]} scale={[0.97, 0.97, 0.4]} />)}
            {/* the hinge fairings (aerocovers) over each flap's root */}
            {at(p, R_STACK - 0.15, 5.2, <mesh material={M.flap} scale={[0.75, 4.9, 0.95]}><sphereGeometry args={[1, 32, 24]} /></mesh>)}
            {at(p + (p === 115 ? 18 : -18), R_STACK - 0.95, 37.6, <mesh material={M.flap} scale={[0.6, 3.4, 0.75]} rotation={[0, 0, 0.32]}><sphereGeometry args={[1, 32, 24]} /></mesh>)}
          </React.Fragment>
        ))}
      </group>
    </group>
  );
};
