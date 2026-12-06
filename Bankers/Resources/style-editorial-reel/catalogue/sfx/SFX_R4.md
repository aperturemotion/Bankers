# R4 "Sam Altman fired and reinstated": sound-effects catalogue

29.97 fps, 1486 frames (f0–1485), 49.58 s. Frames are picture frames (f = round(t × 29.97)).
Source: `st.wav` (stereo). Picture data: `catalogue/R4.md` (shot table, A3 negatives, A4 strobes, A5 invert boxes, A6 empty beats).
Word times: faster-whisper small.en, accurate to about ±3 f.

**Short answer.** R4 has almost no sound effects. There are **2 real SFX**: two low, wide booms at f294–310 and f411–427. There are also **3 unsure items**.
Everything else that feels like sound design is the **music bed**: a hard stop, a riser and drop, a fade into a stop, a 5.5-s break, a riser back in, and an ending on the bar.
There is no sound on cuts, montage links, typing, strobes, invert boxes, negatives (except one), slam cards or the white flash.

**Confidence labels** used throughout:
- **sure**: seen in several independent measures (mid/side spectrum, L/R correlation, music-removed residual) and clearly not voice or music.
- **likely**: probable, with one competing explanation.
- **unsure**: could be music, voice reverb or footage ambience.

---

## 1. Music bed (work this out first)

| Item | Value |
|---|---|
| Tempo | **123.95 BPM**, played with a half-time feel (≈ 62 BPM) |
| Grid in frames | beat **14.51 f**, bar **58.03 f**, 16th **3.63 f** |
| Grid phase, section A (f89–692) | beats at k × 14.51 f, phase 0. The 808 note changes at 319, 334, 362, 391 and 406 all sit on beats. |
| Grid phase, section B (f873–1453) | **+2.73 f** (+0.091 s). Bar lines at 873.2, 931.3, 989.3, 1047.3, 1105.3, 1163.3, 1221.4, 1279.4, 1337.4, 1395.4, 1453.5. |
| Instruments | Sustained 808 sub with notes G1 49.1 / A1 55 / A#1 58.2 / D2 73.4 Hz, changing on beats. Hats and percussion in a tresillo 3-3-2 pattern on 16ths (steps 0, 3, 6, 8, 11, 14). A wide stereo clap/snare, e.g. side bursts at 1003.8, 1061.5 and 1177.8 (beat 2), 1090.5 (beat 4) and 1133.5 (beat 3); it is audible in voice pauses. In section B a gap in the side sub just before the downbeat every 2 bars (e.g. 986–989). |
| Loop | The pattern repeats every 1–2 bars. It is not sample-identical over 4 bars, so the track is produced rather than a short loop. |
| Ducking | **None.** Side 808 is 13.5 dB while the voice talks vs 15.3 dB in pauses, which is just voice masking. HF is about +3 dB in pauses. No pumping is seen at word onsets. |
| Filtering | None detected (no low-pass sweeps). |

### Music structure, with the picture event and offset (music frame minus picture frame)

