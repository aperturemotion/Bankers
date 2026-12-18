# V45 BUILD BRIEF — "The First Trillionaire Isn't One Anymore" (Elon Musk's 2026) — Bankers 3-D World, MAXED OUT

You are one of six builders (A–F). Each builds one to three STATIONS (places in ONE WebGL world) for a 69.9-s vertical film (1080×1920, 30 fps),
in YOUR OWN mirror of the project. The integrator copies your files into the real project afterwards, renders the film, reviews it and upgrades
it. Finish working, checked stations within ~2.5 hours; quality is the point of this film.

## ★★★ WHAT TIMUR ASKED FOR (2026-12-18) — READ TWICE
"MAKE IT AS DETAILED AS POSSIBLE … make the video as smooth as possible, as detailed as possible, like actually max it out … every scene should
be really eye-catching, the hook should be also really really eye-catching and detailed, with anticipation. And also include some awesome
animation, some original, some really detailed and eye-catching, basically max out this video as much as possible." And: "check for every
mistake, for any glitches that I've told you before, for any shaky movement."

**Binding reading (do not skip):** `/home/user/bankers/Bankers/CLAUDE.md`
- the section `## ★★★★★★★ 2026-12-18 — BACK TO THE 3-D WORLD STYLE, MAXED OUT` (≈ line 300): §1 THE RULES IN FORCE and §2 THE MAX-OUT STANDARD
  (items 1–8) — every line of §2 must be true of your stations;
- rule **22 "THE DETAIL STANDARD"** (≈ line 1739, in "CINEMATIC 3-D WORLD: TIMUR'S STYLE PREFERENCES") and rules 1–21 above it.
Then `<real>/PLAN.md`, `<real>/FACTCHECK.md` (ONLY its figures, dates and words may be printed), `<real>/VO_SCRIPT.txt`.

The standard in one paragraph: each station has ONE SHOWPIECE — a physical mechanism, modelled to close-up quality (bevelled edges, fasteners,
seams, engraved legends, real materials), that winds up, acts, overshoots and settles ON the voice's key word, with secondary motion, in a
detailed room of THE EXCHANGE, lit by a key from the upper left with a crisp shadow-map shadow, a contact shadow and a rim light; a
foreground element near the lens, the hero, and a detailed background fading into dense Bankers-blue fog; something small always alive (dust
motes in the beam, a pendulum, a flame, a quivering needle). A still that reads as "boxes in blue fog" is a defect. No still life.

## Hard rules (each from a glitch or a note Timur gave)
- NO PEOPLE, NO LIKENESS: Elon Musk, Bezos, Zuckerberg, Page never appear (no figure, silhouette, photo, portrait). Names may be printed.
  No company LOGO artwork (no SpaceX "X" swoosh, no Tesla "T") — plain engraved lettering only. No politics, no predictions, no advice.
- NO floating 2-D text, labels, counters, panels or photos. Every figure the voice names is printed / engraved / stamped ON an object that
  would really carry it, BIG (cap height ≥ ~5 % of the frame height in the settled framing = ≥ 96 px at 1920), fully inside its border,
  readable above the caption zone (captions sit at y ≈ 1500 of 1920; keep the figure above y ≈ 1350), landing ON the spoken word.
- NO "·" (middle dot) on any printed surface — use a dash, a comma or a new line. No relative dates. US dollars.
- Printed surfaces carry REAL legible text (never grey lines); canvas print via `canvasTex` (kit.tsx) only — never a module-level canvas
  (font race); ≥ 2048 px where the camera gets close; text upright and unmirrored from the camera's side.
- NOTHING COPLANAR: faces ≥ 5 mm apart (z-fighting flickered six times in earlier films); recess panels and kicks; no two transparent
  surfaces sorting against each other (use alphaHash or opaque).
- NO one-frame pops: anything that appears fades/slides/flips in physically; nothing teleports. Rotating parts ≤ ~30°/frame (strobing).
- A re-posed instanced object gets a NEW Matrix4 every render (never mutate a memoised matrix: the MP4 froze in V41).
- Lighting constant through a move; no light or shadow that changes with the camera. Warm colour only in small practical lights; the
  world is BLUE (navy marble, steel-blue walls, brass as the one warm metal).
