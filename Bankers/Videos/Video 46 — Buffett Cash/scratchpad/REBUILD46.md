# V45 REBUILD (2026-12-19) — "The First Trillionaire Isn't One Anymore" — REAL OBJECTS ONLY

You are one of four builders (T, D, S, V). The film (Bankers 3-D World, 1080×1920, 30 fps, 2098 f, voice + captions + song unchanged) was
handed in yesterday and Timur rejected its pictures. You rebuild part of it in YOUR mirror. The integrator (me) owns windows.ts, Main.tsx,
stations.tsx, kit.tsx, SfxLayer.tsx and copies your files into the real project. Finish working, checked stations in about 2.5 hours.

## ★★★ WHAT TIMUR SAID (2026-12-19) — THIS OVERRIDES EVERY OLDER BRIEF
"those reference videos … they're low quality. We're looking for something a little bit more cinematic … There's so many made up
objects, so many. For example, the scene at 41 seconds. What the hell is that? There's a rocket, there's this thing on the left, there's
another random box on the right. From now on, no made up visuals or objects. Because that just looks like AI. It looks so much like AI.
… There should be logical things that are relevant to the context. For example, at 49 seconds, it says a pile of cash. And what is there
on the screen? There's a pile of cash on the screen. That's logical. That makes sense. There's a vault in the background. That's fine.
But those weird scenes … completely weird. … It's no made up objects. Things should appear one by one. Camera should move around, if
anything. Or switch scenes, okay?"

Binding: `/home/user/bankers/Bankers/CLAUDE.md` section `## ★★★★★★★★ 2026-12-19 — HARD RULE: NO MADE-UP OBJECTS` (read all 7 items),
then §1 "THE RULES IN FORCE" of the 2026-12-18 section below it, and rule 22 "THE DETAIL STANDARD" (grep -n "22\. \*\*(Video 8").
The 2026-12-18 "showpiece mechanism" demand is WITHDRAWN. In short:
1. ONLY REAL, RECOGNISABLE THINGS that exist in that form: a skyscraper's LED screen, a desk, a computer monitor, a phone, a tear-off
   calendar, a share certificate, a newspaper, a bank vault, banded $100 notes on a pallet, a street, snow. NO invented machines, gauges,
   rockets-on-scales, brass plaques on contraptions, flags, stamps, levers, hoists, rulers, lifts, metaphor objects. If you would have to
   explain what an object is, it is made up — leave it out.
2. THE PICTURE IS THE LITERAL THING THE VOICE SAYS (a figure the voice names appears on the real thing that would carry it: a screen, a
   calendar page, a certificate, a tag on a pallet).
3. THINGS APPEAR ONE BY ONE — a framing never opens on a cluster; each new element arrives on its own word (a screen's copy changing, a
   light coming on, the camera moving to it), one at a time.
4. MOTION = THE CAMERA MOVING AROUND REAL THINGS, or a hard cut to the next framing/place. Real things may do what they really do (an LED
   screen changes copy, a chart line draws on a monitor, a phone wakes, a calendar leaf turns, snow falls, steam rises, a lamp is on) —
   nothing else "performs".
5. CINEMATIC, not low-fi: few objects, done beautifully; real materials (glass, brushed aluminium, walnut, leather, paper with fibre and
   print, wet asphalt reflections, LED pixel structure), a motivated key light with real shadows, practical lights, depth (a soft
   foreground element, the subject, a detailed background into Bankers-blue fog), long slow camera moves with parallax, lenses 28–50 mm
   equivalent (fov 24–40 vertical), compositions centred on the vertical centre line. The integrator may add a gentle depth of field.
6. Blue stays the world's colour (Bankers): blue night, blue fog, cool key; warm only in small practicals (a desk lamp, a street light).

## Hard rules (unchanged, each from a past glitch)
- NO PEOPLE, NO LIKENESS (no figure, silhouette, photo, avatar, portrait — names in plain type only). No company LOGO artwork (no SpaceX
  "X", no Tesla "T", no X/Twitter bird or X mark, no Bloomberg/Forbes logos or mastheads — their names in plain type are fine). No politics,
  no predictions, no advice.
