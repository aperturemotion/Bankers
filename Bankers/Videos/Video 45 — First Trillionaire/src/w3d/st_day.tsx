// @ts-nocheck
// ★ V45 station DAY (builder B) — THE OPENING BELL.
//   "On June 12, SpaceX started trading on the Nasdaq. That day, Bloomberg and Forbes put Musk at about $1.1 trillion."
//   The Exchange's bell rostrum. The scene opens close on the desk calendar as THURSDAY JUNE 11 turns over to FRIDAY JUNE 12 2026, with the
//   bell's clockwork already winding behind it (the snail cam drawing the hammer back). The camera pulls back to the bell: the cam's step
//   lets go and the hammer strikes ON "started" — rebound, the bell swinging on its pin, ticker tape let go from above. Behind and above
//   hangs the split-flap board: SPACEX lands on "SpaceX", NASDAQ: SPCX on "Nasdaq.", and as the camera rises BLOOMBERG and FORBES land on
//   their names and the two gold rows $1.1 TRILLION on "$1.1 trillion." — the settled last framing, held to the hard cut.
//   SHOWPIECE (original to this film): the cam-and-hammer bell strike. Second mechanism: the split-flap board, every card really falling.
import React, { useMemo } from "react";
import * as THREE from "three";
import { WIN } from "./windows";
import { DustMotes, Shaft } from "./mx";
import { blobTex } from "./h_tex";
import { cueAt } from "../bnx/SfxLayer";
import { T45 } from "./b45_time";
import { Room } from "./b45_room";
import { Bell, BELL } from "./b45_bell";
import { Calendar, CAL } from "./b45_cal";
import { Board, BOARD } from "./b45_board";
import { Tape } from "./b45_tape";

const O = [400, 0, 0];
const at = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const KEY = [-4.2, 7.0, 5.2];

const Scene = ({ f }) => {
  const tg = useMemo(() => {
    const board = new THREE.Object3D(); board.position.set(0, BOARD.pos[1] + 0.85, BOARD.pos[2]);
    const bell = new THREE.Object3D(); bell.position.set(BELL.pos[0], 1.6, BELL.pos[2]);
    const blob = new THREE.MeshBasicMaterial({ map: blobTex(), transparent: true, opacity: 0.42, depthWrite: false });
    return { board, bell, blob };
  }, []);
  // the key's direction (for the haze shaft that lies along it)
  const kd = new THREE.Vector3(...KEY).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), kd), e = new THREE.Euler().setFromQuaternion(q);
  return (
    <group>
      <Room />
      <Bell f={f} />
      <Calendar f={f} />
      <Board f={f} />
      <Tape f={f} />
      {/* the board's own cool wash; a rim on the bell from behind right; one small warm practical left of the bell */}
      <primitive object={tg.board} /><primitive object={tg.bell} />
      <spotLight position={[-1.6, 6.6, 3.2]} target={tg.board} angle={0.3} penumbra={0.8} intensity={115} distance={16} decay={1.6} color="#D6E4FF" />
      <spotLight position={[1.5, 3.1, -2.2]} target={tg.bell} angle={0.42} penumbra={0.7} intensity={11} distance={7} decay={1.6} color="#BBD6FF" />
      <pointLight position={[-1.3, 2.2, 0.9]} intensity={0.9} distance={4.5} decay={2} color="#FFC889" />
      {/* contact shade under the bell's base and the calendar (the shadow map gives the crisp shadows; these seat the objects) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[BELL.pos[0], 1.0562, BELL.pos[2]]} material={tg.blob} userData={{ noShadow: true }}><planeGeometry args={[1.5, 0.8]} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[CAL.pos[0], 1.0562, CAL.pos[2] - 0.065]} material={tg.blob} userData={{ noShadow: true }}><planeGeometry args={[0.36, 0.3]} /></mesh>
      {/* always alive: dust in the key beam over the rostrum, a faint shaft along the key */}
      <DustMotes f={f} position={[0, 1.95, 0.1]} box={[1.7, 1.9, 1.6]} n={130} size={0.011} opacity={0.5} seed={45} />
      <DustMotes f={f} position={[0, 3.35, -1.7]} box={[2.4, 2.4, 1.6]} n={110} size={0.014} opacity={0.42} seed={12} />
      <group position={[-0.9, 3.05, 1.0]} rotation={e}><Shaft r0={0.5} r1={0.75} h={4.2} opacity={0.045} /></group>
    </group>
  );
};

const shots = () => {
  const w = WIN().day, t = T45();
  const S0 = { pos: [0.47, 1.425, 1.15], target: [0.3, 1.168, 0.171], fov: 30 };
  return [
    { a: w.start, b: w.start, cut: true, pos: at(S0.pos), target: at(S0.target), fov: S0.fov },
    // one pull-back from the calendar to the bell, settled for the strike ON "started"
    { a: w.start + 2, b: t.started + 3, pos: at([0.02, 2.0, 2.6]), target: at([0, 1.88, -0.25]), fov: 33 },
    { a: t.started - 18, b: t.nasdaq + 14, pos: at([0.0, 2.08, 2.95]), target: at([0, 1.93, -0.25]), fov: 33 },
    // "That day, Bloomberg and Forbes…": the camera rises up the board
    { a: t.nasdaq + 4, b: t.forbes, pos: at([0.0, 2.56, 3.08]), target: at([0, 2.72, -2.8]), fov: 33 },
    { a: t.forbes - 8, b: w.end + 38, pos: at([0.0, 2.66, 3.26]), target: at([0, 2.78, -2.8]), fov: 33 },
  ];
};
const sfx = () => {
  const t = T45(), w = WIN().day;
  // a run of cards ends ON its row's landing: the 2-s riffle's last card is the row's last card (entered late where the row started before the cut)
  const flaps = (land, vol, from = land - 60) => { const at = Math.max(from, w.start + 6); return { s: "b45_flaps", at, dur: land + 2 - at, skip: at - (land - 60), fadeIn: 8, fade: 0, vol }; };
  return [
    cueAt("ov_paper_unfold", w.start + 1, 14, 0.2),                                      // the calendar page turning over its rings
    { s: "b45_gear", at: t.drop - 30, dur: 31, skip: 8, fadeIn: 10, fade: 2, vol: 0.3 }, // the clockwork running as the cam draws the hammer back; cut by the release
    cueAt("thud", t.K, 14, 0.42),                                                        // the hammer meets the bell (a dull knock; no bell tone)
    flaps(t.land.spacex, 0.22, t.land.spacex - 22),
    flaps(t.land.nasdaq, 0.26, t.land.nasdaq - 40),
    cueAt("ov_paper_flutter", t.tape0 + 8, 28, 0.15),                                    // the first ticker tape through the key light
    flaps(t.land.bloom, 0.26, t.land.bloom - 40),
    flaps(t.land.forbes, 0.24, t.land.forbes - 14),
    flaps(t.land.fig1, 0.34, t.land.fig1 - 38),
    flaps(t.land.fig2, 0.3, t.land.fig2 - 5),
  ];
};

export const ST = {
  id: "day", origin: O, from: WIN().day.start - 8, to: WIN().day.end + 8,
  light: { target: [0, 1.55, -0.15], shadowBox: 1.3, keyI: 2.8, fillI: 0.45, rimI: 1.3, key: KEY },
  shots, Scene, sfx,
};
