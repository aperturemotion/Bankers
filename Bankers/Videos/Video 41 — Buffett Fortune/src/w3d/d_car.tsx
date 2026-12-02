// @ts-nocheck
// ★ V40 builder D — a generic MID-1970s AMERICAN SEDAN (no make, no badges) parked under Wayne's carport: the long flat hood and
//   trunk, the formal upright C-pillar under a white VINYL top, quad rectangular headlamps either side of an egg-crate chrome grille,
//   the big chrome bumpers with their rubber strips, a chrome belt moulding and wheel-arch trim, door shut-lines and handles, wide
//   whitewall tyres on chrome hubcaps, wraparound tail lamps, CALIFORNIA blue plates. Light blue metallic paint (the world's blue).
//   The body is a side profile EXTRUDED across the car's width with a rounded bevel; the greenhouse is its own narrower extrusion in
//   tinted glass, the pillars and the vinyl roof laid over it. Car frame: front = +x, right = +z, ground y = 0. Length 5.4 m.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { plateTex } from "./d_tex";
import { SANS } from "./print_type";
// the maker's name in plain chrome block letters (REV1, Timur: "add the logo on the back" — the brand's name in letters, no emblem artwork)
const lettersTex = (word, key, w = 1024, h = 128) => canvasTex(key, w, h, (c) => {
  c.clearRect(0, 0, w, h); c.font = `700 ${h * 0.86}px ${SANS}`; c.textAlign = "center"; c.textBaseline = "middle";
  if ("letterSpacing" in c) c.letterSpacing = `${h * 0.18}px`;
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#FFFFFF"); g.addColorStop(0.45, "#B8C2CE"); g.addColorStop(0.55, "#6A7482"); g.addColorStop(1, "#E8EEF6");
  c.fillStyle = g; c.fillText(word, w / 2, h * 0.54);
});
const tailLampTex = () => canvasTex("d_car_tail74", 512, 160, (c, w, h) => {
  c.fillStyle = "#5A0A10"; c.fillRect(0, 0, w, h);
  for (let x = 6; x < w; x += 14) { const g = c.createLinearGradient(x, 0, x + 12, 0); g.addColorStop(0, "rgba(255,80,80,0.1)"); g.addColorStop(0.5, "rgba(255,120,120,0.4)"); g.addColorStop(1, "rgba(255,80,80,0.1)"); c.fillStyle = g; c.fillRect(x, 10, 12, h - 20); }
  c.fillStyle = "rgba(255,255,255,0.18)"; c.fillRect(0, 10, w, 10);
  c.strokeStyle = "#D8DEE6"; c.lineWidth = 12; c.strokeRect(6, 6, w - 12, h - 12);
});

export const CAR = { len: 5.4, wid: 1.98, wb: 2.92, wr: 0.36 };
const AX = CAR.wb / 2, WR = CAR.wr, HW = CAR.wid / 2;
const shapeFrom = (pts) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
const arch = (cx, r, cy, dir, n = 14) => Array.from({ length: n + 1 }, (_, k) => { const a = Math.PI - (k / n) * Math.PI; return [cx + Math.cos(a) * r * dir * -1, cy + Math.sin(a) * r]; });

