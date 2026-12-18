// @ts-nocheck
// ★ V41 builder D — material.envMapIntensity is IGNORED for the scene's RoomEnvironment (three r169 uses scene.environmentIntensity
//   whenever material.envMap is null), so the env's soft light filled every key shadow on the matte stone. Giving a material the scene's
//   environment texture explicitly makes its own envMapIntensity count: the floor and the plinth take little env light (their key
//   shadows read), the brass and the glass keep their reflections.
import { useThree, useFrame } from "@react-three/fiber";
export const useEnvFix = (materials) => {
  const { scene } = useThree();
  useFrame(() => {
    const env = scene.environment; if (!env) return;
    for (const m of materials) if (m && m.envMap !== env) { m.envMap = env; m.needsUpdate = true; }
  }, -2);
};
// ★ the house key's shadow normalBias (0.02 m) is wider than the hourglass's 12-mm columns, so their shadows vanished near their feet. While
//   this station's own key casts (its HouseLights is the sibling of the Scene in the station group), its bias is set for a 1.2 m box.
import * as THREE from "three";
import React, { useRef } from "react";
export const KeyShadowTune = ({ normalBias = 0.003, bias = -0.00025 }) => {
  const ref = useRef();
  useFrame(() => {
    const st = ref.current?.parent?.parent; if (!st) return;
    st.children.forEach((o) => { if (o.isDirectionalLight && o.castShadow) { o.shadow.normalBias = normalBias; o.shadow.bias = bias; } });
  }, -2);
  return <group ref={ref} />;
};
