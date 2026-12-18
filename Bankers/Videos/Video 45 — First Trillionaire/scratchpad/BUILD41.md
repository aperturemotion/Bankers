# V41 BUILD BRIEF — "His Kids Have to Give Away $53 Million a Day" (Warren Buffett's fortune) — Bankers 3-D World, cinematic rules

You are one of five builders (A–E). Each builds one or two STATIONS (places in ONE WebGL world) for a 67.1-s vertical film (1080×1920, 30 fps),
in YOUR OWN mirror of the project. The integrator copies your files into the real project afterwards. Timur gets the Studio AND a rendered
preview today — quality matters, and so does finishing: deliver working, checked stations within ~2 hours.

## ★★★ TIMUR'S NEW RULE FOR THIS FILM (2026-12-02) — READ TWICE
"I do not want any visuals that look unlit or low quality. If you're going to add visuals, especially ones that are the main subject in a
scene, they need to be properly lit, so nice shadows." (CLAUDE.md cinematic rule 20.) For EVERY main subject:
- lit by the scene's key from the upper left (station `light`: key/fill/rim intensities, `shadowBox` fitted TIGHTLY round the subject so the
  shadow map is crisp — a loose box gives blocky, smeared shadows); castShadow + receiveShadow on the subject AND the surface under it;
- a soft contact shadow under/behind it (see the `*_fakeshade.tsx` / `*_shade.tsx` helpers in src/w3d) and darkened junctions;
- a rim/back light so it separates from the blue fog; warm practical lamps (desk lamps, sconces) as small light sources in a blue world;
- real materials (roughness/metalness; brass is brass, paper is paper with print, marble has veining, wood has grain), bevelled edges
  (no razor-thin boxes), enough polygons that no silhouette looks low-poly;
- check stills of each beat at 0.4 scale AND one at 1.0 crop of the subject: a missing/blocky shadow, a flat unlit face, a blown-out white
  face or a placeholder silhouette is a DEFECT — fix it before reporting.

## Read first (do not skip)
- `<real>/PLAN.md` (the film, every station's content), `<real>/FACTCHECK.md` (every figure/date/word you may print), `<real>/VO_SCRIPT.txt`.
- `/home/user/bankers/Bankers/CLAUDE.md` → "★★★★ 2026-11-25 — THE BANKERS 3-D WORLD STYLE" (A–F) and "★★★★★ 2026-11-27 — CINEMATIC 3-D WORLD:
  TIMUR'S STYLE PREFERENCES" rules 1–21. They are binding. In short: slow cinematic glides always on a subject; seamless transitions (no fades);
  blue fog closes every distance; MORE BLUE (warm only in small practical lights); the main visual casts/receives real shadows and is DETAILED;
  NO floating 2-D text, labels, counters, panels or photos — figures and names live ON real objects in their real typography, landing on the
  spoken word; real legible text on every printed surface (never grey lines); no stray graphic lines; NO sky transitions and NO zooms into
  lamps/glows (rule 19); subtle synced context sounds only on visible actions; NO pings; NO camera whooshes (the integrator adds them).
- ★ CANVAS PRINT (CLAUDE.md "CANVAS PRINT IS DRAWN ONLY AFTER THE FONTS HAVE LOADED"): draw every canvas with `canvasTex` (kit.tsx) — never a
  module-level canvas of your own; if you must, await `FONTS_READY` (src/bnx/fonts.ts) before drawing.
- ★ NO PEOPLE and NO likeness: Warren Buffett and his children never appear (no figure, no silhouette, no photo, no portrait on any page).
  Their NAMES may be printed (name plates, the newspaper, the release). Tone is respectful: a quiet, dignified world.
- The engine (your mirror's `src/w3d/`): `kit.tsx` (World3D, makeCam, smoothCam, HouseLights, Sky, Glow, canvasTex, std/phys, ease/easeOut,
  rnd, FOG), `print_type.tsx` (real typography on canvas), `money.tsx` (the real $1 note scan + bundles; `public/bill100.png` is a $100 scan),
  `bld_kit.ts` (architecture helpers), `fonts3d.ts`, and V40's finished modules as references and parts to copy (READ-ONLY in the real
  project; copy code into your own prefixed files): `a_tower.tsx` (glass + $100 bundles + straps), `a_scale.tsx`/`a_hall.tsx` (a marble museum
  hall, brass scale), `b_room.tsx`/`b_draft.tsx`/`b_type.tsx` (a 1970s office, drafting table, typewriter + typed pages), `e_dealer.tsx`
  (glass counter, desk lamp), `e_saleroom.tsx`/`e_salerm2.tsx` (Christie's saleroom, glass case), `d_mailbox.tsx`, `p_props.tsx` (paper +
  checks), `c_print.ts`/`b_tex.ts`/`d_tex.ts` (print textures). The quality bar: V40's best stations as Timur accepted them.