const grilleTex = () => canvasTex("d_car_grille", 1024, 256, (c, w, h) => {
  c.fillStyle = "#14171C"; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 32) { const g = c.createLinearGradient(x, 0, x + 14, 0); g.addColorStop(0, "#E8EEF6"); g.addColorStop(0.5, "#8C96A4"); g.addColorStop(1, "#3A424E"); c.fillStyle = g; c.fillRect(x, 0, 12, h); }
  for (let y = 0; y < h; y += 64) { c.fillStyle = "#C8D0DA"; c.fillRect(0, y, w, 8); }
  c.strokeStyle = "#E8EEF6"; c.lineWidth = 14; c.strokeRect(7, 7, w - 14, h - 14);
});
const lampTex = () => canvasTex("d_car_lamp", 256, 192, (c, w, h) => {
  c.fillStyle = "#B8C2CE"; c.fillRect(0, 0, w, h);
  const g = c.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w * 0.5); g.addColorStop(0, "#FFFFFF"); g.addColorStop(0.5, "#C8D4E2"); g.addColorStop(1, "#6E7A8A"); c.fillStyle = g; c.fillRect(10, 10, w - 20, h - 20);
  c.strokeStyle = "rgba(255,255,255,0.5)"; c.lineWidth = 2; for (let x = 20; x < w - 10; x += 18) { c.beginPath(); c.moveTo(x, 12); c.lineTo(x, h - 12); c.stroke(); }
  c.strokeStyle = "#E8EEF6"; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
});
const tailTex = () => canvasTex("d_car_tail", 512, 128, (c, w, h) => {
  c.fillStyle = "#7A121A"; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 24) { c.fillStyle = "rgba(255,90,90,0.25)"; c.fillRect(x, 8, 10, h - 16); }
  c.fillStyle = "#E8EEF6"; c.fillRect(w * 0.42, 10, w * 0.16, h - 20);   // the reversing lamp
  c.strokeStyle = "#D8DEE6"; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
});
const tyreTex = () => canvasTex("d_car_tyre", 256, 256, (c, w, h) => {
  // the tyre's sidewall seen face-on: black rubber, the wide whitewall band, the rim's lip
  c.fillStyle = "#121314"; c.fillRect(0, 0, w, h);
  const cx = w / 2, cy = h / 2;
  c.fillStyle = "#EDEDE6"; c.beginPath(); c.arc(cx, cy, w * 0.43, 0, 7); c.fill();
  c.fillStyle = "#121314"; c.beginPath(); c.arc(cx, cy, w * 0.33, 0, 7); c.fill();
  c.fillStyle = "#2A2C30"; c.beginPath(); c.arc(cx, cy, w * 0.31, 0, 7); c.fill();
});
const hubTex = () => canvasTex("d_car_hub", 256, 256, (c, w, h) => {
  const cx = w / 2, cy = h / 2;
  const g = c.createRadialGradient(cx - 30, cy - 30, 4, cx, cy, w / 2); g.addColorStop(0, "#FFFFFF"); g.addColorStop(0.5, "#B4BECA"); g.addColorStop(1, "#5A6270"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2; c.strokeStyle = k % 2 ? "rgba(40,46,56,0.55)" : "rgba(255,255,255,0.6)"; c.lineWidth = 3; c.beginPath(); c.moveTo(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34); c.lineTo(cx + Math.cos(a) * 118, cy + Math.sin(a) * 118); c.stroke(); }
  c.fillStyle = "#D8DEE6"; c.beginPath(); c.arc(cx, cy, 30, 0, 7); c.fill(); c.fillStyle = "#6A7280"; c.beginPath(); c.arc(cx, cy, 12, 0, 7); c.fill();
});

