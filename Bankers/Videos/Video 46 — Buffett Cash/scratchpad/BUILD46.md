# V46 BUILD (2026-12-20) — "Buffett's $352 Billion: Where It Actually Sits" — composition BuffettCash

You are one of five builders (V, G, T, C, B). Each of you builds some stations of ONE 66-s film in the Bankers 3-D World engine.
The voice take, the words (`src/w3d/take.ts`) and the windows (`src/w3d/windows.ts`, `WIN()`) are final — never edit them.
TOTAL 1990 f (66.3 s), 30 fps, 1080×1920. The integrator (me) owns windows.ts, take.ts, Main.tsx, stations.tsx, kit.tsx, mx.tsx,
SfxLayer.tsx, Root.tsx. Timur wants a quick low-res preview: **aim to report in about 2 hours**, with every station still-proven.

## ★★★ THE STYLE: THE DEC 3 BUFFETT REEL (V41) — "a documentary explainer in the spirit of the YouTube channel Fern"
- Look at it before you build: `/home/user/bankers/Bankers/Videos/Video 41 — Buffett Fortune/delivered/Bankers_BuffettFortune_2026-12-03_v3.mp4`
  (grab 8–12 frames: `ffmpeg -ss <s> -i <mp4> -frames:v 1 -vf scale=540:-1 /dev/shm/m46/<X>/out/v41_<s>.jpg`, look at them with Read).
  Its source plan: `/home/user/bankers/Bankers/Videos/Video 41 — Buffett Fortune/PLAN.md`.
- What makes it good: navy panelled rooms, brass and gold, warm practical lamps against the Bankers blue, lit HERO OBJECTS big and close
  (50–80 % of the frame) with crisp shadow-map shadows + contact shadows + a rim light, figures printed on real plates / paper / straps,
  white captions low on screen (the engine draws them — leave y ≥ 1350 clear of important print), dense blue fog closing the distance.
- ONE continuous 3-D world the camera travels through: slow, smooth, always moving; each station its own place; transitions are push-in
  match cuts (push into a thing → the next station opens on a matching thing and pulls out) or continuous glides. Hard cuts only between
  two settled framings, few in the film.
- **THE SPINE**: Berkshire's cash pile is ONE giant dark-blue metal vault full of stacked money blocks, with the real Berkshire Hathaway
  mark on its door (the wordmark "BERKSHIRE HATHAWAY INC." in its serif capitals — draw it on canvas as faithfully as you can, no downloads).
  It comes back in every section doing something NEW each time. Builder V builds it and publishes it for the others (see "Shared vault").

## ★★★ BINDING RULES (read `/home/user/bankers/Bankers/CLAUDE.md`: the 2026-12-19 HARD RULE section items 1–20, the 2026-12-18 §1 and §2,
## and rule 22 "THE DETAIL STANDARD": `grep -n "22\. \*\*(Video 8" /home/user/bankers/Bankers/CLAUDE.md`)
- **ONLY REAL, RECOGNISABLE THINGS.** Money is banded $100 bricks (`money.tsx`, `a_pallet.tsx`, `a_bundles.tsx`); a "Treasury-bill stack"
  is a brick of notes whose paper strap carries the US Treasury seal (draw the seal: the Department of the Treasury seal — the shield with
  the scales, the chevron with 13 stars, the key, the ring of text "THE DEPARTMENT OF THE TREASURY 1789"); a vault is a real bank vault.
  No invented machines, gauges, contraptions or symbolic boxes. Anything the brief calls a "block" or "column" is built as the real thing
  named in your job below.
- **No people, no faces, no photos, no maps.** Logos ARE allowed on the real things that carry them (Berkshire on the vault, the Treasury
  seal on straps/the Treasury building, the BNSF logo on its bar).
