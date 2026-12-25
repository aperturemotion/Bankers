# V48 revision 1, builder E — new textures (all in `public/tex/e48r_baked/`, about 4.2 MB)

| Files | What | Source | Licence |
|---|---|---|---|
| `map_diff.jpg`, `map_nor.jpg`, `map_mr.jpg`, `map_mask.png` (and `src/w3d/e48r_mapdata.ts`) | the relief map in the check-in display | State and coast outlines: U.S. Census Bureau cartographic boundary files, as packed in `us-atlas`. Heights: the open Terrain Tiles elevation set at zoom 6 (built there from USGS, NASA and NOAA models), only the part inside the U.S. outline. Baked by `scratchpad/e48r_map.py` | U.S. government public domain data |
| `bract_diff.jpg`, `bract_nor.jpg`, `leaf_diff.jpg`, `leaf_nor.jpg`, `foil_nor.jpg` | poinsettia bract and leaf, crinkled foil | drawn by `scratchpad/e48r_leaf.py`, no outside picture | own work |

Letters in the display are Figtree 800 outlines (`src/w3d/e48r_glyphs.ts`, from the project's own font, SIL Open Font License).
Prints made at run time through `canvasTex`: truck rear, side, cab, windshield, nose; the REST AREA face; the soft contact shadow.
