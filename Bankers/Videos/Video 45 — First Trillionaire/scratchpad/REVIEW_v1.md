# V45 — REVIEW OF VERSION 1 (2026-12-18) — the self-review round of CLAUDE.md "max-out standard" item 8

Version 1 = the ten stations as first integrated (commit "V45: fair station … all ten stations registered"). It was never sent to Timur.
Evidence: every builder's full-size stills, the integrator's strips (out/i1), the camera dump (camjerk / fastmoves) and a frame dump of the whole
film at 15 fps, 540×960 (`scratchpad/check15.mjs` → out/c15). Render speed note: ≈ 5 s a frame at ANY output size (the cost is CPU-side), two
tabs are faster than four, so a "small" check render saves nothing — the 15-fps dump halves it.

## Film-wide
- Camera (all ten stations): camjerk 0 abrupt changes at limit 7, max 6.5 px/f². Fast moves (peak ≥ 40 px/f): 188–217 (80), 612–655 (52),
  701–745 (54), 785–801 (104, the paper push), 815–862 (102, the pull-back off the certificate), 1676–1724 (42). → whooshes (FAST_MOVES) once the
  cameras are final.
- Sound: builder F had added no level-table entries (its four sounds would have played at NaN gain) — fixed at integration; every new sound
  normalised by the −39 dB rule. The mix is still to be heard as a whole (sfxaudit + LUFS on the audio pass).
- A hero figure must never be hidden by the moving hero object: the rocket hanging at $1.1T hid the middle digits of `$1,000,000,000,000` —
  the plaque and prism were raised 0.5 m at integration.

## Scene by scene: defects (D) and upgrades (U)
### hook 0–180
- D the dying engine plume crosses the month drum (JUN reads "J▮N"). D key lettering ≈ 4.7 % caps (< 5 %).
- U anticipation re-judged cold: the line must REACT to the approach (proximity glow → flare), the mechanism must visibly strain (pawl, pinion,
  sparks/exhaust lit warm), a foreground element near the lens, a heavier drop on "he isn't one." with the line dying tube by tube.
### day 180–423
- D bell + clockwork dark at the foot of the last framing. D second `$1.1 TRILLION` row 7 f late (369). D flap sound nearly continuous 195–371.
- D two small plates under the 96-px rule (secondary). 
- U a visible wind-up and a bigger release on the strike; a physical answer when each figure row lands; depth before and behind the board.
### top 423–573 / slide 573–802
- D camera still arriving on "former" (665) and a short hold on the stamped card. D plain panelling behind the card. D paper print upscaled
  ≈ 1.3× at the end of the push (785–801).
- U recorder as a jewel (ink sheen, pen quiver, take-up roll, glass streak), a foreground object in each framing, dust motes.
### swings 802–1022 / dec4 1022–1202
- D gauge needle over `$1 TRILLION` and SHARE PRICE lettering. D name plates under the caption in two framings. D pull-out then push-in.
- D `$36 BILLION` lands on a moving camera (≈ 20 px/f at 1126). D the drop leaf's rebound flashes near-white ≈ 1131.
- U candle as a jewel, needle springs with platform dip and trembling sheets, desk dressing near the lens, a real office behind.
### now 1202–1414
- (fixed at integration) high framing for the date, glide down to a close framing for 946 and `$54 BILLION SHORT`, month plate dimmed.
- U caliper and vernier to close-up quality, carry ripple on the drum wheels.
### lesson 1414–1658
- D dark empty cell left of `$` after the register shortens. D flat machine face / weak foreground in part 2. D glass without reflection.
- D the pile reads small in part 1. D glide peak 44 px/f.
- U richer gear train with a visible carry ripple, a lamp over the FORTUNE register, counting-room background.
### fair 1658–1875
- D names and plinth figures 20–27 px in the final wide. D camera almost still 1798–1875. D pendant globes cut by the top edge 1790–1800.
- D caption over a printed plinth edge ≈ 1690–1705. D ten sound cues in 100 frames.
- U gantry chain swing and block settle, lift doors + dust, foreground rail, the stacked three stopping visibly short of his column on 1858.
### line 1875–2098
- D the PRICE tag hangs edge-on into the caption zone before its cue (≈ 1880).
- U the final wide of the hall as the film's most beautiful frame; plaque catching light on "a trillion dollars."; the tag's damped swing.

## How the round is run
Six upgrade builders (one per room, brief = scratchpad/UPGRADE45.md) work in their mirrors while the 15-fps dump of v1 renders; the integrator
reviews the dump as it arrives (notes appended below), integrates the six rooms, re-checks the camera, sets FAST_MOVES, audits the sound, renders
the final and sweeps the MP4.

## Notes from the 15-fps dump of v1 (appended as the frames arrive)
- **hook 0–184 (out/rv/hook_a/b.jpg):** reads well and is already moving at frame 0; the plate flip, confetti and the drop's bounce land. New:
  the carriage's FORTUNE drum is BLANK through the whole hook — a racing counter (…950 → 1,000 on the crossing → 1,100 by "history." → 946 on
  the drop) is the missing anticipation device; the month drum sits at y ≈ 1670 under the caption and the plume crosses it; the plume is a thin
  white streak (no warm focal point); the line's tube is a quiet stroke (no reaction to the approach). → sent to builder A.
- **day 180–422 (day_a/b.jpg):** calendar, strike and flap rows read well. New: the rail plate has a "♦" separator (banned kind); from ≈ 300 the
  lower 40 % of the frame is a near-black bell silhouette; 370–422 is nearly a still; two awkward frames in the calendar → bell move (200–215).
  → sent to builder B.
- **top/slide 424–718 (top_a, sl_a.jpg):** the arch opening and the PEAK flag are excellent. New: the card NEVER rests — entering at 646, whole
  only ≈ 670–690, leaving by 694 (the voice holds it 638–700); the mid-move frame 634 passes over a void; 522–578 has blank paper in the lower
  half; the wall behind the card is plain. → sent to builder C.
