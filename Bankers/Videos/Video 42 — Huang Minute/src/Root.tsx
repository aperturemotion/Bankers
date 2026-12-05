// @ts-nocheck
import React from "react";
import { Composition } from "remotion";
// V42 rev 11 (2026-12-05): the film is Main11 (r11.tsx engine). The rev 1–10 composition (er/Main.tsx) is kept in the repo as history.
import { Main11, TOTAL } from "./er/Main11";
export const RemotionRoot = () => (
  <>
    <Composition id="HuangMinute" component={Main11} durationInFrames={TOTAL} fps={30} width={1080} height={1920} defaultProps={{ solo: undefined }} />
  </>
);
