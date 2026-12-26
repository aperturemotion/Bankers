# V49 builder E, build 2: textures and models

| files | what | source | licence |
|---|---|---|---|
| `public/tex/e50_carve/*` | carved and gilded relief (frieze, egg and dart, bead, panel, crest, leaf cap, pilaster, spandrel), engraved brass tray, etched glass, glazed wall tiles, white event floor tiles | own drawing, `scratchpad/e50_carve.py`; the wood ground is the film's `walnut_veneer` (Poly Haven, CC0) | own / CC0 |
| `public/tex/e50_tear.jpg`, `e50_env.jpg` | torn paper edges; the evening foyer that brass and gold reflect | own, `scratchpad/e50_tear.py` | own |
| `public/tex/e50_dusk.jpg`, `e50_film.jpg` | the sky over the stadium; the title picture on the giant screen | Poly Haven HDRI "the_sky_is_on_fire" (tonemapped 8k JPG), https://polyhaven.com/a/the_sky_is_on_fire, `scratchpad/e50_sky.py` | CC0 |
| `public/tex/e50_boothplate.jpg` | the booth's own first frame, seen wider | rendered from the film, `scratchpad/e50_plate.sh` | own |
| `public/m50/CashRegister_01` | cash register behind the glass | https://polyhaven.com/a/CashRegister_01 | CC0 |
| `public/m50/mantel_clock_01` | clock on the shelf | https://polyhaven.com/a/mantel_clock_01 | CC0 |
| `public/m50/fancy_picture_frame_02` | poster frames (the picture is replaced by our own show card) | https://polyhaven.com/a/fancy_picture_frame_02 | CC0 |
| `public/e50_people/figures.*`, `clerk.*` | the seated guests of the stadium film night; the ticket clerk (posed bodies of the approved cast) | Microsoft Rocketbox via Bankers/Resources/people, `scratchpad/e50_bake.ts`, `scratchpad/e50_clerk.ts` (run `node scratchpad/e50_bake_run.mjs` and `… clerk`); their maps are the ones in `public/a49_people` | MIT |

The cash register's colour map was cleaned of maker's names, stickers and amounts (`scratchpad/e50_reg.py`).
