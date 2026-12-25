// @ts-nocheck
// ★ V49 builder E — STADIUM: "On those numbers, it needs about $2.5 billion in ticket sales to break even." The film's one fill chart: an empty bowl of exactly 40,000 seats at
//   dusk; from "it" to "sales" the seats light gold, section by section, and stop at exactly 17,200 (43 %). The last one to light is seat 43, and the camera has come down to it.
import React from "react";
import * as THREE from "three";
import { Place49, Redraw49, rawShots, Halo, sm } from "./e49_kit";
import { O, SC, A, E, LEN, pose, lit, T_SOLD, T_FILL, T_NEEDS, T_43 } from "./e49_stadcam";
import { bowlGroup, U } from "./e49_bowlset";
import { City, HAZE } from "./e49_cityset";
import { Board } from "./e49_board";

const envPaint = (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#17305E"); g.addColorStop(0.34, "#3A5B96"); g.addColorStop(0.47, "#8A86A8"); g.addColorStop(0.5, "#C58F7E"); g.addColorStop(0.53, "#33425E"); g.addColorStop(1, "#141E30"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = "rgba(225,238,255,0.9)"; for (const x of [0.14, 0.39, 0.62, 0.88]) c.fillRect(w * x, h * 0.30, w * 0.025, h * 0.05); };
const Lit = ({ f }) => { U.uN.value = lit(f); U.uHot.value = 1 - 0.85 * sm((f - T_43) / 14); return null; };
const Bowl = () => { const g = React.useMemo(bowlGroup, []); return <group><primitive object={g} />{g.userData.halos.map((p, i) => <React.Fragment key={i}><Halo p={p} s={46 * 1} color="#BBD4FF" k={0.42} /><Halo p={p} s={17} color="#FFFFFF" k={0.5} /></React.Fragment>)}{g.userData.lamps.filter((_, i) => i % 2 === 0).map((p, i) => <Halo key={"l" + i} p={p} s={3.4} color="#E6F0FF" k={0.75} />)}</group>; };
const Scene = ({ f }) => {
  const on = f > A && f <= E;
  return (
    <group visible={on}>
      <Redraw49 /><Place49 on={on} id="stadium" fog={HAZE} density={0.0058} env={0.55} paint={envPaint} /><Lit f={f} />
      <group scale={[SC, SC, SC]}><Bowl /><City /><Board f={f} /></group>
    </group>
  );
};
export const ST = {
  id: "stadium", origin: O, from: A - 8, to: E + 8,
  light: { target: [0, 0, 0], shadowBox: 30, keyPos: [-22, 30, 10], keyI: 0.95, keyColor: "#A9C2F2", fillI: 0.98, rim: [16, 12, -30], rimI: 1.1 },
  shots: () => rawShots(pose, A, E),
  Scene,
  sfx: () => [
    { s: "meq_rise", at: T_FILL, dur: T_43 - T_FILL, rate: 71 / (T_43 - T_FILL), vol: 0.45, fadeIn: 12, fade: 8 },   // the light running round the bowl
    { s: "n49_bank1", at: T_FILL + 1, dur: 16, vol: 0.8 },     // the first section comes on
    { s: "n49_bank2", at: T_NEEDS, dur: 16, vol: 0.8 },        // NEEDS $2.5B rolls up on the board
    { s: "n49_bank3", at: T_43, dur: 16, vol: 1.0 },           // the last seat, 43: the light stops
  ],
};
