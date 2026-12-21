# V46 v2 REBUILD (2026-12-21) — "Buffett's $352 Billion: Where It Actually Sits" — CLEAN, MINIMAL, CONSISTENT

You are one of five builders (V, G, T, C, B), each owning some scenes of ONE film. Timur reviewed the v1 low-res preview
(`delivered/Bankers_BuffettCash_2026-12-20_v1_preview.mp4`, 540×960, 66.3 s) and asked for a big style change plus scene notes.
Same voice take, same words, same `windows.ts` (frames below). The integrator (me) owns windows.ts, Main.tsx, stations.tsx, take.ts,
kit.tsx, SfxLayer.tsx, fonts.ts and `src/w3d/clean46.tsx`. You do NOT edit those. Everyone works in the SAME project folder
`/home/user/bankers/Bankers/Videos/Video 46 — Buffett Cash` (disk is too tight for mirrors) — so touch ONLY your own files (listed per
builder). If you need a new helper, make a new file with your letter prefix (`v49_*.tsx`, `g49_*`, `t49_*`, `c49_*`, `b49_*`).

## ★★★ THE NEW STYLE (Timur, verbatim, 2026-12-21) — binds every scene
"I don't want you to randomize all the assets, specifically signs, so much. Keep a consistent, clean, a little bit more minimalist style.
Not everything has to be so perfectly detailed. If it's in the background or something like that … try to use a different font that's
cleaner. Give me like plus Jakarta Sans … keep that font consistent throughout the videos. Make sure everything's aligned … Look at
other competitors' videos and try to understand something that looks clean. Look at Fern professional style videos that we could
replicate."

