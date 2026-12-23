// @ts-nocheck
// ★ V48 builder A — the street's cars: builder D's detailed cars (d48_car, imported unchanged), at the places a48_town lists; the ones the camera meets closest in the detailed cut.
import React, { useMemo } from "react";
import { Fleet, carMats, carGeo } from "./d48_car";
import { mats48, glows } from "./a48_kit";
import { townGroup } from "./a48_town";
const ZERO = () => ({ p: [0, 0, 0], ry: 0, rx: 0, roll: 0 });
export const NearCars = () => {
  const L = townGroup().near, mats = useMemo(() => { const s = mats48().snow.clone(); s.vertexColors = false; return carMats(true, s); }, []);
  const G = useMemo(() => glows(L.filter((c) => c.on && c.ry < 1).flatMap((c) => { const g = carGeo(c.k, c.hi); return [-1, 1].map((q) => { const n = c.ry > 1 ? -1 : 1; return [c.p[0] + n * q * g.tailX * c.s, c.p[1] + g.tailY * c.s, c.p[2] + n * (g.L / 2 + 0.05) * c.s, 0.62, "#FF2A18"]; }); }).concat(L.filter((c) => c.run && c.ry > 1).flatMap((c) => [-1, 1].map((q) => [c.p[0] + q * 0.66 * c.s, c.p[1] + 0.72 * c.s, c.p[2] + (carGeo(c.k, c.hi).L / 2 + 0.03) * c.s, 0.55, "#FFE9C4"]))), { opacity: 0.8, fog: true }), []);
  return <group>{L.map((c, i) => <group key={i} position={c.p} rotation={[0, c.ry, 0]} scale={c.s}><Fleet cars={[{ k: c.k, hi: c.hi, c: c.c, snow: true }]} pose={ZERO} mats={mats} /></group>)}<primitive object={G} /></group>;
};
