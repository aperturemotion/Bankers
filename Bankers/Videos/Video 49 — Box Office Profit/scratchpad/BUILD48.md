# V48 BUILD (2026-12-23) — "Christmas costs 9.1% more" — composition ChristmasCost
You are one of six builders (A–F). Each builds some stations of ONE ≈70-s film in the Bankers 3-D World engine (Remotion + three.js).
Word timings are a STAND-IN: the real voice take replaces `src/w3d/take.ts` later. **Every timing goes through `wAt("word", after)` / `wEndAt` / `WIN()`
from `./windows`; never type a film frame number.** A window can get 15 % shorter or longer: write moves as fractions of the window or word-relative.
The integrator owns windows.ts, take.ts, Main.tsx, stations.tsx, kit.tsx, mx.tsx, SfxLayer.tsx, Root.tsx, PLAN.md.

## THE STYLE: Video 47 (primary) and Video 41 — realistic, heavily textured 3-D, documentary feel
Look first: `ffmpeg -ss <s> -i <mp4> -frames:v 1 -vf scale=540:-1 $M/out/ref_<s>.jpg` (ffmpeg in /home/user/ffbin) on
`/home/user/bankers/Bankers/Videos/Video 47 — Equifax Glitch/delivered/*.mp4` and `…/Video 41 — Buffett Fortune/delivered/*v3.mp4`, 6–8 frames each.
Then read in `/home/user/bankers/Bankers/CLAUDE.md`: lines 300–420 (THE DETAIL AND TEXTURE LAW), 680–850 (NO MADE-UP OBJECTS, people and hand rules),
2308–2333 (V47 lessons), 2385–2408 (CAMERA). And "Rules carried" in this project's PLAN.md, and the facts in FACTCHECK.md.

## BINDING RULES
- Real PBR maps (colour + normal + roughness) on every visible surface; full place in every direction the camera sees; blue fog closes distance.
- Only real, nameable things, right proportions, resting on / hanging from something. Real words on every print and screen; no grey lines, no blur as cover.
- Print ONLY through `canvasTex` (kit.tsx), Figtree (fonts3d.ts), ≥ 2048 px where the camera nears, inside its panel with margin, upright, unmirrored.
- Figures: cap height ≥ 96 px at 1920 in the settled framing, on a real carrier, above y = 1350, landing 0–2 f after the word's first frame, settled ≥ 1 s
  where the window allows (otherwise at once and to the end). No "·" anywhere, no relative dates, labels ≤ 4 words. Print ONLY your job's listed text and
  the figures in FACTCHECK.md's last line; plain non-figure dressing words are fine (EXIT, GATE, store words). No made-up prices or numbers a viewer
  could read as data (small price tags on gifts: a tag without a number, or a tied ribbon tag with TOYS / JEWELRY / CANDY).
- No real brands or airline/store logos, no real person's likeness. People: only the approved cast (`src/people/`, README in Bankers/Resources/people), from
  behind or far, never a face close-up; hand rules + handcheck for any visible hand. If a person does not read right, leave them out and show traces.
- Camera: one continuous eased glide per shot (`cameq_glide.ts` `glide`, or `cp_cam.ts` `camGlide`), always moving, ≤ 30 px/f, no shake, reversal or
  stop-and-go; never through geometry or under a header; subject stays whole in frame; hero big and close (50–80 %).
- First shot of a station is a cut at its window start (frame 0 already moving, v0 ≈ 0.5) that MATCHES the outgoing picture of the station before (see hand-overs);
  the last shot keeps moving gently through end + 8. Hand-overs marked ONE MOVE inside a builder's own stations: no cut at all if you can.
- Lights only inside your own station's window (`f >= from && f <= to`), constant through it. Shadow-map shadows + contact shadow + rim.
- ≥ 5 mm between surfaces, no sorting transparents, no one-frame pops, new Matrix4 for re-posed instances, no per-frame state (chunks render on several
  processes), InstancedMesh for many, snow deterministic from f (`req_snow.tsx`, `n46_snow.tsx`). Falls obey gravity and end resting ON a surface.
- Never edit a shared material in place (clone it). Triangle count sane (≤ ≈ 1.2 M a station), textures 1k (2k only for a hero).
- Sound: list 1–4 subtle cues tied to visible actions (object, frame via wAt, wanted file from public/sfx or a description). No ping/click/tick/bell. Don't download any.
- New textures: CC0 only (Poly Haven `https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/<n>/<n>_diff_1k.jpg` + `_nor_gl_1k` + `_rough_1k`; ambientCG),
  ≤ 25 MB per builder, listed in `public/tex/SOURCES_<X>48.md`. ~60 sets are already in public/tex.
