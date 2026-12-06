# R5 (Jensen Huang / CUDA): sound effects, frame by frame

**Source:** `ref2/R5.mp4`, 24 fps, 1357 frames, 56.54 s, 48 kHz stereo.
- There is no A/V offset: the audio starts at 0, with skip-samples handled.
- 1 frame = 41.7 ms = 2000 samples. **At Bankers' 30 fps, multiply frame counts by 1.25.**

**Method:**
- **Mid/side split:** M = (L+R)/2, S = (L−R)/2. The narrator is mono, so S shows stereo elements under the voice.
- **Spectrograms:** STFT with a hop of 1/8 frame, zoomed on every candidate and on every picture event in `R5.md`.
- **Music cancellation:** song 2 is an exact 2-bar loop, so x(t) − x(t ± 2 bars) removes most of the music and leaves the SFX.
- **Template matching:** normalised cross-correlation (NCC) with a click template.
  - Null model: p95 of the maximum over an 8-f window is 0.52 (side) and 0.39 (mid).
- **Waveform correlation** between the riser instances.

**Level reference ("dB re voice"):**
- The voice reference is the narrator in **mid, 300–3000 Hz**: per-frame (83 ms) RMS, 75th percentile over voiced narrator frames = **−19.3 dBFS**. The median is −22.2.
- Each event is measured **in its own band** against that number.
- The mix is −14.2 LUFS integrated.

**Confidence labels:**
- **sure:** measured, and the identity is proven.
- **likely:** clear evidence, but one alternative remains.
- **unsure:** could be music or footage.

Evidence images are in `evidence/zoom_f0040.png`, `zoom_f0318.png`, `zoom_f0525.png` and `zoom_f0740.png`. Each is a ~45-f zoom starting at that frame. Panels from top:
1. thumbnails;
2. mid spectrogram;
3. side spectrogram;
4. curves.

Red lines mark the cuts.

---

## 1. The music bed