- Objects rest ON surfaces (never sink, never hover); nothing passes through anything — check numerically where parts meet.
- Curved things ≥ 48 segments where the camera nears them. Bevels on every edge the camera nears (`bevelBox` in mx.tsx).
- Sound: subtle, synced to a VISIBLE action (first and last frame), vol ≈ 0.15–0.5; NO ping, NO bell tone, NO click/tick trains, NO camera
  whooshes (the integrator adds those), no ambience beds.

## The engine and the shared parts (your mirror's `src/w3d/`)
- `kit.tsx`: World3D, makeCam, smoothCam, HouseLights, canvasTex, std/phys, ease/easeOut/smoother/lerp, rnd, FOG, Sky, Glow.
- ★ `mx.tsx` (new, max-out helpers — USE THEM): `spring(f, a, period, damp)` (overshoot + settle), `glide(f, a, tau)` (heavy, no overshoot),
  `anticipate(f, a, b, back, over)` (wind-up → overshoot → settle), `wobble(f, a, amp, period, damp)` (secondary motion), `pendulum`,
  `breathe`, `bounce(f, a, h0, g, e)`, `bevelBox(w, h, d, r, seg)`, `<DustMotes f position box n size color opacity seed />`,
  `<Shaft position r0 r1 h color opacity />`.
- ★ `p45_props.tsx` (SHARED, integrator-owned — IMPORT, never copy or edit): `LOOK` (the one palette), `brass()`, `steel()`, `darkSteel()`,
  `enamel(color)`, `<Rocket45 scale position rotation flame f />` (a generic launch-vehicle model, 1 unit tall, base at y 0, `flame` 0…1),
  `<CertStack45 co="spacex"|"tesla" sheets height position rotation />`, `<CertSheet45 co position rotation />`, `CERT` (0.30 × 0.20 m).
  `p45_cert.ts`: `certTex45(co)` (2048×1366 share-certificate print). If the shared part lacks something you need, wrap it in your own
  component — do not fork it; say so in your report.
- `print_type.tsx` (real typography on canvas: line, para, rule, grain, SERIF/SANS), `money.tsx` + `public/bill100.png` (a $100 scan),
  `h_tex.ts` (V41: marbleTex, marbleLightTex, marbleRough, panelTex, strap textures), `bld_kit.ts`, and V39–V41's finished modules as
  references to copy FROM into your own prefixed files: `d_hourglass.tsx` + `d_hgroom.tsx` (glass, brass, a marble hall), `h_hall.tsx` +
  `h_blocks.tsx` (pilasters, arches, sconces, banded $100 blocks, instancing), `c_vault41.tsx` (machined steel, a time lock),
  `a_calendar.tsx` (a tear-off calendar), `a_counter.tsx` (drum counter wheels), `a_scale.tsx`, `e_arch.tsx`, `b_desk41.tsx`,
  `*_shade.tsx` / `*_fakeshade.tsx` (contact shadows), `st_math.tsx` / `st_hook.tsx` (station examples). The bar: V41's hourglass and
  domino hook, V40's apple and scale — then exceed it.
- Fonts in canvas print: house faces "Anton", "Figtree", "Instrument Serif" (loaded) + SERIF/SANS stacks from print_type.
- The film's words: `src/w3d/take.ts` (WORDS {t, at, end}); numerals as tokens: "June 12,", "$1.1 trillion.", "$1.45 trillion.", "July 27,",
  "$700 billion.", "3 days.", "December 4,", "$36 billion", "December 17,", "$946 billion.", "$54 billion". Timings ONLY via
  `wAt("word", afterFrame)` / `wEndAt` from ./windows — never typed frame numbers (the frames quoted below are for orientation).

