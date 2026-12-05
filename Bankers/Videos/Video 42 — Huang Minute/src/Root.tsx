// @ts-nocheck
import React from "react";
import { Composition } from "remotion";
// V42 rev 17 (2026-12-05): Main11 = the rev 12b film (v10) restored, Yeat song; rev 16 = rev 14 style; rev 15's Main15 kept as history. Was: the film is Main15 — R1's clean motion graphics on the continuous voice (no inserted pauses).
// Main11 (revs 11–14, r11.tsx engine, the held voice vo_r13.wav) and Main.tsx (revs 1–10) stay in the repo as history.
import { Main11, TOTAL } from "./er/Main11";
export const RemotionRoot = () => (
  <>
    <Composition id="HuangMinute" component={Main11} durationInFrames={TOTAL} fps={30} width={1080} height={1920} defaultProps={{ solo: undefined }} />
  </>
);
