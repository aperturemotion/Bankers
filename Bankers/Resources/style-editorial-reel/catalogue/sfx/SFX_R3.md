# R3 (SpaceX, "three failed launches"): sound effects, frame by frame

**Source:** `ref2/R3.mp4`, 29.97 fps, 1850 frames (0–1849), 61.7 s. Audio is 48 kHz stereo (`st.wav`).

**Method:**
- Mid/side band levels every 5 ms, averaged per video frame (`ana.py` → `bands5ms.npz`, printed with `tab.py`).
- Beat grid fitted on the 30–60 Hz onsets (`grid.py`).
- Beat-synchronous folding to separate the music from everything else (`fold.py`, `resid.py`, `cand.py`).
- Sub pitch tracking with an 8192-pt FFT (`pitch.py`).
- Sample-identity tests (`cmp.py`): detrended spectral correlation, tonal-peak matching, and low-pass waveform correlation.
- Word onsets from faster-whisper small.en (`words.txt`, ±3 f).
- Zoom images in `z/` (24 px per frame, red lines = cuts, green ticks = beats).

**Reference level:** the narrator is perfectly mono. In voice-only passages the side channel sits at −60 to −120 dB, so **anything in the side channel is music or effects.**
- Voice reference: the per-frame mid level in 300 Hz–3 kHz during narration is **p75 = 36.5 dB**.
- Narration broadband (mid + side, all bands) is **p75 = 42.4 dB**.
- The sound bite (1069–1270) runs about 5 dB louder than the narration.

**How to read the "level" column:** each event is given two ways.
- The peak in the effect's own band, relative to the voice reference (36.5).
- In brackets, the unweighted broadband peak relative to narration broadband (42.4).

**Timing:** synced events measure +0.5 to +1.5 f against their picture frame, so the audio track lags the picture by about 1 f (33 ms) throughout. In a copy, read "+1 f" as "on the frame".

Confidence: **sure** / **likely** / **unsure**, as asked.

---

## 1. The music bed (do this first — everything periodic on the grid is music, not an effect)

