# V47 BUILD (2026-12-21) — "A Glitch Changed 4 Million Credit Scores. Equifax Is Paying $100 Million." — composition EquifaxGlitch

You are one of five builders (H, D, R, I, C). Each of you builds some stations of ONE 69-s film in the Bankers 3-D World engine.
The voice take, the words (`src/w3d/take.ts`) and the windows (`src/w3d/windows.ts`, `WIN()`) are final — never edit them.
TOTAL 2078 f (69.3 s), 30 fps, 1080×1920; the voice ends at 1970 and the BANKER$ close covers the world from ≈ 1980.
The integrator (me) owns windows.ts, take.ts, Main.tsx, stations.tsx, kit.tsx, mx.tsx, SfxLayer.tsx, Root.tsx.
**Aim to report in about 2 hours**, with every station proven by stills. Must post by Dec 23.

## ★★★ THE STYLE: THE DEC 3 BUFFETT REEL (V41) — realistic, heavily textured 3-D, a documentary explainer in the spirit of Fern
- Look at it before you build: `/home/user/bankers/Bankers/Videos/Video 41 — Buffett Fortune/delivered/Bankers_BuffettFortune_2026-12-03_v3.mp4`
  (grab 8–12 frames: `ffmpeg -ss <s> -i <mp4> -frames:v 1 -vf scale=540:-1 /dev/shm/m47/<X>/out/v41_<s>.jpg`, look at them with Read).
- What makes it good: real places with depth, warm practical lights against the Bankers navy/blue, lit HERO OBJECTS big and close
  (50–80 % of the frame) with crisp shadow-map shadows + contact shadows + a rim light, figures printed on real plates / paper / screens,
  white captions low on screen (the engine draws them at y≈1500 — keep y ≥ 1350 clear of important print), blue fog closing the distance.
- **HIGH REALISM, HEAVY TEXTURE, DETAILED ENVIRONMENTS** (the brief): every place is dressed like a real location (furniture, fittings,
  cables, signage, wear), not a stage with one object.
- **ZERO SCENE REPETITION**: every station is its own place and its own framing. The ONLY repeat in the film is the Equifax tower
  (hook at night, honest1 in daylight — at most twice).
- ONE continuous world the camera travels through: smooth, always moving; transitions are MOTIVATED (push into a window, a screen, a
  cable, an envelope → the next station opens on a matching thing and pulls out) or continuous glides. Hard cuts only between two
  settled framings, few in the film. Strict VO alignment: each thing lands on its word.
