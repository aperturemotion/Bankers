# R2 (Drew Houston / Dropbox): sound effects and music bed, frame by frame

Reel: 2342 frames at 29.97 fps (78.1 s). Picture grammar: `catalogue/R2.md`. This file covers the sound only.
Frame numbers match R2.md. Audio-to-frame mapping is frame = t × 29.97, accurate to about ±0.5 f.

**Confidence** (one per event): **sure** = clearly visible on the zoom sheets and either repeats exactly as an editor-placed sample or cannot be the voice or the song. **likely** = the shape and placement point to an effect, but the voice or song overlaps it. **unsure** = it could be the song, a sibilant or a kick.

**Method.**
- Mid = (L+R)/2 and side = (L−R)/2. The narrator is mono, so he cancels in the side channel except for sibilant leak above about 6 kHz. Sound bites, the song and most effects are stereo.
- Whitened spectrograms, one 56-frame window per sheet (`z/w0000.png` … `z/w2322.png`), with per-frame band curves.
- A repetition model of the song: the "resid" panels with the song's repeats removed.
- Band-passed waveform template matching across the whole reel (`work/tmatch.py`):
  - a match at a whole-bar lag means the song;
  - a match at a non-bar lag means a reused effect sample;
  - no match means the sound is unique.
- Word onsets come from faster-whisper small.en, nudged to the nearest rise in voice energy. They are good to about ±2–4 f.

**Level.**
- "vs voice" = the event's peak band power, per frame, minus the voice reference. The reference is the narrator's typical mid 300–3000 Hz level while speaking: −25 dBFS per frame, the 75th percentile.
- Each type is measured where the voice does not mask it:
  - subs: mid 30–80 Hz;
  - risers: mid + side 6–16 kHz;
  - sweeps and whooshes: side only, so their true level is a little higher.
- These are band powers. A sub at +6 dB is felt, not heard as louder than the voice.
- "jump" = the peak above the median of the 8 frames before the onset.

---

## 1. The music bed

### 1.1 Tempo and grid
- **The song is 130.00 BPM:**
  - beat 13.83 f (0.4615 s);
  - eighth 6.92 f;
  - bar 55.33 f (1.846 s).
- Claps or snares fall on beats 2 and 4, at frame 382.16 + 27.6644·k. Kicks and an 808 fall on the 16ths in between.
- **The clap grid fits every strong clap from 354 to 2290 within ±0.5 f.** It is one continuous song. It is never re-cut off the grid; it is only muted, thinned or filtered, with sections changing on bar lines.
  - Claps checked against the grid: 354, 381, 410, 437, 465, 492, 548, 575, 603, 741, 850, 931, 1101, 1128, 1240, 1295, 1460, 1488, 1516, 1543, 1571, 1599, 2125, 2152, 2180, 2207, 2235, 2262, 2290.
  - A clap's waveform repeats exactly 8 bars later, for example 850 ≡ 407 and 931 ≡ 488. That repeat is how music was told apart from effects.
- Mix (R2.md J): the voice is wall to wall, about 8–10 dB above the music floor.

### 1.2 Sections and what the editor does to the bed

