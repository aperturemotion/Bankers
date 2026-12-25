// @ts-nocheck
// ★ V47 rev 2 builder I2 — QUESTION (1856–2078): "So be honest. / How often do you check your credit score? / Tell us below."
//   Cut in (1856) on the living room at night: the velvet sofa with its pillows, the two paintings under their picture light, the lamp,
//   the walnut coffee table with the fruit plate, the books, the remote and the phone; "So be honest." drifts slowly in over the table.
//   Second movement: on "How often" the camera glides down over the table to the phone lying face up; it wakes on "How" (1896) to its
//   home screen; on "check" (1916) the notification "Check your score" drops in from the top — settled and readable from ≈ 1920 to the
//   close; a slow push keeps moving to 2086 (the BANKER$ close covers from ≈ 1980).
import React from "react";
import { WIN, wAt } from "./windows";
import { LivingSet, phPt } from "./ieq_living";
import { glidePath } from "./dq_cam";

export const O_LIVING = [2400, 0, 300];
const w0 = WIN().question;
const W = (p) => [p[0] + O_LIVING[0], p[1] + O_LIVING[1], p[2] + O_LIVING[2]];
// a camera d metres from a point on the phone's glass (v up the phone), el radians above the table, az round from +z (the phone's bottom side)
const overPhone = (d, el, az = 0.0, du = 0, dv = 0.04) => { const t = phPt(du, dv); return { target: W(t), pos: W([t[0] + d * Math.cos(el) * Math.sin(az), t[1] + d * Math.sin(el), t[2] + d * Math.cos(el) * Math.cos(az)]) }; };
// ★ rev 3 (Timur: "camera movements should be smooth without any shakiness and too fast movements"): ONE glide (dq_cam.glidePath) —
//   cut in on the sofa already drifting ("So be honest."), one eased descent over the coffee table to the phone that lands as the
//   notification reads ("check"), and the same move carries on as a very slow push on the phone under the BANKER$ close to the last
//   frame. Per-frame shots run past the film's end, so Main's generic OUTRO pull-back (it hit 95 px/f from 0.25 m) never engages:
//   the end travel is this station's own slow, eased push; the close's timing (Main.CLOSE_AT) is untouched.
const shots = () => {
  const K = (pos, target, fov) => ({ pos: W(pos), target: W(target), fov });
  const s0 = w0.start + 1, fCheck = wAt("check", 1905);
  return glidePath([
    K([0.45, 1.0, 1.1], [0.02, 0.6, -0.85], 40),
    K([0.3, 1.0, 0.68], [0.08, 0.45, -0.2], 37),
    { ...overPhone(0.34, 0.97, 0.08, 0, -0.08), fov: 34 },
  ], QSPEED(s0, fCheck), { from: s0, to: w0.end + 12, cutAt: w0.start });
};
// the image speed: from rest at the cut, the glide (peak ≈ 1890), a long ease-out that brings the phone in while it wakes ("How") and the
// notification drops ("check"), slow under "Tell us below.", and a last, almost still push under the close to the final frame
const QSPEED = (s0, fCheck) => [[s0, 0.0], [s0 + 17, 0.85], [s0 + 35, 1], [s0 + 60, 0.8], [fCheck + 33, 0.4], [fCheck + 68, 0.12], [w0.end, 0.0]];
const Scene = ({ f }) => <LivingSet f={f} />;
export const ST = {
  id: "question", origin: O_LIVING, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, 0.5, -0.4], shadowBox: 3, keyI: 0.6, fillI: 0.3, rimI: 0.5, key: [-2.0, 3.2, 2.2] },
  shots, Scene, sfx: () => [],
};