- THE SIGN SYSTEM is ONE style everywhere (CLAUDE.md 2026-12-21 clean-minimal rules 1/11): printed labels in Figtree (fonts3d.ts),
  white or navy on real carriers, Bankers palette (navy #0B1F3A-ish, Bankers blue, white, one warm accent); red ONLY for the glitch
  (wrong code line, flipped scores).

## ★★★ BINDING RULES (read `/home/user/bankers/Bankers/CLAUDE.md`: the 2026-12-19 HARD RULE section (`grep -n "HARD RULE: NO MADE-UP" CLAUDE.md`)
## items 1–20, the 2026-12-18 section, rule 22 "THE DETAIL STANDARD", and the 2026-12-21 V47 section)
- **ONLY REAL, RECOGNISABLE THINGS.** No invented machines, gauges, contraptions or symbolic boxes. A data centre is racks, cable trays,
  raised-floor tiles, hot/cold aisles; a mailbox is a real US curbside/porch mailbox; a rate sheet is a printed lender rate sheet.
- **THIS IS NOT THE 2017 BREACH**: no hackers, hoodies, padlocks, skulls, "HACKED", green Matrix rain. It is a coding issue: neutral,
  office-like, plausible.
- **People**: generic people ONLY, ONLY seen from behind or over the shoulder (never a face, profile or reflection of a face). No
  executives, no plaintiffs, no judge. If you use a person, use the approved Rocketbox cast as built
  (`/home/user/bankers/Bankers/Resources/people/` — README, models; `src/people/cast.js`, `human.js`, `hands.js`, `handcheck.js`; V46's
  `src/w3d/d46_man.tsx` + `d46_manpose.js` show how it was loaded), and the HAND RULES (CLAUDE.md HARD RULE item 9) apply in full —
  hands resting naturally, never palms up at nothing. If a person does not read right in stills, leave people out and show their
  traces (coat on a chair, two mugs) instead.
- **Logos**: the Equifax wordmark is allowed ON ITS BUILDING AND ON SCREENS/PAPER that would carry it, shown neutrally (draw it on canvas:
  the word "EQUIFAX" in bold geometric capitals, Equifax red #C8102E on white or white on dark — no download, no tagline). No other
  real logos (banks, lenders, USPS eagle) — use generic signage ("POST OFFICE", "LOANS").
- Things appear ONE BY ONE on their words. Motion = the camera moving around real things, or the one action the line names.
- **No lighting change inside a station** (except a screen/monitor wall that the line says goes dark). Lights render ONLY inside your own
  station's window (`f >= from && f <= to`), or they leak.
- **Texture**: every visible surface carries a real PBR map (colour + normal + roughness) from CC0 Poly Haven / ambientCG. Many are
  ALREADY in `public/tex/` (`ls public/tex` — asphalt_snow, snow_02, concrete…, marble…, veneers, brick, carpet, plaster, metal plates);
  new: Poly Haven `https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/<name>/<name>_diff_1k.jpg` (+ `_nor_gl_1k.jpg`, `_rough_1k.jpg`;
  list with `https://api.polyhaven.com/files/<name>`), ambientCG `https://ambientcg.com/api/v2/full_json?q=<word>`. CC0 only, 1k jpg,
  ≤ 40 MB new per builder, recorded in `public/tex/SOURCES_<X>eq.md`. Load via `staticFile("tex/...")` with delayRender/continueRender,
  cached at module level; SRGB colour map, real-world repeat, anisotropy 8 (copy a loader such as `d46_pbr.ts`/`v46_pbr.ts`).
- Print ONLY via `canvasTex` (kit.tsx — the font race fix); ≥ 2048 px where the camera nears; upright, unmirrored. A per-frame changing
  texture (a counter, a code line flicker, a score flip) is drawn deterministically from `f`, cached per distinct state (key = id +
  quantised value) — never state carried between frames (the film renders in chunks on several machines).
- Figures/words printed anywhere: ONLY the list in "What you may print" below, plus generic non-figure set dressing text that is
  unreadable or blurred at its distance. NO "·" anywhere (two lines or two plates instead). No relative dates. Labels 4 words or fewer.
- Every figure the voice names: cap height ≥ ~96 px at 1920 in its settled framing, fully inside its carrier, above y ≈ 1350, landing ON
  its word (0–2 f after the word's first frame), readable ≥ 1 s before any transition.
- NOTHING COPLANAR (≥ 5 mm), no two transparent surfaces sorting, no one-frame pops (a change is a 4–8 f eased move/fade — except the
  designed glitch flicker of the red code line, which is a deliberate 2–3 f on/off, never a full-frame flash), rotating parts ≤ 30°/f,
  a re-posed instance gets a NEW Matrix4 each render, objects rest ON surfaces, nothing passes through anything, curved things ≥ 48 segments.
- Many instances (monitor tiles, racks, windows, snow): InstancedMesh, deterministic from f, triangle count sane.
- A hard cut never lands on a thing in mid-move; at each window start check start+1, +10, +25, +50 with the caption on.
- No scene over 7 s on screen.
- Sound (optional, few): subtle, tied to one visible action (the monitor wall powering down, a mailbox lid, a stamp), vol 0.15–0.4.
  NO ping, NO click/tick, NO whooshes (the integrator adds camera whooshes), no ambience. New .wav in `public/sfx/<x>eq_*.wav`: list the
  file, length and wanted level in your report (the integrator adds SfxLayer entries). If unsure, add no sound.

## The engine (your mirror's `src/w3d/`)
`kit.tsx` (World3D, makeCam, smoothCam, canvasTex, std/phys, ease/smoother/lerp, rnd, FOG), `mx.tsx` (spring, glide, wobble, breathe,
bevelBox, DustMotes, Shaft), `print_type.tsx`, `money.tsx` + `public/bill100.png` (the $100M block in the hook: banded $100 bricks),
`fonts3d.ts` (Figtree / Anton / Instrument Serif), `label_style.ts`, `clean46.tsx` (`Text3D`, `Figure42` floating count-up — a reference for
a clean deterministic counter). Reusable REAL sets you may COPY into your own prefixed files and improve (never edit the originals):
`n46_city.tsx` + `n46_tower.tsx` + `t46_tower.tsx` (night skyline + glass tower), `n46_snow.tsx` + `t46_snow.tsx` (snow), `d_mailbox.tsx`,
`d_house.tsx`, `d_shrub.tsx`, `town_parts.tsx` (suburban street), `d46_desk.tsx` + `d46_room.tsx` + `d46_props.tsx` (an office desk/room),
`s46_screens.tsx` (screens), `d46_post.tsx` (post), `w46_hall.tsx` (marble hall — a courthouse interior base), `b_room41.tsx`/`b_desk41.tsx`
(V41's panelled office), `a_pallet.tsx`/`a_bundles.tsx` (banded cash), `e_led.ts`/`n46_led.ts` (LED screens), `h46_bldg.tsx`.
Station examples: the current `st_*.tsx` (old films — reuse their plumbing, never their objects).

## Station contract (`src/w3d/eq_<id>.tsx`; your helper files prefixed `<x>eq_*`, e.g. `heq_tower.tsx`, `req_porch.tsx`)
```ts
export const ST = { id, origin: [x, 0, z], from, to, light: { target, shadowBox, keyI, fillI, rimI?, key? }, lightGain?, shots, Scene, sfx };
// from = WIN()[id].start - 8, to = WIN()[id].end + 8 ; shots: () => [{ a, b, pos, target, fov, cut? }] in WORLD coords, film frames.
// FIRST SHOT IS A CUT at the window start (the hook: frame 0 already moving, shots from a: -10). The LAST shot keeps a gentle move
// through end + 8. Two stations of one builder in one place share origin and Scene; gate the shared set so it never double-renders where
// their mount ranges overlap (the earlier station draws it until its `to`, the later from where the earlier is no longer mounted).
```
(The old `st_*.tsx` files are V46's; do not edit or import them — your stations are NEW files `eq_<id>.tsx`.)
1 unit = 1 m, ground y 0, keep each place within ~60 m of its origin; separate places of one builder ≥ 150 m apart (e.g. origin x + 0,
+150, +300 on z). Timings ONLY via `wAt("word", after)` / `wEndAt` from `./windows` (look at how windows.ts uses `S(word, after)`).
Camera: smoothCam (CAM_SIGMA 14) runs over the whole film — design overlapping shots, no stop-and-go, no reversal, never through geometry
(a push THROUGH a window is through the open pane/opening only).

## Windows and words (frames; first frame of each word; "/" = caption chunk)
| id | frames | builder | words |
|---|---|---|---|
| hook | 0–147 | H | A@0 computer@4 glitch@14 sent@25 wrong@34 / credit@44 scores@53 and@64 data@71 / on@79 about@87 4 million@94 Americans.@117 |
| fund | 147–235 | H | Equifax@151 agreed@158 to@169 pay@174 $100 million.@179 |
| dates | 235–328 | D | Between@239 March 17@242 and@269 April 8, 2022,@274 |
| cables | 328–454 | D | a@332 coding@337 issue@345 at@355 Equifax@359 / sent@376 lenders@388 some@397 wrong@407 credit@417 scores.@427 |
| street | 454–565 | R | It@458 hit@460 people@464 applying@472 / for@482 loans,@490 / insurance@508 and@520 other@530 services.@536 |
| court | 565–652 | C | Equifax@569 denies@578 breaking@592 / the@604 law,@611 / but@625 agreed@632 to@643 settle.@649 |
| porch | 652–809 | R | The@656 estimated@677 payment@687 is@698 / $95 to $280@708 per@769 valid@780 claim.@790 |
| office | 809–945 | I | Here's@813 what@817 almost@820 nobody@829 understands.@845 / Your@875 credit@878 score@887 isn't@897 / a@909 fact@913 about@923 you.@932 |
| datacenter | 945–1050 | D | It's@949 a@954 calculation@957 a@973 computer@980 / runs@989 every@1001 time@1012 a@1019 lender@1024 asks.@1028 |
| macro | 1050–1120 | D | Change@1054 the@1058 code,@1064 / and@1073 the@1085 number@1088 changes.@1093 |
| ratesheet | 1120–1189 | C | And@1124 that@1128 number@1132 helps@1143 set@1151 / your@1160 interest@1165 rate.@1175 |
| mortgage | 1189–1366 | I | On@1193 a@1194 $400,000@1198 mortgage,@1228 / a@1251 rate@1253 a@1258 quarter@1264 point@1271 higher@1280 / costs@1292 about@1302 $68@1312 a@1339 month.@1345 |
| postoffice | 1366–1444 | R | The@1370 deadline@1375 to@1382 file@1388 is@1397 December 28.@1406 |
| doormat | 1444–1519 | R | Eligible@1448 people@1453 were@1463 sent@1469 / a@1475 notice@1479 with@1486 a@1494 claim@1497 ID.@1504 |
| honest1 | 1519–1729 | H | Now,@1523 the@1536 honest@1538 part.@1547 / Equifax@1555 has@1574 said@1583 fewer@1589 than@1598 / 300,000@1606 consumers@1635 saw@1652 their@1662 / score@1667 move@1676 25 points@1682 or@1711 more.@1715 |
| cutoff | 1729–1856 | C | But@1733 for@1736 a@1743 borrower@1747 near@1755 / a@1766 lender's@1771 cutoff,@1781 / a@1802 few@1804 points@1811 can@1821 decide@1828 the@1838 rate.@1842 |
| question | 1856–2078 | I | So@1860 be@1864 honest.@1876 / How@1896 often@1898 do@1905 you@1910 check@1916 your@1922 credit@1928 score?@1934 / Tell@1952 us@1955 below.@1959 (voice ends 1970; close covers from ≈ 1980) |

Origins: H [0,0,0] · D [800,0,0] · R [1600,0,0] · I [2400,0,0] · C [3200,0,0].
Note mortgage (5.9 s), porch (5.2 s), honest1 (7.0 s) and question (7.4 s incl. the close) are long: give each a real second movement
inside the same place (a glide to a second subject), never a long static hold.

## What you may print (nothing else)
EQUIFAX (the wordmark, on its tower, lobby wall, screens, paper) · 4,000,000 SCORES (counter values rising to it) · $100M ·
$100,000,000 · MARCH 17, 2022 · APRIL 8, 2022 · (calendar pages: MARCH / 17 / 2022 and APRIL / 8 / 2022) · CODING ISSUE · CREDIT SCORE ·
LOAN APPLICATION · FOR SALE · LOANS · INSURANCE · UNITED STATES DISTRICT COURT · NORTHERN DISTRICT OF GEORGIA · CASE 1:22-CV-3072 ·
EQUIFAX DENIES WRONGDOING (two lines, on a plaque or a court document on the bench, not floating) · SETTLEMENT · EST. $95–$280 ·
PER VALID CLAIM · YOUR SCORE · EVERY REQUEST · CREDIT REQUEST · RATE SHEET · 30-YEAR FIXED · 7.15% · 7.40% · $400,000 · MORTGAGE STATEMENT ·
MONTHLY PAYMENT · $2,702 · $2,770 · +$68 A MONTH · POST OFFICE · DEC 28 · CLAIM DEADLINE · CLAIM ID · (claim ID digits only BLURRED,
never readable) · UNDER 300,000 · 25+ POINTS (two lines) · CUTOFF · APPROVED · CHECK YOUR SCORE · the $100 note's own print.
Generic unreadable dressing (blurred code lines, rows of score digits on the monitor wall that are too small to read as a specific value,
small print on a statement) is fine. A legible specific credit score number is NOT allowed — show score tiles at monitor-wall scale, and
in close-ups show the score as the word CREDIT SCORE or YOUR SCORE with digits scrambling/blurred.

## THE FIVE JOBS

### H — THE TOWER (hook, fund, honest1) — mirror /dev/shm/m47/H, still port 5981, origin [0,0,0]
Build THE EQUIFAX TOWER: a modern glass office tower (curtain wall with mullions, lit floors, a lit EQUIFAX wordmark sign near the top) in
a night skyline (copy and improve `n46_city.tsx`/`n46_tower.tsx`/`t46_tower.tsx`; real PBR glass/metal/concrete, lit office interiors
behind the glass — desks, ceiling lights — visible through the windows).
- HOOK 0–147 (frame 0 ALREADY MOVING fast): a fast push-in over the night skyline to the tower's lit EQUIFAX sign and down to one lit window;
  the camera DIVES THROUGH the window (≈ 30–45) into an OPERATIONS ROOM (real: rows of desks with monitors, a big MONITOR WALL of tiled
  screens each showing a score tile; carpet, ceiling tiles, cable trays). On "glitch" (14)/"wrong" (34) ONE line of code on a desk monitor
  in the foreground flickers RED; on "credit scores" (44–60) the red spreads tile by tile across the monitor wall (flipped scores = red
  tiles); a counter on the wall's central display climbs to **4,000,000 SCORES**, landing on "4 million" (94), settled ≥ 1 s (94–130).
  Stay ≤ 7 s per place: the dive splits it naturally.
- FUND 147–235 (the kicker, a glide — no cut): on "Equifax agreed" (151) the monitor wall goes DARK (eased 6–8 f, the one light change),
  the camera pulls BACK out through the same window into the night: beside the tower base, on the plaza, a $100,000,000 block of banded
  $100 bricks on pallets (real: shrink-wrapped pallets, about 2 m tall, lit by plaza lamps — a believable volume of $100M in $100 notes is
  ≈ 10 pallets / 1 tonne; build that honestly) with a big printed band/placard $100M (or $100,000,000) landing on "$100 million." (179),
  readable ≥ 1 s (179–230). Cover frame.
- HONEST1 1519–1729 (side 1 of the honest part; the tower's ONLY second appearance, in DAYLIGHT — a different framing: low angle from the
  plaza, overcast morning light, no money block): "Now, the honest part." (1523–1555) a calm slow rise up the facade; on "Equifax has said"
  (1555) a clean lobby sign / glass panel by the entrance carries the EQUIFAX wordmark; on "300,000" (1606) a large plate on the plaza
  (stone plinth or a lit lobby screen) reads UNDER 300,000 and on "25 points" (1682) its second line 25+ POINTS (two lines, no "·"),
  settled to 1729. Neutral, factual, calm — equal weight to C's cutoff side 2.
- ★ SHARED TOWER: as soon as the tower + sign read right (aim ≤ 60 min in), copy the tower component to `/dev/shm/m47/SHARED/` with a
  README line (component, props, footprint, sign height) — C may show it far in the background of the courthouse skyline (optional).

### D — THE DATA PATH (dates, cables, datacenter, macro) — mirror /dev/shm/m47/D, still port 5982, origin [800,0,0]
- DATES 235–328: inside the Equifax building, a real office CORRIDOR (carpet tile, glass partitions, ceiling lights) with a big wall
  calendar / a flip desk calendar on a reception counter: pages flip from MARCH 17, 2022 (landing on "March 17" 242) to APRIL 8, 2022
  (landing on "April 8, 2022," 274), each page a real calendar page (month on top, big day number, year). The flips are real paper
  pages turning (eased, ≤ 30°/f), not fades. Slow push along the corridor toward a door marked with a small server-room sign.
- CABLES 328–454: push through into the server room and DOWN through an open raised-floor tile: fibre-optic cables in a tray under the
  floor carry light pulses (real fibre bundles, the light travelling along them, a few pulses red after "wrong" 407); on "coding issue"
  (337) a small plate/label on a rack reads CODING ISSUE (or a monitor line); the camera follows a pulse along the cable and arrives (a
  motivated match: the cable surfaces into a desk) at a BANK-BRANCH LOAN OFFICER'S desk (generic branch: counter, sign LOANS, chair) —
  over the officer's shoulder (person from behind, or the empty chair + nameless desk) the screen shows CREDIT SCORE with the score area
  turning red, landing on "wrong credit scores." (407–440).
- DATACENTER 945–1050: a HYPERSCALE DATA-CENTRE aisle (long rows of racks with blinking status LEDs, hot/cold aisle containment, overhead
  cable trays, concrete floor; scale is the point), the camera gliding fast down the aisle; on "calculation" (957) the racks' LEDs pulse in
  a wave; a floor-mounted aisle sign or overhead display reads EVERY REQUEST landing on "every time" (1001–1015); "a lender asks" (1024)
  a single request light travels down the aisle toward the camera.
- MACRO 1050–1120 (the film's ONE dial): a macro on a monitor's code (shallow depth of field look: big monospace code lines, soft
  background): on "Change the code," (1054–1070) ONE character changes (cursor, the char replaced, red then white); on "the number
  changes." (1088–1100) the camera racks to a real analogue-style score dial gauge on a second screen whose needle swings (eased, the one
  dial) — no legible score number on it (just the arc, ticks, the words CREDIT SCORE).

### R — THE HOMES AND THE MAIL (street, porch, postoffice, doormat) — mirror /dev/shm/m47/R, still port 5983, origin [1600,0,0]
- STREET 454–565: a SUBURBAN SPRING STREET (green lawns, blossoming trees, houses, parked cars, sidewalk; copy/improve `town_parts.tsx`,
  `d_house.tsx`, `d_shrub.tsx`): a real estate FOR SALE sign on a post in a front lawn on "applying" (472); the camera glides to the house's
  kitchen window and THROUGH it to a KITCHEN TABLE: a credit card and a printed LOAN APPLICATION form on the table (on "loans," 490), a
  couple seen FROM BEHIND at the table (approved cast, hand rules; or leave them out — then two mugs and a coat on a chair); on
  "insurance" (508) an insurance quote letter slides into view on the table (printed INSURANCE at its top).
- PORCH 652–809: a SNOWY winter PORCH (snow on the steps and railings, a wreath, porch light warm): a real wall-mounted porch mailbox; on
  "estimated payment" (677–700) the lid lifts and an ENVELOPE rises/sits out of it; on "$95 to $280" (708) the envelope's window/letter
  reads SETTLEMENT and big EST. $95–$280, readable to ≈ 790; second movement: the camera glides down the porch to the envelope close,
  PER VALID CLAIM on its line on "valid claim." (780–800). Real snow falling (deterministic from f).
- POSTOFFICE 1366–1444: a SNOWY small-town POST OFFICE exterior at dusk (brick, a POST OFFICE sign — no USPS eagle, a STREET CLOCK on a
  post, wreaths on the doors, snow on the ground, a blue collection mailbox): on "deadline" (1375) a sign in the post office window/a
  paper notice on the door reads CLAIM DEADLINE and on "December 28." (1406) DEC 28 (big), readable to 1444.
- DOORMAT 1444–1519: a front door from inside a hall: an ENVELOPE lies on the doormat (it lands through the letter slot on "sent" 1469,
  eased, real paper fall); the camera tilts down to its address window showing CLAIM ID with the digits BLURRED (on "claim ID." 1497–1510).

### I — THE SCORE AT HOME (office, mortgage, question) — mirror /dev/shm/m47/I, still port 5984, origin [2400,0,0]
- OFFICE 809–945: a HOME OFFICE at evening (desk, lamp, bookshelf, plant, window with dusk outside — detailed, lived-in): a laptop open on the
  desk showing a credit report page: YOUR SCORE big with the digits scrambling (never a stable legible number) on "Your credit score"
  (875–895); on "isn't a fact about you." (897–940) the score DISSOLVES into lines of code that stream off the screen (deterministic,
  eased) — the camera pushes into the laptop screen (motivated transition toward D's data-centre).
- MORTGAGE 1189–1366: a KITCHEN AT NIGHT (pendant light over an island, cabinets, window to dark garden): a MORTGAGE STATEMENT on the
  island, the camera close; MORTGAGE STATEMENT header, $400,000 on "$400,000" (1198); MONTHLY PAYMENT $2,702 (at 7.15%, small) visible by
  "a rate" (1253); on "a quarter point higher" (1264–1290) the rate prints 7.15% → 7.40% (eased re-print) and on "costs about $68" (1312)
  the payment line becomes $2,770 and a stamped/handwritten note +$68 A MONTH lands beside it, readable 1312–1366. Second movement: glide
  from the statement header down to the payment line.
- QUESTION 1856–2078 (the house close; its own place, not a callback): a living room at night, a phone lying on a sofa arm/coffee table
  lights up; its screen reads CHECK YOUR SCORE (a generic app card, no brand) on "check your credit score?" (1916–1940); slow push in; keep
  moving gently to 2078 (the BANKER$ close covers from ≈ 1980).

### C — THE COURT, THE RATE, THE CUTOFF (court, ratesheet, cutoff) — mirror /dev/shm/m47/C, still port 5985, origin [3200,0,0]
- COURT 565–652: an ATLANTA FEDERAL COURTHOUSE exterior (a real-looking federal courthouse: stone, columns or a modern stone block with a
  carved name UNITED STATES DISTRICT COURT, flagpole with a US flag, steps) for ≈ 1 s, then a glide/cut inside to an EMPTY COURTROOM (wood
  panelling, the bench, the seal-less wall, gallery benches; copy `w46_hall.tsx`/`b_room41.tsx` textures for wood/stone): on "Equifax denies"
  (569–590) a brass plaque / the case document on the bench reads CASE 1:22-CV-3072 and on "breaking the law," (592–615) EQUIFAX DENIES
  WRONGDOING (two lines), readable to 652; on "agreed to settle." a document labelled SETTLEMENT lies on the counsel table.
- RATESHEET 1120–1189: a lender's printed RATE SHEET on a desk (RATE SHEET, 30-YEAR FIXED, rows of rate tiers by score band with the score
  bands blurred/small): a highlight bar sits on 7.15%; on "helps set" (1143–1160) the highlight SLIDES UP one tier to 7.40% (eased), on "your
  interest rate." (1165–1185).
- CUTOFF 1729–1856 (side 2 of the honest part, EQUAL weight to H's honest1 — same calm light level, similar framing weight): a loan
  officer's approval screen (in a bank branch, different from D's branch — e.g. a mortgage office with glass walls): a horizontal score
  bar with a CUTOFF line; the applicant's marker sits JUST UNDER the line (2 points short — shown by position, no legible numbers) on
  "near a lender's cutoff," (1755–1790); on "a few points can decide the rate." (1804–1845) the marker nudges up past the line and an
  APPROVED badge fades on (eased), readable to 1856.

## Where to work / checks / report
- REAL project (read-only for you): `/home/user/bankers/Bankers/Videos/Video 47 — Equifax Glitch/`. Your mirror `/dev/shm/m47/<X>` is ready.
  Set YOUR mirror's `src/w3d/stations.tsx` STATIONS to YOUR stations only (story order) — read the empty file and V46's
  `Video 46 — Buffett Cash/src/w3d/stations.tsx` for the import/array shape. Work only in your mirror, only in your files (`<x>eq_*` +
  your `eq_*.tsx` + `public/tex/<new>` + `public/sfx/<x>eq_*.wav`). Never edit kit.tsx, mx.tsx, Main.tsx, windows.ts, take.ts,
  SfxLayer.tsx, Root.tsx or other builders' files. `/dev/shm/m47/SHARED/` is the only shared place (H writes, others read).
- Stills (TWO run at once on this 4-core machine — always through the queue, batch frames into ONE call):
  `cd /dev/shm/m47/<X> && STILL_OUT=out/s PORT_STILL=<port> /dev/shm/m47/stq.sh --scale 0.4 <f1> <f2> …` (≈ 40–120 s a frame; a few
  `--scale 1` hero stills only; budget ≈ 30 stills). LOOK at every PNG with Read. Never `rm -rf` anything outside your mirror's out/;
  never kill processes you did not start (and never `pkill -f`). If a still job dies on the font gate, re-run the missing frames.
- Disk: the main disk is FULL — write nothing outside /dev/shm (`export TMPDIR=/dev/shm/tmp47` for everything you run).
- Before reporting: `npx tsc --noEmit -p .` clean; `TMPDIR=/dev/shm/tmp47 bash scratchpad/camdump.sh && python3 scratchpad/camjerk.py
  out/cam_s.json 7` (max ≤ 7 px/f² in your windows); stills of every beat at the frame each thing lands, the first frames after each cut
  (start+1, +10, +25, +50 with the caption), each settled framing; one scale-1 still per station of its hero framing. Ask of every still:
  "Is every object here a real thing a viewer names at a glance? Is it detailed and textured like V41? Would Timur ask 'what is that'?"
- Never render the film, publish, commit/push, call paid services (Higgsfield, ElevenLabs …), or touch anything outside /dev/shm/m47/<X>
  (and SHARED for H). No questions — decide, and list the decisions in the report.
- Report (plain text, tight): every new/changed file (mirror paths); per station what a viewer sees beat by beat with frames; where each
  figure lives + cap height px at 1920 + its word; lighting; sound cues (file, length, level, frames); camjerk; the still paths that prove
  it; Poly Haven / ambientCG assets used; anything unfinished.
