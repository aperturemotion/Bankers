// @ts-nocheck
// ★ V42 REV 15 (Timur, 2026-12-05): a new style. "Changing up the style, don't make all these flashy cuts. Focus more on clean motion
//   graphics" — R1's own grammar at the timestamps he named: 1.5 s ($600 / bills / BILLION sandwich), 5.1 s (the word left, a picture in
//   a red-dotted box, the word right), 7–7.5 s (one sentence building in the middle, pictures floating around it), 8.2 s (black, a white
//   block typing the words), 9.5 s (the word, a small moving clip, the word), 39.6 s (tight stacked words over a soft chart panel), 45 s
//   (big white words over red moving footage, small words beneath). "less of the stock footage … only sometimes", "it needs to stay on
//   the screen for a little bit longer", "Use exactly the fonts that they use" (R1: one tight neo-grotesk — Inter Tight — for the small
//   sentences and the big figures alike), "Smoother, calmer edits, not so flashy."
//   And (same day): "please do not basically cut the voiceover" — the voice runs as recorded (vo_trimmed.wav), no inserted pauses.
//   Standing: no shake, no flash, no fade-in on words or figures (they rise from a mask), lowercase captions (proper nouns as R1 writes
//   them), US$, no "·", each clip ≤ 2 uses.
import React from "react";
import { AbsoluteFill, Img, Audio, useCurrentFrame, delayRender, continueRender } from "remotion";
import { FONTS_READY, SANS } from "../bnx/fonts";
import { BrandClose, Watermark } from "../bnx/close";
import { aud } from "../bnx/aud";
import { GradeDefs } from "./kit";
import { Defs11, Pic, K } from "./r11";
import { WORDS } from "./take";

const w = (i) => WORDS[i][1];
export const CLOSE_AT = w(161) + 52;
export const TOTAL = CLOSE_AT + 90;

// ── motion ──────────────────────────────────────────────────────────────────────────────────────
const c01 = (x) => Math.max(0, Math.min(1, x));
const eo = (x) => 1 - Math.pow(1 - c01(x), 3); // ease-out cubic
const sm = (x) => { const t = c01(x); return t * t * (3 - 2 * t); };
const INK = "#0e0e0e";
const FAM = `"${String(SANS).replace(/"/g, "")}"`;

// ── text measurement (canvas, after the fonts have loaded) ──────────────────────────────────────
let _ctx = null;
const _mc = new Map();
const measure = (text, size, weight, track) => {
  const key = `${text}|${size}|${weight}|${track}`;
  if (_mc.has(key)) return _mc.get(key);
  if (!_ctx) _ctx = document.createElement("canvas").getContext("2d");
  _ctx.font = `${weight} ${size}px ${FAM}`;
  _ctx.letterSpacing = `${track * size}px`;
  const v = _ctx.measureText(text).width;
  _mc.set(key, v);
  return v;
};

/** R1's sentence: the words arrive one by one on their spoken frame, each rising out of a mask (no fade), and the line glides to stay
 *  centred as it grows (R1 7.0–8.0 s "they are buying the one they trust"). cursor: R1 8.2 s — a white block types ahead of each word.
 *  out: the whole line rises away through its mask (7 f) ending on that frame. */
const RISE = 8, CUR = 6;
/** The scene's own end: when the next scene starts, every word of this one rises out of its mask (7 f) while the grounds dissolve. */
const SceneOut = React.createContext(1e9);
const Sent = ({ f, words, y, size = 50, color = INK, weight = 600, track = -0.045, cursor = false, align = "center", x = 540, gap = 0, out: out0 = 1e9 }) => {
  const out = Math.min(out0, React.useContext(SceneOut));
  if (f >= out || f < words[0][1] - (cursor ? CUR : 0)) return null;
  const sp = measure(" ", size, weight, track) + gap * size;
  const ws = words.map(([t]) => measure(t, size, weight, track));
  const px = [];
  ws.reduce((a, v, i) => ((px[i] = a), a + v + sp), 0);
  const lead = (i) => words[i][1] - (cursor ? CUR : 0);
  const W = ws.reduce((a, v, i) => a + (v + (i > 0 ? sp : 0)) * eo((f - lead(i)) / RISE), 0);
  const left = align === "center" ? x - W / 2 : align === "left" ? x : x - W;
  const h = size * 1.32;
  const ex = out < 1e9 ? eo((f - (out - 7)) / 7) : 0;
  return (
    <>
      {words.map(([t, on], i) => {
        if (f < lead(i)) return null;
        const k = eo((f - on) / RISE);
        const blk = cursor && f < on;
        return (
          <div key={i} style={{ position: "absolute", left: left + px[i], top: y - h / 2, height: h, width: ws[i] + size, overflow: "hidden" }}>
            {blk ? (
              <div style={{ position: "absolute", left: 0, top: h * 0.14, width: ws[i], height: h * 0.72, background: color }} />
            ) : (
              <div style={{ transform: `translateY(${((1 - k) - ex) * 100}%)`, fontFamily: FAM, fontWeight: weight, fontSize: size, lineHeight: `${h}px`, letterSpacing: `${track}em`, color, whiteSpace: "nowrap" }}>{t}</div>
            )}
          </div>
        );
      })}
    </>
  );
};