- Reuse real sets by COPYING into your own prefixed files: snow/street/porch/houses `req_*.tsx`, `town_parts.tsx`, `d_house.tsx`, `d_shrub.tsx`; cars
  `d_car.tsx`, `d45_car.tsx`, `l46_car.tsx`; rooms `ieq_kitchen/living/office.tsx`, `b_room41.tsx` + `b_desk41.tsx` (panelled study), `req_hall.tsx`; counters
  `c47_counter.tsx`, `deq_branch.tsx`; brass balance `a_scale.tsx`; LED/flap boards `e_led.ts`, `n46_led.ts`; shops `n46_shop.tsx`; cash `money.tsx`.
  Improve them: this film must not look like the old one with new labels.

## Station contract — `src/w3d/xm_<id>.tsx`, helpers `<x>48_*` (e.g. `a48_town.tsx`); worked example: any `eq_*.tsx`
`export const ST = { id, origin:[x,0,z], from: WIN()[id].start-8, to: WIN()[id].end+8, light:{target,shadowBox,keyI,fillI,rimI?,key?}, lightGain?, shots: () => [{a,b,pos,target,fov,cut?}], Scene, sfx: () => [] }` (sfx is a FUNCTION)
World coords, metres, y up. Origins: A x=0, B x=1000, C x=2000, D x=3000, E x=4000, F x=5000; a builder's separate places ≥ 200 m apart on z.
Run `node scratchpad/winlist.mjs` for windows and words.

