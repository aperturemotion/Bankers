# V45 UPGRADE ROUND (v1 → final) — brief for the six upgrade builders

V45 "The First Trillionaire Isn't One Anymore" (Bankers 3-D World, 1080×1920, 30 fps, 2098 f) is BUILT: ten stations by six builders are integrated
in the real project `/home/user/bankers/Bankers/Videos/Video 45 — First Trillionaire` (REAL). Version 1 is being reviewed. Timur's instruction:
"check the first version fully, and implement any specific changes needed to make the video even more detailed, eyecatching and just better …
check for every mistake, for any glitches that I've told you before, for any shaky movement". You own ONE room's upgrade (your letter below).
You have about 80 minutes. Quality over quantity: fix every listed defect, then make the room visibly richer.

## Read first (binding)
- `/home/user/bankers/Bankers/CLAUDE.md`, section `## ★★★★★★★ 2026-12-18 — BACK TO THE 3-D WORLD STYLE, MAXED OUT` (§1 rules in force, §2 the max-out
  standard, item 8 = the glitch list this round must clear), and rule 22 "THE DETAIL STANDARD" further down (grep "22\. ").
- `REAL/scratchpad/BUILD45.md` — the build brief (hard rules, engine, shared parts, your station's story beats and word frames). Its hard rules all
  still apply: no people or likeness, no logos, no floating 2-D text, no "·", figures only from `REAL/FACTCHECK.md`, nothing coplanar (≥ 5 mm), no
  one-frame pops, new Matrix4 per render for re-posed instances, constant lighting, canvas print only through `canvasTex`, timings only through
  `wAt()/wEndAt()`, sound subtle and tied to a visible action (no ping, bell tone, click/tick trains, camera whooshes or ambience).

## How you work
1. Your mirror is `/home/user/mirrors45/<LETTER>`. FIRST sync it from REAL (the integrator edited files after your predecessor's hand-over):
   `rsync -a --delete "REAL/src/" src/ && rsync -a "REAL/public/" public/ && rsync -a "REAL/scratchpad/" scratchpad/`
   Then work ONLY in the mirror and ONLY in your own files (your prefix `<letter>45_*` and your `st_*.tsx`). Never edit shared files (`kit.tsx`,
   `mx.tsx`, `Main.tsx`, `p45_*`, `stations.tsx`, `windows.ts`, `take.ts`, `SfxLayer.tsx`) — if you need something from them, wrap it in your own file
   and say so in the report. Never write into REAL. The integrator copies your files back.
2. Stills are EXPENSIVE (≈ 60–120 s each; a film render is running on the same 4 CPUs). Use ONLY the queue wrapper, batch frames per call:
   `cd /home/user/mirrors45/<LETTER> && STILL_OUT=out/u PORT_STILL=<your port> /home/user/mirrors45/stq.sh --scale 0.4 <f1> <f2> …`
   (use `--scale 1` for at most 3 final hero stills). Budget ≈ 30 stills in total (A: 45). The tool sometimes stops after the first frame of a
   batch (a font-gate timeout): re-run only the missing frames. Never run `rm -rf /tmp/remotion-webpack-bundle-*` (other jobs' bundles live there),
   never kill processes you did not start.
3. Version 1's frames: REAL is dumping every 2nd film frame at 540×960 into `REAL/out/c15/f_<5-digit frame>.jpg` (frames 0–239 first, then onward;
   the whole film takes ≈ 1.5–2 h, so later windows arrive later). Use them — free — to review v1's motion (a strip of consecutive frames of your
   showpiece: jitter, teleports, linear starts/stops, a part passing through another) and composition. Your predecessor's stills are in your
   mirror's `out/` (e.g. `out/s`, `out/full`). Look at pictures before you change code: Read the image files.
4. Checks before you report: `npx tsc --noEmit -p .` clean; `bash scratchpad/camdump.sh` then `python3 scratchpad/camjerk.py out/cam_s.json 7`
   (0 abrupt changes in YOUR window; max ≤ 7 px/f²) if you touched any shot; the window's first and last shots unchanged in kind (hard cut in from a
   settled framing, hard cut out from a settled framing, unless the brief says the room is continuous); stills of every changed thing at its
   settled frame and of each changed animation on ≥ 3 frames (wind-up / action / settle).
5. Report (your final message, plain text): (a) each defect → what you changed, file by file; (b) the upgrades you added and where they show
   (frame numbers); (c) every file changed or added (and any new `public/sfx/*.wav` with its sound name, length in frames and what it is tied to —
   the integrator adds it to the level tables); (d) camjerk result; (e) paths of your final stills; (f) anything you could not do and why.
   Report honestly: a defect you did not fix must be listed as not fixed.