/** R1's big type ("$600" / "BILLION", "stops being"): one tight neo-grotesk, rising out of its own mask over 16 f; still once landed. */
const Big = ({ f, at, text, y, size, color = INK, weight = 800, track = -0.055, n = 16, x = 540, out: out0 = 1e9 }) => {
  const out = Math.min(out0, React.useContext(SceneOut));
  if (f < at || f >= out) return null;
  const k = eo((f - at) / n);
  const ex = out < 1e9 ? eo((f - (out - 8)) / 8) : 0;
  const h = size * 1.12;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: y - h / 2, height: h, overflow: k < 1 || ex > 0 ? "hidden" : "visible", transform: `translateX(${x - 540}px)` }}>
      <div style={{ transform: `translateY(${((1 - k) - ex) * 106}%)`, textAlign: "center", fontFamily: FAM, fontWeight: weight, fontSize: size, lineHeight: `${h}px`, letterSpacing: `${track}em`, color, whiteSpace: "nowrap" }}>{text}</div>
    </div>
  );
};

/** A real photo or clip as a rounded card: it comes up from a little below, growing from 0.86 and sharpening (R1's logos and clip cards
 *  arrive with motion blur), then drifts slowly. */
const Card = ({ f, at, k, x = 540, y = 960, w = 600, h = 380, r = 22, rot = 0, look = "clean", start = 0, len = 150, push = [1.02, 1.08], focus = [50, 50], n = 18, shadow = true, drift = [0, 0], gray = 0, feather = false }) => {
  if (f < at) return null;
  const t = f - at;
  const e = eo(t / n);
  const dk = c01(t / Math.max(1, len));
  const blur = (1 - e) * 14;
  const fm = feather ? { WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 55%, rgba(0,0,0,0) 100%)", maskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 55%, rgba(0,0,0,0) 100%)" } : {};
  if (feather) { shadow = false; r = 0; }
  return (
    <div style={{ ...fm, position: "absolute", left: x - w / 2 + drift[0] * dk, top: y - h / 2 + drift[1] * dk, width: w, height: h, borderRadius: r, overflow: "hidden", transform: `translateY(${(1 - e) * 70}px) scale(${0.86 + 0.14 * e}) rotate(${rot}deg)`, filter: [blur > 0.3 ? `blur(${blur.toFixed(2)}px)` : "", gray > 0 ? `grayscale(${gray})` : ""].join(" ").trim() || undefined, boxShadow: shadow ? "0 28px 70px rgba(0,0,0,0.26)" : undefined, background: feather ? undefined : "#111" }}>
      <Pic k={k} f={t} start={start} len={len} look={look} push={push} focus={focus} />
    </div>
  );
};

/** R1 1.5 s: a fan of real $100 bills between the two lines of type — each bill rises in, 4 f apart, and settles; then a slow push. */
const Bills = ({ f, at, y = 960, w = 820, len = 100 }) => {
  if (f < at) return null;
  const FAN = [{ r: -8, x: -34, y: 14 }, { r: -2, x: 0, y: 0 }, { r: 5, x: 30, y: -14 }];
  const push = 1 + 0.035 * c01((f - at) / len);
  return (
    <div style={{ position: "absolute", left: 540 - w / 2, top: y - (w * 379) / 900 / 2, width: w, height: (w * 379) / 900, transform: `scale(${push})` }}>
      {FAN.map((b, i) => {
        const t = f - at - i * 4;
        if (t < 0) return null;
        const e = eo(t / 16);
        const blur = (1 - e) * 10;
        return (
          <Img key={i} src={aud("media/bill100.png")} style={{ position: "absolute", left: b.x, top: b.y, width: w, transform: `translateY(${(1 - e) * 140}px) rotate(${b.r * e}deg) scale(${1.08 - 0.08 * e})`, filter: `${blur > 0.3 ? `blur(${blur.toFixed(2)}px) ` : ""}drop-shadow(0 18px 34px rgba(0,0,0,0.35))` }} />
        );
      })}
    </div>
  );
};

/** R1 5.1 s: the middle thing in a selection box — four small red corner dots with a soft glow. */
const Dots = ({ f, at, x = 540, y = 960, w = 460, h = 320, pad = 34 }) => {
  if (f < at) return null;
  const e = eo((f - at) / 14);
  const P = pad + (1 - e) * 40;
  const pts = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
  return (
    <>
      {pts.map(([sx, sy], i) => (
        <div key={i} style={{ position: "absolute", left: x + sx * (w / 2 + P) - 6, top: y + sy * (h / 2 + P) - 6, width: 12, height: 12, borderRadius: 6, background: "#ff2d2d", boxShadow: "0 0 14px rgba(255,45,45,0.9)", transform: `scale(${e})` }} />
      ))}
    </>
  );
};

