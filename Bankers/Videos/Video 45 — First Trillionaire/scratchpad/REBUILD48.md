# V45 v5 REBUILD (2026-12-19, evening) — "The First Trillionaire Isn't One Anymore" — NO REPETITION, V41 DETAIL, REAL TEXTURES

You are one of six builders (A, D, L, V, N, W). Timur reviewed the v4 preview and called it "really bad compared to the previous ones".
Same voice take, same words (take.ts), same TOTAL 2466. NEW windows (windows.ts, already in your mirror). The integrator owns windows.ts,
Main.tsx, stations.tsx, kit.tsx, SfxLayer.tsx, take.ts. The hook (0–257) and the last scene (2125–2466) wait for Timur's hook pick — nobody builds them now.

## ★★★ WHAT TIMUR SAID (2026-12-19 evening) — verbatim, the parts that bind every builder
"the video is really bad compared to the previous ones. I mean, look, the last one we made with this style, right? The video about Buffett
fortune … It was like really good … it got a lot of likes, it got a lot of views … first of all, it's the design of the scenes itself …
The 3D visuals are detailed … the detailness of different visuals, the textures, right? The wall textures, the textures of the chairs, the
tables, etc. … implement a lot of textures, more realistic textures, right? More detail into every visual. And also … that video was more of
like an video where there was like some visuals and some really nice aesthetic background … I don't think there was even like one single
scene that was repeated. Every single scene was original … the tower appears like so much times, almost like half of the video is just the
tower. That's really bad … make every single scene eye-catching, make every single scene somehow different from each other with detailed
visuals and detailed textures in terms of the background … the transitions, where did they go? … it zoomed into some visual, then it zoomed
out on the next scene … every floor, will it be grass? Will it be some like bricks? Will it be some like asphalt? Make sure it's really
texturized, like really similar to the real texture of those materials … Right now, the grass is just like green floor … the Amazon
background is just like a ball on the background that looks really weird. Make sure every time to make the background realistic and
detailed … not AI-ish made. It should be like possible in the real world … Make sure the visuals are actually connected to the voiceover."

Binding, read before you start: `/home/user/bankers/Bankers/CLAUDE.md` — the 2026-12-19 HARD RULE section (items 1–20, especially the NEW
15–20: no repeated scene, V41 texture and detail, the V41 look, transitions, every visual is the line, the hook), §1 of the 2026-12-18
section, and rule 22 "THE DETAIL STANDARD" (`grep -n "22\. \*\*(Video 8" CLAUDE.md`).

## ★★★ THE BAR: V41 BUFFETT FORTUNE
Look at its MP4 before you build: `/home/user/bankers/Bankers/Videos/Video 41 — Buffett Fortune/delivered/Bankers_BuffettFortune_2026-12-03_v3.mp4`
(grab frames: `ffmpeg -ss <s> -i <mp4> -frames:v 1 -vf scale=540:-1 out/v41_<s>.jpg`, look at 8–12 of them; and V40/V39 in their
delivered/ folders for the transitions). What makes it good, and what you must match:
- the HERO OBJECT big and close (fills 50–80 % of the frame), real readable print, real materials: walnut grain, green leather desk
  blotter, brass with wear, glass with refraction, paper with fibre, panelled walls, upholstered chairs with fabric, warm lamps;
- warm practical light (lamps, windows) against the Bankers blue; deep soft shadows; a detailed background that falls into blue fog;
- the camera always moving slowly; each scene a different place; transitions that push into one thing and come out of the next.

