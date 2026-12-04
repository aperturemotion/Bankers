// @ts-nocheck
import React from "react";
import { Composition } from "remotion";
import { Main, TOTAL } from "./er/Main";
export const RemotionRoot = () => (
  <>
    <Composition id="HuangMinute" component={Main} durationInFrames={TOTAL} fps={30} width={1080} height={1920} defaultProps={{ solo: undefined }} />
  </>
);
