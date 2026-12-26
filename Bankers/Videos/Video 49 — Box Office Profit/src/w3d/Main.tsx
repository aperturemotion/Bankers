// @ts-nocheck
// ★★ V45 "The First Trillionaire Isn't One Anymore" (Elon Musk's 2026) — cloned from V41's engine; THE EXCHANGE (stations.tsx, windows.ts);
//   the 3-D World style MAXED OUT (CLAUDE.md 2026-12-18). The composition id stays "RonaldWayne" (the tools key on it). Notes below are history.
// ★ V40 "The Man Who Walked Away From 10% of Apple" (Ronald Wayne) — cloned from V39's engine (itself V38's), the BANKERS 3-D WORLD style.
//   ONE WebGL world (blue-hour Brattleboro, Vermont), ONE continuous camera assembled from the stations' shots, the HTML
//   annotation layer pinned to world points, the karaoke caption, the Bankers watermark and the BANKER$ close; voice, song, effects.
//   Station contract (src/w3d/st_<id>.tsx): export const ST = { id, origin:[x,y,z], from, to,           // frames it is mounted
//     shots: () => [{ a, b, pos, target, fov?, arc? }],   // WORLD coordinates (add origin), arrival first
//     Scene: ({ f }) => <R3F group content in the station's LOCAL coords>,
//     Overlay: ({ f, P }) => <HTML; P(localPoint) → screen {x,y} through the live camera>,
//     sfx: () => [cueAt(...)] }
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Audio, Sequence, useCurrentFrame, delayRender, continueRender } from "remotion";
import { FONTS_READY } from "../bnx/fonts";
import { aud } from "../bnx/aud";
import { World3D, makeCam, smoothCam, projectWith, HouseLights, ease } from "./kit";
import { Karaoke } from "./karaoke";
import { CHIPS, TOTAL, VO_END } from "./take_rt";   // rev 4c: REAL time — the voice, the karaoke, the close
import { HOOK_SHIFT as S, HOOK_ID } from "./shift";
import { BrandClose, Watermark } from "../bnx/close";
import { SfxLayer, cueAt } from "../bnx/SfxLayer";
import { STATIONS } from "./stations";
import { WIN } from "./windows";

