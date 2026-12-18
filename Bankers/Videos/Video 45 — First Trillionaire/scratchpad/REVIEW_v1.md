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
- **slide end 720–800 (sl_b.jpg):** BELOW $700 BILLION lands clean and big; the paper push and the match cut into the certificate read well.
- **swings 810–958 (sw_a.jpg):** the match cut in is good. New: the instrument group fills only the middle third of the frame, the lower
  35–40 % is the desk's near-black front, the name plates touch the caption zone, and the `$1 TRILLION` mark on the TOTAL dial is a few pixels
  tall under the needle. → sent to builder D.
- (The dump stopped at frame 960 on the font-gate timeout while six builders' stills loaded the machine; it was resumed at low priority with
  a retry loop. Rooms whose v1 frames arrive after their builder has finished are reviewed from the stills instead.)
- (The dump was stopped for good at ≈ frame 1080 so the builders could have the CPU: v1's swings end, dec4, now, lesson, fair and line were
  reviewed from stills and from the builders' own strips, not from a dump. Stated as such in the report.)

## Outcomes of the upgrade round (per room, as integrated)
- **day (B):** last shots moved back and up (the bell now the foot ~12 % of the picture, lit by two rostrum lamps and a warm top light); both
  gold figure rows land inside "$1.1 trillion." (363/364); one flap cue per row; the rail plate re-set as FIRST TRADE $150 | CLOSE $160.95 with
  an engraved double rule (no ♦ anywhere); header plate NET WORTH OF ELON MUSK + a JUNE 12, 2026 crest; wind-up from ≈ 191, strike dust, a
  tape burst, twelve jewel lamps; the calendar moved onto the bell's centre line (one centred crane). Integrator: a keep-out in the tape so no
  slip crosses the rail plate or the gold rows from 5 f before the figures land to 9 f after (v1.5's still had a slip across "$150").
- **top + slide (C):** the stamped card now RESTS: camera ≤ 3 px/f from 654, settled 665–695, (FORMER) uncovered by 673; the move passes
  over a canister of chart rolls, a shelf of ledgers and a globe lamp instead of a void; the PEAK framing tightened (flag, pen, inked climb,
  a printed title block and the $1 TRILLION line fill it); PEAK lands ON 520 and BELOW ON 763 (were 1–2 f late); the strip is printed on
  two 4096-px canvases so the last frames of the push are 1:1; wet ink that dries behind the nib, a take-up roll that grows.
- **lesson (E):** a brass shutter closes the register's empty cell as the $ slides up to the 9; machine face re-printed with rails, corner
  plates, screws, a lamp hood; oil can and stand loupe at the foot; the glass streak fixed; the certificate pile 5 × 4 (42 slabs) and framed
  closer; +2 gear pairs (0 tooth hits), carry ripple through the wheels; safe door, foot rail, ledgers in the room.
- **fair (F):** restaged as ONE glide (close on his plinth → along the row → pull back to the wide); plinth and hanging name plates
  enlarged (73–144 px caps on their words); the straightedge waits at 368 → 616 → 857; pendants re-hung; ten sound cues → five; the stack
  lands on 1858 with a shudder, hand chains and a dust puff. Integrator: the last two framings widened (176 and 166 px/m, centre 1.27) so
  the $89 / $857 boards keep a margin from the right edge.
- **hook + now + line (A):** the carriage's FORTUNE drum is a live counter (800 at frame 0 → 1,0xx on the crossing at 66 → 1,100 held from
  ≈ 100 → rolls down with the drop → 946 by ≈ 176, a fourth wheel added); the month drum hangs to the RIGHT of the rocket, clear of the
  plume and above the caption; a warm three-layer plume with haze and a warm light on the brass; the $1 TRILLION line's tube builds, flares
  on the crossing and goes out ends-inward from "isn't"; FIRST TRILLIONAIRE and $1,000,000,000,000 at ≈ 105 px caps; NOW's caliper plate
  ($54 BILLION SHORT) enlarged with a knurled thumb wheel and vernier; LINE's TODAY'S PRICE tag hangs on a string, turned away from the
  cut, and turns face-on ON "price" with a damped swing; a glint across the plaque on "a trillion dollars."; two chandeliers in the wide.
- **swings + dec4 (D):** both dials re-laid so no needle rests over lettering; the instrument group now fills ≈ 67 % of the frame height
  over a deep leather desk top with dressing near the lens (certificates under a paperweight, a pen tray) in a warm lamp pool; the
  `$1 TRILLION` mark is a navy-enamel plaque on the TOTAL gauge whose gilt letters glow while the needle is above it (OCT 5–7); ONE
  pull-back then a slow creep (the pull-out-then-push-in is gone); the candle glide settles 6 f before MORE THAN $36 BILLION lands; the
  $36 leaf's rebound no longer flashes white; wax runs and a smoke wisp on the candle, a bracket clock with a pendulum behind it.

## Integrator's pass after the six rooms (2026-12-18)
- tsc clean; camjerk 0 abrupt at limit 7 (film max 6.6 px/f²); raw-vs-smoothed view deviation median 0.02°, max 3.6°; every hard cut exact.
- FAST_MOVES re-measured: 185–212 (94 px/f), 587–640 (44), 710–754 (51), 781–801 (89), 815–861 (104), 1094–1116 (65).
- camflow flags ONE spot, 1795–1835 in the fair hall: the camera travels right along the three plinths, then pulls back and left to the
  wide that brings his column in (≈ 13 px/f the other way). Kept as a travel-then-reveal (the travelling framing was moved 0.22 m left to
  shorten the way back); it is not an in-and-out on one subject.
- Sound: 53 cues, every name in the EVEN/LEN/ONSET tables, no click/tick/ping kinds. Audit vs bed + voice: the stamp's thud was −10.7 dB
  (→ 0.27, −16.1) and the hook's catch −14.1 (→ 0.32); four cues under −31 dB raised (the rams, the shutter, the candle's hiss, the date
  prism). Voice −20.6 LUFS, bed −25.1 LUFS over the film (V41: −21.0 / same bed at 1.0).