/** The Nvidia wordmark (Wikimedia Commons file "Nvidia logo.svg"), drawn in any colour. */
const NvMark = ({ width = 300, color = "#000" }) => (
  <svg viewBox="316.2 33.8 630.2 118.2" width={width} height={(width * 118.2) / 630.2} style={{ display: "block" }}>
    <path fill={color} d="M578.2 34v118h33.3V34h-33.3zm-262-.2v118.1h33.6V60.2l26.2.1c8.6 0 14.6 2.1 18.7 6.5 5.3 5.6 7.4 14.7 7.4 31.2v53.9h32.6V86.7c0-46.6-29.7-52.9-58.7-52.9h-59.8zm315.7.2v118h54c28.8 0 38.2-4.8 48.3-15.5 7.2-7.5 11.8-24.1 11.8-42.2 0-16.6-3.9-31.4-10.8-40.6C723 37.2 705.2 34 678.6 34h-46.7zm33 25.6h14.3c20.8 0 34.2 9.3 34.2 33.5s-13.4 33.6-34.2 33.6h-14.3V59.6zM530.2 34l-27.8 93.5L475.8 34h-36l38 118h48l38.4-118h-34zm231.4 118h33.3V34h-33.3v118zM855 34l-46.5 117.9h32.8l7.4-20.9h55l7 20.8h35.7L899.5 34H855zm21.6 21.5l20.2 55.2h-41l20.8-55.2z" />
  </svg>
);

/** R1 39.6 s: a soft panel that the chart lives in; it comes up and sharpens like the cards. */
const Panel = ({ f, at, x = 540, y = 1000, w = 760, h = 560, children }) => {
  if (f < at) return null;
  const e = eo((f - at) / 18);
  const blur = (1 - e) * 10;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: 26, background: "#eceef6", boxShadow: "0 24px 60px rgba(20,24,60,0.10)", transform: `translateY(${(1 - e) * 60}px) scale(${0.9 + 0.1 * e})`, filter: blur > 0.3 ? `blur(${blur.toFixed(2)}px)` : undefined }}>
      {children}
    </div>
  );
};
const small = (size, color = "#7a7f93", weight = 600) => ({ fontFamily: FAM, fontWeight: weight, fontSize: size, letterSpacing: "-0.03em", color, whiteSpace: "nowrap" });

// ── grounds ─────────────────────────────────────────────────────────────────────────────────────
const VIG = { background: "radial-gradient(ellipse 80% 62% at 50% 46%, #f8f8f8 0%, #ececec 42%, #bcbcbc 100%)" };
const FLAT = { background: "radial-gradient(ellipse 95% 75% at 50% 45%, #f7f7f7 55%, #e4e4e4 100%)" };
const DARK = { background: "radial-gradient(circle 560px at 50% 50%, #1b1b1b 0%, #070707 60%, #000 100%)" };

// ── the scenes (frames are the voice's own word onsets) ─────────────────────────────────────────
const S1 = ({ f }) => (
  // "In November, one man lost about a million dollars." — R1 1.5 s: $1 / bills / MILLION
  <AbsoluteFill style={VIG}>
    <Big f={f} at={4} text="$1" y={690} size={440} n={18} />
    <Bills f={f} at={w(4)} y={960} len={110} />
    <Big f={f} at={w(7)} text="MILLION" y={1215} size={232} n={18} />
    <Sent f={f} y={1560} words={[["in", w(0)], ["November,", w(1)], ["one", w(2)], ["man", w(3)], ["lost", w(4)]]} />
    <Sent f={f} y={1630} words={[["about", w(5)], ["a", w(6)], ["million", w(7)], ["dollars.", w(8)]]} />
  </AbsoluteFill>
);

const Days = ({ f, at, end, y = 1150 }) => {
  // thirty small squares fill one by one: "for thirty days straight"
  const C = 10, S = 36, G = 14, X0 = 540 - (C * S + (C - 1) * G) / 2;
  return (
    <>
      {Array.from({ length: 30 }, (_, i) => {
        const on = at + ((end - at) * i) / 29;
        const e = eo((f - on) / 6);
        const cx = X0 + (i % C) * (S + G), cy = y + Math.floor(i / C) * (S + G);
        return (
          <div key={i} style={{ position: "absolute", left: cx, top: cy, width: S, height: S, borderRadius: 7, border: "2px solid rgba(255,255,255,0.22)", boxSizing: "border-box" }}>
            {f >= on && <div style={{ position: "absolute", inset: -2, borderRadius: 7, background: "#fff", transform: `scale(${0.5 + 0.5 * e})` }} />}
          </div>
        );
      })}
    </>
  );
};
const S2 = ({ f }) => (
  // "Every minute. For thirty days straight." — R1 8.2 s: black, a white block typing each word
  <AbsoluteFill style={DARK}>
    <Sent f={f} cursor color="#fff" size={64} y={860} words={[["every", w(9)], ["minute.", w(10)]]} />
    <Sent f={f} cursor color="#fff" size={64} y={950} words={[["for", w(11)], ["thirty", w(12)], ["days", w(13)], ["straight.", w(14)]]} />
    <Days f={f} at={w(12)} end={w(14) + 16} y={1110} />
  </AbsoluteFill>
);