| Frames | Music event | Picture/word nearby | Offset | Confidence |
|---|---|---|---|---|
| f1–39 | Intro: pad plus wide low pulses under the hook montage, sub −11.9 dB vs voice | hook photos 0–46 | — | sure |
| **f39/40** | **Hard stop** of the intro | cut to the red card at 47 | **−7…−8** | sure |
| f40–73 | Near silence (quiet low pulses only) | red card 47–78 | — | sure |
| **f74–89** | **Riser**: side noise 150 Hz–6 kHz plus a sub swell in mid, **15 f** | ChatGPT card from 79 | starts −5 | likely (music transition) |
| **f89/90** | **Beat drops in** (2.97 s) | inside the ChatGPT card (cut 79); not on a cut | +10…+11 after the cut | sure |
| f89–667 | Steady beat, sub +1.1 dB vs voice | — | — | sure |
| **f667–692** | **Fade**: mid 808 30 → 21 → 8 dB, about −22 dB over 25 f | white typewriter cards | — | sure |
| **f693** | **Hard stop** | cut to the red "the revolution!" card at 697; slam word "revolution" at 704 | **−4** vs the cut, **−11** vs the slam word | sure |
| f693–857 | **Break, 5.5 s with no beat** (sub −36.5 dB vs voice). Contains events 4 and 5 below. | red framed clips 720–820, cuts 826, 840, 856 | — | sure |
| **f858–873** | **Riser** (15 f, side noise plus sub swell, same type as 74–89) | text 863 | — | likely (music) |
| **f873/874** | **Beat back in, on the bar line**, mid-shot | next cut 883 (art montage starts) | −9…−10 vs the cut | sure |
| f873–975 | Heavier, wider, distorted low layer under the whole art montage, sub **+3.4 dB** vs voice | montage 883–984 | — | sure |
| f975–1453 | Section B, sub +1.6 dB vs voice. The cut to "Competitors" at 985 falls in a pre-downbeat gap; the downbeat is at 989. | — | cut −4 before the downbeat | sure |
| **f1453** | **Beat ends on the bar line**. The A1 808 tail rings to about 1475. | red "they" card 1451 | **+2** | sure |
| f1477 / 1485 | Voice ends 1477; picture ends 1485 | slam cards they/can/never/clone! (1451/1458/1462/1467) have **no hits** | — | sure |

**The music stops on 3 of the 8 red-ground entries** (47, 697, 1451), always 2–8 f before or at the red card. It never stops elsewhere.

**Cuts are not on the beat.** 10% of cuts fall within ±1 f of a beat, against 14% expected by chance. Measured against 8ths the figures are 30% vs 28%. Median |cut − nearest beat| = 4.1 f.
Word onsets are not on the beat either. The edit follows the voice; the music runs on its own.

**Music level under the voice.** The reference is the voice's mid 300–3k level, median over voiced frames = 0 dB.

| Section | Level vs voice |
|---|---|
| 808 sub (mid 25–110 Hz), section A | +1.1 dB |
| 808 sub, section B | +1.6 dB |
| 808 sub, montage | +3.4 dB |
| 808 sub, break | −36.5 dB |
| 808 sub, intro | −11.9 dB |
| Music in the voice band (300–3k) during pauses | −2…−5 dB |

The music is loud in the sub and sits just under the voice in the mids.

---

## 2. SFX event table

Column notes:
- Level = band energy of the event in its own band minus the voice's typical mid 300–3k level (dB).
- Offset = onset frame minus picture frame.
- "End = visual end?" asks whether the sound ends where a picture element ends.