## The station contract (one file per station: `src/w3d/st_<id>.tsx`; helpers prefixed with your letter + 45: `a45_*.ts(x)`, `b45_*` …)
```ts
export const ST = { id, origin: [x, 0, z], from, to, light: { target: [x, y, z] /*local*/, shadowBox, keyI, fillI, rimI?, key?: [x,y,z] }, lightGain?: (f) => k,
                    shots, Scene, sfx };
//  from = WIN()[id].start - 8, to = WIN()[id].end + 8          (import { WIN, wAt, wEndAt } from "./windows")
//  shots: () => [{ a, b, pos, target, fov, arc?, raw?, cut? }] — WORLD coordinates (add origin), film frames.
//         THE FIRST SHOT IS A CUT at the window start: { a: start, b: start, cut: true, pos, target, fov } (hook: no cut — frame 0 is already
//         moving: start with two shots at a: -10 like V41's st_hook). Your LAST shot keeps the camera moving gently through end + 8.
//  Scene: ({ f }) => <R3F content in LOCAL coordinates>;  sfx: () => [cueAt(name, frame, durFrames, volume)] (import { cueAt } from "../bnx/SfxLayer")
```
1 unit = 1 metre; ground y 0; build at your origin, keep everything within ~60 m of it. `shadowBox` fitted TIGHTLY round the hero (a loose
box gives blocky shadows). Two stations of one builder in the same room share the origin and the Scene module (mount once per station id;
make sure the room does not double-render where their mount ranges overlap by 16 f — gate the shared room on the station's own window, e.g.
the earlier station draws the room until its `to`, the later one from its `from` only where the earlier is not mounted; V41's st_plan /
st_catch show the pattern).

## Windows (film frames; `end` = next start) and owners
| id | window | owner | origin | words (frame each lands) |
|---|---|---|---|---|
| hook | 0–180 | A | [0,0,0] | In@6 June,@6 Elon@28 Musk@36 became@48 the@57 first@62 trillionaire@73 in@97 history.@104 Six@127 months@133 later,@138 he@158 isn't@161 one.@168 |
| day | 180–423 | B | [400,0,0] | On@184 June 12,@185 SpaceX@216 started@223 trading@237 on@247 the@253 Nasdaq.@256 That@280 day,@285 Bloomberg@307 and@311 Forbes@322 put@335 Musk@343 at@353 about@357 $1.1 trillion.@362 |
| top | 423–573 | C | [800,0,0] | Four@427 days@432 later,@437 at@457 its@460 highest,@464 Forbes@494 had@499 him@506 at@509 about@514 $1.45 trillion.@520 |
| slide | 573–802 | C | [800,0,0] | Then@577 SpaceX@585 shares@607 fell.@617 He@638 called@640 himself@646 a@656 former@665 trillionaire.@679 By@704 July 27,@708 he@746 was@750 below@754 $700 billion.@763 |
| swings | 802–1022 | D | [1200,0,0] | Almost@806 all@814 of@822 it@827 is@831 SpaceX@838 and@849 Tesla@859 stock,@868 so@884 it@894 moves@900 every@909 day.@917 In@935 October,@937 he@958 was@961 a@964 trillionaire@968 again,@981 for@993 3 days.@1000 |
| dec4 | 1022–1202 | D | [1200,0,0] | On@1026 December 4,@1030 both@1062 stocks@1069 fell,@1081 and@1100 he@1103 lost@1107 more@1114 than@1120 $36 billion@1126 in@1172 a@1178 single@1184 day.@1192 |
| now | 1202–1414 | A | [0,0,0] | On@1206 December 17,@1211 Bloomberg@1253 had@1258 him@1268 at@1272 about@1277 $946 billion.@1282 About@1357 $54 billion@1363 short.@1398 |
| lesson | 1414–1658 | E | [1600,0,0] | A@1418 fortune@1424 like@1431 this@1437 isn't@1445 a@1459 pile@1464 of@1471 cash.@1477 It's@1501 a@1508 number@1511 of@1516 shares@1525 times@1534 today's@1548 price.@1562 Change@1583 the@1588 price,@1596 and@1612 the@1616 fortune@1619 changes@1629 with@1641 it.@1648 |
| fair | 1658–1875 | F | [2000,0,0] | He's@1662 still@1666 the@1670 richest@1675 person@1682 alive,@1691 by@1717 a@1721 long@1727 way:@1733 worth@1755 more@1760 than@1768 Jeff@1772 Bezos,@1780 Mark@1802 Zuckerberg@1807 and@1827 Larry@1830 Page@1837 put@1850 together.@1858 |
| line | 1875–2098 | A | [0,0,0] | He@1879 didn't@1881 lose@1892 a@1897 trillion@1904 dollars.@1912 He@1936 lost@1939 the@1945 price@1952 that@1962 made@1972 him@1979 one.@1983 — the voice ends at 1990; the BANKER$ close covers the world from ≈ 2010 |

