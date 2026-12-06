# R1 "$600 billion": sound effects and picture variability, frame by frame

Source: `$S/sfx/R1/st.wav` (stereo), `frames.csv`, `catalogue/R1.md`. 29.97 fps, 1741 f, 58.1 s.
All frame numbers are video frames, and fractional frames are audio positions (1 f = 33.4 ms).

**How it was measured (numpy and PIL only):**
- Mid = (L+R)/2 and side = (L−R)/2. The voice is centred: its HF peaks have a side-to-mid ratio of −60 dB (median), so energy in the side 4–16 kHz band can only come from SFX or music.
- Band envelopes on a 5-ms grid: 25–60, 60–120, 120–400, 300–3k, 4–9k and 9–18k Hz, for mid and side.
- Spectrogram zooms at 13–22 px per frame, onset and pitch-glide detection, and waveform cross-correlation to test whether a sample repeats.

**Levels:**
- "re V" = the event's peak band level minus the voice peak level.
- Voice peak = the p90 of the mid 300–3k band, −17.0 dB on the 5-ms scale. The voice median is −28.5.
- The value is in the event's own band, which is named in each row.

**Confidence:** sure / likely / unsure.

## 1. The music bed (worked out first)

**Grid.** 90.57 BPM, one beat every 19.855 f: beat n falls at frame 10.8 + 19.855·n.
- From b13 (f268.9) to b83 (f1659) every kick sits within ±1 f of the grid, with continuous phase. The track is not edited in that span.
- Each beat is an 808 kick: a pitch glide of about 150–350 → 45–70 Hz in 1–1.5 f, starting 1–2 f before the grid point, with a short tail.
- Also in the track:
  - a stereo low pad (side 25–120 Hz);
  - tonal pad lines (side 300–3k), gated in 16ths, which gives the 1–3-f dips every ~5 f;
  - a 60–100 Hz bass.
- There are no hats or snare in the side HF (side 4–9k median −77 dB).

**Level against the voice.**
| Span | Kick level (mid 60–120) | Re V |
|---|---|---|
| b17–b36 | −23…−30 | −6…−13 |
| after the b39 drop (b42–b56) | −20…−22 | −3…−5 |
| b62–b79 | −20…−24 | — |
| b80–83 | −27…−30 | — |

- The side pad sits at −42…−46, about 25 dB under the voice peak.

| Frames | Bed behaviour | Picture / word | Conf. |
|---|---|---|---|
| 0–143 | No beat. A stereo pad plus the designed intro (E01, E02, E07). Everything is cut dead at the white flash: side sub −14 → −33 dB between f143 and f145. | First white flash 143–147 | sure |
| 143–268 | **No music at all** (side low −53…−72 dB). Only SFX carry the section. | Logo carousel, 4-logo card, typing card | sure |
| 268.9 | The track enters on beat b13, 1.5 f after the typed word "converging" lands (f267). Bass only until f347; kicks from b17 (f348). | End of the typing card | sure |
| 742 → 784 | A riser, then a drop on b39 (784.2). Kicks are +7 dB afterwards. | "Distribution" slam 782 (2 f before the drop), held 782–827 over the voice pause 26.7–27.6 s | likely music |
| 1139–1212 | A denser 4-beat variation. Bass up to −10 dB. Side noise bursts at 1147.6–1153 and 1188–1195 land on the same beat phase (0.25–0.30), two beats apart, so they are music. Starts 1–2 f after the white flash 1137–1138. | Floating-photos card, bar-chart card | likely music |
| 1659 | Last kick (b83). | Droste section | sure |
| 1662 → 1694.5 | Riser, **cut dead at 1694.5**, 0.5 f before the picture cut 1695 to the black falling-man card. | Cut 1695 | sure (the stop); unsure whether the riser is music or SFX |
| 1700.5–1708 | Sub drop, peaking at 1706. Then the song's top end goes silent (side 4–9k −93…−98 dB) for 1706–1723. | Eye ring appears 1704 | likely |
| 1723–1741 | Wide low hit (25–60 Hz), held to the last frame. | "You" 1727, "Built" 1734, "it" 1738 | unsure |

