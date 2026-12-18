// @ts-nocheck
// ★ V45 builder B — THE DESK CALENDAR on the rostrum (local frame: origin on the rostrum top under the tent's front foot, facing +z).
//   A flip-over tent calendar: two navy-leather boards hinged at the top (a brass piano hinge), brass foot rails and spreaders, a pad of
//   day pages on two brass rings. THURSDAY JUNE 11 is turning over the rings as the scene opens (its foot swings forward, up and over;
//   the page bows against the air and its hole rides round the ring) and lies down on the back board — FRIDAY JUNE 12 2026 is the date.
import React, { useMemo } from "react";
import * as THREE from "three";
import { smoother } from "./kit";
import { brass, steel } from "./p45_props";
import { bevelBox } from "./mx";
import { PAGE, calPage, padEdge, leatherTex } from "./b45_tex";
import { T45 } from "./b45_time";

const TILT = 15 * Math.PI / 180, BH = 0.257, BT = 0.008, PAD = 0.006;
const RC = [0.253, -0.004], RR = 0.016;                 // the rings' centre (y, z in the front board's frame) and radius
const PEND = -331 * Math.PI / 180;                      // the turned page lies on the back board
const HOLE = (52 / 1236) * PAGE.h;                      // the punched holes sit this far under the page's head
// ★ upgrade: centred under the bell (was x 0.3), so the move up to the bell is one centred crane: the calendar leaves through the
//   middle of the frame's foot and never hangs cut in a corner under the caption
export const CAL = { pos: [-0.05, 1.05, 0.26], yaw: 0.05 };

let CM = null;
const cmats = () => {
  if (CM) return CM;
  const today = calPage("FRIDAY", 12, true), yest = calPage("THURSDAY", 11, false), lea = leatherTex(), edge = padEdge();
  today.anisotropy = 16; yest.anisotropy = 8;
  CM = {
    today: new THREE.MeshStandardMaterial({ map: today, roughness: 0.82, envMapIntensity: 0.35 }),
    yest: new THREE.MeshStandardMaterial({ map: yest, roughness: 0.82, envMapIntensity: 0.35 }),
    back: new THREE.MeshStandardMaterial({ color: "#EFEADB", roughness: 0.85, side: THREE.BackSide, envMapIntensity: 0.3 }),
    edge: new THREE.MeshStandardMaterial({ map: edge, roughness: 0.9 }),
    leather: new THREE.MeshStandardMaterial({ map: lea, roughness: 0.62, envMapIntensity: 0.5 }),
  };
  return CM;
};
const SEG = 14;
export const Calendar = ({ f }) => {
  const M = cmats(), B = brass(0.26), BP = brass(0.2), t = T45();
  const u = smoother((f - t.flip[0]) / (t.flip[1] - t.flip[0]));
  const lift = 0.05 * Math.exp(-Math.max(0, f - t.flip[1]) / 5) * Math.abs(Math.sin(Math.max(0, f - t.flip[1]) / 2.6));   // it pats down on the back board
  const phi = PEND * u + lift, beta = Math.PI * u;
  const A = [RC[0] + RR * Math.sin(beta), RC[1] + RR * Math.cos(beta)];
  // the turning page: a strip bowed against the air (its foot lags), re-shaped every frame
  const page = useMemo(() => { const g = new THREE.PlaneGeometry(PAGE.w, PAGE.h, 1, SEG); g.translate(0, HOLE - PAGE.h / 2, 0); return g; }, []);
  const bow = 1.6 * Math.sin(Math.PI * u) * (1 - 0.35 * u);
  const P = page.attributes.position;
  for (let i = 0; i < P.count; i++) { const s = Math.max(0, -P.getY(i)); P.setZ(i, -bow * s * s); }
  P.needsUpdate = true; page.computeVertexNormals();
  const ring = useMemo(() => { const g = new THREE.TorusGeometry(RR, 0.0017, 12, 56); g.rotateY(Math.PI / 2); return g; }, []);
  const ball = useMemo(() => new THREE.SphereGeometry(0.0075, 20, 14), []);
  return (
    <group position={CAL.pos} rotation={[0, CAL.yaw, 0]}>
      <group position={[0, 0.0026, 0]} rotation={[-TILT, 0, 0]}>
        {/* the front board, the pad (today's page is its face), the rings */}
        <mesh geometry={bevelBox(0.215, BH, BT, 0.003, 3)} material={M.leather} position={[0, BH / 2, -BT / 2]} />
        <mesh position={[0, 0.0155 + PAGE.h / 2, PAD / 2]} material={[M.edge, M.edge, M.edge, M.edge, M.today, M.edge]}><boxGeometry args={[PAGE.w, PAGE.h, PAD]} /></mesh>
        {[-1, 1].map((s) => <mesh key={s} geometry={ring} material={BP} position={[s * PAGE.holeX, RC[0], RC[1]]} />)}
        {/* the hinge at the apex and the back board */}
        <mesh rotation={[0, 0, Math.PI / 2]} position={[0, BH - 0.002, -BT / 2]} material={B}><cylinderGeometry args={[0.0046, 0.0046, 0.2, 20]} /></mesh>
        {[-1, 1].map((s) => <mesh key={"k" + s} geometry={ball} material={BP} position={[s * 0.104, BH - 0.002, -BT / 2]} />)}
        <group position={[0, BH, -BT / 2]} rotation={[2 * TILT, 0, 0]}>
          <mesh geometry={bevelBox(0.215, BH, BT, 0.003, 3)} material={M.leather} position={[0, -BH / 2, -0.0005]} />
        </group>
        {/* THURSDAY JUNE 11, turning over */}
        <group position={[0, A[0], A[1]]} rotation={[phi, 0, 0]}>
          <mesh geometry={page} material={M.yest} />
          <mesh geometry={page} material={M.back} />
        </group>
      </group>
      {/* the foot rails (each board stands in one), their ball feet, the two spreaders that hold the tent open */}
      {[0.001, -2 * BH * Math.sin(TILT) + 0.003].map((z, i) => (
        <group key={i} position={[0, 0, z - 0.004]}>
          <mesh geometry={bevelBox(0.232, 0.011, 0.02, 0.003, 3)} material={B} position={[0, 0.0075, 0]} />
          {[-1, 1].map((s) => <mesh key={s} geometry={ball} material={BP} position={[s * 0.106, 0.008, i ? -0.008 : 0.008]} />)}
        </group>
      ))}
      {[-1, 1].map((s) => <mesh key={"sp" + s} geometry={bevelBox(0.005, 0.005, 2 * BH * Math.sin(TILT) - 0.02, 0.0015, 2)} material={steel(0.3)} position={[s * 0.111, 0.0075, -BH * Math.sin(TILT) - 0.002]} />)}
    </group>
  );
};