const S3 = ({ f }) => {
  // "That's Jensen Huang, the man who runs Nvidia," — rev 15b (Timur: "remove the red dots, change up the scenery a little bit so it doesn't
  // look identical to the other video"): our own layout — the small line above, one big moving card, the name BIG under it (Inter Tight
  // 800). rev 15b: no box round him (the clip feathers into the ground); on "Nvidia" the clip wipes away upward and the green NVIDIA
  // wordmark rises in its place, on the ground itself (no tile), while the big word becomes "Nvidia,".
  const swap = w(22) - 3;
  const wp = eo((f - swap) / 14);
  return (
    <AbsoluteFill style={FLAT}>
      <div style={{ position: "absolute", inset: 0, clipPath: f >= swap ? `inset(0 0 ${(wp * 100).toFixed(2)}% 0)` : undefined }}>
        <Card f={f} at={w(15)} k="sh_b" y={930} w={860} h={560} feather len={w(23) - w(15)} push={[1.12, 1.2]} focus={[50, 30]} />
      </div>
      {f >= swap && (
        <div style={{ position: "absolute", left: 0, width: 1080, top: 930 - 90, height: 180, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ transform: `translateY(${(1 - wp) * 180}px)` }}><NvMark width={560} color="#76B900" /></div>
        </div>
      )}
      <Sent f={f} align="left" x={130} y={600} size={58} words={[["that's", w(15)]]} out={w(18) - 2} />
      <Sent f={f} align="left" x={130} y={1270} size={124} weight={800} track={-0.05} words={[["Jensen", w(16)], ["Huang,", w(17)]]} out={w(18) - 2} />
      <Sent f={f} align="left" x={130} y={600} size={58} words={[["the", w(18)], ["man", w(19)], ["who", w(20)], ["runs", w(21)]]} />
      <Sent f={f} align="left" x={130} y={1270} size={124} weight={800} track={-0.05} words={[["Nvidia,", w(22)]]} />
    </AbsoluteFill>
  );
};

const S4 = ({ f, from, to }) => (
  // "the company behind the chips that power AI." — R1 7.0 s: one sentence in the middle, real pictures floating around it
  <AbsoluteFill style={VIG}>
    <Card f={f} at={w(24)} k="rtx_die" x={265} y={560} w={330} h={230} len={to - w(24)} drift={[-24, -18]} look="clean" />
    <Card f={f} at={w(25)} k="art_power_gpudie" x={820} y={600} w={280} h={280} len={to - w(25)} drift={[22, -20]} rot={3} />
    <Card f={f} at={w(27)} k="q_mgx" x={270} y={1350} w={340} h={230} len={to - w(27)} drift={[-20, 22]} rot={-2} start={20} />
    <Card f={f} at={w(29)} k="h100" x={815} y={1320} w={300} h={230} len={to - w(29)} drift={[24, 20]} rot={2} />
    <Sent f={f} y={925} size={56} words={[["the", w(23)], ["company", w(24)], ["behind", w(25)]]} />
    <Sent f={f} y={998} size={56} words={[["the", w(26)], ["chips", w(27)], ["that", w(28)], ["power", w(29)], ["AI.", w(30)]]} />
  </AbsoluteFill>
);

const Fortune = ({ f }) => (
  // "On the thirtieth of October, his fortune was about $177 billion." — the type sandwich; rev 15b (Timur: "don't have him in a box"):
  // his photo has no frame — its edges feather into the ground.
  <AbsoluteFill style={VIG}>
    <Big f={f} at={w(41)} text="$177" y={680} size={330} />
    <Card f={f} at={w(37)} k="p_portrait" w={760} h={560} feather len={w(45) - w(37)} push={[1.0, 1.06]} focus={[50, 30]} />
    <Big f={f} at={w(43)} text="BILLION" y={1235} size={232} />
    <Sent f={f} y={1560} words={[["on", w(31)], ["the", w(32)], ["30th", w(33)], ["of", w(34)], ["October,", w(35)]]} />
    <Sent f={f} y={1630} words={[["his", w(36)], ["fortune", w(37)], ["was", w(38)], ["about", w(39)]]} />
  </AbsoluteFill>
);

const Strike = ({ f, at, x, y, w, th = 14, color = INK, n = 14 }) => {
  if (f < at) return null;
  const e = eo((f - at) / n);
  return <div style={{ position: "absolute", left: x, top: y - th / 2, width: w * e, height: th, background: color, borderRadius: th / 2 }} />;
};
const Dec1 = ({ f }) => {
  // "By the first of December, Forbes had him at $133 billion." — rev 15b (Timur: "the same scene with 2 different numbers. Just make sure to
  // change it"): its own layout, type only — the old figure in grey is struck through, the new one rises under it in black.
  const g = 1 - 0.55 * eo((f - w(54)) / 14);
  return (
    <AbsoluteFill style={FLAT}>
      <Sent f={f} align="left" x={130} y={470} size={68} weight={700} words={[["by", w(45)], ["the", w(46)], ["first", w(47)], ["of", w(48)], ["December,", w(49)]]} />
      <Sent f={f} align="left" x={130} y={548} size={68} weight={700} words={[["Forbes", w(50)], ["had", w(51)], ["him", w(52)], ["at", w(53)]]} />
      <AbsoluteFill style={{ opacity: g }}><Big f={f} at={w(45) + 4} text="$177B" y={860} size={210} color="#9a9a9a" x={540} /></AbsoluteFill>
      <Strike f={f} at={w(54)} x={250} y={868} w={580} th={16} color="#0e0e0e" />
      <Big f={f} at={w(55)} text="$133" y={1150} size={330} />
      <Big f={f} at={w(57)} text="billion" y={1370} size={150} weight={700} />
    </AbsoluteFill>
  );
};