| # | Onset | Peak | End | Type | Band | Stereo | Level vs voice | Picture / word event | Offset | End = visual end? | Confidence |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 294.5 (pre-swell) | 297.5–301 | decays by 305–308, tail −17 dB by about 310–312 | **sub boom / impact** ("whoomp" with a short pre-swell) | 30–600 Hz: sub 30–50 Hz plus body 100–400 Hz. HF crack 6–16 kHz at 297.5–299.5, probably partly the "s" of "seven". | **both, very wide**: L/R correlation 0.33–0.50 in 30–400 Hz (normal 0.9–1.0) | side 30–600 Hz **0…+5 dB**; mid sub **+2…+5 dB**; about +9–12 dB over the 808 in the sub | word "seven" (of "700") at 297: onset −2.5, peak +1. "700" text at 300: onset −5.5, peak about −1. **Negative frame 301–302**: onset −6.5, peak −3. Crowd cut 289: +5.5. | **−2.5 vs word, −6.5 vs negative** | No (next cut 325) | **sure** non-voice; boom **sure** |
| 2 | 411.5 | 415–420 (side 150–400 Hz up to 25 dB) | −10 dB by 421, −16 dB by about 427, faint tail to 436–438 | **sub boom / rumble** | 30–600 Hz, no HF | both, side-dominant, L/R correlation 0.80–0.86 | side **≈ 0 dB**; mid sub **−1…−5 dB** | **cut to Creation of Adam at 411** (start of the A2 treatment chain). The treatment cuts 418/420, negative 426 and halftone 427 fall inside its body and tail, with no sound of their own. | **0 vs the cut** | No (the chain runs to 429+) | **sure** non-voice; boom (not whoosh) **likely** |
| 3 | 259.5 | 260 | 262 | short wide **HF swish**, layered on the "s" of "something" | 4–16 kHz | side-heavy: side HF excess +31 dB at 260; L/R correlation 0.41 vs about 0.8–0.9 for normal sibilants | side HF **−5 dB**; mid HF −1 dB (includes the sibilant) | **negative plus streak-smear slam "something" 259–262** | 0…+0.5 | **Yes**: ends with the smear frames (262) | **unsure** (could be a widened sibilant) |
| 4 | 825–828 | about 832 | 839–840 | low wide **rumble**, side only | 60–400 Hz | **side only**: cancels in mono, mid sub −31…−36 dB | side **−3…−9 dB** | in the music break, red framed clip; cut 826 ("CEO") | −1…+2 vs the cut | **Yes**: ends at cut 840 | **unsure**: stereo low whoosh, a reverb throw on "CEO", or footage ambience |
| 5 | 840.5 | flat | 856 | quiet **sub tone**, A1 54.7 Hz | 50–60 Hz | mid | **−20…−30 dB** (mid) | starts at cut 840 | +0.5 | **Yes**: ends at cut 856 | **unsure**: sub pad (music) or a footage-like bed |
| (R1) | 74 | 89 | 89 | riser | 150 Hz–6 kHz side noise plus sub swell | both | not measured separately (below the beat that follows) | ends where the beat drops in (89/90) | — | ends on the drop | **likely music** |
| (R2) | 858 | 873 | 873 | riser, same shape and length as R1 | same | both | not measured separately | ends where the beat returns (873/874, bar line) | — | ends on the drop | **likely music** |

Durations:

| Event | Length |
|---|---|
| 1 | 16 f in total (core 297.5–305 = 8 f; pre-swell 3 f) |
| 2 | 16 f to −16 dB, about 25 f including the tail |
| 3 | about 3 f |
| 4 | about 12–15 f |
| 5 | 16 f |
| R1, R2 | 15 f each |

---

## 3. Checked: no sound

Each of these was checked against the music-removed residual (same bar-phase median at ±1/2 bars), mid/side spectrograms at 30 px per frame, and L/R correlation.