## THE EXCHANGE — one building (so six rooms read as one world)
Night. Polished dark navy marble floors with pale veining (reflective, roughness ≈ 0.2–0.3), steel-blue panelled walls with pilasters and
cornices, brass (LOOK.brass, `brass()`) for every fitting, warm sconces / green-shaded or brass lamps as small practicals (LOOK.warm), tall
windows of blue night, and beyond everything dense Bankers-blue fog (kit FOG) — never a plain background, never a visible world edge, never
white distance. Each room has its own character (below) but the same materials.

## What each station shows (PLAN.md has the table; these are the builder notes — improve on them, keep the facts and the word sync)
- **A — hook + now + line: THE TRILLION LINE (the film's spine; the hook must have ANTICIPATION).** The great hall of the Exchange: in its
  centre a ≈ 9-m brass-and-glass GAUGE TOWER — a lattice/column mast with an engraved brass scale from $0 to $1.5 TRILLION (a tick every
  $100 BILLION, numerals every $500 BILLION, legend FORTUNE), a toothed RACK up its face, and across it at the $1 TRILLION height THE LINE: a
  horizontal brass beam with a glowing light tube and an engraved plaque $1,000,000,000,000. A CARRIAGE runs on the rack (pinion gear that
  really turns at the rack's speed, guide rollers, a ratchet wheel with a spring pawl, a brass pointer on the scale) and carries the shared
  `Rocket45` model (≈ 1.2 m) upright on a cradle. Around: marble floor with an inlaid compass/ring, pilastered walls, balcony rail, warm
  sconces, a shaft of light with dust motes down the tower, fog beyond.
  HOOK (0–180): frame 0 is ALREADY MOVING and already the hero shot: low and close, looking up the tower — the rocket's engine is lit
  (`flame`), the pinion is turning, the carriage is climbing straight at the glowing LINE just above; the camera rises with it. The viewer
  waits: will it cross? It crosses ON "first trillionaire" (62–73): the line FLARES (emissive up, eased — not a white frame), a hinged brass
  plate FIRST TRILLIONAIRE (under it, smaller: JUNE 12, 2026) flips up on its spring beside the line and quivers, a burst of ticker-tape
  confetti drifts down, the carriage overshoots a little and settles above the line by "history." (104). "Six months later," (127–150): the
  engine dies (flame → 0, a wisp), the carriage HANGS on its pawl, a month drum on the mast rolls JUN → DEC (six flips, each landing).
  "he isn't one." (158–175): the pawl lifts, the carriage drops back UNDER the line — the ratchet catches it with a bounce (`bounce`/`spring`),
  the pointer stops below the plaque, the line's light dims to off, the FIRST TRILLIONAIRE plate falls flat. Settle by ≈ 176 (hard cut at
  180 from a settled framing in which the rocket below the dark line reads at a glance).
  NOW (1202–1414): the tower again, a calm framing that shows the pointer and the line together. A date plate on the mast DECEMBER 17, 2026
  and a maker-style plate BLOOMBERG BILLIONAIRES INDEX land with their words; the carriage's read-out (a brass drum counter on the carriage,
  3 big wheels + the engraved word BILLION, $ sign engraved) rolls and settles on **$946 BILLION** on 1282 (the pointer sits at 946 on the
  scale, visibly just under the line). "About $54 billion short." (1357–1398): a brass CALIPER (a real vernier/gap gauge on a swing arm)
  swings in, its jaws close — one on the LINE, one on the pointer — with a small overshoot, and its engraved slide plate reads
  **$54 BILLION SHORT** on 1363; hold. Hard cut out at 1414 from a settled framing.
  LINE (1875–2098): the whole tower, wide and beautiful, the camera slowly pulling back (one move, no reversal — the integrator's outro
  continues the pull-back along your last shot's view direction, so keep the last shot gentle and still pulling back): the line dark, the
  rocket below it. "a trillion dollars." (1904–1912): the plaque $1,000,000,000,000 catches a soft light. "He lost the price" (1939–1952):
  a paper PRICE TAG on a string tied to the rocket (a real swing tag: reinforced hole, string, printed PRICE in big type, a hand-set figure
  window left blank or the words TODAY'S PRICE) swings round on its string to face the lens ON "price" and settles with a damped swing.
  From ≈ 2010 the world dims under the close: keep the composition centred, nothing new after 1990.
- **B — day: THE OPENING BELL (180–423).** The Exchange's bell rostrum: a marble-and-brass balcony/podium with a polished brass OPENING BELL
  on a yoke, struck by a CAM-DRIVEN STRIKER (a motor-less clockwork look: a cam wheel turns, lifts the spring-loaded hammer, the lobe drops
  it — wind-up, strike, rebound, the bell swings a few degrees and rings down with a damped wobble). On the rostrum a desk tear-off
  CALENDAR reading FRIDAY / JUNE 12 / 2026 (lands on 185 — the previous page flips over just before). Behind/above: a big SPLIT-FLAP BOARD
  (rows of mechanical flaps in a brass frame; every flap really rotates through intermediate characters, rows finish left to right with a
  flutter) that flaps to: row 1 SPACEX (216), row 2 NASDAQ: SPCX (256), then "That day," row 3 BLOOMBERG   $1.1 TRILLION and row 4 FORBES
     $1.1 TRILLION — the names landing on their words (307, 322) and both figures landing ON "$1.1 trillion." (362). Optional real detail
  rows (small, from FACTCHECK): FIRST TRADE $150 / CLOSE $160.95. The bell is struck ON "started trading" (223–237); after it ticker-tape
  confetti falls through the key light (instanced paper slips that tumble and come to rest ON the floor and rostrum). The $1.1 TRILLION
  rows must be the biggest thing in the settled last framing. Open settled (hard cut in at 180), close settled (hard cut out at 423).
- **C — top + slide: THE CHART RECORDER (423–802, one room, one continuous camera between the two windows).** The Exchange's records room:
  on a marble console a large brass STRIP-CHART RECORDER — a roll of gridded paper (≈ 0.6 m wide) fed over a platen between two rollers
  that turn, a pen carriage on polished rods with an ink line that is really drawn as the paper advances, glass side panels, knurled knobs,
  a maker's plate THE FORTUNE RECORDER. The paper's printed grid carries horizontal levels engraved/printed on a brass side scale:
  $700 BILLION, $1 TRILLION (a heavier printed line), $1.45 TRILLION, and date ticks along the feed: JUN 12, JUN 16, JUN 25, JUL 24, JUL 27.
  THE LINE PASSES ONLY THROUGH THE REAL POINTS (FACTCHECK): JUN 12 $1.1T → JUN 16 peak $1.45T → JUN 25 below $1T ($962B) → JUL 27 $695.7B,
  smooth between them (no invented peaks).
  TOP: "Four days later," — the pen climbs from the JUN 12 point; "at its highest," — it reaches the top and pushes a brass DRAG POINTER
  (a max-marker riding the same rod, left behind when the pen turns back) up to the peak; ON "$1.45 trillion." (520) a hinged brass flag on
  the drag pointer snaps out: **PEAK $1.45 TRILLION** / FORBES, JUNE 16 (big, readable). SLIDE: "Then SpaceX shares fell." (577–617) — the
  paper feeds, the pen falls away from the drag pointer, crossing back under the $1 TRILLION line. "He called himself a former
  trillionaire." (638–679): beside the recorder a cream desk CARD on a small brass easel reads TRILLIONAIRE (big serif caps; under it, small:
  POSTED JULY 24, 2026) — a brass lever STAMP PRESS comes down ON "former" (665) with a squash and a rebound and leaves **(FORMER)** in
  ink above the word (his exact words were "(Former) Trillionaire"); the ink is slightly uneven like a real stamp. "By July 27, he was below
  $700 billion." (704–763): back along the paper, the pen reaches the JUL 27 tick and crosses UNDER the $700 BILLION line ON 763; a second
  small flag flips: **BELOW $700 BILLION** / JULY 27. LAST ≈ 20 f: push into the chart PAPER until paper fills ≥ 70 % of the frame (a paper
  match cut: D lands on a certificate's paper at 802). Open settled on the recorder (hard cut in at 423).
- **D — swings + dec4: THE TWO STOCKS (802–1202, one room, continuous).** A private office of the Exchange: a leather-topped partner's desk,
  a green-shaded brass lamp (practical), blue windows. On the desk TWO SPRUNG PLATFORM SCALES (brass parcel scales with big round glass
  dials and a needle) — on the left platform a tall `CertStack45 co="spacex"` with the shared `Rocket45` model (≈ 0.35 m, on a small brass
  base) standing on it; on the right a shorter `CertStack45 co="tesla"` with a detailed generic CAR model (your own: a modern fastback
  saloon, ≈ 0.3 m, no badge) on it. SpaceX's stack ≈ 5× Tesla's height (Forbes, June 25: $796B vs $151B — do NOT print those figures). The
  dial faces carry no invented numbers: an arc lettered LOWER — SHARE PRICE — HIGHER, fine ticks, the maker's line, and under each scale an
  engraved plate SPACEX — NASDAQ: SPCX / TESLA — NASDAQ: TSLA. Between/behind the scales a brass TOTAL gauge: a larger dial lettered
  TOTAL FORTUNE with ONE engraved mark **$1 TRILLION** at the top of its arc. A desk FLIP CALENDAR (a real perpetual/flip calendar).
  SWINGS: arrival = the top SpaceX certificate's PAPER fills ≥ 70 % of the frame at 802 (match cut from C's chart paper), pull back and up
  in one move to reveal both scales by "SpaceX and Tesla stock," (838–868, each plate/scale catching the eye on its name). "so it moves every
  day." (884–917): the calendar's pages riffle day by day and with every page BOTH needles jump to a new position and quiver (spring
  overshoot + wobble, never linear), the platforms dip a hair, the stacks' loose top sheets tremble. "In October, he was a trillionaire
  again, for 3 days." (935–1000): the calendar slows on OCTOBER pages — OCT 5, OCT 6, OCT 7 — and for exactly those three pages the TOTAL
  needle sits ABOVE the $1 TRILLION mark (a small warm lamp behind the mark lights); a hinged plate under the dial flips up
  **TRILLIONAIRE AGAIN** on 968–981 and a 3-window day tally beside it fills 1 – 2 – 3 landing ON "3 days." (1000); on OCT 8 the needle
  falls back under the mark and the lamp goes out. DEC4 (1022–1202): the calendar lands on FRIDAY / DECEMBER 4 / 2026 (1030). On the desk
  THE DAY CANDLE — a candlestick chart's candle made real: a tall Bankers-blue wax candle in a brass candle-clock holder with an engraved
  scale OPEN (top) … CLOSE (bottom) and a brass rider; its flame is alive from the start of the room (your "always alive" element; soft warm
  light, never flickering the hero's exposure). "both stocks fell," (1062–1081): BOTH scale needles swing down hard past their marks and
  settle (plates flip beside the dials: SPACEX ABOUT −5 % / TESLA ABOUT −3 %); "he lost more than $36 billion" — ON 1126 a brass plate on the
  candle-clock's base lands: **MORE THAN $36 BILLION**; "in a single day." (1172–1192): the candle burns down its whole scale in one go
  (time-lapse: the wax column shortens smoothly with drips running and freezing, the rider follows it down from OPEN to CLOSE), the flame
  gutters on "day." and a thin smoke wisp rises. Close settled on the candle + plate (hard cut out at 1202).
- **E — lesson: THE MULTIPLYING MACHINE (1414–1658).** The Exchange's counting room. PART 1 "A fortune like this isn't a pile of cash."
  (1418–1477): open settled on a handsome PILE OF CASH — a pallet/plinth stacked with banded $100 bricks (`public/bill100.png`, instanced,
  crisp new notes, paper bands) under a pool of light; ON "isn't" (1445) the bricks FLIP in a travelling WAVE (each turns 180° about its
  long axis on a little pivot, with a spring overshoot, the wave running diagonally across the pile in ≈ 30 f) and their other faces are
  SHARE CERTIFICATES (`certTex45`, both companies mixed ≈ 5 : 1) — by "cash." (1477) the whole pile is certificates; a few loose sheets lift
  and settle. PART 2 (1501–1658), one glide to the machine beside it: a brass-and-steel CALCULATING MACHINE on a marble bench with its gear
  train EXPOSED under glass — left register **SHARES** (number wheels behind a window, engraved under it: NUMBER OF SHARES; a locking pin
  drops in with a snap on "shares" 1525 and an engraved tab reads UNCHANGED), a big cast-brass **×** (1534), the **TODAY'S PRICE** input
  (a large dial with a crank and a needle over an arc lettered LOWER — HIGHER with two engraved marks JUN 12 and DEC 17; lands 1548–1562),
  an **=**, and the **FORTUNE** register: a row of 13 engraved number wheels with a $ and comma separators reading
  $1,100,000,000,000 (Bloomberg, June 12). "Change the price," (1583–1596): the crank winds back (anticipation), turns, the price needle
  moves from JUN 12 to DEC 17; the exposed gears really mesh (tooth counts and directions correct, speeds proportional, a little backlash
  settle). "and the fortune changes with it." (1619–1648): the FORTUNE wheels roll in sequence (carry ripple, each wheel settles with a
  tiny overshoot) down to **$946,000,000,000** (Bloomberg, Dec 17), landing by 1648 — while the SHARES register has visibly NOT moved (its
  pin still in). Do not print any share count or price number other than those in FACTCHECK. The FORTUNE row must be big and whole in the
  settled last framing. Hard cut in at 1414 and out at 1658, both settled.
- **F — fair: THE MEASURE (1658–1875).** The Exchange's measuring hall: a tall engraved BRASS RULE fixed to a marble pier (scale $0 to
  $1,000 BILLION, a tick every $50 BILLION, numerals every $100 BILLION; 1 m = $200 BILLION, so the rule is ≈ 5 m). Beside it HIS COLUMN: a
  ≈ 4.73-m column of gold-banded blocks (each block a banded bundle/ingot-like slab of certificates or notes — your design, to V41's
  h_blocks standard) on a plinth engraved **MUSK $946 BILLION** with a small brass laurel plaque No. 1 — "He's still the richest person
  alive," (1675–1691): open low on the plinth and rise up the column (it keeps going — "by a long way:" 1717–1733 — the top finally
  arriving level with 946 on the rule). "worth more than Jeff Bezos, Mark Zuckerberg and Larry Page" — three shorter columns arrive ON
  their names on three brass FLOOR LIFTS (round brass-rimmed hatches whose iris/leaves open, a hydraulic ram raising each plinth with a
  heavy `glide` and a settle): **BEZOS $368 BILLION** (1.84 m, 1772–1780), **ZUCKERBERG $248 BILLION** (1.24 m, 1802–1807), **PAGE
  $241 BILLION** (1.205 m, 1830–1837), each plinth engraved, each with a distinct band colour in the blue family. "put together." (1850–
  1858): an overhead brass GANTRY (rails, a trolley, a lifting clamp) or sliding carriages STACK the three into ONE column next to his —
  start the move early enough (from ≈ "and Larry Page") that it is heavy, eased and physically plausible, landing with a small settle ON
  "together."; the stacked column's top reads 857 on the rule — a sliding brass index on the rule marks **$857 BILLION TOGETHER** and a
  bracket between the two tops reads **$89 BILLION MORE** (our arithmetic, FACTCHECK). Figures are Bloomberg's of December 17, 2026 — a
  small engraved plate BLOOMBERG, DECEMBER 17, 2026 somewhere legible. Last framing: both columns whole, his clearly taller, the three
  names readable, settled (hard cut out at 1875). The vertical 9:16 frame suits this — use the height.