- Figures, dates and words printed anywhere: ONLY those in `<real>/FACTCHECK.md` and the extra lines in "Figures you may print" below.
  NO "·" anywhere. No relative dates. Never a Bloomberg and a Forbes figure side by side without each one's name.
- Print via `canvasTex` (kit.tsx) only (font race); ≥ 2048 px where the camera nears; text upright, unmirrored. A texture whose content
  changes per frame is drawn deterministically from `f` (no state carried between frames — the film is rendered in chunks and the
  Studio seeks at random) and cached per distinct state (e.g. key = id + quantised state), never redrawn every frame if unchanged.
- NOTHING COPLANAR (≥ 5 mm), no transparent surfaces sorting against each other, no one-frame pops (copy changes on screens are a fast
  real transition: a 4–8 f wipe/roll/fade, like a real display), rotating parts ≤ 30°/f, a re-posed instance gets a NEW Matrix4 per render.
- Lighting constant through a move; objects rest ON surfaces; nothing passes through anything; curved things ≥ 48 segments up close.
- Every figure the voice names: cap height ≥ ~96 px at 1920 in its settled framing, fully inside its carrier, above y ≈ 1350 (captions
  sit at y ≈ 1500, the logo watermark at y ≈ 1745), landing ON its word (0–2 f after the word's first frame, never before).
- A hard cut never lands on a thing in mid-move; the caption is checked at each window's start + 1, + 10, + 25, + 50 (it must not sit over
  the figure). The new picture of a hard cut is first drawn at window start + 1.
- Sound: subtle and tied to a visible action (a calendar leaf, a phone buzz on the desk, paper, a pallet settling) — vol 0.15–0.4; NO ping,
  NO click/tick trains, NO bell tone, NO camera whooshes (the integrator adds those), no ambience beds. Fewer is better.

## The engine (your mirror's `src/w3d/`)
`kit.tsx` (World3D, makeCam, smoothCam, canvasTex, std/phys, ease/smoother/lerp, rnd, FOG), `mx.tsx` (spring, glide, wobble, breathe,
bevelBox, DustMotes, Shaft), `print_type.tsx` (real typography on canvas), `money.tsx` + `public/bill100.png`, `fonts3d.ts` (house faces
Figtree / Anton / Instrument Serif), `h_tex.ts` (marble, panels, straps). Station examples: the current `st_*.tsx` (they are the REJECTED
film — reuse their plumbing, never their objects). Reusable REAL sets (copy into your own prefixed files, then improve):
- `e_nasdaq.tsx` + `e_times.tsx` + `e_led.ts` + `e_newsstand.tsx` + `e_fx.tsx` + `e_shade.tsx` (V40: the Nasdaq MarketSite tower at 4
  Times Square at night, the street, taxis, the LED band roll technique) — `out/rv18/v40_cost.jpg` (real project) shows how it looked.