| Picture event | Frames | Result | Confidence |
|---|---|---|---|
| **Typewriter text** (about 1 char/f) | 475–509, "the room" 1278–1287 | no click train, no key sounds | **sure** |
| **BUILT text strobe** | 1185–1193 | none | **sure** |
| **Negative strobe 1** ("something") | 275–288 | none; the HF there is the voice ("breaks") | **sure** |
| **Negative strobe 2** ("a board tried to fire", 8–12 flips) | 1292–1318 | none; the HF is the voice ("tried to fire") | **sure** |
| Exposure flicker | 1365–1380 | none | sure |
| **Art montage, 27 links** | 883/900–984 | **no per-link sounds**. The event-locked excess is a flat +3 dB at every offset, which is the heavier music section, not hits. | **sure** |
| Second montage burst | 1066–1074 | none | sure |
| White flash | 902 | none | sure |
| 28 invert boxes | A5 list | no consistent sound; their HF follows the speech | sure |
| All 69 hard cuts in the music sections | — | event-locked mean excess within ±1.5 dB at all offsets. Cuts away from word onsets (n = 26) show a weak +2–4 dB HF bump, traced cut by cut to consonants ("threaten" at 351, "Competitors" at 985, "Sam" at 1319). | sure |
| Frame-grow on "gone!", scale jump | 545, 623 | none | sure |
| Black cards | — | none | sure |
| Whip / blur entries | 123, 1142 | none | sure |
| Slam cards and words | No warning! 229, Stop 1386, WORLD! 920, gone! 545, they/can/never/clone! 1451–1467 | none (only "something" has the unsure event 3) | sure |
| Negatives (A3) | 139, 263 (inside the 259 smear), 325/326, 426 (inside event 2's tail), 978, 1361 | none of their own | sure |

**Correction to RULES J / catalogue J.**
- The "low hits" listed at 3/107/253/289/719/885/986/1067 (80–300 Hz, ≥ 10 dB over median) are **voice phrase onsets**. The mid sub (25–60 Hz) does not jump at any of them, and the side shows no wide low event.
- There is **no "bass hit on section-opening cuts"** rule in R4.
- The "music drops 1–3 f before slam" rule is also not right. The stops are **4 f before the red card cut** (693→697) and **7–8 f before it** (39/40→47); each is 11 f before the slam word.

---

## 4. Statistics

**Counts by type**

| Type | sure/likely | unsure |
|---|---|---|
| Sub boom / impact | 2 (events 1, 2) | — |
| Low side rumble / whoosh | 0 | 1 (event 4) |
| HF swish | 0 | 1 (event 3) |
| Sub tone / pad | 0 | 1 (event 5) |
| Riser | 0 as SFX; 2 as music (R1, R2) | — |
| Click, shutter, typing, glitch, paper, swoosh | 0 | 0 |
| Footage natural sound | 0 | (event 4 possibly) |
| Music stop / drop | 3 stops (39/40, 693, 1453), 2 drops (89/90, 873/874), 1 fade (667–692) | — |

**Offsets** (onset minus picture frame):
- Booms: −6.5 / −2.5 to the stressed word or negative (event 1); 0 to the cut (event 2).
- Unsure events: 0…+2 to their cut or slam.
- No SFX starts after its picture event by more than 2 f.

**Durations:**
- Booms 16 f to −16 dB (25 f with tail).
- Swish 3 f.
- Rumble 12–15 f.
- Risers 15 f.

**Share of picture events that carry a sound**

| Picture event class | n | With an SFX (sure) | Including unsure |
|---|---|---|---|
| Picture changes (cuts) | 136 | 1 (0.7%) | 3 (2.2%) |
| Negative frames (A3) | 8 | 1 (12.5%) | 2 (25%) |
| Negative / threshold strobes, BUILT strobe, flicker | 4 runs | 0 | 0 |
| Invert boxes | 28 | 0 | 0 |
| Empty-ground beats | 10 | 0 | 0 |
| Montage links | 27 (+ burst) | 0 | 0 |
| Treatment cuts (A2) | 9 | 1 (411, the first of the chain) | 1 |
| Typewriter runs | 2 | 0 | 0 |
| Slam words / cards | about 10 | 0 | 1 ("something") |
| Red-ground entries | 8 | 0 SFX; **3 music stops** | — |

**Density per 10 s**

| Window | sure | unsure | Note |
|---|---|---|---|
| 0–10 s (f0–299) | 1 (298) | 1 (260) | plus music: intro stop 39/40, riser 74–89, drop 89/90 |
| 10–20 s (f300–599) | 1 (415) | 0 | |
| 20–30 s (f600–899) | 0 | 2 (825, 840) | plus music: fade 667–692, stop 693, break, riser 858, drop 873 |
| 30–40 s (f900–1198) | 0 | 0 | montage, all music |
| 40–50 s (f1199–1485) | 0 | 0 | music ends 1453 |

**Overall:** 2 sure SFX in 49.6 s = **0.4 per 10 s**; 5 including the unsure items. Both sure events are in the first 14 s.

**Do samples repeat?**
- Events 1 and 2: the side spectral signature correlates **0.78**, so they are the same family (sub about 42 Hz +19–23 dB, body 125–215 Hz +13–22 dB).
- They are not identical. Event 1 has a 3-f pre-swell and an HF crack and decays in about 13–16 f. Event 2 has no HF and a longer tail (about 25 f).
- So it is the same boom type, varied or a different take. Not a copy-pasted sample (**likely**).
- The two risers share a length (15 f) and shape, possibly the same sample (**unsure**).

---

## 5. Variability (picture side)

**Shot lengths** (137 rows of the shot table, with strobe states expanded)

| Measure | Value |
|---|---|
| Distribution | min 1, Q1 2, **median 4**, Q3 16, max 67 f |
| Mean / sd | 10.8 / 13.2 f |
| CV | **1.22** |
| Histogram | 1 f ×5, **2 f ×42**, 3 f ×17, 4 f ×7, 5 f ×6, 7 f ×11, then a long tail up to 67 f (nebula) |
| **Longest run of equal lengths** | **5 × 2 f** (negative strobe at 276). Next longest: 3 × 2 f at 930. |
| Consecutive equal pairs | 17% |

**Shot length per 10 s**

| Window | Median | CV |
|---|---|---|
| 0–10 s | 5 | 0.95 |
| 10–20 s | 7 | 1.02 |
| 20–30 s | 18.5 | 0.69 |
| 30–40 s | **2** | **1.81** |
| 40–50 s | 4 | 1.15 |

Pacing slows into the music break (20–30 s) and is fastest in the montage (30–40 s), which has the heaviest music.

**Montage links** (27, f900–984)
- Lengths in order: 2 2 3 **9** 2 2 3 2 2 3 2 2 2 3 2 2 3 2 2 3 2 2 3 **18** 2 3 2.
- Median 2, Q3 3, max 18, CV 1.02.
- The base rhythm is **2-2-3**. It is broken by a **9-f** alchemical chart (4th link), one **2-2-2-3** group (930–936), the **18-f** collage build (24th link) and the white flash at 902.

**Unique-picture holds** (the animation step inside shots)
- 1 f ×121, 2 f ×350, 3 f ×140; mean 2.31 f.
- This is a strict **2-2-3 pulldown**: "223" occurs 121 times, and 12-character chains "223223223223" recur. It is mechanical (12 fps-ish, rendered and pulled down).

**Cut minus nearest word onset** (n = 91, |offset| ≤ 10 f)

| Measure | Value |
|---|---|
| Distribution | min −9, Q1 −2.4, **median −0.2**, Q3 +1.8, max +10 f |
| sd | 3.5 f |
| Within ±2 f | 49% |
| Within ±4 f | 78% |
| Cut before the word | 51% |

So there is **no fixed lead**: cuts scatter evenly around the word onset.

**Invert boxes**
- Intervals between boxes: 6 1 8 18 25 6 4 6 73 6 9 71 101 16 103 29 6 9 19 496 6 9 19 363 6 9 19.
  Median 9, Q3 27, max 496, CV 2.09.
- **The same 4-box preset** (TL → BR → left-centre → mid-right, spacing **6 / 9 / 19 f**) is **copy-pasted 3 times** (485, 1015, 1412).
- Box onset minus word onset: −5…+7 f, mostly within ±2.

**Effect lengths**

| Effect | Lengths (f) | Distribution / CV |
|---|---|---|
| Negatives (A3) | 1 1 1 2 2 2 2 4 5 | median 2, max 5, CV 0.59 (4–5 only with the streak smear) |
| Strobe 275–288 states | 1–3 | — |
| Strobe 1292–1318 states | 4 2 3 4 3 2 5 2 2 | median 3, CV 0.35, never the same 3 in a row |
| Invert boxes | 2 ×25, 1 ×2, 3 ×1 | CV 0.17 (nearly fixed at 2 f) |
| Empty-ground beats | 2 ×7, 3 ×2, 4 ×1 | CV 0.28 |
| Black cards | 21, 5, 2 | — |
| BUILT strobe | 1-f on/off, one 2-f on | — |
| Exposure flicker | 5 2 3 2 2 | CV 0.42 |
| Word fade-in | about 50% on the first picture, full by 4–6 f | — |
| Slides | settle in 10–14 f | — |
| Typewriter | about 1 char/f; cursor holds 6 f | — |

**Pattern breaks.** The rhythm is mostly regular and short (2 f, 2-2-3) and is deliberately broken:
- by one long hold per section (67-f nebula, 48-f THREATEN card, 32-f red card);
- by the 9-f and 18-f links in the montage;
- by the strobe at 1292, which never repeats the same state length three times.

---

## 6. What a copy must do (rules with numbers)

1. **Music does the sound design, not SFX.** Use one produced track at **≈ 124 BPM** (half-time feel, 808 sub plus tresillo 3-3-2 hats plus a wide clap). Mix it with the **808 sub at 0…+3 dB relative to the voice's mid level** (+3 in the montage) and the **music mids 2–5 dB under the voice**. **No sidechain ducking.**
2. **Hook:** intro bed under the opening montage, then a **hard stop 7–8 f before the cut to the first red card**. Then about 1 s of near silence, a **15-f riser**, and the **beat drops in about 10 f into the next card** (not on a cut).
3. **Before the big statement card**, fade the beat by about 22 dB over **25 f**, then **hard-stop 4 f before the red card cut** (11 f before the slam word). Hold a **5–5.5 s break with no beat** under the framed clips.
4. **Come back with a 15-f riser** and land the beat **on the bar line, 9–10 f before the montage starts**. Make the montage section heavier: **+3 dB sub**, wider and distorted.
5. **End the beat on a bar line 0–2 f after the final red slam card** appears. Let the 808 ring out for about 20 f. No hits on the last slam words.
6. **Exactly 2 SFX, both low wide booms**, in the first 14 s:
   - one on the stressed number (onset **2–3 f before the word**, **6 f before the negative frame**, 3-f pre-swell, 16 f long);
   - one on the cut to the key artwork (**onset on the cut**, 16 f, tail to 25 f).
   Use sub 30–50 Hz plus body 100–400 Hz, **very wide** (L/R correlation 0.3–0.5), and **0…+5 dB vs voice**. Use the same boom family, but **vary** the take (pre-swell/HF crack on one, longer tail on the other).
7. **No sound on:** cuts, montage links, typewriter text, negative strobes, BUILT strobe, invert boxes, empty beats, white flash, slam cards, whip blurs. This applies to **0 of 27 montage links, 0 of 28 boxes and 0 of 4 strobe runs**.
8. Optional (unsure in the reference):
   - a 3-f wide HF swish (4–16 kHz, −5 dB) on the negative-smear slam;
   - a side-only low rumble (−3…−9 dB, 12–15 f) that ends on a cut inside the music break.
9. **Do not cut on the beat.** Cut on the voice: median cut minus word onset **−0.2 f**, IQR −2.4…+1.8 f, 78% within ±4 f.
10. **Picture rhythm:**
    - shot-length median **4 f**, CV **≈ 1.2**;
    - **no run of more than 5 equal lengths**;
    - montage links on **2-2-3** with one **9-f** and one **18-f** break;
    - animate on a **2-2-3 pulldown**;
    - negatives **1–2 f** (4–5 only with a smear);
    - invert boxes **2 f**, reusing one 4-box preset (6/9/19 f spacing) up to 3 times.

---

## 7. Method and caveats

- **Voice reference**: mid (L+R)/2, 300–3000 Hz, median over voiced frames = 0 dB (29.9 dB raw). All levels are band-energy differences, not LUFS.
- **Side is not voice-free.** The voice has a stereo reverb: side is about 11 dB below mid in the voice band, correlation 0.44. Side bursts that coincide with consonants were treated as voice unless their L/R correlation fell well below the sibilant norm (0.8–0.9).
- **Music removal**: the residual is each frame minus the median of the same bar phase at ±1 and ±2 bars (bar = 58.03 f). It works well in steady sections. It is weaker near section changes (f89, 693, 873), where only one neighbour exists. Those frames were checked by eye on 30 px/frame spectrograms.
- **Event-locked averages** (cuts, links, boxes, negatives) were compared with random-frame controls; ±1.5 dB is the noise floor.
- **Word times**: faster-whisper small.en, ±3 f. Offsets to words are therefore ±3 f; offsets to cuts are ±0.5 f.
- **Weakest points**:
  - Event 4 could be a reverb throw or footage ambience, since it is side only and the picture is a framed clip.
  - Event 5 could be part of the music.
  - Event 3 could be a stereo-widened sibilant.
  - The boom/whoosh label for event 2 rests on the absence of HF and of any pitch sweep.
- **Working files**: `work/` (scripts, words.tsv, shots.json). Images are in `z/` (about 14 MB).