Read `/home/user/bankers/Bankers/CLAUDE.md` section "★★★★★★ 2026-12-21 — CLEAN MINIMAL STYLE" (grep for it) — rules 1–10. In short:
1. ONE design system for the whole film: **use `src/w3d/clean46.tsx` for every sign, figure, wall, floor and desk**:
   - `Text3D` — extruded 3-D type in Plus Jakarta Sans (600/700/800), centred / left / right aligned on its anchor;
   - `FigureFloat` — the floating count-up figure (`$42M` + `PER DAY`) — the ONE way a big figure is shown;
   - `Plate` — THE one sign (rounded thin slab, ink-on-paper or paper-on-ink, Jakarta print). No other plate/board/stamp styles;
   - `printTex` — Jakarta canvas print (for paper: the filing page, a bill's face);
   - `MetalWall`, `CleanFloor`, `Desk`, `PAL` (palette), `expoOut` / `expoInOut` / `countUp`.
   Do NOT use Anton, Archivo, Figtree, Instrument Serif or any other font for print on objects any more (captions stay as the engine draws them).
   Do NOT use the old gilt/gold/brass plates, wooden boards, split-flap boards, stamps or seals.
2. **Fern-like look:** simplified clean 3-D forms, soft matte or brushed materials, a small palette (`PAL`), soft even key + fill light with
   gentle soft shadows, quiet plain backgrounds (brushed steel or plain painted wall, polished concrete floor). Few objects, each with a
   reason. Backgrounds need NOT be detailed. NO saturated blue backdrops, no blue fog walls; neutral greys + the navy ink + cash green +
   the one T-bill blue + the one amber accent. Lights stay out of the way of the subject (no bulbs/lamps in front of figures).
3. **Camera:** ONE eased single-axis move per shot (push straight in, or rise straight up, or slide straight across), `expoOut` /
   `expoInOut` shaped. No dips, no curved paths, no combined forward-and-up "dog-paddle" moves. Hold still at the end if the move finishes early.
4. **The picture is what the voice says**; nothing in frame without a reason (no rails, stray cylinders, dots/patterns on walls).
5. **Consistent colour coding:** cash = green/white banknote bundles; Treasury bills = `PAL.TBILL` (one blue) everywhere; labels = `Plate`.
6. **Everything aligned:** text centred on its object or on one left edge; equal margins; nothing crooked.
7. **Falling things tumble physically** (spin, bounce, settle) — compute it deterministically from the frame number `f` (no state between
   frames; the film renders in chunks): e.g. a closed-form ballistic arc + spin, ground contact with 1–2 damped bounces, then rest.
8. Things appear one by one, on their words. No lighting change within a scene. Figures only from `FACTCHECK.md`. No "·". No relative time.
   No people or faces. Logos OK on real carriers (the Berkshire Hathaway wordmark / the BNSF logo as already drawn).

**The model scene Timur liked:** the conveyor at ~34 s (`st_conveyor.tsx`, builder C) — "easy to see, understand, and visualize, and it
looks clean and this minimalist style" (minus its background dots and the odd vault). Match that clarity everywhere.

## Engine facts (unchanged)
- Station contract `{id, origin, from, to, light, lightGain?, shots, Scene, sfx}`; shots `{a, b, cut?, pos, target, fov}`; Main's smoothCam
  smooths between shots — for a single-axis move give the start and end shot the SAME target offset direction (e.g. same x/z, only y changes).
- Windows (frames at 30 fps; `WIN()` in windows.ts; each station mounted start−8 … end+8):
  hook 0–~121 · inflow ~121–~250 · dec1 ~250–~300 · filing ~300–~427 · grid ~427–~527 · abel ~527–~637 · loan ~637–~802 ·
  steps ~802–~1012 · conveyor ~1012–~1102 · fill ~1102–~1272 · perday ~1272–~1327 · bars ~1327–~1467 · honest1 ~1467–~1627 ·
  honest2 ~1627–~1747 · question ~1747–1990. (Print exact numbers: `node -e` is awkward; read windows.ts + take.ts WORDS.)
- Print via `canvasTex`/`printTex` only (font race). Text upright and unmirrored. Nothing coplanar (≥ 5 mm). New Matrix4 per frame for re-posed instances.
- Stills: `mkdir -p /dev/shm/tmp46 && cd "<project>" && TMPDIR=/dev/shm/tmp46 STILL_OUT=out/<letter>49 PORT_STILL=<your port> /home/user/mirrors45/stq.sh --scale 0.5 f1 f2 …`
  (queue, at most 2 still jobs on the machine; batch frames in ONE call; ports: V 5961, G 5962, T 5963, C 5964, B 5965).
  If a call stalls on "world waits for fonts", re-run the missing frames. Look at your stills yourself (Read the png).
- Typecheck: `npx tsc --noEmit -p .` must stay clean. Disk is ~460 MB free: no downloads, no texture packs, delete your own temp files.
- Never run a render, never touch out/ other than your own out/<letter>49 folder, never `rm -rf` under out/, never pkill -f a pattern.
- Look at the v1 frames of your scenes first: `ffmpeg -loglevel error -ss <s> -i delivered/Bankers_BuffettCash_2026-12-20_v1_preview.mp4 -frames:v 1 out/<letter>49/v1_<s>.jpg`.

## Return
A short report: files changed/created, what each scene now shows (one line each), stills paths (settled frame + start + mid-move for
every shot), any FACTCHECK question, anything you could not do. Keep each station's `id`, `origin` handling and window untouched.

---------------------------------------------------------------------------------------------------------------------------------------

## BUILDER V — hook, inflow, dec1, abel (files: st_hook, st_inflow, st_dec1, st_abel, st_question (no changes asked), v47_*)
- **hook (0–4 s, "Warren Buffett built a $352 billion pile of cash.")** — Timur: "the bank in the very beginning there, these borders on
  the left and right of the actual vault, they don't need to be there. They don't make sense. There's nobody there, to let in." Remove
  them (the rails/gates/turnstile-like borders beside the vault). "the 352 billion, try to use a different font that's cleaner … plus
  Jakarta Sans" — the figure in `Text3D` (or `printTex` on a real carrier), aligned. Keep the fast push-in from frame 0 (single axis).
  Vault = grey steel (not blue), walls `MetalWall`. The real BH mark may stay where it is printed in Jakarta-clean form.
- **inflow (4–8 s, "The US government pays it about $42 million a day.")** — Timur: "the background sign saying 0 million per day. I don't
  know why it's on a 3D, like 3D floating 3D, and it has these flips. It flips. Pick a different animation for that. Don't put it on this
  3D television thing … Don't use that again. It can be a whiteboard. It can be even floating text, 3D, like good looking, clean". Replace
  the split-flap counter with `FigureFloat` (count-up $0M → $42M on the line, `PER DAY` under it), floating in the vault, clean light on it.
  The incoming stream of Treasury-sealed cash may stay if it reads clean (bundles = cash green/white; T-bills `PAL.TBILL`).
- **dec1 (8.3–10 s, "Buffett died on December 1.")** — Timur: "December 1st, 2026. It doesn't exactly need to be on this wooden style
  thing, and the background is blue for some reason. It should look like a vault. I understand you're trying to get the shining correct,
  but figure that out." → the vault door in grey steel, the date engraved/extruded cleanly in Jakarta on the steel (or a `Plate` on the door),
  no wood, no blue background; quiet steel walls; soft even light that still shows the steel's sheen (an env/fill light, not a spotlight).
- **abel (17.5–21 s, "Greg Abel, chief executive since January, decides what happens to it.")** — Timur: "Greg Abel, being the CEO since
  January, is a very useless scene to show like this. It needs to either be, an image of Greg, some other way to visualize this." No
  photo of a real person (licence + the no-likeness rule): show the ROLE by an object — e.g. a single steel key with a clean tag
  `GREG ABEL` / `CEO SINCE JAN 2026` (Jakarta, aligned) sliding into the vault's lock and turning on "decides"; the wheel then turns.
  Clean, minimal, centred. (Anything better that shows "he decides what happens to the cash" with real objects is welcome.)
- question: no notes — just swap any old-font print to Jakarta and keep it consistent with the rest.

## BUILDER G — filing, grid (files: st_filing, st_grid, g47_*)
- **filing (10–14.2 s, "Berkshire Hathaway's filing for September 30 shows where the pile sits.")** — Timur: "the camera angle of
  Berkshire Hathaway, it kind of zooms in forward, and then up like it's doing a motion that a dog makes when he swims, and that makes it
  look very bad. What I want you to do is smoothly, more of a exponential more of a singular axis animation of moving up, but no dips, no
  curvatures, just a on Berkshire, and then it moves up, showing the September 30th filing. But again, the context of the video has no
  correlation to the visuals … the September 30th filing, but it's on some wooden board … looks very disgusting … The background is also
  very low quality. I would just use a metal wall … The patterns, the textures are off. The background has this green circular cylinder at
  around 11 seconds that on the left that just doesn't make sense … Remove that. The table is green. Just make it a normal table. Makes the
  stacks of cash … at 10 seconds, some flying notes. Not flying notes lying down near the table of the Berkshire Hathaway Inc. And then it
  moves up and shows the September 30th filing."
  → Rebuild: a plain `Desk` (light oak) against a `MetalWall`, polished concrete floor; the filing = a clean printed document on the desk
  (`printTex`, Jakarta: BERKSHIRE HATHAWAY INC. / FORM 10-Q / SEPTEMBER 30, 2026 / the cash line). Shot 1 starts ON "BERKSHIRE HATHAWAY INC."
  (the heading), then ONE straight rise (expoOut, y only) that reveals the date line SEPTEMBER 30, 2026. A few cash bundles lying flat on
  the desk beside the document (no flying notes). No green cylinder, no green table, no wooden board.
- **grid (14.2–17.5 s, "About 9 of every 10 dollars are in Treasury bills.")** — Timur: "the 9 and 10 … treasury bills. The visuals look
  disgusting. There's no correlation to the actual context. It needs to look and visualize. People need to visualize this differently.
  Again, this wooden board, and then the font saying 9 and 10 bills, and being in this random room … the right side has some little box
  saying cash. This needs to be visualized very differently. The lights are too in the way. The background looks disgusting of the wall."
  → Re-visualise: e.g. TEN equal stacks in a clean row on the same desk/floor, NINE of them turning into Treasury-bill stacks (`PAL.TBILL`
  bands, one by one) and one staying cash green, with ONE aligned `Plate` or `Text3D` line "9 OF EVERY $10 IN T-BILLS" (≤ 4 words per label:
  e.g. `9 OF 10 DOLLARS` + `TREASURY BILLS`). Same wall/floor/light as the filing. No little "cash" box, no lamps in frame.

## BUILDER T — loan, steps (files: st_loan, st_steps, t47_*)
- **loan (21.2–26.7 s, "Here's what almost nobody understands. A Treasury bill is a short loan to the US government.")** — Timur: "the next
  scene of the months, I don't know why the text is now golden. Just say, in clean, like looks like it's engraved, month 1, month 2, month 3.
  Keep the font the same. And then again, the moving wheel plate that says loan at 25 seconds. Change the visuals for that completely. I don't
  know why it's golden and it's black. Color coding is completely off."
  → MONTH 1 / MONTH 2 / MONTH 3 engraved cleanly (Jakarta, aligned, no gold) on a neutral surface; the "loan" visual rebuilt completely —
  e.g. a `PAL.TBILL` Treasury bill (a clean printed certificate: TREASURY BILL / 3-MONTH) slides from a cash bundle side across the desk
  toward a plain `Plate` reading U.S. TREASURY; clean, no gold/black wheel.
- **steps (26.7–33.7 s, "You pay about $9,894 for a three-month bill. Three months later, the government pays you $10,000.")** — Timur:
  "There's a little dot next to 9,894 saying 3-month bill. Don't make it a stamp. Visualize the interest differently."
  → No stamps/seals/dots. One clean steps idea: e.g. the bill on the left priced `$9,894` (Text3D), the timeline MONTH 1–3 along the desk,
  and at the end a `$10,000` stack, with the difference `+$106 INTEREST` shown as the small extra slice of cash added to the stack (green),
  labels via `Plate`/`Text3D`, aligned, same palette. (The ONE steps chart of the film.)

## BUILDER C — conveyor, fill, perday (files: st_conveyor, st_fill, st_perday, c47_*)
- **conveyor (33.7–36.7 s, "Berkshire does that with hundreds of billions.")** — Timur: "a good example of what looks good is the screen
  scene at 34 seconds with little text in the background. And the only thing I would change is the background having these little dots.
  The vault just looks weird. But the overall visual is easy to see, understand, and visualize, and it looks clean and this minimalist style."
  → Keep it; remove the background dots; replace the odd vault with a plain steel wall/door (or nothing); swap text to Jakarta.
- **fill (36.7–42.4 s, "At the late-November bill rate, its pile earns about $15 billion a year before tax.")** — Timur: "the animations of
  the cash falling in at 39 seconds at the very top near the silo-looking thing can be improved. Have some, ragdoll effect on that. And the
  $15 billion a year and the golden plate can definitely be changed. But overall, this type of animation style looks good."
  → bundles tumble in physically (rule 7); the figure as `Text3D`/`Plate` in the system (`$15B A YEAR` / `BEFORE TAX`), no gold plate.
- **perday (42.4–44.2 s, "That's the $42 million a day.")** — Timur: "The 41 million per day, also disgusting, could be changed completely
  based on what I've been talking about." → the SAME `FigureFloat` as inflow ($42M / PER DAY), no flip board.

## BUILDER B — bars, honest1, honest2 (files: st_bars, st_honest1, st_honest2, b47_*)
- **bars (44.2–48.9 s, "After tax, it's more than Berkshire earns from its own railroad, BNSF.")** — Timur: "The pre-quarter after tax,
  again, the background blue being white, completely change it, make it look more like a normal style of video." → keep the two cash stacks
  (≈ $3.0B cash vs BNSF $1.7B, per quarter after tax) and their clean labels in `Plate`; the background a quiet `MetalWall` + concrete floor
  (no white board, no blue band); title `PER QUARTER, AFTER TAX` as one aligned Plate. No empty white board at the cut.
- **honest1 (48.9–54.2 s, "Now, the honest part. Supporters call the cash dry powder, ready for a giant deal.")** — Timur: "The scene at 49
  seconds with the Berkshire Hathaway, remove the vault, put the logo Berkshire Hathaway in the middle. The blue background is disgusting.
  The little overcomplications of the vault door at the top can be moved. More simplicity, more of a Fern style of animation inside. The
  stacks of cash is perfect. With the background, something is off with the textures."
  → The Berkshire Hathaway wordmark centred (clean, Jakarta-style or as drawn), no vault door, no blue; keep the cash stacks; plain
  textures; the DRY POWDER label in the system.
- **honest2 (54.2–58.2 s, "Critics say it's too much money earning bill rates instead of owning businesses.")** — Timur: "Same thing with
  the dry powder. Earnings, bill rates, that needs to be changed." → the BILL RATES / businesses side rebuilt clean in the same system,
  equal weight to honest1 (both sides neutral), no plinths touching the frame edges.