// ── rev 15b: transparent charts (Timur: "don't use that generic AI looking vector art of graphs … these colors are awful. Just use a
//    neutral black or white or like a transparent type graph"): no panel, no colour — black ink on the ground, a hairline grid, dashed and
//    hatched outlines for what was lost, Inter Tight labels.
const HATCH = "repeating-linear-gradient(135deg, rgba(14,14,14,0.55) 0 2px, rgba(0,0,0,0) 2px 12px)";
const Grid = ({ f, at, x0, x1, base, k, steps, fmt }) => {
  const e = eo((f - at) / 18);
  if (f < at) return null;
  return (
    <>
      {steps.map((v, i) => (
        <React.Fragment key={i}>
          <div style={{ position: "absolute", left: x0, top: base - v * k, width: (x1 - x0) * e, borderTop: "2px dashed rgba(14,14,14,0.18)" }} />
          <div style={{ position: "absolute", left: x0, top: base - v * k - 36, ...small(26, "rgba(14,14,14,0.45)") }}>{fmt(v)}</div>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: x0, top: base - 1.5, width: (x1 - x0) * e, height: 3, background: INK }} />
    </>
  );
};
const Bar = ({ f, at, x, base, w = 210, h, label, value }) => {
  if (f < at) return null;
  const e = eo((f - at) / 20);
  return (
    <>
      <div style={{ position: "absolute", left: x - w / 2, top: base - h * e, width: w, height: h * e, background: INK }} />
      <div style={{ position: "absolute", left: x - 140, width: 280, top: base + 18, textAlign: "center", ...small(32, "rgba(14,14,14,0.55)") }}>{label}</div>
      <div style={{ position: "absolute", left: x - 140, width: 280, top: base - h * e - 60, textAlign: "center", ...small(42, INK, 800) }}>{value}</div>
    </>
  );
};
const S6 = ({ f }) => {
  // "That's forty-four billion gone in one month. About one and a half billion a day."
  const K = 3.3, base = 1340, x0 = 130, x1 = 950;
  const g = eo((f - w(61)) / 16);
  const top = base - 177 * K, gap = 44 * K;
  const sl = (i) => eo((f - (w(66) + i * 1.2)) / 6); // the lost block splits into 30 days on "one and a half billion"
  const lb = eo((f - w(70)) / 12);
  return (
    <AbsoluteFill style={FLAT}>
      <Sent f={f} align="left" x={130} y={420} size={70} weight={700} words={[["that's", w(58)], ["$44", w(59)], ["billion", w(60)]]} out={w(65) - 2} />
      <Sent f={f} align="left" x={130} y={500} size={70} weight={700} words={[["gone", w(61)], ["in", w(62)], ["one", w(63)], ["month.", w(64)]]} out={w(65) - 2} />
      <Sent f={f} align="left" x={130} y={420} size={70} weight={700} words={[["about", w(65)], ["$1.5", w(66)], ["billion", w(70)]]} />
      <Sent f={f} align="left" x={130} y={500} size={70} weight={700} words={[["a", w(71)], ["day.", w(72)]]} />
      <Grid f={f} at={w(58) + 2} x0={x0} x1={x1} base={base} k={K} steps={[50, 100, 150]} fmt={(v) => `$${v}B`} />
      <Bar f={f} at={w(58) + 10} x={400} base={base} h={177 * K} label="Oct 30" value="$177B" />
      <Bar f={f} at={w(58) + 18} x={720} base={base} h={133 * K} label="Dec 1" value={f >= w(61) ? "" : "$133B"} />
      {f >= w(61) && (
        <>
          <div style={{ position: "absolute", left: 720 - 105, top: top + gap * (1 - g), width: 210, height: gap * g, border: "3px dashed #0e0e0e", borderBottom: "none", boxSizing: "border-box", background: HATCH }} />
          {Array.from({ length: 29 }, (_, i) => (sl(i) > 0 ? <div key={i} style={{ position: "absolute", left: 720 - 105, top: top + (gap * (i + 1)) / 30, width: 210 * sl(i), height: 1.5, background: "rgba(14,14,14,0.75)" }} /> : null))}
          <div style={{ position: "absolute", left: 720 - 140, width: 280, top: top + gap - 2, textAlign: "center", transform: `translateY(${(1 - g) * 14}px)`, ...small(34, INK, 800), background: "#f4f4f4" }}>$133B</div>
          <div style={{ position: "absolute", left: 720 - 140, width: 280, top: top - 60, textAlign: "center", clipPath: `inset(0 ${(1 - g) * 100}% 0 0)`, ...small(42, INK, 800) }}>−$44B</div>
        </>
      )}
      {f >= w(70) && (
        <div style={{ position: "absolute", left: 0, width: 1080, top: base + 80, textAlign: "center", transform: `translateY(${(1 - lb) * 30}px)`, clipPath: `inset(0 0 ${(1 - lb) * 100}% 0)`, ...small(38, INK, 700) }}>$44B ÷ 30 days ≈ $1.5B a day</div>
      )}
    </AbsoluteFill>
  );
};

const RedFoot = ({ f, from, to, k, start = 0, children }) => (
  // R1 45 s: moving footage printed red, darkened at the middle so the white words read
  <AbsoluteFill style={{ background: "#300" }}>
    <Pic k={k} f={f - from} start={start} len={to - from} look="url(#r-red) brightness(0.62) contrast(1.15)" push={[1.06, 1.16]} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 40% at 50% 50%, rgba(40,0,0,0.55), rgba(40,0,0,0) 100%)" }} />
    {children}
  </AbsoluteFill>
);
const S7 = ({ f, from, to }) => (
  // "About sixty-one million an hour."
  <RedFoot f={f} from={from} to={to} k="b_press" start={10}>
    <Sent f={f} color="#fff" size={48} y={835} words={[["about", w(73)]]} />
    <Big f={f} at={w(74)} text="$61 million" y={960} size={170} color="#fff" weight={700} track={-0.05} />
    <Sent f={f} color="#fff" size={48} y={1085} gap={0.6} words={[["an", w(76)], ["hour.", w(77)]]} />
  </RedFoot>
);

