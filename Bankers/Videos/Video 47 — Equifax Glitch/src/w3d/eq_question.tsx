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

export const O_LIVING = [2400, 0, 300];
const w0 = WIN().question;
const W = (p) => [p[0] + O_LIVING[0], p[1] + O_LIVING[1], p[2] + O_LIVING[2]];
// a camera d metres from a point on the phone's glass (v up the phone), el radians above the table, az round from +z (the phone's bottom side)
const overPhone = (d, el, az = 0.0, du = 0, dv = 0.04) => { const t = phPt(du, dv); return { target: W(t), pos: W([t[0] + d * Math.cos(el) * Math.sin(az), t[1] + d * Math.sin(el), t[2] + d * Math.cos(el) * Math.cos(az)]) }; };
const shots = () => {
  const fHow = wAt("how", 1880), fCheck = wAt("check", 1905);
  return [
    { a: w0.start, b: w0.start, cut: true, pos: W([0.62, 1.12, 1.85]), target: W([-0.2, 0.86, -1.3]), fov: 40 },
    { a: w0.start + 1, b: w0.start + 40, pos: W([0.54, 1.04, 1.55]), target: W([-0.14, 0.72, -1.05]), fov: 38 },
    { raw: true, a: w0.start + 2, b: fCheck + 2, ...overPhone(0.28, 1.16, 0.08, 0, 0.18), fov: 34 },
    { raw: true, a: fCheck - 4, b: w0.end + 12, ...overPhone(0.25, 1.2, 0.06, 0, 0.2), fov: 34 },
  ];
};
const Scene = ({ f }) => <LivingSet f={f} />;
export const ST = {
  id: "question", origin: O_LIVING, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, 0.5, -0.4], shadowBox: 3, keyI: 0.6, fillI: 0.3, rimI: 0.5, key: [-2.0, 3.2, 2.2] },
  shots, Scene, sfx: () => [],
};
