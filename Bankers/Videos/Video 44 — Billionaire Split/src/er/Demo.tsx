// @ts-nocheck
// A component test reel for the editorial kit (no voice): every beat kind once, so the look and the transitions can be judged in stills.
import React from "react";
import { Film } from "./Film";
import { Footage, Build, Slam, Echo, NumberCard, Framed, Collage, CutOut, LogoCard, DocCard, IconRow, Grid } from "./kit";
import { C } from "./theme";

const ROCKET = "M50 4 C60 16 64 30 64 46 L64 70 L74 82 L74 92 L62 86 L38 86 L26 92 L26 82 L36 70 L36 46 C36 30 40 16 50 4 Z";
const B = (from, to, o) => ({ from, to, ...o });
export const BEATS = [
  B(0, 24, { id: "num", bg: "white", light: true, cap: false, draw: (f, len) => (<>
    <Echo text="BILLION" f={f} color={C.ink} size={420} y={1150} op={0.07} font="shout" />
    <NumberCard value={156} roll={14} f={f} prefix="$" size={330} y={760} color={C.ink} />
    <CutOut s="demo/bill100.png" f={f} len={len} x={540} y={1000} w={760} rot={-6} at={6} />
    <Slam text="BILLION" f={Math.max(0, f - 10)} len={len} color={C.ink} size={230} y={1260} />
  </>) }),
  B(24, 48, { id: "foot1", enter: "cut", credit: "Video: NASA (public domain)", draw: (f, len) => <Footage s="demo/clip1.mp4" video f={f} len={len} grade="cool" push={[1.05, 1.15]} focus={[50, 50]} /> }),
  B(48, 66, { id: "slam", bg: "blue", enter: "flash", cap: false, draw: (f, len) => <Slam text="IT ISN'T" f={f} len={len} /> }),
  B(66, 96, { id: "framed", bg: "navy", enter: "cut", cap: false, draw: (f, len) => (<>
    <Build words={[{ t: "Three", at: 0 }]} f={f} size={70} y={560} />
    <Framed s="demo/clip1.mp4" video startFrom={90} f={f} len={len} y={900} w={900} h={506} grade="duo" delay={2} />
    <Build words={[{ t: "launches", at: 8 }]} f={f} size={70} y={1240} />
  </>) }),
  B(96, 130, { id: "build", bg: "white", light: true, enter: "whip", cap: false, draw: (f) => (
    <Build words={[{ t: "And", at: 0 }, { t: "people", at: 4, s: 3.4, w: 800 }, { t: "choose", at: 10 }, { t: "what", at: 14 }, { t: "they", at: 18 }, { t: "trust.", at: 22, font: "accent", s: 1.5, color: C.blue }]} f={f} size={56} y={900} color={C.ink} cursor />
  ) }),
  B(130, 166, { id: "doc", bg: "navy", enter: "punch", cap: false, draw: (f, len) => (
    <DocCard f={f} len={len} head="Berkshire Hathaway · News release · July 14, 2026" title="My children are unfortunately growing older." lines={["A test document card: the key phrase is marked", "in light blue and the page pushes in."]} mark={{ line: "t", a: 15, b: 44 }} source="Source: company release (test)" />
  ) }),
  B(166, 196, { id: "icons", bg: "navy", enter: "cut", cap: false, draw: (f) => (<>
    <NumberCard value={3} f={f} size={240} y={720} sub="failed launches" />
    <IconRow n={4} f={f} path={ROCKET} fail={[{ i: 0, at: 6 }, { i: 1, at: 10 }, { i: 2, at: 14 }]} lit={[{ i: 3, at: 22 }]} />
  </>) }),
  B(196, 226, { id: "collage", enter: "glitch", draw: (f, len) => (<>
    <Footage s="demo/still1.jpg" f={f} len={len} grade="duo2" push={[1.1, 1.18]} />
    <Collage f={f} len={len} items={[
      { s: "demo/still1.jpg", x: 330, y: 640, w: 520, h: 330, rot: -4, at: 0, grade: "bw" },
      { s: "demo/clip1.mp4", video: true, startFrom: 200, x: 740, y: 820, w: 480, h: 300, rot: 3, at: 4, grade: "cool" },
      { s: "demo/still1.jpg", x: 420, y: 1010, w: 560, h: 340, rot: 2, at: 8, grade: "thermal" },
    ]} />
  </>) }),
  B(226, 250, { id: "grid", enter: "cut", draw: (f, len) => (
    <Grid f={f} len={len} items={Array.from({ length: 6 }, (_, i) => ({ s: i % 2 ? "demo/still1.jpg" : "demo/clip1.mp4", video: i % 2 === 0, startFrom: i * 40, at: i * 2, grade: ["cool", "bw", "duo", "cool", "duo2", "bw"][i] }))} />
  ) }),
];
const CAPS = [{ from: 24, to: 36, text: "SpaceX had launched" }, { from: 36, to: 48, text: "three rockets." }, { from: 196, to: 226, text: "demanded he stop" }, { from: 226, to: 250, text: "every one of them" }];
export const DEMO_CLOSE = 250;
export const DEMO_TOTAL = 310;
export const Demo = ({ solo }) => <Film beats={BEATS} caps={CAPS} closeAt={DEMO_CLOSE} total={DEMO_TOTAL} solo={solo} />;