const S8 = ({ f }) => {
  // "Nvidia's shares fell about twenty-five percent in November, their worst month since twenty twenty-two." — a transparent line chart of
  // the two real closes (FACTCHECK: $204.64 on Oct 30, $152.55 on Nov 30), drawn on "fell"; the −25% in black type under it.
  const K = 2.9, base = 1340, x0 = 130, x1 = 950;
  const ax = 300, bx = 800, ay = base - 204.64 * K, by = base - 152.55 * K;
  const d = sm((f - w(80)) / 22);
  const show = f >= w(78) + 12;
  const L = Math.hypot(bx - ax, by - ay);
  return (
    <AbsoluteFill style={FLAT}>
      <Sent f={f} align="left" x={130} y={420} size={70} weight={700} words={[["Nvidia's", w(78)], ["shares", w(79)], ["fell", w(80)]]} out={w(86) - 2} />
      <Sent f={f} align="left" x={130} y={500} size={70} weight={700} words={[["about", w(81)], ["25%", w(82)], ["in", w(84)], ["November,", w(85)]]} out={w(86) - 2} />
      <Sent f={f} align="left" x={130} y={420} size={70} weight={700} words={[["their", w(86)], ["worst", w(87)], ["month", w(88)]]} />
      <Sent f={f} align="left" x={130} y={500} size={70} weight={700} words={[["since", w(89)], ["2022.", w(90)]]} />
      <Grid f={f} at={w(78) + 2} x0={x0} x1={x1} base={base} k={K} steps={[50, 100, 150, 200]} fmt={(v) => `$${v}`} />
      {show && (
        <>
          <div style={{ position: "absolute", left: ax - 12, top: ay - 12, width: 24, height: 24, borderRadius: 12, background: INK, transform: `scale(${eo((f - w(78) - 12) / 10)})` }} />
          <div style={{ position: "absolute", left: ax - 150, width: 300, top: ay - 70, textAlign: "center", ...small(38, INK, 800) }}>$204.64</div>
          <div style={{ position: "absolute", left: ax - 150, width: 300, top: base + 18, textAlign: "center", ...small(32, "rgba(14,14,14,0.55)") }}>Oct 30</div>
          <div style={{ position: "absolute", left: bx - 150, width: 300, top: base + 18, textAlign: "center", ...small(32, "rgba(14,14,14,0.55)") }}>Nov 30</div>
          <div style={{ position: "absolute", left: ax, top: ay - 1, width: (bx - ax + 60) * eo((f - w(80)) / 18), borderTop: "2px dashed rgba(14,14,14,0.5)" }} />
          <div style={{ position: "absolute", left: ax, top: ay - 3, width: L * d, height: 6, background: INK, borderRadius: 3, transformOrigin: "0 50%", transform: `rotate(${Math.atan2(by - ay, bx - ax)}rad)` }} />
          {d >= 1 && <div style={{ position: "absolute", left: bx - 12, top: by - 12, width: 24, height: 24, borderRadius: 12, background: INK }} />}
          {d >= 1 && <div style={{ position: "absolute", left: bx - 150, width: 300, top: by + 24, textAlign: "center", ...small(38, INK, 800) }}>$152.55</div>}
        </>
      )}
      <Big f={f} at={w(82)} text="−25%" y={1150} size={170} />
    </AbsoluteFill>
  );
};

const S9 = ({ f, to }) => (
  // "The whole company lost around one point two six trillion dollars in value." — the sandwich again, a moving clip in the middle
  <AbsoluteFill style={VIG}>
    <Big f={f} at={w(97)} text="$1.26" y={650} size={320} />
    <Card f={f} at={w(94)} k="rf_install" w={620} h={390} r={14} rot={2} len={to - w(94)} push={[1.04, 1.12]} />
    <Big f={f} at={w(101)} text="TRILLION" y={1235} size={210} />
    <Sent f={f} y={1560} words={[["the", w(92)], ["whole", w(93)], ["company", w(94)], ["lost", w(95)]]} />
    <Sent f={f} y={1630} words={[["around", w(96)], ["$1.26", w(97)], ["trillion", w(101)], ["in", w(103)], ["value.", w(104)]]} />
  </AbsoluteFill>
);