- `b_desk41.tsx`, `b_room41.tsx`, `b_chair41.tsx`, `b_tex41.ts`, `b_shade41.tsx` (V41: a walnut desk, a banker's lamp, a panelled office).
- `b45_cal.tsx` (a FRIDAY JUNE 12 2026 tear-off desk calendar), `p45_cert.ts` + `p45_props.tsx` (`certTex45("spacex"|"tesla")`,
  `CertSheet45`, `CertStack45` — real share certificates; IMPORT them, do not fork).
- `e45_pile.tsx` + `e45_room.tsx` + `e45_tex.ts` + `e45_envfix.tsx` (V45: the pile of cash in the vault room — Timur liked it),
  `a_pallet.tsx` (V41 $53,000,000 pallet of banded $100 bricks), `a_bundles.tsx`, `a_vault.tsx`, `c_vault41.tsx`.
- `out/rv18/keep4.jpg` is not there — look at the real project's `out/rv18/s48.jpg` (the pile at 48 s) and `s28.jpg` (the certificate).
Words: `src/w3d/take.ts`; timings ONLY via `wAt("word", after)` / `wEndAt` from `./windows` (frames below are for orientation).

## Station contract (`src/w3d/st_<id>.tsx`; helpers prefixed with your letter + 46: `t46_*`, `d46_*`, `s46_*`, `v46_*`)
```ts
export const ST = { id, origin: [x, 0, z], from, to, light: { target, shadowBox, keyI, fillI, rimI?, key? }, lightGain?, shots, Scene, sfx };
// from = WIN()[id].start - 8, to = WIN()[id].end + 8 ; shots: () => [{ a, b, pos, target, fov, cut? }] in WORLD coords, film frames.
// FIRST SHOT IS A CUT at the window start (hook: frame 0 already moving, two shots at a: -10 as the old st_hook). LAST shot keeps a gentle
// move through end + 8. Two stations of one builder in one place share origin and Scene; gate the shared set so it never double-renders
// where their mount ranges overlap (the earlier station draws it until its `to`, the later from where the earlier is no longer mounted).
```
1 unit = 1 m, ground y 0, keep everything within ~60 m of your origin.

## Windows (`WIN()` in windows.ts — already updated in your mirror) and owners
| id | frames | owner | place | words (frame) |
|---|---|---|---|---|
| hook | 0–180 | T | tower, June night → (cut on "Six") the same tower, December, snow | In@6 June,@6 Elon@28 Musk@36 became@48 the@57 first@62 trillionaire@73 in@97 history.@104 Six@127 months@133 later,@138 he@158 isn't@161 one.@168 |
| day | 180–212 | D | desk: the calendar | On@184 June 12,@185 |
| dayT | 212–423 | T | tower, June | SpaceX@216 started@223 trading@237 on@247 the@253 Nasdaq.@256 That@280 day,@285 Bloomberg@307 and@311 Forbes@322 put@335 Musk@343 at@353 about@357 $1.1 trillion.@362 |
| top | 423–573 | D | desk | Four@427 days@432 later,@437 at@457 its@460 highest,@464 Forbes@494 had@499 him@506 at@509 about@514 $1.45 trillion.@520 |
| slide | 573–802 | D | desk | Then@577 SpaceX@585 shares@607 fell.@617 He@638 called@640 himself@646 a@656 former@665 trillionaire.@679 By@704 July 27,@708 he@746 was@750 below@754 $700 billion.@763 |
| swings | 802–1022 | D | desk | Almost@806 all@814 of@822 it@827 is@831 SpaceX@838 and@849 Tesla@859 stock,@868 so@884 it@894 moves@900 every@909 day.@917 In@935 October,@937 he@958 was@961 a@964 trillionaire@968 again,@981 for@993 3 days.@1000 |
| dec4 | 1022–1202 | D | desk | On@1026 December 4,@1030 both@1062 stocks@1069 fell,@1081 and@1100 he@1103 lost@1107 more@1114 than@1120 $36 billion@1126 in@1172 a@1178 single@1184 day.@1192 |
| now | 1202–1414 | T | tower, December, snow | On@1206 December 17,@1211 Bloomberg@1253 had@1258 him@1268 at@1272 about@1277 $946 billion.@1282 About@1357 $54 billion@1363 short.@1398 |
| lesson | 1414–1497 | V | vault: the pile of cash | A@1418 fortune@1424 like@1431 this@1437 isn't@1445 a@1459 pile@1464 of@1471 cash.@1477 |
| lessonD | 1497–1658 | D | desk | It's@1501 a@1508 number@1511 of@1516 shares@1525 times@1534 today's@1548 price.@1562 Change@1583 the@1588 price,@1596 and@1612 the@1616 fortune@1619 changes@1629 with@1641 it.@1648 |
| fair | 1658–1875 | V | vault | He's@1662 still@1666 the@1670 richest@1675 person@1682 alive,@1691 by@1717 a@1721 long@1727 way:@1733 worth@1755 more@1760 than@1768 Jeff@1772 Bezos,@1780 Mark@1802 Zuckerberg@1807 and@1827 Larry@1830 Page@1837 put@1850 together.@1858 |
| line | 1875–1932 | V | vault: the pile of cash again | He@1879 didn't@1881 lose@1892 a@1897 trillion@1904 dollars.@1912 |
| lineT | 1932–2098 | T | tower, December, snow | He@1936 lost@1939 the@1945 price@1952 that@1962 made@1972 him@1979 one.@1983 — voice ends 1990; the BANKER$ close covers the world from ≈ 2010 (keep a slow pull-back, centred, nothing new after 1990) |

Origins: T [0,0,0] · D [800,0,0] · V [1600,0,0] · S builds no station of the film (see S).

## Figures you may print (FACTCHECK plus these, all checked)
JUNE 12, 2026 (Friday) · SPACEX / NASDAQ: SPCX · FIRST TRADE $150 · CLOSE $160.95 · $1.1 TRILLION (Bloomberg; Forbes) · $1,000,000,000,000 ·
JUNE 16, 2026 (Tuesday) PEAK $1.45 TRILLION (Forbes) · JUNE 25 $962 BILLION (Forbes) · "(Former) Trillionaire" — post dated JULY 24, 2026 ·
JULY 27, 2026 BELOW $700 BILLION ($695.7 BILLION, Forbes) · OCTOBER 5–7, 2026 ABOVE $1 TRILLION; OCT 6 $1.05 TRILLION (Bloomberg); OCT 8
$987 BILLION (Bloomberg) · DECEMBER 4, 2026 (Friday): SPACEX $131.54 ABOUT −5% · TESLA $410.59 ABOUT −3% · MORE THAN $36 BILLION IN ONE DAY
(Forbes) · ABOUT $862 BILLION (Forbes, Dec 4) · DECEMBER 17, 2026 (Thursday): $946 BILLION / $946,000,000,000 (Bloomberg) · $54 BILLION SHORT ·
SPCX CLOSE $152.41 (Dec 17) · ABOUT 4.8 BILLION SPACEX SHARES (Forbes) · ours: 4.8 billion × $160.95 = ABOUT $773 BILLION, × $152.41 = ABOUT
$732 BILLION, × $131.54 = ABOUT $631 BILLION (always with "ABOUT") · Bloomberg Dec 17: BEZOS $368 BILLION · ZUCKERBERG $248 BILLION · PAGE
$241 BILLION · together $857 BILLION · $89 BILLION MORE · names as plain type: ELON MUSK, JEFF BEZOS, MARK ZUCKERBERG, LARRY PAGE.
Nothing else: no invented prices, percentages, share counts, axis numbers that are not these, headlines quoting anyone, tickers of other
companies with numbers. Unlabelled shape (a price line wiggling with no numbers on it) is allowed only where the brief says so.

## THE FOUR JOBS

### T — THE NASDAQ TOWER, TIMES SQUARE (hook, dayT, now, lineT) — mirror A, still port 5981
The film's spine: the real Nasdaq MarketSite — the seven-storey curved LED cylinder wrapping the corner of 4 Times Square — at night.
Start from V40's `e_nasdaq.tsx` / `e_times.tsx` (copy into `t46_*`) and make it CINEMATIC: the LED wall's real pixel structure close up
and its glow spilling onto the wet street and the neighbouring façades; the street storey (MarketSite studio glass), proper NYC street
furniture (street lights, signal poles, a subway entrance railing, a steam stack), neighbouring buildings with lit windows and wordless
generic billboards (no brands), taxis only if they look real at the distance you show them (else leave them out). Two seasons of ONE set:
JUNE (wet asphalt after rain, reflections, warm-cool night) and DECEMBER (falling snow — instanced flakes drifting with parallax, a thin
snow line on ledges, kerbs and street furniture, breath-like steam from the stack, colder light). The LED copy is the only thing that
"acts"; each line lands ON its word with a real display transition (the band rolls or wipes in 4–8 f), one line at a time.
- HOOK (0–180) — anticipation from frame 0 (already moving): low on the street looking up the tower as the camera rises slowly; the screen
  reads ELON MUSK (on "Elon Musk"), NET WORTH, and a big counter racing up through the hundreds of billions toward a trillion — the viewer
  waits for it to cross: it lands EXACTLY on $1,000,000,000,000 ON "trillionaire" (73), and a band FIRST TRILLIONAIRE + JUNE 2026 lights on
  "history." (104). Hard cut ON "Six" (≈ 127, cut at start of the word; this is a cut INSIDE your station, settled both sides) to the SAME
  framing in DECEMBER with snow falling: the date band reads DECEMBER 2026; on "he isn't one." (158–168) the counter rolls DOWN and lands
  on $946,000,000,000 (land on "one." 168) under a thin line marked $1,000,000,000,000 (or the counter goes from $1,000,000,000,000 down).
  Settle by ≈ 176 (hard cut out at 180). The counter digits are the biggest thing in the frame.
- DAYT (212–423) — June night again. Cut in settled, then one slow move round the cylinder / up its face: SPACEX lands on "SpaceX" (216),
  NASDAQ: SPCX on "Nasdaq." (256) with FIRST TRADE $150 (and optionally CLOSE $160.95) as a smaller line; "That day," the camera carries on
  round to the next part of the wrap where BLOOMBERG (307) and FORBES (322) land as two rows and both their figures $1.1 TRILLION land ON
  "$1.1 trillion." (362); a date band FRIDAY, JUNE 12, 2026. Settled on the two rows for the cut out at 423.
- NOW (1202–1414) — December, snow. Cut in settled; DECEMBER 17, 2026 lands on "December 17," (1211), BLOOMBERG on 1253, $946,000,000,000
  on "$946 billion." (1282), with the $1,000,000,000,000 line above it, then "$54 BILLION SHORT" on "$54 billion" (1363). Camera: a slow
  glide/rise — the counter whole and big in the settled framing. Settled for the cut out at 1414.
- LINET (1932–2098) — December, snow. The tower wide and beautiful, the camera slowly pulling back and rising (one move, no reversal; the
  integrator's outro continues along your last shot). The screen's ticker band shows SPCX $152.41 (DEC 17 CLOSE) — the "price" — landing ON
  "price" (1952), the net worth line $946,000,000,000 still on the wrap. Keep it centred; nothing new after 1990.
Make the tower read at a glance as the famous building (V40's model is the starting point, not the finish line).

### D — THE DESK AT NIGHT (day, top, slide, swings, dec4, lessonD) — mirror B, still port 5982
One real place: a dark office at night — a walnut desk by a tall window onto blue-night city towers (lit windows, fog), a brass banker's
lamp (the warm practical), a leather blotter, and on the desk: TWO computer monitors side by side (thin bezels, aluminium stands — a real
trading setup; the left one the NET WORTH chart, the right one quotes), a smartphone lying face-up, a tear-off desk calendar (from
`b45_cal.tsx`, copied into d46_), and later share certificates (`CertSheet45`/`CertStack45`). Start from V41's desk (`b_desk41.tsx` +
`b_room41.tsx`) but strip its V41 props. The screens' CONTENTS are builder S's module `s46_screens.tsx` (see S): you place S's faces on
your monitors' glass and the phone's screen; until S delivers, use the stub `s46_screens.tsx` in your mirror (same API, plain colour
faces) — the integrator drops S's real module in. Every framing: something soft and dark in the foreground (the lamp, a monitor edge,
the calendar), the subject sharp, the window's city deep behind. The camera glides between the desk's things; most cuts are hard cuts
between settled framings of the same room (top → slide → swings → dec4 may be one continuous room with overlapping glides).
- DAY (180–212, 1 s): close and settled on the calendar page FRIDAY / JUNE 12 / 2026 (already showing — no flip in this window), a slow
  push. (Hard cut out at 212 to the tower.)
- TOP (423–573): "Four days later," — the calendar's leaves turn 13, 14, 15 → TUESDAY JUNE 16 (real tear-off flips, one by one, eased, each
  ~6–8 f, landing JUNE 16 by ≈ 445); glide to the left monitor: the NET WORTH chart's line climbs from JUN 12 $1.1 TRILLION to the JUN 16
  peak, and the peak's label PEAK $1.45 TRILLION / FORBES, JUNE 16 lands ON "$1.45 trillion." (520). Settle on the monitor.
