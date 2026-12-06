# V42 "Huang Minute" v13 vs the five reference reels: picture-editor review (2026-12-06)

Film: `delivered/Bankers_HuangMinute_2026-12-06_v13_preview.mp4` (1080×1920, 30 fps, f0–1769; BANKER$ close from f1680).
References: `ref2/R1–R5.mp4`. Frame numbers on both sides are 0-based decode order. "W" and "H" are the frame's own width and height.

**Method.** I decoded all six films. Each frame went to a 96×54 (or 54×96) grey raw file and to a 180-px JPEG. Key frames were also taken at full size.
- Per frame I measured the mean-absolute difference to the previous frame (luma 0–255). A frame counts as "identical" when this is < 0.35.
- Negatives were found by testing each frame against the inverse of its neighbour. Flat white/black frames are mean > 235 or < 12 with std < 5.
- Card share counts frames where ≥ 55 % of pixels are a flat, smooth ground.
- A cut is a jump with d > 20 that is also > 3× the local median. Negative frames and ≤ 2-f flats are left out of the cut count.
- Type and figure sizes were measured on full-size frames: ink bounding boxes, cap heights from single letters, and stem widths at half height.
- Our shot list was rebuilt from `Main11.tsx` and our type sizes read from `r11.tsx`. Then I checked them on the frames.
- Evidence sheets are in `review13/sh/`, listed at the end.

The Bankers constraints were not counted as faults: 9:16, blue for red, watermark, BANKER$ close, real footage only, no credits, no shake, no "·".

---

## Rhythm statistics, all six films (same detector on all)

| film | dur (s) | full-frame changes /10 s | picture segments /10 s | segment median (Q1–Q3) s | max s | seg CV | unique images /s (median) | ½-s windows stepped (≤18 img/s) | flat-card share | calm 2-s windows (0 cuts) | burst 2-s windows (≥8 cuts) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **OUR v13** | 56.0 | 23.6 | 17.1 | 0.50 (0.10–0.93) | 2.50 | **0.93** | **29** | **13 %** | **23 %** | **3 %** | **3 %** |
| R1 | 58.1 | 36.1 | 20.3 | 0.17 (0.07–0.52) | † | 1.76 | 13 | 75 % | 44 % | 10 % | 17 % |
| R2 | 78.2 | 19.4 | 18.5 | 0.17 (0.07–0.63) | † | 1.49 | 13 | 84 % | 44 % | 15 % | 12 % |
| R3 | 61.7 | 15.9 | 15.1 | 0.53 (0.27–0.77) | † | 1.30 | 23 | 22 % | 28 % | 10 % | 0 % |
| R4 | 49.6 | 36.9 | 34.3 | 0.10 (0.07–0.30) | 2.54 | 1.46 | 13 | 86 % | 37 % | 4 % | 45 % |
| R5 | 56.5 | 15.2 | 11.0 | 0.75 (0.51–1.04) | 5.33 | 1.05 | 21 | 19 % | 30 % | 17 % | 3 % |

**† Longest holds.** The detector merges some card-to-card changes, so these were checked by eye instead:
- R2: one interview set-up for ~5.6 s (f0–~168), with words changing over it.
- R5: one talking-head shot of 5.3 s (f365–493).
- R3: 2.6 s (f1069–1146).
- R4: 2.5 s (f745–821).
- R1: frozen holds up to 1.5 s.
- Ours: the longest shot is the white WORST card, f960–1031 (71 f = 2.4 s).

**Our designed shot list** (from `Main11.tsx`, close excluded): 93 shots; frames min 2, Q1 4, median 15, Q3 28, max 71; CV 0.83. It is bimodal:
- 29 shots of 3–4 f, all montage links;
- 46 shots of 15–56 f;
- only 5 shots of 5–9 f.

62 of the 93 shot starts sit exactly on a word-onset frame (offset 0). Every non-montage cut is perfectly synced.

**Reading the table.** The reels fall into two families.
- **R1/R2/R4 are "stepped" reels.** The whole picture runs at ~13 images/s, footage included. They are card-heavy (37–44 %) and very bursty.
- **R3/R5 are "documentary" reels.** Footage runs at full rate, there are fewer cards (28–30 %), and the long calm windows are calm.
- **Our film belongs to neither family.** It runs at full rate everywhere (29 images/s, like R3/R5). It has fewer cards than any reel (23 %). It has almost no calm windows (3 %) and almost no bursts (3 %). It is evenly busy from start to end, and its cut lengths are the most regular of the six (CV 0.93 vs 1.05–1.76).