const S10 = ({ f, to }) => (
  // "And here's the thing. That money was never sitting in a bank account." — rev 15b (Timur: "remove the red dots, make it look a little bit
  // different"): black; the typed line; then the vault as one big card, the words left-aligned above and below it.
  <AbsoluteFill style={DARK}>
    <Sent f={f} cursor color="#fff" size={66} y={960} words={[["and", w(105)], ["here's", w(106)], ["the", w(107)], ["thing.", w(108)]]} out={w(109) - 1} />
    <Sent f={f} align="left" x={130} color="#fff" size={64} weight={700} y={560} words={[["that", w(109)], ["money", w(110)], ["was", w(111)], ["never", w(112)]]} />
    <Card f={f} at={w(110)} k="art_money_vault" y={960} w={820} h={600} r={18} len={to - w(110)} push={[1.0, 1.1]} />
    <Sent f={f} align="left" x={130} color="#fff" size={64} weight={700} y={1360} words={[["sitting", w(113)], ["in", w(114)], ["a", w(115)], ["bank", w(116)], ["account.", w(117)]]} />
  </AbsoluteFill>
);

const S11 = ({ f, from, to }) => (
  // "He still holds almost all of his shares. The shares didn't go anywhere." — R1 40.6 s: one moving clip full screen, small words
  // above, the big word, small words below
  <AbsoluteFill style={{ background: "#000" }}>
    <Pic k="sh_c" f={f - from} len={to - from} look="saturate(0.95) contrast(1.05) brightness(0.72)" push={[1.06, 1.14]} focus={[50, 35]} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 30% at 50% 50%, rgba(0,0,0,0.45), rgba(0,0,0,0) 100%)" }} />
    <Sent f={f} color="#fff" size={48} y={850} words={[["he", w(118)], ["still", w(119)], ["holds", w(120)]]} out={w(126) - 2} />
    <Big f={f} at={w(121)} text="almost all" y={965} size={160} color="#fff" weight={700} track={-0.05} out={w(126) - 2} />
    <Sent f={f} color="#fff" size={48} y={1080} words={[["of", w(123)], ["his", w(124)], ["shares.", w(125)]]} out={w(126) - 2} />
    <Sent f={f} color="#fff" size={48} y={850} words={[["the", w(126)], ["shares", w(127)], ["didn't", w(128)], ["go", w(129)]]} />
    <Big f={f} at={w(130)} text="anywhere." y={965} size={160} color="#fff" weight={700} track={-0.05} />
  </AbsoluteFill>
);

const S12 = ({ f, from, to }) => (
  // "Their price did."
  <RedFoot f={f} from={from} to={to} k="b_sheets" start={20}>
    <Big f={f} at={w(131)} text="their price" y={950} size={170} color="#fff" weight={700} track={-0.05} />
    <Sent f={f} color="#fff" size={52} y={1075} words={[["did.", w(133)]]} />
  </RedFoot>
);

const S13 = ({ f }) => {
  // "He fell out of Forbes' top ten richest people in the world." — rev 15b (Timur: "the spacing of the text is a little bit too far … remove
  // the … AI looking box … Forbes, the world's richest, remove that … remove … his little head"): the sentence at normal spacing, a huge
  // "top 10" in black, struck through on "out".
  return (
    <AbsoluteFill style={FLAT}>
      <Sent f={f} y={470} size={60} weight={700} words={[["he", w(134)], ["fell", w(135)], ["out", w(136)], ["of", w(137)]]} />
      <Sent f={f} y={548} size={60} weight={700} words={[["Forbes'", w(138)], ["top", w(139)], ["ten", w(140)]]} />
      <Sent f={f} y={626} size={60} weight={700} words={[["richest", w(141)], ["people", w(142)], ["in", w(143)], ["the", w(144)], ["world.", w(145)]]} />
      <AbsoluteFill style={{ opacity: 1 - 0.6 * eo((f - w(136)) / 14) }}><Big f={f} at={w(134) + 4} text="top 10" y={1040} size={300} /></AbsoluteFill>
      <Strike f={f} at={w(136)} x={150} y={1052} w={780} th={22} />
    </AbsoluteFill>
  );
};