- SLIDE (573–802): "Then SpaceX shares fell." the line falls (JUN 25 $962B, crossing back under the $1 TRILLION gridline on/near "fell." 617);
  "He called himself a former trillionaire." the camera moves to the PHONE: it wakes (screen lights, a gentle buzz against the desk) showing
  a post that reads "(Former) Trillionaire" with JUL 24, 2026 (lands on "former" 665, fully readable by "trillionaire." 679); "By July 27,
  he was below $700 billion." back to the chart: the line reaches JUL 27 and the label BELOW $700 BILLION / FORBES, JULY 27 lands on
  "$700 billion." (763). Settled for the cut out at 802.
- SWINGS (802–1022): "Almost all of it is SpaceX and Tesla stock," — two share certificates on the blotter, the SpaceX one (on "SpaceX" 838)
  then the Tesla one (on "Tesla" 859): the camera reveals them one by one (the lamp's pool, a slow glide across the paper). "so it moves every
  day." the right monitor: two quote panels SPACEX NASDAQ: SPCX and TESLA NASDAQ: TSLA with price lines moving (shape only, NO numbers — S
  draws them). "In October, he was a trillionaire again, for 3 days." the left monitor: the chart's line rises above the $1 TRILLION line
  for OCT 5–7 (a highlighted span labelled ABOVE $1 TRILLION, OCTOBER 5–7 landing on "3 days." 1000) and falls back. Settled at 1022 cut.
