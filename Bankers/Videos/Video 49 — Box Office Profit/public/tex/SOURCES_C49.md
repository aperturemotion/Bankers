# New textures for Video 49, stations backlot + corridor (builder C)

All made from Poly Haven HDRI panoramas (https://polyhaven.com, licence CC0 1.0), cropped, toned and repainted here with PIL. About 1.5 MB in all, in `public/tex/c49/`.

| File | From (Poly Haven asset) | Used for |
|---|---|---|
| sky_clouds.jpg | kloofendal_48d_partly_cloudy_puresky | the sky over the studio lot |
| env_day.jpg | kloofendal_48d_partly_cloudy_puresky | daylight reflections (small) |
| paint_mesa.jpg | lilienstein | landscape painting in the corridor |
| paint_hills.jpg | rolling_hills | landscape painting in the corridor |
| paint_lake.jpg | lakeside | landscape painting in the corridor |
| film.jpg | rolling_hills | the 35 mm film wound on the half reel (made by scratchpad/c49_film.py) |

Every other texture was already in `public/tex/` (see SOURCES.md there). The bills' motion was solved with Rapier (`scratchpad/c49_sim.mjs`, Apache-2.0, installed outside the project; only the baked poses are in the film).
