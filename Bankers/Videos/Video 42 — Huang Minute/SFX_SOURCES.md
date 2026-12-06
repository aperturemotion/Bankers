# V42 rev 19 — sound effects (the editorial-reel kit, RULES.md N4); rev 21 added the riser, swell, glitch and tick (CLAUDE.md I.25)

Found through Openverse (CC0 / CC BY only; the Freesound HQ preview files, as Openverse links them). Epidemic Sound has no connector in this
environment. Each file is cut by `scratchpad/sfx/prep/sfxprep.py` (the session scratchpad; the recipe is in each row): the segment, a 1-ms fade-in,
a squared fade-out, 48 kHz stereo 16-bit. Its SfxLayer EVEN puts its active mean at −35 dBFS, and the film's cue `vol` then sets each cue
−16…−24 dB under the voice + bed (rule 16, measured offline by `scratchpad/sfxmix42.py`).

| file | kind (reel) | original title | creator | licence | source | cut |
|---|---|---|---|---|---|---|
| ov_click.wav | click (R5) | left mouse click | Gee-Jay | CC0 1.0 | https://freesound.org/people/Gee-Jay/sounds/172503 | 13 ms + 62 ms, mono; centroid 4.1 kHz like R5's |
| ov_dclick.wav | double-click (R1) | mouse-click-double-00.flac | pbimal | CC0 1.0 | https://freesound.org/people/pbimal/sounds/534104 | 37 ms + 60 ms, mono, repeated 39 ms later at −2 dB (R1's two transients 38–40 ms apart; the source's are 115 ms apart) |
| ov_thump.wav | thump (R3: a 40–110 Hz body + a 3–9 kHz click, 2.5 f) | Thump.mp3 (the body) + Thump (the click) | mpuffenbarger + SamsterBirdies | CC0 1.0 + CC0 1.0 | https://freesound.org/people/mpuffenbarger/sounds/683031 + https://freesound.org/people/SamsterBirdies/sounds/368606 | the body = V38's ov_money_drop.wav (12 ms + 330 ms) cut to its first 100 ms; the click = SamsterBirdies' thump high-passed at 2.5 kHz (4 poles), mixed at ×0.75 so the 3–9 kHz click sits 9.4 dB under the 60–150 Hz body on frame 0 (R3's gap: 9–11 dB); 60-ms squared fade → 100 ms (3 f), 46 Hz body |
| ov_boom.wav | wide low boom (R2/R4) | Cinematic Impact | Rizzard | CC0 1.0 | https://freesound.org/people/Rizzard/sounds/559387 | 245 ms + 1250 ms, 600-ms fade: starts in its pre-swell's last frame so the body lands on the cue's frame 0; sub peak f3, crack f6, a wide tail (low-band L/R correlation 0.0–0.5, R4's 0.33–0.50); EVEN ×0.71 (long tail) |
| ov_impact.wav | impact (R3, GONE) | 2 Impact Wet | original_sound | **CC BY 3.0** | https://freesound.org/people/original_sound/sounds/376818 | 76 ms + 520 ms, 250-ms fade: a broadband crack to 18 kHz on f0 over a 60–150 Hz body, −25 dB by f6 |
| ov_whoosh.wav | soft whoosh on the frame-grow (R2) | digital_whoosh_soft.wav | ludvique | CC0 1.0 | https://freesound.org/people/ludvique/sounds/71852 | 160 ms + 750 ms, time-stretched ×1/0.81 (atempo, pitch kept) to span the 26-f ease-out grow: −5 dB by f2, plateau to f14, gone by f22; fully wide (L/R correlation ≈ 0) |
| ov_subdrop.wav | pitched sub drop (R3, GONE; again under the song's return at 45.8 s) | SUB OCEANO D.wav | uzerx | CC0 1.0 | https://freesound.org/people/uzerx/sounds/81148 | 20 ms + 1.3 s sped up ×2.33 (atempo, pitch kept) → 557 ms, 200-ms fade: 72 → 48 Hz in 15 f (R3's 70 → 47 Hz in ~15 f), −21 dB by f13; on GONE it plays with ov_impact, the two measured together at −16.1 dB |
| ov_sweep.wav | short down-sweep as the notes fan in / the chart wipes (R2) | Space Swoosh - brighter | GameAudio | CC0 1.0 | https://freesound.org/people/GameAudio/sounds/220191 | reversed, pitched down (asetrate ×0.7, atempo 1.4286 to keep the length), 560 ms + 400 ms, 180-ms fade → 374 ms: 1.0 kHz → 600 Hz in 10 f (R2's down-sweep) |
| ov_riser.wav | riser (R3/R5's ~40-f reverse swell, cut dead on a cut) — rev 21 | Rpeople_RevCrash2.wav | rhythmpeople | CC0 1.0 | https://freesound.org/people/rhythmpeople/sounds/165154 | the last 1.40 s (42 f) of the reverse crash, −33 → −12 dB per frame, full band; a 500-ms squared fade-in from silence, a 4-ms fade at the very end — the build ends on the file's last sample |
| ov_swell.wav | short swell (R2's 10-f riser, R1's swell into a slam) — rev 21 | cymbal-reversed-glassy-resonance.wav | burnttoys | CC0 1.0 | https://freesound.org/people/burnttoys/sounds/9523 | 1.73–2.13 s (12 f), the glassy reverse cymbal's climb (−23 → −13 dB); a 150-ms squared fade-in, a 4-ms end fade |
| ov_glitch.wav | glitch (R1, on negative blocks) — rev 21 | Glitch 01 | JacksonMiller0 | CC0 1.0 | https://freesound.org/people/JacksonMiller0/sounds/237607 | 33–233 ms (6 f), a 1-ms fade-in, a 50-ms squared fade-out |
| ov_tick.wav | tick / pop (R1) — rev 21 | (the kit's ov_click, Gee-Jay "left mouse click") | Gee-Jay | CC0 1.0 | https://freesound.org/people/Gee-Jay/sounds/172503 | ov_click high-passed at 3 kHz (2 × 2-pole), the first 22 ms, a 12-ms squared fade |

CC0 needs no attribution; the rows are kept for the record. **CC BY files are credited in the post caption** (CAPTION.txt: "Sound effect: …"), as the
licence asks — on-screen credits are not used (CLAUDE.md I.6).