## What "upgrade" means (for every room, on top of its defect list)
- A FOREGROUND element near the lens, the hero, and a detailed background into fog — in every settled framing (depth, not "boxes in blue fog").
- One saturated or lit focal object; warm practicals small; the hero's edges catching a rim light.
- The showpiece is multi-stage (wind-up → action → overshoot → settle) with secondary motion, and nothing is a still life when it rests.
- Hero objects to close-up quality: bevels, fasteners, seams, engraved legends, wear; print ≥ 2048 px where the camera nears; curves ≥ 48 segments.
- Every figure the voice names lands ON its word (within 0–2 frames after the word's first frame, never before), cap height ≥ 96 px in the settled
  framing (1080×1920), fully inside its border, above y ≈ 1350 (the caption sits at y ≈ 1500, the logo watermark at y ≈ 1745).
- The camera is one smooth glide: no pull-out followed by a push back in, no stop-and-go, settled (≤ ~3 px/f) at least 6 frames before a key
  figure lands on it, never perfectly still for long (a slow drift), nothing important cut by the frame edge.
- Do NOT add risk: no new transparent layers that sort against each other, nothing coplanar, no per-frame random flicker, no light whose
  intensity follows the camera. Performance matters (each frame takes seconds in software GL): no new shadow-casting lights, keep added meshes
  instanced or modest (a few thousand triangles of dressing, not hundreds of thousands).

## Room notes from the integrator's review of v1 (defects first, then upgrade ideas — improve on the ideas)

### A — hook (0–180), now (1202–1414), line (1875–2098): `a45_*`, `st_hook.tsx`, `st_now.tsx`, `st_line.tsx` — port 5931
The integrator raised the `$1,000,000,000,000` plaque and the headline prism by 0.5 m (a45_geo plaqueY 6.85, prismY 7.26), re-cut the lattice and
rules, re-aimed the hook/now/line cameras, enlarged the drum digits and added `monthDim` to Carriage45 — keep those.
Defects: (1) HOOK: during the hang ("Six months later", 127–157) the engine plume / rocket crosses the month drum plate so JUN reads "J▮N" — the
month drum and every month it shows must be whole and unobstructed while it rolls JUN → DEC (move the drum clear, or shorten the dying plume).
(2) HOOK: the key lettering (FIRST TRILLIONAIRE plate, the plaque) is ≈ 4.7 % cap height in the settled framing — bring it to ≥ 5 % (96 px).
(3) LINE: around 1880 the PRICE tag hangs edge-on and pokes into the caption/watermark zone before its cue — until it swings on "price" it must
either hang naturally as a visible, readable-as-a-tag part of the rocket above y ≈ 1350, or be out of sight; no sliver under the caption.
(4) Re-check NOW: 946 and `$54 BILLION SHORT` land on 1282 / 1363, whole, above the caption.
Upgrades: THE HOOK IS RE-JUDGED COLD — frame 0 must make a stranger wait for the crossing. Ideas: the LINE's light tube and the plaque react to
the approach (a proximity glow that builds as the pointer nears, then the flare); visible strain in the mechanism (pawl ticking over ratchet
teeth, pinion spinning, guide rollers, a few sparks or exhaust haze lit warm by the engine against the blue hall, the rack shuddering a hair);
scale numerals sliding past near the lens as a foreground; on the crossing a richer release (confetti burst from both sides, the plate's spring
quiver, the hall's sconces answering once); on "he isn't one." the drop has real weight (ratchet bounce, dust shaken off the beam, the line dying
tube by tube rather than one fade). NOW: the caliper's jaws and vernier engraved to close-up quality; the drum wheels' carry ripple. LINE: the
final pull-back must be a beautiful wide of the hall (arched windows, balcony, chandeliers or lamp clusters, floor inlay, light shaft with motes),
the plaque catching light on "a trillion dollars.", the tag's swing on "price" with string and a damped settle. Nothing new after 1990.

### B — day (180–423): `b45_*`, `st_day.tsx` — port 5932
Defects: (1) in the final board framing the bell and its clockwork sit dark at the foot of the frame under the caption — light them (rim / a
small practical, constant) or reframe so the foot of the frame is not a dark mass. (2) The second `$1.1 TRILLION` row lands at 369, 7 f after
the word (362): BOTH figure rows finish on 362–364. (3) The flap sound runs almost continuously 195–371: keep one short run for each row the
voice lands on and drop the rest (each cue from the first moving flap to the last). (4) The small plates (rail plate FIRST TRADE $150 / CLOSE
$160.95, the crest) are under the 96-px rule — they are secondary, but make them cleanly legible at the settled framing or larger. (5) Check the
crest reads NET WORTH OF ELON MUSK / JUNE 12, 2026 with no stray marks (the integrator removed two diamonds that read as "·", texture key
`b45_crest4`).
Upgrades: the strike is the showpiece — make the wind-up visible (cam lobe lifting the hammer against its spring), the hit (bell swing, a ring of
dust jumping off the yoke, the hammer rebound), and the release (ticker-tape burst through the key light, slips landing ON surfaces). When each
figure row lands give the row a physical answer (row lamps or a brass indicator lighting warm, a last flap flutter). Depth: a rostrum rail or lamp
near the lens, the hall behind the board (balconies, a clock, windows) into fog. The `$1.1 TRILLION` rows stay the biggest thing in the last framing.

### C — top (423–573) + slide (573–802): `c45_*`, `st_top.tsx`, `st_slide.tsx` — port 5933
Defects: (1) "former" (665): the camera is still arriving and the stamped card is held too briefly — be settled ≥ 6 f before 665 and hold the
stamped TRILLIONAIRE / (FORMER) card settled for ≥ 25 f before leaving. (2) The wall behind the card is plain panelling — dress it (ledger shelves,
a framed print, a lamp) so the framing has a background. (3) The last frames of the push into the chart paper (≈ 785–801) show the paper texture
upscaled ≈ 1.3× (soft): at the last frame the paper print must still be ≥ 1 texel per screen pixel (larger canvas, or a tiled fine grid/grain).
(4) Check PEAK $1.45 TRILLION lands on 520 and BELOW $700 BILLION on 763, both ≥ 96 px caps, above the caption.
Upgrades: the recorder as a jewel — wet ink sheen that dries, the pen arm's quiver on each turn, the take-up roll growing as the feed roll thins,
knurled knobs and glass with a fixed reflection streak, the drag pointer left behind at the peak; the stamp press with real squash, rebound and a
slightly uneven print; a foreground object near the lens in each framing (ink bottle, loupe, lamp shade edge), dust motes in the key beam.

### D — swings (802–1022) + dec4 (1022–1202): `d45_*`, `st_swings.tsx`, `st_dec4.tsx` — port 5934
Defects: (1) the TOTAL FORTUNE needle rests over the `$1 TRILLION` lettering, and the scale needles over SHARE PRICE — lay the dials out so no
settled needle position covers lettering. (2) The SPACEX / TESLA name plates fall under the caption in the October and "both stocks fell"
framings — raise the plates or reframe so they read above y ≈ 1350. (3) The camera pulls out and then pushes slowly back in: make it one
direction (rule: a pull-out is never followed by a dive back in). (4) `MORE THAN $36 BILLION` lands at 1126 while the camera is still arriving
(≈ 20 px/f): arrive first — settled ≥ 6 f before 1126. (5) The drop leaf's rebound flashes near-white around 1131 (specular blow-out): tame it
(roughness / angle / no hot spot). (6) Check OCT 5 / 6 / 7, the 1 2 3 DAYS tally (1000), TRILLIONAIRE AGAIN (968–981), ABOUT −5 % / ABOUT −3 %.
Upgrades: every needle move is spring + wobble with the platforms dipping and loose sheets trembling; the candle as a jewel (wax drips running and
freezing, the flame's warm pool on the brass, the rider following the wax, a smoke wisp on "day."); desk dressing near the lens (inkwell, pen tray,
lamp shade edge) and a real office behind (bookcase, blue windows, a clock with a moving hand) into fog.

### E — lesson (1414–1658): `e45_*`, `st_lesson.tsx` — port 5935
Defects: (1) after the FORTUNE register rolls from $1,100,000,000,000 to $946,000,000,000 a dark empty cell is left of the `$` — no hole: a
blank engraved shutter closes that window, or the `$` sits against the first digit. (2) Part 2's machine face reads flat with a weak foreground
— model the face (bezel, screws, engraved legends, side light) and put something near the lens (the crank handle, a glass dome edge, an oil can,
a loupe). (3) The glass over the gear train shows no reflection — give it one believable fixed streak (not view-dependent flicker). (4) In part 1
the pile reads small — frame closer / build it taller so the flip wave fills the frame on "isn't" (1445). (5) The glide to the machine peaks at
44 px/f — keep it one smooth move (≤ ~40 px/f if you can without stop-and-go).
Upgrades: the flip wave with a few loose certificates lifting and settling ON the pile; the gear train richer and correct (more meshing gears,
a visible carry ripple wheel by wheel with tiny overshoots), the SHARES locking pin's snap and the UNCHANGED tab catching light, a small lamp over
the FORTUNE register so it is the lit focal point; counting-room background (ledger shelves, a safe door, brass rails) into fog.

### F — fair (1658–1875): `f45_*`, `st_fair.tsx` — port 5936
Defects: (1) in the final wide the names and plinth figures are 20–27 px tall — every name and figure the voice says (BEZOS $368 BILLION,
ZUCKERBERG $248 BILLION, PAGE $241 BILLION, MUSK $946 BILLION, $857 BILLION TOGETHER, $89 BILLION MORE) must read at the framing in which it is
spoken (names ≥ ~60 px caps, the two result boards ≥ 96 px) — bigger plates on the plinth fronts / hanging boards, or a closer staged camera
that travels along the row and ends on the two boards with both columns in frame. (2) The camera is almost still 1798–1875: keep a slow drift.
(3) Pendant globes are cut by the top edge around 1790–1800 — whole or out. (4) Around 1690–1705 the caption sits over a plinth edge with print —
keep print above y ≈ 1350. (5) Ten sound cues inside 100 frames: thin to the 4–5 that carry the action, each synced first-to-last frame.
Upgrades: the gantry stacking with chain swing and a settle of each block, the lifts' brass doors and a puff of dust on landing, the rule's
engraving to close-up quality, a foreground rail or lamp near the lens, the hall's far end into fog; the moment "put together" must show the
stacked three stopping visibly short of his column (the gap carried by the `$89 BILLION MORE` board), landing on 1858.
