// @ts-nocheck
// ★ V47 builder D — the data path's word timings (dates + cables share one place and one set). Frames only from wAt().
import { WIN, wAt } from "./windows";
import { ease } from "./kit";

let _t = null;
export const PATH_T = () => {
  if (_t) return _t;
  const W = WIN();
  const d0 = W.dates.start, c0 = W.cables.start, c1 = W.cables.end;
  const march = wAt("march 17", d0 - 8), april = wAt("april 8, 2022,", march);
  const coding = wAt("coding", c0 - 8), at = wAt("at", coding), eq = wAt("equifax", at), sent = wAt("sent", eq), lenders = wAt("lenders", sent);
  const some = wAt("some", lenders), wrong = wAt("wrong", some), credit = wAt("credit", wrong), scores = wAt("scores.", credit);
  const T = {
    d0, c0, c1, march, april,
    flip1: march - 8,          // the cover card turns: uncovered ≈ march − 1 … march
    flip2: april - 9,          // the March page turns: April uncovered ≈ april − 2 … april
    turn: april + 24,          // the camera leaves the calendar (April readable ≥ 0.7 s while framed, then still in view as it turns)
    coding, at, eq, sent, lenders, some, wrong, credit, scores,
    rise: coding + 14,         // the camera lifts off the console and looks down into the open tile
    dive: sent - 4,            // down through the tile into the plenum
    look: sent - 3,            // the same-place cut from the console to the view down into the open tile (alert up 30 f by then)
    under: sent + 12,          // following the pulse along the tray
    branch: some + 5,          // the cut onto the branch desk (the cable surfacing from the grommet)
    trayRed: wrong,
  };
  T.kvmQ = (f) => Math.round(ease(f, coding, coding + 6) * 6) / 6;
  T.red = (f) => Math.round(ease(f, wrong, wrong + 6) * 6) / 6;
  return (_t = T);
};
