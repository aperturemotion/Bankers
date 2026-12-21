# V46 "Buffett Cash" — the Style 3 rebuild (2026-12-21)

Timur, 2026-12-21: *"scrap the video about Warren Buffett … go back to the style … similar to 100 basis points … videos 30 to 34 … for
this video specifically."* The same day: *"the almost 2D style with the plain background, with the plain blue background, not 3D, not
fully 3D at least."*

## What it is built on

- **Engine:** Video 35's recovered engine (`src/bnx/`), unchanged apart from two small changes:
  - `counter_drums.Readout` takes a per-slot `ghost` opacity;
  - `bc_plinth.tsx` is V35's price plinth with its readout window sized to any slot list.
- **Shared object kit:** `bc.tsx`. It contains:
  - the house projection rig, Panel, Mesh, OnFace, Engrave and Fig/Lab (V35's TopLabel);
  - the $100 strap columns (sales_cash);
  - **Ground**, the plain blue ground: no floor plane, no grid, no room. It is only the Pool3D floor light plus soft footprint
    shadows.
- **Kept exactly as they were:** the script, the take (`vo_trimmed.mp3`), the word timings (`captions.ts`) and FACTCHECK.md.
  - The bed is V38's `711.mp3` at 0.18, as in V45.
- **Composition:** id `BuffettCash`, 1080×1920 at 30 fps, **TOTAL 1972 frames** (65.7 s), VO end 1882.

## The look: plain blue, almost 2-D (applies to every scene)

Every object stands front-on on the plain navy field: the house blue gradient plus the floor light pool, with a soft contact
shadow under each object.

- There is no room, floor plane, wall, skyline or horizon anywhere.
- Depth is shallow:
  - objects have volume and shading (blue steel, graphite, paper edges, $100 straps);
  - the action camera only pushes, pans and rides a moving thing;
  - the yaw is a constant few degrees, plus V35's `Turn` of −6° → +4.5°.
- The one light frame is the split, on V35's white stage. The close is white too, as in V35.
- Hand-overs are V35's own/crane/pushLight. There are 2 LightBreaks (into the two hero cards) and 2 lens flares (out of the hook,
  and out of the balance).

## Window → place → object → figure → camera → hand-over

| # | Window (f) | Place (file) | Real object(s), front-on on plain blue | On screen (FACTCHECK) | Action camera (focuses / ride) | In → out |
|---|---|---|---|---|---|---|
| 0–1 | 0–257 hook + hook2 | BcHook `bc_hook.tsx` | A stepped pile of real $100 straps on a graphite display base; on "$42 million" 4 courses drop onto the middle column, one by one, through "a day" | $352B / PILE OF CASH; $42M / A DAY | Whole pile from frame 0 → up the pile on $352B → rides the middle column's top as the straps land | own → pushLight + flare 1 |
| 2 | 257–311 calendar | BcCalendar | A steel desk calendar stand with a tear-off day pad: DECEMBER / 1 / 2026. Still and respectful | (the page itself) | Settles in on the date on "December" (ride) | approach → craneDown |
| 3 | 311–439 filing | BcFiling | The FORM 10-Q booklet (SEC header, QUARTERLY REPORT, FOR THE PERIOD ENDED / SEPTEMBER 30 / 2026, BERKSHIRE HATHAWAY INC.) on a document stand; on "pile" a strap column lands beside it | The period line lights blue on "September 30" | Booklet → push to the period line (ride) → out to booklet + column, riding the landing | fromBelow → craneDown |
| 4 | 439–538 split (**white stage**) | BcSplit | Ten $100 strap stacks in two rows land one after another; on "Treasury bills" the tenth steps forward and greys | 9 OF 10 / DOLLARS; TREASURY BILLS (89.2%) | Whole grid → ride across the rows as they land → settle | fromBelow → craneDown |
| 5 | 538–648 abel | BcAbel | A blue-steel desk name plate GREG ABEL / CHIEF EXECUTIVE (no likeness); on "decides" the straps land behind it | SINCE JANUARY 2026 | Plate → across to the title (ride) → back and up with the landing straps (ride) | fromBelow → pushLight + LightBreak |
| — | 648–721 | hero card | "Here's what almost nobody understands." | | | |
| 7–9 | 721–1024 tbill + counter + counter2 | BcBill `bc_bill.tsx` (one Turn span) | A $10,000 TREASURY BILL certificate in the clamp of the house drum-counter plinth | A SHORT LOAN TO THE GOVERNMENT; drums set on $9,894 (YOU PAY); 3 MONTHS; carry to $10,000 (YOU GET), 3 MONTHS LATER | Bill → up to its face on "loan" → down on the drums, riding as they set → back on "three-month" → in again for the carry (ride) | fromBelow → own → own → craneDown |
| 10 | 1024–1114 stacks | BcStacks | Five columns of $100 straps (3 front, 2 behind), knee-high, climbing one after another on "hundreds" | HUNDREDS OF / BILLIONS | Rides up with the climbing tops | fromBelow → craneDown |
| 11–12 | 1114–1337 rate + day | BcRate (one span) | A bank's steel rate board (U.S. TREASURY, 3-MONTH BILL RATE, 4.31%, NOVEMBER 30, 2026) beside a strap column climbing on "earns"; on "$42 million" its top course lifts off | 4.31% (Nov 30 2026); $15B / A YEAR; BEFORE TAX; $42M / A DAY | Whole → the board's rate (ride) → across to the climbing column (ride) → up to the lifted course (ride) | fromBelow → own → craneDown |
| 13 | 1337–1472 bnsf | BcRail | The after-tax quarter as a strap column; on "railroad" a blue-steel BNSF locomotive rolls up its rails head-on between the columns (logo lettering allowed); on "BNSF" the railroad's quarter lands, lower | $3.0B / CASH AFTER TAX; EACH QUARTER; $1.7B / BNSF ($3.0B/qtr vs $1.729B) | Up the climbing column (ride) → out to the rails as the locomotive rolls in (ride) | fromBelow → pushLight + LightBreak |
| — | 1472–1519 | hero card | "Now, the honest part." | | | |
| 15–16 | 1519–1753 powder + critics | BcBalance (one span) | A steel beam balance. On "cash" straps land in the left pan and it dips. On "owning businesses" a stack of stock certificates lands in the right pan and the beam comes back level. Both sides, no winner | CASH / DRY POWDER; READY FOR A GIANT DEAL; EARNING BILL RATES; OWNING / BUSINESSES | Whole → in on the left pan as it dips (ride) → back to the whole as it levels (ride) | fromBelow → pushLight + flare 2 |
| 17–19 | 1753–1972 close | V35 close | "So be honest." hero; the question as TrackText on white; BANKER$ close | | | approach → own |

