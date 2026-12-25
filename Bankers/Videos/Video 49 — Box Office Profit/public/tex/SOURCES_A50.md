# V49 round 2, builder A (hook interior)
- `public/tex/a50/*` (13 carvings: rinceau, eggdart, leaftip, beads, guilloche, rosace, capital, festoon, cartouche, lattice, shell, plain, tuft; each _diff _nor _arm _hgt; and damask, _diff _nor):
  our own work, modelled as height fields in `scratchpad/a50_bake.py` (no photo, scan or downloaded model). Rebuild: `pip download scipy --no-deps`, unpack to `out/py`, then
  `PYTHONPATH=out/py python3 scratchpad/a50_bake.py [name …]`.
- Reused from round 1 (Poly Haven / ambientCG, CC0; listed in the older SOURCES files): painted_plaster_wall, velour_velvet, marble_01, smoked_walnut_veneer, wood_table_001_4k, Carpet012 (normal map only; the pattern is drawn in code), Metal009.
- No Poly Haven model is used: the chandelier, seats, curtains and carvings are built in code (`src/w3d/a50_*.tsx`).
