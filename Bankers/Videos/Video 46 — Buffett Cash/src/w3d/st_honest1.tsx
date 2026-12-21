// @ts-nocheck
// ★ V46 builder B — HONEST1 (1473–1633): "Now, the honest part. Supporters call the cash dry powder, ready for a giant deal."
//   · cut onto the closed round vault door in the plaza (BERKSHIRE HATHAWAY INC. on its face), a slow push;
//   · right after "Now," the wheel spins and the door swings out on its hinge (100°, ≤ 2°/f) — the loads of Treasury-strapped bricks
//     inside are lit by the vault's lamps; the camera drifts left and in, looking through the doorway;
//   · "Supporters call the cash" — the push reaches the doorway: the front load; "dry powder," (1552) its paper band DRY POWDER arrives;
//   · "ready for a giant deal." (1588–1633) the camera pulls back across the plaza, rising over the big architectural model of a
//     factory with its rail sidings and warehouse, and settles behind it: the business in front, the open vault beyond.
import { WIN } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { HonestScene, O_H, Wh, T1, LIGHT } from "./b47_honest";

const Scene = ({ f }) => <HonestScene f={f} who={1} />;
const shots = () => {
  const t = T1();
  return [
    { a: t.s0, b: t.s0, cut: true, pos: Wh([-1.2, 3.35, 10.9]), target: Wh([-0.1, 3.4, 0]), fov: 44 },
    // the drift right while the door opens (kept back: V's leaf swings out to the right, its free edge reaching z ≈ 7)
    { a: t.s0 + 1, b: t.sup + 6, pos: Wh([-2.3, 3.0, 10.6]), target: Wh([0.2, 2.75, -1.0]), fov: 44 },
    // into the doorway: the front load and its band
    { a: t.sup - 2, b: t.dry + 8, pos: Wh([-0.85, 2.6, 3.9]), target: Wh([0.0, 1.95, -2.6]), fov: 44 },
    { a: t.dry + 8, b: t.ready + 2, pos: Wh([-0.8, 2.62, 3.5]), target: Wh([0.0, 1.97, -2.6]), fov: 44 },
    // "ready for a giant deal.": the pull-back across the plaza, over the model, settling behind it
    { a: t.ready - 6, b: t.end - 4, pos: Wh([-1.2, 4.6, 19.2]), target: Wh([0.0, 0.6, 10.2]), fov: 48 },
    { a: t.end - 6, b: t.end + 8, pos: Wh([-1.4, 4.6, 19.4]), target: Wh([-0.05, 0.6, 10.3]), fov: 48 },
  ];
};
const sfx = () => {
  const t = T1();
  return [
    cueAt("b45_gear", t.now - 4, 18, 0.3),     // the control wheel spinning (wheelAt: now-4 .. now+14, ≤ 6°/f)
    cueAt("e45_latch", t.now + 10, 13, 0.3),   // the bolts clear as the door starts to swing
    cueAt("a45_rumble", t.now + 15, 70, 0.15), // the heavy door swinging (doorDeg: now+10 .. now+85)
  ];
};
const w0 = WIN().honest1;
export const ST = { id: "honest1", origin: O_H, from: w0.start - 8, to: w0.end + 8, light: LIGHT, shots, Scene, sfx };