**Track and tempo**
- One track, **151.7 BPM**: beat = **11.865 f** (0.3956 s), a half-time feel at 75.8.
- Kicks fall at f = 195.4 + 11.865·k.
- 32-beat phrases begin at k = 0 (f195), 32 (f575), 64 (f955), 96 (f1334) and 128 (f1714).
- The bass follows real notes (E1 41 Hz in A/B, C#2 in C, G#1 at the end). It is a produced song, not a loop.
- **The grid phase holds unbroken from f195 to the end.** The music is never re-edited (no beat jumps) after the drop.

**Level:** the bed sits about 12–20 dB under the voice in the voice band (R3.md: about 10 dB broadband).

| Frames | Section / move | Evidence | Picture / word it meets | Conf. |
|---|---|---|---|---|
| 0–194 | **Intro, no drums**: a sparse mono pad/drone (partial about 250–300 Hz). Small stereo blips on the grid (f77, 88, 172, 184). A side band-noise texture at 1.4–1.7 kHz from 176–206 (pre-drop). | Bed 17–24 dB under the voice; nothing below 60 Hz except the effects | The whole hook and the first white card | sure (texture: unsure) |
| **195 (k=0)** | **Drop**: the 808 kick on every beat with a sustained sub between kicks, plus off-beat stereo low blips (110–500 Hz, 4–7 f after each kick) | m30_60 jumps to 35–38 dB and stays periodic | 4 f after the cut at 191 (out of the white card "BLEW UP THREE ROCKETS"), on "burned" (192) | sure |
| 227–343 | The "small blobs" in the spectrogram are the drop's **off-beat stereo blips** | They recur at a fixed beat phase (+4…+7 f) on every beat. They do not follow the "$100 MILLION DOLLARS" flicker (212–239) | none (music) | sure |
| **575–577 (k=32)** | A **wide stereo pad/chords** layer enters (side 100 Hz–8 kHz). Chord and brightness changes follow on k = 44 (f717), 48 (765), 54 (836)… | Side broadband rises 20–30 dB | 8–10 f **before** the SHUT DOWN card (585): the music change leads the slam, and the slam gets no hit | sure |
| **1069–1270** | **Duck + low-pass under the sound bite.** The 808 drops about 10 dB (m30_60 about 25 vs 35–38); the side above about 500 Hz falls to −50 dB; the side low-mids drop about 12 dB. The track keeps running on the grid underneath. | The switch happens within 2 f of the cut at 1069 | In on the cut into the 60 Minutes bite. Out on the cut to the "8 WEEKS LATER" card at 1271 (off-grid, k ≈ 90.4: an editor's move, not the song's). | sure |
| **1334 (k=96)** | The 808 becomes a **syncopated pulsing** pattern | Beat fold changes shape | "8 weeks later" section, no picture tie | sure |
| **1668–1713 (k=124→128)** | **Breakdown: everything below about 120 Hz removed for exactly one bar** (4 beats, 47 f); the pads continue. The bass returns on the downbeat at 1714–1715. | m30_60 and m60_110 fall 20+ dB | Frames "a 1.6 billion dollar contract" (1672–1725) and the zoom punch at 1676. The bass returns at the end of "contract", 16 f before the cut at 1731. | sure |
| **1761 (k=132)** | The **bright side layer drops out**; it returns around k=136 (f1809) | Side above 4 kHz falls 20–30 dB | On the cut at 1761 / "But here's the part nobody tells you" (1764). It returns on the final white card (1800). | sure |
| **1850.5** | **Hard stop**: no fade, no final hit, no tail | | Last frame | sure |

**Cuts vs beat:** only 14.7 % of the shot starts after f195 lie within ±1 f of a beat (chance 16.9 %).
- **The picture is cut to the words, not to the music.**
- The song's own changes (575, 1668, 1714, 1761) fall 4–17 f before or after picture events. Whether the editor slid the song to place them is unknown.
- What is certain: the drop lands on the first line after the hook card.

---

## 2. Event table — every non-voice, non-music event

Offset = sound onset − picture frame (negative means the sound leads). "End = visual end?" asks whether the sound's end sits on a picture boundary.

| # | Type (conf.) | Onset | Peak | End (−20 dB or cut) | Band | Stereo | Level: in-band vs voice (broadband vs narration) | Picture / word event | Offset | End = visual end? |
|---|---|---|---|---|---|---|---|---|---|---|
| E1 | **Thump**: short sub thump + click ("other"; *likely*) | 1.0–1.5 | 2–2.5 | 3.5 | 40–110 Hz body + 3–9 kHz click | mid | +5.5 dB (60–110 Hz), −1.4 dB (3–9 k) [+3.7] | "$100" pops in red (f1), on "One hundred" | +0.5 | n/a (2.5 f one-shot) |
| E2 | **Thump**, the same sample as E1 (*likely*) | 14.5 | 15.5–16 | 17 | same | mid | +4.1 / +0.4 [+2.7] | "MILLION" pops in (f14), on "million" (17) | +0.5 | n/a |
| E3 | **Riser** (*sure*) | already running at f0–2 (the first ~13 f of the sample are trimmed by the reel start) | 36–41 (crescendo) | **40.9 — cut into E4** | side noise 50 Hz–9 kHz + tonal shimmer at 2555 / 4875 / 7740 Hz | **side** (wide) | +10.4 (110–500 side), −3.3 (4–9 k side) [+9.0] | Builds under "$100 MILLION", into the negative/black/negative triplet (37–39) and GONE (40) | end +0.9 vs the GONE cut | **yes** — ends on the GONE cut |
| E4 | **Impact + sub drop** on the slam word (*sure*) | 40.9 | sub 50–55 (54); crackle 41–50 | −20 dB at about 66; **hard-cut at 68–69** | sub glides **70 → 64 → 59 → 53 → 47 Hz**; crackle 4–18 kHz in the side | both (sub mid + side; crackle side) | **+14.5** (30–60 Hz) [**+11.8**, the loudest moment of the reel] | GONE card at 40 (the voice says "gone" from 38) | +0.9 | no (cut at 68–69, inside the red-card clip C) |
| E5 | **Air burst / ticks** in the side highs ("swoosh"; *likely* as a burst, the individual ticks *unsure*) | 55 | blips at 55, 57–58, 61, 63–64 | about 65–70 | 1–16 kHz | side | −17 (4–9 k side) [the broadband is still E4's tail] | Cut into the zooming red card at 54 ("Three … rockets … destroyed"). The blips sit near the clip swaps and white boxes (58, 59, 63, 65, 66) | +1 vs 54; blips −1…0 vs the boxes | no |
| E6 | **Sub-drop block** (*likely* a designed sub drop; alternative: footage audio) | 116 (fades in 116–120) | 120–132 | **141.9, hard end** | 30–500 Hz noise (+ some 0.3–2 k); sub pitch **53 → 47 → 41 Hz** | both | +14.4 (30–60 Hz mid), +12.2 (30–110 side) [+10.6] | Starts on the 2-f dissolve 115–116 into the 60 Minutes close-up (117–138), under "bankruptcy" (122–134) | +1 | **yes** — ends on the 139–140 dissolve / shot at 141 (+0.9) |
| E7 | **Explosion** (*sure*) | 467 (side 0.5–4 k), lows at 469–471 | 471–479 | about 540–545 | broadband 30 Hz–4 kHz rumble, no pitch glide | both | +10.0 (30–60 Hz) [+7.2] | The fireball appears inside the aerial shot at 467 (the shot starts at 459 after the dip 451–458), on "…in 41 seconds" | **0** vs the fireball (+8 vs the shot start) | **no** — rings across the cuts at 481, 483, 506 and 529 |
| E8 | **Riser**, the same sample as E3 (*sure*) | about 1018–1026 (lows from 1018, side highs from about 1020) | 1066–1068 | **1070.5 — cut**, no impact after | as E3 (the same 2555/4875/7740 Hz peaks) | **side** | +5.3 (4–9 k side), +1.0 (0.5–4 k) [+5.3] | Starts in the control-room shot (1008–1034), runs through the white card "IT'S OVER, GIVE UP." (1035–1068) | onset −15…−17 vs the card, **end +1.5 vs the cut into the sound bite (1069)** | **yes** — ends on the cut into the bite |
| E9 | **Low swell** (riser family, a different sample; *likely*) | **1191.5, on beat k=84** | 1255–1263 | **1271.5–1272 — cut** | 30–300 Hz rumble that widens upward (side 0.5–4 k from 5 → 31 dB; 4–9 k from −50 → +15 after 1228) | both, side-heavy | +11.9 (30–110 side) [+9.1] | Under the bite's "…this in? / Never. / Why not? / I don't ever give up." | onset −80 vs the card cut; **end +0.5…+1 vs the "8 WEEKS LATER" cut (1271)** | **yes** |
| E10 | **Whoosh** (*likely*) | 1399–1400 | 1405–1408 | 1409–1410 | 3–8 kHz | side | −4.3 (4–9 k side), +28 over the same beat phase in other bars [+3.2] | Cut at 1405 to the rocket rising with a long plume, in the voice gap after "stages." (≤1400), before "And Falcon" (1409) | −5 (peak 0…+3) | no (the shot runs to 1433) |
| E11 | **Click** on the zoom punch (*likely*; could be partly the /p/ of "point") | 1677 | 1677 | 1678 | broadband 3–18 kHz | both (side 9–18 k jumps −2 → 17) | −1.3 (3–9 k mid) [−0.7] | Zoom-punch cut into the article headline at 1676, during the breakdown | +1 | n/a (1 f) |

### Checked — no sound

All sure unless noted.

**Slams and cards**
- CRASHED (393–419: the triptych ALL 393 / THREE 397 / CRASHED 404) gets no sound.
- SHUT DOWN (585–605) gets no sound; there is only the pad entry 10 f earlier.
- No white card gets a hit on its cut (157, 1035, 1271, 1623, 1800).
- None of the about 25 word builds on the cards gets a click.
- The "$100 MILLION DOLLARS" flicker (212–239) gets no sound.
- The icon card (899–947: red tile rising 899–922, grey tiles 922 / 928 / 934) gets no sound. The low side element from f908 is music (on k=60).

**Black, dips and flashes**
- Black hold at 433–437 and dip at 451–458: nothing. R3.md's ">4 kHz transients" at 433 and 452 are voice consonants; the side channel is silent there.
- Film-burn and black frames on "FAILURE." (708–710): nothing.
- Washed flash at 699: only a 2-f side-high blip within the music's normal range (*unsure*, treated as none).

**Dissolves and cuts**
- The 2-f dissolves at 481, 976, 1006, 1342 and 1360 and the 4-f dissolve at 1486: nothing.
- The cuts inside the bite (1147, 1200, 1216, 1235): nothing.

**Footage-to-footage cuts**
- Small side-high onsets at the cuts 281 and 293 (and 393 and 438) are −10 to +3 dB absolute, at least 33 dB under the voice.
- They sit at the music's off-beat blip phase. Read them as music, not designed ticks (281 and 293: *unsure*).
- Candidates at 736, 898, 977, 1281, 1374, 1458, 1725 and 1800 were compared with the same beat phase in ±1, ±2 and ±4 bars. None stands out. Only 1405 (E10) does.

**The second "gone" (833–840):** nothing.

**No other effect types** — no shutter, typing, glitch, paper, cash, or natural footage sound anywhere. The only non-narration voice is the bite.

---

## 3. Statistics

### Count per type (11 events; 4 sure, 7 likely, plus the unsure ticks inside E5)

| Type | n | Events | Onset offset vs picture, min / median / max | End offset (ends that sit on a cut) | Duration, min / median / max |
|---|---|---|---|---|---|
| Thump (sub + click), "other" | 2 | E1, E2 | +0.5 / +0.5 / +0.5 | n/a | 2.5 / 2.5 / 2.5 f |
| Riser (side, tonal) | 2 | E3, E8 (one sample) | onset leads its target cut by −38 and −50 f | **+0.9, +1.5** | 37 (trimmed) / — / about 50 f |
| Low swell (riser family) | 1 | E9 | −80 vs its target cut | +0.5…+1 | about 80 f |
| Impact + sub drop / sub-drop block | 2 | E4, E6 | +0.9 / — / +1 | E6 +0.9; E4 is cut off-picture | 26 / — / 28 f |
| Explosion | 1 | E7 | 0 (vs the in-shot fireball) | rings on | about 75 f |
| Whoosh / swoosh | 2 | E10, E5 | −5 (peak 0…+3); +1 | — | 10 / — / about 13 f |
| Click | 1 | E11 | +1 | n/a | 1 f |
| Shutter, typing, glitch, paper, cash, footage sound | 0 | — | — | — | — |
| Music stop | 0 true stops | — | — | — | — |

The bed has these moves instead of stops (section 1):
- 1 duck + low-pass (1069–1270);
- 1 sub breakdown of one bar (1668–1713);
- 1 side-layer dropout (1761–about 1809);
- the hard end at 1850.

**Every onset synced to a picture frame lands at 0 to +1.5 f (median +0.9).** Every effect END that meets a cut lands at +0.5 to +1.5 f (E3, E6, E8, E9). Allowing for the ~1 f lag, **hits start on the picture frame, and risers or swells are cut on the picture frame.**

### Share of picture events that get a sound

| Picture event kind | Get a sound | Which |
|---|---|---|
| Hook type pops ($100, MILLION) | **2 / 2** | E1, E2 |
| Slam words (GONE, CRASHED, SHUT DOWN) | **1 / 3** | GONE only (E3 → E4) |
| Explosion shown full frame (GONE cut-out, the 459 aerial) | **2 / 2** | E4, E7 |
| Effect groups (neg/black/neg triplet 37–39, black hold 433, dip 451, burn + black 708, washed flash 699) | **1 / 5** | the triplet (E3 runs into it) |
| White boxes in the red card (58, 65) | 2 / 2 *unsure* | E5's ticks |
| White word-build cards (cut-in) | **0 / 5** get a hit | E8 runs *through* 1035; E9 *ends* on 1271 |
| Words built on cards (about 25) | 0 | — |
| Hard cuts (70) | **5 / 70 (7 %)** carry an effect onset or end | 40, 54, 1069, 1271, 1405 |
| — of which footage → footage (54) | **1 / 54 (2 %)** | 1405 |
| Zoom punch (1) | 1 / 1 | E11 |
| 2-f / 4-f dissolves (8) | 2 / 8, both bounding one event | E6 (115 → 141) |
| Into / out of the sound bite | 2 / 2 | E8 ends on the in-cut; E9 ends on the out-cut; the bed ducks on both |
| Icon-card tile rises (4), triptych panel changes (3) | 0 | — |

### Density per 10 s (onsets)

| Window | 0–10 s | 10–20 | 20–30 | 30–40 | 40–50 | 50–60 | 60–61.7 |
|---|---|---|---|---|---|---|---|
| Effects | **6** (E1–E6) | 1 (E7) | 0 | 2 (E8, E9) | 1 (E10) | 1 (E11) | 0 |

- **5 of 11 effects fall in the first 2.3 s** (the hook), and 6 in the first 4 s.
- After the hook the reel averages one effect per 10 s, with a 21-s stretch (16.5–34 s) that has none.
- Overall: 1.8 per 10 s.

### Same sample or variation?
- **E1 = E2:** one thump sample. Low-passed waveform correlation is 0.94 and the levels sit within 1 dB of each other (RMS −21.6 / −20.5 dBFS).
- **E3 = E8:** one riser sample. The tonal peaks (2555, 4875, 7740 Hz) match at the same distance from the end, and the detrended spectral correlation is 0.95. The copies are **end-aligned on their cut**: E3 is trimmed by the reel start (37 f) and E8 runs about 50 f. E3 is followed by an impact; E8 is not.
- **E4, E6, E7 and E9 are four different samples** (pairwise detrended spectral correlation 0.28–0.56). Even the two pitched sub drops differ: E4 glides 70 → 47 Hz in about 15 f; E6 falls 53 → 41 Hz over 26 f.
- **Rule:** a sample is used at most twice, and its second use is a deliberate echo (the hook's thump on the next type pop; the hook's riser before the sound bite).

---

## 4. Variability — the picture side

These checks use R3.md's shot table, verified against `frames.csv`.
- 66 of the 71 hard cuts / zoom punches in the table are exactly on a `diff > 25` frame (offset 0).
- The other 5 (285, 543, 582, 1546, 1643) are real cuts between similar-looking shots (diff 10–23).
- Five detected jumps are not cuts: 404 is the CRASHED word, 453/457 is the dip, 699/700 is the washed flash.
- **R3.md's picture timings hold.**

**Shot lengths** (87 real shots; effect and transition frames excluded)
- min **2**, Q1 **12**, median **16**, Q3 **26.5**, p90 38, max **78** f; mean 20.9, SD 14.9.
- **Coefficient of variation 0.71.**
- Footage only (63 shots): 3 / 12 / 16 / 23 / 77, CV 0.64.
- Most common length: 16 f (10 shots), then 22 f (5).

**The pace slows through the reel.** Median shot length per 10-s window: **9.5 → 16 → 15 → 28 → 22 → 31.5 → 50** f. The CV per window is 0.31–0.73.

**Longest run of equal lengths: 2** (54 and 59, 4 f each, inside the red card).
- Within ±1 f: 3 shots (285 / 293 / 300: 8, 7, 8).
- Within ±2 f: 5 shots (251–284: 7, 9, 8, 6, 4).
- **49 %** of neighbouring shots differ by more than 1.5×. The reel never settles into a regular rhythm.

**Caption-to-cut offsets** (48 caption onsets over footage)
- **13 exactly on a cut** (27 %), 20 within ±1 f, 28 within ±3 f. The other 20 change mid-shot.
- When a caption is near a cut, it comes *after* it 11 times and *before* it 4 times.
- Caption onsets against the spoken word (whisper): median −0.3 f, IQR −2.0…+0.8; 57 of 71 within ±3 f. **Captions follow the words; cuts are independent of them.**
- R3.md's own cut-centred count: of 54 captioned-footage cuts, 15 are exact, 22 within ±1, 32 within ±3.

**Effect lengths** (picture)

| Effect | Length |
|---|---|
| Negative | 1 f (×2) |
| Black flash | 1 f (×1) |
| Black hold under a caption | 5 / 3 / 2 f |
| Dip | 8 f, stepped 2 + 4 + 2 |
| Half-mix "dissolve" | 2 f (×7) |
| True dissolve | 4 f (×1) |
| White box | 1 f (×2) |
| Film burn | 1 f |
| Zoom punch | a 1-f ×1.86 jump, then a drift |
| Red-card zoom-out | 1.6 → 1.0, τ ≈ 9–10 f (54 → about 85) |
| White cards | 34 / 34 / 21 / 20 / 50 f |
| Slam cards | CRASHED 27 f, SHUT DOWN 21 f |
| GONE | 14 f |
| Icon card | 49 f |

**Where the reel breaks its own pattern** — each break is a candidate for "copy exactly once":
1. The only black frame before a slam (38), and the only slam that gets sound (GONE: riser + impact). CRASHED and SHUT DOWN are silent.
2. The only effect that ignores the cut grid: the explosion (E7) rings across 4 cuts. Every other designed effect starts or ends on a cut.
3. The hook's riser sample comes back once (E8), with no impact after it: the payoff is the bite's voice, not a boom.
4. The only footage-to-footage cut with a sound (1405, the whoosh), and the only zoom punch, with a click (1676).
5. The only true dissolve (4 f, 1486) is silent; the 2-f half-mixes are used only inside interview or control-room scenes.
6. The longest shots (78 f bite at 1069; 77 f at 1546) sit where the music is ducked (1069) or breaking down (1546 is just before the breakdown at 1668).
7. The only off-grid music move is the un-duck at 1271. Every other music change is the song's own, on the grid.
8. The two flash-like frames after the hook (washed flash 699, burn 708) get no sound.

---

## 5. What a copy must do (R3's sound rules, with numbers)

1. **One song, unedited after its drop.**
   - The intro runs without drums under the hook (R3: 6.5 s).
   - The **drop (kick + sub) lands on the first spoken line after the first white card**, 0–4 f after its cut.
   - Bed about 12–20 dB under the voice in 300 Hz–3 kHz (about 10 dB broadband).
   - The voice stays **mono**; music and effects carry all the stereo width.
   - **Hard stop on the last frame**: no fade, no end hit.
2. **Load the hook** (5 of the 11 effects in the first 2.3 s; 6 by 4 s).
   - A **thump on each hook-figure pop**, onset at 0…+1 f: 2.5 f long, 40–110 Hz body + 3–9 kHz click, about +4…+6 dB over the voice reference in-band. The same sample twice.
   - A **wide (side) riser** that is already running at frame 0 and is **cut on the slam frame** (end at 0…+1 f).
   - On the slam: an **impact + pitched sub drop**, onset at 0…+1 f.
     - The sub glides about 70 → 47 Hz over about 15 f and peaks at +10…+14 f.
     - It reaches about **+14 dB over the voice in-band (+12 dB broadband over the narration)**: the loudest moment of the film.
     - It falls 20 dB by +25 f and is cut at +28 f.
     - Side crackle at 4–18 kHz for the first 10 f.
   - Optional: a light side air burst (−17 dB) on the next card's cut, about 13 f.
3. **One slam in three gets a hit.**
   - Later slam words (CRASHED, SHUT DOWN) are silent.
   - At most the music changes 8–10 f before one.
   - No hits on white cards, no clicks on word builds, no sound on negatives, black holds, dips or burn frames after the hook.
4. **Real explosions get a real explosion.**
   - Broadband, no pitch glide, synced to the **first frame the fireball is visible** (0 f, not the shot's cut).
   - Peak +4…+12 f; lets it ring **about 75 f across later cuts**; about +10 dB in-band.
5. **The hook's riser comes back once before the sound bite.**
   - Starts about 50 f before the bite and runs through the white card before it.
   - Ends **exactly on the cut into the bite** (+0…+1.5 f), with no impact after.
6. **The sound bite gets the bed ducked and filtered.**
   - Within 2 f of the cut in: the kick/sub about −10 dB, everything above about 500 Hz in the music removed.
   - Restore it on the cut out of the bite.
   - Bring the cut out with a **low swell**: about 80 f, starting on a beat, widening from 30–300 Hz upwards, about +12 dB in-band, **cut on the out-cut**.
7. **One whoosh into a rising-rocket cut.**
   - Side 3–8 kHz, about −4 dB vs the voice reference.
   - Onset −5 f, peak 0…+3 f, about 10 f long, placed in a voice gap.
8. **One click on the zoom punch** (+0…+1 f, 1 f, broadband 3–18 kHz).
9. **Let the music frame the payoff.**
   - Remove everything below about 120 Hz for **exactly one bar (4 beats, about 47 f)** under the payoff figure.
   - Return the bass on the downbeat; drop the bright layer on the turn line ("But here's the part…").
10. **Totals and spacing.**
    - About 11 effects in 62 s: **≤ 1 per 10 s after the hook**, with one 15–20-s stretch that has none.
    - About 7 % of hard cuts carry an effect; only about 2 % of footage-to-footage cuts do.
11. **Samples:** at most 2 uses of one sample, the second as an echo, end-aligned on its cut; every other effect is a different sample.
12. **Cut the picture to the words, never to the beat:** only 15 % of cuts sit within ±1 f of a beat, which is chance level.

---

## 6. Uncertainties

- **E6** may be source audio of the 60 Minutes clip rather than a designed sub drop. It is stereo noise with a falling pitch, under the interview, with a hard end on the cut. Either way a copy needs a 26-f low block with those edges.
- **E9** could be a filter opening on the song. It is not the un-ducked bed, though: after 1271 the side lows drop by about 30 dB, so it is an extra layer cut on the picture.
- **E5's individual ticks** may be crackle left over from E4's sample.
- **E11** overlaps the voice's "point".
- Whisper word frames are good to ±3 f.
- The audio lags the picture by about 1 f; it was measured, not corrected.
- Level figures are unweighted band levels, not LUFS.

**Files** in `sfx/R3/`:
- scripts: `ana.py`, `tab.py`, `grid.py`, `fold.py`, `resid.py`, `cand.py`, `pitch.py`, `cmp.py`, `evlev.py`, `shots.py`, `words.py`, `zoom2.py`;
- data: `words.txt`;
- zoom images: `z/*.png`.