## Boundaries (hard cuts between SETTLED slow framings, or a paper match cut — never sky, lamp/glow, white frame or haze)
1. hook → day (180): A settled on the rocket under the dark line · B opens settled on the rostrum (calendar + bell).
2. day → top (423): B settled on the board's $1.1 TRILLION rows · C opens settled on the recorder.
3. top → slide (573): C, one continuous move.
4. slide → swings (802): C pushes into the chart PAPER (≥ 70 % of the frame, cream) · D lands on the top certificate's PAPER (≥ 70 %, cream), pulls back.
5. swings → dec4 (1022): D, one continuous move.
6. dec4 → now (1202): D settled on the candle + plate · A opens settled on the tower's pointer + line.
7. now → lesson (1414): A settled on the caliper · E opens settled on the cash pile.
8. lesson → fair (1658): E settled on the FORTUNE row · F opens on his plinth, already rising gently.
9. fair → line (1875): F settled on both columns · A opens on the whole tower, already pulling back gently.
At a hard cut both sides are settled: your last ≈ 12 f before a cut move < 1.5 px/f, and your first shot after a cut starts from rest and eases in.

## Camera, motion, sound
- One smooth glide per sentence; shots OVERLAP (start the next 6–10 f before the previous ends); no stop-and-go, no back-and-forth, no
  reversals; a pull-out is never followed by a dive back in; never through geometry; never onto a blank surface; the whole construction
  stays in frame while it means something; settled framings are CENTRED (hero on the vertical centre line, x 540); the hero occupies the
  upper two thirds (captions at y ≈ 1500, watermark at y ≈ 1745).