- DEC4 (1022–1202): hard cut to the calendar: FRIDAY / DECEMBER 4 / 2026 (lands on "December 4," 1030 — settled already or one leaf turns
  just after the cut's settled first frames, your call); "both stocks fell," the right monitor: both panels turn red — SPACEX $131.54 ABOUT
  −5% (on "both" 1062) and TESLA $410.59 ABOUT −3% (on "stocks" 1069); "he lost more than $36 billion in a single day." the left monitor:
  a one-day readout DECEMBER 4, 2026 / MORE THAN $36 BILLION / LOST IN ONE DAY (FORBES) landing ON "$36 billion" (1126). Settled for 1202.
- LESSOND (1497–1658): "It's a number of shares" — a neat stack of SpaceX certificates on the desk (`CertStack45`), the camera glides
  along it; "times today's price." the right monitor's holdings panel (S): SPACEX SHARES ABOUT 4.8 BILLION (lit on "shares" 1525) ×
  PRICE $160.95 (JUNE 12 CLOSE) (lit on "today's price." 1548–1562) = ABOUT $773 BILLION; "Change the price," the price changes to
  $131.54 (DEC 4 CLOSE) on "price," (1596), "and the fortune changes with it." the value rolls to ABOUT $631 BILLION landing on "changes"
  (1629) while SHARES stays the same. Settled on the panel for the cut out at 1658.
Light: the lamp's warm pool on the blotter, the monitors' cool spill on the desk and the papers (a real emissive face + a soft rect/area
or point light in front of each screen, constant), the window's blue night as rim. Monitors: real construction (bezel, back housing,
stand, cable), glass with a faint reflection, the screen texture emissive and SHARP (≥ 2048 px wide face). Phone: real slab (rounded
aluminium frame, glass, camera bump on the back, face-up).

