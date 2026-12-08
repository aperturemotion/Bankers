// @ts-nocheck
// V42 rev 10 (Timur, 2026-12-05: "final check … make this video as similar as possible to the reference video … really diversify and really
// eye-catching"). R3 1.5 s: "GONE" as heavy slab letters with a real clip playing INSIDE them. Ours: the word is an SVG clipPath over a
// moving clip (the children), with a light-blue outline and a soft navy shadow behind it. It wipes up into place over 7 f and then holds
// perfectly still — only the footage inside the letters moves.
import React from "react";
import { C } from "./theme";
import { SHOUT, SHOUT_W } from "../bnx/fonts";

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (x) => { const t = clamp01(x); return t * t * t * (t * (t * 6 - 15) + 10); };

export const FootageWord = ({ f, at = 0, text, y = 800, size = 330, id = "fw", children, outline = C.marker, spacing = 0.04 }) => {
  if (f < at) return null;
  const k = smooth((f - at) / 7);
  const top = y - size * 0.62, h = size * 0.9; // the cap band of the word
  const clipBottom = (1 - k) * 100; // wipe up: the letters fill from their baseline
  const t = (props) => (
    <text x={540} y={y} textAnchor="middle" dominantBaseline="alphabetic" fontFamily={SHOUT} fontWeight={SHOUT_W} fontSize={size}
      letterSpacing={`${spacing}em`} {...props}>{text}</text>
  );
  return (
    <div style={{ position: "absolute", inset: 0, clipPath: `inset(${top - 20}px 0 ${1920 - (top + h + 30)}px 0)` }}>
      <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 ${clipBottom}% 0)` }}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <clipPath id={id}>{t({})}</clipPath>
            <filter id={`${id}s`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14" /></filter>
          </defs>
          {t({ fill: "rgba(0,10,28,0.75)", filter: `url(#${id}s)`, transform: "translate(0 10)" })}
        </svg>
        <div style={{ position: "absolute", inset: 0, clipPath: `url(#${id})` }}>
          <div style={{ position: "absolute", inset: 0, filter: "brightness(1.6) contrast(1.15) saturate(1.2)" }}>{children}</div>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(127,180,242,0.18), rgba(0,93,200,0.10))" }} />
        </div>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          {t({ fill: "none", stroke: outline, strokeWidth: 5 })}
        </svg>
      </div>
    </div>
  );
};
