# V49 SOURCES: assets and licences (facts and their sources are in FACTCHECK.md)
No paid assets. Nothing downloaded for this film needs a credit line except where marked.

| What | Source | Licence | Used for |
|---|---|---|---|
| Voice | ElevenLabs, "Jon – Calm Presence" (eleven_v4), one call, take A | our ElevenLabs plan | the film's voice since 2026-12-25 |
| Scratch voice (preview v1 only) | Kokoro-82M, voice am_michael, run locally | Apache 2.0 | timing and preview; replaced by the real voiceover later |
| Sounds `public/sfx/n49_*.wav` | our own synthesis (`scratchpad/sfx49.py`); the crowd is layered from the free Kokoro voices (`scratchpad/sfx49_crowd.py`) | own work | every sound made for this film |
| Other files in `public/sfx/` | already in the Bankers folder (Videos 38–47) | as logged in those films | whooshes, wheels, paper |
| Song `public/bed_superhero49.mp3` | Metro Boomin, "Superhero (Heroes & Villains)" (Instrumental), 2022: the full file sent by Timur on 2026-12-26 (`scratchpad/music/superhero_full.mp3`), cut to the film's length by `scratchpad/songpick49/bed49.py` | ⚠ commercial recording, Timur's pick (2026-12-26, "do 1, metro boomin") and his call on rights | music |
| PBR textures `public/tex/*` | Poly Haven, ambientCG | CC0 | every surface; lists in `public/tex/SOURCES_*.md` |
| People | Microsoft Rocketbox, the approved Bankers cast (`Resources/people/`) | MIT | crowds, workers, performer, hands |
| Fonts | Figtree, Anton, Instrument Serif (Google Fonts); Noto Sans JP subset in `public/fonts/` | OFL | type; Japanese shop signs |
| Bankers logo | brand files | own | watermark, close |

## What was new for this film, scene by scene
| Scene | New files | Source | Licence |
|---|---|---|---|
| Hook, question | `tex/castle_brick_02_red` | Poly Haven | CC0 |
| Hook, question | `tex/a49_coin` (the penny, dated 2025: the last year pennies were made for circulation) | our own model of the coin's relief (`scratchpad/a49_coinbake.py`), no photo or scan | own work |
| Street, splice | `tex/b49_film` (the pictures on the film strip) | our own renders of this film's street | own work |
| Backlot, corridor | `tex/c49` (sky, reflections, three landscape paintings, the film on the half reel) | Poly Haven panoramas kloofendal_48d_partly_cloudy_puresky, lilienstein, rolling_hills, lakeside | CC0 |
| Soundstage, rooftop | `tex/gravel_floor_02` | Poly Haven | CC0 |
| Soundstage, rooftop | `tex/d49_sky` | drawn from noise (`scratchpad/d49_sky.py`) | own work |
| Dock, stadium | none | | |
| Ticket booth | `bill100.png`, the $100 bill | already in the Bankers folder (used since Video 35); the design of US notes is in the public domain. Shown cut into pieces, one side, larger or smaller than a real note | public domain design |
| Ticket booth, comic shop | `tex/f49_street`, 32 invented comic covers | our own drawings (`scratchpad/f49_street.py`, `src/w3d/f49_covers.ts`) | own work |
| Track | `tex/rubberized_track`, `tex/cotton_jersey`, `tex/polar_fleece` | Poly Haven | CC0 |
| All scenes with people | `a49_people`, `b49_people`, `d49_people`, `f49_hands` | Microsoft Rocketbox, the approved cast, posed by us | MIT |
| Hook v2 (2026-12-25) | `tex/a51_coin` (the penny without fingerprints); its sounds `n51_*` were removed with the giant penny on 2026-12-26 | our own model and our own synthesis (`scratchpad/a51_coinbake.py`) | own work |
| Hook v2, street | `b50_walk` (walks and runs, captured motion on the approved cast; clothes simulated by us) | Microsoft Rocketbox | MIT |
| Hook v3 (2026-12-26), cash flood | `a52_people` (seated and standing people, four of them new: Female_Adult_14, Female_Adult_15, Male_Adult_04, Male_Adult_10; clips of sitting, standing up, cheering, clapping) | Microsoft Rocketbox, github.com/microsoft/Microsoft-Rocketbox | MIT (licence in the folder) |
| Hook v3 | `sfx/n52_*` (straining cloth and blows, cheering house, tear, rushing bills, lights off) | our own synthesis (`scratchpad/sfx52.py`); the cheer is layered from the free Kokoro voices | own work |
| Hook v3 | the screen's card (lettering, frame, countdown), the cloth and its tear | drawn and modelled by us in code; our own typeface, no film artwork | own work |
### Round 2 (Timur's change list, 2026-12-25/26): full lists with links in `public/tex/SOURCES_<X>50.md`
| Scene | New files | Source | Licence |
|---|---|---|---|
| Theater hall behind the ticket machine | `tex/a50` (13 carvings, damask) | our own work (`scratchpad/a50_bake.py`) | own work |
| Street (Tokyo) | `m50/exterior_aircon_unit`, `m50/industrial_pipe_lamp` | Poly Haven | CC0 |
| Castle ($540M) | `tex/d50_*` (sandstone, slates, cobblestone; sky from evening_road_01_puresky), `tex/d50_own` (carvings) | Poly Haven; our own work (`scratchpad/d50_maps.py`) | CC0; own work |
| Corridor (bills) | `tex/h50` (carved door, wainscot, carpet, labels); cleaning bottles, broom and wet-floor sign in `m50/` with their brand prints replaced | our own work on Poly Haven's walnut_veneer; Poly Haven models | own work; CC0 |
| Stage crew on the tower | `h50_people` | Microsoft Rocketbox | MIT |
| Stadium film night and box office | `tex/e50_*` and `tex/e50_carve` (carved gold front, engraved tray, tiles, torn edges, the title picture on the screen); dusk sky from the_sky_is_on_fire; `m50/` cash register, clock, picture frame; `e50_people` (guests, ticket clerk) | our own work (`scratchpad/e50_carve.py`, `e50_tear.py`, `e50_sky.py`); Poly Haven; Microsoft Rocketbox | own work; CC0; MIT |
| Ticket press (Endgame) | `tex/f50` (oak, floor, brick, table, reflections; carvings), `m50/` oil can, drawers, lamp, wrench | Poly Haven; our own work (`scratchpad/f50_relief.py`) | CC0; own work |
| Palace lobby (break-even, merch) | `tex/g50` (carvings, popcorn), `tex/marble014`, `tex/marble016`, `m50/CashRegister_01` | our own work (`scratchpad/g50_relief.py`); ambientCG; Poly Haven | own work; CC0 |

