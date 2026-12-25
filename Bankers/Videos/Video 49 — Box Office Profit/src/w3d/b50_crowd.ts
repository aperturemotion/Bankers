// @ts-nocheck
// ★ V49 builder B — WHO WALKS DOWN THE STREET TO THE CINEMA (frames 203–384): everyone goes away from us, towards the lit front at the end, each at its own pace.
//   z = place at film frame F0 (the first frame of the street). Three loose lanes; nobody overtakes. Neighbours never share a colour, there is ONE cape (ivory wool,
//   second person, near the lens). Overlaps, kiosk, ticket, walls, feet are proven by scratchpad/b50_check.ts: run it after every change here.
import { W0 } from "./b49_lay";
export const F0 = () => W0().start + 1;
const P = (v, x, z, pace, ph, o = {}) => ({ v, x, z, pace, ph, ...o });
export const CROWD = () => {
  const f0 = F0(), L = [
    // ── left lane ──
    P("A", -1.02, -1.55, 0.82, 0.10, { coat: "#F0B91E", pants: "#3F5F8C", hood: 1, yoke: 1, umb: "clear", look: [[f0 + 40, 26, -0.42, -0.05]] }),
    P("G", -1.24, -3.25, 0.76, 0.80, { coat: "#2E5FA3", pants: "#77685C", umb: "#23262F", hood: 1, k: 1.0, belt: 0 }),
    P("F", -1.04, -4.95, 0.87, 0.33, { coat: "#B9A2D6", umb: "#E07FA8", k: 0.99, head: -0.015 }),
    P("D", -1.24, -6.60, 0.83, 0.55, { coat: "#C06A34", pants: "#3D5275", umb: "clear", gloss: 0, mir: 1 }),
    P("C", -1.02, -8.20, 0.86, 0.25, { coat: "#7B4B8C", pants: "#46505F", hood: 1, belt: 0, pack: "#3A4A78", k: 0.99 }),
    P("A", -1.22, -9.85, 0.82, 0.90, { coat: "#3F78B8", pants: "#4A4650", umb: "#C9A23C", hood: 1, k: 0.97 }),
    P("I", -1.02, -11.50, 0.89, 0.05, { coat: "#F0B7BE", umb: "clear", k: 1.0 }),
    P("H", -1.20, -13.00, 0.87, 0.40, { coat: "#A8483E", pants: "#3E4658", hood: 1, k: 1.0 }),
    P("E", -1.04, -14.60, 0.95, 0.62, { coat: "#5D6B86", pants: "#4A4650", umb: "#E8E4DA", gloss: 0, k: 1.01 }),
    // ── middle lane ──
    P("B", 0.00, -1.62, 0.87, 0.30, { cape: "#E2D7C0", look: [[f0 + 14, 24, 0.40, -0.05], [f0 + 96, 30, -0.5, -0.08]] }),
    P("J", -0.14, -3.60, 0.76, 0.52, { coat: "#C2433A", pants: "#4A5568", umb: "clear", hood: 1, k: 1.0 }),
    P("I", 0.02, -5.70, 0.90, 0.85, { coat: "#3FA7C9", umb: "#E9E4DA", k: 1.01 }),
    P("H", -0.14, -7.25, 0.88, 0.15, { coat: "#8C93A0", pants: "#2F3F63", hood: 1, gloss: 0 }),
    P("A", 0.00, -9.00, 0.82, 0.60, { coat: "#E8E3D8", pants: "#3E4658", umb: "#B8323C", k: 0.99, mir: 1 }),
    P("F", -0.12, -10.75, 0.90, 0.45, { coat: "#D98A2E", umb: "clear", k: 0.98 }),
    P("C", -0.02, -12.30, 0.88, 0.90, { coat: "#B24D7E", pants: "#3E4658", hood: 1, belt: 0, k: 0.98 }),
    P("E", -0.12, -13.90, 0.96, 0.20, { coat: "#3B4668", pants: "#4A4650", umb: "#7FB4C8", gloss: 0 }),
    // ── right lane ──
    P("C", 0.98, 0.32, 0.86, 0.45, { coat: "#86AEDB", pants: "#7A6F60", hood: 1, belt: 0, pack: "#D9582A", look: [[f0 + 66, 28, -0.45, -0.04], [f0 + 122, 22, 0.35, 0]] }),
    P("D", 0.74, -2.30, 0.83, 0.05, { coat: "#33415F", pants: "#8C7A62", umb: "#C23A3A", gloss: 0, k: 1.0, head: 0.004 }),
    P("G", 0.88, -4.55, 0.77, 0.25, { coat: "#D9A23C", pants: "#565B66", umb: "#2C4F8E", hood: 1, k: 1.02 }),
    P("I", 0.92, -6.45, 0.90, 0.70, { coat: "#E9C9A8", umb: "clear", k: 0.99, head: 0.01 }),
    P("H", 1.02, -8.05, 0.84, 0.75, { coat: "#C97F4A", pants: "#3E4658", hood: 1, k: 0.98 }),
    P("F", 0.96, -9.80, 0.87, 0.95, { coat: "#7FC3CE", umb: "#F0ECE4", k: 1.0 }),
    P("A", 1.06, -11.60, 0.82, 0.15, { coat: "#B5342F", pants: "#3E4658", hood: 1, umb: "clear", k: 0.98 }),
    P("E", 0.96, -13.20, 0.94, 0.50, { coat: "#9A9084", pants: "#4A4650", umb: "#8A3550", gloss: 0, k: 1.0 }),
    P("J", 1.08, -15.10, 0.78, 0.60, { coat: "#4F86C4", pants: "#4A4650", umb: "#30333E", hood: 1, k: 1.0 }),
  ];
  return L.map((p, i) => ({ f0, seed: i + 3, ...p }));
};