export const CLOSE_AT = VO_END + 12;          // the close begins after the last line's breath
// ★ the song (Timur, 2026-11-26: "change the song to the video about Nvidia sold … billion of chips in 3 months" = Video 34 "Nvidia Keeps",
//   whose bed was 711): the file as he gave it (public/711.mp3, the copy Videos 11–16 used), ONE volume for the whole film (STYLE 11.3,
//   2026-10-15 / 10-22), started so its big drop (117.38 s in the source) lands on "In 2003," (frame 212); the volume matches the FOCUS
//   bed it replaces as heard (both −24.8 LUFS over the body: the 711 body is −10.1 LUFS at 1.0 → 0.18)
// ★ V39 rev 3 (Timur, 2026-11-27: "change the song to the song that was used in the Powerball video" = Video 32 "Powerball Quarter", whose
//   song was Radiohead — "Everything In Its Right Place" (Instrumental), public/music_radiohead.mp3, the same file Videos 4/10/11/36 used).
//   It holds one level from its first second (no intro, no drop), so it plays from its top in one regime; its volume matches the 711 bed it
//   replaces AS HEARD over the film's 73.4 s (711 at 0.18 from 110.0 s: −25.2 LUFS; Radiohead at 1.0 from 0: −14.7 LUFS → 0.30).
//   (The 711 settings were: BED_FILE "711.mp3", BED_START 3521 − farm.start − 4, BED_VOL 0.18.)
// rev 3 (Timur, 2026-11-30: "we gotta change the song" → "use the one used in the previous apple video" = Video 28 "Apple Thousand X":
// "Me And The Devil", public/music_devil.mp3 (the same file as Videos 13/14). Even level from its first second, so it plays from its top;
// matched AS HEARD to the Radiohead bed it replaces: −10.6 vs −14.7 LUFS over the film's length → 0.30 × 10^(−4.1/20) = 0.19.
// ★ rev 2 (Timur, 2026-12-03: "change the song to the one that used in the Theranos video … use the song right from the start of the video,
//   from basically 0 seconds"): Video 37's bed = FOCUS as Video 37 played it (public/bed_theranos.mp3, a byte copy of V37's bed_focus.mp3:
//   sub-bass shelved −24 dB, levelled to −25.3 LUFS, played at 1.0 from its top). Its first second at frame 0; at 1.0 it sits where the Devil
//   bed sat (Devil at 0.19 ≈ −25 LUFS), so the mix is unchanged. (Devil settings were: "music_devil.mp3", BED_START 166, BED_VOL 0.19.)
// ★ V45 FINAL (Timur, 2026-12-18: "change the song to the one used in the selbees video") = Video 38's song, public/711.mp3 (a byte copy,
//   md5 07f395e8…), played as Video 38 played it: ONE volume, started so its big drop (117.375 s in the source, measured) lands on the first
//   hard cut — the first frame of the exchange floor (frame 181, "On June 12,"); the build runs under the hook. Matched AS HEARD to the
//   FOCUS bed it replaces over the film's 69.93 s: FOCUS at 1.0 = −25.1 LUFS; 711 from 111.33 s = −10.3 LUFS → 0.18 (−25.2 LUFS), which is
//   also Video 38's own setting. (The FOCUS settings were: "bed_theranos.mp3", BED_START 0, BED_VOL 1.)
// ★ rev 3 (Timur, 2026-12-22: "also use the song that was used in the 847 powerball video") = Video 35 "Lottery Tear" ($847M Powerball):
//   its bed public/bed_radiohead.mp3 (Radiohead, a 72.8 s edit levelled to −28.7 LUFS, played there at 1.0 from its top). Copied here as
//   bed_radiohead847.mp3 with +3.6 dB baked in so it sits AS HEARD where the 711 bed sat (−25.1 LUFS over the film; peak −8.2 dBFS), from
//   frame 0 (it covers the film's 69.3 s). (The 711 settings were: "711.mp3", BED_START 3370, BED_VOL 0.18.)
// ★ FINAL (Timur, 2026-12-22: "i think the music is too quiet make it louder, right now you can barely hear it"): the same bed +4.5 dB
//   (bed_radiohead847_loud.mp3, −20.9 LUFS over the film vs the voice's −20.4; peak −4.0 dBFS). Was "bed_radiohead847.mp3" (−25.4 LUFS).
// ★ V48: V47's song at the USUAL level (CLAUDE.md 2026-12-22 seventh note: 4.2–4.4 LU under the voice; the louder V47 bed was for that film only)
// ★ V48 rev 4 (Timur, 2026-12-24: "we need to change the song" → "Use song 1, Artemas"): Video 42/43's song, Artemas "i like the way you kiss me"
//   (Instrumental), cut for this film by scratchpad/bed48.py: its drop on the first store frame (184), its own dead stop at 55 s filled, faded at the end.
//   -10.7 LUFS in the file → 0.186 = the Radiohead bed's level as heard (−25.3 LUFS while he speaks, 4 LU under the voice).
// ★ V49 rev 3 (Timur, 2026-12-26: "do 1, metro boomin"): Metro Boomin, "Superhero (Heroes & Villains)" (Instrumental), cut for this film by
//   scratchpad/songpick49/bed49.py from the full file Timur sent (2026-12-26). The two bars before the song's own half-second stop open the film,
//   the stop falls in the blackout, and on "It may not have made a cent of profit." (frame 125) the song slams back in at its first drop and runs
//   as recorded to the end: no loop, one splice, inside the silence. Same level as before (4.3 LU under the voice).
const BED_FILE = "bed_superhero49.mp3";
// rev 3b (Timur, 2026-12-01: "the song starts on the second … make it start right away from the very start"): the file opens with ~5.5 s of a
// sparse riff broken by near-silent gaps (55 % of its 0.1 s windows under −40 dB); the full arrangement starts at 5.55 s. Start there (frame
// 166 = 5.533 s) so the song is fully in from frame 0. Loudness over the film is the same from either point (−10.6 LUFS), so BED_VOL stays.
const BED_START = 0;   // was 3370 for 711   // V47: 112.333 s, so the 711 drop (117.375 s = 3521) lands on the kicker "Equifax agreed" (frame 151)
// (V45 was 3403: the drop on its hook's December cut on "Six", frame 118.)
const BED_VOL = 0.212;   // 4.3 LU under this take (the file is −12.1 LUFS)
// rev 4c: every station but the hook is authored in STORY time (real − S): its shots move by +S
const real = (s) => (sh) => (s.id === HOOK_ID ? sh : { ...sh, a: sh.a + S, b: sh.b + S });
// V47 integration: a station's shots never start at or after the NEXT station's window start (some builders emit per-frame shots
//   through their own `to` = end + 8, which overrode the next station's first cut and flew the camera between places — f298–328, f1729–1737).
const _lim = (i) => { const n = STATIONS[i + 1]; const w = n && WIN()[n.id]; return w ? w.start : Infinity; };
const shotsAll = STATIONS.flatMap((s, i) => s.shots().map(real(s)).filter((sh) => sh.a < _lim(i))).sort((p, q) => p.a - q.a);
const story = (s, f) => (s.id === HOOK_ID ? f : Math.max(0, f - S));   // the frame a station is handed
// the camera's final move: up and away into the navy sky as the close comes in (the world falls away under BANKER$)
const lastShot = shotsAll[shotsAll.length - 1];
// V39: the last place is INSIDE the store, so the outro PULLS BACK along the view (12 m, rising 1.5 m) instead of lifting into the sky
const _d = [lastShot.pos[0] - lastShot.target[0], lastShot.pos[2] - lastShot.target[2]], _n = Math.hypot(_d[0], _d[1]) || 1;
// style pass (2026-11-28): the pull-back scales with the last shot's aim distance (≈ 2.5×, over 80 f) so a close last pose doesn't zip
const _aim = Math.hypot(lastShot.pos[0] - lastShot.target[0], lastShot.pos[1] - lastShot.target[1], lastShot.pos[2] - lastShot.target[2]);
const _back = Math.min(12, 2.5 * _aim);
const OUTRO = { a: CLOSE_AT + 24, b: Math.min(TOTAL - 1, CLOSE_AT + 104),
   pos: [lastShot.pos[0] + (_d[0] / _n) * _back, lastShot.pos[1] + 0.12 * _back, lastShot.pos[2] + (_d[1] / _n) * _back], target: [lastShot.target[0], lastShot.target[1] + 0.5, lastShot.target[2]], fov: 40 };
