// @ts-nocheck
import React from "react";
import { Composition } from "remotion";
import { Demo, DEMO_TOTAL } from "./er/Demo";
export const RemotionRoot = () => (
  <>
    <Composition id="EditorialDemo" component={Demo} durationInFrames={DEMO_TOTAL} fps={30} width={1080} height={1920} defaultProps={{ solo: undefined }} />
  </>
);