---

## Ranked differences (most damaging to the likeness first)

### 1. The motion texture of the whole picture: our film is smooth where three references step, and steps where the other two are smooth
- **(a) References.**
  - **R1, R2 and R4 step the WHOLE picture on 2-2-3 (".=.=.=="), footage included.**
    - R2 f0–90: the interview footage holds every other frame (`==.=.=.==.=.=.==…`).
    - R4 f1200–1260 and R1 f530–600 show the same; R4's framed clip at f716–830 runs at 12.9 images/s.
    - Median 13 unique images/s across each reel; 75 / 84 / 86 % of half-second windows are stepped; 73–96 % of non-card windows are stepped.
    - R1's CRT room (f445–478, ~25 fps) is the exception.
  - **R3 and R5 run at full rate.** Their footage plays at 23–24 fps. Their graphic moves change every frame, not on twos:
    - R3 CRASHED f404–419: the word's width goes 870, 806, 774, 754, 738, 724, 712, 702, 692, 686, 678, 670, 666, 662, 656, 652 px, a new value every frame.
    - R3 SHUT DOWN f585–603 grows 288 → 612 px, a new value every frame.
    - R3's red-card zoom-out (f54–89) and R5's CUDA badge (f304–320) also move every frame.
  - **Stills are either dead still or stepped.**
    - R5 f166–184: 19 identical frames.
    - R4 montage f912–943: each link is frozen.
    - R1/R2 still moves step on twos.
- **(b) Ours.** Median 29 unique images/s; 82 % of windows full-rate; 95 % of non-card windows full-rate.
  - Every still gets a linear push every frame. The Jensen B/W stills (f193–260), p_lecture (f406–434) and the blue stills (f1031–1133) all change on every frame.
  - Every montage link zooms 6→16 % at 30 fps (f109–129).
  - All graphics, including the R3/R5 copies, step on the fixed on2s grid:
    - FELL f886–899: width 856, 860, 746, 748, 690, 690, 692, 658, 658, 650… px.
    - DID. f1387–1404: 276, 276, 288, 288, 317, 317, 317, 386, 386, 438, 438, 488, 488, 488, 550, 550, 572, 572 px.
    - The counter's footage runs at 30 images/s (f1070–1100), while R2's whole counter shot runs at 12.9.
  - The result is a hybrid: 30-fps footage under 13-fps graphics, which no reference does.
- **(c) Fix (strict).** Give every section one cadence family.
  - **R1/R2/R4-derived stretches** (sentence cards, sandwich, typing, typewriter, floats, framed clip, counter, frame-grow, mixed-scale stacks, the montage):
    - Posterize the ENTIRE composite (footage, stills, type, moves) to the 2-2-3 grid: 11–15 unique images/s in every 1-s window.
    - Only cuts and 1-f events (negatives, flashes, white boxes) may land off the grid.
    - Keep R1's irregularity: about 1 window in 4 may hold a 4–6-f freeze or a run at the footage's own rate, as R1's CRT room does.
  - **R3/R5-derived stretches** (captions over footage, Bebas slams, the tile reveal, the footage-filled word, the white build cards):
    - Footage at its own rate.
    - Graphic moves get a new value every frame (no on2s).
    - Stills are either frozen (0 px move) or move ≤ 3 % across the whole shot.
  - **Never** a continuous per-frame push on a still inside a stepped stretch.
  - **Film-wide target:** stepped windows 55–85 %, full-rate 15–40 %, frozen holds ≥ ⅓ s at 1–2 per 10 s.