| frames | what the bed does | picture / words | sure? |
|---|---|---|---|
| 0–~165 | **Stereo pad only** (no drums, no bass) under sound bite A. Chord change on a bar at ~91. Side bass swells in 140–163 under "business model." | cold-open interview, Drew's own voice | sure |
| 163–222 | Riser → boom (E01/E02) carry the bite into the narration. The boom's 55 Hz tail holds the low end until the cut at 222. | 171 pinned clip | sure |
| 286–287 | **Bass/sub enters (+14.5 dB) with 16th-note hats.** The full beat starts here, 9.5 s in. | the clip-tunnel layers start (282/287) | sure |
| 331–339 | **Side bass removed** under the slam "uncomfortable". It returns at 340 on "truth." (a downbeat). | slam card 328–339 | sure |
| 478–481 | Stereo bed dips 3–4 f (side −72…−84 dBFS) after the white flash (471) and black gap (476). | "The idea sounded boring" card | likely |
| 607–611 | **Whole bed cut out for 5 f**, then the sub boom E09 on "needed" at 612. | inside shot 557–623 (no cut) | sure |
| 614–729 | Dense stereo noise or texture layer, starting on a bar. It outlasts the bus footage (660–708), so it belongs to the song, not the footage. | montage, bus, Boston card | likely |
| 740–806 | Sub drop E11 into the bite. Impact E12 at 747. **The music is completely out for the stage bite (747–806)**: only the clip's own stereo room sound and the decaying sub tail remain. One silent frame of bed at 806. | stage sound bite 747–806 | sure |
| 807 | **Full bed returns with a hit (E13)**, about 4 f before beat 3, so off the grid. | cut back to Interview B + name | sure |
| 953–955 | Stereo above 110 Hz muted 3 f right after the slam. | "Frustrated!" 950 | likely |
| 1115–1226 | **Drums and 808 out** (mid sub only 29–31 against 37 elsewhere): a pad-only breakdown of 2 bars. The kick returns on the bar at 1226. | "Instead, he recorded a rough three-minute screen recording in his apartment" | sure |
| 1285–1292 | **Stereo bed muted 8 f** (side −20…−26 dB) in the 9-f black gap. The narrator pauses too. Then hit E17 at 1291. | black gap 1282–1290 → WITHIN | sure |
| 1394–1418 | **Bass and kick removed under the spreadsheet counter.** The mid sub falls 15–40 dB and the side sub is gone. At 1419, one frame after the counter lands on 42,400 (1418), the full bed re-enters with a wide stereo bass. It holds to ~1448. | counter 1353–1440 | sure (drop); likely (editor-timed to the counter) |
| 1603–1605 | Stereo above 110 Hz muted 3 f. | after "packed" (black card 1598) | likely |
| 1612–1666 | Dense stereo section (one bar). It ends on the bar at 1667. | inside jokes. → black gap → Chocolate Rain | likely |
| 1667–1719 | **Pad only, no drums**, plus the boom tail E22. | Chocolate Rain / Office Space / XKCD pops | sure |
| **1720–1828** | **Music completely out: exactly mono, narrator only, for 109 f (3.6 s).** This includes the 14-f black gap 1736 and the montage links 1819–1828, none of which get a sound. | "References aimed directly at the tech crowd he wanted to reach" | sure |
| 1829–1837 | The side returns on the negative frame (1828–1830): a low thump plus two thin side whistles (~6 and ~9 kHz) over the tulip shots. | tulips | unsure (song intro or footage) |
| 1842–1868 | Broadband side noise with no beat: the crowd (E23). | crowd + counter 1842–1869 | likely |
| 1870–1888 | Mono again. The mid sub reaches silence at 1880. The bed re-enters 1887–1889 with a big sub (+21 dB), on the beat. | crowd cuts 1870/1877/1884 | sure |
| 1890–2111 | "Drone" section: a continuous 808 (mid sub 44–46) and a high stereo texture, with few or no claps. Section change on the bar at 2111. | the Digg page, "Same product, same code", montage 2032–2071 | sure |
| 2111–2304 | Beat with claps again. | AI-assistant UI, portraits, interview, rocket | sure |
| 2305–2342 | Final dense section, starting on a beat. It fades out over 2331–2342 (~11 f). **No final hit.** | two men, "it." | sure |

**Rules in this bed.**
- The bed is never ducked smoothly. It is switched:
  - stereo mutes of 1–8 f;
  - bass or drum removal for 1–2 bars;
  - one full 3.6-s drop-out;
  - a full stop for the second sound bite.
- **Each return lands on a picture event:** 340 "truth.", 807 the cut back, 1291 WITHIN, 1419 the counter landing, 1829 the negative.

### 1.3 Sound bites
- **Bite A (0–~165, Drew in the armchair).**
  - The bite is in stereo, with the pad under it at a low level: no drums, no bass.
  - Its last line "…and we need a business model." ends ≈165.
  - The riser E01 starts at 163, *under the end of the bite*. The boom E02 lands on the cut 171–174.
  - The narrator enters at ≈183, 9–12 f after the boom.
  - The bite is the only place the bed is a bare pad for this long (5.5 s).
- **Stage bite (747–806, "Was it a bus station or a train station?").**
  - Picture: a cut in at 747 and out at 807, no captions.
  - **In:** a sub drop (E11, 740–747, 150 → 60 Hz) ends on the cut, and an impact (E12) lands on the cut. The sub tail decays over 59 f underneath.
  - **During:** the music is fully out. You hear only the clip's own stereo audio (room tone and small tonal fragments) and the decaying sub.
  - **Out:** 1 f of no bed (806), then the hit E13 and the full bed together on the cut 807. The narrator's "Drew Houston" starts at about 802–806, straddling the cut.
