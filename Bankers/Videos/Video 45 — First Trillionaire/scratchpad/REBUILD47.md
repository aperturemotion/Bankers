# V45 STORY REBUILD (2026-12-19, afternoon) — "The First Trillionaire Isn't One Anymore" — REAL OBJECTS, A STORY

You are one of four builders (T, D, L, V). Timur approved a NEW STORY SCRIPT ("where did the trillion go?") and a new voice take is made
(VO_SCRIPT.txt). You build part of it in YOUR mirror. The integrator (me) owns windows.ts, Main.tsx, stations.tsx, kit.tsx, SfxLayer.tsx,
take.ts and copies your files into the real project. Timur: "Create the video, try to be quick." Finish in about 2 h 15 min.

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
- ★ NEW TODAY: LOGOS ARE ALLOWED on the real things that carry them (Timur: "you're allowed to use logos"): the SpaceX wordmark on the
  rocket, the Tesla "T" on the car, the Nasdaq name on the tower, Amazon / Meta / Google signs at their HQs. Draw them yourself on canvas
  as faithfully as you can (simple vector shapes / lettering) — no downloads. Still NO likeness of a real person: no face of anyone.
- ★ ONE MAN, FROM BEHIND ONLY (Timur: "You can use a man's model, just don't show his face … maybe a camera angle from behind"): only
  builder D, only the Rocketbox `banker` (src/people/*.js, public/people/models/banker), never his face, not even in profile — the camera
  sits behind/over his shoulder; the back of his head, his shoulders and his hands at the desk. Hands: CLAUDE.md 2026-12-19 item 9 in full.
- No politics, no predictions, no advice.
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

## Windows (`WIN()` in windows.ts — already in your mirror; frames below for orientation, time everything with `wAt("word", after)`)
The film is NEW: a story script, a new voice take (78.7 s; TOTAL 2466 f, voice ends 2358; the BANKER$ close covers the world from ≈ 2378).
| id | frames | owner | words (frame) |
|---|---|---|---|
| hook | 0–257 | T | In June,@6 one@30 man@34 became@40 the first@53 trillionaire@64 in history.@95 / Six@118 months later,@123 he isn't@157 one.@164 / Nobody@181 took the money.@202 / So@216 where@221 did it go@244 |
| dayT | 257–613 | T | On@261 June 12,@263 SpaceX's@292 shares started@316 trading@328 on the Nasdaq,@347 at a hundred@376 and fifty@388 dollars@395 each.@405 By the closing@431 bell,@439 Bloomberg@465 and Forbes@480 agreed:@490 Elon Musk@514 was worth about@542 $1.1 trillion.@550 |
| launch | 613–693 | L | Four@617 days later,@623 the stock@648 hit@656 its all-time@666 high,@679 |
| top | 693–774 | D | and@697 Forbes@704 had him at@720 $1.45 trillion.@726 |
| peak | 774–814 | L | That@778 was the top.@802 |
| slide | 814–1080 | D | Then@818 the shares@836 started@842 falling.@853 On July@876 twenty-fourth,@881 he@899 posted@912 two@922 words:@933 Former@964 Trillionaire.@971 Three@1005 days later,@1010 he was below@1037 $700 billion.@1048 |
| vault | 1080–1254 | V | But@1084 here's what most people get wrong.@1123 It was never@1145 cash@1156 in a vault.@1177 Almost@1198 all of it is two@1230 things:@1238 |
| rocket | 1254–1281 | L | a rocket@1265 company,@1273 |
| car | 1281–1320 | V | and a car@1302 company.@1308 |
| open | 1320–1428 | T | So@1324 every morning@1339 the market@1351 opens,@1357 his fortune@1385 gets a new@1409 price.@1413 |
| oct | 1428–1563 | D | In October,@1436 the shares@1460 climbed@1466 back,@1477 and for three@1503 days,@1513 he was a trillionaire@1539 again.@1553 |
| dec4 | 1563–1781 | D | Then,@1567 on December 4,@1586 both@1619 stocks@1624 fell@1636 on the same@1655 day,@1663 and more than@1685 $36 billion@1695 of his fortune@1747 disappeared.@1758 |
| now | 1781–1958 | T | By@1785 December 17,@1789 Bloomberg@1834 had him at nine@1850 hundred forty-six@1866 billion.@1885 $54 billion@1895 short.@1939 |
| fair | 1958–2125 | V | He's@1962 still the richest@1975 person alive,@1991 worth@2016 more than Jeff@2032 Bezos,@2039 Mark@2062 Zuckerberg@2065 and Larry@2086 Page@2092 put together.@2110 |
| lineT | 2125–2466 | T | So where@2137 did the trillion@2158 go@2167 Nowhere.@2187 It was never@2215 money.@2224 It was a price,@2252 and a price@2284 changes@2292 every time the market@2333 opens.@2339 (voice ends 2358; nothing new after it; one slow pull-back) |
Every boundary is a hard cut between settled framings (the incoming first drawn at start + 1). Origins: T [0,0,0] · D [800,0,0] ·
V [1600,0,0] · L [2400,0,0]. One builder's two stations in one place share origin and Scene (gate as the contract says).

## Figures you may print (FACTCHECK.md plus these; nothing else)
JUNE 12, 2026 · SPACEX · NASDAQ: SPCX · FIRST TRADE $150 · $150.00 · CLOSE $160.95 · $1.1 TRILLION (BLOOMBERG; FORBES) · $1,000,000,000,000 ·
JUNE 16, 2026 PEAK $1.45 TRILLION (FORBES) · JUNE 25 $962 BILLION · "(Former) Trillionaire" post dated JUL 24, 2026 · JULY 27, 2026 BELOW
$700 BILLION (FORBES) · OCTOBER 5–7, 2026 ABOVE $1 TRILLION · OCT 6 $1.05 TRILLION · OCT 8 $987 BILLION (BLOOMBERG) · DECEMBER 4, 2026:
SPACEX $131.54 ABOUT −5% · TESLA $410.59 ABOUT −3% · MORE THAN $36 BILLION IN ONE DAY (FORBES) · DECEMBER 17, 2026: $946 BILLION /
$946,000,000,000 (BLOOMBERG) · $54 BILLION SHORT · SPCX CLOSE $152.41 (DEC 17) · Bloomberg Dec 17: BEZOS $368 BILLION · ZUCKERBERG $248
BILLION · PAGE $241 BILLION · together $857 BILLION · names as plain type ELON MUSK, JEFF BEZOS, MARK ZUCKERBERG, LARRY PAGE · MARKET OPEN.
Non-figure words allowed on a screen: NET WORTH, FIRST TRILLIONAIRE, WHERE DID IT GO? (hook only), the company names.

## THE FOUR JOBS (each of you: about 2 h 15 min to a checked, still-proven station set — speed matters, Timur asked for quick)

### T — THE NASDAQ TOWER, TIMES SQUARE (hook, dayT, open, now, lineT) — mirror A, still port 5981
Start from what is in your mirror: `t46_tower.tsx`, `t46_led.ts`, `t46_snow.tsx`, `t46_prog.tsx` and the current `st_hook/st_dayT/st_now/
st_lineT.tsx` (they were built this morning for the old script; Timur did not reject the tower — keep it, re-time and extend it). One set,
seasons by window: JUNE (wet asphalt) for hook-part-1 and dayT, DECEMBER (snow) for hook-part-2, now, lineT; `open` is a cold EARLY MORNING
(blue dawn sky behind the towers, street lights still on, no snow falling, a few lit windows) — your choice of season, say which.
- HOOK 0–257: frame 0 already moving, low on the street looking up the tower, the counter racing up ($ in the hundreds of billions) and
  landing EXACTLY on $1,000,000,000,000 ON "trillionaire" (64); FIRST TRILLIONAIRE / JUNE 2026 band on "history." (95). Hard cut on "Six"
  (118, inside your station, settled both sides) to the same framing in DECEMBER, snow; DECEMBER 2026 band; the counter rolls DOWN and lands
  on $946,000,000,000 on "one." (164). "Nobody took the money." (181–212): the camera slowly pulls back / rises, the counter whole; "So where
  did it go?" (216–251): the band under the counter changes to WHERE DID IT GO? on "where" (221) — a real display transition. Settled at 257.
- DAYT 257–613: June night. JUNE 12, 2026 lands on "June 12," (263); SPACEX on "SpaceX's" (292); NASDAQ: SPCX on "Nasdaq," (347); FIRST TRADE
  $150.00 on "fifty"/"dollars" (388–395, the price is the biggest type in that framing); "By the closing bell," (423–464) the camera moves round
  the wrap; BLOOMBERG (465) and FORBES (480) rows, both $1.1 TRILLION land ON "$1.1 trillion." (550). Settled for the cut at 613.
- OPEN 1320–1428: the tower at dawn, MARKET OPEN lands on "market opens," (1351–1357), the ticker band SPCX with a price that rolls to a NEW
  value ON "new price." (1409–1413): roll $160.95 → $152.41 with the label CLOSE (each a real close — no other numbers). One slow move.
- NOW 1781–1958: December, snow. DECEMBER 17, 2026 on 1789; BLOOMBERG on 1834; $946,000,000,000 lands ON "nine" (1850) and is whole by
  "billion." (1885) with the $1,000,000,000,000 line above it; $54 BILLION SHORT on "$54 billion" (1895). Settled for the cut at 1958.
- LINET 2125–2466: December, snow, the tower wide and beautiful, one slow pull-back and rise (no reversal; the integrator's outro carries on
  along your last shot). $946,000,000,000 on the wrap; on "price," (2252) the ticker band shows SPCX $152.41 DEC 17 CLOSE; on "market"
  (2333) the band changes to MARKET OPEN. Nothing new after 2358.
Caption check at each window start +1/+10/+25/+50 (caption at y ≈ 1500): the counter never sits behind it.

### D — THE DESK AT NIGHT + THE MAN FROM BEHIND (top, slide, oct, dec4) — mirror B, still port 5982
Your mirror holds this morning's desk: `d46_desk.tsx`, `d46_room.tsx`, `d46_cam.ts`, `d46_lay.ts`, `d46_station.tsx`, `d46_tex.ts`,
`s46_screens.tsx` (ChartFace / QuoteFace / PhoneFace by builder S — you own that file now: re-time its states to the new words), `b45_cal.tsx`
(the tear-off calendar). Keep the room (Timur did not reject it); re-time and add the man.
- TOP 693–774 (2.7 s): cut in settled on the left monitor's NET WORTH chart; the line climbs JUN 12 → JUN 16; PEAK $1.45 TRILLION / FORBES,
  JUNE 16 lands ON "$1.45 trillion." (726). Settled for the cut at 774.
- SLIDE 814–1080: "Then the shares started falling." the chart line falls to JUN 25 and under the $1 TRILLION gridline by "falling." (853).
  "On July twenty-fourth, he posted two words:" — cut (or glide) to the MAN FROM BEHIND: the banker seated in the desk chair, seen from behind
  over his right shoulder (the back of his head and shoulder soft in the foreground, NO face, no profile), the desk lamp and monitors beyond;
  his phone in his right hand (POSES.phoneHold) or lying on the blotter with his hand beside it (restDesk) — your choice, whichever passes the
  hand rules; the phone's screen faces the camera past his shoulder. JUL 24, 2026 shows on it on "twenty-fourth," (881); on "posted" (912)
  the post appears; "(Former) Trillionaire" BIG, fully readable by "Former" (964) — the camera pushes in over his shoulder onto the phone.
  "Three days later, he was below $700 billion." back to the chart: the line reaches JUL 27; BELOW $700 BILLION / FORBES, JULY 27 ON
  "$700 billion." (1048). Settled for the cut at 1080. The man is mounted only in slide (load him with delayRender/continueRender, cache the
  loaded Group at module level; re-pose every render, never in a memo). He sits still except a slight breath (≤ 3 mm) — no gestures.
  Hands: named poses, `checkHands` on every frame he is on screen (props as held/support/colliders), `checkSequence`, the hand close-up
  stills; return the handcheck JSON. If a hand cannot pass, frame it out.
- OCT 1428–1563: the chart: the line climbs back through OCT 5–7 above $1 TRILLION; ABOVE $1 TRILLION / OCTOBER 5–7 lands on "three"
  (1503) and is whole by "days," (1513); "he was a trillionaire again." hold on it (a slow push). Settled at 1563.
- DEC4 1563–1781: cut to the calendar: FRIDAY / DECEMBER 4 / 2026 lands on "December 4," (1586) (one leaf turn after the cut's settled first
  frames, or already showing); "both stocks fell" the right monitor: SPACEX $131.54 ABOUT −5% red on "both" (1619), TESLA $410.59 ABOUT −3% red
  on "stocks" (1624); "more than $36 billion" the left monitor's readout DECEMBER 4, 2026 / MORE THAN $36 BILLION / LOST IN ONE DAY / FORBES
  lands ON "$36 billion" (1695); "of his fortune disappeared." a slow push. Settled for the cut at 1781.
The SpaceX and Tesla names on the quote panels may now carry their real logos (drawn on canvas).

### L — STARBASE, THE STARSHIP LAUNCH PAD (launch, peak, rocket) — mirror C, still port 5983
A NEW place (origin [2400,0,0]): SpaceX Starbase, Boca Chica, Texas, at blue dusk. Starship stacked on its Super Heavy booster (stainless
steel, ~9 m diameter, ≈ 121 m tall stack; the grid-fin ring near the booster top, the hot-staging ring, the ship's four flaps, black heat-shield
tiles on the ship's windward side, SPACEX lettering in black running down the ship), on the Orbital Launch Mount (the ring table on six legs)
beside the launch tower with its two "chopstick" arms; flat coastal grass and water, the tank farm low in the distance, Bankers-blue fog
and dusk sky (blue, a thin warm horizon line). Real proportions, real stainless sheen with panel seams/weld lines, real lights on the tower.
- LAUNCH 613–693: cut in on the full stack, low, wide; "Four days later, the stock" the camera rises slowly; LIFT-OFF on "hit" (656): the 33
  Raptor engines ignite (a bright ring of exhaust under the booster, a big billowing steam/smoke cloud rolling out from under the mount — use
  instanced soft particles / layered billboards lit by the flame, deterministic from f), the stack clears the tower on "all-time high," (666–
  692) with the camera tilting up after it. Nothing on screen but the real thing; no numbers.
- PEAK 774–814 (1.3 s): "That was the top." the rocket high above the cloud deck, the exhaust plume bright against the darkening blue sky,
  the camera looking up from far below or alongside — settled, slowly drifting. (A hard cut in and out.)
- ROCKET 1254–1281 (0.9 s): "a rocket company," a settled, slow close framing of the Starship stack on the pad with its SPACEX lettering
  reading clearly on "rocket" (1265) — the logo is the point. Hard cut out at 1281.
Heavy smoke must be cheap: keep it ≤ ~400 sprites, no per-frame canvas redraws.

### V — THE VAULT, THE TESLA AND THE COMPARISON (vault, car, fair) — mirror D, still port 5984
Your mirror holds `v46_vault.tsx`, `v46_cash.tsx`, `v46_plan.tsx`, `v46_tex.ts` (this morning's vault: round vault door, cash, pallet
columns). Re-use them.
- VAULT 1080–1254: "But here's what most people get wrong." the round vault door, closed, the camera slowly pushing in (the bolts, the
  wheel); "It was never cash in a vault." the door swings open (a real heavy hinge swing, eased, ≤ 2°/f, starting on "never" 1145) and by
  "vault." (1177) we see inside: EMPTY steel shelves, an empty floor, the light falling in — no cash. "Almost all of it is two things:" the camera
  glides through the doorway into the empty vault. Settled for the cut at 1254.
- CAR 1281–1320 (1.3 s): "and a car company." a real red Tesla Model S at night on a wet street (or a showroom) — the Model S body (start from
  `d45_car.tsx`, reshape it toward the Model S: the smooth nose with no grille, the long glass roof, the Tesla "T" badge on the nose, the flush
  door handles, the aero wheels), settled, the badge readable on "car" (1302). Hard cut out at 1320.
- FAIR 1958–2125: "He's still the richest person alive," his column of banded $100 bricks on a pallet (from v46_cash), the pallet tag ELON
  MUSK / $946 BILLION / BLOOMBERG, DECEMBER 17, 2026 on "richest" (1975); "worth more than" the camera rises along it; then HARD CUTS, one per
  name, to three real HQ signs at night: JEFF BEZOS → Amazon's sign at its Seattle HQ (the Spheres) on "Jeff" (2032); MARK ZUCKERBERG → the
  Meta thumbs-up/infinity sign at 1 Hacker Way on "Mark" (2062); LARRY PAGE → the Google sign at the Googleplex on "Larry" (2086), each 3–4 s
  of slow push on the sign alone (the names are in the caption; no figures on the signs). On "put
  together." (2110) cut back to the vault: his column next to ONE column of three stacked sections BEZOS $368 BILLION / ZUCKERBERG $248 BILLION /
  PAGE $241 BILLION (pallet tags), visibly shorter; settled, both whole, for the cut at 2125.

## Where to work / checks / report
- REAL project (read-only for you): `/home/user/bankers/Bankers/Videos/Video 45 — First Trillionaire/` (= `<real>`).
- Your mirror `/home/user/mirrors45/<A|B|C|D>` is ALREADY synced from REAL by the integrator. Set the mirror's `src/w3d/stations.tsx`
  STATIONS to YOUR stations only (story order); `src/w3d/windows.ts` and `take.ts` are the NEW ones — do not edit them. Old station files of the
  rejected film that you do not own may be deleted from YOUR mirror's stations list (not needed). Work only in your mirror and only in your files (`<x>46_*` + your `st_*.tsx`). Never edit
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
