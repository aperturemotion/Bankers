# V40 BUILD BRIEF — "The Man Who Walked Away From 10% of Apple" (Ronald Wayne) — Bankers 3-D World, cinematic rules

You are one of five builders (A–E). Each builds a few STATIONS (places in ONE WebGL world) for a 77.4-s vertical film (1080×1920, 30 fps),
in YOUR OWN mirror of the project. The integrator copies your files into the real project afterwards. The film is due for Timur's review in
the Studio today — quality matters, and so does finishing: deliver working, checked stations within ~2.5 hours.

## Read first (do not skip)
- `<real>/PLAN.md` (the film, every station's content), `<real>/FACTCHECK.md` (every figure/date/word you may print), `<real>/VO_SCRIPT.txt`.
- `/home/user/bankers/Bankers/CLAUDE.md` → "★★★★ 2026-11-25 — THE BANKERS 3-D WORLD STYLE" (A–F) and "★★★★★ 2026-11-27 — CINEMATIC 3-D WORLD:
  TIMUR'S STYLE PREFERENCES" rules 1–18. They are binding. In short: slow cinematic glides always on a subject; seamless transitions (no fades);
  blue fog closes every distance; MORE BLUE (warm only in small practical lights); the main visual casts/receives real shadows and is DETAILED
  (plus hand-placed fake contact shadows where real ones can't reach); NO floating 2-D text, labels, counters, panels or photos — figures and
  names live ON real objects in their real typography, landing on the spoken word; real legible text on every printed surface (never grey
  lines); no stray graphic lines; subtle synced context sounds only on visible actions; NO pings; NO camera whooshes (the integrator adds them).
- The engine (your mirror's `src/w3d/`): `kit.tsx` (World3D, makeCam, smoothCam, HouseLights, Sky, Glow, canvasTex, std/phys, ease/easeOut,
  rnd, FOG), `print_type.tsx` (real typography on canvas), `money.tsx` (the real $1 note scan + bundles; `public/bill100.png` is a $100 scan),
  `town_parts.tsx` (V38's small-town building kit), `bld_kit.ts` (architecture helpers), `fonts3d.ts`, and **`p_props.tsx` — the SHARED props**
  (ContractPages, Check "800"/"1500", PriceTag $500): import them, never fork them; ask the integrator for a change.
- V39's finished stations as references for quality and code (READ-ONLY, copy code freely into your own files):
  `<real>/scratchpad/v39_stations/` (st_hook/a_store/a_cart: a lit store interior + spotlight; st_farm/st_gas/b_*: houses, a gas station,
  snow, trees, a car; st_diner/c_diner: a booth, food, a guest check written in ink; st_vault/c_vault: a bank vault; st_shares/c_cert:
  engraved certificates; st_lehman/d_board: an LED board; st_will/d_hosp/d_bratt: a street with buildings; d_money: pallets of $1 bundles).
  Also V38's: `/home/user/bankers/Bankers/Videos/Video 38 — Selbees Lottery/src/w3d/` (st_store, st_road, st_globe, st_state_house …).
  The quality bar is V39 as Timur accepted it on 29 Nov: detailed, realistic, instantly readable objects, warm practical lamps in a blue world.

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
| hook | 0–291 | A | [0,0,0] | In 1976, he owned 10% of Apple. 10% of Apple is worth over $500 billion. He walked away with $800. |
| atari | 291–430 | B | [400,0,0] | Ronald Wayne was 41, a draftsman at Atari, where he met Steve Jobs. |
| start | 430–567 | C | [800,0,0] | On April 1, 1976, Jobs and Wozniak started Apple. |
| contract | 567–724 | B | [400,0,0]* | Wayne typed the contract: 45% each for them, 10 for him, to break the tie. |
| mark | 724–820 | B | [400,0,0]* | He drew Apple's first logo and wrote its first manual. |
| order | 820–996 | C | [1100,0,0] | Then came a big order: 50 computers. Jobs borrowed $15,000 for parts. |
| debt | 996–1144 | C | [800,0,0] | In a partnership, every partner owes every debt. The Steves had little to lose. |
| house | 1144–1234 | D | [1500,0,0] | Wayne had a house, and had already lost a slot machine company. |
| exit | 1234–1471 | D | [1500,0,0]* | Eleven days in, he quit. Jobs mailed him a check for $800. A year later, he took $1,500 more to give up any claim. |
| cost | 1471–1678 | E | [2200,0,0] | On November 27, 2026, Apple closed at a record: $5.2 trillion. |
| ending | 1678–1824 | D | [1800,0,0] | At 92, Wayne relies on Social Security. He says he doesn't regret leaving. |
| sale | 1824–1978 | E | [2500,0,0] | But one sale stung. Later, he sold his copy of the contract for $500. |
| auction | 1978–2094 | E | [2800,0,0] | In January 2026, it sold for $2.5 million. |
| line | 2094–2323 | A | [0,0,0] | He doesn't regret the $500 billion. He regrets the $500.  (the BANKER$ close covers the world from ~2227) |
(* a station may share its set with another of yours: same origin, a different corner / framing; or give it its own origin ±100 m.)

## What each station shows (PLAN.md has the table; these are the builder notes)
- **A — hook + line (the money tower).** A tall GLASS display tower (x-ray shell, white rim light) on a dark stone plinth engraved APPLE (plain
  type), filled with real banded $100 bundles (`public/bill100.png` face; instanced; ten storeys separated by thin glass floors), standing on a
  dark polished floor in blue fog. Frame 0 already moving: a slow crane down the face toward the top storey. "10%" (wAt "10%") → the TOP storey
  lights from inside in Bankers blue (#4D8ED9/#B3CEEF), the rest stays steel-blue; on "$500 billion." a printed band round the top storey reads
  OVER $500 BILLION (it rolls into view / lights); on "$800." the camera descends the full height (slow, eased, ≥ 50 f) to the floor at the
  plinth's foot where ONE $800 check (`<Check which="800" />`) lies — small against the tower. ≤ 6 elements. Exit: the last shot pushes in on the
  check's paper (see Boundaries). LINE (callback): the same set — the tower in the fog, its top storey still lit; at the plinth's foot where the
  check was, now the contract (`<ContractPages fan={0.35} />`) with the $500 tag (`<PriceTag />`) on it. "He doesn't regret the $500 billion."
  = the tower (top storey); "He regrets the $500." = the camera settles on the tag. Hold, then the integrator's outro pulls back; keep your last
  shot gentle and keep the frame on the tower+contract composition.
- **B — atari, contract, mark (1976 interiors, one office set if you like).** Atari's engineering floor at night: drafting table (parallel rule,
  adjustable arm lamp — warm practical — vellum with a real cabinet drawing and title block "ATARI INC." / "DRAWN: R. G. WAYNE"), a few arcade
  cabinets in the background (generic: no real game artwork), ATARI in plain capitals on a wall/door sign. "41," can be printed on nothing —
  do not invent a figure; the place is named by its sign. CONTRACT: an IBM-Selectric-style electric typewriter (generic, unbranded or plain
  "ELECTRIC") on Wayne's desk typing PAGE 1 of the shared contract (draw your own animated page texture with the SAME text/layout as
  p_props' page 1, revealing line by line as the carriage moves, OR show `contractTex(0, false)` with a mask that reveals rows) — the rows
  45% / 45% / 10% land on "45%" and "10" (wAt). MARK: the drafting table again: an ink pen finishing an ornate oval-framed pen-and-ink drawing of a
  TREE WITH ONE APPLE (your own drawing — never the real Newton artwork; no person in it), and beside it the typed cover "APPLE-1 OPERATION
  MANUAL" (plain type). Arrivals/exits per Boundaries.
- **C — start, debt (one garage set) + order (the Byte Shop).** START: a suburban garage at night, door up, light spilling on the drive, a
  workbench with an oscilloscope, soldering iron, parts bins, a bare printed-circuit board; a wall calendar APRIL 1976 (real calendar layout:
  April 1976 began on a Thursday). ORDER: a small 1970s computer store front "THE BYTE SHOP" (plain type), inside: the counter with a purchase order
  reading 50 APPLE-1 @ $500 (on "50 computers."), and then a parts-supplier credit slip / invoice $15,000 (on "$15,000"). DEBT: back in the
  garage: that $15,000 invoice pinned above the bench, the bench crowded with parts boxes; "every partner owes every debt" — three shadows? NO
  people: show it with the invoice and the contract's signature page (`contractTex(2)`) side by side on the pinboard; "The Steves had little
  to lose" — the bare garage (an empty cash box?) — keep it simple and real.
- **D — house, exit (Wayne's house) + ending (Pahrump).** HOUSE: a 1970s California ranch house at blue hour (low roof, carport, a mid-70s car,
  lit windows); in the open garage a dusty old upright slot machine under a work light (generic, no brand). EXIT: "Eleven days in, he quit." =
  a typed one-page amendment dated APRIL 12, 1976 on his desk (plain typed text: "AMENDMENT … RONALD G. WAYNE … withdraws as a partner …";
  no signatures copied); "Jobs mailed him a check for $800." = the mailbox at the kerb, an envelope, the `<Check which="800" />`; "A year later
  … $1,500" = the second `<Check which="1500" />` laid beside it. ENDING: a small single-storey house in the Nevada desert at dusk (creosote
  bushes, gravel yard, a mailbox), a warm lamp in the window, the sky in blue fog.
- **E — cost (Nasdaq), sale (dealer), auction (Christie's).** COST: the Nasdaq MarketSite tower (the curved, 7-storey LED cylinder on the
  corner of Times Square) at night — build it as the real building (CLAUDE.md landmark rule); its LED wrap reads (in its own LED type) APPLE ·
  RECORD CLOSE · $5.2 TRILLION, with NOV 27, 2026 — the $5.2 TRILLION lands on "$5.2 trillion." SALE: a collectibles dealer's glass counter
  (stamps, coins, autographs in sleeves), a desk lamp; the contract (`ContractPages`) slides across the glass and the `<PriceTag />` $500 is laid
  on it on "$500." AUCTION: a Christie's saleroom (rostrum with CHRISTIE'S in plain type, rows of chairs — no people — a currency board on the
  wall) ; the contract in a glass case on a stand; the board rolls to $2,500,000 on "$2.5 million."; a gavel strikes once.

## Boundaries (every one a designed match cut; owner of the outgoing side shapes its last ~20 f, owner of the incoming side its first shot)
1. hook → atari: A pushes into the $800 check's paper (fills ≥ 70 % of the frame) · B lands on the vellum drawing on the drafting table at the same
   size and pulls back.
2. atari → start: B tilts up/out of Atari's window into the navy night sky · C starts in the navy sky above the garage and cranes down onto it.
3. start → contract: C pushes into the workbench's wood · B lands on the wood desk top beside the typewriter and pulls back.
4. contract → mark: B (paper → paper): typed page to the drafting sheet.
5. mark → order: B pushes into the manual's cover paper · C lands on the purchase order paper on the Byte Shop counter.
6. order → debt: C: the $15,000 slip fills the frame · the same slip pinned in the garage.
7. debt → house: C cranes up out of the garage into the sky · D starts in the sky and cranes down onto Wayne's house.
8. house → exit: D designs it (one set).
9. exit → cost: D cranes up into the sky from the mailbox · E starts high over Times Square and descends to the tower.
10. cost → ending: E rises/tilts into the night sky · D starts in the desert dusk sky and cranes down onto the house.
11. ending → sale: D pushes into the lit window's warm glow · E lands on the dealer's warm desk lamp and pulls back.
12. sale → auction: E (paper → paper: the contract on the counter → the contract in the case).
13. auction → line: E pushes into the contract in its case · A lands on the contract lying at the tower's foot and pulls back.
A "sky" match: the outgoing frame is ≥ 80 % navy sky (Sky + fog) for its last ~6 f; the incoming first frame likewise.

## Camera, motion, sound (Timur's rules — each is from a glitch he saw)
- One smooth glide per sentence; shots OVERLAP (start the next 6–10 f before the previous ends); no back-and-forth; once a framing pulls back it
  holds or keeps going back until one final move; never through geometry, never onto a blank surface; keep the whole construction in frame
  while it means something; frame close-ups from ≥ ~1 m when the camera must leave them; things that fall come to rest ON surfaces.
- Measure: `bash scratchpad/camdump.sh` then `python3 scratchpad/camjerk.py out/cam_s.json 12` (jerk ≤ 12 px/f² inside your stations) and
  `python3 scratchpad/camstat.py out/cam_s.json` (copy camstat.py from V39's scratchpad if missing).
- Sound: subtle synced context sounds only on visible actions (typewriter keys/return on the typing; pen on paper; the mailbox flap; paper
  slides; the gavel; an LED roll), starting/ending with the action, vol ≈ 0.15–0.5 (`ls public/sfx`; SfxLayer table in src/bnx/SfxLayer.tsx).
  No pings, no camera whooshes, no ambience beds.
- Renderable: merged/instanced geometry, canvas textures ≤ 2048 px, no per-frame geometry rebuilds, no transparent sorting surprises (use
  alphaHash or opaque where possible), and NO coplanar faces (z-fighting flickered four times in V39: separate faces by ≥ 5 mm, recess kicks).

## Where to work
- REAL project (read-only for you; never git): `/home/user/bankers/Bankers/Videos/Video 40 — Ronald Wayne/` (= `<real>`).
- Your mirror `/home/user/mirrors40/<LETTER>/`: `mkdir -p M && cd <real> && tar cf - --exclude=./node_modules --exclude=./out --exclude=./delivered . | (cd M && tar xf -)`;
  `ln -sfn "<real>/node_modules" M/node_modules`; `mkdir -p M/out`. Set the mirror's `src/w3d/stations.tsx` STATIONS to your stations (story
  order). Main.tsx's outro needs ≥ 1 shot: fine with yours.
- Checks: `npx tsc --noEmit -p .` clean; stills `STILL_OUT=out/s PORT_STILL=<port: A 5981 / B 5982 / C 5983 / D 5984 / E 5985> node scratchpad/still38.mjs
  --scale 0.4 <frames…>` (~10–60 s a frame; five builders share 4 cores — render what you need and LOOK at each PNG: every beat, each boundary
  frame on your side, every printed figure at the frame it lands, and a 6-frame strip over your fastest move).
- Never render the film, never publish, never commit/push, never call ElevenLabs/Higgsfield or any paid service; touch nothing outside your mirror.

## Report (tight)
Your files (mirror paths); per station: what a viewer sees with the frames of each beat, the shots, the boundary designs on your side (and what
you assumed of the neighbour), where each figure lives and the word it lands on, shadows/detail, sound cues (frame, sound, vol, what it's on),
camjerk/camstat numbers, the stills you looked at, anything unsure.