- The film's words: `<real>/src/w3d/take.ts` (WORDS {t, at, end}; numerals: "$53 million.", "8 years.", "December 1,", "96.", "$158 billion,",
  "99.5%", "December 31, 2034.", "$156 billion", "8 years.", "$19 billion", "July 2026,", "73,", "71", "68.", "$60 billion", "1986,",
  "60 years"). Timings ONLY via `wAt("word", afterFrame)` / `wEndAt` from ./windows.

## The station contract (one file per station: `src/w3d/st_<id>.tsx`; helpers prefixed with your letter: `a_*.ts(x)` …)
```ts
export const ST = { id, origin: [x, 0, z], from, to, light: { target: [x, 0, z] /*local*/, shadowBox, keyI, fillI, rimI?, key?: [x,y,z] }, lightGain?: (f) => k,
                    shots, Scene, Overlay?, sfx };
//  from = WIN()[id].start - 8, to = WIN()[id].end + 8          (import { WIN, wAt, wEndAt } from "./windows")
//  shots: () => [{ a, b, pos, target, fov, arc?, raw?, cut? }] — WORLD coordinates (add origin), film frames.
//         THE FIRST SHOT IS A CUT at the window start: { a: start, b: start, cut: true, pos, target, fov } (hook: no cut, frame 0 already moving).
//         Your LAST shot keeps the camera moving gently through end + 8.
//  Scene: ({ f }) => <R3F content in LOCAL coordinates>;  sfx: () => [cueAt(name, frame, durFrames, volume)] (import { cueAt } from "../bnx/SfxLayer")
```
1 unit = 1 metre; ground y 0; build at your origin, keep everything within ~60 m of it. Every timing from `wAt("word", afterFrame)` — never typed
frame numbers. Word list: `<real>/src/w3d/take.ts` (WORDS: {t, at, end}; numbers appear as numerals: "10%", "$500 billion.", "$800.", "41,",
"April 1, 1976,", "45%", "10", "50 computers.", "$15,000", "$1,500", "November 27, 2026,", "$5.2 trillion.", "92,", "$500.", "January 2026,",
"$2.5 million.").

