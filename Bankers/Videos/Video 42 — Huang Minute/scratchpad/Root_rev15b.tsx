// @ts-nocheck
import React from "react";
import { Composition } from "remotion";
// V42 rev 15 (2026-12-05): the film is Main15 — R1's clean motion graphics on the continuous voice (no inserted pauses).
// Main11 (revs 11–14, r11.tsx engine, the held voice vo_r13.wav) and Main.tsx (revs 1–10) stay in the repo as history.
import { Main15, TOTAL } from "./er/Main15";
export const RemotionRoot = () => (
  <>
    <Composition id="HuangMinute" component={Main15} durationInFrames={TOTAL} fps={30} width={1080} height={1920} defaultProps={{ solo: undefined }} />
  </>
);