### 2. Lines of three or more words are set at hero size, 2–3× the reference measure
- **(a) References.** Running sentence type is small, with a lot of empty space around it.
  - R1: "The models are converging" (f270) cap 34 px = **2.7 % W**, line 43 % W; "Anthropic just filed to" (f940) cap 38 px = 3.0 % W, line 31 % W; "Being chosen becomes the" (f1390) 2.7 % W, line 48 % W; "The one" (f1110) 2.2 % W.
  - R2 "Instead he recorded a" (f1164) about 2.9 % W, line 40 % W.
  - R4: "His Company / couldn't fire him" (f170) about 4.7 % W, lines 34–39 % W; "WALK UNLESS HE'S" (f380) 2.5 % W.
  - R3/R5 captions: 26 px = 2.7 % W. White build cards: 2.5–3.9 % W (R3 f180/1830, R5 f1300).
  - Only 1–2-word hero words go big: "Distribution" 5.9 % W, "And people" 12.3 %, "single day" 15 %, "Stop hiding" 18.8 %.
- **(b) Ours.** Inter Tight cap = 0.727 em. Our captions were translated by WIDTH (cap 38 px = 3.5 % W at f10/300/1620), but our sentence lines were translated by HEIGHT. The lines are therefore 2.4× the captions; in the reels, lines and captions are the same size.
  - "in one month." 124 px → cap 90 px = **8.3 % W** (f693–731).
  - "sitting in a / bank account." 112 px → 7.5 % W (f1214–1256).
  - "He still holds / almost all / of his shares.": three lines at 104 px → 7.0 % W, over his torso (f1256–1330).
  - "He fell out of" 7.0 % W (f1405–1442); "Forbes / had him at" 8.0 % W (f559–580).
  - "On the 30th of October," 6.5 % W, line **83 % W** (f395).
  - "By the first of December," 5.7 % W, line 72 % W (f555).
- **(c) Fix (strict).**
  - A line of ≥ 3 words: cap 2.6–4.5 % W (28–48 px; Inter Tight 40–66 px), line ≤ 55 % W, at most 2 lines.
  - A hero of 1–2 words: cap 6–20 % W, with any small neighbours 3–6× smaller on the same baseline.
  - At most one hero per card.
  - Captions stay as they are (3.5 % W).

### 3. Too little flat card; the sentence type lives on footage instead of on cards
- **(a) References.** Flat-card share (≥ 55 % flat ground): R1 44 %, R2 44 %, R4 37 %, R5 30 %, R3 28 %.
  - The multi-word sentences of R1/R2/R4 sit on flat black #030303 or paper #FAFAFA: R1 f270, 940, 1060, 1390; R2 f492, 1164, 1260, 1790; R4 f170, 380, 600.
  - Over footage there are only 1–4-word caps captions (R3/R5) or a single hero word.
- **(b) Ours.** Flat-card share is 23 %, below every reference.
  - By the source, about 835 of 1680 frames (~50 %) carry hero-size non-caption type over footage, for example f109–139, 205–238, 434–513, 580–680, 693–864, 903–933, 1070–1133, 1214–1374, 1530–1605, 1644–1680.
  - Most of that footage is busy: the clock dial under "every minute." (f125), the vault under "bank account." (f1250), the MGX board under the floats (f1330–1374).
- **(c) Fix (strict).**
  - Flat-card share 35–45 % in the R1/R2/R4 stretches.
  - Every sentence of ≥ 3 words goes on a flat black, paper or blue card.
  - Footage carries at most a 1–4-word caps caption (low centre) or one hero word.
  - Never more than one hero word over footage at a time.

### 4. Nine giant figures: seven are the same device, all at 800 weight
- **(a) References.** 1–3 figure moments per reel, each a different device:
  - R1: the $600 sandwich, plus a small "$600 billion" later.
  - R2: the 75000 counter (f1353–1440) and the 2491→12060 counter (f1842–1866).
  - R3: $100 MILLION (f1–36).
  - R4: none.
  - R5: 2012, footage-filled (f768–780).

  Their weights are 400–600, never 800. Stem ÷ digit height: R1 $600 0.14 with visible gaps between the digits; R3 $100 0.16; R2 10696 is regular weight and see-through.
- **(b) Ours.** Nine figure moments. Seven are the same picture: a white Inter Tight 800 numeral 55–70 % W, centred at 43–47 % H, soft shadow, over footage, unit below.
  - $177 f434–513, $133 f580–636, $44 f647–680, $1.5 f731–796, $61 f796–864, 25% f903–933, $1.26 f1070–1133, $133 f1530–1605.
  - About 28 % of the runtime (31 % with the hook) has a giant numeral on screen.
  - Stem ÷ height 0.24–0.26; the digits touch.
  - The `Stack` device is used three times, which breaks RULES L9.