The castle is our own design, not Disney's. The merchandise carries the film's name in our own type on our own designs: no character, emblem, shield or lookalike mask.

Falling envelopes in the corridor were solved with the Rapier physics engine (Apache 2.0), used offline only.

Refused or left alone: BigSoundBank (its rules ask AI assistants not to fetch the audio), Kenney (403), US Mint, Library of Congress, Smithsonian (403), Openverse images (limit reached).
Not used on purpose: any Marvel artwork, poster, still, trailer, logo, title lettering, music or actor's likeness. The film and company names are plain text.

## How a stadium shows a movie (research for the stadium scene, 2026-12-25)
- Southampton FC, St Mary's Stadium, June 2024: two big screens on the pitch facing one stand. https://southamptonfc.com/en/news/article/big-screens-ready-for-summer-at-st-marys-stadium
- "Honor Flight" premiere, Miller Park, Milwaukee, 2012: 28,442 people in front of the scoreboard screen (Guinness World Records).
- "Black Market", Tafawa Balewa Square, Lagos, September 26, 2026: 51,258 people (Guinness World Records).
- Berlin O2 World: a 25.9 × 14 m screen; Arizona State University's Sun Devil Stadium shows movies with the audience sitting on the field.
Built from these: one giant screen on a truss at one end, two smaller side screens, rows of seats on the covered pitch, speakers and a mixing desk.

## Second 13, round 3 (film splicer)
| What | Where from | License |
|---|---|---|
| Carved plate, brass rails, THEATERS and STUDIO plaques, blade (`public/tex/s51/`, `src/w3d/s51_kit.tsx`) | our own work, baked in code; details in `public/tex/SOURCES_S51.md` | ours |
| Movie pictures on the film strip (`public/tex/b49_film/h1..h3, t1..t3.jpg`) | our own: this film's stunt scene with this film's own sky behind it, and the title as plain text in Figtree (`scratchpad/s52_filmpics.py`) | ours; Figtree SIL OFL |

## Ticket booth, round 3 (the torn $100)
| What | Where from | License |
|---|---|---|
| The clerk and the three takers' hands (`public/e50_people/rig_*`, `chand_*`, `left_*`, `src/w3d/e50_people.tsx`) | Microsoft Rocketbox, the approved Bankers cast (the clerk is "secretary"), posed by us on every frame | MIT |
| Cap, scarf, jacket, blouse, cuffs, badge (`scratchpad/e50_rig.ts`, `cloth_n.jpg`) | our own shapes, built on the clerk's body; the soft cloth folds come from the same Rocketbox figure | ours; Rocketbox MIT |
| The torn note (`bill.bin`, `src/w3d/e50_bill.tsx`, `scratchpad/e50_sim.ts`, `public/tex/e50_tear.jpg`) | our own paper simulation and torn edges on the $100 picture already in the Bankers folder | ours; US note design is in the public domain |
| The tearing sounds (`public/sfx/n53_rip1..3.wav`, `scratchpad/sfx53.py`) | our own synthesis, one for each rip, as long as the rip on screen | ours |
- `public/e50_people/clerk_head.jpg`, `clerk_hair.jpg`: the clerk's head picture (Rocketbox `f009_head_color`, MIT, see `public/e50_people/LICENSE-Rocketbox-MIT.txt`) repainted in one hair colour, and the mask of her hair, by our own `scratchpad/e50_hair.py`.