export const CAM_RAW = makeCam([...shotsAll, OUTRO]);
// one continuous glide (kit.smoothCam). rev 3 (Timur, 2026-11-26: "smoothen the camera move as much as you can … really pleasant"):
//   SIGMA 14 → CAM_SIGMA; shots flagged `raw` (a move threading an opening) stay as authored
export const CAM_SIGMA = 14;
export const CAM = smoothCam(CAM_RAW, TOTAL, shotsAll.filter((s) => s.cut).map((s) => s.a), CAM_SIGMA, 24, shotsAll.filter((s) => s.raw).map((s) => [s.a - 2, s.b + 2]));
// ★ CROSS-DISSOLVES (rev 3; the reference style's 0.2–0.5 s dissolve, CLAUDE.md 3-D World §B6): Timur on the 24 s flight to the kitchen —
//   "it looks a bit weird … a lot of changes at the same time. Make it more aesthetic and more clean and smooth". The incoming station
//   cuts in at `at` (its first shot is cut: true); for HALF frames either side a SECOND canvas renders the other station with its own
//   camera (the outgoing one still drifting on its own last shot, the incoming one held on its first pose, which it leaves from rest),
//   and the two pictures cross-fade on a smootherstep. The 70 s window → brochure cut became one too (it pushed through the pane onto
//   the blank back wall: 8 grey frames).
const HALF = 7;
// V39: EVERY scene boundary is a cross-dissolve (twelve unlike places): the incoming station's first shot is a cut at its window start
// Bankers style rule 2 (Timur, 2026-11-27, V38: "seamless transitions … preferably no fade outs"): NO cross-dissolves — every station designs
// its own arrival (a continuous camera move, or a motivated match cut on a shared/filling surface). The old every-boundary dissolve is off.
// rev 2 (Timur, 2026-11-30: no lamp/glow push, "just make like a normal smooth transition"): Nasdaq → Pahrump and Pahrump → the dealer
// ★ V45 final pass: a new room lands 4 frames before its sentence's first word, so the PREVIOUS sentence's caption used to sit over the new
//   room for those frames (at every hard cut). The caption now changes ON the cut: where a chunk would end up to 8 frames after the first
//   frame of the new picture, it ends at that frame and the next chunk starts there. A hard cut = the next station stands at another origin;
//   the new picture is first seen on start + 1 (measured on the camera dump and on the MP4: 180 → 181, 423 → 424 …).
const CUT_CHIPS = (() => {
  const W = WIN();
  // V45 rebuild: hard cuts inside one place (same origin) are listed by hand — the hook's June → December switch (127), the desk's
  // phone and back (637, 703), slide → swings (803), swings → dec4 (1023), the watchlist cut (1059),
  // the vault's cut on "worth" (1756) and fair → line (1876).
  // V45 STORY (2026-12-19): the hook's June → December switch on "Six" (118), the desk's man and back (871, 1004), oct → dec4 (1564),
  // the calendar → watchlist (1615), fair's HQ signs and the vault comparison (2032, 2062, 2086, 2102).
  const SAME_ORIGIN_CUTS = [];   // V48: none
  const starts = [...STATIONS.filter((s, i) => i > 0 && W[s.id] && String(s.origin) !== String(STATIONS[i - 1].origin)).map((s) => W[s.id].start + 1), ...SAME_ORIGIN_CUTS].sort((a, b) => a - b);
  const out = CHIPS.map((c) => ({ ...c }));
  out.forEach((c, i) => { const cut = starts.find((x) => x > c.at && x < c.until && c.until - x <= 8); const n = out[i + 1]; if (cut != null && n && n.at === c.until) { c.until = cut; n.at = cut; } });
  return out;
})();
export const DISSOLVES = STATIONS.filter((s) => false /* V41: no cross-dissolves */).map((s) => ({ at: WIN()[s.id].start, pre: STATIONS[STATIONS.indexOf(s) - 1].id, post: s.id })).map((d) => ({
  ...d, camPre: makeCam([...shotsAll.filter((s) => s.a < d.at), OUTRO].filter((s) => s.a < d.at)), camPost: makeCam(shotsAll.filter((s) => s.a >= d.at))
}));
// V48: on a bright sky the vignette reads as a dark oval, so it steps back to 25 % in the daylight scenes. It changes ON the hard cut
//   (start + 1 = the first frame of the new picture), never during a shot.
const BRIGHT = ["castle", "press", "lobby"];
const vigAt = (f) => (BRIGHT.some((id) => { const w = WIN()[id], i = STATIONS.findIndex((s) => s.id === id), n = STATIONS[i + 1] && WIN()[STATIONS[i + 1].id]; return w && f > w.start && (!n || f <= n.start); }) ? 0.25 : 1);
// captions over busy pale things: the cheering house of the hook (until the lights go out); the printed tickets until the camera has pulled back; the popcorn column, then the marble counter, until the cape closes the scene
const CAP_DIM = [{ a: 0, b: WIN().hook.start + 122, o: 0.28 }, { a: WIN().press.start + 10, b: WIN().press.start + 128, o: 0.6 }, { a: WIN().lobby.start + 62, b: WIN().lobby.end, o: 0.55 }];
const dissolveAt = (f) => DISSOLVES.find((d) => f >= d.at + 1 - HALF && f < d.at + 1 + HALF);   // a cut shot at `at` lands on at + 1
// the store's push INTO the leaflet's bright diagram cuts to the dark coin wall (measured 159 → 102 mean levels at 480 → 481)
const CUT_FLASH = [];   // V39: none yet
// a flight between stations crosses the navy HAZE (the reference style's "through a boundary" transition): the fog thickens to full
// as the camera crosses and clears as it lands, so a fast arrival into a small room never flashes (test: 51 → 81 levels in one frame)
const HAZE = [];   // rev 3: the 24 s flight through the haze is a cross-dissolve now (DISSOLVES)
// ── Bankers style rule 18 (Timur, 2026-11-27, V38): "each sound effect should be linked to an actual visual or change … perfectly synced …
// starts when the movement … starts and ends when the movement … finishes". Camera whooshes ONLY on fast camera moves MEASURED on the film's own
// camera (scratchpad/fastmoves.py out/cam_s.json 40 18) — REAL frames [start, end]; re-run it after any camera change and paste its list here.
const FAST_MOVES = [];   // V48 rev 1: nothing passes 30 px/f and the hook's fly-out is gone (the falling gift tower has its own sounds)
const CAM_WHOOSH = new Set(["whooshsoft", "whooshlong", "airwoosh"]);   // the old per-travel whooshes: replaced by the synced ones below
const WH_VOL = { whooshlong: 0.56, airwoosh: 0.4, ee_whoosh_medium_whoosh_01: 0.29, ee_whoosh_large_whoosh_01: 0.37 };   // each ≈ −19 dB under bed + voice (V38 sfxaudit.py)
const WH_FILES = { whooshlong: 31.5, airwoosh: 53.4, ee_whoosh_medium_whoosh_01: 62.9, ee_whoosh_large_whoosh_01: 74.4 };   // file length, frames
const moveWhoosh = ([a, b], i) => {
  const L = b - a + 1;
  const s = L < 40 ? "whooshlong" : L < 58 ? "airwoosh" : i % 2 ? "ee_whoosh_medium_whoosh_01" : "ee_whoosh_large_whoosh_01";
  return { s, at: a, dur: L, rate: WH_FILES[s] / L, fadeIn: Math.round(L * 0.25), fade: Math.round(L * 0.35), xf: true, vol: WH_VOL[s] };
};
export const SFX = [
  ...STATIONS.flatMap((s) => (s.sfx ? s.sfx().map((c) => (s.id === HOOK_ID ? c : { ...c, at: c.at + S })) : [])).filter((c) => !CAM_WHOOSH.has(c.s)),
  ...FAST_MOVES.map(moveWhoosh),
];