**Places:** 10 objects, each used once. Three of them run continuously across 2–3 windows: the bill, the rate board and the
balance. No place returns, so nothing is used more than twice.

**Sound:**
- V35's evCues with no click/tick/ping kind;
- each place's jobs are label / process / land, tied to its own animation frames;
- voice at 1.0; bed 711.mp3 from 3382 at 0.18.

## ★ 2026-12-21 late night — THE CLEAN 3-D STORY hand-overs (BOOK, integrator)

| # | Boundary (frames) | Move (bc_flow kind) | What the eye sees |
|---|---|---|---|
| 1 | hook2 → calendar (241–267) | `blur` | the rack blurs out and fades in place, the month card sharpens in where it stands, then builds (header, weekdays, cells wave) |
| 2 | calendar → filing (293–315) | `whiteout` (fx 540, fy 800) | after the ring closes round the 1, the card's print fades and the camera dives into its white paper; the paper IS the white void; the book rises on it |
| 3 | filing → split (392–444) | `web` (bc_filing WebHandover) | from the lit SEPTEMBER 30, 2026 line thin navy lines spread node to node (honeycomb, beads, ringed nodes) across the white, the book blurs out under them, the white fades to navy and the lines to light blue, ten nodes glide onto the rack's ten crate fronts (bc_split SPLIT_NODES), the rack builds in under them |
| 4 | split → abel (524–560) | `pullpan` dir +1 | pull back and pan right: the name card beside the rack |
| 5 | abel → hero "nobody" (641–691) | `pullBlur` | a slow pull-back blur under the hero line |
| 6 | hero → tbill row (700–730) | `slide` dir +1 | the hero line slides out left, the process row slides in from the right |
| — | tbill → counter → counter2 | own (ROW) | the camera's sideways travel along the row |
| 7 | counter2 → stacks (1010–1038) | `blur` | the row blurs out, the racks fade in sharp |
| 8 | stacks → rate (1100–1130) | `slide` dir −1 | the racks slide out right, the register slides in from the left |
| 9 | day → bnsf (1322–1358) | `pullpan` dir +1 | pull back and pan right to BNSF |
| 10 | bnsf → hero "honest" (1467–1511) | `pushBlur` | a slow push-blur under the hero line |
| 11 | hero → powder (balance) | `slide` dir −1 | the line slides out right, the balance in from the left |
| 12 | critics → close | `pull` | the balance pulls away as the white close stage rises |

No two identical moves in a row; no vertical move. The light-blue FlowThread is retired (the web replaces it); the white is the filing's
void only (the split is on navy now).
