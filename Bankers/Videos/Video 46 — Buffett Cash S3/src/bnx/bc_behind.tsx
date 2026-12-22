// @ts-nocheck
// ★ THE FIGURE BEHIND ITS OBJECT, generalised from the hook's $352B (Timur, 2026-12-22: "put the 352B behind the stack of cash, just like
// … West Virginia"; then on the second note: the 9 of 10 and the billions "the same look as the 42 million and billion … a little bit
// behind the stack of cash"). Huge pale Anton on its own deeper layer, drawn BEFORE the object so the object hides its foot; it follows
// the camera at PAR of the object's travel, so it reads as a plane far behind. Placed so that at the reference camera (ref0) its baseline
// sits at `base` on screen. Its letters rise in one after another (the hook's roll).
import React from "react";
import { clamp01, rGlide } from "./anim";
import { SHOUT } from "./fonts";

const ORIGIN = { x: 540, y: 883.2 };   // CamFn's transform origin (50% 46% of the 1920 frame)
export const LetterRoll = ({ text, f, a, H, step = 2.2, dur = 20 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 0, display: "flex", justifyContent: "center" }}>
    {text.split("").map((ch, i) => {
      const e = rGlide(f, a + step * i, a + step * i + dur);
      return <span key={i} style={{ display: "inline-block", whiteSpace: "pre", transform: `translate3d(0px, ${(H * 1.05 * (1 - e)).toFixed(2)}px, 0px)`, opacity: clamp01(e * 1.4) }}>{ch}</span>;
    })}
  </div>
);
export const BehindText = ({ f, cam, ref0, base, size, text, a, out = 1, color = "#C9DBF2", par = 0.5, W = 1400, probe = "the figure, behind its object", sub, subColor }) => {
  const zk = (c) => 1 + (c.z - 1) * par;
  const z0 = zk(ref0);
  const X = (base.x - ORIGIN.x) / z0 + ORIGIN.x - par * ref0.x;
  const Y = (base.y - ORIGIN.y) / z0 + ORIGIN.y - par * ref0.y;
  if (f < a - 1 || out <= 1e-3) return null;
  const H = size;
  return (
    <div data-probe-label={probe} style={{ position: "absolute", inset: 0, transformOrigin: `${ORIGIN.x}px ${ORIGIN.y}px`, opacity: out,
      transform: `scale(${zk(cam).toFixed(5)}) translate(${(par * cam.x).toFixed(2)}px, ${(par * cam.y).toFixed(2)}px)` }}>
      {sub && (
        <div style={{ position: "absolute", left: X - W / 2, width: W, top: Y - H * 0.93 - size * 0.26, textAlign: "center", fontFamily: SHOUT, fontSize: size * 0.2,
          letterSpacing: size * 0.02, color: subColor ?? color, opacity: rGlide(f, a + 4, a + 20) }}>{sub}</div>
      )}
      <div style={{ position: "absolute", left: X - W / 2, top: Y - H * 0.93, width: W, height: H * 1.12, overflow: "hidden",
        fontFamily: SHOUT, fontSize: size, lineHeight: `${H}px`, letterSpacing: size / 60, whiteSpace: "nowrap", color,
        WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.78) 70%, rgba(0,0,0,0.6) 100%)" }}>
        <LetterRoll text={text} f={f} a={a} H={H} />
      </div>
    </div>
  );
};