## Windows (film frames; `end` = next start) and owners
| id | window | owner | origin | line |
|---|---|---|---|---|
| hook | 0–210 | A | [0,0,0] | Warren Buffett's three children now have to give away about $53 million. Every day. For 8 years. |
| news | 210–499 | B | [400,0,0] | Buffett passed away on December 1, at 96. His fortune is put at about $158 billion, almost all of it in Berkshire Hathaway shares. |
| plan | 499–718 | C | [800,0,0] | He didn't leave it to them. 99.5% goes to charity, and his children decide where: Susie, Howard and Peter. |
| catch | 718–943 | C | [800,0,0]* | All three have to agree on every gift. And every share has to be given away by December 31, 2034. |
| math | 943–1137 | D | [1200,0,0] | That's about $156 billion in about 8 years. Roughly $19 billion a year. |
| why | 1137–1410 | B | [400,0,0]* | He set that date in July 2026, for one reason: My children are unfortunately growing older. They're 73, 71 and 68. |
| before | 1410–1522 | E | [1600,0,0] | He'd already given away more than $60 billion while he was alive. |
| rule | 1522–1762 | E | [1600,0,0]* | Back in 1986, he said a rich parent should leave their children enough money … but not so much that they could do nothing. |
| line | 1762–2012 | A | [0,0,0]* | He spent 60 years building the fortune. His children have eight to give it away. (the BANKER$ close covers the world from ~1916) |
(* same set as the owner's other station — a different corner / framing — or its own origin ±100 m.)

## What each station shows (PLAN.md has the table; these are the builder notes)
- **A — hook + line (THE CALENDAR VAULT).** A foundation's marble vault / loading bay at night: polished dark floor, steel-blue walls, warm
  sconces, a wide steel door to the dock with a lit opening (cool light beyond, blue fog — never a white glow). On the wall a LARGE tear-off DAY
  CALENDAR (a real block calendar: brass header plate, thick pad of pages, each page THURSDAY / DECEMBER / 3 / 2026 in its real layout, the
  torn edges of past pages at the top). In front, on a pallet, a block of banded $100 bricks (instanced, `public/bill100.png`; 53 bricks of
  $1,000,000 each, wrapped with a paper band printed $53,000,000) — frame 0 already moving (a slow glide toward the pallet and calendar).
  "$53 million." = the band reads $53,000,000 (it is legible as the word lands). "Every day." = the calendar's top page tears off and drops/floats
  down, and the pallet glides out through the door on its track (a real pallet jack / floor rollers, it moves at a believable pace).
  "For 8 years." = the pages riffle fast; the calendar's YEAR plate rolls 2027 … 2034 (a flip-plate), landing on 2034 as "years." ends.
  Hold a settled framing on the calendar for the boundary. LINE (callback): the same vault: along the wall, 60 thick blocks of torn calendar
  pages stacked as a long low wall (each block's spine printed with its year 1965 … 2026, small, legible on the nearest), and ahead of the
  calendar EIGHT fresh calendar pads on a shelf, printed 2027 … 2034, lit warm one after another on "eight". "He spent 60 years building the
  fortune." = a slow lateral glide along the 60 blocks; "His children have eight to give it away." = the camera settles on the eight pads.
  Keep the last shot gentle (the integrator's BANKER$ outro pulls back over it).
- **B — news + why (THE DESK).** A dark walnut desk at night in an Omaha office (a warm green-shaded banker's lamp — practical light only, a
  leather blotter, a fountain pen, a window with blue night beyond). NEWS: the morning newspaper lying on the blotter: masthead in plain type
  (an invented neutral name: THE OMAHA MORNING POST — no real masthead art), date line WEDNESDAY, DECEMBER 2, 2026, the headline WARREN E.
  BUFFETT, 1930–2026, a dek "Berkshire Hathaway's chairman emeritus passed away on December 1 in Omaha, at 96" (no photo — a column rule and body
  text instead; the body text describes neutral facts from FACTCHECK only), and a second headline FORTUNE PUT AT ABOUT $158 BILLION that the
  camera reaches on "$158 billion,". Then the camera glides on to a neat stack of engraved share certificates beside it: BERKSHIRE HATHAWAY
  INC. · CLASS A COMMON STOCK (green guilloche border, an engraved vignette of a generic allegorical building — no person — and the word
  SHARES), lighting under the lamp on "Berkshire Hathaway shares.". WHY: the same desk: a single sheet, the real Berkshire Hathaway news release
  of July 14, 2026 (letterhead BERKSHIRE HATHAWAY INC. / NEWS RELEASE, FOR IMMEDIATE RELEASE July 14, 2026, and the real text from
  FACTCHECK — "My goal is to dispose of all of my Berkshire shares within about eight years. As I explained last year, my children are
  unfortunately growing older. I have every hope that the three of them are able to carry out the disposal of my shares by December 31,
  2034."). "July 2026," = the date line; the camera pushes in until the line "my children are unfortunately growing older" fills the frame
  (it brightens as a pen underlines it, on "growing older"). "They're 73, 71 and 68." = three brass desk name plates in a row on the desk:
  SUSIE · 73, HOWARD · 71, PETER · 68 — each plate's age lands on its number word.
- **C — plan + catch (THE BOARDROOM).** A foundation boardroom at night: a long walnut table, leather chairs, blue windows, warm wall sconces.
  PLAN: arrival = the camera lands on the top certificate of a share-certificate stack on the table (matching B's last frame) and pulls back.
  "He didn't leave it to them." = the stack sits beside three empty chairs; "99.5% goes to charity," = the stack splits: a tall block whose
  band is printed 99.5% · TO CHARITY slides along the table away from a thin sliver banded 0.5%; "his children decide where: Susie, Howard and
  Peter." = three brass name plates on the table before three chairs (SUSIE, HOWARD, PETER) light warm in turn on each name. CATCH: the room's
  wall vault — a polished steel vault door set in the panelling with THREE key locks in a row engraved SUSIE / HOWARD / PETER, three keys in
  them; "All three have to agree on every gift." = the three keys turn together (on "agree"), the handle spins and the bolts withdraw; "And
  every share has to be given away by December 31, 2034." = the camera moves to the vault's brass time-lock dial (a real vault time lock:
  glass-fronted clock movements) engraved/set to DEC 31 2034, which lands on "2034."; settle on the dial for the hard cut.
- **D — math (THE HOURGLASS).** A tall brass-and-glass hourglass (≈ 1.2 m) on a dark marble plinth in a quiet hall, real glass (transmission
  or a good fake: rim light, refraction look, caustic-free), sand that really runs (the upper cone sinks, the lower pile grows, a falling
  stream). The brass base plate reads $156 BILLION and below it 2026 — 2034 (lands on "$156 billion"); eight fine year rings etched on the
  lower bulb (2027 … 2034) — "in about 8 years." = the rings light up one after another; "Roughly $19 billion a year." = the first ring (2027)
  glows and a small brass tag on it reads ≈ $19 BILLION. Arrival: a hard cut from C's settled time-lock dial to a settled framing of the
  hourglass; the last shot settles for B's hard cut.
- **E — before + rule (THE ARCHIVE + THE READING CORNER).** BEFORE: an archive room: a long shelf of identical dark-blue cloth binders, spines
  stamped GIFTS 2006, GIFTS 2007 … GIFTS 2026 (21 binders, a real annual run), a brass shelf plate MORE THAN $60 BILLION GIVEN that lights on
  "$60 billion". Arrival: the camera lands on a sheet of paper (a gift letter on the shelf's ledge, typed text "Gift of Berkshire Hathaway Class
  B shares …", neutral, no figures) matching B's last frame, and pulls back along the binders. RULE: the same room's reading corner: a side
  table with a 1986 magazine lying open (plain type FORTUNE, SEPTEMBER 29, 1986 — no logo art; the article "SHOULD YOU LEAVE IT ALL TO THE
  CHILDREN?" in real magazine layout: columns of body text, a big pull quote in serif italic: "enough money so that they would feel they could
  do anything, but not so much that they could do nothing" — Fortune's exact words, attributed — WARREN BUFFETT). "Back in 1986," = the
  cover/date; the camera pushes in slowly onto the pull quote; "anything," and "nothing." light their words. The last ~20 f: the pull quote's
  paper fills ≥ 70 % of the frame (A lands on the calendar page).

## Boundaries (each a designed match cut or a hard cut between SETTLED slow framings — rule 19: no sky, no lamp/glow zooms)
1. hook → news: A settles on the calendar's page (DECEMBER 3 · 2026) filling ≥ 60 % · B lands on the newspaper page at a similar size and glides.
2. news → plan: B pushes into the top certificate's paper (fills ≥ 70 %) · C lands on the top certificate of the stack on the boardroom table, pulls back.
3. plan → catch: C designs (one room; one continuous glide from the name plates to the wall vault, or a hard cut between settled framings).
4. catch → math: C settles on the time-lock dial · D opens settled on the hourglass (hard cut).
5. math → why: D settles · B opens settled on the release sheet on the desk (hard cut).
6. why → before: B ends settled on the three name plates · E opens settled on the binder shelf (hard cut).
7. before → rule: E designs (one room).
8. rule → line: E pushes into the pull quote's paper (fills ≥ 70 %) · A lands on the stacked calendar pages (paper) and pulls back.

## Camera, motion, sound (Timur's rules — each is from a glitch he saw)
- One smooth glide per sentence; shots OVERLAP (start the next 6–10 f before the previous ends); no back-and-forth; once a framing pulls back it
  holds or keeps going back until one final move; never through geometry, never onto a blank surface; keep the whole construction in frame
  while it means something; frame close-ups from ≥ ~1 m when the camera must leave them; things that fall come to rest ON surfaces.
- Measure: `bash scratchpad/camdump.sh` then `python3 scratchpad/camjerk.py out/cam_s.json 12` (jerk ≤ 12 px/f² inside your stations) and
  `python3 scratchpad/camstat.py out/cam_s.json`.
- Sound: subtle synced context sounds only on visible actions (paper tear, the pallet's rollers, page riffle, a pen, keys turning, bolts, the
  sand's hiss, a binder, a magazine page), starting/ending with the action, vol ≈ 0.15–0.5 (`ls public/sfx`; SfxLayer table in
  src/bnx/SfxLayer.tsx). No pings, no camera whooshes, no ambience beds.
- Renderable: merged/instanced geometry, canvas textures ≤ 2048 px, no per-frame geometry rebuilds, no transparent sorting surprises (use
  alphaHash or opaque where possible), and NO coplanar faces (z-fighting flickered four times in V39: separate faces by ≥ 5 mm, recess kicks).

## Where to work
- REAL project (read-only for you; never git): `/home/user/bankers/Bankers/Videos/Video 41 — Buffett Fortune/` (= `<real>`).
- Your mirror `/home/user/mirrors41/<LETTER>/`: `mkdir -p M && cd <real> && tar cf - --exclude=./node_modules --exclude=./out --exclude=./delivered . | (cd M && tar xf -)`;
  `ln -sfn "<real>/node_modules" M/node_modules`; `mkdir -p M/out`. Set the mirror's `src/w3d/stations.tsx` STATIONS to YOUR stations (story
  order) — the V40 st_*.tsx files there are references; do not edit them. Main.tsx's outro needs ≥ 1 shot: fine with yours.
- Checks: `npx tsc --noEmit -p .` clean; stills `STILL_OUT=out/s PORT_STILL=<port: A 5981 / B 5982 / C 5983 / D 5984 / E 5985> node scratchpad/still38.mjs
  --scale 0.4 <frames…>` (~10–60 s a frame; five builders share the CPU — render what you need and LOOK at each PNG: every beat, each boundary
  frame on your side, every printed figure at the frame it lands, the lighting/shadow check above, and a 6-frame strip over your fastest move).
  Run `node scratchpad/texcheck.mjs <one frame per station>` once at the end (PORT_STILL as above): it must say CLEAN.
- Never render the film, never publish, never commit/push, never call ElevenLabs/Higgsfield or any paid service; touch nothing outside your mirror.

## Report (tight)
Your files (mirror paths); per station: what a viewer sees with the frames of each beat, the shots, the boundary designs on your side (and what
you assumed of the neighbour), where each figure lives and the word it lands on, the LIGHTING of each main subject (key/rim/shadow box,
contact shadows) and the still frames that prove it, sound cues (frame, sound, vol, what it's on), camjerk/camstat numbers, texcheck result,
anything unsure.