- Things appear ONE BY ONE on their words. Motion = the camera moving around real things, or the one action the line names.
- **No lighting change inside a station.** Lights render ONLY inside your own station's window (`f >= from && f <= to`), or they leak.
- **Texture and detail like V41** (CLAUDE.md items 15–17): every visible surface carries a real PBR map (colour + normal + roughness) from
  CC0 Poly Haven / ambientCG — floors, walls, metal, wood, paper. Many maps are ALREADY in `public/tex/` (look first, `ls public/tex`);
  new ones: Poly Haven `https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/<name>/<name>_diff_1k.jpg` (+ `_nor_gl_1k.jpg`,
  `_rough_1k.jpg`; list with `https://api.polyhaven.com/files/<name>`), ambientCG `https://ambientcg.com/api/v2/full_json?q=<word>`.
  CC0 only, 1k jpg, ≤ 40 MB new per builder, recorded in `public/tex/SOURCES_<X>.md`. Load via `staticFile("tex/...")` with
  delayRender/continueRender, cached at module level; SRGB colour map, real-world repeat, anisotropy 8.
- Print ONLY via `canvasTex` (kit.tsx — the font race fix); ≥ 2048 px where the camera nears; upright, unmirrored. A per-frame changing
  texture (a counter) is drawn deterministically from `f`, cached per distinct state (key = id + quantised value), never state carried
  between frames (the film renders in chunks on several machines).
- Figures/words printed anywhere: ONLY the list in "What you may print" below. NO "·" anywhere (write two plates or a line break instead).
  No relative dates. Labels 4 plain words or fewer.