const AudioLayers = () => (
  <>
    <Sequence from={0}><Audio src={aud("vo_trimmed.mp3")} volume={1} /></Sequence>
    <Audio src={aud(BED_FILE)} startFrom={BED_START} volume={BED_VOL} />
    <SfxLayer cues={SFX} total={TOTAL} />
  </>
);
// ★ V40 rev 3d: THE WORLD MOUNTS ONLY AFTER THE HOUSE FONTS HAVE LOADED. Every canvas print (straps, bands, signs, paper) is drawn when its
//   component first mounts; drawn before Anton/Figtree arrived it kept the fallback face in that render tab only, so frames from different
//   tabs disagreed and the $10,000 straps flickered (Timur, 2026-12-01). The frame is held (delayRender) until the fonts are in.
export const RonaldWayne = (props) => {
  const [ok, setOk] = useState(false);
  // V48: two holds, so a stall names its cause: the fonts themselves, or the world's first mount (which the old single label also covered)
  const [hFonts] = useState(() => delayRender("house fonts loading"));
  const [hold] = useState(() => delayRender("world's first mount (after the fonts)"));
  useEffect(() => { const go = () => { continueRender(hFonts); setOk(true); }; FONTS_READY.then(go, go); }, []);
  useEffect(() => { if (ok) continueRender(hold); }, [ok, hold]);
  if (!ok && props.solo !== "audio") return <AbsoluteFill style={{ background: "#001C3C" }} />;
  return <RonaldWayneWorld {...props} />;
};
const RonaldWayneWorld = ({ solo }) => {
  const f = useCurrentFrame();
  if (solo === "audio") return <AbsoluteFill style={{ background: "#001C3C" }}><AudioLayers /></AbsoluteFill>;   // the render's audio pass (no WebGL)
  const k = CAM(f);
  // around a dissolve the main canvas carries only the station whose camera CAM is on (the other one is on the second canvas)
  const live = STATIONS.filter((s) => { const g = s.id === HOOK_ID ? f : f - S; return (g >= s.from || s.from <= 0) && g <= s.to && !DISSOLVES.some((d) => (f <= d.at && s.id === d.post) || (f > d.at && s.id === d.pre)); });
  const dz = dissolveAt(f);
  const dzOther = dz && STATIONS.find((s) => s.id === (f <= dz.at ? dz.post : dz.pre));
  const dzW = dz ? ease(f, dz.at + 1 - HALF, dz.at + 1 + HALF) : 0;   // the incoming picture's weight (smootherstep): 0.5 at the cut
  // the light of overlapping stations CROSS-FADES by how near the camera's aim is to each (it never doubles); one shadow caster
  const near = live.map((s) => { const lt = s.light?.target ?? [0, 0, 0]; const dx = k.target[0] - (s.origin[0] + lt[0]), dz = k.target[2] - (s.origin[2] + lt[2]); return Math.exp(-Math.sqrt(dx * dx + dz * dz) / 25); });
  const nsum = near.reduce((a, b) => a + b, 0) || 1;
  const top = near.indexOf(Math.max(...near));
  const veil = ease(f, CLOSE_AT + 8, CLOSE_AT + 40);   // the world dims to the navy ground under the close
  return (
    <AbsoluteFill style={{ background: "#001C3C" }}>
      <World3D cam={CAM}>
        {live.map((s, i) => { const { key: keyPos, ...lt } = s.light ?? {}; return (
          <group key={s.id} position={s.origin}>
            <HouseLights target={[0, 0, 0]} {...lt} {...(keyPos ? { keyPos } : {})} gain={(near[i] / nsum) * (s.lightGain ? s.lightGain(story(s, f)) : 1)} casts={i === top} />
            <s.Scene f={story(s, f)} />
          </group>
        ); })}
      </World3D>
      {dz && dzOther && (
        <AbsoluteFill style={{ opacity: f <= dz.at ? dzW : 1 - dzW }}>
          <World3D cam={f <= dz.at ? dz.camPost : dz.camPre}>
            {(() => { const { key: keyPos, ...lt } = dzOther.light ?? {}; return (
              <group position={dzOther.origin}>
                <HouseLights target={[0, 0, 0]} {...lt} {...(keyPos ? { keyPos } : {})} gain={dzOther.lightGain ? dzOther.lightGain(story(dzOther, f)) : 1} casts />
                <dzOther.Scene f={story(dzOther, f)} />
              </group>
            ); })()}
          </World3D>
        </AbsoluteFill>
      )}
      {/* the reference look: a strong vignette, the lower quarter pushed dark for the captions (CLAUDE.md 3-D World §B7) */}
      <AbsoluteFill style={{ opacity: vigAt(f), background: "radial-gradient(ellipse 85% 70% at 50% 42%, rgba(0,0,0,0) 55%, rgba(0,8,22,0.55) 100%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,8,22,0) 62%, rgba(0,8,22,0.38) 80%, rgba(0,8,22,0.62) 100%)" }} />
      {/* the annotation layer, pinned through the same camera */}
      {/* rev 4c: a story-time station's overlay sits in a Sequence shifted by S, so its Tags/Counters (useCurrentFrame) read story frames too */}
      {live.map((s) => { const P = (p) => projectWith(k, [p[0] + s.origin[0], p[1] + s.origin[1], p[2] + s.origin[2]]); return s.Overlay && (s.id === HOOK_ID
        ? <s.Overlay key={s.id} f={f} P={P} />
        : <Sequence key={s.id} from={S} layout="none"><s.Overlay f={f - S} P={P} /></Sequence>); })}
      {/* a matched cut from a bright surface onto a darker one carries the light across (a soft flash that decays) — flash.py: no one-frame jump */}
      {CUT_FLASH.map((c) => f >= c.at && f < c.at + c.dur && <AbsoluteFill key={c.at} style={{ background: c.color, opacity: c.o * (1 - ease(f, c.at, c.at + c.dur)) }} />)}
      {HAZE.map((h) => f > h.a && f < h.b && <AbsoluteFill key={h.a} style={{ background: "#0A2A52", opacity: ease(f, h.a, h.peak) * (1 - ease(f, h.peak, h.b)) }} />)}
      <AbsoluteFill style={{ background: "#001C3C", opacity: 0.86 * veil }} />
      <Karaoke chips={CUT_CHIPS} hideFrom={CLOSE_AT + 4} dim={CAP_DIM} />
      {f >= CLOSE_AT && <BrandClose at={CLOSE_AT + 22} y={960} />}
      <Watermark lit={1} outAt={CLOSE_AT + 10} />
      {solo !== "picture" && <AudioLayers />}
    </AbsoluteFill>
  );
};