- Measure: `bash scratchpad/camdump.sh` then `python3 scratchpad/camjerk.py out/cam_s.json 7` (jerk ≤ 7 px/f² inside your stations) and
  `python3 scratchpad/camstat.py out/cam_s.json`.
- Animation: every move eased (`ease`, `spring`, `glide`, `anticipate`) — no linear ramps, no instant starts/stops; wind-up → action →
  overshoot → settle; secondary motion; sub-step anything fast; check a 6–8-frame consecutive strip of each showpiece (no jitter, no
  teleport). Looping idle motion must be loop-free (incommensurate periods).
- Sounds: `ls public/sfx` (chain, chainshort, coin, d41_sandhiss, data, ee_impact_dramatic_bass_hit, ee_paper_paper_tear_01, flick, gavel,
  ov_chalk, ov_drawer, ov_money_drop, ov_paper_flutter, ov_paper_unfold, sub, thud, typing …). You MAY synthesise a missing sound
  (a ratchet, a low engine rumble, a flap flutter, a stamp thump, a gear whirr) with numpy/ffmpeg (`/home/user/ffbin/ffmpeg`) into
  `public/sfx/<letter>45_<name>.wav` (mono 44.1 kHz 16-bit, ≤ 4 s, peak ≤ −6 dBFS, soft attack; no tonal "ping"/bell tones) — no downloads.