- No other sound bite.
  - The 927 HumanX stage shot ("it BEHIND!") is the narrator over footage: its side content repeats at 8 bars (931 ≡ 488), so it is the song.
  - The interviews at 192–258 and 807–848 carry the narrator, not their own audio.

---

## 2. Event table (every non-voice, non-music sound found)

Offsets = event frame − picture frame. A negative offset means the sound leads.
Samples: **A** = one riser + boom sample (3 uses). **B** = one tonal down-sweep sample (4 uses). "–" = unique, or not shown to repeat.

| # | type | sure? | onset | peak | end | dur f | band Hz | stereo | level vs voice dB (jump over bed) | picture / word event (frame) | onset offset | peak offset | end = visual end? | sample |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| E01 | riser (reverse swell) | sure | 163 | 171 | 172 | 10 | 300-16000 | both (wide) | -10 (+20 from its first frame) | cut to pinned B/W clip (exposure flash 169-170) (171) | -8 | +0 | yes (cut 171, +1) | A1 |
| E02 | sub boom | sure | 173 | 174 | 222 | 50 | 30-80 | mid | +6 (+13) | same cut (riser tail) (171) | +2 | +3 | yes (next cut 222) | A1 |
| E03 | sub hit | likely | 223 | 224 | 227 | 5 | 30-80 | mid | +2 (+6) | cut to Interview B (222) | +1 | +2 | no | - |
| E04 | tonal down-sweep (swoosh) | likely | 247 | 251 | 257 | 11 | 150-2500 | side (mid masked by voice) | -1 (+9) | photo pops over Interview B (250) | -3 | +1 | ~yes (pop shot ends 258) | B1 |
| E05 | air noise swell | unsure | 326 | 342 | 343 | 18 | 4000-16000 | both | -2 (+15) | slam word "uncomfortable" (black card) (328) | -2 | +14 | yes (shot 340-343 ends) | - |
| E06 | tonal down-sweep (swoosh) | likely | 361 | 365 | 372 | 12 | 150-2500 | side (mid masked by voice) | -3 (+17) | cut to white collage (tiles in place) (360) | +1 | +5 | no | B2 |
| E07 | riser (reverse swell) | sure | 528 | 536 | 537 | 10 | 300-16000 | both (wide) | +0 (+22) | zoom punch + whip pan (538) | -10 | -2 | yes (punch 538, -1) | A2 |
| E08 | sub boom | sure | 538 | 539 | 574 | 37 | 30-80 | mid | +6 (+9) | zoom punch + whip pan 538-551 (538) | +0 | +1 | no (36-f tail past the whip) | A2 |
| E09 | sub boom | sure | 612 | 614 | 620 | 9 | 30-80 | mid | +8 (+17) | word "needed" (no cut), right after 5-f music cut 607-611 (612) | +0 | +2 | no | - |
| E10 | impact / glitch hit | likely | 627 | 627 | 629 | 3 | 300-16000 | side (+mid) | -1 (+7) | montage cut (glitch frames 624-625) (626) | +1 | +1 | no | - |
| E11 | sub drop | sure | 740 | 747 | 747 | 8 | 40-160 | mid | +4 (+3) | cut to stage sound bite (747) | -7 | +0 | yes (cut 747) | - |
| E12 | impact + sub tail | sure | 747 | 747 | 805 | 59 | 30-80 | mid | +3 (+8) | cut to stage sound bite (music out) (747) | +0 | +0 | yes (bite ends 806, -1) | - |
| E13 | hit (sub + transient) | sure | 807 | 808 | 812 | 6 | 30-80 | mid | -2 (+26) | cut back to Interview B + name; music returns (807) | +0 | +1 | no | - |
| E14 | whoosh (swell, in-out) | likely | 816 | 823 | 830 | 15 | 300-16000 | both, side-led | -6 (+50) | cut to B/W extreme close-up (823) | -7 | +0 | no | - |
| E15 | tonal down-sweep (swoosh) | likely | 853 | 857 | 861 | 9 | 150-2500 | side (mid masked by voice) | -8 (+20) | USB tiles fly in (cut 849) (849) | +4 | +8 | no | B3 |
| E16 | reverse swell / whoosh | likely | 944 | 949 | 951 | 8 | 1000-16000 | both, side-led | -16 (+13) | black gap 943-949 -> slam "Frustrated!" (950) | -6 | -1 | yes (slam 950, +1) | - |
| E17 | sub hit | sure | 1290 | 1291 | 1294 | 5 | 30-80 | mid | +3 (+6) | cut to white card WITHIN after 9-f black gap (1291) | -1 | +0 | no | - |
| E18 | tonal down-sweep (swoosh) | unsure | 1326 | 1332 | 1334 | 9 | 150-2500 | side (mid masked by voice) | -14 (+12) | tiles card / slam JUMPED (1328) | -2 | +4 | no | B4 |
| E19 | click | unsure | 1440 | 1443 | 1443 | 4 | 1000-14000 | both | -12 (+5) | 2-f black gap 1441-1442 (1441) | -1 | +2 | yes (gap ends 1442, +1) | - |
| E20 | sub hit | unsure | 1594 | 1595 | 1597 | 4 | 30-80 | mid | +2 (+9) | 3-f black gap 1595-1597 (1595) | -1 | +0 | yes (gap ends 1597) | - |
| E21 | riser (reverse swell) | sure | 1638 | 1644 | 1647 | 10 | 300-16000 | both (wide) | -3 (+18) | 5-f black gap 1648-1652 (1648) | -10 | -4 | yes (black gap 1648, -1) | A3 |
| E22 | sub boom | sure | 1648 | 1649 | 1695 | 48 | 30-80 | mid | +6 (+15) | black gap -> Chocolate Rain screen 1653 (1648) | +0 | +1 | no (decays under the next shot) | A3 |
| E23 | footage natural sound (crowd) | likely | 1842 | 1854 | 1868 | 27 | 300-16000 | side-led (wide) | -11 (+12) | cut to crowd footage + counter (1842) | +0 | +12 | yes (counter drops 1868, cut 1870) | - |