- **(c) Fix (strict).**
  - At most 3 figure moments per film: the hook, plus 1–2, each from a different device.
  - Figures in Inter Tight 500–600 (stem ÷ cap 0.13–0.18), tracking −0.02…−0.04 em, digits not touching.
  - Every other number becomes words at running size inside a sentence card or a caption ("$61 MILLION AN HOUR.").

### 5. The hook sandwich: wrong weight, one tilted note instead of a fan, and it does not fill the frame
- **(a) R1, f0–50.**
  - "$600" is ~500 weight (stems 40–44 px on ~290-px digits) with gaps between the digits. Its ink starts at the frame's top edge (rows 0–331 of 720).
  - The bills are a horizontal FAN of 3 notes, ~75 % W. They cover the lower ~45 % of "$600" and the top of BILLION.
  - BILLION is ~500-weight caps reaching 97 % H (rows 560–697).
  - The composition fills the frame from edge to edge (sheets `c_sand.jpg`, `c_weight.jpg`).
- **(b) Ours, f53–108.**
  - "$1" and "MILLION" are 800 with touching letters.
  - One note, rotated −4°, overlaps only the bottom ~15 % of "$1" and none of MILLION.
  - The whole group sits at 16–65 % H; f1250–1920 is empty grey vignette.
- **(c) Fix (strict).**
  - Figure and unit in Inter Tight 500, −0.03 em.
  - 2–3 notes fanned (each offset 3–8 px / 2–5°), spanning ≥ 80 % W.
  - The notes cover 35–50 % of the figure's glyph height and 15–30 % of the unit's.
  - The group spans ≥ 65 % of H, centred at 50 % H.
  - Keep the per-letter fade, the 1-f +4 % steps and the −10 % ease-out (these match).

### 6. Inserted pictures are 2–4× too big
- **(a) References.**
  - Inline clip in a sentence: R1 f281–311, 38 % W.
  - Framed clip on a coloured ground: R4 f716–828, 59 % W (catalogue 44–66 %).
  - Floating logos: R1 f200–239, 8–10 % W, on a light flat card.
  - Photos stuck over the letters: R4 f620–640 "irreplaceable" and R4 typewriter f478–508, 8–13 % W.
- **(b) Ours.**
  - Typing-card clip 900 px = 83 % W (f366–406).
  - Typewriter clip 940 px = 87 % W (f520–559).
  - Forbes inline clip 880 px = 81 % W (f559–580).
  - Framed clip on blue 900 px = 83 % W (f1405–1442).
  - Floats 400–420 px = 37–39 % W over busy footage (f1330–1374).
  - TOP 10 photos 420 px = 39 % W, not on the letters (f1442–1476).
- **(c) Fix (strict).**
  - Inline clip 36–45 % W.
  - Framed clip 44–66 % W.
  - Floats 8–25 % W, on a flat card.
  - Stuck-on photos 8–15 % W, overlapping the letters of the hero word by 20–50 % of their area.

### 7. Six art-montage bursts where every reference has at most one, and our links are too long and move
- **(a) References.** One montage per reel:
  - R4 f884–990: ~34 links. Link lengths 2, 2, 3, 2, 2, 3, 2, 2, 2, 3, 2, 2, 3, 2, 2, 3, 4, 5, 2, 2, 3…; mode 2 f.
  - R2 f626–659: 16 links, with the same image set as R4 (R2 f626–657 ≡ R4 f912–943).
  - R1 f741–781: 12 links.
  - R3 and R5 have none.

  Each link is frozen (`|=|=|==` pattern). The words on top are small.
- **(b) Ours.** Six chains: f109–129 (6 links), 315–331 (5), 693–731 (8), 886–903 (5), 1214–1256 (6), 1644–1655 (4).
  - Links last 3–5 f (mean 3.4; the money chain is 5, 4, 4, 4, 3).
  - Every link zooms 6→16 % at 30 fps.
  - A hero line or slam sits on top: "every minute.", FELL, "sitting in a bank account.", "lose".
- **(c) Fix (strict).**
  - One montage per film, 25–40 links over 3–4 s.
  - Link lengths drawn from {2: 60 %, 3: 30 %, 4–5: 10 %}; each link frozen, or one 1-step scale jump.
  - Words on top at running size (cap ≤ 4.5 % W), pre-laid.
  - Replace the other five chains with 2–4 hard cuts between MOVING shots under the held words.