- Renderable: merged/instanced geometry, canvas textures ≤ 2048 px (≤ 4096 for ONE hero print if needed), no per-frame geometry rebuilds of
  heavy meshes, no transparent sorting surprises. A still should render in ≤ ~40 s at 0.4 scale.

## Where to work
- REAL project (read-only for you; never git): `/home/user/bankers/Bankers/Videos/Video 45 — First Trillionaire/` (= `<real>`).
- Your mirror `M=/home/user/mirrors45/<LETTER>`: `mkdir -p $M && cd "<real>" && tar cf - --exclude=./node_modules --exclude=./out --exclude=./delivered --exclude=./.git . | (cd $M && tar xf -)`;
  `ln -sfn "<real>/node_modules" $M/node_modules`; `mkdir -p $M/out`. Set the mirror's `src/w3d/stations.tsx` STATIONS to YOUR stations
  (story order). The old st_*.tsx files there (V41/V40) are references; do not edit them, do not register them.
- Checks (from the mirror): `npx tsc --noEmit -p .` clean; stills `STILL_OUT=out/s PORT_STILL=<A 5981 / B 5982 / C 5983 / D 5984 / E 5985 / F 5986>
  node scratchpad/still38.mjs --scale 0.4 <frames…>` (six builders share 4 CPUs: batch your frames in one call, render what you need and
  LOOK at each PNG with the Read tool): every beat, each boundary frame on your side, every printed figure at the frame it lands (and one
  `--scale 1.0` still of your hero print to prove it is sharp and correctly spelled), the lighting/shadow of each hero, a consecutive strip
  over each showpiece and over your fastest camera move. `PORT_STILL=<port> node scratchpad/texcheck.mjs <one frame per station>` at the end
  must say CLEAN. Disk is tight: never keep more than ~150 stills; delete old ones; never write outside your mirror and its own out/.
- Never render the film, never publish, never commit/push, never call ElevenLabs/Higgsfield or any paid service, never download anything,
  never touch anything outside your mirror. No questions to anyone — decide, and note decisions in the report.

## Report (tight — the integrator reads it instead of your code)
Your files (mirror paths, every new/changed file incl. any public/sfx wav); per station: what a viewer sees with the frames of each beat,
the SHOWPIECE on three frames (wind-up / action / settle) with the still paths, the shots, the boundary designs on your side, where each
figure lives + its cap height in px at 1920 + the word it lands on, the hero's lighting (key/rim/shadowBox, contact shadows), the "always
alive" element, sound cues (frame, sound, vol, what it's on), camjerk/camstat numbers, texcheck result, the settled-frame stills that
prove "eye-catching", anything unsure or unfinished. List which CLAUDE.md §2 items you could NOT fully meet.