**Other music behaviour:**
- **No ducking.** Across f300–1650 the side bed is *not* louder in voice pauses; it is 2–8 dB quieter (n = 1 s of pauses).
- **No dip before the slams.** In the 8 f before each slam, the side bed stays within ±4 dB: "moat." 607, "Distribution" 782, "go public." 957. The only dropouts that line up with picture are the intro cut (143–145) and the ending stop (1694.5).
- **Cuts ignore the beat.** Of 186 full-frame changes between f270 and f1694, 11 % fall within ±1 f of a beat, against 10 % by chance. On the eighth-note grid it is 20 %, against 20 % by chance.

## 2. Event table

Abbreviations: S = side, M = mid. "Off" = onset − picture frame; a negative value means the sound leads. "End = vis" = whether the sound's end (a ≥ 20 dB fall or a cut) coincides with a visual end.

| # | Onset → peak → end (f) | Type | Band, stereo | Level re V | Picture / word event | Off (f) | End = vis? | Conf. |
|---|---|---|---|---|---|---|---|---|
| E01 | 24.0 → 35.4 → 36.5 | reverse swell (noise riser), rising | 300 Hz–9 kHz, side-heavy (S−M +4.5 dB at 4–9k) | −7.6 (S 300–3k −24.6) | Strobe 31/33/35; runs into E02 | −7 to strobe start; ends 1.5 f after the last negative | yes (ends on the impact) | sure |
| E02 | 36.5 → 37.8 (60–120 −5.4) → body peak 43 (25–60 −5.8) → cut 144.5 | sub boom / impact | 25–120 Hz, mid (side −27) | **+11.6** (60–120); body +11 (25–60) | After the strobe 31–35, under "$600 billion."; not a cut | +1.5 after strobe end (35) | yes: decays −6 → −30 dB, then cut with the white flash 143 (+1.5) | sure |
| E03 | 50 bump (60–120 +5 dB over the E02 tail); 53.6 HF tick (S 4–9k −31, 1 f) | tick / glitch | 60–120 + 4–9k, both | −14 (HF) | Cut 51, negatives 52 and 55 | −1 / +1.6 | no | unsure |
| E04 | 58.3 → 59.2 → 59.6 | tick / pop | 4–18 kHz, both (S−M −9) | −1 (air band −18.3) | Grid tile white-box pop 58 | +0.3 | no | likely |
| E05 | 61.9 (0.1 f); 64.0 → 64.4 → 64.6 | tick | 4–18 kHz, both, weak (S 4–9k −41) | −1 (air −17.5) | Tile pops 62, 65 | −0.1, −1.0 | no | unsure |
| E06 | 87.4 → 87.7 → 88.0 (+ 88.9) | tick / glitch | 4–9k (S −38.9) + mid 60–400 burst (−14) | +3 (60–400) / −22 (HF) | Negative block 87–88 | +0.4 | yes (gone by 89, the block's end) | likely |
| E07 | 132 → 142–143 → 144.5 | reverse swell into a flash | side sub 25–60 (−12) + side HF rising −71 → −33 | +5 (side sub) | White flash 143–147 | −11 (leads); peak 0…−1 | yes: cut 1.5 f into the flash | likely |
| E08 | ×11: 148.25, 153.25, 158.25, 163.25, 167.25, 172.25, 177.25, 182.25, 186.25, 192.25, 196.3; second transient +1.42–1.47 f (38–40 ms); each ends +1.3–1.6 f | click (double click, mouse- or shutter-like) | 2–16 kHz (peak 4–9k), both, **panned R ~5 dB** | −9…−11 (M 4–9k −26…−28; S −31…−35) | Logo carousel cuts 149, 153, 158, 162, 167, 172, 177, 182, 186, 191, 196 (the first on the negative 148 before card 149) | +0.25 (9 of 11); +1.25 (cuts 162, 191) | n/a (40–50 ms) | sure |
| E09 | 209 → 211.5 (low) → side noise 212.8 → 217.1 → abrupt end 218.3 | low whoosh into a low impact | mid 60–400 (−8.4) + side noise to 9k (−30.9) | +8.6 (60–400) | 4-logo card 200–239; local negative boxes 207–208, 211–213 | +2 to box 207; peak +0.5 to box 211 | no (the shot runs to 239) | likely |
| E10 | 235.5 → glide 250 → 50 Hz by 238.5 → 25–60 sustain to ~265–268 | sub drop | 25–120 Hz, mid (side −50) | +2…+4 | Negative 240, flash 241–242, typing card 243 (words 249/255/261/267) | **−4.5** to neg 240; −7.5 to card 243 | yes (±2 f): ends at the last typed word 267 / music entry 268.9 | likely |
| E11 | 268.5–269 | music start (on b13) | full mix | — | "converging" lands 267 | +1.5 | — | sure (music) |
| E12 | 436 → glide by 440 → sustain to ~470 | sub drop | 25–120 Hz, mid | −1…+2 | Negatives 443/444, cut 445 | **−7** | no (next event: neg 479) | likely |
| E13 | 742 → 778.6 → 783.8 | riser | broadband, both, side-heavy (S 4–9k −29.9 at 782.8) | −6…−13 (side) | Montage 741–781; "Distribution" 782 | +1 to montage; ends +2 after the slam | yes (on b39 / the slam) | unsure (likely the song's) |
| E14 | 784.0 → 784.4 → into the louder section | boom / music drop (on b39) | 25–120 Hz, mid (−9.4) | +7.6 | "Distribution" 782 | **+2** (lags) | — | unsure (likely the song's) |
| E15 | 959.5 → 960.4 (+ small S-HF cluster 953.9–963.8, −40…−45) | sub glide (off grid) | 120–400 mid (−22.7), side low −30.5 | −5.7 | "go public." 957 | +2.5 | no | unsure |
| E16 | 983.0 → 985.1 → 985.4 (+ 974.9 tiny, −47) | glitch / HF burst | 4–18 kHz (S −37.7, air −36.9) + mid 60–400 (−15) | +2 (60–400) / −20 (HF) | End of negative block 975–984; cut 985 | −2 to the cut | **yes** (ends on the block's end / cut 985) | likely |
| E17 | 1064.2 → 1064.7 → 1064.8 | tick | 4–9k (S −36.5, S−M −9) + mid 60–120 −18 | −19.5 (HF) | Strobe 1061/1063; cut 1064 | +0.2 | no | likely |
| E18 | 1469 → 1471 (S −34…−36, S−M ≈ +0…+4) and 1477.5 → 1490.7 → 1494 (S 4–9k −28.8) | digital noise / glitch | 300 Hz–16 kHz, side (wide) | −12 (side) | Cut 1473 (blue terminal); negative 1476 plus the terminal card; negative block 1489–1498; flip back 1499 | −4 to 1473; +1.5 to 1476; peak +1.7 into the block | partly: falls 5 f before the flip, with a 1-f bed dip exactly at 1499 | likely |
| E19 | 1509.6 → 1510.0 | tick | 4–9k, S −38.3 | −21 | None (strobe 1520 is 10 f later) | — | no | unsure |
| E20 | 1662 → 1693.8 → **1694.5 cut** | riser, then music stop | 25–400 both (S −15.5), HF to −32 | +1.5 (side sub) | Droste cuts 1609–1692; cut 1695 | stop at −0.5 | **yes** (cut on the picture cut) | sure (stop) / unsure (SFX vs music) |
| E21 | 1700.5 → 1706 → ~1708 (decays −20 dB) | sub boom / drop | 25–120 Hz, mid (−6) | **+11** | Cut 1695 (+5.5); eye ring appears 1704 (peak +2); b85 1698.5 (+2) | +5.5 to the cut | no | likely (SFX or the song's last hit) |
| E22 | 1723 → held → last frame 1741 (+ side HF rising 1735.9 → 1740.7, −40.9) | low hit, held | 25–60 Hz, wide (S −11…−13) | +6 | "You" 1727, "Built" 1734, "it" 1738 | −4 to "You" | yes (the reel's end) | unsure |

**Also present:**
- About 60 quiet side-HF blips (−45…−52 dB, < 1 f) across f270–1700. Some cluster on beat phase 0.2–0.3 and the rest are random. They are treated as **music texture / unsure** and are not counted as SFX.
- Single examples:
  - 361 (−43.6): −2 f before the local box 363.
  - 616.8 (−42.6): 10 f after "moat.".
  - 761.1 (−42.1): on cut 761.
  - 1542.7 (−46.8): after negative 1541.
  - 1590.7 (−46.4): on strobe 1589/1591.

**Not found anywhere:**
- typing clicks: the typing card 243–267 has side HF at −55…−68;
- camera shutter;
- swoosh-by;
- paper or card sounds;
- cash or coin sounds: none under the $100 bills at 0–50;
- the footage's own natural sound;
- a sound on the RGB glitch 1009–1014.

**Calibration checks:**
- "Sub boom from f37 held to ~f142": **confirmed**. Onset 36.5, with the cut at 144.5.
- "Noise swell into f36": **confirmed** (24 → 36.5).
- "Descending lines near f243, ~355, ~441":
  - f243 is really **235.5–238.5**, leading the negative 240 by 4.5 f;
  - ~f355 is an ordinary song kick (b17 = 348.3), not an SFX;
  - ~f441 is **436–440**, leading negatives 443/444 by 7 f.

## 3. Statistics

Counts are SFX rated sure or likely. Unsure counts are in brackets. Music events (E11, E13, E14, the 1139–1212 variation) are not counted.

| Type | Count | Onset offset to its picture event (f): min / median / max | Duration |
|---|---|---|---|
| Click (double) | 11 | +0.25 / +0.25 / +1.25 | 1.3–1.6 f (pair 38–40 ms) |
| Tick / pop | 3 (+6) | +0.2 / +0.3 / +0.4 | 0.6–1.3 f |
| Glitch / digital noise | 2 | −4 / −2 to +1.5 / +1.5 | 2.4 f and ~25 f |
| Reverse swell / riser into a hit | 2 (+2 that are probably the song's) | onset −11 / −11.8 / −12.5; **end on the target 0…+1.5** | 11–12.5 f (risers 32–42 f) |
| Sub boom / impact | 2 (+2) | +1.5 / +3.5 / +5.5 | transient 2 f; body 7–25 f; the f37 tail lasts 106 f |
| Sub drop | 2 | −7 / −5.75 / −4.5 (lead) | glide 3–4 f; body 30–34 f (~1 s) |
| Whoosh (low, rising, then cut) | 1 | +2 (peak +0.5) | 9 f (+ the 200–209 build) |
| Music stop / start on picture | 3 (cut at 143–144.5, entry at 268.9, stop at 1694.5) | +1.5, +1.5, −0.5 | — |
| Shutter / typing / paper / cash / natural / swoosh-by | 0 | — | — |

**Level under or over the voice peak (re V):**
- Clicks −9…−11 dB (HF).
- Ticks −10…−22 dB (HF).
- Glitch noise −12 dB (side).
- Swells: −8 dB (noise), +5 dB (side sub).
- Booms +11…+12 dB in 25–120 Hz.
- Drops +2…+4 dB in 25–120 Hz.
- All the low SFX are mono. All the HF SFX are stereo; the clicks are panned right.

**Share of picture events that get their own sound (sure/likely):**

| Picture event | With sound | Note |
|---|---|---|
| Logo carousel cuts | **11/11** | |
| Grid tile pops | 1/8 (3/8 with unsure) | |
| Typing white boxes / typed words | 0/4, 0/4 | |
| Single negatives | 0/12 own sound | 148 carries the first click; 240 and 443/444 are reached by a sub drop that started 4.5–7 f earlier |
| Strobes | 1/13 (2/13 with the 1064 tick) | 31/33/35 → E01/E02 |
| Negative blocks | **3/5** | 87–88, 975–984, 1489–1498; none on 294–297, 485–491 |
| White flashes | 1/8 | 143, the swell plus the cut |
| Local negative boxes | 1/9 | 211 |
| Black gaps | 0/4 | |
| Empty cards | 0/7 | |
| Slam / big words | 0/6 with a sure SFX | "Distribution" sits on the song's drop; "You" has the unsure 1723 hit |
| Frame grows | 0/2 own sound | |
| Zoom punches 12/17, blur-out 50, RGB glitch 1009 | 0 | |

**Density per 10 s (sure + likely SFX; the 11 clicks counted one by one):**

| Window | Count | Events |
|---|---|---|
| 0–10 s | **18** | 8 if the carousel counts as one |
| 10–20 s | 1 | |
| 20–30 s | 0 | the song's riser and drop only |
| 30–40 s | 2 | |
| 40–50 s | 1 | |
| 50–58 s | 1 | (+2 unsure) |

- Mean: 4.0 per 10 s, but 78 % of the SFX fall in the first 10 s (the stretch without music).

**Do the samples repeat?**

| Sound | Verdict | Evidence |
|---|---|---|
| Clicks | **one sample, repeated** | Pairwise waveform r median 0.60 against 0.07 for controls; a template search finds it only at these 11 spots. Level varies ±2 dB; the pair spacing is constant at 38–40 ms. |
| Risers | different | r ≈ 0.1 |
| Booms f37 vs f1700 | partly similar | r 0.48–0.50 in the sub band |
| Boom f784 | differs | r 0.2 |
| Sub drops f236 vs f436 | same kind, sample not proven | Same shape (250 → 50 Hz), different glide (3 vs 4 f) and sustain. Waveform r 0.09, masked by the voice and music. |

## 4. Variability on the picture side (R1.md tables and frames.csv)

**Shot lengths (R1.md shot table, 108 rows):**

| Set | min | q1 | median | q3 | max | mean | CV |
|---|---|---|---|---|---|---|---|
| All rows | 1 | 3 | 7 | 27 | 90 | 16.1 | **1.14** |
| Without flash rows (101) | 1 | 4 | 9 | 28 | 90 | — | 1.09 |
| R1.md's own count, picture rows only (86) | 1 | 5 | 14 | 29.5 | 90 | 19.8 | — |

- Longest shots: 90 (1268–1357), 86 (1609–1694, with internal droste cuts), 78 (1476–1553), 60 (549–608), 55 (1358–1412). All are in the second half.
- **Longest run of equal lengths: 4 rows** (the carousel's 5-f logos, shots 13–16). Within ±1 f the run is 10 rows (shots 10–19, 4–5 f). Nowhere else do even 2 neighbouring shots share a length often.

**Full-frame changes (frames.csv, diff > 25; negatives and flashes included):**
- 235 changes.
- Intervals: min 1, q1 1, median 2, q3 9, max 90, mean 7.3, **CV 1.68**.
- Longest equal-interval run: 6 × 1 f (the strobe/negative cluster ending at f56).
- Changes per 10 s: 51 / 82 / 31 / 28 / **9** / 34. R1.md's count of 43/66/22/32/12/39 agrees in shape: the 40–50 s window is the slowest by far.

**Word-to-cut offsets.** No word timings exist (the transcript has segments only), so this uses the catalogue's examples:
- **Carousel text words land 0–3 f after the logo cuts** ("Nobody" 149 on cut 149; "is" 155 = 153 + 2; "buying" 161 = 158 + 3; "the", "best", "AI" each 3 f after a cut). Median +3: the picture is not cut on the same frame as the type.
- Typing: each white box leads its word by exactly 6 f (243/249/255/261 → 249/255/261/267).
- Slam words are cut on with the card (offset 0): 607, 782, 957, 1727, 1734, 1738.
- Music cut to a word: the track enters 1.5 f after "converging" (267).

**Effect lengths:**

| Effect | n | Lengths (f) | min / q1 / median / q3 / max |
|---|---|---|---|
| Single negative | 12 | all 1 | 1 |
| Strobe | 13 | 9 pairs spanning 3 f (neg, normal, neg); 4 triples spanning 5 f (31–35, 319–323, 1006–1010, 1520–1524) | 3 / 3 / 3 / 5 / 5 |
| Negative block | 5 | 2, 4, 7, 10, 10 (they **lengthen through the reel**) | 2 / 4 / 7 / 10 / 10 |
| White flash | 8 | 5, 1, 2, 1, 1, 2, 2, 2 | 1 / 1 / 2 / 2 / 5 |
| Local negative box | 9 | 5 solid boxes of 2–3 f; 4 pairs of 1-f boxes 2 f apart | 1 / 2 / 2 / 3 / 3 |
| White-box pop | 12 | all 1 f; tile pops every 3–4 f (58, 62, 65, 69, 72, 76, 80, 83) | 1 |
| Empty card | 7 | white 2, 7, 2; black 4, 5, 2, 3 | 2 / 2 / 3 / 4.5 / 7 |
| Black gap | 4 | 2, 1, 2, 3 | 1 / 1.75 / 2 / 2.25 / 3 |

**Where R1 breaks its own pattern:**
1. The first white flash is 5 f; the other seven are 1–2 f.
2. Negative blocks grow 2 → 4 → 7 → 10 → 10 f.
3. The carousel runs 4–5-f logos, then the last logo lasts 1 f (196) before the 1-f flash and 2-f black gap.
4. Two of the 11 clicks fall 1 f later than the rest (162, 191).
5. Only the first 1–3 tile pops get a tick.
6. The music is absent for 4.2 s (143–268), and that is where 78 % of the SFX sit.
7. "Distribution" is held 45 f over a voice pause; it is the only pause filled by a held word.
8. 40–50 s drops to 9–12 changes, against 66–82 in 10–20 s.
9. The song's ending is cut on a picture cut; its body is never cut to picture.

## 5. What a copy must do (rules with numbers)

1. **Open on a designed intro, not the song.**
   - A 12-f stereo noise swell into a mono sub impact at about 1.2 s.
   - The impact is 60–120 Hz, about +11 dB over the voice peak, with its 25–60 Hz body held and decaying about 25 dB over 3.5 s.
   - An 11-f stereo reverse swell (side sub plus rising HF) ends on the first white flash.
   - Cut everything dead on the flash, 0 to +1.5 f into it.
2. **Then run about 4 s with no music**, on SFX only: one click per logo cut, a low whoosh into an impact, and a sub drop.
3. **Carousel clicks:**
   - one double-click sample (two transients 38–40 ms apart, 2–16 kHz);
   - about 10 dB under the voice peak, panned about 5 dB to one side;
   - one per cut, on the cut frame (+0.25 f; allow +1.25 on 2 of 11);
   - repeat the same sample with only ±2 dB of level change.
4. **Sub drops:**
   - a 250 → 50 Hz glide in 3–4 f, body about 1 s, mono, 0 to +4 dB re the voice peak;
   - start them 4.5–7 f before a negative or flash, never on it;
   - 2 per reel.
5. **Bring the song in on a downbeat 1–2 f after a sentence's last word lands.** Bass only for 4 beats, then kicks.
6. **Let the song's own riser and drop carry the biggest slam.** Land the slam word 2 f before the drop and hold it over the voice pause. Do not add a separate hit.
7. **Most picture effects get no sound:**
   - single negatives 0/12, strobes 1/13, white flashes 1/8, typed words 0/4, empty cards 0/7, black gaps 0/4;
   - negative blocks get a short tick or glitch in 3 of 5 cases, at their start (+0.4) or their end (−2 to the cut);
   - the terminal section gets about 25 f of wide stereo noise that peaks 1–2 f into the negative block.
8. **Ending:**
   - cut the song's riser dead on the last picture cut (−0.5 f);
   - put a mono sub boom 5.5 f after the cut, peaking 2 f after the next visual event (+11 dB);
   - silence the song's top end for about 17 f;
   - place a wide low hit 4 f before the first word of the final slam ("You") and hold it to the last frame.
9. **Do not cut to the beat.** Only 11 % of cuts fall within ±1 f of a beat (chance is 10 %). Cuts follow the words.
10. **No ducking and no pre-slam dip.** The bed stays within ±4 dB through the 8 f before every slam. The song's kick sits 3–13 dB under the voice peak; its stereo pad sits about 25 dB under.
11. **Density:** about 4 SFX per 10 s overall, but front-load them. Use 15–18 in the music-free opening 10 s, then 0–2 per 10 s.
12. **Variety:**
    - risers are different samples (r ≈ 0.1);
    - booms may share a family (r ≈ 0.5);
    - drops vary in glide length (3 vs 4 f);
    - low SFX are mono; HF SFX are stereo.
13. **Picture variety to match:**
    - shot lengths CV ≈ 1.1, with median 7 f and quartiles 3–27 f (picture rows: 14 f and 5–30 f);
    - no more than 4 equal lengths in a row;
    - white flashes 1–2 f (one of 5 f);
    - negative blocks that grow from 2 to 10 f over the reel;
    - one 10-s stretch at about 1/5 the cut rate of the busiest one.