### 8. The subject never speaks on video, and there is no breather hold
- **(a) References.** Four of five reels show their subject talking on video for roughly 25–40 % of the runtime:
  - R2: Drew f0–~250 and f756–800.
  - R3: Elon f720–900 and f950–1280.
  - R4: Altman f0–45, f700–830 (framed), f840–890 and f1200–1240.
  - R5: Jensen f136–260, f365–493 and f700–760.

  R2 and R5 each hold ONE shot for 5.3–5.6 s (R2 f0–168, R5 f365–493) while the captions swap over it. That is the breather.
- **(b) Ours.**
  - Jensen appears full-frame only as stills (p_*.jpg, pushed, mostly B/W): f193–238, 406–434, 1256–1330, 1507–1538, 1605–1644, about 13 % of the runtime.
  - The moving clips of him (hv_a, sh_c, sh_g, sh_a) are used only as insets.
  - The longest shot is 2.4 s, and it is a white card (f960–1031).
- **(c) Fix (strict).**
  - ≥ 20 % of the runtime on moving footage of the subject, full-frame.
  - At least one uninterrupted 3.5–5.5-s shot of him with 1–3-word captions swapping (median hold 15 f).
  - Stills of the subject ≤ 10 % of the runtime, frozen or stepped.

### 9. Too even: no bursts, no calm, and cuts machine-synced to the onset
- **(a) References.** 2-s windows with zero cuts: R1 10 %, R2 15 %, R3 10 %, R4 4 %, R5 17 %. Windows with ≥ 8 cuts: R1 17 %, R2 12 %, R4 45 %. Segment CV 1.05–1.76. Examples:
  - Bursts: R1 f300–360 (12 changes in 2 s, the headline cycling) and R2 f240–300 (14 changes) and f600–720 (12–14 per 2 s, the montage).
  - Calms: R2 f1500–1800 (0–2 changes per 2 s for ~10 s) and R5 f365–493.
- **(b) Ours.** Calm windows 3 %, bursts 3 %, segment CV 0.93 (designed 0.83), and the cuts-per-2-s profile is flat (1–7 almost everywhere, one 9). 62/93 cuts land exactly on the onset frame. Montage links are a fixed 3/4 f.
- **(c) Fix (strict).**
  - Per minute: ≥ 2 bursts of ≥ 8 picture changes in 2 s, which stepped word-on cards and montage links can supply; and ≥ 3 calm 2-s windows with no cut.
  - Segment CV ≥ 1.2.
  - Offset each cut from the onset by −3…+1 f, roughly 40 % at 0, 25 % −1, 15 % −2, 10 % −3, 10 % +1. This follows the catalogue's A1 claim; I could not re-measure it without word timings for the reels.
  - Never two consecutive montage links of the same length more than three times in a row.

### 10. Too processed: little natural colour, and B/W/blue spread through the whole film
- **(a) References.** Share of non-card frames in natural multi-hue colour: R1 61 %, R2 55 %, R3 67 %, R4 54 %, R5 65 %. R1 has ONE red section (f1268–1357) and one B/W stretch; R3/R5 have no house grade.
- **(b) Ours.** 29 % natural colour. B/W or near-achromatic is 42 % (this includes the dark GPU product footage, which is achromatic in itself) (B/W on Jensen in five places: f193–238, 665–693, 756–796, 1256–1330, 1631–1644). Blue duotone: f257–281, 903–933, 1031–1156 and 1655–1680, plus about half the montage links. Threshold, invert and cyan appear on the other links.
- **(c) Fix (strict).**
  - ≥ 55 % of non-card frames in the footage's own colour.
  - One contiguous B/W stretch ≤ 6 % of the runtime (≤ 3.5 s) and one blue-duotone stretch ≤ 6 %.
  - No tint on isolated shots outside those two.

### 11. Typing card and typewriter do not look like R1 and R4
- **(a) References.**
  - **R1 f243–279:** one line, centred at 50 % H, 43 % W, cap 2.7 % W. The glow hugs the line. No picture on the card. The finished line holds alone ~12 f (f267–279), then a flash.
  - **R4 f475–509:** two lines, cap ~7 % W (~90 px of 720), ink rows 200–465. The pale echo (3.3×, two lines) fills the WHOLE frame from top to bottom. Two small photos (~10 % W) are stuck over the letters. Black bar cursor.