- Every figure the voice names: cap height ≥ ~96 px at 1920 in its settled framing, fully inside its carrier, above y ≈ 1350,
  landing ON its word (0–2 f after the word's first frame). A figure readable ≥ 1 s before any transition.
- NOTHING COPLANAR (≥ 5 mm), no two transparent surfaces sorting, no one-frame pops (a change is a 4–8 f eased move/fade), rotating parts
  ≤ 30°/f (a big door ≤ 2°/f), a re-posed instance gets a NEW Matrix4 each render (never mutate a memoised matrix), objects rest ON
  surfaces, nothing passes through anything, curved things ≥ 48 segments up close (a vault door ≥ 96, smooth normals).
- Many instances (hundreds of bricks in a stream): use InstancedMesh with a fresh matrix per instance per frame; keep the triangle count
  sane (a brick = a bevelled box, the print on the face via a shared texture).
- A hard cut never lands on a thing in mid-move; at each window start check start+1, +10, +25, +50 with the caption on (the caption must
  not sit over the figure; fix by re-aiming the camera, never by moving the caption).
- Sound (optional, few): subtle, tied to one visible action (a door's heavy latch, the wheel's ratchet, a conveyor's start), vol 0.15–0.4,
  start/end on the action's frames. NO ping, NO click/tick, NO whooshes (the integrator adds camera whooshes), no ambience. A new .wav in
  `public/sfx/` needs entries in the level tables of `src/bnx/SfxLayer.tsx` — do NOT edit that file: list the file, its length and the
  wanted level in your report; the integrator adds them. If unsure, add no sound.

## The engine (your mirror's `src/w3d/`)
`kit.tsx` (World3D, makeCam, smoothCam, canvasTex, std/phys, ease/smoother/lerp, rnd, FOG), `mx.tsx` (spring, glide, wobble, breathe,
bevelBox, DustMotes, Shaft), `print_type.tsx`, `money.tsx` + `public/bill100.png`/`bill1.jpg`, `fonts3d.ts` (Figtree / Anton / Instrument
Serif), `h_tex.ts`. Reusable REAL sets you may COPY into your own prefixed files and improve (never edit the originals):
`a_pallet.tsx` (V41's $53,000,000 pallet of banded $100 bricks), `a_bundles.tsx`, `a_vault.tsx`, `c_vault41.tsx` (V41's wall vault with
three time-lock clocks), `e45_pile.tsx` + `e45_room.tsx` (V45's pile of cash in a vault room — Timur liked it), `v46_vault.tsx` +
`v46_vdoor.tsx` + `v46_door.tsx` (V45's round vault door, already fixed for smooth normals), `b_room41.tsx`/`b_desk41.tsx`/`b_tex41.ts`
(V41's panelled office), `w46_hall.tsx` (a marble bank hall), `a46_pbr.ts`/`d46_pbr.ts`/`v46_pbr.ts` (PBR loaders — copy one).
Station examples: the current `st_*.tsx` (V45's film — reuse their plumbing, never their objects; e.g. `st_vault.tsx`).

## Station contract (`src/w3d/st_<id>.tsx`; your helper files prefixed `<x>47_*`, e.g. `v47_door.tsx`, `g47_room.tsx`)
```ts
export const ST = { id, origin: [x, 0, z], from, to, light: { target, shadowBox, keyI, fillI, rimI?, key? }, lightGain?, shots, Scene, sfx };
// from = WIN()[id].start - 8, to = WIN()[id].end + 8 ; shots: () => [{ a, b, pos, target, fov, cut? }] in WORLD coords, film frames.
// FIRST SHOT IS A CUT at the window start (the hook: frame 0 already moving, shots from a: -10). The LAST shot keeps a gentle move
// through end + 8. Two stations of one builder in one place share origin and Scene; gate the shared set so it never double-renders where
// their mount ranges overlap (the earlier station draws it until its `to`, the later from where the earlier is no longer mounted).
```
1 unit = 1 m, ground y 0, keep everything within ~60 m of your origin. Timings ONLY via `wAt("word", after)` / `wEndAt` from `./windows`.
Camera: smoothCam (CAM_SIGMA 14) runs over the whole film — design overlapping shots, no stop-and-go, no reversal, never through geometry.

## Windows and words (frames; caption chunks as the engine shows them)
| id | frames | builder | words (first frame) |
|---|---|---|---|
| hook | 0–131 | V | Warren Buffett built a@29 $352 billion@35 / pile@97 of cash.@114 |
| inflow | 131–253 | V | The US@139 government@145 pays@156 / it about@170 $42 million@176 a day.@233 |
| dec1 | 253–307 | V | Buffett died@258 on December 1.@276 |
| filing | 307–435 | G | Berkshire@311 Hathaway's filing@331 / for September 30@347 shows@373 where@388 / the pile@401 sits.@408 |
| grid | 435–534 | G | About@439 9 of every 10 dollars@444 / are in Treasury@505 bills.@514 |
| abel | 534–649 | V | Greg Abel,@538 / chief executive@563 since January,@586 / decides@611 what happens to it.@643 |
| loan | 649–810 | T | Here's what almost nobody understands.@653–720 / A Treasury@723 bill@733 is a short@757 / loan@762 to the US@781 government.@789 |
| steps | 810–1020 | T | You pay@821 about $9,894@833 / for a three-month@911 bill.@921 / Three months@943 later,@948 / the government pays@980 you $10,000.@995 |
| conveyor | 1020–1110 | C | Berkshire does that@1037 / with hundreds@1052 of billions.@1077 |
| fill | 1110–1279 | C | At the late-November@1118 bill / rate, its pile earns@1172 about / $15 billion@1189 a year@1236 before tax.@1259 |
| perday | 1279–1333 | C | That's the $42 million@1295 a day.@1321 |
| bars | 1333–1473 | B | After tax,@1344 / it's more than Berkshire@1379 / earns from its own railroad,@1417 BNSF.@1445 |
| honest1 | 1473–1633 | B | Now, the honest part.@1477–1519 / Supporters@1519 call the cash / dry powder,@1552 / ready for a giant@1603 deal.@1612 |
| honest2 | 1633–1754 | B | Critics@1637 say it's too much / money earning bill rates@1666–1704 / instead of owning businesses.@1704–1758 |
| question | 1754–1990 | V | So be honest.@1758 / Would you keep that much@1787 / in cash,@1811 / or put it to work?@1824 / Tell us below.@1865 (voice ends 1882; the BANKER$ close covers the world from ≈ 1894) |

Origins: V [0,0,0] · G [800,0,0] · T [1600,0,0] · C [2400,0,0] · B [3200,0,0].

## What you may print (nothing else)
$352 BILLION · $352,000,000,000 · BERKSHIRE HATHAWAY INC. (the mark) · $42M PER DAY (and its counter values rising to $42M) ·
DEC 1, 2026 · SEP 30 FILING · SEPTEMBER 30, 2026 · 9 IN 10 · T-BILLS · (the "9 IN 10" and "T-BILLS" as two lines or two plates — never "·")
· CASH · TREASURY BILLS · GREG ABEL · CEO (two lines) · SINCE JAN 1, 2026 · US TREASURY · THE DEPARTMENT OF THE TREASURY 1789 (seal ring)
· 3-MONTH BILL · $9,894 · $10,000 · MONTH 1 · MONTH 2 · MONTH 3 · +$106 INTEREST · LOAN · $15B A YEAR · BEFORE TAX · PER QUARTER ·
AFTER TAX · CASH ≈ $3.0B · BNSF $1.7B · BNSF (the logo) · DRY POWDER · EARNING BILL RATES · Q3 2026 · the $100 note's own print.

## THE FIVE JOBS

### V — THE VAULT (hook, inflow, dec1, abel, question) — mirror /dev/shm/m46/V, still port 5981, origin [0,0,0]
Build THE SPINE: a giant bank vault in a grand, dark, navy-panelled vault hall (V41 look: polished stone/terrazzo floor with a real map,
panelled walls, brass rails, warm lamps). The round vault door ≈ 6 m across, dark-blue painted steel with brushed-steel bolt ring
(24 locking bolts), a big spoked control WHEEL (the "handle") at the centre, hinge column, the BERKSHIRE HATHAWAY INC. mark engraved/inlaid
in brass on the door's face (big, readable). Inside: a long steel-lined vault room with shelves/pallets of banded $100 bricks stacked high
and running off into the dark (instanced; hundreds of thousands of notes' worth — the scale is the point).
- HOOK 0–131 (anticipation; frame 0 ALREADY MOVING): a fast push-in from far out across the hall toward the vault; the door already
  swinging open as the camera arrives (eased, ≤ 2°/f, from frame 0). As the door clears, the stacked money inside is lit and
  **$352 BILLION** is printed across it (a long paper band/placard strapped across the front stack, or printed on the brick straps as one
  line) — landing on "$352 billion" (35). On "pile of cash." (97–130) the camera FLIES INTO the vault, low over the stacks that run off into
  the dark (Fern-style scale).
- INFLOW 131–253 (THE PAYOFF, the biggest motion; continuous with the hook — no cut, a glide): inside, the camera turns to the opening:
  a heavy STREAM of banded bricks with Treasury-seal straps flows BACK INTO the vault from outside frame on a real roller conveyor / a line
  of steel cash carts on a rail (a real thing that moves cash), filling the aisle. A big counter riding the stream (a real thing: an
  illuminated split-flap or LED cash-counter display mounted on the conveyor's frame, ~2 m wide) runs $0 → **$42M PER DAY**, landing on
  "$42 million" (176) and readable, settled, from ≈ 200 to the cut at 253 (≥ 1 s). About 6 elements max. Cover frame: the open vault with
  the inflow and $42M PER DAY.
- DEC1 253–307 (hard cut on a settled framing; calm, respectful): the same vault door CLOSED, in quiet low light (one warm lamp), a single
  small brass plate on the door: DEC 1, 2026 — readable on "December 1." (276). No people, no photo, no flowers needed; stillness, slow push.
- ABEL 534–649: the door's big control WHEEL close: on "Greg Abel," (538) a brass nameplate beside it reads GREG ABEL / CEO (two lines,
  plus SINCE JAN 1, 2026 small on "January," 586); on "decides" (611) the wheel turns by itself (eased, ≤ 6°/f, with the bolts retracting
  — a real mechanism), slow push. Do NOT open the door here (it opened in the hook).
- QUESTION 1754–1990: the callback: the vault wide from the hall, door open, the stacks lit inside, $352 BILLION visible — a slow pull-back
  through the voice (one move, no new objects); the BANKER$ close covers the world from ≈ 1894 (keep moving gently to 1990).
- ★ SHARED VAULT: as soon as the door + frame + mark read right (aim ≤ 60 min in), copy your door/vault component file(s) to
  `/dev/shm/m46/SHARED/` (create it) with a README line (component name, props, footprint in metres, where the door's centre is) — builders
  C, T and B may import a copy to show the vault in the background of their places. Update it if you improve it later.

### G — THE FILING AND THE NINE-IN-TEN (filing, grid) — mirror /dev/shm/m46/G, still port 5982, origin [800,0,0]
A DIFFERENT place: the vault's inner counting room (steel-lined walls with rivets and real brushed/painted-steel maps, a long counting
table with a green leather top, a brass lamp, steel cash carts, an inner grille gate) — inside the spine, but its own room.
- FILING 307–435: open close on a printed filing page lying on the counting table (a real document: "FORM 10-Q" style page header in a
  neutral design, BERKSHIRE HATHAWAY INC., the date SEPTEMBER 30, 2026; NO figures other than allowed; a brass plate on the steel wall
  above reads SEP 30 FILING on "September 30" 347). "shows where the pile sits." (373–430): the camera PULLS BACK to reveal the room full of
  money being sorted: banded bricks on carts and on the table in neat sorted rows (the sorting happens one cart at a time, each arriving
  on its own — no flying money).
- GRID 435–534 (the film's ONE grid): ten giant stacks of banded $100 bricks in a row (each ~1.8 m tall on a steel pallet, evenly spaced,
  the camera square on). On "9 of every 10 dollars" (444–500) NINE of them turn into Treasury-bill stacks: one after another (4–5 f apart,
  left to right), each stack's straps change to the Treasury-seal straps (a 6-f eased wipe of the strap texture, or a seal-stamped wrapper
  band sliding down over it) — the tenth stays plain cash. Plates: on "Treasury bills." (505–520) a long plate under the row: 9 IN 10 on one
  line, T-BILLS on a second line (big). Small labels at the foot: TREASURY BILLS under the nine, CASH under the one.

### T — THE LOAN AND THE BILL (loan, steps) — mirror /dev/shm/m46/T, still port 5983, origin [1600,0,0]
- LOAN 649–810: outside the vault's loading door (import the SHARED vault door/frame in the background when available, else a matching
  stand-in of the same footprint), a long polished stone gallery; at its far end the US TREASURY building front: a real classical
  column front (Ionic columns, pediment, steps, bronze doors — the Treasury Building in Washington is the model; a facade inside the
  gallery/at the end of a plaza, no city, no map) with a big bronze US Treasury seal above the door. "Here's what almost nobody understands."
  (653–720) slow push out of the vault door; on "Treasury bill" (723–733) ONE banded brick with a Treasury-seal strap rides out of the vault on
  a small brass cash cart on a floor rail and travels toward the Treasury front; a paper tag on it reads LOAN on "loan" (762); it reaches the
  steps on "government." (789–800). It must read clearly as money going OUT to the Treasury.
- STEPS 810–1020 (the film's ONE steps chart): a real thing: three wide stone steps (or a three-stage brass track) labelled MONTH 1 /
  MONTH 2 / MONTH 3 engraved on the risers; ONE bill brick with a tag: on "$9,894" (833) the tag reads $9,894 and 3-MONTH BILL (on
  "three-month" 911); the brick climbs the steps one per beat ("Three months later," 940–960); on "$10,000." (995) it has grown (a second thin
  layer of notes added on top — growth visible) and the tag reads $10,000; +$106 INTEREST lands beside it right after (1000–1005), readable
  to 1020. Slow camera that keeps tag and steps whole.

### C — THE STREAM, THE FILL, THE PER-DAY (conveyor, fill, perday) — mirror /dev/shm/m46/C, still port 5984, origin [2400,0,0]
- CONVEYOR 1020–1110 (scale beat): the vault's huge loading bay (import the SHARED vault in view), hundreds of Treasury-seal bricks leaving
  the vault on a long roller conveyor that curves off into the blue fog toward a distant Treasury front, the camera rising to show the
  stream's length on "hundreds of billions." (1052–1090). Instanced, deterministic positions from f.
- FILL 1110–1279 (the film's ONE fill): the stream coming BACK: the returning bricks pour (a real chute/conveyor drop) into a tall
  dark-blue metal cash silo/column with a glass window strip up its front (a real thing: a tall steel coin/cash vault silo with a sight
  glass), and the level of bricks visible through the glass rises; engraved scale marks on the side; on "$15 billion" (1189) the top plate
  reads $15B A YEAR and BEFORE TAX on "before tax." (1259). The fill rises smoothly (eased), the camera rises with it.
- PERDAY 1279–1333: a glide (no cut) to beside the full column: the hook's counter display (the SAME design as V's counter — read
  V's SHARED README; if not ready, build a split-flap counter and tell me) shows $42M PER DAY on "$42 million" (1295), settled to 1333.

### B — THE BARS AND THE HONEST PART (bars, honest1, honest2) — mirror /dev/shm/m46/B, still port 5985, origin [3200,0,0]
- BARS 1333–1473 (the ONE bar scene, and THE LIGHT FRAME of the film: a bright white/pale-stone gallery, daylight, the Bankers blue in
  accents): two real things as bars, ON ONE SCALE: two stacks of banded $100 bricks on twin steel pallets (or two glass display columns
  filled with bricks) side by side, heights exactly proportional 3.0 : 1.729. The left labelled CASH ≈ $3.0B (Treasury-seal straps), the
  right BNSF $1.7B with the real BNSF logo on a plate/placard on its base (draw the BNSF wordmark faithfully: the bold orange "BNSF" with
  its swoosh circle mark — no download). Plate above both: PER QUARTER and AFTER TAX (two lines), landing on "After tax," (1344). The left
  stack grows on "more than" (1374–1388), the right on "railroad," (1417), both whole and settled by "BNSF." (1445) to 1473.
- HONEST1 1473–1633 (side 1, ≈ 3.9 s from "Supporters" 1519): the vault (SHARED) door swinging open toward a giant real business across a
  plaza — a big detailed architectural scale model of a company (a factory with rail sidings and a warehouse) on a plinth
  — the model on its plinth, warmly lit; plate DRY POWDER on "dry powder," (1552); "ready
  for a giant deal." the camera glides from the open vault to the model (the vault's money ready to buy it).
- HONEST2 1633–1754 (side 2, ≈ 4.0 s — EQUAL screen time and weight to side 1): beside the vault (same height throughout, it does not
  change), a row of architectural models of businesses (a store, a factory, an office tower, a rail depot) whose buildings grow taller one
  by one (new floors rising out of the plinths, eased) on "owning businesses." (1704–1750); plate EARNING BILL RATES beside the vault on
  "bill rates" (1684–1704). Neutral: no winner, no verdict, same light and framing weight as side 1.

## Where to work / checks / report
- REAL project (read-only for you): `/home/user/bankers/Bankers/Videos/Video 46 — Buffett Cash/`. Your mirror `/dev/shm/m46/<X>` is ready.
  Set YOUR mirror's `src/w3d/stations.tsx` STATIONS to YOUR stations only (story order). Work only in your mirror, only in your files
  (`<x>47_*` + your `st_*.tsx` + `public/tex/<new>` + `public/sfx/<x>47_*.wav`). Never edit kit.tsx, mx.tsx, Main.tsx, windows.ts,
  take.ts, SfxLayer.tsx, Root.tsx or other builders' files. `/dev/shm/m46/SHARED/` is the only shared place (V writes, others read).
- Stills (TWO run at once on this 4-core machine — always through the queue, batch frames into ONE call):
  `cd /dev/shm/m46/<X> && STILL_OUT=out/s PORT_STILL=<port> /dev/shm/m46/stq.sh --scale 0.4 <f1> <f2> …` (≈ 40–120 s a frame; a few
  `--scale 1` hero stills only; budget ≈ 30 stills). LOOK at every PNG with Read. Never `rm -rf /tmp/remotion-webpack-bundle-*` or
  anything in another mirror; never kill processes you did not start. If a still job dies on the font gate, re-run the missing frames.
- Disk: the main disk is FULL — write nothing outside /dev/shm (TMPDIR=/dev/shm/tmp46 for anything you run: `export TMPDIR=/dev/shm/tmp46`).
- Before reporting: `npx tsc --noEmit -p .` clean; `TMPDIR=/dev/shm/tmp46 bash scratchpad/camdump.sh && python3 scratchpad/camjerk.py
  out/cam_s.json 7` (max ≤ 7 px/f² in your windows); stills of every beat at the frame each thing lands, the first frames after each cut
  (start+1, +10, +25, +50 with the caption), each settled framing; one scale-1 still per station of its hero framing. Ask of every still:
  "Is every object here a real thing a viewer names at a glance? Would Timur ask 'what is that'?"
- Never render the film, publish, commit/push, call paid services, or touch anything outside /dev/shm/m46/<X> (and SHARED for V).
  No questions — decide, and list the decisions in the report.
- Report (plain text, tight): every new/changed file (mirror paths); per station what a viewer sees beat by beat with frames; where each
  figure lives + cap height px at 1920 + its word; lighting; sound cues (file, length, level, frames); camjerk; the still paths that prove
  it; Poly Haven / ambientCG assets used; anything unfinished.