## ★★★ TEXTURES — REAL PBR MAPS (new tool, use it everywhere)
CC0 libraries are reachable from this machine: Poly Haven (`https://api.polyhaven.com/assets?t=textures`, files like
`https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/<name>/<name>_diff_1k.jpg`, `_nor_gl_1k.jpg`, `_rough_1k.jpg`; list a texture's
files with `https://api.polyhaven.com/files/<name>`), and ambientCG (`https://ambientcg.com/api/v2/full_json?q=<word>`). Poly Haven also has
CC0 MODELS and HDRIs (`?t=models`, `?t=hdris`) — use a model only if it is clearly the real thing and fits (furniture, props, plants).
- This ONE download permission overrides "never download anything": CC0 textures/models/HDRIs from Poly Haven or ambientCG only.
- Put them in YOUR mirror's `public/tex/<name>/` (1k jpg; 2k only for a surface the camera gets very close to). Disk is tight (≈ 2 GB free
  for everyone): ≤ 60 MB per builder in total. Record each in `public/tex/SOURCES_<letter>.md` (name, URL, CC0).
- Load with three's TextureLoader through `staticFile("tex/...")` inside your component (delayRender/continueRender until loaded, cached at
  module level), set colorSpace SRGB on the colour map, repeat/wrap to a real scale (a floorboard is ~15 cm wide, a brick 21.5 × 6.5 cm,
  asphalt grain fine), anisotropy 8. Use MeshStandardMaterial / MeshPhysicalMaterial with map + normalMap + roughnessMap.
- Every floor, wall, ground, table, chair, carpet in your scenes gets a real map. No flat-colour surface anywhere visible.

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


## The engine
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


## Windows (`WIN()` in windows.ts) — v5
| id | frames | builder | place |
|---|---|---|---|
| hook | 0–257 | — | waits for Timur's pick |
| listing | 257–419 | A | the Nasdaq MarketSite broadcast studio on listing day |
| closing | 419–613 | A | a cash warehouse: what $1.1 trillion looks like |
| peak | 613–868 | D | the desk, the man from behind, the monitors |
| post | 868–1001 | D | the phone in his hand by the night window (same building, a different corner) |
| news | 1001–1080 | N | a newspaper on a wet sidewalk under a street lamp |
| vault | 1080–1254 | V | the bank vault; inside, SpaceX model rockets on shelves |
| rocketcar | 1254–1320 | L | Starbase: the real Starship on its tower, pull back to the Tesla parked by the pad road |
| open | 1320–1428 | D | a trading floor's world-clock wall at 9:30 with the quote screen |
| oct | 1428–1563 | W | an office wall calendar, OCTOBER 2026, autumn trees in the window |
| dec4 | 1563–1781 | N | an electronics-shop window full of TVs, snow outside, night |
| now | 1781–1958 | N | the Nasdaq tower in snowy Times Square — WIDE (the ONE tower scene) |
| fair | 1958–2125 | W | ONE continuous scene: the money towers + the three company signs |
| lineT | 2125–2466 | — | waits for the hook pick |

Words by frame (the OLD window names; the frames are what matter):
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

Origins: A [0,0,-3000] · D [800,0,0] · L [2400,0,0] · V [1600,0,0] · N [0,0,0] · W [3200,0,0].

## Figures you may print (FACTCHECK.md plus these; nothing else)
JUNE 12, 2026 · SPACEX · NASDAQ: SPCX · FIRST TRADE $150 · $150.00 · CLOSE $160.95 · $1.1 TRILLION (BLOOMBERG; FORBES) · $1,000,000,000,000 ·
JUNE 16, 2026 PEAK $1.45 TRILLION (FORBES) · JUNE 25 $962 BILLION · "(Former) Trillionaire" post dated JUL 24, 2026 · JULY 27, 2026 BELOW
$700 BILLION (FORBES) · OCTOBER 5–7, 2026 ABOVE $1 TRILLION · OCT 6 $1.05 TRILLION · OCT 8 $987 BILLION (BLOOMBERG) · DECEMBER 4, 2026:
SPACEX $131.54 ABOUT −5% · TESLA $410.59 ABOUT −3% · MORE THAN $36 BILLION IN ONE DAY (FORBES) · DECEMBER 17, 2026: $946 BILLION /
$946,000,000,000 (BLOOMBERG) · $54 BILLION SHORT · SPCX CLOSE $152.41 (DEC 17) · Bloomberg Dec 17: BEZOS $368 BILLION · ZUCKERBERG $248
BILLION · PAGE $241 BILLION · together $857 BILLION · names as plain type ELON MUSK, JEFF BEZOS, MARK ZUCKERBERG, LARRY PAGE · MARKET OPEN.
Non-figure words allowed on a screen: NET WORTH, FIRST TRILLIONAIRE, WHERE DID IT GO? (hook only), the company names.


