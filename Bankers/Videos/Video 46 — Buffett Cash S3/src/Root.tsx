// @ts-nocheck
import React from "react";
import { Composition } from "remotion";
import { FPS, TOTAL_FRAMES } from "./bnx/captions";
import { BuffettCash, HEIGHT, WIDTH } from "./bnx/Composition";

export const RemotionRoot = () => (
  <Composition id="BuffettCash" component={BuffettCash} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ solo: undefined }} />
);
