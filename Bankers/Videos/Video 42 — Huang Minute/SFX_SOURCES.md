# V42 rev 19 — sound effects (the editorial-reel kit, RULES.md N4)

Found through Openverse (CC0 / CC BY only; the Freesound HQ preview files, as Openverse links them). Epidemic Sound has no connector in this
environment. Each file is cut by `scratchpad/sfx/prep/sfxprep.py` (the session scratchpad; the recipe is in each row): the segment, a 1-ms fade-in,
a squared fade-out, 48 kHz stereo 16-bit. Its SfxLayer EVEN puts its active mean at −35 dBFS, and the film's cue `vol` then sets each cue
−16…−24 dB under the voice + bed (rule 16, measured offline by `scratchpad/sfxmix42.py`).

| file | kind (reel) | original title | creator | licence | source | cut |
|---|---|---|---|---|---|---|
| ov_click.wav | click (R5) | left mouse click | Gee-Jay | CC0 1.0 | https://freesound.org/people/Gee-Jay/sounds/172503 | 13 ms + 62 ms, mono; centroid 4.1 kHz like R5's |
| ov_dclick.wav | double-click (R1) | mouse-click-double-00.flac | pbimal | CC0 1.0 | https://freesound.org/people/pbimal/sounds/534104 | 37 ms + 60 ms, mono, repeated 39 ms later at −2 dB (R1's two transients 38–40 ms apart; the source's are 115 ms apart) |
| ov_thump.wav | thump (R3) | Thump.mp3 | mpuffenbarger | CC0 1.0 | https://freesound.org/people/mpuffenbarger/sounds/683031 | V38's ov_money_drop.wav, 12 ms + 330 ms, 140-ms fade; 99 % of its energy under 110 Hz |

CC0 needs no attribution; the rows are kept for the record. A CC BY file, if one is added, goes in this table AND in the post caption.