## THE SIX JOBS — about 2 h 30 min each to a checked, still-proven set. Budget ≈ 30 stills at scale 0.4 (the machine has 4 cores).

### A — LISTING DAY + $1.1 TRILLION (listing, closing) — mirror A, still port 5981, origin [0,0,-3000]
- LISTING 257–419: the Nasdaq MarketSite broadcast studio at 4 Times Square on listing day — the real thing: the curved floor-to-ceiling
  video wall, the glossy dark floor with reflections, the presenters' podium with the NASDAQ name, rows of studio lights on the ceiling
  truss, blue-and-white confetti drifting down (deterministic from f), camera dolly on a slow arc. On the wall, one by one on their words:
  JUNE 12, 2026 ("June 12," 263), the SpaceX wordmark ("SpaceX's" 292), NASDAQ: SPCX ("Nasdaq," 347), FIRST TRADE $150.00 — the price the
  biggest type, landing on "fifty"/"dollars" (388–395). End with a slow PUSH INTO the $150.00 on the wall (the transition).
- CLOSING 419–613: come OUT of a matching thing (the transition): open close on the printed price strap of a banded $100 brick, pull back
  — a huge dim warehouse (concrete floor with real cracks and stains, steel racking, high-bay lights switching on row by row, a forklift)
  full of shrink-wrapped pallets of banded $100 bricks: what $1.1 trillion in cash looks like. "By the closing bell," a big industrial wall
  clock at 4:00; on "Bloomberg" (465) a pallet placard BLOOMBERG / $1.1 TRILLION, on "Forbes" (480) a second FORBES / $1.1 TRILLION, ELON
  MUSK on "Elon Musk" (514); both whole and big by "$1.1 trillion." (550). Reuse/upgrade `a_pallet.tsx`, `a_bundles.tsx`, `money.tsx`.

### D — THE DESK, THE PHONE, THE CLOCK WALL (peak, post, open) — mirror B, still port 5982, origin [800,0,0]
Timur: "I like the scene with the computer inside like a large building with the person being there … But make it more detailed … add more
detail to everything again, to the computers, to the green carpet, make it more textured. The table, make it more textured. The person hair,
it looks weird. Make it more textured, more realistic. And the phone also … be more creative … the scene with the computer, it lasts for too
long … maximum two scenes." Keep the room (d46_*, s46_screens.tsx), upgrade every surface: real carpet weave, wood grain on the desk, the
monitors with bezels, stands, cables, a keyboard, a mouse, a coffee cup, the city at night through the windows with real lit windows;
the man's HAIR — a real hair material (strand-textured cards or a textured cap with normal map and anisotropic sheen), not a smooth shell.
- PEAK 613–868: the man from behind at the desk (never his face, CLAUDE.md item 13 + hand rules item 9), the left monitor's chart climbing
  JUN 12 → JUN 16; PEAK $1.45 TRILLION / FORBES, JUNE 16 ON "$1.45 trillion." (726); "That was the top." a slow push to the peak point;
  "Then the shares started falling." the line turns down (853). End with a push into the phone on the desk / in his hand (transition).
- POST 868–1001: a DIFFERENT corner: him standing at the floor-to-ceiling window, the city below at night, seen from behind; the phone in his
  hand big in frame; JUL 24, 2026 on "twenty-fourth," (881); the post appears on "posted" (912); "(Former) Trillionaire" big by "Former"
  (964). A real modern phone (thin aluminium frame, rounded glass, camera bump, a social-app post layout with avatar circle — no face — a
  name line, the post text, a date line). Be creative: the screen glow lights his hand; reflections of the city on the glass.