export const Car70 = () => {
  const P = useMemo(() => {
    const paint = new THREE.MeshPhysicalMaterial({ color: "#7E9EC4", metalness: 0.45, roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.18, envMapIntensity: 1.0 });
    const chrome = new THREE.MeshStandardMaterial({ color: "#E6ECF4", metalness: 1, roughness: 0.14, envMapIntensity: 1.3 });
    const vinyl = new THREE.MeshStandardMaterial({ color: "#E8E6DE", roughness: 0.7, metalness: 0 });
    const glass = new THREE.MeshPhysicalMaterial({ color: "#3A4A60", metalness: 0.1, roughness: 0.04, envMapIntensity: 1.6, transparent: true, opacity: 0.38, depthWrite: false });
    const seat = new THREE.MeshStandardMaterial({ color: "#2A3A5A", roughness: 0.55 });
    const dash = new THREE.MeshStandardMaterial({ color: "#1E2838", roughness: 0.6 });
    const chevy = new THREE.MeshStandardMaterial({ map: lettersTex("CHEVROLET", "d_car_chevy"), transparent: true, alphaTest: 0.4, metalness: 0.9, roughness: 0.2, polygonOffset: true, polygonOffsetFactor: -2 });
    const nova = new THREE.MeshStandardMaterial({ map: lettersTex("NOVA", "d_car_nova", 512, 128), transparent: true, alphaTest: 0.4, metalness: 0.9, roughness: 0.2, polygonOffset: true, polygonOffsetFactor: -2 });
    const tail74 = new THREE.MeshStandardMaterial({ map: tailLampTex(), roughness: 0.2, metalness: 0.1, emissive: "#FF2A2A", emissiveIntensity: 0.06 });
    const black = new THREE.MeshStandardMaterial({ color: "#121418", roughness: 0.6 });
    const rubber = new THREE.MeshStandardMaterial({ color: "#1A1B1D", roughness: 0.85 });
    const grille = new THREE.MeshStandardMaterial({ map: grilleTex(), metalness: 0.7, roughness: 0.3 });
    const lamp = new THREE.MeshStandardMaterial({ map: lampTex(), metalness: 0.3, roughness: 0.15, emissive: "#C8D6EA", emissiveIntensity: 0.05 });
    const tail = new THREE.MeshStandardMaterial({ map: tailTex(), roughness: 0.25, metalness: 0.1 });
    const tyreFace = new THREE.MeshStandardMaterial({ map: tyreTex(), roughness: 0.8 });
    const hub = new THREE.MeshStandardMaterial({ map: hubTex(), metalness: 0.9, roughness: 0.22 });
    const plate = new THREE.MeshStandardMaterial({ map: plateTex(), roughness: 0.5, metalness: 0.2 });
    // the lower body's side profile (front +x), wheel arches cut from the sill
    const sill = 0.3, ar = 0.43, acy = WR;
    const pts = [[-2.62, sill], ...arch(-AX, ar, acy, -1).filter(([, y]) => y >= sill).map(([x, y]) => [x, y]), ...arch(AX, ar, acy, -1).filter(([, y]) => y >= sill), [2.6, sill], [2.68, 0.36], [2.7, 0.72], [2.64, 0.84], [2.2, 0.89], [1.05, 0.93], [-1.5, 0.94], [-2.55, 0.92], [-2.68, 0.84], [-2.68, 0.42]];
    // the arch helper runs right→left; build it left→right instead
    const archLR = (cx) => Array.from({ length: 15 }, (_, k) => { const a = Math.PI - (k / 14) * Math.PI; return [cx + Math.cos(a) * ar, acy + Math.sin(a) * ar]; }).filter(([, y]) => y >= sill - 0.001);
    const lower = [[-2.62, sill], [-AX - ar, sill], ...archLR(-AX), [AX - ar, sill], ...archLR(AX), [2.6, sill], [2.68, 0.36], [2.7, 0.72], [2.64, 0.84], [2.2, 0.89], [1.05, 0.935], [-1.5, 0.945], [-2.55, 0.925], [-2.69, 0.84], [-2.69, 0.42]];
    const body = new THREE.ExtrudeGeometry(shapeFrom(lower), { depth: CAR.wid - 0.08, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.035, bevelSegments: 3, curveSegments: 2 });
    body.translate(0, 0, -(CAR.wid - 0.08) / 2);
    // the greenhouse (narrower, the formal roofline): windshield raked, the C-pillar near upright
    const gh = [[-1.62, 0.93], [-1.05, 1.36], [0.35, 1.37], [1.08, 0.93]];
    const green = new THREE.ExtrudeGeometry(shapeFrom(gh), { depth: 1.5, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 });
    green.translate(0, 0, -0.75);
    const roof = new THREE.ExtrudeGeometry(shapeFrom([[-1.66, 1.12], [-1.07, 1.385], [0.3, 1.395], [0.36, 1.37], [-1.0, 1.36], [-1.5, 1.12]]), { depth: 1.54, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 1 });
    roof.translate(0, 0, -0.77);
    return { paint, chrome, vinyl, glass, seat, dash, chevy, nova, tail74, black, rubber, grille, lamp, tail, tyreFace, hub, plate, body, green, roof };
  }, []);
  const wheels = [[-AX, -1], [-AX, 1], [AX, -1], [AX, 1]];
  return (
    <group>
      <mesh geometry={P.body} material={P.paint} />
      <mesh geometry={P.green} material={P.glass} />
      <mesh geometry={P.roof} material={P.paint} />
      {/* the interior seen through the glass: front and rear bench seats, the dash with its cluster hood, the steering wheel, the rear shelf */}
      {[[0.05, 0.62], [-1.0, 0.6]].map(([x, hh]) => (
        <group key={x}>
          <mesh position={[x, 0.55, 0]} material={P.seat}><boxGeometry args={[0.55, 0.16, 1.5]} /></mesh>
          <mesh position={[x - 0.28, 0.55 + hh / 2, 0]} rotation-z={0.15} material={P.seat}><boxGeometry args={[0.12, hh, 1.5]} /></mesh>
        </group>
      ))}
      <mesh position={[0.82, 0.86, 0]} material={P.dash}><boxGeometry args={[0.35, 0.22, 1.56]} /></mesh>
      <mesh position={[0.7, 1.0, -0.38]} material={P.dash}><boxGeometry args={[0.12, 0.08, 0.42]} /></mesh>
      <mesh position={[0.5, 0.98, -0.38]} rotation-z={1.15} material={P.dash}><torusGeometry args={[0.19, 0.016, 8, 28]} /></mesh>
      <mesh position={[-1.5, 0.95, 0]} material={P.dash}><boxGeometry args={[0.32, 0.03, 1.4]} /></mesh>
      {/* the pillars over the glass: A, B (a thin chrome-edged post), and the vinyl-covered C; the drip rail */}
      {[-1, 1].map((sd) => (
        <group key={sd}>
          <mesh position={[0.7, 1.15, sd * 0.765]} rotation-z={-1.0} material={P.paint}><boxGeometry args={[0.52, 0.06, 0.025]} /></mesh>
          <mesh position={[-0.32, 1.15, sd * 0.768]} material={P.black}><boxGeometry args={[0.07, 0.44, 0.02]} /></mesh>
          <mesh position={[-1.3, 1.15, sd * 0.768]} rotation-z={0.73} material={P.vinyl}><boxGeometry args={[0.6, 0.2, 0.02]} /></mesh>
          <mesh position={[-0.35, 1.375, sd * 0.785]} material={P.chrome}><boxGeometry args={[1.45, 0.012, 0.012]} /></mesh>
          {/* the chrome belt moulding under the glass, the body-side moulding with its rubber insert, the rocker trim */}
          <mesh position={[-0.25, 0.945, sd * (HW - 0.005)]} material={P.chrome}><boxGeometry args={[2.7, 0.014, 0.02]} /></mesh>
          <mesh position={[0, 0.62, sd * (HW + 0.006)]} material={P.chrome}><boxGeometry args={[4.8, 0.032, 0.012]} /></mesh>
          <mesh position={[0, 0.62, sd * (HW + 0.013)]} material={P.black}><boxGeometry args={[4.7, 0.014, 0.006]} /></mesh>
          <mesh position={[0, 0.315, sd * (HW - 0.01)]} material={P.chrome}><boxGeometry args={[1.95, 0.03, 0.02]} /></mesh>
          {/* the door shut-lines (front and rear doors), the handles */}
          {[1.0, -0.33, -1.42].map((x) => <mesh key={x} position={[x, 0.62, sd * (HW + 0.003)]} material={P.black}><boxGeometry args={[0.008, 0.58, 0.004]} /></mesh>)}
          {[0.05, -1.2].map((x) => <mesh key={x} position={[x, 0.84, sd * (HW + 0.012)]} material={P.chrome}><boxGeometry args={[0.2, 0.03, 0.02]} /></mesh>)}
          {/* the outside mirror (driver's side only) */}
          {sd < 0 && <mesh position={[0.95, 1.02, sd * (HW + 0.07)]} material={P.chrome}><boxGeometry args={[0.1, 0.08, 0.12]} /></mesh>}
        </group>
      ))}
      {/* the front: the egg-crate grille between quad rectangular headlamps, the parking lamps in the bumper */}
      <mesh position={[2.738, 0.6, 0]} rotation-y={Math.PI / 2} material={P.grille}><planeGeometry args={[0.95, 0.26]} /></mesh>
      {[-1, 1].map((sd) => [0.56, 0.78].map((zz) => <mesh key={sd + "" + zz} position={[2.739, 0.6, sd * zz]} rotation-y={Math.PI / 2} material={P.lamp}><planeGeometry args={[0.2, 0.15]} /></mesh>))}
      <mesh position={[2.7, 0.75, 0]} material={P.chrome}><boxGeometry args={[0.03, 0.03, 1.86]} /></mesh>
      {/* the bumpers: chrome bars with rubber strips and their guards, the plates */}
      {[1, -1].map((sd) => (
        <group key={sd} position={[sd * 2.74, 0.4, 0]}>
          <mesh material={P.chrome}><boxGeometry args={[0.14, 0.2, 2.02]} /></mesh>
          <mesh position={[sd * 0.072, 0, 0]} material={P.rubber}><boxGeometry args={[0.012, 0.05, 1.9]} /></mesh>
          {[-0.45, 0.45].map((z) => <mesh key={z} position={[sd * 0.09, 0, z]} material={P.rubber}><boxGeometry args={[0.06, 0.16, 0.09]} /></mesh>)}
          <mesh position={[sd * 0.074, 0.0, 0]} rotation-y={sd * Math.PI / 2} material={P.plate}><planeGeometry args={[0.305, 0.152]} /></mesh>
        </group>
      ))}
      {/* the tail lamps wrapping the rear panel */}
      {/* the tail: two wide lamps in chrome bezels either side, CHEVROLET in chrome letters between them, NOVA on each rear fender, the
          trunk lid's lock, the exhaust tip under the bumper */}
      {[-1, 1].map((sd) => (
        <group key={sd}>
          <mesh position={[-2.736, 0.705, sd * 0.64]} material={P.chrome}><boxGeometry args={[0.03, 0.17, 0.54]} /></mesh>
          <mesh position={[-2.753, 0.705, sd * 0.64]} rotation-y={-Math.PI / 2} material={P.tail74}><planeGeometry args={[0.5, 0.135]} /></mesh>
          <mesh position={[-2.2, 0.74, sd * (HW + 0.004)]} rotation-y={sd > 0 ? 0 : Math.PI} material={P.nova}><planeGeometry args={[0.24, 0.06]} /></mesh>
        </group>
      ))}
      <mesh position={[-2.731, 0.71, 0]} rotation-y={-Math.PI / 2} material={P.chevy}><planeGeometry args={[0.66, 0.075]} /></mesh>
      <mesh position={[-2.73, 0.8, 0]} rotation-z={Math.PI / 2} material={P.chrome}><cylinderGeometry args={[0.018, 0.018, 0.02, 14]} /></mesh>
      <mesh position={[-2.62, 0.24, 0.6]} rotation-z={Math.PI / 2} material={P.chrome}><cylinderGeometry args={[0.03, 0.03, 0.22, 12]} /></mesh>
      {/* the wheels: tyre (tread) + whitewall face + hubcap */}
      {wheels.map(([x, sd]) => (
        <group key={x + "" + sd} position={[x, WR, sd * (HW - 0.12)]}>
          <mesh rotation-x={Math.PI / 2} material={P.rubber}><cylinderGeometry args={[WR, WR, 0.22, 28]} /></mesh>
          <mesh position={[0, 0, sd * 0.111]} rotation-y={sd > 0 ? 0 : Math.PI} material={P.tyreFace}><circleGeometry args={[WR - 0.003, 28]} /></mesh>
          <mesh position={[0, 0, sd * 0.118]} rotation-x={Math.PI / 2} material={P.hub}><cylinderGeometry args={[0.2, 0.21, 0.012, 24]} /></mesh>
        </group>
      ))}
      {/* the underbody (dark, so the sill never shows light through) */}
      <mesh position={[0, 0.28, 0]} material={P.black}><boxGeometry args={[5.0, 0.1, 1.7]} /></mesh>
    </group>
  );
};
