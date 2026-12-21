// @ts-nocheck
// ★ V47 EquifaxGlitch, builder H — the one place of builder H: the Equifax tower and its plaza, at night (hook, fund) and on an overcast
//   morning (honest1). HeqScene draws the whole set for one station; the stations gate it so it never renders twice (hook to 155, fund after).
//   Also the outdoor digital display by the entrance (honest1): UNDER 300,000 on "300,000" (1606), 25+ POINTS on "25 points" (1682).
import React, { useMemo } from "react";
import * as THREE from "three";
import { fontSafeDraw, ease } from "./kit";
import { BODY } from "./fonts3d";
import { pbr } from "./heq_pbr";
import { Tower, Plaza, City, HeqSky, AirAt, Contact, Pool, MONEY, DISPLAY, LAMP } from "./heq_tower";
import { OpsRoom, OpsGlass, T_DARK } from "./heq_ops";
import { Cash100M, CASH_H } from "./heq_cash";

export const T_LINE1 = 1606, T_LINE2 = 1682;   // "300,000", "25 points"

// ── the outdoor display: a granite plinth, a steel cabinet, a 1.44 × 1.9 m LED face; header EQUIFAX (white on navy), then the two lines ──
const DW = 1440, DH = 1900;   // canvas px (1 px = 1 mm)
const drawDisplay = (c, w, h, a1, a2) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0D2A55"); g.addColorStop(1, "#071A38"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.fillStyle = "#FFFFFF";
  if ("letterSpacing" in c) c.letterSpacing = "14px";
  c.font = `800 120px ${BODY}`; c.fillText("EQUIFAX", w / 2 + 7, 250);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  c.fillStyle = "rgba(255,255,255,0.35)"; c.fillRect(w * 0.2, 320, w * 0.6, 4);
  if (a1 > 0) {
    c.globalAlpha = a1;
    c.fillStyle = "#DCE8FA"; if ("letterSpacing" in c) c.letterSpacing = "16px"; c.font = `700 170px ${BODY}`; c.fillText("UNDER", w / 2 + 8, 640);
    if ("letterSpacing" in c) c.letterSpacing = "-6px"; c.fillStyle = "#FFFFFF"; c.font = `800 350px ${BODY}`; c.fillText("300,000", w / 2, 990);
    c.globalAlpha = 1;
  }
  if (a2 > 0) {
    c.globalAlpha = a2;
    c.fillStyle = "rgba(255,255,255,0.35)"; c.fillRect(w * 0.2, 1130, w * 0.6, 4);
    if ("letterSpacing" in c) c.letterSpacing = "-6px"; c.font = `800 350px ${BODY}`;
    const t1 = "25+", w1 = c.measureText(t1).width;
    if ("letterSpacing" in c) c.letterSpacing = "10px"; c.font = `700 170px ${BODY}`;
    const t2 = "POINTS", w2 = c.measureText(t2).width, gap = 50, x0 = (w - (w1 + gap + w2)) / 2;
    c.textAlign = "left";
    if ("letterSpacing" in c) c.letterSpacing = "-6px"; c.font = `800 350px ${BODY}`; c.fillStyle = "#FFFFFF"; c.fillText(t1, x0, 1520);
    if ("letterSpacing" in c) c.letterSpacing = "10px"; c.font = `700 170px ${BODY}`; c.fillStyle = "#DCE8FA"; c.fillText(t2, x0 + w1 + gap, 1520);
    if ("letterSpacing" in c) c.letterSpacing = "0px";
    c.textAlign = "center"; c.globalAlpha = 1;
  }
  // the LED face's fine pixel grid
  c.fillStyle = "rgba(0,0,0,0.12)"; for (let x = 0; x < w; x += 6) c.fillRect(x, 0, 1, h); for (let y = 0; y < h; y += 6) c.fillRect(0, y, w, 1);
};
export const Display = ({ f }) => {
  const m = useMemo(() => {
    const cv = document.createElement("canvas"); cv.width = DW; cv.height = DH;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    return {
      cv, tex, last: null, face: new THREE.MeshBasicMaterial({ map: tex, color: "#E9EEF6" }),
      gran: pbr("granite_tile", { tile: 0.8, world: true, tint: "#5A5F68" }),
      steel: pbr("Metal009", { tile: 0.8, world: true, tint: "#4A525D", metal: 0.8, rough: 0.5 }),
    };
  }, []);
  const q = (x) => Math.round(x * 8) / 8;
  const a1 = q(ease(f, T_LINE1 - 1, T_LINE1 + 5)), a2 = q(ease(f, T_LINE2 - 1, T_LINE2 + 5));
  const key = a1 + "|" + a2;
  if (m.last !== key) { fontSafeDraw("heq_display", m.cv, (c, w, h) => drawDisplay(c, w, h, a1, a2), () => { m.tex.needsUpdate = true; }); m.tex.needsUpdate = true; m.last = key; }
  return (
    <group position={DISPLAY}>
      <mesh material={m.gran} position={[0, 0.175, 0]}><boxGeometry args={[2.0, 0.35, 0.7]} /></mesh>
      <mesh material={m.steel} position={[0, 0.35 + 1.15, 0]}><boxGeometry args={[1.6, 2.3, 0.32]} /></mesh>
      <mesh material={m.steel} position={[0, 0.35 + 2.3 + 0.03, 0]}><boxGeometry args={[1.68, 0.06, 0.4]} /></mesh>
      <mesh material={m.face} position={[0, 0.35 + 1.15, 0.165]} userData={{ noShadow: true }}><planeGeometry args={[1.44, 1.9]} /></mesh>
      <mesh material={m.face} position={[0, 0.35 + 1.15, -0.165]} rotation={[0, Math.PI, 0]} userData={{ noShadow: true }}><planeGeometry args={[1.44, 1.9]} /></mesh>
      <Contact position={[0, 0.006, 0]} w={2.6} d={1.4} opacity={0.5} />
    </group>
  );
};

// ── the whole set ──────────────────────────────────────────────────────────────────────────────────────────────────────
// mode "night" (hook, fund: the operations room behind the floor-2 glass, the cash on the plaza from fund) | "day" (honest1)
export const HeqScene = ({ f, mode = "night", cash = false, dark = false }) => {
  const night = mode === "night";
  return (
    <group>
      <AirAt mode={mode} />
      <HeqSky mode={mode} />
      <City mode={mode} />
      <Tower mode={mode} hole={night} />
      <Plaza mode={mode} />
      {night && <OpsRoom f={f} darkAt={dark ? T_DARK : null} />}
      {night && <OpsGlass f={f} />}
      {night && cash && (
        <group position={MONEY}>
          <Cash100M />
          <Contact position={[0, 0.006, 0]} w={1.9} d={1.7} opacity={0.7} />
        </group>
      )}
      {night && cash && <Pool position={[MONEY[0], 0.021, MONEY[2] + 0.2]} r={1.8} opacity={0.2} color="#FFD7A0" />}
      {night && cash && <Spot />}
      {!night && <Display f={f} />}
    </group>
  );
};
// the plaza lamp's warm light on the cash (a spot from the lamp head; no shadow — the station key casts)
const Spot = () => {
  const tgt = useMemo(() => { const o = new THREE.Object3D(); o.position.set(MONEY[0], 0.8, MONEY[2]); return o; }, []);
  return (<><primitive object={tgt} /><spotLight position={[LAMP[0] - 0.75, 5.75, LAMP[2]]} target={tgt} color="#FFD8A8" intensity={38} distance={14} angle={0.5} penumbra={0.7} decay={1.6} /></>);
};