- Stills of the integrated film (56 frames, every room) found two more things, both fixed:
  - **hook 30–66:** the caption sat over the climbing carriage's BILLION plate and the month drum → the climb shot is aimed 0.37 m lower
    (pos y 5.3, target y 5.48), so the carriage rides above the caption the whole way up; camjerk unchanged (max 6.6).
  - **swings 966–1035:** the three tally tiles "1 2 3" beside DAYS read as "123 DAYS", and stayed up next to DECEMBER 4 → the tiles are
    the days themselves (OCT 5 / OCT 6 / OCT 7, a navy month band over the day number) and turn back one by one once the needle falls
    under the mark (1017–1035).
- Known and accepted: the day crane peaks at 94 px/f and the swings pull-back at 104 px/f (V40 shipped at 90; each has its whoosh); the
  TODAY'S PRICE tag shows its plain back from 1875 until it turns on "price" (1952) — that is the reveal.

## Second pass on the integrated film and on the first rendered chunk (2026-12-18)
- **top 520 / slide 765, the recorder's brass flags:** the last line of small print ("FORBES, JUNE 16", "JULY 27") was crossed by the
  flag's inner border rule and read as struck out → both flags re-laid (figure a little smaller, gaps closed) so the last baseline clears
  the rule by ≥ 30 px.
- **day 180–188, the calendar:** the cut into the day room landed on the THURSDAY JUNE 11 leaf in mid-flip (a white sheet standing for
  four frames, then dropping in two; flash +30 at the cut in the rendered chunk) → the flip runs 21 frames earlier, so FRIDAY JUNE 12 is
  whole from the first frame of the room.
- **captions at hard cuts:** the previous sentence's last caption sat on the NEW room for 3–4 frames after every hard cut (and my first
  fix put the new caption on the last frame of the OLD room: the new picture is first drawn on window start + 1) → a caption boundary
  that falls within 8 frames after a hard cut is moved onto the first frame of the new picture (181, 424, 803, 1203, 1415, 1659, 1876);
  glides inside one room (573, 1022) are left alone. Checked on the rendered chunk: 180 = old room + old caption, 181 = new room + new caption.
- **now 1203–1262, the December 17 opening shot (found by the sweep of rendered chunk 1200):** at fov 34 the opening framing sat high on
  the date face, and the carriage (the FORTUNE drum's BILLION plate, the rocket's base, the DEC drum) lay behind "On December 17," and
  the first frames of "Bloomberg had him at about $946 billion." → the two opening shots are wider and lower (fov 40, pos y 5.81 / 5.79,
  target y 5.45 / 5.43): the date face is still whole at the top and the carriage's plates ride above the caption for the whole phrase.
  Seven stills (1204 … 1280); camjerk 0 abrupt at limit 7 (max 6.6), no new fast move, camflow unchanged. Chunk 1200 re-rendered.

## The final render's sweep (2026-12-18)
- Nine chunks, each swept on its decoded frames as it finished: flash CLEAN in all (worst 23.3 at the 1202→1203 cut); every tabflicker
  and popscan flag looked at in consecutive frames (designed cuts and moving parts). popscan refused on its own slide canary for four
  chunks; those were judged on flash, tabflicker, a 12-frame contact sheet and strips.
- **Seam 959/960, the gauge room's brass:** fresh stills vs the master showed frame 900 standing out (15.8, under the limit): the
  gauge's pedestal and the plinth base were 16–17 levels brighter in the chunk rendered after the records room than in a cold render,
  so they stepped darker in one frame at the next chunk's start. Cause: the records room's environment fix changed two SHARED brass
  materials. Fixed (the change now ends with that room), chunk 720 re-rendered: 959 → 960 is 113.1 → 113.4 (was 130.0 → 113.4);
  frames 720–802 match the old chunk (≤ 0.8). `scratchpad/seamstep.py` on all seams: CLEAN.
- Master: 2098 frames, 69.93 s, −19.6 LUFS, peak −4.4 dBFS; the master's frames are the swept chunks' frames (md5 on five frames);
  25 fresh stills vs the master: worst tile 4.7, 0 frames differ.
- Accepted: the last ~0.7 s of "a pile of cash." passes over the pale certificate pile during the move up to the machine (the phrase is
  on dark for its first 0.9 s; white on ~120 grey, readable); a faint glass highlight on the Tesla dial changes shape at 959/960
  (3 tiles, 8 levels); the price tag flips in five frames on "price" (the designed snap).
- Font check (texcheck.mjs) on the final code: the canary was reported and all 17 scenes inside the film (frames 40 … 2050) drew their
  canvas print with the fonts loaded. The tool's default list then ran past this film's end (2150) and stopped before its verdict
  line; the tool now leaves out frames past the film's length.