### 2.1 Checked and not counted as effects
- **Song claps and snares** (match at 8 bars or sit on the grid): 352–358, 381, 410, 437, 465, 492, 548, 575, 603, 741, 850, 879, 907, 931, 935, 963, 1073, 1101, 1128, 1240, 1295, 1323, 1460, 1488, 1516, 1543, 1571, 1599, 2125, 2152, 2180, 2207, 2235, 2262, 2290.
- **Song kicks under hero words:** 949–950 (sub matches 2 bars later at 1060) and 2277 "effort" (kick + clap on the grid). The 474–475 sub may also be a kick.
- **Song texture:**
  - USB card 866–882: side harmonics, melodic. Likely the song.
  - Breakdown pads 1115–1226.
  - High drone texture 1890–2111.
  - Busy stereo sections: 614–729, 977–1044, 1119–1228, 1411–1448, 1612–1666, 2305–2331. They start and stop on bar or half-bar lines.
- **Narrator sibilants and fricatives** (mid-led, with side leak only above ~6 kHz, 10–27 dB under the mid):
  - 176–184, 192–196, 215–221, 233–237, 363–366, 389–392, 404–407, 584–587, 642–646;
  - 1062–1066 "bus.", 1088–1092 "stopped", 1126–1131 "Instead", 1195–1199 "screen", 1315–1317 "his", 1380–1389 "seventy";
  - 1469–1471 and 1484–1487 "Dropbox.", 1684–1690 "Office Space", 1700–1706 "XKCD", 1824–1826 "to", 1967–1971 "Same", 2139–2160 "Most founders obsess".
- **Unsure and left out:**
  - 1173–1182: mid + side broadband after the XP-screen cut at 1171. Probably "rough," + "three", but the side is only 4–6 dB under the mid, so it could be a soft whoosh.
  - 1988–1999: a high swell before the cut at 2002, probably the drone texture plus "same".
  - 1830–1837: side whistles.
- **Picture events checked frame by frame that have no sound:**
  - the white flash 471, frame-grow 384, wash to white 259, clip-tunnel layers 282–320;
  - the Dropbox logo slide 1466, pops 1685 and 1715;
  - black gaps 356, 476, 709, 1031, 1065, 1492, 1736, 1967;
  - streak 1819, negative 1828;
  - the montage links 635–659, 1819–1841 and 2032–2071, and the portrait cuts 2139–2161;
  - both counters (no ticks at all);
  - the rocket at 2204 (no rumble);
  - the hero words product 377, understood 573, USB 863, solution 1019, work. 1528, inside jokes. 1621, single day 1942, effort 2277.
