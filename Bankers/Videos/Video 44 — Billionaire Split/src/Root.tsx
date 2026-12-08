// @ts-nocheck
import React from "react";
import { Composition } from "remotion";
// V44 Billionaire Split (Bankers Video 11 of 15): Main11 on the V43 rev 4 engine (= V42 rev 22's r11.tsx).
import { Main11, TOTAL } from "./er/Main11";
export const RemotionRoot = () => (
  <>
    <Composition id="BillionaireSplit" component={Main11} durationInFrames={TOTAL} fps={30} width={1080} height={1920} defaultProps={{ solo: undefined }} />
  </>
);