| Section | Frames | What | Level (dB re voice) |
|---|---|---|---|
| Intro | 0 → 57.4 | Soft mono bass/pad. No kick or 808. Under the hook. | Sub (20–150 Hz) median −7 |
| **Song 1** | 57.4 → 364.9 | **83.2 BPM; beat = 17.31 f (0.721 s).** Kick/808 on the grid **58.75 + 17.31·k** (measured 162.0, 179.8, 197.2, 214.5, 231.8, 249.2, 266.5, 283.8, 301.0). Triplet hats every 5.77 f. Mono (side −52 re voice). | Sub median +5 |
| Music stop | **364.9** | Song 1 stops dead on the cut into Huang's sound bite (cut at 365). | — |
| Sound bite 1 | 365 → 492 | The bite's own room sound only. Song 2's bar grid extrapolates back to 365.5, so it may have been running muted (unsure). | Sub −21 (the bite's own) |
| **Song 2** | **493/494** → 1356 | **Hard re-entry** on the split-negative cut to "Wall Street": RMS −27 → −10 dBFS in 1 f. **72.07 BPM.** Bar = 79.92 f (3.33 s); bar lines at 525.5 + 79.92·k. **An exact 2-bar loop** (6.66 s). 16th hats every 4.995 f; bass retriggers at 0/15/30/50/65 f inside each bar; stereo pads (side −21 re voice). Spliced +1023 samples (21 ms) at f552.4, which is inaudible. Runs to the last frame: no outro, no fade. | Sub median +1 |
| **Duck** | ~818 → 943.9 | **About −12 dB** (gain 0.24) under podcast bite 2 (827–943). It ramps in over ~818–830 (~12 f, starting 9 f before the bite cut). It **returns hard at 944**, the cut to "It needed". | Side −33 vs −21 |

### Drop-outs, measured exactly

| Where | Before which event | Depth | Length | Designed? |
|---|---|---|---|---|
| f15.25–15.9 | NVIDIA 3×3 tile reveal (f15, +0.25 f) | Whole mix, voice included: −15 → −41…−54 dBFS (**−26…−39 dB**) | **0.65 f (27 ms)** | likely (could be a splice) |
| f56.4–58.4 | The **red IT ISN'T card (f58)**, inside the cyan frames 56–57 | Above 4 kHz: −40 dB re voice (the riser is cut at 56.4). Whole mix at minimum 56.6–56.9 (−37 vs −14 dBFS, **−23 dB**). Sub out 55.9–57.4 (−10…−16 re voice). | HF **2.0 f**; full mix **0.3 f (12 ms)**; sub **1.5 f** | sure, designed (the pre-drop hole) |
| The song's own 808 gaps | **Every beat**: 89–92, 106–109, 123–127, 140–144 … 296–300, 313–317, 331–334, 348–352 | Sub −20 dB | 3–4 f before each beat | **Music, not automation.** The "dips before WEAPONIZED (110) and CUDA (301)" and before the glitch (318) in `R5.md` §J are these gaps: the slams sit on beats. |
| Sound bite 1 | f365 (bite) → 493 | Music gone; only the bite's own LF at −21 re voice | 128 f | sure |
| Podcast duck | f827 bite (lead −9 f) → 944 | −12 dB | ~126 f | likely |

**Slams on beats get no extra sub.** The 808 note at 110, 301 and 318 is the same sample as on every other beat (sub +0…1 dB vs neighbours).

---

## 2. Event table (every non-voice, non-music event)

- Offsets are onset − picture frame; negative means the sound leads. ms = f × 41.7.
- Level is in the event's band, dB re voice. For clicks it is the loudest 21 ms, minus local background; as an 83-ms frame RMS it would read about 6 dB lower.

| # | Type | Conf. | Onset f | Peak f | End f (−20 dB / cut) | Length | Band (Hz) | Stereo | Level dB re voice | Picture / word event (frame) | Offset f (ms) | End = visual end? |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Other: whole-mix micro-mute | likely | 15.25 | 15.75 (−54 dBFS) | 15.9 | 0.65 f (27 ms) | full | both | −26…−39 below mix | NVIDIA tile reveal, white boxes 15–18 | +0.25 (+10) | no |
| 2 | **Reverse swell / riser A** | sure | 16.9 (HF burst 16.9–21.5, swell from ~26) | 54–55 | **56.4 (cut)** | 39.5 f (1.65 s) | swell 300–16k, centroid 500 → 4.5–5 kHz; plus stereo 20–60 LF | **both, wide** (L/R HF corr 0.04–0.5) | HF peak: mid +6, side 0; side LF −18 | Starts after the tile reveal (15). Ends in the negative/cyan frames 55–57, before the red card 58. | start +1.9 (+79); end −1.6 (−67) vs card 58 | **yes**: ends on the cyan pre-card frames |
| 3 | Music stop/drop: the pre-drop hole | sure | 56.4 | — | 58.4 (HF) / 57.4 (sub returns) | 2.0 f HF; 0.3 f full-mix minimum | full | both | −23 (full) / −40 (HF) | Cyan 56–57 → IT card 58 | −1.6 (−67) | yes (the card cut) |
| 4 | *(music)* Song 1 drop: 808 enters | sure | 57.4 | 58 | — | — | 20–150 | mid | +10 | IT ISN'T card 58 | −0.6 (−25) | — |
| 5 | **Click** "IT" | likely | 58.5 | 58.6 | ~59.7 | ~50 ms | 100–300 + 3–12k | mid only here | −7 (mid HF) | IT (128 % punch) 58 | +0.5 (+21) | n/a |
| 6 | **Sub boom / one-beat sub layer** | likely (exists: sure; SFX or the song's drop layer: unsure) | 60.2 | 61–73 (+1 at 73) | **77.5, hard stop** | 17.3 f = exactly 1 beat | ~50 Hz steady (no pitch fall), 20–60 | **side/stereo** (L/R corr 0.2–0.86) | −3 (side 20–60) | IT ISN'T card 58 / the drop | +2.2 (+92) after the card | no (the product page runs 73–109) |
| 7 | Click "ISN'T" | likely | 63.3 | 63.4 | ~64.5 | ~50 ms | as #5 | mostly mid | −6 / side −8 | ISN'T 62 | +1.3 (+54) | n/a |
| 8 | Click "WEAPONIZED" | likely | 112.2 | 112.3 | ~113.5 | 53 ms (side −20 dB) | as #5 | both (near-mono) | −6 / side −15 | WEAPONIZED card 110 | +2.2 (+92) | n/a |
| 9 | Click "DELUSION" | likely | 122.8 | 122.9 | ~124.2 | 59 ms | as #5 | both | −5 / side −15 | DELUSION, held after the blink, 122 (first at 119) | +0.8 (+33) (+3.8 vs 119) | n/a |
| 10 | Click "CUDA" | likely | 305.2 | 305.3 | ~306.3 | 43 ms | as #5 | both | −7 / side −17 | CUDA logo zoom-out 301 | +4.2 (+175) | n/a |
| 11 | **Click train ×9** (strobe 2) | likely | 320.5, 323.4, 326.3, 329.2, 332.1, 334.9, 337.8, 340.7, **343.6** | each +0.1 | last ~344.8 | 9 clicks at **2.885 f (120 ms)** = ⅙ beat of song 1 | as #5 | both | −3…−11 (median −8) / side −14…−19 | Negative card strobe 320–346: negatives 320, 335, 343; card swaps 326, 329, 332, 337, 340 | −0.2…+0.8 vs the nearest picture change (median +0.3) | **yes**: the last click is on the last negative run (343) |
| 12 | **Riser B** (= sample of #2) | sure | 324.7 (audible ~330) | 362–364 | **364.9 (cut)** | 40.2 f (1.68 s) | as #2 | both, wide | HF: mid +6, side +1; side LF −9 | Lead-in to sound bite 1 (cut 365); starts inside strobe 2 | end −0.1 (−4) vs 365 | **yes**: cut by the bite cut |
| 13 | *(music stop)* Song 1 stops | sure | 364.9 | — | — | — | full | — | — | Cut to bite 365 | −0.1 | yes |
| 14 | Footage natural sound: Huang keynote bite | sure | 365 | — | 492/493 (cut) | 128 f | full | stereo room | voice-level speech | Bite shot 365–492 | 0 | yes |
| 15 | *(music)* Song 2 hard re-entry | sure | 493.5 | — | — | — | full | — | −27 → −10 dBFS in 1 f | Split-negative 493/494, "Wall Street" | ~0 | — |
| 16 | Clicks "LAUGHED / AT / HIM" ×3 | likely | 518.3, 522.1, 526.0 | — | each ~1 f | ~50 ms each | as #5 | both | −8, −5, −8 / side −15…−18 | Caption appends 516, 520, 524 (DiCaprio laugh shot 517) | +2.3, +2.1, +2.0 (+83…+96) | n/a |
| 17 | **Click train ×8** (the ring) | likely (absent from the music loop, so not music) | 532.7, 535.6, 538.5, 541.3, 544.2, 547.1, 550.0, 553.4 | — | ~554.5 | 8 clicks at **~2.95 f (123 ms)** | as #5 | both | −3…−11 (one −17.5) / side −15…−18 | Ring build: boxes 532/535/538/542/545/549; pictures 533/536/539/543/546/550/552 | vs boxes +0.7, +0.6, +0.5, −0.7, −0.8, −1.9, −2.0, +1.4. **Free-running: drifts ±2 f against the tiles.** | ends +1.4 after the last tile (552) |
| 18 | Click "TECHNICALLY" | likely | 652.3 | — | ~653.5 | ~50 ms | as #5 | both | −9 / side −16 | TECHNICALLY held 651 (blink 649, blank 650) | +1.3 (+54) (+3.3 vs 649) | n/a |
| 19 | Clicks "DID / NOT / EXIST / YET" ×4 | DID, EXIST, YET likely; NOT unsure (weak, mid only) | 661.9, 665.7, 673.4, 682.0 | — | ~1 f each | ~50 ms | as #5 | both | −9, −6, −7, −7 / side −17…−23 | Fixed-slot words 659, 663, 671, 679 | +2.9, +2.7, +2.4, +3.0 (+100…+125) | n/a |
| 20 | Clicks "THEN / IN / 20 / 2012" ×4 | likely | 757.9, 764.6, 770.3, 775.1 | — | ~1 f each | ~50 ms | as #5 | both | −6, −10, −8, −9 / side −17…−20 | Footage-filled word swaps 755, 762, 768, 772 | +2.9, +2.6, +2.3, +3.1 (+96…+129) | n/a |
| 21 | Footage natural sound: podcast bite | sure | 827 | — | 943 (cut) | 117 f | full | mostly mid | speech | Podcast 827–851 + 922–943 (graphs 852–921 between) | 0 | yes |
| 22 | *(music)* Duck under #21 | likely | ~818 | — | 944 (hard return) | ~126 f | full | — | −12 dB | Podcast cut 827 | −9 (−375) lead | **yes**: returns on cut 944 |
| 23 | **Riser C** (= sample of #2) | sure | 903.3 (audible ~904) | 941–943 | **943.5–944 (cut)** | 40.2 f | as #2 | both, wide | HF: mid +5, side +1; side LF −9 | Lead-out of the podcast bite → cut 944 "It needed" (galaxy, fade from black) | start: no picture event (+15 after 888, −19 before 922); end −0.5 (−21) vs 944 | **yes**: cut by the cut |
| 24 | ? LF bursts | unsure (probably a music variation) | 1088 | — | 1125 | — | <150 | mid | small (residual only) | Photo 1080 / PREDICTED 1092 | — | — |
| 25 | ? LF tone at the end of the bite | unsure | 485 | — | 493 | 8 f | <150 | mid | small | Bite end | — | — |

**Searched for and not found (correlation ≤ null, no spectral event):**
- negatives 2, 4, 36, 37, 55, 531;
- black frames 50, 53, 854, 866, 886, 1040;
- strobe 1 (73–109; side silent 77–106);
- the glitch 318–319;
- In 135, Shield 347, ship 567, He 691, robot 781;
- the graphs 852–921;
- the NVIDIA logo card 999, the green-bar wipe 1014–1021, earth 1022;
- the 3×3 grid build 1041–1063 (9 white boxes);
- photo 1080, PREDICTED / THE / AI / ERA 1092–1112, He 1121, Most 1138;
- the final card THEY … MARKET 1281–1323, TO REACT TO THEM 1332;
- the 9 beat-locked cuts 161–301;
- every caption swap over footage.

**No whoosh, swoosh-by, camera shutter, typing, stutter, sub-drop sweep or tile-pop sample exists anywhere in R5.**

---

## 3. Statistics

### Count per type

Sure + likely, excluding music and footage sound.

| Type | Count | Notes |
|---|---|---|
| Click / tick | **34** (in 11 groups) | 17 single word/card clicks + a 9-click strobe train + an 8-click ring train. One of them ("NOT") is unsure. |
| Reverse swell / riser | **3** | One sample, used 3 times |
| Sub boom / impact | **1** | The one-beat stereo ~50 Hz layer at the drop. It may belong to the song. |
| Music stop/drop (designed holes) | **2** | Mute 15.25 (likely); pre-drop hole 56.4–58.4 (sure) |
| Footage natural sound | **2** | Keynote bite; podcast bite |
| Music events (not SFX) | 5 | Drop 57.4, stop 364.9, re-entry 493.5, duck 818–944, return 944 |
| Whoosh, swoosh-by, shutter, typing, glitch/stutter, sub drop, pop-in per tile, other | **0** | |

### Offsets per type

| Type | n | Min | Median | Max | In ms |
|---|---|---|---|---|---|
| Click on a word/card (vs the frame the word appears; held frame for blinks) | 17 | +0.5 f | **+2.3 f** | +4.2 f | +21 / **+96** / +175 |
| Same, words built on cards/containers only (LAUGHED…, DID…, THEN…) | 11 | +2.0 | **+2.6** | +3.1 | +83 / +108 / +129 |
| Strobe train click vs the nearest picture change | 9 | −0.2 | +0.3 | +0.8 | −8 / +13 / +33 |
| Ring train click vs the tile's white box | 8 | −2.0 | +0.0 | +1.4 | −83 / 0 / +58 |
| Riser END vs the cut it leads into | 3 | −1.6 | **−0.5** | −0.1 | −67 / −21 / −4 |
| Sub layer onset vs the slam card | 1 | +2.2 | | | +92 |
| Mute onset vs the tile reveal | 1 | +0.25 | | | +10 |

### Durations per type

| Type | Duration |
|---|---|
| Click | 40–60 ms (1.0–1.5 f): a ~3-ms transient, then an 11–14-ms body |
| Click trains | 9 × 2.885 f = 26 f (strobe; the strobe itself is 27 f); 8 × 2.95 f = 21 f (ring; the build is 21 f) |
| Riser | 40.2 f = **1.68 s** (B, C). A is cut 0.7 f earlier (39.5 f) to open the pre-drop hole. |
| Sub layer | 17.3 f = **1 beat** (0.72 s), hard-cut |
| Mute holes | 0.65 f (27 ms); 0.3 f full / 2.0 f HF |
| Duck | ~126 f (5.2 s) |

### Share of picture events that get a designed sound

| Picture event (from `R5.md`) | With a sound | What |
|---|---|---|
| Slam cards (IT ISN'T, WEAPONIZED/DELUSION, TECHNICALLY, TO REACT TO THEM) | **4 / 5** | A click, never a low hit. The final TO REACT TO THEM has none. |
| Words cut on one by one (pre-laid / appended / container) | **13 / 33 (39 %)** | **All 13 before f776; 0 / 20 after** (PREDICTED…ERA, the final card, the product-page words) |
| Blink slams | 2 / 2 | A click after the HELD word (+0.8…+1.3 f) |
| Negative strobes | **1 / 2** | Strobe 2 has a click train; strobe 1 is silent |
| Tile builds | **1 / 3** (+1 partial) | Ring = click train. The NVIDIA reveal has the mute + riser start. The grid is silent. |
| White tile boxes | 6 / 24 | Only the ring's, and not locked to them |
| Single negative frames | 0 / 7 | |
| Black frames | 0 / 6 | |
| Glitch, mask wipe | 0 / 2 | |
| Zoom-out logo entrance (CUDA) | 1 / 1 | Click +4.2 f |
| Hard cuts between two footage shots | **0** | Including the 9 beat-locked cuts: the kick is their sound |
| Cuts into a card/composite | 9 | All clicks |
| Section changes (drop, into bite 1, out of bite 2) | **3 / 3** | A riser ends on each |
| Caption swaps over footage (~58) | 0 | |

### Density per 10 s

Designed SFX: each click, riser, sub layer and hole counted once.

| Window | Events |
|---|---|
| 0–10 s | 8 |
| 10–20 s | 11 |
| 20–30 s | **16** |
| 30–40 s | 5 |
| 40–50 s | **0** |
| 50–56.5 s | **0** |

The total is **40 events = 7.1 per 10 s on average**, but **every designed SFX sits in f15–944 (0.6–39.3 s)**. The last 17 s carry only voice and music.

### Same sample or varied?

- **Riser: the same sample, 3×.**
  - Waveform correlation: A–B 0.77, A–C 0.79, B–C 0.92–0.98.
  - Offsets are B = A + 307.84 f and C = A + 886.45 f.
  - No pitch or length change; only the trim differs.
- **Click: one sample** throughout, unchanged in pitch.
  - Pairwise side NCC between instances is 0.42–0.88 (median ≈ 0.62), against a null p95 of 0.39–0.52. The spread comes from the voice and music underneath.
  - Level varies ±4 dB (mid HF −11…−3 dB re voice, one −17.5).
  - No round-robin of different clicks was detected.

---

## 4. Variability: the picture side

All figures are from the 89-row shot table in `R5.md` (24 fps).

**Shot lengths:**

| Set | n | Min | Q1 | Median | Q3 | Max | Mean | CV |
|---|---|---|---|---|---|---|---|---|
| All rows (FX frames included) | 89 | 1 | 2 | 15 | 19 | 128 | 15.2 | **1.05** |
| Content shots (no FX rows) | 71 | 1 | 13 | 17 | 21 | 128 | 18.8 | **0.86** |
| Content shots without the bite | 70 | 1 | 13 | 17 | 20 | 51 | 17.2 | **0.55** |

- The most common length is 17 f (11 shots); 42 % of content shots are 15–19 f.
- **The longest run of equal lengths is 4 × 17 f** (f215–282).
- **Within ±1 f, the longest run is 8 shots of 17–18 f (f180–317).** This is the beat-locked run: 9 cuts at 161–301, each within 1 f of a kick.
- Nowhere else do two or more consecutive shots repeat a length.

**Word-to-cut offsets** (cut frame − whisper word onset; n = 31):
- min −4, Q1 −2, **median −1**, Q3 0, max +3.
- Counts: −4 ×1, −3 ×6, −2 ×3, −1 ×9, 0 ×6, +1 ×3, +2 ×2, +3 ×1.
- Whisper runs 1–2 f late, so the cut sits on the word's first frame or 1–2 f ahead of it.
- In the beat run, 4 cuts fall mid-word (180, 197, 232, 249): there the beat beats the word.

**Effect lengths per type:**

| Effect | Lengths |
|---|---|
| Single negative frames | 1 f (7 of 7: f2, 4, 36, 37, 55, 531, 532) |
| Strobe negative runs | **3 f (8 of 8)** |
| Strobe positive runs | Strobe 1: 7–8 f. Strobe 2: 1–5 f. |
| Whole strobes | 37 f and 27 f |
| Black frames | 1 f (×3: 50, 53, 1040), 2 f (×3: 854, 866, 886) |
| White tile boxes | 1 f (24 of 24) |
| Blink blanks | 1 f (×4) |
| Cyan pre-card | 2 f |
| Split negative | 2 f |
| Glitch | 2 f |
| Green-bar mask wipe | 8 f |
| CUDA shrink | 17 f |
| Tile builds | NVIDIA 5 f (boxes 1–2 f apart), ring 21 f (3–4 f apart), grid 23 f (2–3 f apart) |
| Fade from black | 9 f |
| Captions over footage | 4–28 f, median 15 |

**Where the reel breaks its own pattern:**
1. **Cuts are on words, except f161–301,** where 9 cuts lock to the kick (17 f each) and 4 land mid-word.
2. **The same device is sounded once and left silent once:**
   - strobe 2 has a click train, strobe 1 has none;
   - of three tile builds, only the ring clicks;
   - of four card word-builds, DID NOT EXIST YET clicks and the final card does not.
3. **The SFX stop at f944.** The last 17 s (the wipe, the grid, PREDICTED…ERA, the final card) have no designed sound.
4. **The two sound bites are handled differently:**
   - bite 1: the music stops dead and re-enters hard;
   - bite 2: the music is ducked −12 dB and returns hard.
   - A riser marks the entry of bite 1 and the exit of bite 2.
5. **The click trains run at a fixed rate,** not tile by tile:
   - strobe 2.885 f, exactly ⅙ beat of song 1, though not phase-locked to its grid;
   - ring 2.95 f, which drifts up to 2 f off the tiles.
6. **Riser A is cut 0.7 f short** to leave a 12-ms full-mix hole before the drop; risers B and C play to the cut.
7. **Strobe 1's positive runs (7–8 f) are twice strobe 2's (1–5 f).** The ring's last tile (552) has no white box.
8. The sound bite (128 f) is the only shot over 51 f.

**Corrections to `catalogue/R5.md` §J (and RULES.md J where it cites R5):**
- the "drops before hits" at 106–108, 299–300 and 316–317 are song 1's own pre-beat 808 gaps, not designed dips;
- the slams carry a **click**, not a low hit;
- the "noise burst f53–55" is the peak of riser A;
- there ARE separable SFX: 34 clicks and 3 risers.

---

## 5. What a copy must do (24-fps numbers; ×1.25 for 30 fps)

1. **One click sample for type.**
   - Character: 40–60 ms; a sharp transient, then a body (100–300 Hz) and air (3–12 kHz); near-mono (L/R corr ≈ 0.97).
   - Level: its loudest 20 ms in 3–14 kHz sits **≈ 7 dB under the voice's 300–3k level** (−3…−11). About −20…−24 dBFS in 5–14 kHz with the voice at −19 dBFS.
   - Place it **+2…+3 f (≈ 100 ms) AFTER each word that is cut on** a card or in a footage-filled word: the median is +2.3 f, the range +0.5…+4.2.
   - On a blink slam, it follows the HELD word by +1 f.
   - Never put it on caption swaps over footage, negatives, black frames or footage-to-footage cuts.
2. **Click trains on two picture rhythms only:** a negative card strobe (9 clicks) and a tile ring (8 clicks).
   - Fixed period **2.9–2.95 f (120 ms)**, starting within +0.5 f of the first negative or tile, and ending with the last one.
   - The train is not re-synced to each tile.
3. **One riser sample, 40 f (1.68 s), used 3×,** only at the three biggest section changes: into the beat drop, into a sound bite, and out of a sound bite.
   - Its **end sits on the cut** (−0.1…−0.5 f).
   - Its HF peak in the last 2–3 f reaches voice level (0…+6 dB re voice), wide stereo.
   - Nothing else gets a riser. ⚠ Bankers' editorial §F says "a riser NEVER": the copy needs Timur's call on this.
4. **The pre-drop hole:**
   - cut the riser 1.6 f before the slam card;
   - leave 2 f of HF silence, with a 12-ms full-mix near-silence (−23 dB) inside it;
   - let the beat's sub enter 0.6 f before the card, and the click +0.5 f after it.
   - Optionally add a one-beat (17 f), steady ~50 Hz stereo sub layer from +2 f, hard-cut after one beat, at −3 dB re voice.
5. **No whooshes, impacts, shutters, typing, glitch sounds or tile pops.**
   - Cuts are silent; the music's kick carries the beat-cut run.
   - Slams sit ON beats, so the song's own 3–4-f pre-beat gap (−20 dB sub) reads as the dip. Do not automate dips.
6. **Music:**
   - the intro under the hook with no kick (0–57);
   - a hard drop on the first slam (f58);
   - a **dead stop** into a sound bite and a **hard re-entry** (−27 → −10 dBFS in 1 f) on the cut after it;
   - or a −12 dB duck that starts ~9 f before a bite and returns hard on the cut after it;
   - no fade-out at the end: the song runs to the last frame.
   - Song 1's sub sits ≈ +5 dB and song 2's ≈ +1 dB re the voice-band level.
7. **Density:** ≈ 7 SFX per 10 s on average, peaking at 16 in the busiest 10 s. All of them sit in the first 70 % of the reel (to the last riser); the tail is clean.

---

## 6. Uncertainty

- **The one-beat ~50 Hz stereo sub at 60.2–77.5:** certainly present and certainly not the mono 808. Whether it is an added impact or part of the song's drop arrangement cannot be separated; there is no other drop to compare.
- **The mute at 15.25:** it could be a splice artefact rather than a designed hole.
- **The "NOT" click (665.7)** is weak and mid only.
- **LF bursts 1088–1125** are probably a music variation (cancellation gain 0.6–0.93).
- **The LF tone 485–493** probably belongs to the bite.
- **Whether song 2 already runs muted under bite 1** is unknown: its grid points to 365.5.
- **Click levels** are measured over voice and music; true peak levels are probably 1–3 dB higher than listed.
- **Clicks quieter than about −15 dB re voice** under dense speech would not have been detected.