- OPEN 1320–1428: a DIFFERENT room: a trading floor at blue dawn, empty desks with screens off, a wall of world clocks (TOKYO, LONDON,
  NEW YORK … real analog clock faces) — the NEW YORK clock's hands reach 9:30 on "market opens," (1351–1357), the screens across the floor
  come on row by row; on "new price." (1409–1413) a big quote screen shows SPCX rolling $160.95 → $152.41 (label CLOSE, each a real close).

### L — STARBASE + THE TESLA (rocketcar) — mirror C, still port 5983, origin [2400,0,0]
Timur: "make the rocket itself more detailed. Right now it's just like a stack of bricks near a tower. The tower should be also more
detailed, and the lights on the tower, they should be actually coming from somewhere … add some background … where the rocket usually
starts … zoom out of the rocket and there's going to be a car standing nearby … combine those two scenes. For the Tesla car itself, make
it a lot more detailed, a lot more realistic and more closer to the real Tesla car … right now it looks awful … And also the background,
make it a lot more detailed. And also the floor."
- ROCKETCAR 1254–1320 (2.2 s): open ON the Starship stack (stainless, weld seams, panel lines, the four flaps, black hex heat-shield tiles,
  the grid fins, the hot-staging ring, SPACEX lettering) close — it must MATCH the last framing of V's model rocket (V ends pushing into a
  model's nose cone; you open on the real nose cone at the same screen position and scale, then pull back) — "a rocket company," (1265)
  the camera pulls back and down: the launch tower (lattice steel with diagonal bracing, the chopstick arms, cable trays), floodlight
  MASTS with real lamp heads that cast the light, the orbital launch mount, the concrete pad with stains, coastal grass (real grass
  texture/blades) and sand, the tank farm, the Gulf at dusk. "and a car company." (1302) the pull-back reveals a red Tesla Model S parked
  on the pad road (textured asphalt) in the foreground, the T badge on the nose readable by "car" (1302). Start from l46_* and v46_car.tsx;
  rebuild the car body to the real Model S proportions (study real side/front profiles; smooth lofted body from cross-sections, glass
  roof, headlight shapes, aero wheels with tyres and brake discs, door seams, mirrors, the T badge). It must read as a Model S at a glance.
