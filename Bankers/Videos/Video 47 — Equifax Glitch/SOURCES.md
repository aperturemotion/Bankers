# V47 Equifax Glitch — sources
## Facts (see FACTCHECK.md for every line)
- Class Action Notice, Case No. 1:22-cv-3072-LMM-CCB, U.S. District Court, N.D. Georgia (scratchpad/class_notice_text.txt)
- Equifax newsroom statement, Aug 4, 2022
- Freddie Mac Primary Mortgage Market Survey, Dec 17, 2026 (7.15% 30-year fixed)
- Fortune, Dec 15, 2026; OpenClassActions (secondary)
## Voice
- ElevenLabs "Jon – Calm Presence" (enzbGixeo55iqn1QxbbC), eleven_v4, take takeEqA
## Music
- 711.mp3 (as V38/V45/V46), ⚠ rights per earlier films
## Textures
- CC0 Poly Haven / ambientCG — per builder in public/tex/SOURCES_*eq.md
## People
- Bankers Rocketbox cast (MIT), Resources/people, seen from behind only

## Hook (2026-12-22, the night map from Atlanta)

All processed by the scripts in `scratchpad/meq/` (roads.py, earth_tex.py, metro_tex.py, bldg.py, sfx.py). Outputs in `public/tex/map/`, `src/w3d/meq_roads.json`, `src/w3d/meq_bldg.json` and `public/sfx/meq_*.wav`.

| Data | Where from | Licence | Used for |
|---|---|---|---|
| NASA Black Marble 2016 (VIIRS DNB night lights), layer `VIIRS_Black_Marble` | NASA GIBS WMS, https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi | NASA imagery, public domain (no copyright; credit "NASA Earth Observatory / GIBS" as a courtesy) | `us_lights.jpg`, `glob_lights.jpg`, `reg_lights.jpg`, `metro_bm.jpg`, and the land shade in `us_land.png` / `glob_land.png` (green channel) |
| US Census TIGER/Line 2023 roads: county `ROADS` files for 35 metro Atlanta counties, plus national `PRIMARYROADS` | https://www2.census.gov/geo/tiger/TIGER2023/ROADS/ and https://www2.census.gov/geo/tiger/TIGER2023/PRIMARYROADS/ | US Government work, public domain | `meq_roads.json` (Midtown streets, 424 roads), `metro_roads.jpg` (every road in ±60 km), `metro_dist.png` (network distance from the tower for the red surge, by Dijkstra over the road graph) |
| AWS Terrain Tiles (Terrarium encoding), z6 for the US, z3 for the globe | https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png | Open data on AWS; attribution per its terms ("Terrain Tiles were accessed from https://registry.opendata.aws/terrain-tiles", sources incl. SRTM, GMTED2010, ETOPO1, all public domain or free to use) | relief and sea mask: red and blue channels of `us_land.png`, `glob_land.png` |
| US Census TIGER/Line 2023 `AREAWATER` (the same 35 metro counties) | https://www2.census.gov/geo/tiger/TIGER2023/AREAWATER/ | public domain | water in `metro_land.png` (G): the Chattahoochee, Lake Lanier, Allatoona, ponds |
| AWS Terrain Tiles (Terrarium) z11, 72 tiles round Atlanta | https://s3.amazonaws.com/elevation-tiles-prod/terrarium/11/{x}/{y}.png | as above | moonlit relief in `metro_land.png` (R) |
| Natural Earth 1:10m admin-0 countries | https://naciscdn.org/naturalearth/10m/cultural/ne_10m_admin_0_countries.zip | public domain | `us_mask.png`: the red stays inside the United States |
| Natural Earth 1:10m lakes and coastline | https://naciscdn.org/naturalearth/10m/physical/ne_10m_lakes.zip, ne_10m_coastline.zip | Public domain | water mask (Great Lakes etc.) in `us_land.png` |
| Poly Haven `asphalt_02`, `concrete_pavement`, `granite_tile` (already in `public/tex`) | https://polyhaven.com | CC0 | streets, sidewalks, plaza |
| Midtown lots, light map, cars, trees, setbacks/crowns/rooftop plant (`city_light.png`, `city_lots.png`, `meq_bldx.json`) | generated here from the TIGER streets (`scratchpad/meq/city2.py`) | own work | the ground between the streets, its lighting, the architecture details |
| Buildings (`meq_bldg.json`) | generated here: footprints packed between the real TIGER streets, aligned to them; heights a deterministic function of distance to the Peachtree spine | own work | Midtown blocks |
| Sound `meq_surge.wav`, `meq_rise.wav` | synthesised here with numpy (`scratchpad/meq/sfx.py`) | own work | hook sound cues |

Not used: anything from the 2017 breach; no logos except the tower's own EQUIFAX crown (the existing heq_tower model).

## Rev 3 (2026-12-22)

| Asset | Source | Licence | Use |
|---|---|---|---|
| Poly Haven `wood_table_001` 4k (diffuse, normal GL, roughness) in `public/tex/wood_table_001_4k/` | https://polyhaven.com/a/wood_table_001 | CC0 | the judge's bench top under the gavel and settlement |
| `public/tex/map/metro_roads_far.jpg` | max-pooled here from the TIGER-based `metro_roads` raster | own work (from public-domain TIGER data) | the hook's metro street web seen from the globe |
| `public/bed_radiohead847.mp3` | Video 35's bed (Radiohead), +3.6 dB | same as Video 35 | the song (Timur: "use the song that was used in the 847 powerball video") |