const ClipType = ({ f, at, k, text, y, size, id, start = 0, len = 100, look = "brightness(1.15) contrast(1.1)", n = 16 }) => {
  // a word filled with moving footage (an SVG clipPath of the type over the clip), rising out of its mask like the other big type
  if (f < at) return null;
  const e = eo((f - at) / n);
  const h = size * 1.12;
  return (
    <div style={{ position: "absolute", left: 0, top: y - h / 2, width: 1080, height: h, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - e) * 106}%)` }}>
        <svg width={1080} height={h} style={{ position: "absolute" }}>
          <defs>
            <clipPath id={id}>
              <text x={540} y={h * 0.5 + size * 0.36} textAnchor="middle" fontFamily={FAM} fontWeight={800} fontSize={size} letterSpacing="-0.055em">{text}</text>
            </clipPath>
          </defs>
        </svg>
        <div style={{ position: "absolute", inset: 0, clipPath: `url(#${id})` }}>
          <Pic k={k} f={f - at} start={start} len={len} look={look} push={[1.05, 1.12]} />
        </div>
      </div>
    </div>
  );
};
const S14 = ({ f, to }) => (
  // "And he's still worth about one hundred thirty-three billion dollars." — rev 15b (Timur: "don't re-copy that same style … Don't copy the
  // same one that you used before"): not the hook's sandwich — "$133" filled with the moving RTX card footage, "billion" under it.
  <AbsoluteFill style={FLAT}>
    <Sent f={f} y={600} size={64} weight={700} words={[["and", w(146)], ["he's", w(147)], ["still", w(148)], ["worth", w(149)], ["about", w(150)]]} />
    <ClipType f={f} at={w(151)} k="rtx_hero" text="$133" y={960} size={400} id="ct133" len={to - w(151)} />
    <Big f={f} at={w(154)} text="billion" y={1225} size={180} weight={800} />
    <Sent f={f} y={1380} size={64} weight={700} words={[["dollars.", w(155)]]} />
  </AbsoluteFill>
);

const S15 = ({ f }) => (
  // "So did he actually lose anything?" — black, the white block typing; held until the close
  <AbsoluteFill style={DARK}>
    <Sent f={f} cursor color="#fff" size={76} weight={700} y={905} words={[["so", w(156)], ["did", w(157)], ["he", w(158)], ["actually", w(159)]]} />
    <Sent f={f} cursor color="#fff" size={76} weight={700} y={1005} words={[["lose", w(160)], ["anything?", w(161)]]} />
  </AbsoluteFill>
);

// scene list: from = the scene's first frame; light = a light ground (the watermark turns dark on it)
// ★ A scene holds until the next sentence starts (its first word's lead − 2 f). Then the grounds dissolve over 14 f and the outgoing scene's
//   words rise out of their masks in the first 7 f (SceneOut), so the last words stay up as long as the voice allows and type never lies
//   over type (I.2).
const SCENES = [
  { from: 0, C: S1, light: 1 },
  { from: w(9) - CUR - 2, C: S2, light: 0 },
  { from: w(15) - 2, C: S3, light: 1 },
  { from: w(23) - 2, C: S4, light: 1 },
  { from: w(31) - 2, C: Fortune, light: 1 },
  { from: w(45) - 2, C: Dec1, light: 1 },
  { from: w(58) - 2, C: S6, light: 1 },
  { from: w(73) - 2, C: S7, light: 0 },
  { from: w(78) - 2, C: S8, light: 1 },
  { from: w(92) - 2, C: S9, light: 1 },
  { from: w(105) - CUR - 2, C: S10, light: 0 },
  { from: w(118) - 2, C: S11, light: 0 },
  { from: w(131) - 2, C: S12, light: 0 },
  { from: w(134) - 2, C: S13, light: 1 },
  { from: w(146) - 2, C: S14, light: 1 },
  { from: w(156) - CUR - 2, C: S15, light: 0 },
];
export const XF = 14; // every scene change is a 14-f eased dissolve; the outgoing scene keeps moving under it
const PUSH = 0.03; // each scene drifts in by 3 % over its life — slow, calm

export const Main15 = ({ solo }) => {
  const f = useCurrentFrame();
  const [h] = React.useState(() => delayRender("fonts15"));
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    FONTS_READY.then(() => {
      setReady(true);
      continueRender(h);
    });
  }, []);
  const audio = solo !== "picture" && (
    <>
      <Audio src={aud("vo_trimmed.wav")} />
      <Audio src={aud("bed_yeat.mp3")} volume={0.165} />
    </>
  );
  if (solo === "audio") return <>{audio}</>;
  if (!ready) return null;
  const idx = SCENES.map((s, i) => ({ ...s, i, to: i + 1 < SCENES.length ? SCENES[i + 1].from : TOTAL }));
  const live = idx.filter((s) => f >= s.from && f < s.to + XF);
  const cur = idx.find((s) => f >= s.from && f < s.to) ?? idx[idx.length - 1];
  const closeK = f >= CLOSE_AT ? sm((f - CLOSE_AT + 1) / 14) : 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <GradeDefs />
      <Defs11 />
      {live.map((s) => {
        const C = s.C;
        const op = s.i > 0 && f < s.from + XF ? sm((f - s.from + 1) / XF) : 1;
        const len = s.to + XF - s.from;
        const sc = 1 + PUSH * c01((f - s.from) / len);
        return (
          <AbsoluteFill key={s.i} style={{ opacity: op, transform: `scale(${sc})` }}>
            <SceneOut.Provider value={s.i + 1 < SCENES.length ? s.to + 7 : 1e9}>
              <C f={f} from={s.from} to={s.to + XF} />
            </SceneOut.Provider>
          </AbsoluteFill>
        );
      })}
      {f >= CLOSE_AT && (
        <AbsoluteFill style={{ opacity: closeK, background: K.navy }}>
          <BrandClose at={CLOSE_AT + 6} y={960} />
        </AbsoluteFill>
      )}
      <Watermark lit={cur.light} outAt={CLOSE_AT + 4} />
      {audio}
    </AbsoluteFill>
  );
};
