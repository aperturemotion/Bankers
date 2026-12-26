// @ts-nocheck
// ★ V49 builder E (build 2) — STADIUM: "On those numbers, it needs about $2.5 billion in ticket sales to break even."
//   We see a stadium turned into a giant open-air cinema, because the voice speaks of the TICKET SALES of AVENGERS: DOOMSDAY. The film on the giant screen is that film; in every sold seat somebody sits with a
//   movie ticket; near the lens three rows of guests watch from a terrace. From "it" to "in" 43 % of the seats light up, counted off like a fan round the screen, each one's ticket held up, and the wall says so. One ticket blows past the lens on "ticket". Then the film cuts to the
//   ticket booth, the camera flies into the screen, and we are there.
import React from "react";
import * as THREE from "three";
import { Place49, Redraw49, rawShots, sm } from "./e49_kit";
import { O, SC, A, E, pose, lit, SCR, T_FILL, T_NEEDS, T_43, T_FLIP } from "./e49_stadcam";
import { bowlGroup, U } from "./e49_bowlset";
import { City, HAZE } from "./e49_cityset";
import { Board } from "./e49_board";
import { FilmNight, LensTicket } from "./e50_film";
const envPaint = (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#1B2C58"); g.addColorStop(0.32, "#4A4F86"); g.addColorStop(0.45, "#A06A84"); g.addColorStop(0.5, "#E08A5E"); g.addColorStop(0.53, "#3A3A56"); g.addColorStop(1, "#141A2A"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = "rgba(255,214,150,0.95)"; c.fillRect(w * 0.72, h * 0.36, w * 0.07, h * 0.13); c.fillStyle = "rgba(200,220,255,0.6)"; for (const x of [0.14, 0.39]) c.fillRect(w * x, h * 0.26, w * 0.05, h * 0.07); };
const Lit = ({ f }) => { U.uN.value = lit(f); U.uHot.value = 1 - 0.85 * sm((f - T_43) / 14); return null; };
const Bowl = () => { const g = React.useMemo(bowlGroup, []); return <primitive object={g} />; };
const Scene = ({ f }) => {
  const on = f > A && f <= E;
  return (
    <group visible={on}>
      <Redraw49 /><Place49 on={on} id="stadium50" fog={HAZE} density={0.0052} env={0.55} paint={envPaint} /><Lit f={f} />
      {on && <>{[-1, 1].map((q) => <pointLight key={q} position={[q * 11 * SC, 15 * SC, (SCR.z + 13) * SC]} intensity={62} distance={44} decay={1.75} color="#FFCB94" />)}<pointLight position={[-5.5, 2.6, 1.5]} intensity={11} distance={18} decay={2} color="#FFB45E" />{/* the terrace's own lamps, over and behind its guests */}<pointLight position={[-0.4, 7.0, 10.6]} intensity={17} distance={9} decay={2} color="#FFDDB6" /></>}
      <group scale={[SC, SC, SC]}><Bowl /><City /><Board f={f} /><FilmNight f={f} />{on && <LensTicket f={f} />}</group>
    </group>
  );
};
export const ST = {
  id: "stadium", origin: O, from: A - 8, to: E + 8,
  light: { target: [0, 0, 0], shadowBox: 30, keyPos: [-22, 24, -10], keyI: 0.80, keyColor: "#C9B4E0", fillI: 1.25, rim: [10, 9, -30], rimI: 1.2 },
  shots: () => rawShots(pose, A, E),
  Scene,
  sfx: () => [
    { s: "meq_rise", at: T_FILL, dur: T_43 - T_FILL, rate: 71 / (T_43 - T_FILL), vol: 0.40, fadeIn: 12, fade: 8 },   // the tickets running round the seats
    { s: "n49_bank2", at: T_NEEDS, dur: 16, vol: 0.7 },        // the wall turns to NEEDS $2.5B
    { s: "n49_bank3", at: T_43, dur: 16, vol: 0.9 },           // 43 %: the last ticket is in its seat
    { s: "n49_bank1", at: T_FLIP, dur: 16, vol: 0.6 },         // the film cuts to the booth
  ],
};