- Also deliver a STILL-proven Starship close-up framing at frame 1254 for V to match (tell V's report path: write it to
  `/home/user/mirrors45/MATCH_rocket.md` with the camera pos/target/fov relative to the nose and the nose's screen position).

### V — THE VAULT WITH THE MODEL ROCKETS (vault) — mirror D, still port 5984, origin [1600,0,0]
Timur: "the vault is good … keep it, but make it a lot more detailed. Right now it looks weird and there's some glitches. The vault is
divided into like slices. Some slices are lighter, the other are darker, and also towards the left of the vault there's like some space
… a gap between the vault and the vault … the part on the top of the vault, make it more texturized, and the floor … Inside the vault … stack
up some like multiple rockets in there, the SpaceX rockets, and then in one of the rockets … zoom in into that rocket, and in this case
transition into the next scene with the rocket."
- VAULT 1080–1254: the round vault door (v46_vault/v46_door): fix the faceted light/dark slices (smooth normals, ≥ 96 segments, one
  continuous brushed-steel material with a real normal/roughness map), close the gap at the left between door and frame, a textured
  steel/concrete surround and lintel above, a real floor (polished concrete or terrazzo with a map). "But here's what most people get
  wrong." slow push on the closed door; "It was never cash in a vault." the door swings open from "never" (1145), ≤ 2°/f, eased; by "vault."
  (1177) inside: NO cash — steel shelves holding detailed SpaceX scale models (Starship on Super Heavy, Falcon 9, display stands with
  small engraved plates "STARSHIP", "FALCON 9"), lit by small shelf lights; "Almost all of it is two things:" the camera glides in and
  PUSHES INTO one Starship model's nose until it fills the frame by 1252 — matching L's opening framing (read `/home/user/mirrors45/MATCH_rocket.md`
  when it exists; until then aim the nose centred, filling ~60 % of the frame width).

### N — THE NEWSPAPER, THE TV WINDOW, THE TOWER (news, dec4, now) — mirror E, still port 5985, origin [0,0,0]
- NEWS 1001–1080: night, rain-wet city sidewalk (real concrete paver texture, puddles with reflections, a kerb, a lamp post with a real
  lamp head casting the pool of light, blurred city in fog behind); a folded newspaper lying on the wet paving (paper with fibre,
  damp edges): a generic broadsheet (an invented neutral masthead like "THE DAILY LEDGER", never a real outlet's), dated MONDAY, JULY 27,
  2026, headline MUSK BELOW $700 BILLION with a FORBES credit line — the headline lands (the camera arriving on it) on "$700 billion."
  (1048). Slow push down onto it.
- DEC4 1563–1781: night, snow falling, a city street; an electronics-shop window full of TV screens of different sizes (real bezels,
  stands, price cards with no figures), glass with reflections and snow on the sill; FRIDAY, DECEMBER 4, 2026 on all screens on
  "December 4," (1586); on "both" (1619) half the screens show SPACEX $131.54 ABOUT −5% (red), on "stocks" (1624) the other half TESLA
  $410.59 ABOUT −3%; on "$36 billion" (1695) the biggest TV: MORE THAN $36 BILLION / LOST IN ONE DAY / FORBES. Slow push to that TV.
- NOW 1781–1958: the Nasdaq tower (t46_tower.tsx, t46_led.ts, t46_snow.tsx — copy them in) in Times Square at night in December, WIDE:
  Timur: "make it more zoomed out. Right now it's just too zoomed in and too still. Like the house in the background is not actually seen …
  make sure that throughout the whole scene of the tower, the snow is present and there's no glitches." The whole tower with the
  buildings around it and the street (textured asphalt with slush, taxis, kerbs), falling snow through the WHOLE window, the camera on a
  slow crane move. DECEMBER 17, 2026 on 1789; BLOOMBERG on 1834; $946,000,000,000 lands on "nine" (1850), whole by "billion." (1885), the
  $1,000,000,000,000 line above it; $54 BILLION SHORT on 1895. (The tower's earlier star sparkles flickered in tabflicker: snow and lights
  must be smooth, no one-frame sparkle.)

### W — OCTOBER + THE MONEY TOWERS (oct, fair) — mirror F, still port 5986, origin [3200,0,0]
- OCT 1428–1563: a sunlit office in the morning (a different room from D's: light wood, plaster wall with real texture, a window with
  autumn trees in orange and red outside, sun shafts with dust); a large paper wall calendar OCTOBER 2026 (correct weekdays: Oct 1, 2026 is
  a Thursday) hanging on a nail; on "climbed" (1466) the camera moves to it; a blue marker circle draws round 5 on "three" (1503), 6 and 7
  on "days," (1513); below the calendar a small TV or a printed note pinned: ABOVE $1 TRILLION / OCTOBER 5–7 / BLOOMBERG by "trillionaire"
  (1539). Slow push.
- FAIR 1958–2125, ONE CONTINUOUS SCENE, no cut. Timur: "I like the idea that it ended … with the 2 towers of money stacked up to each other,
  and that looks awesome. So keep that as the ending … I also like the idea of implementing the logos of those 3 companies. But I don't like
  the transition, so … make this scene a one whole … combining the ideas of both … the Amazon background is just like a ball on the
  background that looks really weird." Copy v46_cash.tsx, v46_hq.tsx, v46_plan.tsx from mirror D's old files (they are in yours too) and
  rebuild: a grand marble bank hall at night (real marble maps, columns, a coffered ceiling, brass lamps). "He's still the richest person
  alive," his tall column of banded $100 bricks on its pallet, tag ELON MUSK / $946 BILLION / BLOOMBERG, DECEMBER 17, 2026 on "richest"
  (1975). The camera glides (one move) along a row of three shorter columns, each with a real-looking lit company sign on a stand in front
  of it (the Amazon smile wordmark, the Meta infinity logo, the Google wordmark, drawn faithfully on canvas): JEFF BEZOS $368 BILLION on
  "Jeff" (2032), MARK ZUCKERBERG $248 BILLION on "Mark" (2062), LARRY PAGE $241 BILLION on "Larry" (2086); on "put together." (2110) the
  three sections are shown stacked as ONE column ($857 BILLION) beside his — the camera arrives on the two towers side by side, settled,
  both whole, for 2125. (How the three become one: a real thing — e.g. the camera rises to reveal the three were already one column
  stacked on one pallet seen from the side; nothing flies.)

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

Additional for v5: your mirror's `stations.tsx` lists only YOUR stations. Stills for the report also: one still per station at scale 1 of
the settled hero framing. In the report, list every Poly Haven / ambientCG asset you used.

### H — THE HOOK AND THE ENDING: THE ARMORED TRUCK (hook, lineT) — mirror G, still port 5987, origin [4000,0,0]
Timur picked hook 1 (2026-12-19). The pitch he chose: "Night, snow, an armored cash truck at a bank's loading dock, lit by its own lamps.
We push slowly toward the rear doors as a guard's gloved hand turns the handle, while the voice says 'first trillionaire in history.' On
'he isn't one' the doors swing open and the truck is empty. 'Nobody took the money' holds on the empty steel interior. The ending comes back
to the same truck, doors open, on 'It was never money.'"
- THE PLACE: a bank's rear loading dock in a city at night: brick wall (real brick + mortar maps), a steel roller shutter, a concrete dock
  edge with yellow paint worn off, dock lamps in cages, a drain, wet asphalt (map + puddles with reflections). A generic armored cash truck
  (a real box-body armored truck: cab, steel box body with rivet lines, small thick windows, gun ports, rear double doors with heavy hinges,
  a big lever handle, a combination lock box, amber marker lights, reflective tape; NO real company's name or logo — plain body, maybe a
  unit number like "UNIT 17"). Detailed to V41's standard, real PBR maps everywhere.
- HOOK 0–257: frame 0 already moving: low, behind the truck, its rear doors centred, the camera pushing slowly in (anticipation from the first
  frame — the viewer must want the doors to open). JUNE (rain-wet, no snow) for "In June, one man became the first trillionaire in history."
  (6–117): a printed security seal tag hanging on the door handle shows $1,000,000,000,000 — readable, landing on "trillionaire" (64) as the
  camera arrives at it. Hard cut on "Six" (118) to the SAME framing in DECEMBER: snow on the truck roof and the ground, snow falling. The
  handle turns (a gloved hand ONLY if it passes CLAUDE.md item 9's hand rules with the rig in src/people — otherwise no person: the lever
  turns as if worked from the other side, which is how these doors are also unlocked) and on "he isn't one." (157–164) the doors swing open
  (heavy, eased, ≤ 2°/f): the steel interior is EMPTY — bare shelves, straps hanging, the interior light on. "Nobody took the money." (181–212)
  slow push into the empty box. "So where did it go?" (216–251) hold, the interior light buzzing softly. Settled for the cut at 257.
- LINET 2125–2466 (the callback): the same truck in the snow at blue DAWN, doors open, empty. "So where did the trillion go?" slow move;
  "Nowhere." (2187) the empty interior; "It was never money." (2215–2224) hold; "It was a price," (2252) the camera turns/rises to a real
  thing across the street that carries a price: a bank's street-facing digital stock ticker / a building's LED quote board showing SPCX
  $152.41 / DEC 17 CLOSE; "and a price changes every time the market opens." (2284–2339) the board changes to MARKET OPEN as the dawn light
  comes up. One slow move to the end (the BANKER$ close covers the world from ≈ 2378). Nothing new after 2358.
- Sound: rain patter in June is NOT allowed as an ambience bed; allowed and tied to the picture: the handle clunk, the door hinge creak + the
  doors' stop, the interior light's switch — subtle (vol 0.15–0.4), with the start/end on the frames of the action.
