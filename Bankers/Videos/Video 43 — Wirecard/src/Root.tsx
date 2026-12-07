// @ts-nocheck
import React from "react";
import { Composition } from "remotion";
// V43 Wirecard (Bankers Video 10 of 15): Main11 on the V42 rev 22 engine.
// Main11 (revs 11–14, r11.tsx engine, the held voice vo_r13.wav) and Main.tsx (revs 1–10) stay in the repo as history.
import { Main11, TOTAL } from "./er/Main11";
export const RemotionRoot = () => (
  <>
    <Composition id="Wirecard" component={Main11} durationInFrames={TOTAL} fps={30} width={1080} height={1920} defaultProps={{ solo: undefined }} />
  </>
);