### S — THE SCREEN CONTENTS (for D) — mirror C, still port 5983
Write `src/w3d/s46_screens.tsx` exporting React components that each render ONE flat plane (its size in metres given by props) with the
screen's content as an emissive canvas texture, drawn deterministically from the film frame `f` (use `wAt` for the timing yourself):
`<ChartFace f w h />` (left monitor), `<QuoteFace f w h />` (right monitor), `<PhoneFace f w h />` (the phone's glass), plus
`export const SCREEN_PX = { chart: [2048, 1280], quote: [2048, 1280], phone: [1024, 2220] }` and a one-line note of the aspect each expects.
Look: a real professional market terminal / news-terminal look in the Bankers blues (deep navy ground, crisp white and light-blue type,
fine gridlines, one accent colour for the line; red only for a fall), Figtree for UI type, numbers tabular. No logos (no Bloomberg
terminal look-alike branding, no X mark, no avatars or photos).
- ChartFace: title ELON MUSK — NET WORTH, a time axis JUN … DEC 2026, gridlines with labels $600 BILLION, $800 BILLION, $1 TRILLION (the
  heavier line), $1.2 TRILLION, $1.4 TRILLION. The line passes ONLY through the real points (straight segments, dots on the points):
  JUN 12 1.10 → JUN 16 1.45 → JUN 25 0.962 → JUL 27 0.6957 → OCT 5 1.00+ (just above) → OCT 6 1.05 → OCT 8 0.987 → DEC 4 0.862 → DEC 17
  0.946. Small source tags on labelled points (FORBES / BLOOMBERG). States by the take (see D's beats): before 423 only the JUN 12 point with
  $1.1 TRILLION; 437–500 the line draws to JUN 16, PEAK $1.45 TRILLION / FORBES, JUNE 16 lands on 520; 590–625 the line draws to JUN 25 and
  crosses under $1 TRILLION by 617; 705–760 the line draws to JUL 27, BELOW $700 BILLION / FORBES, JULY 27 lands on 763; 935–1000 the line
  draws on to OCT 8 with the OCT 5–7 span above $1 TRILLION highlighted and ABOVE $1 TRILLION, OCTOBER 5–7 landing on 1000; from 1100 a
  one-day readout panel slides over the chart: DECEMBER 4, 2026 / MORE THAN $36 BILLION / LOST IN ONE DAY / FORBES, landing on 1126
  (the line may draw on to DEC 4 under it). After 1497 the chart is not shown (it may stay at its last state).
- QuoteFace: two stacked panels SPACEX — NASDAQ: SPCX and TESLA — NASDAQ: TSLA, each with a moving price line (shape only, no numbers, no
  axis numbers) that scrolls/ticks continuously from 884 ("so it moves every day") — deterministic noise, smooth; at 1062 SPACEX turns red
  with $131.54 ABOUT −5% landing on 1062, at 1069 TESLA red with $410.59 ABOUT −3%; a date line DECEMBER 4, 2026. From 1497 the screen
  shows the HOLDINGS panel: SPACEX SHARES ABOUT 4.8 BILLION (lights on 1525) × PRICE $160.95 JUNE 12 CLOSE (lights on 1548) = ABOUT
  $773 BILLION (on 1562); on 1596 the price rolls to $131.54 DECEMBER 4 CLOSE, and the value rolls to ABOUT $631 BILLION landing on 1629;
  the SHARES row never changes (maybe a subtle UNCHANGED tag). Big type: the three values are the biggest things.
- PhoneFace: dark until 662, the phone wakes (lock-screen glow eased in 6 f) and shows ONE post card: the name ELON MUSK in plain type (no
  avatar — a plain initial-less grey circle is NOT allowed either: just the name), the post text "(Former) Trillionaire" BIG, the date
  JUL 24, 2026 under it. No platform logo, no icons that copy a brand. Dims again after ≈ 700 (eased) or stays — your call, tell D.
Test your faces in your mirror on flat planes in a test station (e.g. `st_ptest.tsx` at origin [2400,0,0] with three planes and a camera)
and send stills of every state change at full size (`--scale 1`). Also deliver the stub API early: FIRST write a minimal working
`s46_screens.tsx` (plain coloured planes, same props) and copy it to `/home/user/mirrors45/B/src/w3d/s46_screens.tsx` within your first
15 minutes so D can build against it; then write the real one in your own mirror only (the integrator merges).

### V — THE VAULT (lesson, fair, line) — mirror D, still port 5984
The real bank vault room of V45 (`e45_room.tsx`, `e45_pile.tsx` — Timur: "a pile of cash … That's logical … There's a vault in the
background. That's fine.") REMOVE everything made up from it: the multiplying machine and its bench, the register, brass plaques with
figures; the certificate FLIP wave is gone too (the cash stays cash). Keep the vault door / safe in the background, the pile of banded
$100 slabs, the light; make it more cinematic (a real vault: a round vault door with its bolts and hinge in the back wall, safe-deposit
box walls, a polished floor, a hard top light making a pool, the rest falling off into blue darkness and fog).
- LESSON (1414–1497): open settled on the pile of cash; the camera glides slowly round/over it ("A fortune like this isn't a pile of cash.")
  — nothing else happens. Cut out settled at 1497.
- FAIR (1658–1875): in the same vault, his money and theirs as cash to scale (Bloomberg, December 17, 2026): ONE tall column of banded
  $100 bricks on a pallet — HIS — 946 units high; next to it ONE column made of three sections stacked on a pallet: BEZOS 368 at the
  bottom, ZUCKERBERG 248, PAGE 241 on top (857 in all — visibly shorter, the top gap = $89 BILLION). Scale: pick metres per $100 BILLION so
  his column is ≈ 2.8–3.4 m (real bricks, real bands, the sections separated by the pallets' or bands' change). Each section / column
  carries a real printed PALLET TAG (a paper shipping-label sheet in a clear sleeve stapled/taped to the wrap: name + figure, e.g. ELON
  MUSK / $946 BILLION / BLOOMBERG, DECEMBER 17, 2026; JEFF BEZOS / $368 BILLION …), big and readable. ONE BY ONE: "He's still the richest
  person alive," open low on his column and rise up it (the tag ELON MUSK $946 BILLION on "richest" 1675), "by a long way:" keep rising to
  its top; "worth more than Jeff Bezos, Mark Zuckerberg and Larry Page" — the second column is revealed section by section ON the names
  (1772, 1802, 1830): the camera moves to it and/or each section's own overhead vault light switches on (a real ceiling fixture, warm-white,
  an eased 6–10 f warm-up — no flicker), "put together." (1858) settle on a framing showing both columns whole, his clearly taller, the
  four tags readable. No rulers, no brackets, no hoists, no plaques: the gap speaks for itself. Settled for the cut out at 1875.
- LINE (1875–1932): back to the pile of cash, same as LESSON but from another side, a slow glide ("He didn't lose a trillion dollars.").
  Settled for the cut out at 1932.

## Where to work / checks / report
- REAL project (read-only for you): `/home/user/bankers/Bankers/Videos/Video 45 — First Trillionaire/` (= `<real>`).
- Your mirror `/home/user/mirrors45/<A|B|C|D>` is ALREADY synced from REAL by the integrator. Set the mirror's `src/w3d/stations.tsx`
  STATIONS to YOUR stations only (story order). Work only in your mirror and only in your files (`<x>46_*` + your `st_*.tsx`). Never edit
  kit.tsx, mx.tsx, Main.tsx, windows.ts, take.ts, SfxLayer.tsx, p45_* — wrap what you need in your own file and say so in the report.
- Stills (two run at once on this machine — use the queue, batch frames per call):
  `cd /home/user/mirrors45/<X> && STILL_OUT=out/s PORT_STILL=<port> /home/user/mirrors45/stq.sh --scale 0.4 <f1> <f2> …` (≈ 40–120 s a
  frame; `--scale 1` only for a few hero stills; budget ≈ 40 stills; if a batch ends early, re-run only the missing frames). LOOK at every
  PNG with the Read tool. Never `rm -rf /tmp/remotion-webpack-bundle-*`; never kill processes you did not start.
- Before reporting: `npx tsc --noEmit -p .` clean; `bash scratchpad/camdump.sh && python3 scratchpad/camjerk.py out/cam_s.json 7` (no
  abrupt change in your windows, max ≤ 7 px/f²); `PORT_STILL=<port> node scratchpad/texcheck.mjs <one frame per station>` CLEAN; stills
  of every beat at the frame each thing lands, the first frames after each cut (start+1, +10, +25, +50 with the caption), each settled
  framing. Ask yourself of every still: "Is every object here a real thing a viewer names at a glance? Would Timur ask 'what is that'?"
- Never render the film, publish, commit/push, call paid services, download anything, or touch anything outside your mirror. No questions
  — decide, and list the decisions in the report.
- Report (plain text, tight): files (mirror paths, every new/changed file incl. any `public/sfx/*.wav` with its name, length and what it
  is tied to); per station: what a viewer sees, beat by beat with frames; where each figure lives + cap height px at 1920 + its word;
  lighting; sound cues; camjerk; texcheck; the paths of the stills that prove it; anything unfinished.