- **Categories searched for and not found:** camera shutter, typing, paper/card, cash/coin, counter ticks, glitch stutter, per-word clicks.

---

## 3. Statistics

### 3.1 Count per type (23 events: 19 sure or likely, 4 unsure)

| type | n | sure / likely / unsure | onset offset to picture, f (min / median / max) | peak offset, f | duration, f (min / median / max) | level vs voice, dB | same sample? |
|---|---|---|---|---|---|---|---|
| riser (reverse swell) | 3 | 3 / 0 / 0 | −10 / −10 / −8 | −4 / −2 / 0 (ends −1…+1) | 10 / 10 / 10 | −10 … 0 (rises ~20 dB) | **yes, A ×3** |
| sub boom (incl. impact + tail) | 5 | 5 / 0 / 0 | 0 / 0 / +2 | 0 / +1 / +3 | 9* / 48 / 59 | +3 … +8 | A ×3 (E02, E08, E22); E09 and E12 unique |
| sub hit (short) | 4 | 2 / 1 / 1 | −1 / −0.5 / +1 | 0 / +0.5 / +2 | 4 / 5 / 6 | −2 … +3 | not shown to repeat |
| sub drop | 1 | 1 / 0 / 0 | −7 | 0 (ends on the cut) | 8 | +4 | unique |
| tonal down-sweep (swoosh) | 4 | 0 / 3 / 1 | −3 / −0.5 / +4 | +1 / +4.5 / +8 | 9 / 10 / 12 | −14 … −1 (side) | **yes, B ×4** |
| whoosh / reverse swell into a cut or slam | 2 (+1 unsure air swell) | 0 / 2 / 0 (+1) | −7 / −6.5 / −6 | −1 / −0.5 / 0 | 8 / 11.5 / 15 | −16 … −6 (side) | unique |
| impact / glitch hit | 1 | 0 / 1 / 0 | +1 | +1 | 3 | −1 (side) | unique |
| click | 1 | 0 / 0 / 1 | −1 | +2 | 4 | −12 | – |
| footage natural sound (crowd) | 1 | 0 / 1 / 0 | 0 | +12 | 27 | −11 (side) | – |

\*E09's own tail is masked when the beat returns about 8 f after it. The other sub tails run 37–59 f.

**Music stop/drop events** (section 1.2), counted separately: 11 deliberate bed changes tied to picture.
- 3 bass or drum removals: 331–339, 1115–1226, 1394–1418.
- 6 short stereo mutes of 1–8 f: 478–481, 607–611 (a full cut), 806, 953–955, 1285–1292, 1603–1605.
- 2 full drop-outs: 747–806 and 1720–1828.

### 3.2 Which picture events get a sound (sure + likely; unsure in brackets)

| picture event (count in R2.md) | with a sound | share |
|---|---|---|
| hard cuts (104) | 171, 222, 360, 626, 747, 807, 823, 849, 1291, 1842 | **10 %** |
| black gaps (13) | 943 (whoosh into the slam), 1282 (bed mute + hit at its end), 1648 (riser → boom); (1441 click, 1595 sub) | **23 %** (38 %) |
| hero / slam words (15: 11 hero + uncomfortable, crowded, Frustrated!, WITHIN) | Frustrated! 950, WITHIN 1293; (uncomfortable 328, JUMPED 1328) | **13 %** (27 %) |
| pops (3) | 250 | 33 % |
| one-off FX frames: exposure flash 169, zoom punch 538, glitch 624 | all three | 100 % |
| other FX frames: white flash 471, streak 1819, negative 1828, frame-grow 384, wash 259 | none | 0 % |
| counters (2) | no ticks. The first counter's landing triggers the bed re-entry (1419); the second sits on crowd sound. | 0 % ticks |
| montage and portrait link cuts (~45) | only the first link (627) | ~2 % |
| sound bites (2) | both get special treatment (section 1.3) | 100 % |

### 3.3 Density per 10 s (by onset; window = 300 f)

| window | 0–10 s | 10–20 | 20–30 | 30–40 | 40–50 | 50–60 | 60–70 | 70–78 |
|---|---|---|---|---|---|---|---|---|
| all events | 4 | 4 | 7 | 1 | 3 | 3 | 1 | 0 |
| sure + likely | 4 | 3 | 7 | 1 | 1 | 2 | 1 | 0 |

