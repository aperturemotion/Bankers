// @ts-nocheck
// ★ V47 builder D (rev 2: D1) — the data path's word timings (dates + cables share one place, the server room). Frames only from wAt().
//   t.branch (= some + 5 = 402) is FIXED: builder B opens the lender's branch there out of the matching dark cable hole.
import { WIN, wAt } from "./windows";
import { ease } from "./kit";

let _t = null;
export const PATH_T = () => {
  if (_t) return _t;
  const W = WIN();
  const d0 = W.dates.start, c0 = W.cables.start, c1 = W.cables.end;
  const march = wAt("march 17", d0 - 8), april = wAt("april 8, 2022,", march);
  const coding = wAt("coding", c0 - 8), issue = wAt("issue", coding), at = wAt("at", coding), eq = wAt("equifax", at), sent = wAt("sent", eq), lenders = wAt("lenders", sent);
  const some = wAt("some", lenders), wrong = wAt("wrong", some), credit = wAt("credit", wrong), scores = wAt("scores.", credit);
  const T = {
    d0, c0, c1, march, april,
    flip1: march - 8,          // the cover card turns: uncovered ≈ march − 1 … march
    flip2: april - 9,          // the March page turns: April uncovered ≈ april − 2 … april
    turn: april + 14,          // the camera leaves the calendar for the aisle (APRIL / 8 / 2022 readable while it eases away)
    coding, issue, at, eq, sent, lenders, some, wrong, credit, scores,
    note: coding,              // the laptop's notification starts sliding in on "coding", lands by "issue"
    dive: at + 9,              // the camera leaves the laptop for the open floor tile
    under: sent + 4,           // in the plenum, following the tray
    branch: some + 5,          // the cut onto the branch desk (the cable surfacing from the grommet) — FIXED for builder B
    trayRed: wrong,
    // ★ DC rev 3: ONE camera move 235 → 454 (dc_campath.ts); the camera is under the floor from 370 (rev 3b): at `swap` the room above unmounts
    // and the lender's branch (standing over the same plenum) mounts; lights cross over swap … swap + 18
    swap: 384,
    up: 414,                   // the camera comes up through the branch's floor box with the blue cable
  };
  // the notification's slide: 0 → 1 over 6 f (eased), quantised to 8 steps (cached canvas states)
  T.noteQ = (f) => Math.round(ease(f, T.note, T.note + 6) * 8) / 8;
  T.kvmQ = T.noteQ;
  T.red = (f) => Math.round(ease(f, wrong, wrong + 6) * 6) / 6;
  return (_t = T);
};