## THE JOBS (words are in PLAN.md's table and winlist)
**A — hook, depart.** The most detailed scene of the film. Hook: frame 0 already moving over a realistic snowy small town at dusk (textured roofs with snow, lit
windows with real rooms, trees, street lamps, cars, chimney smoke, falling snow; far off an airport's glow with runway lights and a tower), gliding down to one warm
living-room window with a wreath: decorated tree, fire in a brick fireplace, stockings, wrapped presents with ribbon and patterned paper. On the biggest present a card
tag flips up and reads CHRISTMAS / +9.1% on "9.1%". Then on "more than a year earlier" the glide passes the other presents, each with a small plain ribbon tag.
Bring the town close so the approach stays ≤ 30 px/f. The window frame, airport glow and tag together = the cover frame (say which frame).
Depart, ONE MOVE if possible: back out through the (open-paned, no glass hit) window, up over the snowy roofs toward the airport glow, and into a packed Christmas-decorated departures
hall (garlands, big tree, travellers with luggage from behind, check-in rows, tall windows with snow). A giant split-flap departure board flips to AIRFARE / +29.7%,
landing on "main", big, readable to the window's end. The window is only ≈ 2.8 s: a hand-over cut hidden on a matching shape is allowed (e.g. window mullions of house → hall glazing).
**B — aisle, checkout.** Aisle: a grocery-and-gift store aisle at Christmas (gondola shelves full of real packaged goods with invented generic words, garlands, floor
tiles, ceiling lights). A wire/wicker shopping basket on a display table fills with 13 distinct things dropping in one by one from "Christmas" to "categories": toy,
ring box, candy, ham, turkey, plane ticket, gas can, book, sweater, perfume, wine-free cider bottle, hotel key card, watch box. Sizes must plausibly fit (big basket, small gas can; pile
it honestly). A shelf-edge sign / basket plate reads 13 CATEGORIES on "13". Finder does not publish the 13 names: don't put a category list on screen. Second movement: the basket goes toward the register.
Checkout: a real till lane (belt, scanner, two receipt printers, card reader). Two receipts print side by side on one scale, same mm per percent: CHRISTMAS +9.1% (on "9.1%") prints longer than ALL PRICES
+3.7% (on "3.7"), true ratio 9.1 : 3.7, header NOV 2025 TO NOV 2026.
**C — shop, dinner, envelopes.** Shop: toy and jewelry shop window seen from the snowy pavement (train set, bears, ring stands), its hanging price tag turns and reads GIFTS / +4.3%. ≈ 2 s: open already
close. Dinner: a family dinner table being set (glazed ham, sides, candles, china, linen; the last dish is set down), place card FOOD / +3%. Envelopes: a kitchen island by day-end light, a wicker basket; household money
in labelled paper envelopes stacked to the true BLS weights: GROCERIES 8.2, GAS 4.0, HOTELS 1.3, FLIGHTS 1.1, GIFTS 0.5 (toys + jewelry) → stack heights in that ratio, labels as words only, no numbers. They stand up one by one
from "Each item" on; the plate WEIGHTED BASKET lands on "basket."
**D — highway, pump, interstate.** Highway: snowy highway at NIGHT from an overpass, a long river of red tail lights (real cars), a green roadside sign TRAVEL / +21%. Pump: gas station canopy at night, a real
fuel pump close, hose and nozzle, snow; the display rolls to GAS / +22.2% on "22.2%" (no price per gallon). Interstate: DAY, a different place (snowy hills, wide interstate packed both ways, overhead gantry): sign
121 MILLION / TRAVELERS on "121 million"; the second movement follows the cars on "almost exactly the record" (no extra figure). It must not look like the night highway.
**E — gate, checkin, runway.** Gate: airport gate lounge, a plane (no livery logo) at the jet bridge through big windows in falling snow, gate screen AIRFARE / +29.7%. Checkin: a check-in counter elsewhere (desk, bag scale, belt, suitcase with tag), a
boarding pass held in a hand (cast, hand rules) or lying on the counter if the hand is not right; counter screen $1,000 ROUND TRIP on "$1,000," then +14% on "14%.", label AAA BOOKINGS. Never show +29.7% here. Runway: quiet runway at dawn, edge
lights, one plane far off, cleared snow banks; airfield sign 7.94M FLYERS on "7.94 million," then DOWN FROM 8.1M on "8.1.". Same light level and weight as D's interstate.
**F — scale1, scale2, question.** Scale1: wood-panelled study by the fire, a large antique brass balance (from a_scale.tsx, much richer) with a brass index arc. Many small wrapped gifts are set on one pan, one by one, and the beam barely moves; a small brass plate PRICE INDEX. The
other pan holds an even set of brass weights. Scale2 (same study, new angle, its only return): a packed suitcase stands on the pan; on "jumps" the suitcase's lid bulges and it settles heavier (stuffed until the straps strain, physical), the beam tips hard on "drags", the needle
swings to a plate +9.1% on "up." Not a literal weight table: no claim that flights are the heaviest item. Question: a front hall at night: a console table with a plane ticket (FLYING), car keys (DRIVING), slippers and a cocoa mug (HOME), each lit/approached on its word; snow in the door
glass; keep a gentle move to the film's end (the BANKER$ close covers it).
Hand-overs: A hall board → B shelf-edge sign (same rectangle, same place in frame); B basket → B belt; B receipt paper → C price tag; C tag → C place card; C candle flames → D tail lights;
D sign → E gate screen; E fuel hose under the wing → D pump hose; D pump display → F fireplace; F pan → C basket; C envelope → F suitcase; F suitcase → E bag at check-in; E boarding pass → D gantry sign;
D road's centre line → E runway centre line; E runway lights → F hall lamp. Match shape + screen position + rough brightness at the cut.

## Where to work / checks / report
- Your mirror `/dev/shm/m48/<X>` is ready; stations.tsx there already imports only your stations (stubs until you write them). Work only there. The repo is read-only for you.
- `export TMPDIR=/dev/shm/tmp48` always. Stills: `cd /dev/shm/m48/<X> && STILL_OUT=out/s PORT_STILL=<port> /dev/shm/m48/stq.sh --scale 0.4 <f1> <f2> …`
  (a two-slot queue shared by six builders: batch frames, ≈ 25–30 stills in all, a few `--scale 1` for heroes and prints). Run it in the background with a long timeout. LOOK at every PNG with Read.
  Ports: A 5981, B 5982, C 5983, D 5984, E 5985, F 5986. Never kill a process you did not start; never `pkill`. Never delete outside your mirror's out/.
- Before reporting: `npx tsc --noEmit -p .` clean for your files; `bash scratchpad/camdump.sh && python3 scratchpad/camsmooth.py out/cam_s.json <a> <b>` PASS in each of your windows; stills at start+1,
  +10, +25, every landing, the settled framing, end−1. Ask of each: is every thing named at a glance, textured like V47, complete to every edge, nothing floating or cut off?
- Never render the film, publish, commit, push, use Higgsfield/ElevenLabs or any paid or posting service. Web access only to fetch CC0 textures. No questions: decide and list decisions.
- Aim to report in about 2 hours. Report, tight: files changed; per station the beats (word → what happens), figure cap heights, first/last framing for the hand-over; sound cues; camsmooth result; proving still paths; textures used; anything unfinished or that you are not happy with.

## 2026-12-23, later: THE VOICE TAKE IS IN (final timing)
`take.ts` in every mirror is now the real take: TOTAL 2109 f (70.3 s). Run `node scratchpad/winlist.mjs`. Shortest windows: dinner 2.0 s, highway 2.0 s, pump 2.1 s,
shop 2.2 s, depart 2.5 s. Longest: interstate 7.2 s, checkin 6.9 s. "9.1%" in the hook is at frame 24, "main" at 142, "up." (scale2) at 1234.