- Mean: 2.9 per 10 s for all events, 2.4 for sure + likely.
- **Front-loaded: 15 of 23 events fall in the first 30 s.** The last 18 s have one effect (the crowd) and nothing else. The bed's own changes carry the end.

### 3.4 Same sample or varied
- **Sample A, riser + boom, used 3×, always at a section turn.** Matches: boom 172.5 ≡ 537.5 (corr 0.85) ≡ 1647.5 (0.86); riser 168 ≡ 533 (0.58) ≡ 1643 (0.43).
  - The lags (365 and 1475 f) are not whole bars, so these are editor-placed.
  - The boom lands at −0.5…+1.5 f from the picture event: cut 171, zoom punch 538, black gap 1648.
- **Sample B, tonal down-sweep (~1 kHz → 300 Hz), used 4×:** 247 (0.77), 361, 853 (0.86, −6 dB), 1326 (0.71, −13 dB).
  - The lags are not on the 16th grid, so these are editor-placed.
  - The gain varies: −13 to 0 dB between uses.
- **All other effects are unique:** the hits at 224, 807 and 1291, the booms at 612 and 747, the drop at 740, the whooshes at 816 and 944, and the glitch at 627. Sub hits are near-sine bursts, so their waveform matching is weak; "unique" means "not shown to repeat".

---

## 4. Variability (picture side, measured on the 148-row shot table)

### 4.1 Shot lengths and cuts
- **Shot length:** min 2, Q1 3, median 7, Q3 25, max 88 f. Mean 15.8, SD 16.9, **coefficient of variation 1.07**.
- **Lengths cluster on 2, 3, 5, 7, 9, 14, 16 and 19 f**, which follows the 2/3-frame stepping. Counts: 2 f ×32, 3 f ×12, 5 f ×14, 7 f ×13, 9 f ×7, 14 f ×5, 16 f ×5, 19 f ×5.
- **Longest run of equal lengths: 3** (three 2-f montage links at 654–659). The reel never repeats a length more than 3 times in a row.
- **Word-to-cut offset**, all 104 hard cuts, cut frame − nearest word onset:
  - min −12, Q1 −2, **median 0**, Q3 +3, max +9;
  - 50 % within ±2 f;
  - the 18 cuts R2.md calls "cut-on-word": −6 … +7, median −1;
  - the word onsets are only good to ±2–4 f.
- **Cuts are not on the beat:** 23 % of hard cuts lie within ±1 f of the eighth-note grid, against 29 % by chance, and 12 % within ±1 f of a beat, against 14 % by chance. **Effects are not on the beat either:** E10, E13 and E17 are off the grid. Both follow the picture and the words, not the song.

### 4.2 Effect lengths per type
- risers: always 10 f (one sample).
- sub booms: 37–59 f (median 48). Each tail ends at, or decays under, the next cut.
- sub hits: 4–6 f.
- sub drop: 8 f.
- tonal down-sweeps: 9–12 f.
- whooshes: 8 and 15 f.
- glitch hit: 3 f.
- crowd natural sound: 27 f.
- bed mutes: 1–8 f.
- bass removals: 9 f, 25 f and 2 bars.
- full drop-outs: 60 f and 109 f.

### 4.3 Where the reel breaks its own pattern
- **E09, the 612 boom on "needed", has no cut**: it is the only effect not on a picture event. It follows a 5-f full bed cut. It is also the biggest sub jump in the reel (+29 dB over the gap).
- **E13, the 807 hit, is off the grid** (about 4 f before beat 3) because it is tied to the cut back from the bite.
- **The 3.6-s full music drop-out (1720–1828)** is the only long dry stretch outside a sound bite. Even the 14-f black gap (the longest in the reel) and a montage pass in silence inside it.
- **Hero words are mostly silent**: 13 of 15 get no sound. Only the two that follow a black gap (Frustrated!, WITHIN) get a whoosh or hit.
- **Black gaps are mostly silent** (10 of 13). The ones that get sound lead into a slam or a section turn.
- The riser + boom is used only 3 times, each at a structural turn:
  - cold open → story;
  - "The market looked crowded" zoom punch;
  - "inside jokes." → the references.
- **Picture outliers:**
  - the 88-f counter shot (1353);
  - the 69-f black cards (1750 and 1898);
  - the 60-f stage bite;
  - the 2-f montage runs.

---

## 5. What a copy must do (R2 sound, with numbers)

