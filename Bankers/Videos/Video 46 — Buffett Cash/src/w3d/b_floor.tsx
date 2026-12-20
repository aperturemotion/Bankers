// @ts-nocheck
// ★ V40 builder B — the whole ATARI FLOOR as the three stations see it (rev 1): the room (b_room), Wayne's drafting table among three more
//   (b_draft; theirs with plain warm lamps), and Wayne's desk with the electric typewriter beside his table (b_type). The typing schedule
//   is shared, so the page in the machine is the same page in every station (atari: as it will stand when `contract` begins; mark: as
//   `contract` left it).
import React from "react";
import { WIN, wAt } from "./windows";
import { Room } from "./b_room";
import { DraftTable } from "./b_draft";
import { Desk, DESK, Typewriter, makeSchedule } from "./b_type";

export const TABLE_AT = [0.3, 0, 0.6];
export const DESK_AT = [2.45, 0, 1.0];
export const TW_AT = [DESK_AT[0] + 0.02, DESK.h, DESK_AT[2] - 0.01];   // the typewriter on the desk (station-local)
const OTHERS = [[-2.6, 0.3, 0.14], [-2.5, -2.4, -0.06], [3.15, -2.2, 0.1]];
export const TC = () => {
  const w = WIN().contract;
  return { start: w.start, end: w.end, p45: wAt("45%", w.start), each: wAt("each", w.start), p10: wAt("10", w.start), tie: wAt("tie.", w.start) };
};
let SCH = null;
export const sched = () => { if (!SCH) { const t = TC(); SCH = makeSchedule({ pct: [t.p45, t.each, t.p10] }, t.start); } return SCH; };
/** the floor; `st` = the typewriter's state (defaults to the page as it stands at `contract`'s start) */
export const Floor = ({ sheet = "vellum", apple = 1, pen = null, manual = false, st }) => (
  <group>
    <Room />
    <DraftTable position={TABLE_AT} sheet={sheet} apple={apple} pen={pen} manual={manual} />
    {OTHERS.map(([x, z, ry], i) => <DraftTable key={i} position={[x, 0, z]} ry={ry} sheet="vellum" lamp="point" extras={false} />)}
    <Desk position={DESK_AT}>
      <Typewriter st={st ?? sched().at(TC().start)} position={[0.02, DESK.h, -0.01]} />
    </Desk>
  </group>
);