- **(b) Ours.**
  - **Typing card f353–406:** one line at 33 % H, 83 % W, cap 6.5 % W. A fixed full-frame radial ground (the text's own glow is 18 px). An 83 %-W clip below.
  - **Typewriter f513–559:** one line at 29 % H, cap 5.7 % W (not too big here). The echo band covers only 14 % of H. An 87 %-W clip below. A blue cursor.
- **(c) Fix (strict).**
  - Typing: text alone at 48–52 % H, cap 2.6–3.2 % W, glow ellipse = line box + 40 %, end hold ≥ 10 f, no clip.
  - Typewriter: 2 lines at 45–50 % H, cap 6–8 % W; echo 3.3× covering ≥ 80 % of H; 1–2 photos 8–15 % W over the letters; ink cursor.

### 12. R3 slam timing copied on twos and with too much blur, set over busy backgrounds
- **(a) R3.**
  - CRASHED f404–419: blur on ONE frame only (f404); 1.33 → 1.0 every frame over 15 f; on a single held, washed-out picture.
  - SHUT DOWN f585–603: 0.47 → 1.0 every frame over 19 f, on black.
  - GONE f37–44: $100 negative, then black, then negative GONE, then red over the explosion; GONE is 94 % W.
- **(b) Ours.**
  - FELL f886–900: blurred for 4–6 f; scale on twos; over a 5-link threshold/B/W/blue montage.
  - DID. f1387–1404: grow on twos.
  - The GONE chain f678–692 matches R3 well (keep it).
- **(c) Fix (strict).** Blur 1 f; scale ease-out with a new value every frame (τ ≈ 4–5 f); background one held picture or flat card.

### 13. Counter: random up/down instead of counting up
- **(a) R2.**
  - f1353–1425 (72 f): values trend up (0800 → 2820 → 4846 … 148604), land late on 75000, hold ≥ 15 f.
  - f1842–1866: strictly increasing every 2 f (2491, 3623, 4308, 6022, 7243, 8453, 9615, 10696, 11602, 12060).
  - Weight 400–500; no $ and no decimals; the background steps at 12.9 images/s.
- **(b) Ours, f1070–1094 (24 f).** $2.23, $2.76, $1.08, $1.08, $0.89, $1.32, $0.34, $1.58, $2.27, $1.57, $1.57, $1.64, then $1.26. Weight 800 with $ and a decimal point; the background moves at 30/s.
- **(c) Fix (strict).**
  - Values increase in ≥ 80 % of steps, starting at 5–20 % of the target.
  - 1 value per unique image on 2-2-3; run 18–72 f; land, then hold ≥ 15 f.
  - Weight 500; the whole shot stepped.

### 14. Frame-grow starts too small, on the wrong ground
- **(a) R2 f384–411.**
  - The frame grows on a paper ground (#FAFAFA, luma 250): 994 px = 78 % W (f384), 85 % (f386), 89 % (f388), 91 % (f390), 93 % (f393), 95 % (f395), 96 % (f397), then the tail to ~100 % by f411.
  - About 60 % of the move happens in the first 6 f; steps on 2-2-3.
- **(b) Ours, f731–757 and f1507–1538.** Starts at 62 % on black #030303 with a 1-f white box, and eases over 26 f.
- **(c) Fix (strict).** Start at 76–80 % W on paper (or on the outgoing card's ground); reach ≥ 90 % by +6 f and 100 % by +25–27 f; steps on 2-2-3.

### 15. White build cards are cluttered
- **(a) References.** R3 f157–190 and f1800–1849, and R5 f1288–1352: type only, ONE line centred at 50 % H, caps 2.5–3.9 % W. The final big word (R5 "TO REACT TO THEM", f1336) sits alone.
- **(b) Ours.**
  - f960–1031: a ticker photo at 32 % H, "THEIR" at 53 %, Bebas WORST at 64 %, "MONTH SINCE 2022." at 75 %, small caps 4.1 % W.
  - f1156–1188: "AND HERE'S THE" at 45 % H and THING. at 56 % H (this one is close).
- **(c) Fix (strict).** No picture on a build card. One line at 48–52 % H, caps 2.6–3.4 % W. The slam word replaces the line or sits alone; it is never stacked with two build lines.

### 16. Fade into the close
- **(a) References.** They never dissolve. Each ends on a hard frame: R1 "it" (f1740), R4 "clone!" (f1485), R5 "TO REACT TO THEM" (f1356).
- **(b) Ours.** A 10-f opacity fade from the black hole into navy, f1680–1690.
- **(c) Fix.** A hard cut to the BANKER$ close at f1680, which stays.

### 17. Vertical placement drifts
- **(a) References.** Card type is centred at 47–52 % H in every reel; captions at 66.7 % (R3) and 77.6 % (R5).
- **(b) Ours.**
  - Typing 33 % H and typewriter 29 % H.
  - "Jensen Huang," at 62/73 %, NVIDIA and 25% at 69 %, "He still holds…" at 62–73 %, "He fell out of / Forbes'" at 29 / 71 %.
  - Captions at 66 % H, which is correct.
- **(c) Fix.** Card type at 46–54 % H. Over footage, a caption at 66–78 % H, or a hero word placed beside the subject's face (R2 "Drew Houston", f828–852, right third), not stacked over the torso.

**What already matches (keep it):** caption size, weight and position (3.5 % W, 700 caps, 66 % H, 1–3 words, median hold ~12 f); the R3 GONE chain (f678–692); the R1 strobe mechanics (f79/81/83 vs R1 f31/33/35); 1-f "next-shot" negatives (f43 vs R1 f55); white flash frames at full stops (7, vs R1's 8); the 3×3 tile reveal (f257–260 vs R5 f15–18); card cut in empty with the first word 3 f later; Bebas slam sizes (cap 22–47 % W is inside the reels' 10–45 % W range, e.g. R3 GONE 44 % W).

---

## Where the rulebook (RULES.md) is contradicted by the reels
1. **B / L3, "every graphic move steps on twos and threes".** This is true only for R1/R2/R4. R3 and R5 graphics move every frame: CRASHED f404–419, SHUT DOWN f585–603, red card f54–89, R5 CUDA f304–320.
2. **B, "footage plays at its own rate".** This is false for R2 and R4 and for most of R1. Their footage steps on 2-2-3 (R2 f0–90, R4 f1200–1260, R1 f530–600; 73–96 % of non-card windows).
3. **E, "Hook figure Inter Tight 800, the digits touch".** False. R1 $600 is ~500 with gaps (stem ÷ height 0.14); R3 $100 is ~600 (0.16); R2's counters are 400–500.
4. **C10, R3 CRASHED "blur clearing in ~6 f".** The blur is on f404 only. The scale settles over 15 f with a new value every frame.
5. **A10, R2 frame-grow "78 → 100 % in 27 f".** The ground is paper, not black, and 60 % of the move happens in the first 6 f.
6. **The "translate by WIDTH ×1.1–1.3" rule is right, but the film applied it only to captions.**
7. **F, art montage.** R2 and R4 share one montage template (the same images). One montage per reel is the norm, not one per section.
8. **L9, "never the same box-and-number twice".** The film breaks its own rule: Stack ×3 and seven identical big figures.

## Evidence sheets (`review13/sh/`)
| Sheet | What it shows |
|---|---|
| `our_overview1/2.jpg` | our film every 5 f |
| `R1–R5_ov.jpg` | each reel every 8–12 f |
| `c_R1type.jpg`, `c_R24type.jpg`, `c_OURtype.jpg` | type size |
| `c_sand.jpg`, `c_sand2.jpg`, `c_weight.jpg`, `d_sandwich.jpg` | hook |
| `c_figs.jpg` | figures |
| `c_typing.jpg`, `c_typew.jpg` | typing and typewriter |
| `d_tiles_grow.jpg` | tiles and frame-grow |
| `d_counter.jpg` | counters |
| `d_neg.jpg` | negatives, strobes, GONE |
| `d_slams.jpg` | slams and the footage word |
| `d_float_frame.jpg`, `c_floats.jpg`, `c_inline.jpg` | inserts and montage |
| `d_montage.jpg` | links frame by frame |
| `c_shadow.jpg` | captions |
| `flatcheck.jpg` | card detector check |

Scripts are in `review13/py/`.