1. **Bed:** one beat-driven song, about 130 BPM, claps on 2 and 4, an 808 or kick, stereo, about 8–10 dB under the voice. Play it as one continuous take. Change it only by switching:
   - mutes of 1–8 f;
   - bass or drum removal for 1–2 bars;
   - one full drop-out;
   - section changes on bar lines.
   Never cross-fade or duck smoothly, and never re-cut it off the grid.
2. **Cold-open sound bite:** pad only under the bite (no drums, no bass, about 5 s). Swell the bass in over the last ~0.8 s. Hold the full beat back until ~9.5 s (286), where the bass and 16th hats enter with the first layered montage.
3. **Bite → narration:** a riser of 10 f (+20 dB, 6–16 kHz, stereo) cut off on the cut (−1…+1 f). A sub boom (~55 Hz) lands on the same frame +1 and its tail runs 37–50 f to the next cut. The narrator starts 9–12 f after the boom.
4. **Use one riser + boom sample, exactly 3 times, only at section turns:** the bite exit, a zoom punch, and a black gap into a new section. The riser starts 10 f before the picture event and the boom lands −0.5…+1.5 f from it.
5. **Mid-reel sound bite:**
   - a sub drop of 8 f (150 → 60 Hz) ending on the cut in;
   - an impact on that cut, with a ~59-f sub tail under the bite;
   - **the music fully out for the whole bite** (60 f);
   - 1 f of no bed;
   - then a hit, +26 dB over the gap, and the full bed back on the cut out, with the narrator resuming across that cut.
6. **Short sub hits** (4–6 f, −1…+1 f from the cut, about +2…+3 dB band power vs voice) on 2–3 story cuts only. Before a slam that follows a black gap, **mute the stereo bed for 6–8 f** inside the gap and land the hit on the cut.
7. **Arrivals of photos and tiles** (pops, collages, flying tiles): one soft tonal down-sweep sample, about 1 kHz → 300 Hz, 9–12 f, wide stereo, about −14…−1 dB vs voice. Start it −3…+4 f from the arrival. Reuse it about 4 times at varied gain (0 to −13 dB).
8. **Whoosh into a slam:** 8–15 f, peaking at the cut or slam (−1…0 f), side-led, −16…−6 dB vs voice. At most 2 in the reel. Put one inside a black gap before a slam word.
9. **Treat the bed as an effect:**
   - remove the bass under a slam word and bring it back on the next word (331–339 → 340);
   - remove bass and kick under a rolling counter and slam the full bed back in **1 f after the counter lands**;
   - mute the stereo for 2–3 f right after a slam or black-gap card.
10. **One breather:** in the last third, take the music fully out for about 3.6 s (109 f), with the narration dry and mono. Bring it back on a negative frame or a new montage. Add a second, shorter mono gap (~0.6 s) before a big sub re-entry on the beat.
11. **Leave most things silent:**
    - no counter ticks, shutters, typing, paper or cash sounds;
    - nothing on montage links, portraits, flashes, streaks or negatives;
    - nothing on about 87 % of hero words or about 77 % of black gaps;
    - nothing on about 90 % of hard cuts.
    Give a sound to the first glitch frame of a montage (a 3-f side transient, +1 f).
12. **Density and arc:**
    - about 3 effects per 10 s overall;
    - about 5 per 10 s in the first 30 s;
    - about 1–2 per 10 s after that;
    - none in the last ~8 s;
    - end on the bed fading over ~11 f, with no final hit.
13. **Levels:**
    - sub events (booms, hits, drops): +2…+8 dB band power vs the voice's 300–3k band;
    - air and whoosh events: −16…0 dB;
    - the voice is never ducked for an effect.
14. **Sync:** effects follow the picture and the words, not the beat. Cuts land on words: median offset 0 f, half within ±2 f, and no better than chance on the eighth-note grid.

---

## 6. Files
- `z/w0000.png` … `z/w2322.png`: 56-f zoom sheets, every frame of the reel. `z/f1405.png`: fine view of the counter drop.
- `work/notes.txt`: running log.
- `work/events.py`: the event list.
- `work/levels2.py`: levels and offsets.
- `work/ev_levels.json`: computed values.
- `work/picstats.py`: the picture statistics.
- `work/tmatch.py chan t_s dur_s lo hi thr`: sample-reuse search.
- `work/env.py`: per-frame band envelopes.
- `work/zoom4.py`: the sheet generator.
