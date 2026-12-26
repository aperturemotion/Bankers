# BANKERS — account rules (`Bankers/CLAUDE.md`)

This file sits in the `Bankers/` folder of the shared video project. The root `CLAUDE.md` serves
the other accounts (100bps, offcamcelebs and more).

- **For anything inside `Bankers/`, this file overrides the root file.**
- The root file's PROCESS rules still apply unless this file says otherwise: never render unless
  asked, the VO pipeline, dB-measured mixing, guards, verification, and handback via Studio + tunnel.
- Read this file and `Bankers/Resources/` before every Bankers build.
- **★★★★★ HARD RULE — THE SCENE FOLLOWS THE VOICE: THE THING IT NAMES IS ON SCREEN, THE SETTING BELONGS TO THE TOPIC (Timur, 2026-12-25, V49 preview v1; every film, every style).**
  His words: "the scenes that you make should be actually connected to the voiceover and to the topic itself. So basically, it should be logical." And, making it exact the
  same day: "the scene should follow the voiceover … If it says tickets, then tickets should be on the scene, right? And the rest could be something else, something really
  interesting. But the background should also be connected to the topic itself overall."
  - **1. The named thing is there (no exceptions).** The voice says tickets: real tickets are in the picture, big and clear. Bills: bills. Merchandise: that film's merchandise.
  - **2. The setting around it is free, and should be interesting and eye-catching,** as long as it belongs to the film's world or topic. It does not have to be literal: the $650M
    effects stage, the $258M billboard and the $357M freight dock never show the movie itself, and he likes them, because making, marketing and shipping a movie ARE the topic.
  - **3. An unusual scene is allowed (his exception) if it is really interesting and still refers to the topic** in a way the viewer gets at once: tickets on
    another backdrop. Being eye-catching never excuses having no link at all. **The giant penny is no longer an example of this:** he saw it in the preview (2026-12-26) and
    called the hook's first part "not logical … Because a coin going through a city is not connected to the doomsday release." So in a HOOK the big object must be the very thing the
    first sentence talks about (the film's release, its money), from the first frame, and it must not use up the later payoff (the single cent). He picked "the cash flood": the packed
    release-night theater, the title and the takings on the screen, the screen bursting into $100 bills on "billion", lights out, one penny.
  - **The test, written in PLAN.md for every scene before anything is built:** the exact words spoken / the named thing the viewer sees / how the setting belongs to the topic. If the
    link needs explaining, pick another scene.
  - **What failed it in V49, as examples:** a comic store while the voice talks about Endgame's TICKETS ("it talks about tickets and not comic book"); a running track for break-even; plain
    wooden toys for the film's merchandise; an empty football stadium for ticket sales; a studio cart for Disney's share ("something actually related to Disney").
- **★★★★ HARD RULE — DETAIL, LIVING PEOPLE, SOLID THINGS (Timur's list on V49 preview v1, 2026-12-25; every 3-D film).** His words are quoted; check every scene against them BEFORE a preview.
  - **Nothing plain in a hero place.** "a lot more detailed, a lot more aesthetic and more realistic, and should have some carvings in it": frames, doors, ceilings, lamps, counters and
    wood get real carved ornament (relief with its own shadows, not a drawn line), curtains and seats a cloth texture, carpets a pile, walls plaster or brick you can feel. A screen or sign
    that carries one word is designed like a title card ("right now it just says profit. That looks weird").
  - **Nobody stands still.** People in the picture walk, look, work or react, the ones far away too ("make sure that the 2 people in the background actually all move and do something").
    Walking is captured motion, never a slide or a loop of legs only: "movement of the shoulders, movement on the body, movement of the head, movement of the legs". Feet do not slide on the ground.
  - **Nothing goes through anything.** No sign inside a machine, no bill through the tray's bar, no two coats overlapping ("2 green dresses that overlap each other"). Check the plan by numbers, then the picture.
  - **Torn money looks torn:** ragged edges with paper fibres, never straight cuts.
  - **A film's merchandise carries that film's name** (our own design), never random toys.
  - **An unusual use of a real place is researched first:** how a stadium shows a movie (screens on the pitch, seats on the field), then built that way.
  - **The hook has to build anticipation and stop the eye,** with the topic's name readable from the first frame; when he likes an object (the penny), the hook leads to it and the film ends on it.
  - **Order of work he set:** visuals first, the song after the visuals are right; the last step of a round is ONE low-res preview for him to watch.
  - **People are one piece (Timur, V49 preview v2, 2026-12-26).** "the hat on the ticket box woman it's not on her head, it's like behind her … her hand breaks … So her hand and the wrist
    are actually connected, and the clothes are actually also connected." Every hat sits on the skull and moves with it in every frame; hand, wrist, cuff, sleeve and collar are one
    continuous arm. Check each visible person from the film's camera AND from the side, over the whole shot, before a preview.
  - **Paper tears like paper (same note).** "It's just the money glitches off and like somehow stretches." A torn note never stretches: fingers grip it, the tear runs with uneven speed,
    white fibres show on both lips, the last fibres snap, the piece leaves IN the hand. Prove it with a stretch check (edge lengths against the flat sheet, ≤ 1.5 %) and a strip of every frame.
  - **Signs, plates and metal parts carry small carvings (same note).** "not too much, but like small detailed carvings into it, so it also looks more better": engraved borders, worn edges,
    a small relief that says what the thing is. The words stay the first thing read.
- **★★ THE AUTHORITY ON LOOK IS `Bankers/STYLE.md`** (Timur, 2026-09-28: "There need to be rules about almost
  everything, and they need to be detailed so that you don't change the style over time"). It holds the measured
  spec: palette, type sizes, solids, FG pieces, camera, motion, sound and the close. The canonical engine is
  `Bankers/Resources/kit/`, copied into each video unchanged. `node Bankers/Resources/stylecheck.mjs "<video>"` must
  end CLEAN before every handback. §2 below keeps the history and the reasons; where it and STYLE.md differ,
  STYLE.md wins.
- **★★★★ START EVERY BUILD FROM THE DEMO: `Resources/visual-vocabulary.md` → "DEMO ANCHOR"** (Timur, 2026-10-13, Video 10 brief:
  "the original Bankers style demo … had the best visuals and animation of anything we've made. Recent videos drifted away from
  it."). `Bankers/Demo/` is the primary visual reference, ahead of every later video: re-render a few of its frames first, match
  its world, compose new shots in its family, and retire flat UI props (document and quote cards, phone mockups, stamps,
  split-flap rows, poll pills). The frame test for every scene: would it sit comfortably inside the demo?
- **★★★★★ EVERY STUDIO LINK COMES WITH A PREVIEW RENDER** (Timur, 2026-12-06: "from now on, just give me the preview render every time you
  give me the studio link. Preview render is the better alternative."). It replaces the 2026-12-04 "no render until told" rule for previews
  (§I.6); previews are never handed in.
- **(Timur, 2026-12-07, V43 Wirecard Studio v1: "No, don't render it. Just show me the preview. Preview in Artifact Studio.")** This time he
  wanted the Studio artifact only, without a rendered MP4. (A chunked preview had already finished before his message arrived:
  `delivered/Bankers_Wirecard_2026-12-07_v1_preview.mp4`. It is not swept and not sent.) Until he says which rule stands, ASK before
  rendering a preview along with the next Studio link.
  - V43 Studio: https://claude.ai/artifact/DHrqfyWYtmStz9WQM4gZHf
    ★ FINAL (2026-12-09, Timur: "hand that one in … the one due today with the caption"): preview v2 (Studio v6) handed in unchanged as
    delivered/Bankers_Wirecard_2026-12-08_v2.mp4 + .srt + CAPTION.txt on the Worker app ("Video 11 of 15", LFG Equities), waiting for review.
    The open-question rewrite (hook 1–5, structure A/B/C) was NOT made for this hand-in.
  - V44 Billionaire Split (Video 11 of 15, due 2026-12-09) Studio v1: https://claude.ai/artifact/Cr7S3s5CQMMcAEbeBHbKzf (2026-12-09, no preview rendered — asked first).
    ★ FINAL (2026-12-09, Timur: "render the final good quality version and after submit on the workers app with the captions"): the song's duck
    under the counter removed; delivered/Bankers_BillionaireSplit_2026-12-09_v7.mp4 (crf 14, scratchpad/render_final44.sh) + .srt + CAPTION.txt,
    MP4 swept clean, HANDED IN as FINAL on the Worker app ("Video 10 of 15", LFG Equities), waiting for review.
    Studio v2 (same link, 2026-12-09) = the real yachts/jet/villa/New York footage (Mixkit + Coverr) in the stand-ins' roles, every visual
    centred and whole, the coin cut out behind the count, the vault centred and larger; PREVIEW (Timur: "make a preview render after this")
    delivered/Bankers_BillionaireSplit_2026-12-09_v1_preview.mp4 (1476 f, 49.2 s, −19.5 LUFS, −2.9 dBFS peak); MP4 sweep: flash 88 jumps all
    on designed cuts/FX, tabflicker = designed events + the count's digit rolls, the $19.7 colour flicker, Shibuya's billboards; 30 fresh
    stills vs MP4 median 1.18, worst tile 25 (footage inside the letters). Not handed in.
    Studio v3–v8 (same link, 2026-12-09) = Timur's notes on v2: the two UBS photos centred (equal blur above/below) with a slow zoom, the deposit
    wall centred with a navy backing behind 3,302, Wall Street filling the frame at "That's up", frame 0 = v1's Earth-limb clip again and the
    whole centred globe from "Earth" on, ONE turning globe under the whole $8.3 billion caption, NASA's 4K Earth slice under "Everyone on
    Earth", a note handed over on black under "gets about", the yacht pre-cropped whole with its bow and blur on all four sides at "And then",
    new $100s turning (one clip, centred, low) under "each about $2,370 richer"; v8 carries the bundle.js?v= build stamp. PREVIEW v2:
    delivered/Bankers_BillionaireSplit_2026-12-09_v2_preview.mp4 (1476 f, 49.2 s, −19.5 LUFS, −3.0 dBFS peak); MP4 sweep: flash 83 jumps all on
    designed cuts/FX, tabflicker = designed events + the count's digit rolls and the $19.7 colour flicker (frames 376–391, 485–491, looked at);
    v1→v2 differ only in the changed shots; 29 fresh stills vs MP4 median 1.49, worst tile 34.9 at 1160 (thresholded montage footage). Not handed in.
  - ★ **STUDIO SCRIPTS: a clip ≥ 14 MB was silently left out of m/** (studio42/43/44.sh: the re-encode `else` sat inside a `//` comment, so
    the bundle pointed at m/ files never published — V44 v1 was missing c_earth_night; fixed in studio44.sh 2026-12-09). After every Studio
    build, check every `m/media_*` path grep'd from the bundle's JS exists in out/studio/m before publishing.
- **★ NO CLICKING SOUNDS (Timur, 2026-12-08, V43: "remove the clicking sound through every transition").** No click, double-click or
  tick cue anywhere in a film (Main11 `NO_CLICK` drops the `click`, `dclick` and `tick` kinds at the source). The other kinds of the
  I.25 kit stay.
- **★ THE HOOK FIGURE IS R1's "$600 / BILLS / BILLION" TYPE SANDWICH (Timur, 2026-12-08, V43 frames 0–143, third round).**
  - **His words:** "go study the reference sheets, the reference videos, and the old videos, and have a look at the text for 600 billion and
    just other type of fonts that they use, style they use. And try to implement it into the beginning of the video."
  - **Rejected before it, and never to come back:** the clear 20 %-opacity type with an outer border, and the glass type. (His earlier notes
    still stand: "a pile … of cash … bottom all the way to the top", "the numbers the same size as the old videos", the "never existed" figure
    "the same style as the first scene"; an A's crossbar never draws over its legs — no strokes on glyph contours.)
  - **R1 f0–50, measured on `ref2/R1.mp4` (scratchpad/r1f/r1_open.jpg):** the grey radial vignette ground (`vig`); the figure huge and black
    `#030303` on top, a neo-grotesk at MEDIUM weight with small gaps between the glyphs (Inter Tight 500, −0.03 em); every letter cuts on light
    grey and steps to black on twos (#C9C9C9 → #6E6E6E → ink), two letters a step; the real notes land OVER the figure's lower half and fan
    in behind the first (3 copies, 2 f apart); the unit word huge under them; a 1-f +4 % step on each landing, then an ease-out −10 % shrink on
    twos; a 2-2-1 negative strobe once the notes are in; a 1-f 6-px blur on the last frame; a hard cut. Small sentences elsewhere are
    R1's: sentence case, Inter Tight 500, −0.06 em, white with a soft shadow over footage, black on the grey ground, each word cut on whole.
  - **How V43 builds it (`HookStack`, Main11):** (1) "€1.9" (€ and 1 on "One", "." on "point", 9 on "nine", 500 px) / the fan of the real
    2013–19 euro notes (`euro_fan`, cut out of Commons "All Euro banknotes.png", CC0, by `scratchpad/cutfan.py`) on "euros" / "BILLION"
    (250 px) on "billion"; (2) "was on its" small + "balance" / "sheet." at 250 px over the full-frame pile of notes (`p_euro_pile`, under a
    soft dark radial so the white type reads); (3) on "It" a hard cut back to the SAME stack, settled — "it never existed." small and black
    where the notes sat; the notes go on "never"; on "existed." the letters drain back to grey and off, two a step (the fade-in reversed).
  - **Check:** stills at every landing; the figure and unit inside the frame at their punch size; the fan's cut-out edge clean on grey.
- **★ A FILM IS HELD TO THE LAST GOOD ONE AND THE REFERENCES, WHOLE (Timur, 2026-12-08, V43: "rendered preview, but just completely
  scrutinize the reference videos again and fix the style accordingly in this video. You did well with the last video, this one is more
  sloppy.")** Before a Studio/preview goes back, the whole film is compared beat for beat with the references (catalogue/RULES.md, the
  R1–R5 sheets) AND with the last film he liked (V42 v18): contact sheets of both side by side, every gap listed and fixed — not only the
  scene his last note was about. "Preview render" = the full film, MP4 frames checked (§I.6).
  - **What V43 rev 4 found and fixed (Studio v5, preview v2):** (1) ★ the cloned `msize.ts` was still V42's list, so `Pic` had no source
    size for any V43 photo and silently IGNORED every `subj` framing — every photo was a plain centre crop, not V42's subject whole and
    centred over its blurred fill. **After cloning an engine, add every new medium's [w, h] to `MS`** (`src/er/msize.ts`) and check one
    framed still; a key missing from MS fails silently. (2) single photos held 2–3 s under a held line → 2–3 pictures cut on the words
    (BaFin Bonn, the BPI branch, Makati, Europol, Minsk, the Justizpalast front, the Frankfurt skylines, the Wirecard stand …), each ≤ 2 uses
    and ≥ 3 scenes apart; (3) the June row's days at 92 px → R1's mixed scale (the day 560 px, "June 2020" and the row small); (4) the
    €1,900,000,000 call-back that read as broken digits → the hook's own stack, draining; (5) €10,000 on navy → black, the ground cutting to
    blue under the held figure; (6) the empty black "and he is still on Europe's" card → over Europol's HQ and sign; the bare COO line → R1's
    typing card; (7) the black hole under the closing question → moved below it.
- **★★ THE STORY IS ALWAYS AN OPEN QUESTION (Timur, 2026-12-08, V43 Wirecard redo: "the whole video, the viewer should always be questioning
  something all the time").** Every film's script is built on this frame (the facts stay the fact-checked ones; the wording, voice and captions
  are rewritten to it):
  1. **THE HOOK IS AN EMOTIONAL QUESTION**, not a figure. "Nobody cares that it didn't exist … like this guy died, but he came back from the dead.
     That's interesting." A person, a stake, a mystery the viewer is genuinely curious about ("Is this person going to fail?", "What happens
     next?") — never a number on a balance sheet. Pitch 5 hook options; build the one he picks.
  2. **BUILD-UP WITH THE QUESTION STILL OPEN** — new information that raises the stakes, no answer yet.
  3. **A PAYOFF IN THE MIDDLE THAT TURNS** — the question is answered, then twisted: "here's what most people get wrong", "here's what nobody
     understands", "he did that, but here's one thing he missed". The twist opens the next question.
  4. **ANTICIPATION AGAIN** through the last third.
  5. **THE HUGE PAYOFF AT THE END** that closes the whole film's question.
  The look stays the editorial reel's (the blue, the type, the cuts); only the telling changes. Pitch 2–3 structure options with the hooks.
- **★★ EVERY VISUAL IS CENTRED AND WHOLE, NEVER CUT OFF AT THE EDGES (Timur, 2026-12-09, V44 Studio v1: "please centralize the photo
  … the photo of the world … Right now it's on the top left corner. That looks weird … don't make it move … a zoomed in version in the
  center, but make sure that the whole Earth is seen"; UBS at 6 s "it's not even seen at all. It's just a piece of the right of it … centralized
  in the middle from the very start"; "the 1872 visual, centralize it also"; the bottom visual "move it more to the right and centralize it
  rather than putting it towards the left"; then "make sure throughout the whole video, most of the visuals should be centralized … they should
  not be cut off on the edges … scan throughout the whole video and centralize all of those visuals").** Standing for every film:
  - the main subject of every photo and clip sits on the frame's vertical centre line (x 540), whole, from its FIRST frame — never a corner,
    never a slice of it at an edge; a landscape subject that a 9:16 cover crop would cut is shown whole over its blurred fill instead;
  - a whole object (the Earth, a coin, an emblem, a logo) is shown WHOLE, as large as fits, centred, and held STILL (no push, no drift);
  - a picture under a figure sits centred under it (or centred behind it), never pushed to one side;
  - before every Studio handback: stills of every shot's first and middle frame, checked for a cut-off or off-centre subject.
- **★ A COIN OR ROUND OBJECT UNDER A FIGURE IS CUT OUT AND CENTRED BEHIND THE TYPE (Timur, 2026-12-09, V44 11 s: "find maybe a version without
  the background, without the white background … make sure that the coin is in the middle, and then the more than 3,000 billionaires … is
  basically written on it … the coin is right behind this caption. It's in the middle as a circle").** No white studio background around a
  cut-out object; the circle sits centred behind the figure, darkened enough that the white type reads.
- **★ A VAULT (or any hero object) IS CENTRED AND LARGER, not a small picture at the bottom (Timur, 2026-12-09, V44 13 s).**
- **★ A FRAMED PHOTO OVER ITS BLUR SITS IN THE MIDDLE: THE SAME BLUR ABOVE AS BELOW, THE SAME SPACE LEFT AS RIGHT (Timur, 2026-12-09,
  V44 Studio v2: the UBS photos "you cut it in the bottom, also cut it in the up side … the same distance from the bottom and the top of like
  the blurriness"; the deposit wall "move it a bit left so there's the same space between the left side and the right side").** With `subj`
  framing, a picture that does not cover the frame is centred as a whole (its subject box symmetric about the picture's middle, `sa` at the
  frame centre) — never one blur band and one cut edge. Check the margins on the still.
- **★ A STILL MAY TAKE A SLOW ZOOM WHEN TIMUR ASKS FOR MOVEMENT (same note: "make some animation … some zoom in … so it actually moves a
  bit. For those two videos, only for those").** V44: the two UBS photos zoom 1.0 → 1.08 over their shots, stepped on twos, about the
  frame centre so the blur bands stay equal. Only the shots he names; whole objects elsewhere stay still.
- **★ WHITE TYPE OVER A PALE PICTURE GETS A BACKING (same session: "the numbers kind of overlap with the background, so they're not fully
  seen … add some background behind the 3,302 billionaires caption").** A soft navy radial backing (`#00112A` at ~0.86 in the centre,
  fading to 0 by the edges) sits behind the figure and its unit from the frame the pale picture cuts in — no box, no border.
- **★ A PHOTO THAT CAN FILL THE FRAME, FILLS IT (Timur, 2026-12-09, V44 19.7 s "That's up": "the city of America is covering the full screen
  without the bottom … blur … make … the photo fill out the full screen").** A portrait (or near-portrait) photo of a place is shown as a full
  9:16 cover crop, not framed over a blur band; the framed-over-blur look is for landscape pictures whose subject a cover crop would cut.
- **★ ONE HELD FIGURE, ONE PICTURE OF THE SAME THING (Timur, 2026-12-09, V44 29 s "$8.3 billion": "there's two Earth … it switches
  between them … that transition is really weird … keep one video of just like one Earth … throughout the 8.3 billion caption").** Under a
  figure that holds on screen, never cut between two versions of the same subject (two Earths, two shots of one building); hold ONE shot
  for the caption's whole life. V44: the turning Black Marble globe alone from "eight" to "people." (the Americas photo, the crowd and the
  crowd strobe removed). Cutting 2–3 DIFFERENT pictures under a held line (V43 rev 4) still stands where the pictures are different things.
- **★ (Timur, 2026-12-09, V44 31–42 s, the same session) four more standing rules:**
  - **A SOFT CLIP IS REPLACED, NOT KEPT** ("Everyone on Earth … the video is like low qualified … change it fully"): a full-frame shot comes
    from a source that is sharp at 9:16 — cut a vertical slice from a 4K master (V44: NASA's "4K Earth Views 2021", 3840x2160 → a 1215-px
    slice → 1080x1920, so the frame is DOWNscaled) rather than cover-cropping a 1080p clip (×1.78 up).
  - **NO REPEAT OF A PICTURE ALREADY SHOWN; THE NEXT SHOT ACTS OUT THE VERB** ("gets about … use another … it's already repetition … use
    something else connected to the voiceover"): V44 "gets about" = a dollar note handed from one hand to another on black.
  - **MONEY ON SCREEN IS CRISP AND HANDSOME** ("the money … is like really rusty … doesn't look aesthetic … use a video connected to money,
    but completely different … use a video, not a photo"): worn, burnt or dirty notes only where the line is about damage; otherwise new,
    clean notes in good light (V44: new $100s turning, Mixkit free licence), one clip held under the whole line, set a little low and
    centred with the caption under it.
  - **A FRAMED OBJECT HAS ROOM ON EVERY SIDE AND IS WHOLE** (the yacht at "And then": "make some space between the right and the left …
    cut it a bit … make sure that the nose of the yacht is actually seen … keep the top and the lower blur … lower the video … more
    centralized"): crop the clip a little at its edges (subj framing cannot crop: pre-crop the file), keep the whole subject, show it
    ~90 % wide, centred at y 960, blur above, below, left and right.
- **★ A STUDIO REPUBLISH CARRIES A BUILD STAMP (2026-12-09):** Timur saw the previous Studio after a republish although the server held the
  new `bundle.js` (checked by hash) — the browser kept its cached copy under the same name. `studio44.sh` now writes
  `bundle.js?v=<build time>` into index.html; carry that line into every later studio script. When he says the Studio "seems like the
  previous version", compare the published bundle's hash with the local build first, and look at the Studio itself (the artifact
  emulator, stepping the frame with the arrow keys) before changing code.
- **(Same session) THE HOOK'S FIRST SHOT STAYS AS IT WAS** ("keep it as it was before with the Earth … only for the first seconds"): V44's
  frame 0 is v1's turning Earth-limb clip again; the centred whole globe from "Earth" on is kept.
- **★ (Timur, 2026-12-09, V44 preview v2 notes) five more standing rules:**
  - **A ZOOM ON A STILL IS SMOOTH, NEVER STEPPED** ("make the zoom in more smoother without the shakiness of the camera … in the preview, it is a
    bit shaky"): the UBS photos' 1.0 → 1.08 zoom was posterized on twos (`step: true`) and re-laid out to whole pixels every frame. A slow zoom
    he asks for is `smooth: true` (r11 `Pic`): every frame, eased in and out, one CSS transform of a picture laid out once — check consecutive
    stills: the frame-to-frame change is even, no 0/large alternation.
  - **A FRAMED PICTURE HAS BLURRED ROOM LEFT AND RIGHT** ("a bit of more space on the left and the right … a blurred up space … small gaps between
    the edge of the photo and the edge of the video"): every picture that does not fill the frame sits at ~86–88 % of the width, centred, over its
    own blur — never touching the side edges (V44: both jet shots, the $19.7 money clips, the market chart, the NYSE floor). A clip whose subject box
    is cut (a logo corner) is PRE-CROPPED (`*_c.mp4`) so it can be shown whole.
  - **SHOTS JOINED BY A TRANSITION SHARE ONE SIZE AND PLACE** ("the sliced dollar bill … should have the same size because there's like a
    transition between them"): V44 `MONEY2` for the dirty bundles and the sliced note under $19.7 (same aspect after the crop, same box).
  - **THE PICTURE SAYS WHAT THE VOICE SAYS** ("with the bull, please change something else that is actually connected to the voiceover"): "That's up
    almost twenty-five percent" = a market chart climbing on a screen (Coverr, not AI, free), not a symbol (the Charging Bull).
  - **NO ZOOM-IN TRANSITION INTO A FULL-SCREEN SHOT** ("don't do that zoom in transition. Just straight away transition into the sky with the full
    screen"): the frame-grow into the storm clip at "between" is a straight cut to it, full screen; the 1-f negative at "added" (≈ 25 s) went with it.
- **★ THE SONG FOR AN EDITORIAL FILM COMES FROM THE FIVE REFERENCE-LIKE SONGS (Timur, 2026-12-09: "choose one of them that would suit this video
  the most, and change it … so it's a different song")**: I.24's Starboy, goosebumps, HIGHEST IN THE ROOM, Moonlight (Instrumental), Lucid Dreams.
  V44 → **Moonlight (Instrumental), XXXTENTACION** (the only instrumental of the five, so nothing sings over the voice; dark minimal 808 at 128 BPM
  like R4). ★ **TIMUR'S PICK (2026-12-09): "goosebumps instrumental"** — Travis Scott's goosebumps as an instrumental (R2's match: 130 BPM,
  808, claps on 2 and 4, wide pad). No instrumental of it is on disk or on iTunes; only the 30-s vocal preview from I.24 exists, so the full
  instrumental file comes from him. Only 30-s previews were ever measured — no full file is on disk; the full track comes from Timur (as the Artemas file did), never ripped.
  Matched AS HEARD to the Artemas bed it replaces; ⚠ commercial track, his call on rights.
  ★ **V44 PREVIEW v4 (2026-12-09): the SICKO MODE instrumental** (Travis Scott), the file Timur sent with the message. It runs from
  110.000 s, the exact moment the full beat lands after the stab breakdown (bedStart 3300 at 30 fps), so the beat hits on frame 0. The used
  110–159 s span measures −9.8 LUFS, the same as the Artemas span it replaces, so bedVol stays 0.173. BED_CUTS and the breather are unchanged.
  "Keep the current song" = keep the music TREATMENT as it is; add no new drops or stops (pick 6 was declined). ⚠ Commercial track, his call on rights.
  ★ **THE SONG'S OWN FILLS AND STOPS ARE EDITED OUT (Timur, 2026-12-09: "between 8 sec and 9 sec, there is a weird glitch/transition in the
  song, please check and fix").** The bed's own breaks (a stutter roll + filter drop at the end of every 4-bar phrase, dead stops, a quiet new
  section) read as glitches under a voiceover, above all when our SFX (swell, hit, riser) land on them. BEFORE using a song span, draw its
  spectrogram over the whole span the film plays and grade every bar; mend each fill on the beat from a clean bar of the same phrase position
  (scratchpad/bed_edit.py → public/bed_sicko_edit.wav, bedStart 0). Only OUR designed bed cuts stay. A loud master can decode above full scale:
  write the edit at −6 dB and double bedVol (0.346), or the clipping makes broadband clicks.
  ★ **NO DUCKING THE SONG UNDER A FIGURE (Timur, 2026-12-09, V44 final: "make sure the loudness after 9.3 second is the same of the
  song").** A partial bed cut (V44's 0.4 "under the counter", 9.7–10.7 s, −8 dB on top of the quiet first beat of a bar) reads as the music
  dropping away. Only full, short designed drop-outs (0) and the one breather stay; after each the song comes back at its own level. Check the
  bed × bedCuts envelope per 0.25 s against the song alone before a final.
- **★ TIMUR'S PICKS ON V44 PREVIEW v3 (2026-12-09: "do all of them except 6 … remember all of the rules and fixes … especially the fact that we
  centralise the visuals in the middle in the normal scenes, and keep a small space with the blur on the left and right").** Applied as general rules:
  - **NO HELD STILL LONGER THAN ~1.5 s ON A FIGURE OR A QUESTION.** A figure the voice holds ("each about $2,370 richer") gets 2–3 cuts of real
    footage under it; a question card ("so is that a lot of money") carries a moving clip in a framed inset, never a bare white card.
  - **NO PACE SAG**: a run of type-only beats (25%, $3.9, "now split $19.7") gets a picture cut on each stressed word.
  - **AN EMPTY CARD GETS A PICTURE**: a framed clip under a title card ("for the first time"); a one-word card ("RECORD.") becomes a footage-filled word.
  - **NO REPEATED FOOTAGE IN ONE FILM** where a fresh clip exists (a second towers/jet use, montage repeats) — each beat gets its own clip.
  - **"EVERYONE / N BILLION PEOPLE" = A GRID OF ORDINARY PEOPLE** (R5's 3×3): nine different real people (free-licence, not AI, no repeats of one
    person), each tile cropped 9:16 around the face, filling 2 f apart.
  - **THE STANDING LOOK STILL HOLDS FOR EVERY NEW SHOT**: centred and whole, ~86–88 % width over its own blur so a small band of blur shows left and
    right; captions never sit on the picture (move the picture, not the caption).
- **★ PHOTOS ARE FRAMED AND STILL, NOT ZOOMED (Timur, 2026-12-09: "cancel the zoom in of both of the UBS visuals, and change it to a format
  similar to the scene at sec 15, where there is a blurred background with space on top, bottom, left and right"; then "for the photo of a
  marina at 11 s, make sure that it also has spaces on left and on the right like the photo of the plane before that").** A photo or clip under
  a caption is shown WHOLE, at ~88 % width, over its own blur, with blur showing on all four sides (or at least left and right), and NO slow
  zoom (push [1, 1]). The picture sits above or below the type, never under it. A tall photo is cut to a landscape crop (5:4–16:9) that keeps
  the subject whole (p_ubs_keys_emblem_c). Shots in one run (the jet, then the marina) get the SAME width so the frame does not jump.
  A figure's unit line (TRILLION) never overlaps the picture under it: raise the figure, don't shrink the picture (V44 $19.7 at 17 s, y 760 → 610).
  A held figure over a picture sits in the MIDDLE of the picture; its follow-on line (TO BE EXACT.) sits on the blur outside it (V44 vault, 14 s).
- **★ REAL FOOTAGE OF THE NOUN BEATS A STAND-IN (Timur, 2026-12-09: "keep trying for real wealth footage, from any sources you can"; then
  "your sound downloaded the real private jet clip, luxury view and yacht marina and New York … replace by those").** When a stand-in fills a
  role (gold for a yacht), keep searching licensed sources and swap the real thing in. Sources that worked on 2026-12-09: **Mixkit** (only items
  marked "Stock Video Free License" — the "Restricted License" items are personal-use only and NEVER used for a client), **Coverr** (free for
  commercial use; only records with `isAiGenerated: false` and `isPremium: false` — Coverr mixes in AI clips, which are never used),
  Wikimedia Commons (rate-limited: honour Retry-After, never work around it). Neither licence needs attribution; credit them in SOURCES.md.
- **★★★ EVERY RENDER IS GLITCH-CHECKED ON THE RENDERED FILE ITSELF, BEFORE IT IS HANDED BACK** (Timur, 2026-10-18, Video 12: "render,
  always ensure that there aren't any glitches in the rendered version"). The Studio and fresh stills are not the deliverable: Video 11's
  tray labels and "$" marks glitched only in the MP4. After every render, on the MP4:
  - decode EVERY frame and run the pop scan and the flash check on the decoded frames (`popscan.py` / `flash.py <folder>`): a vanish, a
    pop or a one-frame flash in the file;
  - compare the MP4 with FRESH stills of the same frames, grabbed by frame NUMBER (`mp4check.mjs`, 48-px tiles): anything the render drew
    differently, across the whole film;
  - check the specs, the audio (no clipping) and the post-voice tail;
  - ★ (2026-12-01) the font-race sweeps: `texcheck.mjs` before the render and `tabflicker.py` on the decoded MP4 (3-D World section,
    "CANVAS PRINT IS DRAWN ONLY AFTER THE FONTS HAVE LOADED"); every flag on a static surface is looked at in consecutive full frames.
  A master that fails is renamed `…_v1_<fault>.mp4` (never deleted), fixed, and rendered again; it is never handed back with a glitch.
- **★★★★★★★ FROM VIDEO 10 OF 15 (Timur, 2026-12-06: "use the v10 style for Video 10, the style with which u handed in the last video") THE
  STYLE IS VIDEO 42's v10/v12 FILM** — editorial I.12 + I.14 as V42 rev 12b built it (fast word cuts on real footage, the reference flashes /
  negatives / strobes, the artistic image chains, the R1 type-sandwich hook on the figure's own words, Inter Tight + Anton, floating prints,
  the giant name over B/W cuts, the BANKER$ close), with the voice NEVER cut (I.17) and the previous film's song (V42 v12 = the Yeat track,
  `bed_yeat.mp3` at 0.165, ⚠ rights; ★ since rev 21 the Artemas instrumental, `bed_artemas.mp3` at 0.173 from frame 1, I.25). **Clone V42's engine at its handed-in state** (`src/er/r11.tsx` + `Main11.tsx` as restored in rev 17,
  commit f9d49ff or later; `scratchpad/studio42.sh`, `usecount42.py`) — ★ since 2026-12-06 the rev 18 `r11.tsx` + `Main11.tsx` (Studio v33) ARE that engine with I.22's animations built in: clone rev 18, not rev 17. ★★ Since rev 19 (I.23: RULES.md M's strict numbers + seeded randomness + the sound kit of RULES.md N), clone rev 19. ★★★ Since rev 21 (I.25: the references' sound effects through the whole film at their levels, the Artemas song), clone rev 21. ★★★★ Since rev 22 (I.26: every subject whole and centred through `subj` framing; official, steady footage only), clone rev 22. Every shot follows I.21 (the main subject whole and readable, never under the type — Timur, 2026-12-06) and every animation, type and colour follows I.22 (`Resources/style-editorial-reel/catalogue/RULES.md`, Timur, 2026-12-06). I.15–I.19's looks (rev 13–16) are NOT used
  (v10's own flashes, negatives and black frames come back with it); every content and process rule still applies.
- **★★★★★★ FROM VIDEO 9 OF 15 (2026-12-03) THE CURRENT STYLE IS "THE BANKERS EDITORIAL REEL"** (section below, Timur's 5 reference reels:
  real footage, fast cuts on words, kinetic type, blue cards; every scene in that style, never mixed). The 3-D World sections are history.
- **★★★★ FROM VIDEO 38 (2026-11-25) THE CURRENT STYLE IS "THE BANKERS 3-D WORLD" (section below, Timur's 8 reference reels).** Where it
  conflicts with the older rules here, STYLE.md or the visual vocabulary (3-D worlds, cutaways, x-ray shells, machinery, real photos as proof,
  karaoke captions, chips with leader lines), the 3-D World section wins; the Bankers logo, the blue and the fonts stay.
- **★★★ WHAT MAY BE BUILT IS `Resources/visual-vocabulary.md`** (Timur, 2026-10-09, Video 8 revision: charts, big numbers,
  simple primitives and text-only beats; never maps, machinery, weather, liquids, cutaways or particle showers; ≤ 3 objects
  per scene). It applies to every Bankers video and supersedes the older "realistic hero objects" rules.

> **Rewritten 2026-09-25 at Timur's instruction:** "everything else should stay the same way it
> is with 100bps." The client's original rules file is archived verbatim at
> `Archive/2026-09-25 first style (superseded)/CLAUDE-original.md`. §6 lists what changed from it.

---

## ★★★ 2026-11-22 — READ FIRST: CONTENT.md, THE RECOVERY, AND WHERE THE PROJECT LIVES
- **Content (ideas, scripts, VO, captions, structure): see `Bankers/CONTENT.md` — authoritative for content; `STYLE.md` stays
  authoritative for the look.** (Handoff of 2026-11-22: the separate Bankers content chat is closed; its Parts 1–9 live there.
  Where this file repeats a content rule, CONTENT.md is the one copy that counts.)
- **★ THE PROJECT LIVES IN THE GIT REPO** `aperturemotion/bankers`, branch **`bankers-project`** (Timur, 2026-11-22: "Push."). On
  2026-11-22 the cloud container was replaced and everything outside the repo was lost: this file's and STYLE.md's content from
  Oct 23 → Nov 22, `Videos/log.md` rows 17–35, the Video 17–34 project folders and every tool written after Oct 23. **Commit and push
  after every piece of work** (LFS for mp3/wav/mp4/png/jpg/webp/zip; `node_modules/` and `out/` never go in).
- **Restore in a fresh container:** `cd /home/user/bankers && git fetch origin bankers-project && git checkout bankers-project &&
  git lfs pull`; `mkdir -p "/home/user/Video editing project" && ln -s /home/user/bankers/Bankers "/home/user/Video editing
  project/Bankers" && ln -s /home/user/bankers/workspace-CLAUDE.md "/home/user/Video editing project/CLAUDE.md"`; Videos 9–16,
  Archive, Demo and Style frames come from `Bankers-migration-2026-10-23.zip` (unzip, then copy those folders in); `npm ci` in the
  video folder; Chrome needs the proxy shim (`scratchpad/chrome-proxy.sh`, see Video 35's scratchpad — or pass
  `--browser-executable=scratchpad/chrome-proxy.sh`); ffmpeg links in `/home/user/ffbin`.
- **What the recovery rebuilt (2026-11-22):** Video 35 "Lottery Tear" from its published Studio bundle — 88 source modules
  (transpiled JS with `// @ts-nocheck`; TS types lost; 186 webpack renames undone, map in `recovery/`), `public/` byte-exact
  (vo, bed, brand from the bundle; sfx + bill100.png from 100bps Style 3 V46 in `100bps-reference.zip`, proven identical), the V46
  Style 3 tool chain re-pointed to `LotteryTear` (render/still/frames/cuedump/geom_sweep/motion/sfxends/sfxgaps/audit/mp4check/studio
  work; stylecheck, popscan_ok, divergences and V35's bed settings were lost). It renders pixel-identical to the published film.
  **New videos clone Video 35.**
- **The kit since Video 27:** the 100bps Style 3 (V46) kit with the Bankers pass (metallic blue-steel objects on navy; the white
  stage for one light frame + the close), places with action cameras, own/crane/pushLight hand-overs, two flares, two LightBreaks,
  hero cards, the question as tracking text, the BANKER$ close.
- **Process (as of Video 35):** fact-check every line at primary sources → the take (ElevenLabs "Jon – Calm Presence", voice_id
  `enzbGixeo55iqn1QxbbC`, eleven_v4, generated ONCE — ⚠ CONTENT.md Part 4 says Timur records; see the conflict list) → Scribe
  words → trim with holds → captions → places built by parallel builders in private mirrors → integrate → checks (tsc, audit,
  render guard, cuedump, sfxends, sfxgaps, full-film geom_sweep every 3 f, frames + motion, popscan, flash) → publish the Studio
  artifact and republish the SAME one after every change. **Never render unless Timur says "render".** Check the MP4's own frames
  before handing over (Video 35's first render had a see-through cash column only the MP4 frames showed).
- **Song rule:** the previous film's song unless Timur names one; a new song is matched AS HEARD to the bed it replaces. Song by
  video through Video 49: the Bankers Song Shelf https://claude.ai/artifact/KiEAxwjT2zAsHDgg5MWD5d (2026-12-26: Video 49 = Superhero, Metro Boomin, m/superhero.mp3; 2026-12-24: Videos 43–48 added, SICKO
  MODE playable from m/sicko.mp3, small updates go through edit_version; v4 2026-12-06: Video 42 now plays the
  Artemas "i like the way you kiss me" instrumental, Timur's pick in rev 21, I.25; v3: Videos 35–42 added, and five regular songs that sound
  like the editorial references' beds, I.24).
- **Studio artifacts:** V16 https://claude.ai/artifact/J8X1HPKDaP1sEMVr28z5Fi · V17 https://claude.ai/artifact/HhmXZXtaj79ptDtBVSetTi ·
  V18 https://claude.ai/artifact/Sgefu6iN3iCkLNH7ak6UCz · V19 https://claude.ai/artifact/PMy9eqdbHK3HBoxgQcGKXx ·
  V20 https://claude.ai/artifact/MvubnZ1wYB9t3o8TnzV6xy · V21 https://claude.ai/artifact/CqNZNvGuxxcKgBunrFYXoN ·
  V22 https://claude.ai/artifact/V8CAuoya25wzA8r7LscC7d · V23 https://claude.ai/artifact/D9xhvxkp3UgeSnHdKFzVAj ·
  V24 https://claude.ai/artifact/F8utaEVdNkvWirEEECMfKf · V25 Tesla https://claude.ai/artifact/7idziwzhn2rET89u4kvHpi ·
  V26 Nine Sectors https://claude.ai/artifact/7XpXySsp9YcnLthAgVdLUE · V27 https://claude.ai/artifact/Vpkt85WmHJFj2C97dhfyEp ·
  V28 https://claude.ai/artifact/4SaBVnRUuG5AaMYfa4LXnK · V29 https://claude.ai/artifact/MT4AF5rsjS2JQkDYadT79Z ·
  V30 https://claude.ai/artifact/2BpnwhEcS3Qd3mm3PSyxTU · V32 https://claude.ai/artifact/Hp4vdxoM2GojKkBCEr92Rz ·
  V33 https://claude.ai/artifact/CVgsqdzcu6h5sBdu6EweSS · V34 https://claude.ai/artifact/S5jow7Rp4xhhUKHECBKzLC ·
  V35 https://claude.ai/artifact/LAo7r5cN97oHuiMqsPDu8A · V36 Bre-X Gold https://claude.ai/artifact/YDB51b6K1wcmNPX6VxHfd2 (rendered version: vial rebuilt, Me And The Devil, v4; master in the video folder's delivered/). · V37 Theranos https://claude.ai/artifact/TvttwWBRAsneWWnKDt4weY (v5: revision 4 — the whistle scene rebuilt; RENDERED again 2026-11-25 as delivered/…_v2.mp4, v1 superseded). · V38 Selbees Lottery (the first 3-D World film) https://claude.ai/artifact/3Hkw7MMXkcu49YqR6AiRCK (RENDERED 2026-11-28 as delivered/Bankers_Selbees_2026-11-28_v4.mp4 after rev 8e glitch fixes — MP4 checks clean; v21 2026-11-27: synced long whooshes on the 12 fast camera moves; v20: every ping removed; v19 = rev 8: rev 7 score kept (a louder new-sounds pass was rejected and reverted), bank sign fixed + static, subtle synced coins at 25 s — not rendered; v18 2026-11-27 = rev 7: every key figure printed on an object in the scene, big words off — not rendered; v17 2026-11-27 = rev 6: original subtitles low, big words, no labels/panels, fake shadows, CC0 SFX, ticket facing camera — not rendered; v16 = rev 5, Timur's cinematic review (slow camera on subjects, no dissolves, blue fog, shadows, 3-D plaques, low text-only subtitles, labels/photos off) — not rendered yet; RENDERED 2026-11-26 as delivered/Bankers_Selbees_2026-11-26_v3.mp4 — the 74 s labels leave before the fly-out; 79.1 s, MP4 checks clean; v1/v2 superseded; v15 Studio; v14: revision 4f + the in-and-out at 48 s fixed (the MIT pull-back kept raw); the newspaper dive KEPT — Timur reverted v13's removal of it; v12: revision 4f — "nine years" said in full (the hook splice measured on the waveform, HOOK_SHIFT 54), the 17 s brochure push without the spin (station undrift on real frames), one continuous pull-out at 40 s; v11: the pause after "In this town" removed again; v8: revision 4c — the new opening line with a pause after "In this town", the walking retired couple by the Evart sign, the ticket landing standing then tipping flat, MIT's paved band and the Globe on a table; v7: revision 4 — one detailed lottery ticket for every scene (ticket_art.ts; Michigan $1 / Massachusetts $2 a play), the hook ticket lying flat on the road, MIT's real doors and granite paving, the wooden pallet, the State House hall, the furnished home; v6: revision 3 — the balance held wide, cross-dissolves at 24 s and 70 s, overlapping shots, the fly-out through the window; v5: revision 2 on Timur's Nov 26 notes — detailed town/store/print/machinery/car, real $1 notes, the 711 song, smoothCam, the gantry sign relaid, MIT and the State House rebuilt as the real buildings; v1 render delivered/…_v1.mp4 superseded, not handed in). · V39 Ronald Read (Video 6 of 15) https://claude.ai/artifact/JFPAzmBS2GG4EsPENCG95z (v1 2026-11-27: 12 places by builders A–D — the JCPenney store set with the janitor's cart and the glass-bin reveal (hook, jcp, line), the Dummerston farm, Haviland's gas station, the yard (Yaris, coat with the safety pin, woodpile), Friendly's, the kitchen-table certificates (PG&E 1959 first), the safe-deposit vault with the 5-inch rule, the 95-tile board with Lehman, the will's $1 pallets at the hospital and library, the Ronald Read Pavilion; the close pulls back down the aisle; RENDERED 2026-11-27 as delivered/Bankers_RonaldRead_2026-11-27_v1.mp4, MP4 checks clean; not handed in; Studio v2 = rev 1 (hook tease, 3-door Yaris with interior, detail pass on every scene); Studio v3 = rev 2 (hook spotlight, Timur's 8 notes) — not rendered yet, v1 MP4 superseded; Studio v5 2026-11-28 = the V38 cinematic style pass (rules 1–18: slow glides, match cuts at every boundary, figures printed on objects, blue fog, shadows, subtle synced sound, 6 measured whooshes) — not rendered; Studio v6 2026-11-29 = Timur's 10 notes, RENDERED as delivered/Bankers_RonaldRead_2026-11-29_v2.mp4 after two MP4-check fixes (bag pop, window z-fight) and HANDED IN as FINAL with .srt + caption, waiting for review; v1 superseded; Studio v7 2026-11-29 = Timur's 4 glitch notes (z-fights: mop bucket, gas window, JCPenney counter kick, hospital lobby floor), PARTIAL re-render of 7 chunks as delivered/Bankers_RonaldRead_2026-11-29_v3.mp4, MP4 checks clean — HANDED IN 2026-11-30 as FINAL (replaces v2) with .srt + caption, waiting for review). · V40 Ronald Wayne (Video 7 of 15, due 2026-12-01) https://claude.ai/artifact/897FfqRRLVN7oSHohfdUDU (rev 3d 2026-12-01 = Timur's "$10,000 straps glitching" note: the font race fixed in the engine (rule "CANVAS PRINT IS DRAWN ONLY AFTER THE FONTS HAVE LOADED"), only chunks 0–359 + 2040–2322 + audio re-rendered as delivered/Bankers_RonaldWayne_2026-12-01_v3.mp4, MP4 checks clean (straps printed on every frame; flash/popscan/tabflicker = v2's designed cuts and motion) — approved by Timur and HANDED IN 2026-12-01 as FINAL (replaces v2) with .srt + caption, waiting for review; rev 3c 2026-12-01 = Timur's "camera smooth and consistent" pass: four stop-and-go hand-overs made to overlap (Byte Shop push, auction final push, the scale's longer pull-back, the exit's two pushes), FAST_MOVES re-measured, fast-move peaks 42–90 px/f, camjerk max 6.6; RENDERED as delivered/Bankers_RonaldWayne_2026-12-01_v2.mp4 (10 chunks + audio re-rendered; 2323 f, 77.43 s, −19.9 LUFS, −3.0 dB peak), MP4 checks clean (flash = the 5 designed hard cuts, 2094 at 25.7 levels the contract→$500 cut; 14 new popscan flags all camera/object motion; 10 fresh stills worst tile 15.3) — HANDED IN 2026-12-01 as FINAL with .srt + caption, waiting for review; v1 superseded; Studio v11 2026-12-01 = rev 3b; rev 3b 2026-12-01, Timur's hook notes: the apple hangs by its stem from a spur until the tear; the tree rebuilt seamless (straight narrower trunk, tapering curved branches); the bounce camera follows the apple at ~1.5 m with no fast move; the song from its full arrangement at frame 0 (BED_START 166); a post-and-rail weathered-wood fence; a realistic instanced orchard — hook chunks + audio re-rendered into a new full master out/ronald_wayne.mp4, and a hook-only preview delivered/Bankers_RonaldWayne_2026-12-01_HOOK_preview.mp4 (291 f, MP4 checks clean) sent to Timur, not handed in; RENDERED 2026-12-01 as delivered/Bankers_RonaldWayne_2026-12-01_v1.mp4 (2323 f, 77.4 s, 1080×1920/30, −20.0 LUFS / −3.3 dBTP) after three MP4-check fixes re-rendered in 3 chunks (the Byte Shop clerk panel's top z-fought the counter behind the manual 824–833; the $15,000 invoice popped onto the counter at 930 and the $1,500 check popped in mid-air at 1387 — both now dissolve in, the check's shadow through alpha-hashed depth materials); first master kept as out/ronald_wayne_v1a_zfight-invoicepop-checkpop.mp4; flash = the 4 designed hard cuts; popscan flags looked at (cuts, camera moves, the typewriter's tab/return, the hook's step rising out of the grass at 89 — designed); 18 fresh stills vs MP4 worst tile 3.8; not handed in; Studio v8–v10 2026-11-30: the $800 tag's string through a real hole + detailed tag, the pans' floors widened (no money sinking), the ATARI wall sign as lit channel letters, the bed = Me And The Devil (as V28/V36), the logo apple in polished silver, the new hook — a GENERIC 1970s man (never a likeness) in Newton's pose reading the Principia under the tree, the apple bouncing off his head up four steps — and the 25 s drawing redrawn as the 1976 Apple Computer Co. logo (Newton under the tree, Wordsworth border, ribbon); v7 2026-11-30 = rev 2, Timur's evening notes (scratchpad/REV2_40.md): the typewriter rebuilt as a real Selectric II (no overlapping slab/ball) and reached by a hard cut; the Apple-1 board/keyboard/TV rebuilt in detail and the start scene ends slowly ON the board (no paper push); a new debt scene (three partner's copies stamped EACH PARTNER LIABLE FOR THE FULL DEBT, empty wallets vs Wayne's house key — an illustrative reconstruction, only the real $15,000); hard cuts debt→house and no sky anywhere; detailed shrubs; the exit pushes into the $1,500 check → lands on a newspaper (APPLE CLOSES AT A RECORD / $5.2 TRILLION) at a Times Square newsstand; the whole-tower rise kept, the tower recedes into fog (no white glow); a new Pahrump dusk porch ending ("Happy 92 Birthday" card, SSA envelope, desert evening); short cross-dissolves Nasdaq→Pahrump→dealer (no lamp push); the scale in a marble museum hall (no grass); slower Atari/mailbox pushes; not rendered; v6 2026-11-30 = the real bite cut out of the logo apple, a realistic branch, branching orchard trees, a weathered split-rail fence; the Atari exit stays inside (push into a cabinet's SELF TEST screen → cut to the Apple-1 TV prompt; the arcade CRTs and the TV screen had been hidden behind their own cabinets); v5 2026-11-30 = Timur's hook note: the apple rebuilt as a 3-D version of the Apple-logo silhouette (two-lobed top, bite, floating leaf), the film opens CLOSE on it (33 % of the frame width) and pulls back in one slow move to the tear on "10%"; a detailed tree (7,200 leaves, root flare, fallen leaves); smoother bounces (4 bounces, cubic path, continuous spin); an orchard background (≈100 trees, split-rail fence, barn + farmhouse, hills, stars, moon) instead of plain blue; whoosh on the opening pull-back (FAST_MOVES 0–99); not rendered; v4 2026-11-30 = rev 1: Timur rejected the counter hook too and picked #4 THE FALLING APPLE (a glowing apple tears loose on "10%", bounces up a growing staircase of $100 bundles to a $521,000,000,000 top block, misses it on "$800" and drops into a crate tagged $800) + the BALANCE SCALE ending ($500 BILLION block vs five $100s banded $500; the beam tips to the $500 on "He regrets the $500."); his scene notes by builders B–E (wide detailed Atari floor + arcade machines, the Apple-1 hero on the garage bench, Los Altos street, real Selectric typing, dip pen on a green mat, Byte Shop zoom-out-then-in, 1974 Nova with badges, detailed house/slot machine/mailbox, Nasdaq slow glowing exit, the new Pahrump kitchen ending with the 92 candles + SOCIAL SECURITY ADMINISTRATION envelope, detailed dealer and Christie's); v3 2026-11-30: Timur's hook note — the tower hook replaced by THE 50-YEAR COUNTER (his pick of 4 ideas: a brass/enamel drum counter YEAR + 10% OF APPLE rolling 1976→2026 to $521,000,000,000 on "$500 billion.", snapping to $800 / 1976 on "$800."; the contract in a museum vitrine with Wayne's 10% row lit; Apple I → Apple Watch on lit podiums down the aisle, no logos); the line = the easel + $500 tag before the same counter; a 15-fps low-res preview MP4 sent (old hook); v2 2026-11-30: the payoff on a walnut lot easel 7.5 m before the tower, tag readable with the tower behind; v1 2026-11-30, built by the morning routine: fact-check of the app's script (7 lines fixed), ONE ElevenLabs take (the account had 1,271 credits; the script was trimmed to 211 words / 1,253 characters to fit), 14 stations by builders A–E — the glass money tower (hook/line), Atari, the garage, the typewriter contract (shared p_props contract/checks/tag), the logo drawing, the Byte Shop, Wayne's house + slot machine, the mailbox checks, Nasdaq MarketSite, Pahrump, the dealer, Christie's; not rendered). · V41 Buffett Fortune (Video 8 of 15, due 2026-12-03) https://claude.ai/artifact/JNsmH1zsC76WLtdsKHuGQs (v1 2026-12-02: fact-check of the app's script (one change: "through a trust run by his children" → "and his children decide where" — the July 14, 2026 release names the four foundations; Fortune: unclear whether shares pass through the trust), ONE ElevenLabs take (Jon, 63.6 s), 9 stations by builders A–E under Timur's new rule 20 (every main subject lit with real shadows): the calendar vault ($53,000,000 pallet, tear-off day calendar rolling to 2034; line = 62 year-blocks vs 8 lit pads), the desk (newspaper WARREN E. BUFFETT 1930–2026, the certificates, the real July 14 release verbatim with the "growing older" line underlined, the name plates SUSIE · 73 / HOWARD · 71 / PETER · 68), the boardroom (99.5% block vs one 0.5% certificate, name plates) + the three-key wall vault with its DEC 31 2034 time lock, the hourglass ($156 BILLION · 2026–2034, eight year rings, ≈ $19 BILLION tag), the archive (GIFTS 2006–2026 binders, MORE THAN $60 BILLION GIVEN) + the 1986 magazine pull quote; no people/photos; bed Me And The Devil; rendered preview per rule 21; Studio v2 2026-12-02 = the vault handle turns ONE 120° turn (2.2 turns strobed at ~70°/f — the preview sweep's BLIPs 772–782); PREVIEW RENDERED 2026-12-02 as delivered/Bankers_BuffettFortune_2026-12-03_v1.mp4 (+ .srt; 2012 f, 67.07 s, −19.8 LUFS, −4.0 dBTP) after re-rendering chunks 720 + 840 (a partial re-render left the handle's resting angle different at the 839/840 seam — ★ a changed animation's END STATE must be re-rendered in every chunk that still shows it); masters kept as out/ronald_wayne_v1a_handlestrobe.mp4 and _v1b_handleseam839.mp4; full MP4 sweep clean: flash/popscan = the 7 designed hard cuts (210 499 718 943 1137 1410 1762) and designed motion, tabflicker = the year counter flip, a caption change and the fast pan, texcheck CLEAN, 14 fresh stills vs MP4 worst tile 8.1; NOT handed in; Studio v3 2026-12-03 = rev 1 (Timur's long note: hook idea 1 THE DOMINO LINE by builder H — 2,951 banded $100 blocks dated DEC 3 · 2026 → DEC 31 · 2034, a solved chain, the gold block at the end; every scene note by builders A–E), PREVIEW RENDERED as delivered/Bankers_BuffettFortune_2026-12-03_v2.mp4 (+ .srt; 2012 f, 67.07 s, −19.8 LUFS, −4.0 dB peak); the sweep found the near blocks STANDING STILL in the MP4 while fresh stills showed them falling (★ R3F diffs props by reference: a useMemo Matrix4 mutated in place is never re-applied, so a sequential render keeps the mount-time pose — build a new matrix every render; only the fresh-stills-vs-MP4 compare catches this) — fixed, hook chunks re-rendered, first master kept as out/ronald_wayne_rev1a_nearblocks_static.mp4; final sweep: flash = the 3 hard cuts left (210 1137 1762), popscan = the 6 designed cuts + the hook's fast swing over the falling line (frames 96–143 looked at one by one), tabflicker = that swing only, texcheck CLEAN, 15 fresh stills vs MP4 worst tile 19 mid-swing (others ≤ 8.9); on Timur's word HANDED IN 2026-12-03 as FINAL (Video 8 of 15) with .srt + caption, waiting for review; his detail notes are rule 22 of the cinematic section; Studio v4 2026-12-03 = the song changed to Video 37's (Theranos) FOCUS bed on Timur's word, played from its first second at frame 0 at 1.0 (public/bed_theranos.mp3, a byte copy of V37's bed_focus.mp3), audio-only re-render (picture bit-identical, same video MD5) → delivered/Bankers_BuffettFortune_2026-12-03_v3.mp4 (+ .srt), −19.9 LUFS, −3.5 dB peak, 6-s windows within 0.3 dB of v2 except the close (−2.3 dB); on Timur's word HANDED IN 2026-12-03 as FINAL (replaces v2) with .srt + caption, waiting for review). · V42 Huang Minute (Video 9 of 15, due 2026-12-05; the FIRST film in THE BANKERS EDITORIAL REEL style) https://claude.ai/artifact/2EhyhiYeLA4uQw6Xx4EMct (2026-12-06 FINAL RENDER on Timur's word ("RENDER AND GIVE CAPTION"): delivered/Bankers_HuangMinute_2026-12-06_v18.mp4 + .srt + _caption.txt — rendered fresh from ONE bundle of the committed code (0cfab54; scratchpad/render_final22.sh, 3 chunks + a fresh wav) and BYTE-IDENTICAL to the v17 preview (same MD5 6e083c6e…, so Remotion rendered the same file twice); 1770 f, 59.0 s, 1080×1920/30, −19.2 LUFS, −2.7 dBFS peak, no clipping; full sweep: frame by frame = v17, flash.py 110 jumps + tabflicker 57 frames all matched to designed cuts/FX/text/word landings (scratchpad/flashmatch22.mjs) except 6 looked at by eye (the nv_wall tile build 257–261, the "$44" red/white colour flicker 647–657, the double negative box 940–943 — all designed), 35 fresh stills vs MP4 median mean 1.8, worst tiles 25–40 only at type edges and the moving hearing inset (scratchpad/stillsvsmp4_22.py); the .srt is v12's (same take); the caption is CAPTION.txt with the rev 22 credits; NOT submitted; 2026-12-06 Studio v38–v40 = rev 22 (editorial I.26): Timur's "the main subject is actually centered … more footage … news level footage … official … not just handheld, shaky camera, low quality footage" — every footage and photo shot framed by its subject box (`subj`: whole and centred, over a blurred fill of itself); the handheld Charbax/QCT booth clips, the 눈쟁이 vlog and hv_s retired; official, steady footage in their place: the PD Senate Banking hearing cameras (the oath with the press behind him, his name plate, the press scrum at adjournment — sh_oath, sh_seat, sh_scrum) and ZMASLO's tripod studio B-roll of the RTX card (rf_stand/box/reveal/low/end/enddark); Huang on video in 7 scenes (no licensed clip of him walking with reporters exists — the scrum is the closest); the sweep fixes: the two full-stop flashes 2 → 3 f (one picture frame had sat between two whites at 512 and 1506, already in v15/v16), rtx_die from source frame 8 (start 60 played 11 frozen frames), the "one" strobe cut onto the neutral dark card and the "hour." cables in B/W (their negatives had turned the teal pictures orange); PREVIEW as delivered/Bankers_HuangMinute_2026-12-06_v17_preview.mp4 (1770 f, 59.0 s, −19.2 LUFS, −2.7 dB peak, no clipping — v16's audio, no cue moved; 3 chunks at concurrency 1 + the wav); MP4 check against v16 (mp4check22.py): every changed run is a changed shot except the intended hearing inset on the blue "He fell out of" card, the one-frame dips are the designed strobes/flashes/GONE frame, the frozen runs the montage still and the close; NOT submitted; 2026-12-06 Studio v37 = rev 21 (editorial I.25): Timur's "a ton more sound effects … those kinds" and his attached song — 135 cues of the references' kinds (risers cut dead on 5 section cuts, swells, booms and sub hits, impact + sub drop, thumps, click and tick trains, glitches on the negatives, down-sweeps, whooshes, bed holes) at their levels, one per kind, the voice kept on top; the Artemas "i like the way you kiss me" instrumental (bed_artemas.mp3 at 0.173, its first kick on "That's"), ⚠ rights; PREVIEW as delivered/Bankers_HuangMinute_2026-12-06_v16_preview.mp4 = v15's video stream bit for bit (same MD5, so v15's MP4 checks hold) + a new audio-only render: 1770 f, 59.0 s, −19.2 LUFS, −2.7 dB peak, no clipping, in sync with the offline mix; NOT submitted; 2026-12-06 Studio v36 = rev 20 (editorial I.24; v35 was the first half of the upload): every used clip passage measured for camera shake, 12 clips stabilised by stab42.py (each passage ≤ 1.9 px, was up to 9.4), qct_rack's blue-section shot → rtx_line, v_board start 10 → 90 (the board, not the arm); the m/ files the film no longer uses removed from the artifact (256-MB cap); PREVIEW RENDERED with the Studio link as delivered/Bankers_HuangMinute_2026-12-06_v15_preview.mp4 (1770 f, 59.0 s, −19.5 LUFS, −3.8 dB peak; one bundle against a hard-linked slim public folder, 3 chunks + audio); MP4 scan: frames outside the 13 changed shots within 2 levels of v14, no frozen clip (≤ 2 still frames in a row = the stepped cadence), every dark frame / dip a designed card, flash or strobe, chunk seams clean; music options on the Song Shelf v3; NOT submitted; 2026-12-06 Studio v34 = rev 19 (editorial I.23): RULES.md M's strict numbers and seeded randomness built into r11/Main11, and the sound kit of RULES.md N — eight Openverse files (seven CC0, one CC BY credited in the caption), 37 cues each −16…−23 dB under voice + bed (sfxmix42.py), the bed switched under the counter and one 3.9-s music drop-out as the breather; PREVIEW RENDERED 2026-12-06 with the Studio link (Timur: every Studio link with a preview) as delivered/Bankers_HuangMinute_2026-12-06_v14_preview.mp4 (1770 f, 59.0 s, −19.5 LUFS, −3.8 dB peak; one-pass render crashed at f207 on low disk, rendered in 3 chunks at concurrency 1 + an audio wav, joined; MP4 scan: no stray black or frozen frame, every dark frame a designed card, the chunk seams clean); NOT submitted (the handed-in v12 is unchanged); 2026-12-06 Studio v33 = rev 18 (editorial I.22): every animation rebuilt from the frame-by-frame catalogue (`Resources/style-editorial-reel/catalogue/`): a new r11 engine (cuts on words, clips play unpushed, on-twos graphics, punch / white-box frame-grow / 3×3 tile entrances, the R1 grey-vignette type sandwich, R1 white-block typing, R4 typewriter + pre-laid slide-ins, R3 colour/opacity flicker and blur-clear slam, R5 footage-filled word, blink slam and white re-centring build, R2 rolling counter, R1 stacks and floating pictures, whole-frame negatives / next-shot pre-negatives / strobes / local negative boxes / flat white flashes / black gaps, Inter Tight + Bebas Neue, no grain, no shake/noise/whip/drop/blur cuts, bed dips before slams); one blue-duotone section ($1.26T) and one B/W section (he still holds); PREVIEW RENDERED 2026-12-06 on Timur's word ("Give me the rendered preview version.") as delivered/Bankers_HuangMinute_2026-12-06_v13_preview.mp4 (1770 f, 59.05 s, −19.5 LUFS, −3.7 dB peak; the first try died at frame 21 on low disk, re-rendered at concurrency 2 with a 256 MB OffthreadVideo cache); checked on a 26-frame MP4 contact sheet against the stills (no blank or frozen frame), the full flash/tabflicker/stills-vs-MP4 sweep NOT yet run — it runs before any hand-in; NOT submitted (the handed-in v12 is unchanged until Timur says hand in); 2026-12-06 Studio v32+ = rev 17b (editorial I.21): the subject-visibility audit — 12 of 94 shots reframed so the main subject is whole, readable and clear of the type; NOT rendered (the handed-in v12 is unchanged until Timur says render / hand in), NOT submitted; 2026-12-05 rev 17 RENDERED and HANDED IN on Timur's word ("Render and hand in.") as FINAL: delivered/Bankers_HuangMinute_2026-12-05_v12.mp4 + .srt + caption — v10's video stream copied bit for bit (same MD5; the code is v10's) with a new audio-only render (Yeat bed 0.165): 1770 f, 59.0 s, −19.5 LUFS, −3.7 dB peak, 6-s windows within 0.8 dB of v10; the caption's "Tell us in the comments" replaced by the brief's caption question (the brief bans a comment CTA); waiting for review; Studio v30–31 2026-12-05 = rev 17 (editorial I.20): Timur picked rev 12b — the v10 film restored from commit 52e2180 with the Yeat song; matches the v10 MP4 on fresh stills — NOT rendered, NOT submitted; Studio v28–29 2026-12-05 = rev 16 (editorial I.19): Timur "let's go back to the old style" — the rev 14 film (Main11) again, on the uncut voice (vo_trimmed.wav, take onsets, no holds; 1797 f) — NOT rendered, NOT submitted; Studio v27 2026-12-05 = rev 15b (editorial I.17 + I.18): R1-grammar clean motion graphics on Main15 (Inter Tight only, words rising on their spoken frames, 16 scenes, 14-f ground dissolves, the voice uncut — vo_trimmed.wav, 1797 f), transparent black/white charts, the feathered (unboxed) Huang photo and clip, the separate Dec 1 scene ($177B struck → $133 billion), no red dots, the 49 s top-10 strike without box/label/head, the $133 clip-in-letters ending — NOT rendered, NOT submitted; Studio v26 2026-12-05 = rev 12b: the $1 / $100 note / MILLION stack only on "about a million" (f53–108), not from frame 0 — RENDERED per Timur ("render but do not submit") as delivered/Bankers_HuangMinute_2026-12-05_v10.mp4 + .srt + caption (1770 f, 59.05 s, −19.4 LUFS, −3.5 dB peak); sweep: flash.py 138 jumps and tabflicker 78 frames, every one on a designed cut/FX/type landing (±2 f, matched by a script against Main11's SHOTLIST/FXLIST/TEXTLIST) except 11 tabflicker frames that are the clips' own motion (301 handheld booth clip, 671 a light sweep on the RTX card, 1541–1549 the rtx_hero fan) — looked at; fresh stills vs MP4 worst tile 12.3 in 21 frames; no frozen clip frame; NOT submitted; Studio v25 2026-12-05 = rev 12 (editorial I.14, the 8-point reference-gap pass: the $1 / $100-note / MILLION hook from frame 0, 2–3 cuts under every held figure, a real picture on every type card, no bill wallpaper, all in the blues and no € note, picture-only negatives, one caption style, the giant name over B/W cuts, floating prints) — NOT rendered, NOT submitted; Studio v24 2026-12-05 = rev 11d: the $1.26T NVIDIA HQ sign reframed — eye logo centred under the number, stairs out of frame; not rendered. 2026-12-05 PREVIEWS, not swept, NOT submitted: delivered/Bankers_HuangMinute_2026-12-05_v8_preview.mp4 (the first rev 11 render) and _v9_preview.mp4 = rev 11c (editorial I.13: the steady blue 25%, the NVIDIA HQ sign under $1.26T, the Blue Marble under "in the world"; frames 880–1509 re-rendered and spliced); Studio v22 2026-12-05 = rev 11b: the image agent's last stills filled every empty chain slot (eye_macro/macro2/macro3 irises, eye_aperture, Creation of Adam as a negative threshold, the GT200 die in blue, the safe-deposit wall); every art/overlay credit is in public/media/art/ART_SOURCES.md, SOURCES.md "Rev 11" and CAPTION.txt's "Footage, photos and art" line; NOT rendered, NOT submitted; Studio v21 2026-12-05 = rev 11 (editorial section I.12): rebuilt on a new engine (src/er/r11.tsx + Main11.tsx; Root points at Main11, the rev 1–10 Main.tsx kept as history) — real clips/photos/art or a flat blue/navy/white/red card under Inter Tight + Anton type only, no charts/panels/boxes/counters; word-synced inverts, strobes, camera flashes, black and TV-noise frames, the white-frame black-box grow, threshold B/W, whip/punch/blur/drop cuts, screened film-burn/light-leak overlays; six artistic image chains of PD/CC art and science images (time, power, eye→eclipse→black hole, fall, money/vault, space; public/media/art, scratchpad/media11.py registers them); NOT rendered, NOT submitted; Studio v19–20 2026-12-05 = rev 10 (editorial section I.11): the final check — the mistake sweep (nvidia cut, "On OCT 30"/"By DEC 1", "DID.", the orphaned stopwatch removed), the drum-counter glass hook, the FortuneReveal call-back at "still worth", two more paper lines (forbes, fell), the footage-filled GONE; RENDERED per Timur ("render after, but do not submit") as delivered/Bankers_HuangMinute_2026-12-05_v7.mp4 + .srt + caption (1770 f, 59.05 s, −19.4 LUFS, −3.5 dB peak): render A dipped white→dark→white at 1441–1443 (the ranking panel faded in after the cut; fixed, kept as out/huang_rev10a_rankdip1442.mp4); render B held the q_mgx clip for one frame at 1358 (OffthreadVideo flake, kept as out/huang_rev10b_clipdup1358.mp4); v7 = A frames 0–1441 + B frames 1442–1769 + B audio, re-encoded crf 14 yuvj420p/bt470bg (as the renders), within 1.2 levels of its sources; sweep: flash = the 12 designed cuts, tabflicker = digit rolls/clip motion/slides, stills vs MP4 = resampling only; NOT submitted; Studio v17–18 2026-12-05 = rev 9 (editorial section I.10): the MYSTERY FORTUNE hook (a redacted NET WORTH panel losing $1,000,000 a minute, $177B → $133.8B over 43,200 minutes, the name revealed on "That's Jensen Huang") and rtx_line under "Every minute", NOT rendered; Studio v14–16 2026-12-05 = rev 8 (editorial section I.9): topic footage only (RTX 5080 B-roll hook and figures, NVIDIA server racks/memory/network cards, the fireproof banknote at 0:55), hard cuts on words, two paper-line cards, the charts kept, the bottom-strip fix, NOT rendered; Studio v11 2026-12-04 = rev 7 (editorial section I.8): the NASA rotor-vortex opener, every full-frame clip ≥ 1080p (5 new NASA visualisations; the 720p person clips framed), an action in every scene after 36 s (the $1B-square grid, the crossed-out bank card, the share odometer, the floating photos, the falling price line, the fortune-chart call-back, the returning stopwatch), the Studio shipping full-quality clips, NOT rendered; Studio v10 2026-12-04 = rev 6d: the RTX dark-reveal opener, the framed whole-card ending; Studio v9 2026-12-04 = rev 6b/6c: the big centred stopwatch with only the $1,000,000 under it, the BEP press under the count, NOT rendered; Studio v8 2026-12-04 = rev 6 (editorial section I.7: the minute-clock hook, slice-it-down at 24–28 s), NOT rendered (Timur: no render until he says so); Studio v7 2026-12-04 = rev 5 (editorial section I.6: no credits, 1080p hook without Huang, big NOVEMBER 2026, FortuneBars, R5 ring scene, Computex clip at 42 s), RENDERED as delivered/Bankers_HuangMinute_2026-12-04_v6.mp4 + .srt + caption after one sweep fix (hook flash 27→28; first master kept as out/huang_rev5a_hookflash28.mp4), sweep clean (flash 13.4, stills ≤2.0, −19.4 LUFS), NOT handed in; Studio v6 2026-12-04 = rev 4, RENDERED as v5 (sweep clean: flash 13.4, stills ≤7.0, −19.4 LUFS), NOT handed in; Studio v5 2026-12-04 = rev 3, Timur's "max 2 uses per clip / no red interview / new hook" note (editorial section I.4): every clip/photo ≤ 2 uses (scratchpad/usecount42.py), the hm_* interview and the clip grid removed, Huang in his Commons photos, new PD footage (BEP presses via NARA, NASA Ames supercomputer), a new hook (press sheets + frame-grow, ledger caption with red LOST and the marker-bar $1,000,000); RENDERED as delivered/Bankers_HuangMinute_2026-12-04_v4.mp4 + .srt + caption, sweep clean (flash worst 17.6; popscan/tabflicker = grows, rolls, word landings, the marker/stamp wipes and the close fade; fresh stills vs MP4 worst tile 6.1; −19.4 LUFS / −3.5 dB peak; unchanged beats bit-identical to v3); NOT handed in; Studio v4 2026-12-04 = rev 2, Timur's "as similar as possible to R1" note (editorial section I.3): footage under every sentence, R1 23 s phrases, the 3×3 clip-grid hook, VOA money footage under the figures; RENDERED as delivered/Bankers_HuangMinute_2026-12-04_v3.mp4 + .srt + caption after one sweep fix (dark clock/133b clips; first master kept as out/huang_rev2a_darkclock_dark133b.mp4); NOT handed in; Studio v3 2026-12-04 = rev 1, Timur's notes + "relate to R1" (editorial section I): video-first rebuild with 17 clips, grow/dissolve/slide transitions only, solid tracked title words, static type, NVIDIA sign accent, detailed Form 3, Huang's face at 47 s, the "anything?" stamp, clips on their own Sequence; RENDERED as delivered/Bankers_HuangMinute_2026-12-04_v2.mp4 + .srt + caption after three sweep fixes (hm_d's source camera cut at 1422, the filing → anywhere cut at 1330 → slide, the close cut at 1680 → an 18-f fade with the last beat kept under it); earlier masters kept as out/huang_rev1a_flash1330_close1680_hmdcut1422.mp4 and out/huang_rev1b_closecut1680.mp4; NOT handed in; v1 2026-12-04: fact-check of the app's script (line 6's twist rewritten — "didn't sell a single share" is not supported by Forms 3/4 → "That money was never sitting in a bank account."; "first time since 2025" removed; "its" → "their"), ONE ElevenLabs call (2 variations, take B kept), 41 word-keyed beats on the editorial kit (`Resources/editorial-kit`) + DayGrid / PriceDrop / RankList, credited Commons photos and 2 CC BY clips (SOURCES.md), bed = V37's FOCUS; Studio built by `scratchpad/studio42.sh` (kit src()/Grain and Film audio go through aud(); photos webp ≤1440, clips re-encoded 720p for the Studio only); DRAFT RENDERED as delivered/Bankers_HuangMinute_2026-12-04_v1.mp4 + .srt + caption (1770 f, 59.0 s, −19.4 LUFS, −3.5 dB peak); ★ the second render dropped the circuit-board clip for ONE frame (1145, plain navy, flash ±29.7) — an OffthreadVideo flake, kept as out/huang_v2_clipdrop1145.mp4, rendered again; diff every new master against the last good one (only the edited beat may differ); final sweep: flash = 42 jumps all on designed cuts, popscan/tabflicker = cuts, word pops and number rolls, fresh stills vs MP4 = anti-aliasing only; NOT handed in). (There is no Video 31.) Each Studio's bundle holds that film's compiled code
  — the way to recover a lost film.
- **The Worker app numbers Bankers per contract:** "Video 2 of 15" = Video 35 (the lottery reel); "Video 3 of 15" (Bre-X, due Nov 24)
  is the next; "Video 4 of 15" = Video 37 (Theranos, due Nov 25 — moved from Nov 26 in the app). The daily 06:00 Moscow routine (CONTENT.md changelog) checks it.
  ★ **Already started? (Timur, 2026-11-25):** Timur may start the next video himself before its due date (e.g. on the 25th for a piece due the
  27th). Before building any piece, the routine checks Bankers/Videos/, log.md and the Studio list for a video in progress and compares its
  idea (PLAN.md / VO_SCRIPT.txt) with the piece's script in the app. If they match, the video is in the changes phase: the routine builds
  nothing new, regenerates no voiceover, and only reports where it stands and acts on his notes. If a match is unclear, it asks him.

## ★★★★★★★★★★ 2026-12-21 (evening) — THE DETAIL AND TEXTURE LAW FOR EVERY 3-D WORLD FILM (Timur's V47 notes; read before EVERY build)

> **Timur, 2026-12-21, on V47 preview v1:** *"I don't know why you're going back to like different styling … go back to the Warren Buffett
> video we made previously with the domino hook … That video was awesome … viral … The transitions was awesome. The visuals were really
> detailed and eye-catching. We have to really copy of that and repeat that again in our all of the next videos … Please input all of the
> rules into Claude MD, so next videos will have a lot more detail and texture in all of those spots … it is really tiring … each time you do
> this exactly same mistake."* **THE REFERENCE FOR EVERY 3-D WORLD FILM IS V41 BUFFETT FORTUNE (the domino hook, ≈ 200k views):**
> `Videos/Video 41 — Buffett Fortune/delivered/Bankers_BuffettFortune_2026-12-03_v3.mp4`. Grab 10+ frames and look at them before building.

**A. HIS CORE RULES (verbatim headings):**
1. **High realism & heavy texturing.** Every asset — walls, floors (grass, asphalt, bricks, carpet, wood), furniture, hair, devices — has
   a rich, grounded, realistic texture (PBR colour + normal + roughness, CC0 Poly Haven / ambientCG). No flat, untextured surface, no
   "AI-looking" smoothness. A plain grey wall, a flat-colour floor, a bare plate or a featureless box is a defect.
2. **Detailed environments.** No empty or placeholder background (no floating spheres, no blobs, no "some kind of house" when it should be
   a datacenter). Every scene has a complete, realistic background for its setting, readable as THAT place.
3. **Zero scene repetition.** Every scene unique; a key place at most 1–2 times.
4. **Strict voiceover alignment.** Every visual illustrates what is said at that moment. A scene the voice does not name is cut (V47:
   the house for sale under "It hit people applying for loans" — the line is about the application, so the scene opens on it).
5. **Seamless transitions.** Motivated camera moves (push into an object → come out of the matching thing in the next scene; follow a
   cable/wire/object from one place into the next). Abrupt or jarring cuts are the exception.
6. **Glitch-free continuity.** Consistent through each shot (continuous snow, solid geometry, no light-bleeding slices, no gaps, no part of
   a paper darker than the rest, no light flickering under a window).

**B. THE DETAIL CHECKLIST — every object class he has had to correct; check EACH on a scale-1 still before handback:**
- **TEXT, NEVER LINES.** NEVER grey (or orange, or any colour) bars/lines standing in for words — on paper, screens, signs, notices,
  apps, statements, letters, code. Every printed or on-screen surface carries REAL words, numbers, buttons, labels and logos laid out as
  the real document/app/sign is (headings, fields, values, fine print, page numbers). Small print may be small, but it is real text.
  (The old "generic unreadable dressing / blurred lines" allowance is WITHDRAWN.)
- **NO BLUR AS A COVER.** Never blur a document, a number or a screen to hide that it has no content. Where a value must not be a real
  person's data, print a plausible SAMPLE value (a sample claim ID, a sample score marked as an example) — sharp.
- **SCREENS AND CODE ARE SHARP AND HIGH-RES.** Screen canvases ≥ 2048 px on the long side where the camera nears; code shows real code
  (real syntax: a function, a variable, a comparison, line numbers) or real 0/1 data, never a blurry smear.
- **COMPUTERS ARE THE REAL PRODUCT, IN PROPORTION.** A laptop: the screen lid exactly as wide as the base, the keyboard deck with
  individually modelled keys with legends, a trackpad centred INSIDE the palm rest, hinge, bezel, camera dot, ports; nothing overlapping or
  sticking out. A desktop: monitor on its stand, real keyboard with legends, mouse. Nothing glowing that the real product has not (no
  three white lights on a monitor). The UI on screen is a real-looking app/website: logo, nav bar, buttons with words, cards, a real
  chart (bar or line) for a score, a real mouse cursor (the arrow pointer shape, never a triangle + circle).
- **A COMPUTER STANDS ON FURNITURE.** A monitor/laptop in a datacenter sits on a real crash-cart / workbench / desk with legs — never on a
  plate stuck to a rack. Every object rests on, hangs from or is fixed to something real.
- **HANGING THINGS HANG.** A TV/monitor wall in a datacenter or office hangs from ceiling drop rods / a truss or stands on a mount;
  lamps have housings and cables; a mailbox is screwed to the wall or on its post (no stray rings under it).
- **WINDOWS.** No blue/yellow/gold glow panes. A window has a textured frame, sill, glass with a real view (detailed trees, houses,
  street) and real light. No flickering light under/around a window.
- **ROOMS.** Walls textured (plaster, paint with roughness, panelling, brick); floors textured to the material (wood planks with grain,
  carpet with pile, tile, concrete); ceilings with fixtures; furniture with real materials (wood grain, fabric weave, leather) and detail.
- **DATACENTERS.** Racks with real server faces (bezels, drive bays, status LEDs, labels, cable management), perforated raised-floor tiles,
  overhead cable trays/ladder racks with real cable bundles, ceiling grid/lights, containment doors, signage — it must read at a glance
  as a datacenter, never as a house or a hall.
- **HOUSES AND STREETS.** Siding/brick with texture, a real panelled door with hardware, a detailed wreath, railings that connect to posts
  and steps, a mailbox with lettering on it; detailed trees (branches, leaves), detailed neighbour houses.
- **PAPER.** Letters, cheques, notices, statements look like the real thing: letterhead, address block, dates, reference numbers, tables,
  signatures, perforations, security patterns on a cheque, the amount in words and figures. Evenly lit (no half-dark sheet), no z-fight.
- **CARDS.** A credit/debit card has rounded corners (ISO radius), chip, embossed number, name, expiry, network mark — not a square.
- **PHONES.** The phone is a realistic modern phone model: the screen is INSIDE the phone body (one whole), rounded corners, bezel, camera
  island, buttons. A home screen looks like a real home screen (status bar, app icons with names, dock); a notification is a real banner
  that slides down with an app icon, title and text.
- **PROPS.** Cups, pens, books, lamps, glasses, remotes, fruit, plates, paintings (real-looking paintings in real frames, not blur
  circles), pillows, couches — each modelled with its real shape and material at close-up quality.
- **OUTDOOR SIGNS AND BUILDINGS.** A company sign is the real kind of sign (channel letters / monument sign with its materials), a
  building exterior has textured walls, real windows with interiors behind them, an intact roof, textured ground (paving, kerbs, grass).
- **STYLE BALANCE.** Realistic and detailed but still the Bankers look (blue world, warm practicals): not so photographic it leaves the
  style (V47's over-real mortgage table), not toy-like either. Glasses, lamps, etc. detailed AND in palette.

**C. THE PROCESS THAT ENFORCES IT:**
- Builders are briefed with this section verbatim; each returns a scale-1 still of every hero object and a close-up of every screen/paper.
- The integrator's still pass asks of EVERY object on screen: textured? real text (not lines)? proportional? resting on something real?
  any glow/blur/flat surface? Any "no" is fixed before a render.
- **The hook is pitched as 4–5 ideas and built only after Timur picks one** (anticipation like V41's dominoes: something visibly about to
  happen, released on the key line).

## ★ 2026-12-26 — V49 BOX OFFICE PROFIT: FINAL v4 WITH TIMUR, HAND-IN WAITS FOR NIKITA'S NEXT SLOT (cash flood hook, second 13, ticket booth, song "Superhero") (what this build added)
- **Final v4:** delivered/Bankers_BoxOfficeProfit_2026-12-26_v4.mp4 + .srt (full quality, free CPU render, every frame checked).
- Preview v3: delivered/Bankers_BoxOfficeProfit_2026-12-26_preview_v3.mp4 (low-res, free CPU render), same Studio link.
- **Paper that tears is simulated, not cut (V49 booth, after "the money glitches off and like somehow stretches").** A sheet of threads that let go one by one, pinched by a real hand; its length may change by 1–2 % at most.
  The tear shows white fibres and an uneven edge, and it has its own tearing sound, as long as the tear on screen (`scratchpad/e50_sim.ts`, `sfx53.py`).
- **Clothes, cap and cuffs carry the weights of the body under them** (`scratchpad/e50_rig.ts`): then nothing can sit beside the head or come apart at the wrist, on any frame.
- **A picture the camera flies into must be reached on the frame it was made from.** The stadium's screen shows the booth's first frame, but the camera got there one frame early, so one view showed twice: a one-frame stop
  in v1 and v2. Check every matched cut on the MP4: the change from frame to frame must run on through the cut (`e49_stadcam.ts`).
- **Hair in a close-up is never made of see-through strand cards (V49 booth: "the woman's hair are glitching").** Hard cut-outs (`alphaTest`) shimmer as soon as the camera moves, and the cast's "secretary" head picture has orange
  hair at the sides, grey-brown in front and an orange glow on ears and neck. For any head larger than about a tenth of the frame: use the model's own solid hairstyle, one hair colour (`scratchpad/e50_hair.py`), no skin glow
  on the hair (`hairOn` in `e50_people.tsx`), eyelashes blended. Check hair on 8 frames in a row, cut out and enlarged, before a preview goes out.
- **Two surfaces never lie at one height (V49 lobby: "the carved roof … it just glitches and changes").** Two gallery ceilings overlapped in a corner and fought for the same spot; a dark area hides this from every check on
  the picture. Before every preview run `scratchpad/ztest.sh` (every 20th frame drawn twice with another near plane) and `scratchpad/ztest.py`: a cluster of changed pixels = overlapping surfaces. Fix the geometry, not the picture.
- **A hand or arm that comes in between the lamp and the scene must not darken it (V49 booth: "the scene gets darker suddenly").** Only the part close to the table throws a shadow (`lowShadow`, 4 cm). Check: the
  brightness of the empty table before, during and after every hand that enters.
- **★ Hand-in standing order (Timur, 2026-12-26):** the final of V49 goes on the next open video slot of worker Nikita (Nikita Boyko, LFG Equities / Bankers) as soon as one shows in the Worker app, today or later.
- **A random counter in a scene file starts again at every build (V49 castle).** A module-level `seed` that runs on gives other windows, crowds or stones when a scene is built a second time, so two render workers can draw one
  scene differently. Reset it at the top of the build function (`d50_castle.tsx`), and look at the frames on both sides of every join between render pieces.
- **A final MP4 is converted to bt709 tv range with `accurate_rnd+full_chroma_int`** (`scratchpad/final49.sh`); without them ffmpeg darkens the whole film by about 3 levels. Compare the MP4 with the rendered pieces: under 0.5 levels.
- **The Studio stores a picture that lies in two folders once** (`studiopack49.py`): 266 → 255 MB; an artifact holds about 256 MB.
- Song: Timur picked "do 1, metro boomin" = Superhero (Instrumental); full file from him 2026-12-26, `scratchpad/songpick49/bed49.py` → `public/bed_superhero49.mp3` at 0.212 (4.3 LU under the voice), no loop.
- Studio https://claude.ai/artifact/TDDLBZJN74ZqzqEP4fSWV9 + delivered/Bankers_BoxOfficeProfit_2026-12-25_preview_v1.mp4. Timur's brief: the job ends at the
  preview; nothing goes to the Worker app; no full-quality render until he approves. Preview v1 has a free scratch voice (Kokoro am_michael).
  ★ Timur 12/25: "actually do the real voiceover as we always do … We always use the 11 labs … but do not render yet". So: the ElevenLabs voice is
  the voice of every Bankers film; after a preview's yes, make the voice, time the film to it, then WAIT for his visual changes and render ONE preview.
- **Timur's rules in that brief, standing for the next films of this kind:** preview on the GPU within the credit limit he names (15), tests and re-renders
  included, with a running total in PLAN.md; a scene table and a contact sheet of local stills BEFORE the paid render; neighbouring scenes differ in at
  least three of place, time, colour, scale, camera move, object; a film we may not picture is shown by its name in our own type and by its world, never by
  its characters, logo or lettering; every estimate names whose it is (STYLE.md V49.1–V49.7).
- **What a GPU preview costs now:** 2,075 frames at 720×1280 = 3.64 credits, a few scenes ≈ 1.4–2.1 (setup is most of it). Test the packed film here on a few
  frames first; the renderer needs the bundle's .map files; for a re-render upload only the changed bundle.js; a remote command is cut off at 60 s, so start
  long work in the background and poll; stop the box at once.
- **An overhead sign or barrier must not shade the hero as it rolls past** (the $540M reel under the studio gate: it looked like flicker). Give it
  `userData={{ noCast: true }}` (kit.tsx). List EVERY part that casts (band, rails, lamps, shades, barrier) before paying for the re-render: missing two cost
  a third session.
- **Each scene sets its fog, background and room light only on its own frames**, and every kit's selectors live in its Setup. Compare one cold still with the
  same frame in sequence before a render in chunks.
- **Round 2 (12/25–12/26), what the build taught:**
  - The hook Timur picked: THE GIANT PENNY (a coin as tall as the theater rolls at us, wobbles, holds, drops on "six days"; black; the same penny, tiny). A hook on a hero
    that returns in the last scene ties the film together.
  - **Marks that are right on a small coin are wrong on a giant one:** fingerprints on the penny read as a glitch at building size. Keep scratches, dents and wear.
  - **People are lit apart from the hero.** A floodlight behind the lens that shows the penny bleaches the faces between them: `<Walkers tone={0.5} />` (b50_walkers.tsx)
    lets one crowd take less light without touching the set.
  - **Nobody leaves the picture by vanishing.** For a crowd that is removed at a frame, list each person's last frame in view (`scratchpad/a51_exit.ts`) first.
  - **`<C48Redraw />` goes in every scene that uses the c48 cloth materials** (walkers included): without it the cloth is blank on the first frame after a cold
    start, which is the first frame of every render piece.
  - **A person needs a real body, not modelled blobs.** Use the approved cast's own clothes and recolour them; add only small things (cap, badge, piping).
  - Movement of a walk comes from captured clips driven by distance, so feet never slide (`b50_walk.ts`); clothes are simulated offline, one garment per person.
  - A stadium shows a movie on one giant screen on a truss with people on the covered pitch: real cases are listed in V49's SOURCES.md.
  - Tools: stills through a fair queue that several builders share (`scratchpad/stq.sh`, `fast.mjs`); `render49.mjs` draws in pieces and takes frame ranges, so a
    fixed scene costs only its own pieces; `scratchpad/merge49.py` takes a builder's files and refuses any file two builders changed.
- **A caption over print, popcorn or pale stone gets a soft dark band** (`dim` on `Karaoke`, frames listed in `CAP_DIM` in Main.tsx). Look at every caption over a busy picture at preview size.
- **A Studio is tested the way it is hosted (V49, 12/26).** The artifact lives in a SUBFOLDER of its host, while `remotion bundle` writes the asset folder as `/./public` (the root): every
  texture was a 404 there, unseen because our own test server put the Studio at the root. `studio49.sh` now resolves the folder from the page's address, and
  `scratchpad/studioneed49.cjs` serves the build from a subfolder and lists every failed request. The Studio builds of Video 46 S3 and Video 48 carry the old path (45 and 47 use the
  same script): fix them the same way before sending those links again. Two more limits: an artifact version holds at most 512 files, and raw data files (.bin, .hdr, .i16) are not
  served to every viewer. `scratchpad/studiopack49.py` packs those folders into JSON files with a small loader. A sound whose name is counted ("n49_env" + i) and a picture loaded with
  staticFile (`bill100.png`) must be named in the Studio script.
- **Captions are balanced and a figure never leaves its unit** ("$540 / million." is a defect): karaoke.tsx joins them with a non-breaking space;
  srt49.py does the same for the subtitles.

## ★ 2026-12-24 — V48 CHRISTMAS COST FINAL, HANDED IN (Timur: "Render and hand in")
- delivered/Bankers_ChristmasCost_2026-12-24_v5.mp4 + .srt + CAPTION.txt on the Worker app as "Video 15 of 15" (ae29cfe5, Nikita Boyko's, due
  2026-12-24), waiting for review. Song: Artemas instrumental, his pick from seven.
- **Render time to tell him:** a full-size 70 s 3-D film on the free CPU takes about 45 min (render48.mjs, 3 workers, 1.5–5.9 s/frame), plus 10 min of checks.
  A GPU saves about 20 min and costs 10–15 credits; offered with its price, he chose the free one.
- **Checking a final against the approved preview:** `scratchpad/finalcmp48.py <preview> <chunk dir>` runs per finished chunk during the render. Judge the signed
  colour shift per tile and one-frame jumps, not the plain difference: that only finds sharpness and captions one pixel higher.

## ★ 2026-12-24 — V48 CHRISTMAS COST, TIMUR'S NOTES ON PREVIEW v1 (standing rules for every 3-D film)
- **A hook needs anticipation and must be eye-catching, not only pretty.** He called the snowy-house hook "really good looking … but there's no
  anticipation". Of five pitched ideas he picked **the falling gift tower**: a thing that is visibly about to fall from frame 0, the figure on it, the
  answer sticking out from under it, released on the key line. (V41's dominoes are the same idea.)
- **★ The gift tower was refused too (Timur, 2026-12-24, on preview v2):** "we need to fully change the hook scene again, please give me ideas, it should
  be really really eyecatching and should have more anticipation". A pretty room with something swaying is not enough. A hook needs an unusual view at
  frame 0, strong movement or danger already under way, and a question the viewer must stay to see answered. Pitched and not to be repeated: snowy house,
  gift tower, racing lights, advent door, shaking present, snow globe.
- **★ His pick for rev 2: THE CRACKING ICE** (`xm_hook.tsx` + `i48_*`): the view is from under a frozen lake, the crack is already running on frame 0, the
  figure is frozen in its path, the ice bows, and on the key line it breaks. What the build taught: (1) see-through ice = draw what is behind it into a
  picture first, then bend that picture; keep the bend small and smooth, almost none over text, or letters look torn; (2) a burst of bubbles must start UNDER
  the falling ice or the plates hide it; (3) warm light on snow reads as brown earth under water: wash it off as it sinks; (4) plan the camera on paper
  (`scratchpad/i48_frame.py`: speed per frame + where the figure sits), straight lines between keys and one smoothing, never an ease per key.
  **Suspense needs steps the eye can count:** the ice gives three times on spoken words (`GIVES()` in `i48_lay.ts`), each drop larger than the last, each with
  its own bubbles, splinters and crack sound, and then it goes. One long slow sag reads as a still picture.
  **A hard cut out of a shot with its own fog, light or environment:** that shot must hand them back ON the cut frame (`on={f <= cut}`, not `cut + 1`), or the
  first frame of the next shot is dark for 1/30 s. Always look at the first frame after every cut by eye; `flash.py` only says "cut" there.
- **★ The hook stays ONE scene until its thought is finished (Timur, 2026-12-24, on preview v3):** "you can actually continue the hook scene … just make more
  accent on the gift, like drowning under the ice, and just fully delete the airfare plus 29.7% scene that just doesn't go in". So: (1) never cut away from a
  strong hook to a new place for half a sentence; (2) no object or figure from a later scene in the hook (the FLIGHT suitcase, the airport board): the picture
  shows the word being said, here THE GIFTS; (3) one hero object takes the accent: the biggest, the only one in its colour, with its own light, alone in the
  middle, nothing across it, clear of the caption. How the hero stays clear: in the solver it pushes the ice and is not pushed (dominance), a soft current
  carries slabs out of the line of sight, and `scratchpad/i48_view.sh` prints how much of it is covered, where it sits and the camera's speed, before any still.
- **Nothing overlaps wrongly at the camera's angle:** a sign never sits behind a board, a counter's boxes never sit behind a bar, a crane never crosses
  the window frame behind it. Check it in the moving shot, not in one still: move the prop, never just the camera.
- **Every object in the shot gets detail, also the background ones** (tea boxes, chairs, flour and sugar, flowers, tickets, the shelf by the shoes): printed
  labels, seams, stitching, wear, an interesting design of its own. "Weird" from him usually means a wrong shape: necks, slippers and plates of food must
  read as the real thing at first sight.
- **Food and napkins are textured and realistic,** each dish its own; no stray green lines or grass-like sprigs coming out of them.
- **A Christmas tree carries its baubles all the way up,** not only at the bottom, and is made in the film's own realistic style.
- **The light never changes at the end of a scene.** Cause of the 18 s jump: the next scene mounts 8 frames early and reset the shared room light. `Env` in
  `c48_kit.tsx` now has ONE owner; `scratchpad/jump.py`-style brightness check at every scene change.
- **Small and far things flicker when two faces nearly touch** (the green road sign, the far lorry's doors): ≥ 30 mm apart beyond 50 m; look at consecutive
  full-size frames of every sign and vehicle, the automatic sweep missed both.
- **Closing, folding and falling move like the real thing** (his suitcase note): weight, hinge, catch, settle.
- **A thing falling close to the lens at true speed pops in** (2 frames in the picture). Slow it until it is seen for ≥ 5 frames, start it outside the frame,
  bring it in over the rim (never through a wall), let soft things give and come back. Judge every drop on consecutive frames of the MP4, not on stills.
- **How a fall is made:** solve it once offline with a rigid-body engine (`scratchpad/i48_sim.mjs`, Rapier, installed outside the project; water = lift and drag
  per body), bake one pose per frame (`i48_fall.ts`, run `scratchpad/i48_bake.sh` after any layout change); it starts from the last pose AND speed before the fall.

## ★ 2026-12-23 — V48 CHRISTMAS COST: WHAT THIS BUILD ADDED (3-D World, Video 47's rules)
- **Studio v1:** https://claude.ai/artifact/1RtokRMdSBHTDwnaHKmaBo + preview v1 (low-res, CPU), 2026-12-23. Not handed in; the full-quality render waits for Timur's word.
- **Studio rev 1 (same link) + preview v2** (low-res, CPU), 2026-12-24: every note on v1 built. Not handed in, no full-quality render. The hook's +9.1% sign stays
  in front of the tower as built (Timur, 2026-12-24: "Leave sign as it is"): do not move it.
- **Uploading a Studio:** `studio48.sh` keeps only the textures the film uses and lightens them (85 MB in all); upload in two calls (code, people and fonts, then the
  textures with `base_version`). The upload tool refuses hard-linked files: attach real copies.
- **The rule list of a build lives in its PLAN.md:** "Rules carried from Video 47 / 41" + "Conflicts settled". STYLE.md V47.1–V47.7 hold the ones that
  were not written down before (Timur, 2026-12-23: "implement every rule and change from Video 47's production"; where V47 and an older rule differ, V47 wins).
- **Fonts come from disk while rendering** (`src/bnx/fontlocal.ts`, first import of `src/index.ts`; files by `scratchpad/fontfetch.cjs` in
  `public/fonts/gf`; the Studio still uses the network). ⚠ This did NOT cure the "world waits for fonts" stall: it came back once with local
  files. The cause is still unknown; Main.tsx now has two holds ("house fonts loading" / "world's first mount") so the next one names itself.
  Until then: resumable chunks in a retry loop.
- **Render in chunks that several processes share** (`scratchpad/render48.mjs <out> <workers> 124 <scale> <range>`, own `PORT0` each), and sweep every
  finished chunk (`scratchpad/sweep48.sh`) while the rest renders. A changed scene costs only its chunks.
- **Set the effects by measuring, not by feel:** `scratchpad/mix48.py` prints every cue's level under the voice. The first pass had one cue 10 dB under
  (too loud) and most 35–54 dB under (inaudible); all now 21–35 dB under.
- **Extras from the approved cast** (`a48_people.tsx`): posed offline and baked with their maps, seen only from behind, hands relaxed or on a suitcase
  bar, passed by handcheck. No FBX loading in the film.

## ★ 2026-12-22 — V47 EQUIFAX GLITCH FINAL, HANDED IN (Timur: "the music is too quiet make it louder … final high qualified render, and submit it with captions")
- Bed +4.5 dB (−18.0 LUFS film, −2.8 dBFS peak); full-size CPU render, crf 16, 2,078 frames, 69.27 s; the tilted hook figure fixed (below);
  swept clean. delivered/Bankers_EquifaxGlitch_2026-12-22_v4.mp4 + .srt + CAPTION.txt on the Worker app as "Video 14 of 15" (Nikita Boyko's, due
  2026-12-22), waiting for review. It first went to "Video 15 of 15" (Tim's) by mistake; Timur: "it should be only on vid 14 of 15". The app has no tool
  to withdraw a hand-in: **before handing in, check in my_work whose piece it is and its due date.**

## ★ 2026-12-22 — A PROP THAT FOLLOWS THE CAMERA GETS A FRESH COPY EVERY FRAME (V47 final)
- `quaternion={camera.quaternion}` (or any vector/matrix that is mutated in place) is applied only once: R3F compares props by
  reference, sees the same object and never re-applies it. In a continuous render the thing keeps its mount-time rotation while the camera
  turns; a cold still is right, so the Studio and stills hide it. V47's hook figure "4,000,000" was tilted up to frame 119 and
  snapped straight at the 119/120 chunk seam (in the v3 preview too). Pass `camera.quaternion.toArray()`. Same family as V41's Matrix4.
- **What catches it:** `scratchpad/freshcmp47.py` (cold stills vs decoded MP4 frames, 48-px tiles, limit 10: the tilt read 84–115) and
  `seamstep.py`. flash and tabflicker do not. Take the stills LATE in each scene, not at its first frames. A match with an
  earlier preview proves nothing: the preview carried the same fault.

## ★ 2026-12-22 — A COLOUR THAT FOLLOWS THE GROUND IS MIXED, NEVER SWITCHED (V46 S3 final render)
- `light > 0.5 ? a : b` on a prop makes it jump in one frame halfway through a ground change (the rail's shadow, 1363/1364: 166 → 217 levels).
  Mix it with `light` (mixHex, or interpolated rgba). `seamstep.py` caught it only because a chunk seam fell there; popscan does not see it.
- **Fast CPU final:** `V46 S3/scratchpad/render_final46.mjs` (3 workers, resumable chunks; delete a chunk to redo it). In a new cloud container set
  `REMOTION_CHROME` to the headless shell under /opt/pw-browsers and `CHROME_BIN` to `scratchpad/chrome-proxy.sh`, or Google Fonts fail.

## ★★★★★★★★★★★★★★★★★★★ 2026-12-22 (seventh note) — V46 S3: QUIETER EFFECTS, THE HEADSTONE SITS EXACTLY ON THE 1

> **Timur, 2026-12-22:** *"Turn the sound effect for falling cash notes down by 50 LUFS or 50% volume, and most sound effects down by 30%.
> … the RIP. The graveyards should be level and completely on the number 1 section. … the spacing should be correct over the number 1, not to
> the right of it. The animation itself is not bad. Make it a little bit longer. Make sure it covers the 1 completely."*

> Then: *"just basically make the audio levels for the sound effect and the song itself and the voiceover the usual audio levels that we have on
> Bankers. Check the other videos."*

1. **THE USUAL BANKERS LEVELS, IN EVERY FILM** (measured from the audio passes of V36, V41, V45; `V46 S3/scratchpad/stemlevels.py` and
   `sfxpeaks.py`):
   - **Voice** at volume 1, about −21 LUFS.
   - **Song** 4.2–4.4 LU under the voice while he speaks (711.mp3 = 0.18). V47's louder song was asked for in that film only.
   - **Effects** peak 18–26 dB under the voice's peak at the top 10 %, median 24–35 dB under, none closer than ~15 dB.
   - **Whole film** about −19.7 LUFS, peak under −2.5 dBFS.
   - V46: cash landings ×0.35, every other effect ×0.7 (`TRIM` in SfxLayer.tsx). This replaces the fifth note's louder landings.
2. **AN OBJECT PLACED ON A CELL, BOX OR NUMBER IS CENTRED ON IT, UPRIGHT, AND COVERS IT WHOLE:** no offset to one side, no spill into the next
   cell. Check it on a full-size crop. The headstone fills the 1's cell (106 × 104 in 116 × 112), mound no wider than the cell.
3. The grave's build is a little longer (up by ≈ 298, flowers by 301) and still holds to 316.

## ★★★★★★★★★★★★★★★★★★ 2026-12-22 (sixth note) — EVERY TEXT-ONLY SCENE HAS AT LEAST ONE WORD IN THE FANCY FONT

> **Timur, 2026-12-22:** *"for the [scene] around, for example, 23 seconds, and then the scene after that at around 26 seconds, I need you to
> make sure that always in these scenes where there's only on-screen text, there's at least one word that has that fancy font."*

- The fancy font is **Instrument Serif italic** (ACCENT). ALWAYS, in every film: a scene that is only on-screen text (hero line, definition
  line, question) sets at least one word in it: the word that carries the meaning, in the line's own colour, never the whole line.
- V46: *nobody* (23 s), *loan* (26 s), *honest*, *honest.*, *cash,*. Composition.tsx throws if a hero line has no accent word.
- This replaces the older "no italic accent word in a hero line" and "Here's what almost nobody understands … one colour, plain" (the one
  colour, the blue ground and no push-in stay).

## ★★★★★★★★★★★★★★★★★ 2026-12-22 (fifth note) — V46 S3: LET IT STAND, THINGS FALL WITH REAL PHYSICS, EVERY LANDING IS HEARD

> **Timur, 2026-12-22 (fifth V46 S3 note, three messages):** *"the death of um Warren Buffett [December] was way too fast. Um, the rip should
> stay up for a little bit longer, and the animation plays too long. I think the animation should finish at 316 … and then start
> transitioning. It should also be more of a out the ground sound instead of like that ding, the bell … Should be slower and just more
> smooth"*; *"for the hook scene … instead of the pile of [cash] just being there when the video starts, it should all land in stacks …
> a few at a time together. And the physics should be realistic … then it should sort of stop for a small period of time before … the other
> small stacks of [cash] land on top"*; *"make sure there's sound effects of the stacks of [cash] sort of landing on each other, and anywhere
> else where it's applicable. There should be sound effects for these kinds of visuals. You have access to … Openverse and the Epidemic
> Sound Library if you need it."*

1. **THE BUILD IS SHORT, THE HOLD IS LONG.** The picture that carries the line is finished early and then stands still (V46: the headstone
   is up by 288 and nothing moves until 316); only then does the hand-over start.
2. **A HAND-OVER AFTER A HEAVY BEAT IS ONE SLOW DISSOLVE** (`k: "calm"` in bc_flow: 34 f, the old place fades first, the next one settles in
   on one drift), with a soft whoosh, not a push or a bubble. The next scene's own beats start later so none plays under the held picture.
3. **NO BELL OR DING ON A DEATH.** The sound is the thing itself: earth breaking, stone pushing up, dirt running off (`unearth`).
4. **MONEY ARRIVES BY FALLING.** Never standing there at frame 0: whole stacks of 3–5 straps drop from above the frame in waves of two or
   three, under constant acceleration, turning slowly at a constant rate, one small dead rebound (bc_hook `fallStraps`). Frame 0 already has
   stacks in the air. Then a real pause before the next group lands (V46: down by 93, still until 163).
5. **EVERY VISIBLE LANDING HAS ITS SOUND, ON ITS FRAME** (`cash_sfx.ts`: `cashLandings` one per stack, `cashRun` for a stream): real wads of notes
   thrown down, two takes alternating plus a heavier last one, ~5 dB above the old "subtle" level so they are heard under the voice.
6. **SOUND SOURCES:** Epidemic Sound is open to us through the Higgsfield connector (`search_sound_effects`, `download_sound_effect`): Timur
   cleared it for sound effects on 2026-12-22 and a download cost 0 credits. One download is for ONE video: never copy an Epidemic
   file into another film, download it again. BigSoundBank (CC0) and Openverse as before.

## ★★★★★★★★★★★★★★★★ 2026-12-22 (fourth note) — V46 S3: BUBBLES ONLY WHERE THEY MEAN SOMETHING, ONE FIGURE STYLE, LABELS LEAVE ALONE, A CLEAN WHITE END

> **Timur, 2026-12-22 (fourth V46 S3 note):** *"scratch that circle animation … forget about that circle changing colors. Although keep that
> animation for the scene at 1026 frames up until 1054 … the same for 1,354 frames up until 1,380. Just add some sound effect for these 2
> circle animations that make it sound like something's actually happening, and add some Gaussian blur or some sort of blur around the
> corners … keep the actual font … similar for all these places. So for example, for 4.31%, just use this, don't use that rectangle, make it
> look similar to … the Berkshire cash pile and the BNSF Railroad, that type of clean minimalist style … The bottom text should be there the
> whole time … only the cash dry powder gets animated out and the bottom stays the same … at 1872 frames, remove that circle animation,
> just keep it white, and then move it up … while the text is moving up, it sort of slides … the new bankers like logo but blue."*

1. **A BUBBLE IS RARE.** A ground change is a soft cross-dissolve (~20 f, `fade: true` in GROUND_LIST) by default. A circle reveal is kept
   only where it carries the story (V46: the stack rising into royal blue, 1026–1054; the board growing out of the train's nose, 1354–1380).
2. **A KEPT BUBBLE IS DESIGNED, NOT A PLAIN WIPE** (forum recipe: Adobe Community / Creative COW iris threads, Sapphire WipeCircle, Noble
   Desktop): a soft edge that widens with the edge's speed (12 px at rest → ~80 px mid-move, fake motion blur), one mid-tint circle leading
   by 3 frames, a thin glowing ring just ahead of the edge fading out over the last third, the stage softening (≤ 2.5 px blur, −1.5 %
   scale) and recovering as it passes; no bounce, no RGB split, no multicolour rings.
3. **A BUBBLE HAS ITS SOUND:** a short riser into the edge's fastest moment, the large whoosh peaking on it, a soft low bloom as the new
   ground closes the frame, all well under the voice (no click, no ping).
4. **ONE FIGURE STYLE PER FILM.** Every figure card is the minimal board (small caps label on a thin rule drawn by a dot, clean caps name,
   the figure in the film's light figure face counting up, a fine bar): never a rounded rectangle / glass slab, never Anton drums for a rate.
5. **A LABEL LEAVES ON ITS OWN.** When a headline over an object animates out, the object's own bottom label stays (it is up from the start of
   the scene, and changes in place when its meaning changes).
6. **THE END IS WHITE:** no bubble into the brand; the question lifts away and the Bankers logo in its blue (#005DC8) slides up from the
   bottom on the glide ease and settles at the centre.

## ★★★★★★★★★★★★★★★ 2026-12-22 (third note) — V46 S3: BUBBLE GROUNDS, REAL ASSETS NOT VECTOR ART, HERO-LINE DEFINITIONS (every film in this look)

> **Timur, 2026-12-22 (third V46 S3 note):** *"you're generating a lot of vector art … the scene itself looks like it was completely … generated
> … just get a real photo of a $100 bill … use the US Treasury building … high quality … It should basically look like exactly how it does in a
> photo, but just more 3D … The color scheme from 558 frames onwards is just kind of fucked up … Sometimes not black, never black. You can make
> it white too … the change of background can be like … a bubble … for every single change of background color … Focus on every animation …
> Make sure nothing is not animated. Everything's smoothly eased in, eased out."*

1. **GROUNDS: ONE STEADY GROUND PER SECTION, EVERY CHANGE A BUBBLE.** No drifting, pulsing or side-switching light pools. The house navy
   (a calm light at the top centre), a brighter royal blue, or the white stage; never black. Each change is a circle of the new ground
   growing out of a point of the picture (the stone, the clock, the train's nose, a hero line) on the glide ease over ~24 f
   (`bc_ground.tsx`: GROUND_LIST in Composition). Captions and the watermark switch ink when the bubble's edge passes them.
2. **REAL THINGS, NOT GENERATED VECTOR ART.** Money is the real note photo; a building is its real photo cut out (V46: the US Treasury in
   Washington), set in depth (ground shadow, a slight tilt with the camera); a stock certificate is a real public-domain certificate scan;
   a train is a real locomotive photo cut out, side-on, its own lettering (never a stuck-on label). Drawn icons (person glyphs, boxes
   with a title) are replaced by clean typography (a navy pill "YOU") or the real object. A true 3-D render of a real building on Higgsfield
   needs Timur's yes first (rule 10 of 2026-12-19).
3. **A DEFINITION IS A HERO LINE, NOT A SCENE** ("A Treasury bill is a short loan to the US government"): the previous hero line recedes like
   a camera pulling back (shrinks to the centre, blurs, fades), the new line arrives in its place in depth (a little close and tilted,
   settling), holds over the blurred ground with nothing behind it, recedes the same way, and the film goes straight on.
4. **SYMMETRY IN A DIAGRAM:** the right line is the exact mirror of the left; its nodes sit level with the left ones.
5. **A FIGURE IN A DIAGRAM USES THE FILM'S FIGURE FACE** (V46: light Figtree, the $352B on the filing) — not a second display font.
6. **NO GLOW ON DRUM DIGITS:** a text-shadow inside an overflow-hidden drum window draws a box round each digit.
7. **A CLOCK/PROGRESS RING:** one dot runs the full circle and comes home; the arc is drawn behind it.
8. **A TRAVELLING OBJECT LOOKS CALM:** keep the time, shorten the distance, ease on a sine (no hard pull-away or braking), camera a little
   further out.
9. **A COMPANY OR RESULT BOARD is the reference's minimal card:** small grey caps label on a thin rule drawn by a dot, each row built in place
   (clean caps name, light figure counting up, a fine bar to scale), on white.
10. **HAND-OVERS ARE GLIDES OR BUBBLES, NEVER A SHARP CUT** (V46 245→270): the camera glides from one place to the next as one move, or the
   new ground bubbles over the last place as it fades. A filing opens at its TOP (the company), then glides down; nothing rises from below.
11. **A STONE/PROP ON A CALENDAR fits the day's cell**; the camera pushes in on the day (one glide), the page stays put.
12. **SOUND: a dirt crumble is fine and light** (high-passed, no low thump; it "sounds like a bulldozer" otherwise), well under the voice.

## ★★★★★★★★★★★★★★ 2026-12-22 (second note) — V46 S3: SMOOTH GLIDES, TRACKING CAMERA, FLOW-DIAGRAM EXPLANATIONS (every film in this look)

> **Timur, 2026-12-22, with a RIP headstone photo, two flow-diagram images (the "IN THE WALLET / 1,818 BTC" wallet flow is the primary one)
> and `ref_for_animations.mp4` ("copy only the actual animation smoothness"):** the animations were "very speedy, choppy … like it's
> dragging something behind it that's too heavy for it to carry. It should just be a very smooth fly through"; "when something is following
> something, like if the money is moving down, I want you to zoom into that money … and move the camera and track the actual thing that's
> moving"; "not just slapping a Treasury bill onto the screen … explain like … the Bitcoin wallet"; "this understand shouldn't be in this
> cursive text"; "don't make it black in the first place". References in `Videos/Video 46 — Buffett Cash S3/ref/` (timur_rip_ref.png,
> timur_flow_ref_wallet.png, timur_flow_ref_secure.png, ref_for_animations.mp4).

1. **THE GLIDE EASE, MEASURED FROM HIS REFERENCE:** a 2–3-frame ramp-up, a short cruise, a long soft landing =
   `cubic-bezier(0.15, 0, 0.3, 1)` (anim.ts `GLIDE`; `feather`/`rGlide` ARE this curve). Moves of 16–34 frames; never a hard snap,
   never a long trailing creep (the old 1.6× actioncam blend and 1.4× settle read as "dragging something heavy": now 1.15× and 1.1×).
   Check a move as a consecutive-frame strip: even, smooth spacing.
2. **THE CAMERA TRACKS WHAT MOVES.** When money (or any asset) travels, the camera zooms in on it (z ≈ 1.3–1.4) and rides with it along
   its path, then glides back out to the overview when it lands. A train on a rail, a packet down a line, a dot drawing a rule: the
   camera follows it. A soft motion trail (2–3 faint ghosts) on the moving thing, never a blur card.
3. **EXPLAIN A MECHANISM AS A FLOW DIAGRAM (the wallet reference).** Small caps title at the top ("A TREASURY BILL"), a placeholder
   icon of the thing with its real wording (a T-bill certificate: THE UNITED STATES OF AMERICA / TREASURY BILL / $10,000 / 13-WEEK),
   the key word big in Anton (SHORT LOAN), then thin light lines with coin nodes joining labelled nodes (YOU → US GOVERNMENT → 3 MONTHS
   → YOU), the figures at the side of the line (YOU PAY $9,894 / YOU GET $10,000). Lines draw out on the words and draw back in when
   the scene turns; the next scene grows out of the same place (the big stack rising where the loop was, the rate card where the stack
   was, the railway running out of the card's foot, round a bend, onto the next board) — one world, one camera, no new scene cuts.
4. **"HUNDREDS OF BILLIONS" and every "N of 10" type figure use the hook's $352B treatment:** huge pale type BEHIND the stack, in
   parallax, letters rolling in, a small Anton line above it.
5. **SYMMETRIC, EQUAL STACKS:** a row of stacks is even (same heights per row), centred on x 540, rows layered by hand so the near row
   always draws over the far one.
6. **A RATE OR FIGURE CARD IS A DESIGNED OBJECT,** not a white rectangle: a deep glass navy slab with a soft highlight, small caps title,
   the figure on odometer drums that roll to the value, the date under a rule.
7. **NO BLACK HERO GROUND, NO HERO PUSH-IN** (the "no italic accent word" part is SUPERSEDED 2026-12-22, sixth note: at least one, always). "Here's what almost nobody understands" is plain
   Figtree white on the blue ground, held still; the hand-over into the next scene is a soft fade on the same blue (no black → blue cut).
   No per-scene zoom in/out pulses; the whole film may drift only ~1.5 % over its length.
8. **A CALENDAR STAYS STILL** at one size and place (no zoom out then back in). A date that "dies" gets a real-looking headstone after his
   photo: dark grey granite, a slightly uneven arched top with chips, engraved serif "R.I.P.", daisies, a dirt mound; it RISES out of the
   ground — the page shakes, cracks, dirt bursts out, then the stone pushes up and settles — with a crumble sound (CC0) and the bell.
9. **REAL DOCUMENTS AND REAL LOGOS.** A filing is the real filing's cover page (V46: Berkshire's Q3 2026 10-Q cover, from
   berkshirehathaway.com), never a generated page; a company name is its real text-only wordmark, with no "COMPANY" label above it.
10. **A FLOATING CAPTION BAND STAYS CLEAR:** the world fades out under the top caption band (mask transparent to 235 px, opaque from
   340 px in stage pixels), so lines and labels never run through the caption.

## ★★★★★★★★★★★★★ 2026-12-22 — V46 STYLE 3 NOTES: THE CAMERA MOVES, NOT THE ASSETS (from now on, every film in this look)

> **Timur, 2026-12-22, on the V46 S3 Studio:** *"what I want you to do for the animations of the actual video from now on is instead of
> moving the actual assets on screen more, I want you to move the video with the actual camera itself. So instead of the assets moving
> down and up, I want the camera to move more down and up and the assets to be more stationary … when animating out, the camera can move
> down slowly, and then the animation can be quite abrupt and change … the smoother the animations, the better … a speed up in the
> beginning, and then very slow, subtle falling down like feathers."* Plus: a couple more colours ("that white for 9 of 10 is fine … very
> rarely, occasionally, some black, with blue text or white text, proving a big point"), a figure behind its object like the reference's
> West Virginia, a real calendar, a minimal company card like the reference's Anthropic.

1. **CAMERA-LED MOTION.** Assets sit still in their places; the CAMERA travels between them (down/up, sideways, push/pull). Things are
   built in place (a dot draws a line, a label settles) but never fly or slide across the frame to make a scene move.
2. **THE EASE IS "FAST START, FEATHER LANDING"** (★ refined in the second note above: the measured glide cubic-bezier(0.15, 0, 0.3, 1)). Every camera move and settle accelerates quickly at the start and spends most of its
   length decelerating very slowly to rest (an ease-out with a long tail, like a feather falling: e.g. 1−(1−t)^4 or an exponential-out);
   no ease-in-out with a slow start, no linear.
3. **LEAVING A SCENE:** the camera drifts down slowly through the scene's end, then the change to the next scene is ABRUPT (a hard cut or
   a very short move), not a long transition.
4. **A FIGURE BEHIND ITS OBJECT, IN PARALLAX** (the flow reference's "West Virginia", 15–19 s): the big figure (V46: $352B) is set huge,
   pale, BEHIND the hero object on its own deeper layer, partly hidden by it, and moves less than the object when the camera moves, so it
   reads as 3-D layers. A figure that changes (V46: $352B → $42M) morphs in place smoothly (no blur-out, no swap card).
5. **GROUNDS: MOSTLY BLUE, SOME WHITE, RARELY BLACK.** The blue ground stays the default; white is fine where it is (V46's 9 of 10);
   black (with blue or white type) is used rarely, only for a beat that proves a big point.
6. **A REAL CALENDAR** is a spiral wall calendar (Timur's reference image: `Videos/Video 46 — Buffett Cash S3/ref/timur_calendar_ref.png`:
   white page, ring binding with a hanger, month + year header, weekday bar with Sunday in red, Sunday dates in red, next month's dates
   greyed, a soft window shadow). A date the voice names gets something that ACTS the line (V46: a small RIP gravestone rises out of the
   "1" with a bell toll — a CC0 Openverse sound, timed to the stone's landing) and a gentle push-in on the day.
7. **A COMPANY CARD IS THE REFERENCE'S MINIMAL CARD** (the flow reference's Anthropic, 20–27 s): a small caps label on a thin rule, the
   company's mark + name in clean caps, then the figure/rows built in place on a light ground. A process is told by a line that leaves
   that card and runs down/side to the next thing (V46: BERKSHIRE HATHAWAY → a line → the September 30 filing → a line → the pile of cash).
8. **OBJECTS FACE THE CAMERA** (V46 "9 of 10 … more front facing"): an object that carries a figure is shown front-on unless the angle
   carries meaning.
9. **A REAL PERSON = A REAL, LICENSED PHOTO** (Greg Abel): from Wikimedia Commons or another source whose licence allows it, credited;
   never generated. Framed cleanly (a portrait card with his name), never a cut-out on a pedestal.

## ★★★★★★★★★★★★ 2026-12-21 (midnight) — V46 ROLLED BACK; THE TWO V46 REFERENCE SECTIONS BELOW ARE ON HOLD
Timur: "go back to the version … when I said open studio for video 46 … Don't use any reference videos, just go back to that version."
- V46 is back to commit 96e5218 (the version that was in the Studio when he said "Open the studio for video 46"); Studio QY7oP2BiXpePEMhERUiHfF shows it again.
- Do NOT apply the "clean 3-D story" or "flow" reference sections below to V46 (nor the reels ref-clean3d / ref_for_bankers) unless Timur asks again. Wait for his next notes.
- Dec 22: Timur said "Apply notes no refs": his Studio notes (modern flat calendar, 10-Q without a stand, varied side-to-side hand-overs, money without platforms, fewer 3-D objects, a big object only with meaning such as the BNSF RAILWAY lettering) are applied WITHOUT anything taken from a reference reel: the carried light-blue thread (from the reference's wire) is removed, the balance is a solid flat steel object (not the reference-style wire drawing). The calendar now builds before the push lands, so it is never a blank card.

## ★★★★★★★★★★★ 2026-12-21 (late night) — V46: THE "CLEAN 3-D STORY" REFERENCE (overrides the "flow" section below where they differ)

> **Timur, 2026-12-21, with a new reference (a Bankers private-equity reel):** *"Take more inspiration from this video, specifically …
> how clean the actual 3D is, how it tells a story, how the private equity, from 23 seconds, all of that, exactly what happens, how it's
> showed, how everything is laid out. Ignore everything from 43 seconds onwards. Only the very beginning of the video looks good. Try to
> copy something like that. Stacks of cash in the beginning can be similar to that crate. And for the forms, instead of just using one
> piece of paper, like maybe it should be in a book and it should be this clean asset that is lying on a piece of white, just abyss, like
> the void. And then the piece of paper is laid on it, and then it smoothly animates into a new scene with some sort of effect, like the
> spider web in the old reference video."*

**The reference:** `Resources/ref-clean3d/ref_clean3d.mp4` (76.3 s, 720×1280; only 0–43 s counts). Sheets: `sheet_0-43s.jpg` (2 fps),
`seg_20-32s.jpg` (4 fps), `key_frames.jpg`. What it does:
- **One clean monochrome 3-D look:** every object in ONE blue-grey clay/steel material (no other colours), soft top light, a soft contact
  shadow, on the plain navy vignette (a light pool behind the top). Toy-clean shapes with just enough detail (shelf perforations, key
  legends, awning stripes) — never cluttered, never photo-real.
- **Story objects, one idea each:** 0–9 s a steel SHELF RACK of crates/bins (the 33,575 unsold companies) with the figure as a label on
  the rack's top beam and a glass shelf with a light sweep; 10–12 s "MORE THAN DOUBLE" huge Anton over it; 12–17 s the brand's product box
  on a base, the lid opening, a small Anton tag under it (SALE AGREED … OCT 19, 2026); 17–23 s a clean 3-D bar chart on a plinth rising bar
  by bar with Anton labels; **23–31 s THE PROCESS ROW:** a long platform with labelled stations (RAISE · BUY · IMPROVE · SELL as small Anton
  words on its front edge): the PENSION FUND safe opens, cash moves out to the shop, the shop grows a floor (improved), the cash box at SELL
  fills; the camera slides sideways along the row as the voice names each step, the current label lit; 31–35 s the cash register prints SALE
  and its drawer opens full of notes; 35–43 s a coin tray filling by year columns with a 15% line.
- **Hand-overs:** blur-out of the old object + fade/rise of the next (bars → the process row), a sideways slide along one platform
  (the row), a slide-in from the side (register), never up/down cranes.
- **Captions** small, top (y ≈ 300), white Figtree; figures and labels in Anton on or under the object.

**Rules for V46 (and any later film in this look):**
1. **THE CLEAN 3-D STORY LOOK:** one monochrome blue-steel material for every object, plain navy vignette ground, soft contact shadows; a
   small Anton label on/under the object for every figure; few objects, each a clear real thing.
2. **TELL THE PROCESS ON A ROW:** an explanation with steps (V46's T-bill: you pay → three months → you get paid) is a platform with
   labelled stations; the camera slides sideways along it as each step is said, objects acting at their station.
3. **THE OPENING CASH IS A RACK OF CRATES:** the pile is a steel shelf rack of crates filled with $100 straps, its figure on the rack.
4. **FORMS ARE A BOOK ON THE WHITE VOID:** a filing is a clean bound book/binder lying on a pure white void; its page is laid onto it;
   then the scene hands over with a web-of-lines effect (thin lines spreading node to node from the page, like the old flow reference's
   network/hexagon draw) into the next scene.
5. Everything from the "flow" section below still holds unless this section says otherwise (one continuous flow, varied hand-overs,
   build in place, money without platforms — a shelf rack or crate is the container, not a display base).

## ★★★★★★★★★★ 2026-12-21 (night) — V46 STUDIO NOTES: ONE FLOWING FILM, FEWER 3-D OBJECTS (the "flow" reference)

> **Timur, 2026-12-21, on the V46 Style 3 Studio (https://claude.ai/artifact/QY7oP2BiXpePEMhERUiHfF), with a reference video:** *"For
> December 1st, use a different calendar … more modern looking. Don't make it a 3D calendar … a little more high quality. For form 10Q, it
> doesn't have to be on a 3D stand. And the transitions … are very similar … from one asset to another asset, it moves from the top down …
> up and down, up and down. It needs to really look more like one whole video is smoothly flowing instead of just the same animation
> happening again and again. Use this video as a reference for the style of type of smoothness of animations and simplicity in some
> scenes. Specifically the scene [at] 23 seconds … 41 seconds up until 47 … 1 minute 20 seconds … especially the 3D scene until 1 minute
> 40 seconds of the wire … Watch the whole video, understand it, but apply the banker's style … The hook is fine. The money … You don't need
> it to be on a platform. It can just be a stack of money … Stop using so many 3D assets if not needed. Just like the reference video. And
> if a big 3D asset is used … just like from 15 seconds up until 18, make it … have some meaning, like the text West Virginia in the
> background … some pulling point to actually have some incentive for that 3D model instead of just a random 3D model in the middle."*

**The reference:** `Resources/ref-flow-100bps/ref_flow.mp4` (116.9 s, 576×1024; sheets at 1 fps and 4-fps strips of 20–27 s, 43–49 s,
84–93 s beside it). What it does, measured on the strips:
- **Built in place, not swapped:** a dot travels and DRAWS a thin rule (20.0–20.5 s); a small caps label settles on the rule; a logo
  letter fades up, then its name; the figure counts up $0B → $45B (22.5–23.3 s); a progress bar fills and ticks; a second empty row
  appears for what is still missing. One card, assembled element by element on the words, on a plain soft-grey vignette.
- **Hand-overs by continuity, never the same move twice:** the document title slides out to the LEFT while the network line draws in from
  the right as ONE sideways travel (44.0–44.75 s); hexagon cells draw node by node, "×2" fades up inside, the camera drifts sideways along
  the chain; the bar chart's baseline becomes the timeline; the timeline's line becomes the glowing gold FIBRE, which runs on through the
  next scenes and plugs into the network switch (86–93 s) — one element carried through several sentences. Pull-backs, sideways pans,
  push-ins, a line leading the eye: each hand-over chosen for the two scenes it joins.
- **Few objects, flat-clean:** thin black lines, small uppercase labels, big light figures, simple charts; 3-D objects are rare and
  MEANINGFUL: the data-centre model has WEST VIRGINIA lettered huge behind it and a DEC 9 tag pinned on it (12–19 s); the switch with
  the fibre; a fibre cross-section. The calendar is a clean modern planner page, flat, sharp, light (102–105 s).
- **Calm motion:** eased drifts, nothing bounces, the frame always moving a little, the background a soft vignette that shifts light↔dark
  between sections with a smooth fade.

**Rules from now on (V46 first; for any Style 3 / near-2-D film):**
1. **ONE CONTINUOUS FLOW.** The film reads as one take: each scene is handed to the next by something the two share (a line that
   continues, a figure that moves and becomes the next scene's figure, a card that slides off sideways while the next draws in, a
   pull-back that reveals the next thing beside it). The hand-over moves VARY — never the same direction or the same move twice in a row,
   never a run of vertical crane up/down hand-overs. List the hand-overs in PLAN.md with their directions before building.
2. **BUILD IN PLACE.** A scene's elements arrive one by one on their words and assemble a card/diagram where they stand (dot draws the
   rule, label, figure counts, bar fills, tick) rather than whole objects dropping in from above.
3. **2-D UNLESS 3-D EARNS IT.** Calendars, documents, filings, rate boards, labels and figures are flat, sharp, modern graphic cards (no
   stands, easels, plinths, display bases, 3-D desk calendars). A 3-D object is used only where the thing itself is the point, and then
   it carries meaning in its scene: a big word/place name behind it, a date tag on it, the figure on it (e.g. BNSF's locomotive with the
   railroad's name and route behind it).
4. **MONEY IS JUST MONEY.** Stacks of $100 straps stand on their own (no platform, base, plinth or tray under them).
5. **SIMPLICITY, BANKERS LOOK.** The reference's restraint in the Bankers palette: navy/blue ground (white stage where used), white and
   light-blue lines and type, Figtree/Anton/Instrument Serif, the watermark and the BANKER$ close.

## ★★★★★★★★★ 2026-12-21 — V46 BUFFETT CASH IS REBUILT IN THE VIDEO 30–34 STYLE (that film only)

> **Timur, 2026-12-21:** *"scrap the video about Warren Buffett … Instead of that, what we're going to do for that video specifically is
> we're going to go back to the style that we had that was similar to 100 basis points. The style that videos, for example, 30 to 34 were.
> We're going to go back to that style for this video specifically. In parallel … continue working on the other video [V47] … Use agents to
> run it in parallel."* Same message: *"I approve the render of this video. The one that needs the GPU"* (V47's GPU preview, ≤ 15 credits).

- The 3-D World V46 (preview v3) is SCRAPPED: never handed in, kept in its folder as history.
- V46 is rebuilt on the **100bps Style 3 kit with the Bankers pass** (Videos 27–35: metallic blue-steel objects on navy, places with action
  cameras, own/crane/pushLight hand-overs, flares, LightBreaks, hero cards, the question as tracking text, the BANKER$ close). **Clone
  Video 35's project** (the recovered engine, `src/bnx/`); `STYLE.md` is the measured spec of that look. The approved V46 script, take and
  FACTCHECK stay. This is for V46 only: other films keep the current 3-D World rules unless Timur says otherwise.
- Built by parallel agents while V47 carries on in the main session.
- **V47 lesson (2026-12-21): a camera never dives down past a doorway header, rack end or tray into an aisle** — the header sweeps
  across the lens as a bright bar and long lines swing round (V47 datacenter 958–983). Cut in INSIDE the space, past the header.
- **★ THE LOOK IS ALMOST 2-D ON A PLAIN BLUE BACKGROUND (Timur, same day: "the almost 2D style with the plain background, with the plain
  blue background, not 3D, not fully 3D at least").** Objects, figures and cards sit front-on on a plain (flat or soft-gradient) blue ground
  with shallow depth and simple pushes/pans: no rooms, floors, skylines or camera flights through 3-D places.

## ★★★★★★★★ 2026-12-19 — HARD RULE: NO MADE-UP OBJECTS (overrides everything below where it conflicts)

> **Timur, 2026-12-19, on V45 (Video 12 of 15) after its hand-in:** *"those reference videos … they're low quality. We're looking for
> something a little bit more cinematic … the video … is not nearly completed. It is just not good. There's so many made up objects, so
> many. For example, the scene at 41 seconds. What the hell is that? There's a rocket, there's this thing on the left, there's another
> random box on the right. From now on, no made up visuals or objects. Because that just looks like AI. It looks so much like AI. To set
> that as a hard rule. There should be logical things that are relevant to the context. For example, at 49 seconds, it says a pile of
> cash. And what is there on the screen? There's a pile of cash on the screen. That's logical. That makes sense. There's a vault in the
> background. That's fine. But those weird scenes, for example, the one at 40 seconds, completely weird. One at 34 seconds, I don't even
> know what's going on. It's no made up objects. Things should appear one by one. Camera should move around, if anything. Or switch
> scenes, okay?"* Then: *"Give me the preview render once it's done."*

1. **ONLY REAL, RECOGNISABLE THINGS THAT EXIST IN THE WORLD.** Every object on screen is something a viewer names at a glance and that
   really exists in the form shown: a pile of cash, a bank vault, a stock certificate, a calendar, a trading screen, a newspaper, a
   rocket on a launch pad, a car, a building. NO invented machines, contraptions, gauges, towers, "lesson machines", carriages on
   rails, brass mechanisms, symbolic boxes or plinths that exist only as a metaphor. If you have to explain what an object is, it is
   made up — cut it. (V45's gauge tower with its carriage, the records-room chart recorder with flags, the stamp press, the platform
   scales with a rocket and a car on them, the lesson machine turning cash into certificates, the comparison-hall hoists are all of
   this kind.)
2. **THE PICTURE IS THE LITERAL THING THE VOICE SAYS.** "A pile of cash" → a pile of cash. "SpaceX started trading on the Nasdaq" →
   the Nasdaq. "He lost more than $36 billion in a single day" → that day's real kind of picture (a price screen falling, a calendar
   page on December 4). A metaphor object never stands in for the sentence.
3. **THINGS APPEAR ONE BY ONE.** A scene does not open with a cluster of props. The main object is there (or arrives), and each further
   thing arrives on its own word, one at a time.
4. **MOTION = THE CAMERA MOVING AROUND REAL THINGS, OR A SCENE SWITCH.** No mechanism "doing something" to make a scene busy. The camera
   glides around / pushes in on the real object, or the film cuts to the next real place.
5. **CINEMATIC, NOT LOW-FI.** The 8 SizedUnderstood reels are the grammar (3-D world, camera, captions) but too low quality to copy as a
   look. Aim higher: real materials, depth of field, real light, few objects done beautifully.
6. **A FIGURE STILL GOES ON A REAL CARRIER** (a screen, a newspaper, a certificate, a price board, a calendar) — never a made-up plaque
   or plate on an invented machine.
8. **★ PEOPLE: A REUSABLE CAST OF REALISTIC GENERIC HUMANS (Timur, 2026-12-19, same day, with four screenshots of game-engine-quality
   people: a bearded man in a dark-blue shirt reading a sheet at a desk, a young man in a grey knit sweater drawing, a woman in a blue-grey
   1960s dress holding out an envelope, a face close-up):** *"find a good human model, some good human models that are very, very similar
   in appearance, not overly complex, not too high quality, but basically similar to the way they are in these screenshots. That high
   quality. If you can, just create them yourself and show me the models before you implement them into the video, because we'll use these
   in several videos from now on."* So: (a) the older "no people modelled" default is lifted for this cast — generic people only, never a
   likeness of a real person (Musk, Bezos … are still never shown); (b) licence-clean models only (MIT / CC0 / CC BY, recorded), never
   AI-generated; (c) the cast lives in `Bankers/Resources/people/` (models, licences, previews, README) and is reused film to film;
   (d) **Timur sees preview renders of the models and approves them BEFORE any goes into a film.** Two more references the same day: an
   older man (~60, balding, long grey hair and beard, blue-white checked shirt, jeans) in a diner booth, and a young woman with an auburn
   bob in a 1950s white waitress uniform with red trim, cap and frilled apron, carrying pancakes. The cast covers ages, dress and roles.
   ★ **APPROVED (Timur, 2026-12-19, on `people/previews/_contact_sheet.jpg`): "those humans are okay. Just keep those models"** — banker,
   student, secretary, diner_regular, waitress, elder (Rocketbox, MIT) are the Bankers cast. Use them as they are; outfits stay as built.
9. **★★ HANDS AND FINGERS ARE ANATOMICALLY RIGHT, ON EVERY FRAME (Timur, 2026-12-19, same message: "always add strict rules and sweeps to
   ensure that the hand positioning is correct, because in most of these pictures it's very weird. It's not accurate. It's not correct.
   And the finger positioning and all that.")** The first previews had palms turned up at nothing, stiff splayed fingers, a plate balanced
   on fingertips, an envelope not actually gripped. From now on a person is not put in a film until its hands pass ALL of this:
   - **Named poses only.** Every hand uses a pose from the rig's hand-pose library (`people/rig/hands.js`): relaxed, rest-on-desk,
     rest-on-thigh, pinch-sheet (thumb in front, fingers behind the paper), hold-envelope, plate-carry (palm and fingers UNDER the plate,
     thumb on the rim), pencil tripod, cup grip, pointing, phone hold. Never the FBX's default flat hand, never a hand left unposed.
   - **Joint limits (degrees), checked numerically per bone:** finger MCP flexion 0…90 with sideways spread ≤ ±15 (index/pinky ≤ ±20),
     PIP 0…105, DIP 0…75 and ≈ 0.6–0.8 × its PIP; no hyperextension past −5 anywhere; no sideways bend at PIP/DIP; the four fingers
     curl progressively (pinky ≥ ring ≥ middle ≥ index for a relaxed hand, ±10); thumb CMC/MCP/IP within its own ranges, the thumb
     pad facing the index side, never folded through the palm. Wrist flexion −70…+70, radial/ulnar deviation −20…+30; forearm twist
     only in the forearm/twist bones, ≤ 90 from neutral either way. Elbows bend one way only, ≤ 150.
   - **Natural defaults:** a resting hand is slightly curled (no straight, splayed fingers), palm toward the body or the surface it rests
     on — never a palm turned up at the camera unless the hand is giving or receiving something on that word.
   - **Contact is real:** a hand that holds or rests on something touches it — each gripping fingertip and the thumb pad within 0–4 mm of
     the object's surface, nothing sinking in more than 2 mm, the object held where its weight sits (a plate on the palm, not on the
     fingertips; paper between thumb and fingers, not floating in front of the hand). A held object is parented to the hand bone so it
     never slides. Hands never pass through the body, clothing, furniture, each other or the held object.
   - **The sweep (`people/rig/handcheck.js`), on every frame a person is on screen, refuses the film on any violation:** joint limits,
     fingertip/thumb contact distances, penetration (hand vertices vs. other meshes), and finger-bone jumps over ~8°/f (jitter or a pop).
     Plus **hand close-up stills** — each hand cropped from a 2× still at every pose's settled frame and every 10 f through any hand
     motion — looked at by eye next to a real photo of that grip type. Any hand that reads as wrong is fixed or framed out; a hand is
     never "accepted" weird.
   - Builders who use a person return the handcheck report and the hand close-up sheet with their stills.
10. **★★ HIGGSFIELD: NOTHING STARTS WITHOUT TIMUR'S YES (Timur, 2026-12-19: "what I say here, do not start anything unless I tell
   you, only if I confirm. That's number one rule.")** No GPU rental, generation, upload or purchase on the Higgsfield connector unless
   he has confirmed that exact action and its price in this conversation. Read-only calls (prices, balance, list) are fine.
   **GPU render test, 2026-12-19 (his yes: "run a test, 36 credits test for 30 minutes"):** 1× L40S (71 credits/h), 11 min 14 s,
   **13.29 credits**. Results (V45, the same code and frames):
   - whole film, picture only, full size crf 16: **135 s on the L40S vs ≈ 3 h 16 min here (5.6 s/f) — ≈ 87× faster**;
     240 frames in 28.5 s (hook) and 28.6 s (vault/desk) vs 1,337 s here;
   - the font check (10 cold stills): 59 s vs ≈ 6 min here (≈ 6×; each still is a cold start, 4–6 s each vs 15–63 s);
   - the GPU frames match the SwiftShader ones (mean 0.4 levels, worst frame 0.8); the one visible difference is BETTER on the GPU (a
     fine-print panel at a grazing angle aliases into a zig-zag in SwiftShader and is smooth on the GPU). Never mix GPU and CPU chunks
     in one master;
   - the box has only 4 vCPU (the default); the GPU does the work. Setup on a fresh box ≈ 5 min (Node 22 .tar.gz — the image has no
     xz —, npm ci, `npx remotion browser ensure`, apt: Chrome libs + **libvulkan1 libegl1 libgl1 libgles2**, without which Chrome
     silently falls back to SwiftShader). `scratchpad/glprobe.sh` prints the WebGL renderer per GL mode: on the box `angle-egl` and
     `vulkan` give "NVIDIA L40S"; Remotion `gl: "angle-egl"` works (`scratchpad/gputest.mjs <gl> <conc> <a> <b> <out>`);
   - files move through Higgsfield media: `media_upload` gives a presigned PUT (send `Content-Type` and `If-None-Match: *`), the
     file is then readable at its cloudfront URL from here and from the box (115 MB in 4 s each way, checksum equal). Picture-only
     bundles carry no voice, song or SFX (`solo: "picture"` never mounts audio); the audio is rendered and joined here.
   - Left in his Higgsfield media from the test: v45pic.tar.gz (code + images), v45_seg0_l40s_test.mp4, v45_full_l40s_test.mp4.
   - **★ THE GPU WHOLE-FILM RENDER WAS NOT CLEAN (sweep, 2026-12-19).** The test's first 240 frames matched, but the full GPU film
     (conc 4, angle-egl) has glitches only on SOME frames, every ~5–6 f: at 1421–1496 and 1854–1931 a huge mirrored "LOST IN ONE DAY
     $36 / $38 BILLION" print flickers on the vault floor (a reflection of another room's screen), and at 584–636 / 710–800 the
     buildings' windows behind the desk monitor turn into white stripes. Cold CPU stills of the same frames (601, 1877, 1882) are
     clean, and the CPU render of 580–640 is clean → a GPU/multi-tab fault (probably the floor Reflectors' render targets or a
     texture binding shared across tabs in Chrome's one GPU process), not the film's code. So: **a GPU render is never sent
     without the full tabflicker sweep**; before the next paid GPU render, test conc 1 and the `vulkan` mode on 1421–1500 first
     (≈ 10 min, needs Timur's yes). Until then the master is rendered on the CPU here.
   - **Fix (Timur, 2026-12-19: "just correct the parts of the video that have that … flickering. And yes, you can use the GPU, just
     do not exceed like 10 credits"):** only the flickering ranges (560–636, 703–802, 1020–1030, 1415–1497, 1850–1932) were
     re-rendered on one L40S at conc 1 (`scratchpad/gpufix.mjs`) and spliced into the GPU film.
   - **★ PREVIEWS ARE LOW RESOLUTION (Timur, 2026-12-19: "from now on, whenever I ask you to send me a preview version, I want a low
     resolution version that will be faster to render and cost less credits overall").** A preview is rendered at reduced size
     (540×960, scale 0.5, or lower) — never the full 1080×1920 — on the GPU where he has approved it; full size only for a final/hand-in
     render. On the CPU the frame cost hardly drops with size, so a fast preview means the GPU.
11. **★ LOGOS ARE ALLOWED (Timur, 2026-12-19: "you're allowed to use logos").** Company logos (SpaceX, Tesla, Nasdaq, X …) may be shown
   on the real things that carry them (a building's sign, a rocket, a car, a phone screen, a ticker wall). This lifts the older "no logo
   artwork" rule. Still no likeness of a real person.
12. **★ A 3-D WORLD FILM NEEDS A STORY SCRIPT, NOT A STATISTICS SCRIPT (Timur, 2026-12-19, on V45: "it's very statistical … the style
   doesn't really match that script … This style, it's meant more for … storytelling … propose a change to this script … make it more of a
   story … make sure that the different lines … can be visualized with this 3D style").** Before building, check that every line names a
   PLACE, an OBJECT or an ACTION the world can show (a rocket lifting off, a post on a phone, a vault opening), with the figures as small
   supports printed on real carriers. A line that is only a number gets rewritten (same facts, FACTCHECK only) and the rewrite is
   proposed to Timur before the voiceover is made.
   ★ V45's story script was APPROVED (Timur, 2026-12-19: "Yeah, sure, that's fine") and built the same day (scratchpad/REBUILD47.md,
   builders T tower / D desk / L Starship pad / V vault + Tesla + HQ signs; new take take46A, 78.7 s, TOTAL 2466).
13. **★ A MAN FROM BEHIND ONLY (Timur, 2026-12-19: "You can use a man's model, just don't show his face because it doesn't really look like
   Elon Musk, any of the models that you showed me. So just maybe a camera angle from behind").** A cast member may stand in for a real
   person only when the camera never shows his face — behind or over the shoulder, never a profile, never a reflection of the face; the
   hand rules (item 9) still apply in full.
14. **★ PREVIEW ON THE GPU WITH A CREDIT CAP (same message: "in order to render that preview, I need you to use the GPU. Now, do not exceed
   15 credits for the GPU render. And tell me how long this is going to take").** He wants the low-res preview MP4 (not a Studio link),
   rendered on the Higgsfield GPU within the cap he names, and a time estimate up front. Lesson from the earlier GPU film: **render at
   concurrency 1 in each Chrome** (conc 4 tabs in one Chrome glitched); speed comes from the low resolution, not from more tabs.
   **Result (2026-12-19, V45 v4 preview):** 2466 f at 540×960 in ≈ 90 s of render on one L40S (two Chromes at conc 1, ≈ 45 s per 617 f),
   11.96 credits for the whole box session. ★ On a fresh box CHECK the setup before starting the render: `ldd chrome-headless-shell | grep
   "not found"` must print nothing, `ffmpeg -version` must work, and `nvidia-smi` must show GPU use within 20 s of the start (a render with
   Chrome at ~1400 % CPU and 0 % GPU is SwiftShader — stop it). The apt step failed silently once and cost ~6 min (≈ 7 credits).
   Never `pkill -f <pattern>` or `pgrep -f` in a remote exec whose own command line contains the pattern: it kills the exec shell.
15. **★★★ NO REPEATED SCENE — EVERY SCENE IS ITS OWN PLACE (Timur, 2026-12-19, on V45 v4: "the video is really bad compared to the
   previous ones … the Buffett fortune … was like really good … I don't think there was even like one single scene that was repeated.
   Every single scene was original … at this time the tower appears like so much times, almost like half of the video is just the
   tower. That's really bad").** A film is a chain of DIFFERENT places and hero objects, one per sentence or two (V41: cash dominoes →
   the newspaper → the certificate on the green desk → the boardroom name plates → the wall vault with three clocks → the hourglass →
   the news release → the chairs with name plates → the archive binders → the magazine quote → the year blocks → the lockers). A place
   may come back at most ONCE, and only when the voice comes back to its subject (V41's table "talking about the children again"); a
   place he likes (V45: the Nasdaq tower, the desk with the man) is used once, at most twice. Before building, the plan lists every
   window with its place and hero object; any place listed more than twice is refused.
16. **★★★ TEXTURE AND DETAIL LIKE V41 — REAL SURFACES EVERYWHERE (same message: "The 3D visuals are detailed … the textures … the wall
   textures, the textures of the chairs, the tables … implement a lot of textures, more realistic textures … every floor, will it be
   grass? … bricks? … asphalt? Make sure it's really texturized, like really similar to the real texture … Right now, the grass is just like
   green floor").** Every visible surface carries a real material: PBR maps (colour + normal + roughness) from CC0 libraries (Poly Haven,
   ambientCG — recorded in SOURCES.md) or a procedural texture as good: wood grain on desks, fabric weave on carpets and chairs, leather
   grain, brushed and scratched metal, concrete, wet asphalt with puddles, brick with mortar, grass with blades and soil, marble veins.
   No flat-coloured floor, wall or ground anywhere in a film. Hair, skin and clothes of a person read as real at the framing used.
   A background is a detailed, real place (a skyline, a beach and launch site, a street, a panelled room), never a ball, a blob or a
   plain gradient (V45 v4: "the Amazon background is just like a ball").
17. **★★ THE V41 LOOK: SOME VISUALS ON A REALLY NICE AESTHETIC BACKGROUND (same message).** Hero objects big and close in the frame,
   warm practicals (lamps, brass, wood, leather) against the blue world, real printed text you can read, the settled framing centred.
   A scene is never a wide, still shot of a far-away object (V45 v4's tower: "too zoomed in and too still. Like the house in the
   background is not actually seen" — wide enough to show its place, and the camera always moving).
18. **★★ THE TRANSITIONS COME BACK (same message: "the transitions, where did they go? … it zoomed into some visual, then it zoomed out on
   the next scene").** Between places, the V39–V41 transitions: a push into an object (a page, a screen, a model) that lands on the next
   scene's matching thing, then pulls out (match cut); a continuous glide from one subject to the next; a pull-back that reveals the
   next subject beside the first (V45: the rocket → the Tesla parked near it, ONE scene). A plain hard cut only between two settled
   framings, and never more than a few in a film.
19. **★★ EVERY VISUAL IS THE LINE ITSELF (same message: "the rocket is nice … but I don't think it actually goes to this voiceover …
   place it into some other point where it actually talks about … rockets").** A thing appears where the voice talks about it, not
   earlier as decoration (V45: the Starship only on "a rocket company"; the Tesla only on "a car company").
20. **★★ THE HOOK GRABS (same message: "A hook scene should be a hook … It should grab … make them feel like, oh, okay, what's gonna be
   coming next? … give me more ideas for the hook scene … I'm gonna choose").** Pitch 4–5 hook ideas (real objects, anticipation
   that releases on the key line) and build the one he picks; never build a hook he has not chosen.
   ★ V45 v5: Timur picked hook 1, THE ARMORED TRUCK (2026-12-19: an empty armored cash truck at a bank's loading dock, the doors opening
   on "he isn't one"; the ending returns to the same truck at dawn). The other four pitches: the tower countdown, the safe-deposit box, the
   warehouse lights going out, the split-flap board.
   ★ V45 v5 preview: Timur approved the GPU again (2026-12-19: "The preview render used the GPU, but not use more than 15 credits for the
   render.") — one L40S, low-res, ≤ 15 credits for the whole box session; check libs/ffmpeg/nvidia-smi before rendering (item 14).
7. The 2026-12-18 "MAX-OUT STANDARD" items that asked for invented showpiece mechanisms (item 2 "every scene has one showpiece
   animation … at least three mechanisms in each film that no earlier Bankers film has used") are WITHDRAWN. Eye-catching now comes
   from real objects, light, composition and camera.

## ★★★★★★★ 2026-12-18 — BACK TO THE 3-D WORLD STYLE, MAXED OUT (the current style, from Video 12 of 15 on)

> **Timur, 2026-12-18:** *"for the style we need to come back to the style we used previously. As references you can use the videos of
> Warren Buffett's children, the 1976 Apple video about Ronald Wayne, and the Ronald Read video. MAKE IT AS DETAILED AS POSSIBLE. Update all
> the rules that were made for this style at the point of the Warren Buffett video, make the video as smooth as possible, as detailed as
> possible, like actually max it out … every scene should be really eye-catching, the hook should be also really really eye-catching and
> detailed, with anticipation. And also include some awesome animation, some original, some really detailed and eye-catching, basically max
> out this video as much as possible. After making the video, give me the review render."*

**What this means.** New Bankers films are 3-D World films again. The references are OUR OWN three films — V39 Ronald Read, V40 Ronald
Wayne, V41 Buffett Fortune (their `src/w3d/` is the kit; **clone V41's project**, the latest engine). The editorial reel style (the next
section) is history for Videos 42–44: none of its grammar (fast cuts, real footage, big type over video, its SFX density) applies here.
Never a mix of the two.

### 1. THE RULES IN FORCE (the 3-D World rules as they stood after the Buffett film — conflicts already resolved)
The two sections "THE BANKERS 3-D WORLD STYLE" and "CINEMATIC 3-D WORLD: TIMUR'S STYLE PREFERENCES" below hold the full text and the
reasons. Where they disagree, the later rule won; this is the result, and it is the checklist for every build.
- **Kept from Bankers:** the 30 % watermark at the bottom of every frame and the BANKER$ close; BLUE is the main colour and the whole film
  leans into it (lights, fog, materials, grade); Figtree / Anton / Instrument Serif italic; CONTENT.md (fact-checked lines, dates never
  relative, no advice, no bias, no AI images or likenesses of real people).
- **One voice-over over one 3-D world;** frame 0 is already the hero shot; each new sentence gets a new picture within ~0.5 s; the
  payoff calls back to the opening image (a hero-object spine through the film).
- **Camera:** slow and cinematic; ONE smooth glide (smoothCam, overlapping shots, no stop-and-go, no reversals, a pull-out is never
  followed by a dive back in); always framed on a subject or moving to one; never through geometry; the whole visual stays in frame to the
  end of its scene; settled framings are centred. Checks: camjerk, camflow, camsmooth_check, raw-vs-smoothed deviation.
- **Transitions:** seamless — a push into a page / card / printed face landing on a matching paper (he likes these most), a continuous
  glide from one subject to the next, a hard cut between two settled slow framings, or a short cross-dissolve between places that look
  different. NEVER up into / down from the sky, never through a lamp, a glow or a white frame, never a flight through empty haze.
- **The distance is always closed by dense Bankers-blue fog;** never a plain background, even in the hook.
- **No floating 2-D graphics:** no leader labels, no panel counters, no big words, no photos or image cards. Places are named by their own
  signage; every figure the voice names is printed / engraved / stamped ON an object that would really carry it, BIG (cap height ≥ ~5 % of
  the frame in the settled framing), fully inside its border, landing on the spoken word.
- **Subtitles:** the original Bankers captions — each chunk whole, Figtree 400, 50 px, white, no pill, no keyword box, centred low
  (y ≈ 1500) over a soft black fade at the foot of the frame.
- **Light:** nothing unlit, nothing low quality. Every hero object: key from the upper left, a real crisp shadow-map shadow, a contact
  shadow, a rim light, real materials. Background objects get correct fake contact shadows. Lighting is constant through a camera move.
- **Detail standard (rule 22):** every object reads as the real, expensive, hand-made thing at a glance, close up; real text on every
  printed surface (no grey lines); landmark buildings as the real building; a prop that recurs is ONE shared component.
- **People:** none modelled unless Timur asks; then generic, never a likeness, no face close-ups.
- **Sound:** the song audible (~3.5 LU under the voice) at ONE volume; effects subtle (−16…−24 dB under bed + voice), each tied to a
  visible action and synced to its first and last frame; one long time-stretched whoosh per measured fast camera move; NO ping; no
  ambience beds. (From the later films, also in force: no click sounds, no "·" separators on screen, no comment CTA.)
- **Engine safety:** the world mounts after `FONTS_READY`; `texcheck.mjs` before every render; a re-posed object gets a NEW Matrix4.
- **Handback (rule 21):** every Studio link comes with a rendered preview, and the preview is swept first (every frame decoded; flash,
  popscan, tabflicker; fresh stills vs MP4; audio level and peak; every flag looked at in consecutive full frames).

### 2. ★★★ THE MAX-OUT STANDARD (new, 2026-12-18 — on top of everything above, from the FIRST build)
"Detailed" and "eye-catching" are not left to revision rounds. A film is not handed back until every line of this list is true.
1. **THE HOOK HAS ANTICIPATION.** Frame 0 is a striking, fully detailed picture in which something is visibly ABOUT to happen (a thing
   hanging by a thread, a mechanism winding up, a counter racing toward a number, a door unlocking, a load about to tip): the tension builds
   through the first sentence and RELEASES on the spoken key figure — one clear cause-and-effect the viewer waits for. It is tied to the
   story's own object (never a generic prop), set in a real detailed place (rule 22 "never a plain background"), with its own designed
   camera move (a slow pull-back or push that reveals scale). Two to three hook ideas are drafted in PLAN.md and the strongest built;
   the others are offered to Timur with the preview. History: V40's first hook was rejected as "not eye-catching … no anticipation".
2. **EVERY SCENE HAS ONE SHOWPIECE ANIMATION** — a physical mechanism doing something, solved properly and landing on the voice's key
   word (V41's hourglass and domino wave, V40's bouncing apple and balance scale, V39's vault and certificate box are the bar). Rules:
   - ORIGINAL per film: at least three mechanisms in each film that no earlier Bankers film has used (keep a list in PLAN.md);
   - physically right (rule 22 "physical things move physically"): real pivots, contacts, rebounds, settling; nothing passes through
     anything; checked numerically;
   - multi-stage: wind-up → action → follow-through / overshoot → settle, with secondary motion (a chain swings on, dust lifts, a page
     flutters, a needle quivers) — never one linear move;
   - no scene is a still life: when the showpiece rests, something small still lives (dust motes in the key beam, a pendulum, a flame,
     steam, a ticking hand, a curtain), subtle and loop-free.
3. **EVERY SCENE IS EYE-CATCHING ON ITS OWN STILL.** One saturated or lit focal object per scene (emissive engraving, a warm practical,
   polished brass, glass with real refraction/reflections) against the blue world; layered depth (a foreground element near the lens, the
   hero, a detailed background fading into fog); composition checked on the settled frame. A scene whose still looks like "boxes in
   blue fog" is a defect — rebuild it before handback.
4. **DETAIL BUDGET.** Each station's hero object is modelled to close-up quality (bevels on every edge, fasteners, seams, engraved or
   printed legends, wear) and its room to rule 22 (panelled walls, real furniture, real fixtures). Canvas print ≥ 2048 px where the
   camera gets close. Curved things are smooth (≥ 48 segments on anything the camera nears). Nothing coplanar (≥ 5 mm apart).
5. **AS SMOOTH AS POSSIBLE.** Camera: overlapping shots throughout, camjerk max ≤ 7 px/f² (V39–V41 shipped at 3.0–6.9), no stop-and-go
   dips, FAST_MOVES re-measured. Animation: every move eased (smootherstep / spring with damping), no linear ramps, no single-frame pops
   (popscan flags looked at), sub-step physics where a move is fast, the same motion in fresh stills and in the MP4.
6. **THE REVIEW RENDER.** When the build is done, a full preview MP4 is rendered, swept (rule 21) and sent to Timur with the Studio link —
   without waiting to be asked. It is a review render: it is NOT handed in or submitted until he says so.
7. **Builders are briefed with this section and rule 22 verbatim,** and each returns stills of its hero object, its showpiece on three
   frames (wind-up / action / settle) and its settled framing; the integrator rejects any station that fails items 2–4.
8. **★★★ THE SELF-REVIEW ROUND — VERSION 1 IS NEVER WHAT TIMUR SEES (Timur, 2026-12-18, same day):** *"make sure to check for every
   mistake, for any glitches that I've told you before, for any shaky movement after the first version; check the first version fully,
   and implement any specific changes needed to make the video even more detailed, eye-catching and just better. You don't have to ask me
   anything while doing everything that I asked."* So the order is: build v1 → render it → review it AS TIMUR WOULD, fully → fix and
   upgrade → render again → sweep → only then send. No questions to him on the way (decide, and list the decisions in the report). The
   review of v1 covers, scene by scene, on the rendered MP4 and on full-size stills:
   - **every glitch he has ever reported** (the list is this file): z-fighting / coplanar parts (bucket panel, office walls, toe-kick,
     lobby floor, brass parts, window frames), one-frame pops (the bag, the invoice, a check in mid-air), frozen animation in the MP4
     (memoised matrix), font-race flicker on printed straps, a handle strobing (> ~40°/f), objects sinking into a surface, things passing
     through each other, a light or shadow that changes during a move, grey panels, upside-down or unattached fixtures, text outside its
     border, small illegible figures, placeholder grey lines, a tag or prop left hanging over an empty place, world edge / white distance
     visible, a blank surface filling the frame, a clipped voice line, a too-quiet song, a ping, a loud effect;
   - **every shaky or unsmooth movement:** camjerk / camflow / camsmooth_check / fastmoves on the final camera, the raw-vs-smoothed
     deviation, reversals and in-and-outs, stop-and-go dips, whips out of close-ups, AND the animations themselves (popscan + a
     consecutive-frame strip of every showpiece: no jitter, no teleport, no linear start/stop);
   - **an upgrade list, not only a defect list:** for each scene write what would make it more detailed, more eye-catching and better
     (a richer hero object, a stronger showpiece, more depth, a better composition, a better transition), then DO the items — at least
     one real upgrade per scene and the hook's anticipation re-judged cold. Keep the list as `scratchpad/REVIEW_v1.md` in the video folder.

9. **★★★ ONLY THE FINAL VERSION'S REVIEW RENDER IS SENT (Timur, 2026-12-18, same day):** *"only provide me with the review render of the
   final final version that you will make."* Nothing intermediate goes to him: no v1, no stills, no check renders, no hook previews, no
   Studio link without its swept render. One message at the end: the swept review render of the final version (+ its Studio link, the
   script changes and the decisions made). It is still a review render — not handed in or submitted until he says so.
10. **Lessons from V45's build (2026-12-18), each a standing rule:**
   - **A render costs the same at any output size here (≈ 5 s a frame; the cost is CPU-side), and two tabs beat four.** A half- or
     0.3-scale "check render" saves nothing. For a first-version check use `scratchpad/check15.mjs` (every 2nd frame as JPEGs, 15 fps): half
     the cost, and the frames double as free consecutive-frame strips for every builder. Chunks ≥ 240 frames (each chunk pays a start-up).
   - **The self-review round runs IN PARALLEL with the v1 dump:** one upgrade builder per room, briefed with the defect list from the
     stills (`scratchpad/UPGRADE45.md` is the template), working in its mirror, stills only through a two-slot queue
     (`/home/user/mirrors45/stq.sh`, flock) so the machine is not swamped; the integrator reviews the dump as it arrives and sends each
     builder its room's extra notes.
   - **A builder's new .wav needs level-table entries (EVEN / LEN / ONSET in `src/bnx/SfxLayer.tsx`) or it plays at NaN gain** — the
     integrator checks every `cueAt` name against the tables at integration (−39 dB mean rule, ×0.71 for sustained sounds).
   - **A hero figure is never hidden by the moving hero object** (V45: the rocket hanging at $1.1T hid the middle digits of the
     `$1,000,000,000,000` plaque → the plaque was raised). Check the figure on stills at every rest position of the mover.
   - **A device that can count, counts:** a blank counter window on the hero object in the hook is a missed anticipation device (V45's
     FORTUNE drum was blank in v1).
   - **No decorative separator glyphs either** (♦ between two phrases reads like the banned "·"): a gap, a rule or two plates.
   - **A card or plate the voice dwells on gets a settled hold for the whole phrase** (V45 v1: the stamped card was whole for 20 frames of a
     62-frame line) — list every held object with its phrase's first and last frame and check the camera is settled between them.
   - **Stills and renders can die on the font gate ("world waits for fonts" not cleared after 298 s / 238 s):** the fonts come from
     fonts.gstatic.com through the proxy and the fetch sometimes stalls. It is not a code fault — the same frame renders on the next try.
     Run stills through `scratchpad/stills_retry.sh <outdir> <port> <scale> f1 f2 …` (up to 4 passes for the missing frames) and the
     final through `scratchpad/render_final45.sh` (render45.mjs is resumable per chunk; the loop re-runs it until the master exists).
     A killed still job can leave its port taken and its browser processes alive: use a fresh port, and stop the leftover browsers by pid.
   - **A tally of "1 2 3" beside a unit word reads as one number** (V45: three tiles 1 · 2 · 3 over DAYS read "123 DAYS") — count with
     the things themselves (the tiles became OCT 5 / OCT 6 / OCT 7), and a counter that belongs to one sentence clears before the next
     date lands (the tiles turn back before DECEMBER 4).
   - **The caption is checked against the MOVING hero, not only the settled frame** (V45's hook: the climbing carriage's plates passed
     behind the caption for a second) — stills every ~10 frames through a climb or a travel, caption on.
   - **A line of small print never touches a border rule** (V45's brass flags: "JULY 27" crossed by the inner border looked struck
     out): when a builder fits type into a plate, compute the last baseline against the inner border and leave ≥ 30 px.
   - **The integrator's last pass is a still of every sentence of the INTEGRATED film** (≈ 60 frames at 0.4 scale, in strips per room):
     the builders' own sheets were all clean and this pass still found the four items above.
   - **A hard cut never lands on an animation in mid-move** (V45: the cut into the day room caught the tear-off calendar's old leaf
     standing half-flipped — a white sheet for four frames, a +30-level flash in the MP4). At every hard cut, the incoming room's first
     frame is a settled picture or the START of a move; list each room's animations that straddle its window start and look at
     start + 1 … start + 6 as consecutive stills.
   - **The caption changes ON the cut.** The engine's chips follow the voice, so the old sentence's last chunk sat on the new room for
     3–4 frames. `CUT_CHIPS` in Main.tsx moves a caption boundary that falls within 8 frames after a hard cut onto the first frame of the
     new picture. ★ The new picture of a hard cut is first drawn on window start + 1 (camera dump and MP4 agree), not on start.
   - **Sweep each chunk while the render runs** (`scratchpad/sweepwatch45.sh` → `sweepchunk45.sh <a>`: decode the finished chunk, then
     flash / tabflicker / popscan on its frames plus the three before it). Chunk 0's sweep found the calendar leaf 20 minutes into a
     2 h 45 min render instead of at its end.
   - **A stopped render can still hold its port.** `pkill -f render45.mjs` did not end the old node process; the restarted wrapper then
     burnt all 12 tries in 80 s on "port 5950 … not available". Stop the wrapper first, then the node pid (`kill`, then `kill -9`),
     then its leftover `chrome-headless-shell` pids; check `pgrep -fa render45` and `ss -ltnp | grep :59` before starting again.
   - **The caption-vs-hero check covers every room's OPENING framing too, not only its settled one.** V45's December 17 room opened
     high on the date face at fov 34, and for its first 1.7 s the caption sat over the carriage's plates (the per-sentence still pass
     had looked at the settled counter framing only; the chunk's contact sheet in the render sweep caught it). For each room, stills at
     start + 1, start + 10, start + 25 and start + 50 with the caption on; fix by re-aiming or widening that opening shot, never by
     moving the caption.
   - **A container restart keeps the disk.** Background tasks die, but `out/r45` chunks, decoded sweep frames and logs survive: after a
     restart, check `pgrep`, the port and the chunk files, then simply start `render_final45.sh` and the sweep watcher again — the render
     skips every finished chunk.
   - **A fix found while the render runs waits for the render to end:** edit and verify on stills (a different port), let the running
     render finish its remaining chunks from its own bundle, then delete only the affected chunk file and run the wrapper again (it
     re-bundles the new code, renders that one chunk and rebuilds the master). Never run the Studio script while a render may re-bundle.
   - **★ A ROOM NEVER CHANGES A SHARED MATERIAL FOR THE ROOMS AFTER IT.** The records room's `useEnvFix` gave p45_props' cached
     `brass(0.28)` / `brass(0.42)` the scene's environment, so every later room's brass was brighter in a sequential render than in a
     cold one: the chunk rendered after that room showed the gauge's pedestal 17 levels brighter than the next chunk, a one-frame step at
     the 959/960 seam (and the Studio would have differed from stills). Found only by the fresh-stills-vs-MP4 compare (one frame at 15.8,
     under the limit — look at any frame that stands out from the rest, not only at refusals). Fix: the change holds only while that
     room is the picture and is undone after it and on unmount (c45_room.tsx). A builder that needs a tuned copy CLONES the shared material.
   - **`scratchpad/seamstep.py` after every chunked render:** per seam, tiles that are steady on both sides and step at the seam
     (0–5 = moving edges). flash, tabflicker and popscan do not see a small steady surface stepping.
   - **A background job here is stopped after 2 hours.** A long render is started with the longest limit and restarted when it is
     stopped (it resumes per chunk); the chunk in progress is lost, so chunks stay ≤ 240 frames.
   - **V45 Studio:** https://claude.ai/artifact/9sKaE39vm71hbk8cJi8Lq1 (v1, 2026-12-18) with the swept review render
     `delivered/Bankers_FirstTrillionaire_2026-12-18_v1_preview.mp4` (+ .srt; 2098 f, 69.93 s, 1080×1920/30, −19.6 LUFS, −4.4 dBFS
     peak, crf 16). Sweep per chunk on the decoded frames: flash CLEAN in all nine (worst 23.3 at the 1202→1203 cut); tabflicker and
     popscan flags all looked at in consecutive frames — the designed cuts and moving parts (slips, flap rows, flags, the stamp, the
     calendar flips, the gears, the floor hatch and hoists, the price tag's turn); popscan refused on its own slide canary for four
     chunks (judged on flash, tabflicker, contact sheets and strips). 25 fresh stills vs the master: worst tile 4.7. seamstep CLEAN.
     Fixed from the sweep: the calendar leaf at the day cut, captions on the cut frame, the December 17 opening framing, the shared
     brass. Accepted: the tail of "a pile of cash." passes over the pale certificate pile for ~0.7 s (readable, measured ~4.4:1);
     a faint glass highlight on the Tesla dial changes shape at 959/960 (3 tiles, 8 levels). NOT handed in — Timur's review first.
   - **★ V45 FINAL, HANDED IN (Timur, 2026-12-18: "change the song to the one used in the selbees video, then do the final qualified
     render and submit it to the workers app with the captions").** The song = Video 38's `711.mp3` (byte copy), played as V38 played
     it: one volume 0.18, started at 111.333 s (BED_START 3340) so its drop (117.375 s, measured) lands on the first hard cut (frame
     181, "On June 12,"); matched as heard to the FOCUS bed it replaces (−25.2 vs −25.1 LUFS over the film). An AUDIO-ONLY render
     (`scratchpad/audio_only.mjs`) joined to the swept picture stream, copied bit for bit (same video MD5, so the picture sweep holds):
     `delivered/Bankers_FirstTrillionaire_2026-12-18_v2.mp4` + .srt; −19.7 LUFS, −3.8 dBFS peak, no clipping, the song at lag 1 sample
     from its offline place, the MP4's audio at lag 0 from the mix. **A 3-D film's review render is already the final picture quality**
     (render45.mjs: full size, crf 16 — the setting V40's and V41's handed-in finals used), so "final render" after an audio-only
     change is the audio render + join, not a new 3-hour picture render; say so in the report. HANDED IN as FINAL on the Worker app
     ("Video 12 of 15", LFG Equities) with the .srt and the caption (no comment CTA), waiting for review. Studio v2 (same link) carries
     the song (`studio45.sh` embeds 711.mp3).

## ★★★★★★ 2026-12-03 — THE BANKERS EDITORIAL REEL STYLE (Videos 42–44; superseded 2026-12-18 by the 3-D World section above)

> **Timur, 2026-12-03:** the client asked to experiment with new styles to get more views. He sent 5 reference reels and said:
> *"examine them with great detail, and copy their style … what visuals they use, photos, videos … what background … the plus minus
> structure, where it uses specific visuals, where it uses real footage … what kind of animation … keeping the banker's logo … on the
> bottom of the videos and in the end … keeping the main color as blue. That's really, really important … probably keeping the font …
> keep the videos vertical with the same proportions as the bankers videos are right now … the new style has a main accent on basically
> real footage, transitions and some visuals … there's not going to be a mixture … all of the scenes should be in that style … the main
> rules of the banker should be kept … make it as aesthetic as possible and as eye catching as possible."* Then: *"wait for the script for
> the video number 9, and then when the script appears in the Workers app, create the next video … with the new style."*
>
> **Every scene of a film in this style is in this style. No 3-D World station, no 100bps place, no old caption, ever mixed in.** The 3-D
> World sections below stay as the history of Videos 38–41; where they conflict with this section, THIS section wins for new films
> (e.g. its slow cinematic camera, "no 2-D cards", "no photos" and low whole-chunk subtitles do NOT apply here).

**Where the evidence is:** `Resources/style-editorial-reel/REFERENCES.md` (per-reel, second-by-second breakdowns with measurements) and
`ref_R{1-5}_sheet{k}.jpg` (a frame every 0.5 s), `ref_full_sheet.jpg` (16 typical frames). The 5 reels: R1 "$600 billion" (AI/
distribution), R2 Drew Houston/Dropbox, R3 SpaceX's three failures, R4 Sam Altman fired and reinstated, R5 Jensen Huang/CUDA. 50–78 s;
the picture changes every **0.17–0.39 s** on average (scene detection, text changes included); −14 to −20 LUFS.

### A. KEPT FROM BANKERS (non-negotiable)
- **Vertical 1080×1920, 30 fps**, as every Bankers film. The references are landscape exports; we compose for the vertical frame
  (footage fills the frame with a cover crop; framed clips and cards are laid out for 9:16).
- **The logo:** the 30 % Bankers watermark, 130 px wide, centred at y ≈ 1745, on EVERY frame (white file on dark, black file on light
  cards, §2.5.4) and the **BANKER$ close** at the end (§2.4: gradient letters, `#005DC8` glow, sweep, mirror floor). No "follow" card.
- **BLUE IS THE MAIN COLOUR ("really, really important").** The references' accent is RED (red cards, red slam words, red frames) and a
  yellow highlighter. In Bankers:
  - the references' **red card → the logo blue `#005DC8`** card (white type), with a deep edge vignette to `#003470`;
  - their **black card → navy-black `#00112A`** (never pure black) with a faint blue radial lift; their **white card → `#F5F9FD`**
    paper white with a 3 % blue tint and navy ink `#001C3C`;
  - **slam words:** white on blue, blue `#005DC8` / light blue `#4D8ED9` on white/navy; the yellow highlighter → **light blue
    `#7FB4F2` marker** (navy text over it); corner dots and frame borders in light blue `#7FB4F2`;
  - **footage is graded into the blue family** (see D): cool, teal-blue shadows, blue duotones, blue-tinted B/W — never the references'
    magenta/orange looks. Warm colour survives only in small natural highlights (skin, fire, gold).
  - red only for a loss or failure word (the references' CRASHED/SHUT DOWN), never as a card colour, at most 2–3 times a film.
- **The fonts:** Figtree for captions and sentence type (the references' tight grotesk — Figtree 700–800, tracking −2 %), **Anton for
  slam words and numbers** (the references' heavy condensed caps), **Instrument Serif italic** for the occasional accent word.
- Content (CONTENT.md, §4–5): fact-checked lines, dates never relative, no advice, no bias, respectful tone ("passed away"), figures only
  from FACTCHECK.md, **no AI images or likenesses of real people**, every real photo/clip credited (on screen + SOURCES.md).
- Process: the Worker app's script is the content (never write one yourself and make it); the ElevenLabs Jon take; the glitch-check rule
  on every MP4; rule 21 (every Studio link with a swept preview); exports `<Client>_<piece>_<YYYY-MM-DD>_v<n>`; never hand in unless told.

### B. THE GRAMMAR (copied from the references)
1. **Narration-led documentary reel.** One deep, punchy narrator wall to wall (Jon, read faster and punchier than the 3-D films —
   stability lower, style higher). Where a real, licensed clip of the real person speaking exists, drop a 2–5 s **sound bite** in
   (R2 opens on one; R3/R5 cut to one mid-film), captioned like the voice.
2. **Structure:** HOOK (0–5 s: the biggest number or the most surprising claim, on picture at frame 0 — "$600 billion." / "$100 MILLION
   GONE" / "Everyone thinks … It isn't.") → the story in strict chronology, one sentence = one burst of pictures → **the turn** at
   ~60–75 % ("But here's the part nobody tells you", "Then in 2012…") → the payoff/moral line on one strong image or a slam word →
   BANKER$ close. No title card, no intro, no outro talk.
3. **Pace: the picture changes every ~0.3–0.6 s** (target average ≤ 0.5 s incl. text changes): a new clip, a new card, a new word
   size, a reframe. No shot of footage holds longer than ~1.5 s (a sound bite may hold its length); a static frame never holds over
   ~0.7 s — everything is always pushing in, drifting or building.
4. **Cuts land on words.** Every hard cut, card swap and slam word is keyed to a word onset of the take (±1 f); the cut frame is the
   word's first frame.
5. **Real footage is the backbone (≥ 50 % of the runtime).** In order of preference: footage/photos of the named person, company,
   product or place → archival B-roll of the event (launches, factories, trading floors, mints, presses) → cinematic stock of the idea
   (offices, crowds, hands, money, cities) → screen material (a document, a filing, a spreadsheet, a chart, a search result) →
   public-domain art used as metaphor (R4's Creation of Adam). Product/object hero shots as **cut-outs** floating on cards.
6. **Type is the second backbone.** Between and over the footage:
   - **sentence builds** — the words of the line appear one by one, small (Figtree 700, ~44–52 px), centred, spaced across the frame,
     sometimes with a white block cursor (R1, R2, R4);
   - **mixed scale in one line** — one word HUGE (Figtree 800 at 160–260 px, tight), its neighbours small (40–60 px) beside or above
     ("And **people** choose what", "the **revolution!**");
   - **giant pale echo** of the hero word behind it, bleeding off the frame (~8–12 % opacity, 2–3× size, slow drift);
   - **slam words** — ONE word, Anton, ~200–300 px, white on the blue card (CRASHED, IT ISN'T, WEAPONIZED), 4–12 f, often a 2-word
     pair on consecutive cards;
   - **number cards** — the figure huge in Anton ("$100 MILLION", "2012", "8 WEEKS"), rolling up when it is a quantity.
7. **Captions over footage:** small bold UPPERCASE Figtree 800, ~46 px, tracking +2 %, white with a soft shadow, centred at y ≈ 1300
   (lower middle, above the watermark), 1–4 words at a time, changing with the words (R3/R5). Over cards the sentence build replaces
   the caption (never both). Never a pill, box or bar behind a caption.

### C. THE VISUAL TOOLKIT (what each beat may be — every scene is one of these)
- **FOOTAGE FULL FRAME** — cover-cropped to 9:16, always moving (push-in 4–10 % over the shot, or a slow pan), graded (D), small
  caption on it. Landscape clips: crop to the subject, or place as a framed card (below).
- **FRAMED CLIP ON A CARD** — the clip in a 16:9 or 4:5 frame ~80–90 % W with a 6–8 px white (or light-blue) border and a soft shadow, on
  the blue / navy / white card; words of the sentence around it (R3 "Three [clip] rockets / Destroyed", R4's red frame → our blue).
- **INLINE CLIP IN A SENTENCE** — a small framed clip or photo between two words on a white card (R1 "OpenAI is [clip] now looking").
- **PHOTO BETWEEN TYPE LAYERS** — a cut-out (a $100 bill, a product, a document) sandwiched between two huge words ($600 / BILLION).
- **COLLAGE** — 3–7 photos/clip tiles floating at slight angles over a blurred background clip, building one by one (R5 "DEMANDED HE
  STOP", R2 "Boston to New York" with floating photos around the words).
- **GRID OF CLIPS** — 2×2 / 2×3 tiles of different people/places at once (R1 the CEOs).
- **LOGO / ICON CARD** — a logo or icon centred on navy with four small light-blue corner dots; logos swap per word; or logos popping
  into the four corners of a white card around the sentence (R1).
- **DOCUMENT / HEADLINE CARD** — a real document (filing, press release, letter, headline) set as a page, the key phrase **marked in
  light blue**, a slow push-in, the page's emblem blurred huge behind. Text verbatim from FACTCHECK with its source credited; ⚠ never
  imitate a news outlet's page, logo or masthead — set the real words in our own neutral document design and credit the source.
- **COUNTER OVER FOOTAGE/SCREEN** — a big rolling figure over a screen or clip (R2 "42,400" on the spreadsheet).
- **ICON TIMELINE** — a row of icons, some grey, one lit (R3's rockets 1-2-3: three grey, the fourth lit) for counts and attempts.
- **SILHOUETTE / TREATED CARD** — the subject keyed to a black silhouette on a blue card, or thresholded B/W hands/eyes (R2, R4) — only
  from footage we may use, never generated people.
- **TEXTURE BACKGROUNDS** — macro money (a slow push along a $100 bill), green-to-BLUE "matrix" digits, a ticker tape, a starfield,
  paper — behind a sentence build.

### D. LOOK AND TREATMENTS
- **Grades (one per shot, picked to keep the film blue):** "Bankers cool" (lift shadows to navy, teal-blue mids, slight desat), blue
  duotone (navy → `#7FB4F2`/white), blue-tinted B/W, high-contrast B/W, inverted/thermal in blues for one or two "weird" beats.
- **Film texture over everything:** fine animated grain (~4 %), a soft vignette, a faint chromatic fringe on the edges; cards are
  never flat colour — a subtle radial gradient + grain + a slow drift.
- **Glitch accents (sparingly, 3–6 a film, on turns):** RGB split, a 2–4 f datamosh/slice, a scan-line band, a 1–2 f flash frame.
- **Motion:** every element enters fast and settles (a 4–8 f punch-in with a small overshoot, or a fast slide with motion blur); words
  pop in with a 2–3 f scale 1.15 → 1; the camera on stills is a constant slow push; nothing ever sits fully still.

### E. TRANSITIONS
- **Mostly HARD CUTS on the word** (the references cut 2–5 times a second).
- Accents between sections (1 per 5–8 s): **whip pan** (6–8 f directional blur + slide), **zoom punch** (3–4 f scale 1.0 → 1.3 with
  blur into the next shot), **flash frame** (1–2 f white or light-blue), **text morph** (the slam word scales up through the lens
  into the next card), **glitch cut**.
- No cross-dissolves except a 4–6 f one into/out of a sound bite.

### F. SOUND
- Voice wall to wall, punchy; the bed under it at the Bankers level (~3.5 LU under the voice, audible on a phone). The song: the
  previous film's (V41 v3 = Video 37's FOCUS bed) unless Timur names one.
- **SFX are part of this style:** a short whoosh on whip pans and zoom punches, a soft impact/thud on slam words and number cards, a
  click/tick on word builds (very quiet), a riser NEVER (§2.5.3), no ping (rule 17). Each synced to its frame (rule 18), subtle
  (−16…−24 dB under voice + bed, rule 16).
  ★ SUPERSEDED FOR THIS STYLE BY I.25 (Timur, 2026-12-06): the references' kinds, risers included, through the whole film at their levels.

### G. SOURCING REAL FOOTAGE (the hard part — rules)
- **Allowed:** public-domain US-government media (NASA, the White House, the Library of Congress, the National Archives, the Bureau of
  Engraving and Printing, the SEC's own documents), Wikimedia Commons files under PD / CC0 / CC BY / CC BY-SA (credit the author and
  licence on screen in small grey type at the bottom-left of the shot and in SOURCES.md), Internet Archive items marked public domain
  or CC, public-domain art. Keep every file's page URL and licence in SOURCES.md.
- **Not allowed:** clips ripped from news broadcasts, other creators' reels, stock sites we have no licence for; any AI-generated
  image or video of a real person; working around a blocked host (pexels/pixabay/sec.gov are blocked here — use what is reachable).
- Where no licensed footage of a moment exists, build it as a card (type, document, icon timeline, counter) or with licensed generic
  footage of the idea — never invent footage of the real event.
- Sound bites only from PD / CC-licensed recordings (e.g. White House / Congress video), credited.

### H. THE ENGINE — `Resources/editorial-kit/` (built 2026-12-03; plain Remotion, no WebGL; copy it into each new video folder)
- **Built and tested:** `src/er/kit.tsx` (Card, Media/Footage with the grades cool/duo/duo2/bw/bwhard/thermal/thresh, Build with mixed
  sizes + cursor + light-blue marker, Slam, Echo, NumberCard with roll, Framed, Collage, CutOut, Grid, LogoCard, DocCard, IconRow,
  Caption, Credit, Flash, GlitchWrap, Grain, Vignette), `src/er/Film.tsx` (the BEATS runner: cut / flash / glitch / whip / punch, the
  caption layer, credits, the watermark switching to the black logo on paper cards, the BANKER$ close, voice + bed + SfxLayer),
  `src/er/Demo.tsx` (one of every beat kind on a PD NASA clip), `tools/stills.mjs`. Stills render in ~1 s a frame.
- ⚠ Pick source clips WITHOUT burned-in captions/lower thirds (NASA's KSC clips carry them) or crop them out of the frame.
- The plan it follows:
- A new composition (1080×1920, 30 fps) in the video folder's `src/er/`: `Main.tsx` (a BEATS list keyed to words: `{at: word,
  kind, src, text, grade, enter, exit}`), components `Footage` (OffthreadVideo/Img, cover crop, push/pan, grade via SVG filter),
  `Card` (blue/navy/white + grain), `Build` (word-by-word sentence, cursor), `Slam`, `Echo`, `NumberCard` (rolling), `Framed`,
  `Inline`, `Collage`, `Grid`, `LogoCard`, `DocCard` (marker highlight), `IconRow`, `Caption` (small bold caps), `Credit`,
  `Watermark`, `Close` (the BANKER$ close from the kit), transitions `Whip`, `Punch`, `Flash`, `Glitch`; `take.ts` from the Scribe
  words as before.
- Checks: tsc; a beat timeline dump (every beat's start/end, nothing over 1.5 s of unmoving footage, the average picture change);
  stills of every beat; the full MP4 sweep (flash.py will flag the designed hard cuts — list them from the BEATS table and look at
  everything else), fresh stills vs MP4, audio levels; credits present for every sourced file.

### I. ★★★★★★ REVISION RULES FROM VIDEO 42 (Timur, 2026-12-04) — R1 IS THE MODEL; THEY OVERRIDE B, D AND E ABOVE WHERE THEY DIFFER
> Timur on the first editorial film (V42 Huang Minute): *"make the transition between each photo a lot more smooth. Right now, it's just
> too fast … it's just flashing between the photos that looks really bad … without like the flashes"*; captions *"not seen because it
> kind of coincides with the background"*, *"the letters are like on each other … divide the letters"*, *"make them more vivid"*; *"the
> numbers and the caption shake a lot … scan the whole video for these kind of shakes"*. Then, with R1 attached again: *"relate more to
> this reference video, in which the transitions are smooth between the visuals of chips … instead of using so much photos, use a lot
> more videos of the topic … really thoughtfully analyse this reference, and fully implement its style, the type of footage, the
> structure of scenes, and the type of transitions … write down the rules"*.

**1. R1, measured frame by frame (`Videos/Video 42 — Huang Minute/scratchpad/` R1 sheets; 58.1 s, 1741 f):** 150 picture changes
(one every 0.39 s), 79 one-frame changes and 71 SPREAD over 3–23 f. What makes it read smooth although it is fast:
- **Moving footage, not stills.** Almost every picture is a clip whose own camera is moving (a hand sweeping over a glowing screen, a
  globe spinning, a server aisle dolly, code scrolling, a bill sliding under the lens, a sneaker turning, a phone camera orbiting).
  The cut happens INSIDE the motion, so the eye carries the movement across it. A still photo with a slow push cut to another still is
  exactly what read as "flashing between the photos".
- **The type stays put while the pictures change under it.** One small sentence sits centred (y ≈ 50 %) and builds word by word across
  3–5 clips (12.7–14.5 s "everyone's training on same data / chasing the same benchmarks"; 17.5–20 s). The anchor never jumps.
- **The frame-grow (R1's signature, 1.87 s, 13.33 s, 53.8–56.3 s):** the next shot arrives as a small FRAMED card in the middle of
  the frame (≈ 45 % wide, a thin white border, a soft shadow) over the outgoing shot and grows, eased, to fill the frame in ~15–25 f;
  or a new frame grows INSIDE the current framed clip (clip-in-clip).
- **Matched composition:** consecutive shots keep the subject in the same place (the logo centred on black with four corner dots,
  5.0–6.5 s; the headline screenshots stacked and sliding sideways, 10.4–11.7 s; the bill centred, then pushed full-frame).
- **Grids and collages build tile by tile** (2.0–2.8 s): nothing swaps the whole frame at once.
- **Big type cards are BLACK or WHITE with one sentence;** the slam word lands and then holds still.
- R1 also uses 1–2 f inverted/negative frames and white boxes — **Timur rejected flashes, so we never copy those.**

**2. THE RULES FOR EVERY EDITORIAL FILM FROM NOW ON:**
- **VIDEO FIRST.** ≥ 60 % of the footage runtime is moving video of the topic (the person speaking or at an event, the company's
  products and hardware in motion, its places, the market); photos only where no licensed clip exists (and then with a real move).
  Search Wikimedia Commons with `filetype:video` first (CC BY / CC BY-SA / PD; e.g. Charbax and Geekerwan/ZMASLO B-roll of NVIDIA
  hardware, interview clips of the person), credit each one (SOURCES.md + on screen). Pick passages where the clip's own camera moves.
- **TRANSITIONS ARE SMOOTH, NEVER A FLASH.** Film.tsx `enter`: `grow` (R1's frame-grow, 18 f, eased; the outgoing shot dims under it)
  between footage beats and into a new section; `dissolve` (12 f, eased, the outgoing shot stays opaque and keeps moving — no
  brightness dip) between a card and footage or white ↔ dark; `slide` (16 f, both pictures travel together, no blur) for a sideways
  continuation; `cut` ONLY between two cards of the same ground where the sentence carries on. **No flash frame, no glitch, no
  blur-whip, no punch, no inverted frame.** No two different photos inside 0.7 s; no hard cut between two photos at all.
- **Fewer, longer shots:** a footage shot holds ≥ ~0.7 s (≥ 20 f) and usually 1–1.5 s; merge any beat under ~15 f into its neighbour.
- **EVERY WORD ON SCREEN IS READABLE AT A GLANCE.** No pale "echo" words: the old 6–16 % opacity, −0.05em giant echo is banned. A
  title word is solid (opacity 1), Anton with **positive letter-spacing (+0.04–0.08em) so no letters touch**, fitted inside the frame
  with margin, in white / light blue `#7FB4F2` on dark or the logo blue `#005DC8` / ink on white, with a dark shadow over footage.
  Check every word on its settled frame at full size against what is behind it (a light word on a light photo is a defect).
- **NOTHING SHAKES: type never scales or drifts after it lands.** Text enters in ≤ 8 f and then holds perfectly still; only the
  pictures behind it move. A slow continuous scale on a chart, a page or a slam word re-rasterises the glyphs every frame and reads as
  a shake (V42: the PriceDrop chart's 5 % push, the DocCard's 10 % push, the Slam word's 4 % creep). Charts, documents, lists, number
  cards and slam words are static after their entrance; push the background, never the type.
- **The person is seen.** A shot of "him" shows his face/upper body (not a hand or a crowd) — crop and focus on the person.
- **A named place/thing is the accent of its shot** (V42 9 s: focus and push on the NVIDIA sign, not the building around it).
- **Documents and lists are detailed** (rule 22's paper standard applies to editorial cards too): a filing is a real form page —
  form box, title, filed date, reporting-person block, a holdings table with column heads, the key cell marked, footnote, page
  number, paper stock, fold, lifted corner, clip; a ranking is a designed ladder with the cut-off, the date and the subject's own
  card — never grey placeholder bars, never an invented name or figure.
- **★ TWO TYPE CARDS NEVER DISSOLVE INTO EACH OTHER (V42 rev 1 stills):** a cross-dissolve between two cards that both carry centred
  type laid one sentence over the other for 12 f ("about a" over "one man", DOLLARS through MINUTE). Between two type cards use `slide`
  (alternate the direction) or `cut` on the same ground; `dissolve` only where at most one side has type over its centre.
- **★★ A CLIP MUST PLAY ON ITS OWN SEQUENCE (V42 rev 1):** `OffthreadVideo` takes its time from the nearest `<Sequence>`; the BEATS are
  not Sequences, so every clip asked for the film's ABSOLUTE time — past its 3–6 s end — and showed its last frame: the "video" beats
  were frozen stills (V42 v1's chip and board clips too). The kit's `Media` now wraps the clip in `<Sequence from={g − f}>` (g = the
  composition frame, f = the shot's local frame). Check it on two stills ~20 f apart in the same shot: the picture must change.
- **Clip passages:** pick them on a contact sheet at ≥ 2 fps of the SOURCE, then check the cut file's own frames — burned-in
  subtitles ("ㅎㅎㅎㅎ"-style reaction captions in vlogs come and go), a shot change inside the passage, a foreground blur crossing the
  lens, and the event board's lettering behind a speaker all hide between sparse thumbnails. `NF` (media.ts) holds each clip's usable
  frames (★ V42 rev 1b: measure them — a mean-abs frame difference > ~25 on a 160×90 grey decode marks a camera cut; hm_d hid one at
  frame 18 and showed as a jump at 47 s; set `start` past the cut and `NF` before the next one); Main's `rate()` slows a clip slightly rather than run it past its end.
- ⚠ **Disk:** every `tools/stills.mjs` / render call leaves an ~84 MB `/tmp/remotion-webpack-bundle-*` (V42: 464 of them, 14 GB) — the
  rev 1 render died with "Page crashed!" at 993 MB free. Before a full render, `df -h` and clear the stale `/tmp/remotion-webpack-bundle-*`
  (Remotion's own temp copies, never anything under `out/`).

**3. ★★★★ REV 2 (Timur, 2026-12-04): "make this bankers video as similar as possible to [R1] … there is too much scenes with just
captions and blank background … most of the scenes have a background real footage video that is related to the topic"; "especially the
type of scene on second 23"; "the scene from second 3 to second 4, the transition of the chips".** Rules (V42 `src/er/r1.tsx`):
- **FOOTAGE UNDER EVERY SENTENCE.** A plain card (type on navy/blue/white with nothing moving behind it) is the exception: at most 1–2
  a film (V42 rev 2 keeps only the NVIDIA logo card and the white top-10 ladder). Number cards, slam words, charts, documents and
  phrases all sit OVER moving footage of the topic, darkened where the type sits (`Scrim`, a 0.6–0.75 navy overlay, or `SideShade`).
  Money lines get money footage (V42: four Voice of America damaged-dollar passages, PD); a person line gets the person; a company/chip
  line gets its hardware. A clip of something unrelated to the sentence is not "footage of the topic".
- **THE R1 23 s PHRASE (`Phrase`):** full-frame moody footage; the sentence set in the EMPTY side of the shot (left or right margin 72–80
  px, or low centre), a small Figtree 700 line (56–64 px) then ONE big Anton word under it (200–300 px, +0.06em, white or light blue
  `#7FB4F2`), sometimes a closing line at ~100 px; no box; a soft dark text shadow plus a `SideShade` gradient on that side. Words land on
  their onsets (5 f fade + 16 px rise) and then hold perfectly still; the next phrase replaces it (`out`, 5-f fade).
- **THE R1 3 s CLIP GRID (`ClipGrid`):** the hook's second sentence on a 3×3 wall of MOVING clips of the topic (8 px navy gaps), the
  tiles appearing one by one every 2 f, the sentence over it; then the centre tile (the person) grows, eased (smootherstep, 18 f), to
  the full frame and keeps playing while the sentence carries on. The grid must make its own stacking context (`isolation: isolate;
  z-index: 0`), or its tiles' z-index paints over the type drawn after it (V42: "one man" was hidden under the tiles).
- **Two beats that both carry type never dissolve into each other** — `slide` (alternate `dir`) or a `grow` whose frame covers the
  outgoing type (V42 rev 2: thing → never laid "THING." under "That money was" for 12 f; dec1, perhour, never and price now slide).
- **Burned-in source bugs are cropped off:** VOA clips are cut `crop=1920:820:0:0` (no subtitles) and framed with focus x ≤ ~45 % so
  the VOA corner bug stays outside the 9:16 crop.
- **Blocked downloads (Commons 429) are never worked around:** search the clips already on disk first (`scratchpad/v42/dl/`), cut new
  passages from them, and keep a related on-disk clip as the stand-in.

**4. ★★★★ REV 3 (Timur, 2026-12-04): "a real footage video … can be used only maximum of 2 times throughout the whole video. A maximum of 2
times, no more … find a lot more footage to diversify the content"; "don't use this one with the red because it's really low quality";
"fully change the hook scene, the caption and the background".**
- **EVERY DOWNLOADED CLIP OR PHOTO APPEARS AT MOST TWICE IN A FILM** — counting every beat, every grid/collage tile and every `start`
  offset into the same file (two keys pointing at one file count together). Aim for once; a second use only as a deliberate call-back.
  Prove it before every render: `python3 scratchpad/usecount42.py` (V42) refuses on a third use or on a banned key. A 3×3 clip grid
  spends nine uses at once — budget it, or leave it out (V42 rev 3 dropped it).
- **More sources before more reuse:** when a film runs short, cut new passages (different shots, cut-checked) from PD libraries first —
  NASA (images.nasa.gov B-roll: supercomputer aisles, cables, boards), the National Archives / BEP currency-printing film on the Internet
  Archive (presses, sheets of notes, paper rolls; crop its pillarbox), VOA, Commons CC BY B-roll.
- **V42's red interview (`hm_*`, Narendra Modi / Commons) is BANNED** — too low quality. Commons 429 and YouTube's bot sign-in check
  blocked every other licensed Huang interview video on 2026-12-04 (not worked around); Huang is shown in his credited Commons photos (each
  once, the portrait twice), until Timur supplies licensed clips.
- **A new hook means a new background AND a new caption design**, not a re-colour: V42 rev 3 = BEP sheets of notes under the press with
  the next sheet's shot frame-growing in on "lost", and a centred ledger stack (NOVEMBER 2026 tag, "one man", red LOST, "about a", the
  figure in navy Anton on a light-blue marker bar that wipes in).

**5. ★★★★ REV 4 (Timur, 2026-12-04, V42 → v5): "too much visuals of only money bills … use some background videos of either Jensen Huang
or the technology … futuristic technology … grab attention"; "more videos of Jensen Huang"; "make the video overall a bit more lighter …
the blue is just too dark"; LOST and $1M "not the red … not a rectangle border, but something more original"; "when there's a date …
a visual of the calendar … don't forget to use the background"; "if you use a video in one scene … wait for 2 more scenes in order to use it
again"; "delete the dot … throughout the whole video"; "use the font that was used in the previous bankers videos … keep the capital
letters"; R5's 44 s "9 boxes of visuals combined in one single scene".**
- **SPACING: a file used in scene i is not used again before scene i + 3** (two other scenes in between), on top of the ≤ 2 uses rule.
  `usecount42.py` checks both per beat (grid tiles and a beat's `uses: [...]` list count; the hook's clips sit outside BEATS, so the hook
  beat lists them in `uses`).
- **NO MONEY FOOTAGE AS WALLPAPER.** Bills/presses only where the line is literally about printed money (V42: the hook's press, nowhere
  else). Figures sit over footage of the TOPIC — the person, the company's hardware, data centres, and eye-catching "futuristic" PD
  simulations (NASA Ames' globe and ocean-flow visualisations) — not over cash.
- **THE PERSON ON VIDEO, NOT ONLY PHOTOS.** Public-domain US Congress hearing video is the source for a CEO who testified (V42: the
  Senate Banking Committee hearing of Dec 3, 2026 on Commons — 7 cut-checked medium shots, `sh_*`). Sample the long file every 300 s
  (ffmpeg range reads), then 12-s windows at 1 fps, `cuts.py` on each (> 35 = a camera cut), and frame the face (cover crop of 720p:
  focus-x ≈ (face_x·1280 − 202) × 0.1143 %). Keep type off the face (stack it below ~y 880). Vlog clips with burned-in subtitles stay out
  (hv_b, hv_c).
- **LIGHTER.** The kit's `cool`/`warmcool`/`bw`/`duo` grades were lifted (cool: brightness 1.1, a #2F74D0 soft-light tint at 0.32); scrims
  ≈ 0.22–0.36, side shades ≈ 0.5–0.65, the footage foot gradient 0.4, vignette 0.32. Readability comes from text shadows, not from darkening
  the whole frame.
- **THE DISPLAY FACE IS FIGTREE BLACK CAPS** (`SHOUT` = Figtree 900, uppercase, tracking ≤ 0.02em; `SHOUT_K` 0.8 scales sizes written for
  Anton; `Phrase` fits a big word inside the frame margins). Anton is no longer used in editorial films.
- **NO "·" ANYWHERE ON SCREEN** (labels, sub-lines, charts, documents): write "ON OCT 30", "FORBES, DEC 1", "Direct (D)". grep `·` in the
  video's `src/er/` before every render (comments excepted).
- **DATES GET A CALENDAR PAGE** (`CalPage`, extra.tsx): the real 2026 month (correct first weekday), two binder rings, the month band in the
  logo blue, the date ringed in blue on its word, over moving footage, still once landed.
- **FOOTAGE UNDER EVERY BEAT, NO EXCEPTIONS** — even a logo card or a ranking: the card/panel sits over a moving clip (V42: the NVIDIA sign
  over the server rows, the ranking on a paper panel over the ocean-flow simulation).
- **R5's 3×3 GRID** (`ClipGrid` + `GRID` in Main): nine DIFFERENT clips of the topic, filling tile by tile from the top-right corner
  (2 f apart), a small centred caps sentence over it, the centre tile growing to full frame on the payoff word. Budget its nine uses.
- **Hook type without red or boxes:** V42 rev 4 = LOST in white-to-light-blue Figtree Black, letters dropping in one after another; the
  figure in white, locked by four light-blue viewfinder corners that close in on it.

**6. ★★★★ REV 5 (Timur, 2026-12-04, V42 → v6). His notes, each a standing rule for every editorial film:**
- **★ EVERY RULE TIMUR GIVES GOES INTO THIS FILE, THE SAME SESSION** ("don't forget to add every single rule that I say into Claude Md"): each
  note is written here as a rule (with his words) before the work is handed back — not only the big ones.
- **NO ON-SCREEN SOURCE CREDITS** ("delete … the small caption on the bottom left corner … I don't think that's useful here like at all"). This
  overrides A, C and G above ("credited on screen"): Film.tsx no longer draws `Credit`. Every file stays recorded in SOURCES.md (page URL,
  author, licence), and the CC BY / CC BY-SA authors go in the POST CAPTION (a "Footage and photos:" line) — the licence still asks for
  attribution, the caption is where it lives now. Public-domain sources need none.
- **THE HOOK IS NOT A SHOT OF THE PERSON, AND IT IS HIGH QUALITY** ("Don't use the visual … of [Huang] himself. Use some kind of other
  entertaining visual, eye-catching, and make sure that the quality of the video is high"). The first scene ("one man lost about a $1,000,000")
  runs on eye-catching topic footage (V42: the Grace Hopper superchip by the NVIDIA sign → the dark RTX 5090 reveal grows in), never the
  person's face. `ffprobe` every hook clip: 1080p sources only (V42 dropped the 950×716 BEP press film and the 720p hearing clip). Prefer the
  highest-bitrate source of the set.
- **THE DATE TAG IN THE HOOK IS BIG AND STYLED** ("change the November 2026 caption style. Make it also larger so it grabs the attention"):
  V42 `MonthTag` — Figtree Black 94 px (was 40 px tracked caps), the month in solid white, the year as a 4 px light-blue OUTLINE, wiped in
  left to right over 8 f on its word, a short light-blue rule drawing under it, then still; it keeps ≥ ~40 px of margin to the frame edges.
- **A FIGURE THAT CHANGES BETWEEN TWO DATES GETS A BAR CHART IN THE LINE CHART'S STYLE** ("for 16 seconds … a bar chart in there in the front,
  with the same style as the line chart"; "on the second 21 … the same bar chart decreasing to $133 billion"). V42 `FortuneBars` (extra.tsx):
  PriceDrop's look (the marker-blue caps label, the dashed $ grid, light-blue ink, white value labels, the date under each bar), $0-based,
  the real figures only. The FIRST figure's scene grows its bar; the SECOND figure's scene shows the SAME chart in the SAME place and lowers
  (or raises) its bar from the old value to the new one, the difference left as a dashed outline. The headline number sits above the chart
  (NumberCard y ≈ 400, the word under it), the chart in the front, footage behind. Bars move only while they grow or fall.
- **VARY THE PERSON'S FOOTAGE** ("for the 42 sec at he still holds use some kind of other video of Huang"): not every person shot from the
  same source/setting (V42 had five hearing clips in a row of person beats) — mix the sources (the Computex floor clip `hv_a`, at a different
  passage, at 42 s). Check a vlog clip's whole passage for burned-in subtitles (hv_a's first frames carry "젠슨~"; start ≥ 40).
- **★ R5's 22 s RING SCENE (`RingScene`, V42 on "The whole company lost around …")** ("one main … video on the background and blurred, and then
  there's 7 videos appearing in the front in the circle … analyze how it works, and also implement"). Measured on R5 at 24 fps (22.2–23.6 s,
  "SHAREHOLDERS / DEMANDED HE STOP", ≈ 1.4 s): a full-frame talking clip, heavily BLURRED and a little darkened, keeps playing behind and swaps
  to a second blurred clip halfway while the tiles stay; SEVEN small flat 16:9 tiles (~1/3 of the frame wide, no border, no tilt) arrive one
  at a time every 3–4 f in a loose RING around the centre — top-left, left, top-right, bottom-left, right, top-centre, bottom-centre —
  overlapping a little, the subject showing through the middle; the small caps caption runs low over it all; it leaves on a cut. Ours: blur
  26 px + brightness 0.82 on the background (the person, here Huang at the hearing sh_f → sh_e), tiles 440×248 with a soft shadow, each
  popping in over 4 f (scale 0.86 → 1 + fade) and then still — R5's one-frame WHITE boxes are flashes, never copied. Use it on a
  collective noun (shareholders, the whole company, everyone); the tiles show that collective. Nine uses at once (2 backgrounds + 7 tiles):
  budget them in usecount (the beat's `uses`).
- **★★★ NO RENDER UNTIL TIMUR SAYS SO (2026-12-04: "Please also do not render anymore before I tell you to do so.").** No MP4 — full, partial
  or preview — until he says "render". This suspends rule 21's automatic rendered preview with every Studio link: changes go back as the
  updated Studio + fresh stills only. When he does say render, the full MP4 sweep still applies.
  ★★★★ **LIFTED FOR PREVIEWS (Timur, 2026-12-06: "from now on, just give me the preview render every time you give me the studio link.
  Preview render is the better alternative.")**: EVERY Studio link goes back WITH a preview render of the same version
  (`delivered/<Client>_<piece>_<date>_v<n>_preview.mp4`, full film, MP4 frames checked), in the same message. A preview is never handed in or
  submitted; a final/hand-in render still waits for his word.
- ⚠ **(rev 5 sweep) A FRAME-GROW OF A DARK CARD OVER A BRIGHT CLIP FLASHES.** The hook's dark RTX card appeared at full opacity over the
  bright superchip with its 35 % wash: a −32-level one-frame jump (27→28; the master is kept as out/huang_rev5a_hookflash28.mp4). The card
  and the wash now fade in LINEARLY over 10 f (a front-loaded `ramp` still dropped −22 in one frame); measure the mean step on fresh stills
  (≤ ~5 levels a frame) before the render.

**7. ★★★★ REV 6 (Timur, 2026-12-04, V42 → Studio v8, not rendered): "there's no hook that brings up anticipation as we usually did … give
me some ideas"; "44 billion gone in 1 month, then 1.5 billion a day … connect them with like some kind of visuals … maybe some also charts";
then "go with the one that you recommend for both".**
- **★ EVERY HOOK BUILDS ANTICIPATION.** The opening is one continuous device that starts on frame 0 and pays off on the hook's last word, the
  who withheld until the line that names them — not a caption over footage. Pitch 3–4 hook ideas when asked; build the one he picks.
  V42 = THE MINUTE CLOCK (one beat "In November," → "straight."): a stopwatch sweeps ONE lap while the figure races $0 → $1,000,000 as a
  fixed-width odometer (dim leading zeros, ease-in, the corners closing as it lands on "dollars."); on "Every minute." the hand keeps lapping
  and each lap throws off "+$1,000,000"; on "For thirty days" the watch shrinks into the calendar's corner, the 30 days light one by one and a
  counter runs to 43,200 MINUTES (30 × 1,440 — arithmetic of the voice's own words, no new claim). The footage changes underneath (frame-grow,
  12-f linear dissolve) while the foreground never cuts. A hand never turns faster than 30°/f (strobing).
- **★ CONSECUTIVE LINES THAT DIVIDE ONE FIGURE SHARE ONE CHART IN ONE PLACE** (V42 `SliceDown`, extra.tsx): "$44B in one month" → "$1.5B a
  day" → "$61M an hour" is ONE beat: one light-blue block (FortuneBars' ink) that splits into 30 day slices, one lifts and lights ("1 DAY"),
  the view zooms into it (log-scale zoom, 16 f) and it splits into 24 hour slices with one lit ("1 HOUR"); the headline number above swaps on
  its word, the footage dissolves underneath (12 f). Equal slices are the AVERAGE the voice says ("about") — never invented daily data.
  Every part holds still once its step lands; a soft navy band sits behind the chart when the footage is pale.
- Merging beats changes their indices: re-run `usecount42.py` (a beat's `uses` list must not repeat keys its `k="…"` already counts).
- Any wash or overlay that comes up over footage fades in LINEARLY (≥ 10 f) and is measured on consecutive fresh stills (≤ ~5 levels a
  frame); an eased ramp dipped −10 in one frame at the hook's calendar.

- **rev 6b — A DEVICE HOOK CARRIES NO CAPTION STACK** (Timur, 2026-12-04: "delete the captions of November 2026, one man lost, about … instead
  of the caption, put just the clock in the center and make it more larger … make it appear first, and then the $1 million also appear as it
  appears right now"). When the hook is a device (V42's stopwatch), the device is the FIRST thing on screen (frame 0, a 10-f scale-in), big and
  CENTRED (V42: r 290 at y 700, ~54 % of the frame wide), and the only type under it is the payoff figure (the $1,000,000 odometer with its
  corners) — no date tag, no "one man LOST about a" stack; the voice says those words. A sound tied to a removed word goes with it (the LOST thud).
- **rev 6b — THE BACKGROUND SHOWS THE LINE'S CONCRETE NOUN** (Timur, 2026-12-04: "for second 41, make some kind of background connected to bank
  account … the line says the money was never sitting in a bank account, so make like a video that related to that"). When a line names a
  concrete thing (a bank account, a filing, a calendar), its footage shows THAT thing (an ATM, a bank card, a banking screen, a branch) — not
  generic topic footage (V42 had the RTX card under "bank account"). Licensed clips only (Commons CC BY / PD); Commons 429 is retried politely.

- **rev 6c — A SHOT HE LIKED COMES BACK WHEN HE ASKS, EVEN BELOW THE 1080p BAR** (Timur, 2026-12-04: "for the hook … use the money bills that
  you used in the previous version of the hook scene … use that one for the hook scene also"). V42: the BEP press film (`b_press`, rev 4's hook
  shot, PD) frame-grows in on "one man" under the $0 → $1,000,000 count (duo grade, push 1.08 → 1.16), in place of the RTX card. It is a
  950×716 source: his explicit pick overrides rev 5's 1080p-only rule for that one shot — say so when handing back. Keep the q_super opener and
  the a_aisle dissolve; re-measure the grow's per-frame brightness (≤ ~5 levels).

- **rev 6d — THE FIRST SHOT IS THE MOST STRIKING SHOT WE HOLD** (Timur, 2026-12-04: "change the really first video to something more …
  attention-grabbing … really, really attention-grabbing"). Frame 0 shows the subject already in motion: V42 opens on the RTX 5090 coming out of
  the dark under a sweeping light (rf_dark from source frame 40, 1.5×, brightened 1.35, a 26-f eased pull-back from 1.28×) — a product-commercial
  reveal, never a static bench/expo shot (the Grace Hopper superchip on its stand read as flat). Never open on black frames.
- **rev 6d — NO LANDSCAPE SHOT CROPPED INTO A WALL OF BLACK; SHOW THE WHOLE OBJECT** (Timur, 2026-12-04: "the really last video … more aesthetic
  … right now it's like too zoomed into something black. I don't like it"). A 9:16 cover crop of a landscape product shot can fill the frame with
  one dark surface. Then use R1's FRAMED CLIP: the whole 16:9 shot in a 980×552 card (4 px white border, radius 14, soft shadow) over a blurred,
  lighter shot of the same subject (a different file, so it is not a second use), the line above it and the stamp below (V42 55 s: rf_slant
  framed over blurred rf_peg). Check every final framing at full size for "mostly one dark surface".

**8. ★★★★ REV 7 (Timur, 2026-12-04, V42 → Studio v11, not rendered): "change the first scene … more catchy and … a more qualified video";
"increase the quality of all videos used … make sure all of them are high qualified"; "after this 36th second … all of the scenes are really
similar with just captions and nothing in them actually happening, and like some random visuals in the background. Make them more filled …
go back to the reference video … really filled up with action … make this ending also more engaging … when you add some like kind of visuals
on top, it at least like grabs some attention … look for some scenes where there's something happening more than just captions and a
background visual, like more animations or more actions … use that for more of the scenes in the bankers videos."**
- **★ EVERY SCENE HAS SOMETHING HAPPENING ON TOP OF ITS FOOTAGE.** A caption (or a phrase) over a background clip is NOT a scene. Each beat
  carries at least one ACTION drawn from the references, landing on its words and then holding still (type never moves after it lands):
  - **a figure made visible** — the voice's own number as countable units that fill on the roll (V42 126: $1.26 TRILLION = 1,260 light-blue
    squares of $1 BILLION filling row by row in sync with the counter, "EACH SQUARE = $1 BILLION"); an odometer of a real filed figure (V42 holds:
    69,754,918 SHARES HE HOLDS DIRECTLY, SEC Form 3) — arithmetic of the voice or a FACTCHECK figure only, never invented;
  - **the line's concrete noun as a built object that acts** (V42 never: a generic bank card — no brand, no real number, "XXXX" digits — rises
    in and a light-blue X draws across it on "NEVER"); R2's USB drives, R5's product page;
  - **R2's floating pictures around the words** (V42 anywhere: four framed photos land one per word around "The shares didn't go ANYWHERE.");
  - **a line that draws the real data** (V42 price: the two real closes as one falling line, OCT 30 → NOV 30, drawn in 16 f under the roll);
  - **R1's framed clip that ENTERS** — a frame-grow (0.55 → 1, 14 f) or a drop from above on "fell" — over a blurred other clip (V42 fortune,
    forbes, thing, holds, fell);
  - **a call-back to an earlier visual in the same place** (R1's matched composition): V42 133b brings back the $177B → $133B FortuneBars chart
    over the same footage as the $177B scene; the question brings back the hook's stopwatch, ticking, stopping on "anything?".
  Check it on the stills: if a beat's settled frame is only footage + words, it is not done.
- **★ HIGH QUALITY = ≥ 1080p SOURCES, AND A SUB-1080p SHOT IS NEVER CROPPED FULL FRAME.** `ffprobe` every clip; a 9:16 cover crop already
  enlarges a 1080p source 1.78× and a 720p one 2.67× (soft). So: full-frame shots are 1080p+ only (V42 replaced the 720p NASA B-roll — NASA's own
  original of it is only 720p — with 1080p NASA Goddard/Ames visualisations: n_pulsar, n_pulsar2, n_aero, n_abort, n_wing); a 720p/810p clip that
  must stay (the person: the Senate hearing sh_*, the Computex floor hv_a) is shown WHOLE in a framed card (downscaled → sharp) over a blurred
  1080p clip, or as a small grid/ring tile; never stretched to fill the frame. Cut new clips at crf 16 from the best rendition (`~orig`/`~large`
  on images.nasa.gov) and crop burned-in legends/credits before scaling (keep the aspect: crop 16:9, then scale).
- **★ THE STUDIO SHIPS THE CLIPS AT FULL QUALITY.** The Studio used to embed every clip at 480p crf 33 as data URIs (to fit 16 MB) — that is why
  the footage looked low quality there. `scratchpad/studio42.sh` now publishes each clip as its own file beside the page (`m/<clip>.mp4`, the
  original 1080p cut; re-encoded crf 20 only if > 14 MB; photos as webp ≤ 1920 q92), in several publishes if the set passes 64 MB.
- **★ THE OPENER IS A STRIKING MOVING SHOT PICKED FOR THE VERTICAL CROP** (rev 6e/7: "more catchy … more qualified"): V42 opens on NASA Ames'
  1080p rotor-vortex simulation (a blue ring over a swirling vortex column on black) with an eased 1.1 → 1.0 pull-back. A landscape simulation
  is chosen on its 9:16 crop, not its full frame (the blue plume passage read as a murky band in 9:16 and was dropped); crop the source's
  burned-in credit out with the focus.

**9. ★★★★ REV 8 (Timur, 2026-12-05, V42 → Studio v14, not rendered): "Again, change the video for the hooks into something else"; at 0:55
"change the video that's in the center to something else actually related to … lose anything"; "look again to the reference videos and make
this video more look-alike … the type of video that it uses, the type of transitions, the type of different scenes or the combinations …
change some of the background videos … actually connect it to the topic … the first video is not connected at all … the background on the 6th
second is also just like some random lines … analyze the reference really, really detailed … But I do like how you implement the bar charts and
the line charts … keep this"; "there is a small space in the bottom of the video which is lighter, please fix this glitch".**
- **★ FOOTAGE IS OF THE TOPIC, NEVER ABSTRACT.** A simulation, light streaks or "random lines" are not the topic, however striking (V42 rev 7's
  NASA vortex/pulsar/aerosol visualisations were all retired). The hook, the figures and the backgrounds show the company's real products and
  places: V42 = 1080p B-roll of the NVIDIA RTX 5080 (Geekerwan, CC BY 3.0: the card in a sweeping light, the fan, the GEFORCE lettering, the
  GPU die) and NVIDIA server racks, memory and network cards (Charbax/QCT, CC BY 3.0).
- **★ THE PICTURE ACTS OUT THE LINE.** Under a question or a payoff, the footage shows the idea the words say (V42 0:55 "So did he actually lose
  anything?": a banknote held in a flame that comes out WHOLE on "anything?" — Commons "Fireproof banknote 2", CC BY-SA 4.0; framed card over a
  blurred burnt-note clip).
- **FOOTAGE UNDER A FIGURE SHOWS WHAT THE FIGURE MEASURES** (V42: his NVIDIA fortune over the RTX card, the $133B die close-up, $1.26 TRILLION
  over the server boards). Big lettering in the footage (a product name) never sits behind the chart's labels: reframe (push/focus) until it is
  out of the frame or clear of the type, and look at the settled frame at full size.
- **★ TRANSITIONS AS THE REFERENCES CUT THEM (measured on the five reels, `Resources/style-editorial-reel/REFERENCES.md` "Rev 8 deep read"):**
  ~85–90 % of their picture changes are HARD CUTS ON A WORD between MOVING clips while the type stays put. So: `cut` (on the word's first frame)
  is the default between footage beats and under a held device (V42 `ClipCuts`: the hook's stopwatch stays while the RTX shots cut under it on
  "Every", "minute", "For"); `grow`/`slide` only as accents, about one every 6–8 s, into a new section. Still no flash, glitch, whip or inverted
  frame (rule I.2); two different PHOTOS still never hard-cut into each other; a cut is made inside the clip's own motion.
- **★ PAPER LINES (R1 9.4 s, R4 17.0 s, R5 45.6 s): 10–17 % of the runtime on a WHITE card** (`bg: "white", light: true`) that carries the
  sentence's first words above, a framed MOVING clip in the middle (≈ 83 % W, 3 px ink keyline, soft shadow, a 6-f scale-in) and the last word
  below, big in Figtree Black caps in the logo blue; each word lands on its onset and holds still (`rev8.tsx` `PaperLine`; V42: "His FORTUNE
  was about", "And here's the THING.").
- **KEEP THE CHARTS.** The bar and line charts (FortuneBars, PriceDrop, SliceDown, FallLine, the $1B-square grid) are what Timur likes: every
  later editorial film keeps that chart family and its call-backs.
- **★ THE BOTTOM-STRIP GLITCH: A GROW REACHES THE FULL FRAME, AND A BORDER IS DRAWN INSIDE ITS BOX.** V42's grows stopped at scale 0.46 + 0.54
  = 1.0 only in theory — at the last frames the growing card was a hair short of the frame and a sliver of the outgoing (lighter) shot showed
  along the bottom; and the hook card's 6-px border was a content-box border, so sub-pixel sizes left a 1-px white line. Now the grow overshoots
  to full frame (0.46 + 0.56·k, clamped to 1) and drops its radius/shadow as it opens; borders are `box-sizing: border-box` and switch off under
  0.5 px. Check every grow's last frames at FULL SIZE, row by row along all four edges (a still at half scale hides it).
- **Every clip a beat cuts to inside one component is listed in its `uses: [...]`** (usecount42.py only sees `k="…"`, `M.key`, GRID and
  `uses`): V42's 126 `ClipCuts` hid q_super and qct_nic from the counter until it was added.

**10. ★★★★ REV 9 (Timur, 2026-12-05, V42 → Studio v17, not rendered): "we need to change the idea for the hook scene make something more
interesting eye catching a with anticipation" (he picked "Mystery fortune" of four pitched ideas); "also use another video for the every minute
scene on sec 4".**
- **★ A MYSTERY HOOK: SHOW THE STAKES, HIDE THE WHO.** The opening device can be a live figure that belongs to someone the viewer cannot see yet:
  V42 `FortunePanel` (rev9.tsx) — a NET WORTH panel on screen from frame 0 (10-f scale-in), its owner a "?" avatar and two black redaction bars,
  the figure at his real $177,000,000,000 (FACTCHECK) losing $1,000,000 a tick on "lost", "dollars." and every 6 f on "Every minute.", a log of
  "MINUTE n −$1,000,000" rows stacking under it, and on "For thirty days" a time-lapse through all 43,200 minutes (30 × 1,440, the voice's own
  arithmetic) to $133,800,000,000 with the 30-day bar filling. The payoff is the reveal on the line that names him: the SAME black bars wipe off
  "JENSEN" / "HUANG" on their words (`RevealName`). It says NET WORTH, never a bank balance (the film's twist is that the money was never in a bank).
  The panel is the only type in the frame besides the voice's phrase lines; digits roll, everything else holds still once landed; no red.
- **A sound follows its device:** with the stopwatch gone, its ticking went too — a quiet click on each whole-minute tick, the clock only under
  the time-lapse.
- **Swapping one background clip is a one-segment change** (V42: `rtx_line`, three upright RTX 5080 cards, under "Every minute" at ~0:04 in
  place of `rtx_front`, which keeps its one use on "straight."); add the new key to the beat's `uses` and re-run usecount.

**11. ★★★★ REV 10 (Timur, 2026-12-05, V42 → Studio v19 + render, NOT submitted): "final check … go over the whole video, find some mistakes
that you can cover up … go back to all of the reference videos and make sure that this video is as similar as possible to the reference video …
make this [Bankers video] really diversify and really eye-catching … make the hook a lot more eye-catching … do like basically really detailed
analysis of the reference and the [Bankers] video itself and do everything"; then "and render after, but do not submit".**
- **★ A FINAL CHECK IS A WHOLE-FILM MISTAKE SWEEP FIRST.** Contact sheets of every beat (settled frame + mid-transition), and fix what they show
  before adding anything. V42's list: a default dissolve laid the NVIDIA sign over "JENSEN HUANG" (→ `enter: "cut"`; every beat states its
  `enter`, the Film default is a dissolve); phrase lines that read wrong once the big word lands ("On the OCT 30", "By the DEC 1" → "On OCT 30",
  "By DEC 1": the small line and the big word must read as one sentence on screen, not as the voice's words); a pale serif accent word nobody
  could read ("did." in #B3CEEF → "DID." Figtree Black in the marker blue); a device's call-back left behind after the device was replaced (the
  stopwatch + its ticking at the question, orphaned when rev 9 removed the stopwatch hook → removed); type dissolving into type (133 after the
  new paper card → `cut`).
- **★ AN EYE-CATCHING DEVICE HOOK IS AN OBJECT, NOT A TEXT BOX.** V42 FortunePanel rev 10: a frosted-glass panel (backdrop blur, a light-blue
  hairline border, depth shadow) on screen from frame 0, the figure on MECHANICAL ROLLING DRUMS (each digit a column that rolls, the drum
  glowing while it turns), a light glint sweeping the glass on frame 2 and again when the time-lapse lands, and four light-blue corner brackets
  locking onto the final figure. Digits roll; every other part holds still once landed.
- **★ THE HOOK'S DEVICE COMES BACK AT THE END WITH ITS ANSWER** (R1's matched-composition call-back): V42 "And he's still worth about" = the SAME
  glass panel over his photo, the owner now named (photo avatar + JENSEN HUANG), the drums rolling down to $133,000,000,000 and "FORBES RANK,
  DEC 3 #13" (FACTCHECK) landing on "worth" (`FortuneReveal`). A device the film opened with should pay off visually before the close.
- **★ WHITE PAPER CARDS UP TOWARD THE REFERENCES' SHARE.** V42 had 3.4 % of its time on white (the references: 11–17 %); rev 10 made two more
  hearing-clip beats into `PaperLine` cards ("FORBES [clip] had him at", "He FELL [clip] out of Forbes'") → ~7 %. Count it every film; a
  framed person clip on a blurred background is the first candidate to become a paper line.
- **★ R3's FOOTAGE-FILLED SLAB WORD** (`FootageWord`, rev10.tsx) for the one loss word of a section: the word in Figtree Black caps as an SVG
  clipPath over a moving clip of the topic (V42 "GONE" with VOA's burnt dollars playing inside, brightened 1.6× so it reads), a 5-px light-blue
  outline, a soft navy shadow; it wipes up into place over 7 f and then holds still — only the footage inside moves. Its clip counts in usecount
  (`k="…"` inside it).
- **"Render after, but do not submit"** = render the MP4 and run the full sweep, then stop: no hand-in, no submit, until he says so.
- ⚠ **(rev 10 sweep) A LIGHT PANEL ON A HARD CUT IS THERE ON THE CUT FRAME.** The white "He FELL" paper card cut to the dark top-10 footage and
  the ranking's paper panel then faded in over 6 f: white → dark → white in three frames (flash −112 then +30, 1441–1443; the master is kept as
  out/huang_rev10a_rankdip1442.mp4). On a cut, a panel that belongs to the incoming shot lands with it (no fade); only its contents build.
  Also from this sweep: `popscan.py` refuses on its own slide canary with this film's frames (it never reaches a verdict), so the editorial
  sweep leans on flash.py (every flag matched to a BEATS cut), tabflicker.py (every flag looked at: digit rolls, clip motion, slides) and the
  fresh-stills-vs-MP4 tiles.

**12. ★★★★★★ REV 11 (Timur, 2026-12-05, V42 → Studio, NOT rendered) — COPY THE REFERENCES EXACTLY. THIS OVERRIDES I.1–I.11 WHERE THEY
DIFFER (flashes/inverts/noise now WANTED; charts, panels and boxes GONE; fonts changed).** His words: *"try to copy the style exactly do
not use vector generated art for any assets … The 177 million on the screen is, I don't know why you put it in a whole box … Do not use any
of this, any generated code art that you make, like the calendar or any boxes with text inside of them, any sort of motion graphics. Just
try to copy the style exactly where there's mostly only really text and real assets on the screen. Like all I see is red, a picture in the
middle, and then text over it. It's mostly just text over stock footage or just good looking footage, and then good transitions, smooth
transitions. I want you to try to copy the transitions exactly … Any flashes, any camera flashes, any white noise, whatever you see, I want
you to copy that to a T … copy exactly the fonts that they use and the inverted effects … Do not do anything that you've done in the latest
video"*. Colour: *"use the banker's blue as the main color, but throughout the video use different shades of blue as secondary and tertiary
colors, like, a lighter blue, a darker blue … you can use other colors like red … Just make a good contrast of blues"*; logo: keep the
watermark on every frame AND the BANKER$ end card. Then: *"these videos also have artistic talent … there's an eyeball … instead of it just
being one eyeball, there's like this inverted effect. It also switches between different colors, flashy colors like white, then it goes back
to black, and then white, and then different colors of the eyes, and then it even uses a black hole at the very end, which is a symbol of an
eye … you need to have an artistic vision … if there's an image, think of other things … find different images that are related to the
image, that fit the image … Different blurs, different motion effects … This is more of a fast-paced video"*.
- **★ ON SCREEN = REAL PICTURES + TYPE. NOTHING ELSE.** No drawn charts, calendars, panels, glass cards, boxes behind text, odometers/drum
  counters, document mock-ups, bank cards, stopwatches, ranking tables, corner brackets, marker bars. A number is TYPE over footage (R3
  "$100 MILLION": a big grotesk number with the unit word under it), never a number inside a box. Allowed flat fields: a full-frame white,
  black, Bankers-blue (or shade) or red card behind type — the references' cards — and a framed real clip on such a card (R1 "OpenAI is
  [clip] now").
- **★ THE FONTS (measured from R1/R3/R5):** sentence type = a tight neo-grotesk, lowercase or sentence case, medium weight, very tight
  tracking (≈ −0.05 em), white, sometimes a soft glow → **Inter Tight 500**; small captions = **Inter Tight 700 CAPS** ~44–48 px, centred,
  changing every 1–3 words; slam words = **Anton** caps (R3 "TECHNICALLY", "SHUT DOWN"). Figtree / Archivo Black / serif accents are retired
  for editorial films.
- **★ THE TRANSITIONS AND EFFECTS, copied to a T:** hard cuts on words (R3 ≈ 0.3 s, R4 ≈ 0.17 s, R1 ≈ 0.39 s per picture); ONE-FRAME
  NEGATIVE (inverted) frames at cuts and mid-shot (R1 19.0 s, R5 f36); NEGATIVE STROBES — normal/negative alternating every frame for
  6–8 f (R4 f276–282, R5 f75–98); a 1–2-f WHITE CAMERA-FLASH (bloom) on a hit; a WHITE FRAME WITH A BLACK BOX = the next shot entering as
  a small framed card that grows (R1, R5 f37); 1 BLACK FRAME before a slam word (R3 "GONE"); a TV-NOISE frame (R4 35.8 s); THRESHOLDED B/W
  footage alternating with its negative (R4 f1293–1316); real film-burn / light-leak / flash overlays screened on top for a few frames.
  The old "no flashes" rule (I.1/I.2) is withdrawn for this style — but every flash is a designed, word-synced one, never a glitch.
- **★ THE ARTISTIC MONTAGE (R4 29.5–36.5 s, measured at 15 fps):** on a key word the picture runs a CHAIN of visually RHYMING real images,
  2–4 frames each, while the sentence holds still on top: stage talk → art references (anatomy drawing, Michelangelo's hands) → macro eye
  → an engraved eye → a spiral → X-ray/scan → negative cyan face → psychedelic eyes → space. Each link is treated differently (negative,
  threshold B/W, cyan or red duotone, a blur pass, a white frame between). Build one chain per section from things the image MEANS or LOOKS
  LIKE: V42 rev 11 = EYE/CIRCLE (eye → iris → GPU fan → wafer → eclipse → black hole for "gone" / "lose anything?"), TIME (clock dials,
  movements, hourglass for "every minute"), FALL (Bruegel's Icarus, Doré, 1929 crowd for "fell"), MONEY/VAULT (engraving lines, vault door,
  gold for "never sitting in a bank account"), POWER/AI (Creation of Adam, Cajal neurons, lightning, a die shot for "the chips that power
  AI"). Only real photos, art and scientific images (PD / CC / museum open access), credited in SOURCES.md — never AI images.
- **★ COLOUR:** Bankers blue (#005DC8) is the main colour (cards, duotones, the slam words' fills), with a lighter blue (#7FB4F2/#B3CEEF)
  and a darker navy (#001A3D/#0A2A5C) as secondary/tertiary for contrast; red (#E0302B) for loss words and numbers, as the references.
- **★ FAST.** Average picture length ≤ 0.35 s outside the held sentences; motion inside every clip (push, its own camera), blur/zoom
  punches on cuts (a 2–3-f directional blur or a scale punch), never a slow still.

**13. ★★★★ REV 11c (Timur, 2026-12-05, V42 → preview v9, NOT submitted).** *"make the fastest render you can … to just check the video"*;
*"from second 30.03 … to second 31.16 … the change of the colors of the scene … 25% … is really, really weird … it doesn't look aesthetic
enough … when it changes to the black one at the end, that looks a bit bad"*; *"in second 50 … change the background video … for In the
World"*; *"at 36 seconds when it says 1.26 trillion … this video was exactly used already previously, so change it"*; *"will need to keep
making changes to this vid it has potential but needs improvement"*.
- **A STROBE NEVER ENDS ON THE OTHER LOOK, AND A NUMBER'S COLOUR NEVER FLIPS.** A negative strobe under a figure changed its colour every
  frame (cyan ↔ red) and settled on the negative (white → black) for the rest of the line. Under a held number keep ONE look (V42 25%:
  `thrblue`, the Bankers-blue print) with one camera flash on the word; keep strobes for picture-only moments (chains, slam words), and
  where one runs, it ends on the same look the shot holds.
- **"Used already" = the same LOOK, not only the same file.** Shots cut from one source video (V42's five Charbax QCT booth clips) read as a
  repeat even when each file is used once. Vary the source: a company figure gets the company itself (V42 $1.26T: the NVIDIA HQ sign
  wall, framed on its eye logo).
- **"The world" gets the world:** a literal real image of the noun (V42: Apollo 17's Blue Marble, the whole globe on black, `fit:
  "contain"` so it is never cropped) beats an abstract space picture.
- **A "fast render" for checking = one full render, no sweep, sent at once** (crf-24 copy if it is large); a later fix re-renders only the
  changed frame range (`--frames=a-b --muted`) + an audio-only wav, spliced into the last render with ffmpeg, and frames outside the
  range are checked unchanged (≤ ~2 levels). A full sweep still comes before anything is submitted.
- **A PHOTO OF A LOGO IS FRAMED ON THE LOGO, CENTRED, UNDER THE TEXT (rev 11d).** Timur: *"move the camera … more accent on the NVIDIA
  logo … right now it's kind of on the right and there's a staircase on the left … make sure … it is centered."* A landscape photo
  cover-cropped to 9:16 shows only ~42 % of its width: set `focus` x to the logo's own x in the photo (V42 hq_sign: the eye mark at 48 %),
  push in harder (1.22→1.32) so the logo fills the frame and the clutter (stairs, rails) leaves it, and choose focus y so the logo sits
  BELOW the big number and its unit, never under them (the scale pivots on focus: a higher y moves the logo down). Check with stills at
  the shot's start, mid and the unit's landing.

**14. ★★★★ REV 12 (Timur, 2026-12-05, V42 → Studio v25, NOT rendered, NOT submitted): "Overview the video for any changes that can be made to
make the video more related to the references and maybe more aesthetic and eye-catching"; on the 8-point list: "go ahead with all of them".**
The eight gaps a frame-by-frame compare (0.5-s contact sheets of our MP4 beside `ref_R*_sheet*.jpg`, plus the cut rate per 10 s) found —
check every editorial film for each of them before it goes back:
- **THE HOOK'S FIGURE IS R1's TYPE SANDWICH, AND IT LANDS ON ITS OWN WORDS** (R1 "$600 / [bill] / BILLION"). V42: `CutOut` (r11.tsx) — "$1"
  huge behind, the real $100 note (`bill`, alpha cut-out) sliding in over it (4-f motion blur, then still), "MILLION" in front; the pictures
  cut under the stack on the words. A cut-out is passed by media KEY, so the Studio script ships it.
  ★ **rev 12b (Timur, 2026-12-05): "Only add the visuals of $1 … the $100 bill and million. When the voiceover says about $1 million, only add it
  at that point."** A figure's visual appears only when the voice says that figure, never from frame 0 ahead of it: V42 "$1" on "about"
  (f53, 3-f pop), the note on "a" (f62, its whoosh with it), "MILLION" on "million" (f68), held to the end of "dollars."; before it the hook is
  the footage with the small caps captions ("IN NOVEMBER," → "ONE MAN" → "LOST").
- **THE PACE NEVER SAGS.** Measure the cuts per 10 s on the decoded MP4 (mean-abs frame difference > 18 on a 135×240 decode); V42 v9 went
  0.14 s per picture at 20–30 s but 0.29–0.38 s after 40 s, with single pictures held 1.3–2.5 s under figures. Under a held figure or name,
  cut 2–3 different real pictures while the type holds (R1/R5): V42 $1.26T = HQ sign → keynote hall → cables; $133B = bench → card →
  his signature; "he still holds almost all" = three photos.
- **A TYPE CARD ALWAYS CARRIES A REAL PICTURE** (the references' white cards always do). V42: "on october 30," typed over a framed moving
  clip; "by december 1," over Huang on the Computex floor; STRAIGHT. as R3's slab word with a clip inside (`ClipWord` on white); THEIR
  [the 1870s stock ticker, blended `multiply` onto the paper] WORST MONTH SINCE 2022; "and here's the thing." over a framed lens aperture
  (the film's eye motif); TOP 10 with two photos of him stuck to the letters (R4 "irreplaceable"). Only the one-word slam cards (AI., NEVER,
  DID.) stay plain — the references' red cards are plain too.
- **NO MONEY FOOTAGE AS WALLPAPER (rev 4's rule, re-checked every revision):** bills only under the line that is literally about money in an
  account or in hand (V42: "That money was"; the hook's note in the type stack). Figures sit over the company's hardware, places and people.
- **EVERYTHING IN THE BLUES, NO FOREIGN CURRENCY.** A loud off-palette picture (the green NVIDIA wall, the orange M87 black hole) gets the
  `blue` duotone; skin is never pushed teal — people take `clean` or `bw`, never `cool` (its hue-rotate turns faces cyan and blue photos
  orange). Bankers is US dollars: no € note on screen (V42's fireproof €5 note was replaced by Huang himself under "So did he actually lose").
  ★ **EXCEPTION, TIMUR'S CHOICE (2026-12-07, Video 10 of 15 = V43 Wirecard): a story whose own figures are in another currency keeps them** — V43's
  voice and screen say €1.9 billion / €24 billion / €10,000 → €2,800 as the approved script has them (asked before the take: "Keep euros").
  Ask again for any other film where the script's figures are not in US dollars; never convert silently.
- **NEGATIVES INVERT THE PICTURE, NOT THE TYPE; A CARD NEVER GOES NEGATIVE.** `pinv`/`pstrobe` (r11.tsx) invert only the shot layer, so a red
  FELL stays red (a whole-frame strobe made it teal) and DID. never flashes cream; a negative Bankers-blue card is orange, so cards get a
  flash + shake instead. Only R3's GONE triplet (negative, black, negative) inverts the whole frame.
- **ONE CAPTION STYLE OVER FOOTAGE:** the R3/R5 small bold caps (`Cap`, `capw` grows word by word) or the big figure/slam type; the
  lowercase Inter Tight builds live on the cards (typed lines, sentences around a framed clip) plus one designed mixed-scale line. The caption
  shadow is strong enough for any picture (white clock faces, pale eyes): `0 0 2px .9, 0 2px 16px .75, 0 0 42px navy .55`.
- **THE NAME IS GIANT OVER B/W CUTS OF HIM** (R2 "Drew Houston", R5): "JENSEN" lands on its word, "HUANG," under it on the next, Inter Tight
  800 at 230 px, while two B/W portraits cut under the held name.
- **R2/R5 FLOATING PRINTS AROUND THE WORDS** (`Float`): small real photos/clips with a 6-px white edge, a slight tilt and a soft shadow pop in
  (4 f) one per word around a sentence and then hold still (V42 "the shares didn't go anywhere": an H100, the NYSE floor, the HQ from the
  air, the Senate hearing). Every print counts in the use guard (INNER).
- ⚠ Big lettering inside a clip (GEFORCE RTX) never sits under the type — pick another passage or clip (V42 moved two shots).
- ⚠ Disk: each still/render bundle copies `public/` (~320 MB) to `/tmp/remotion-webpack-bundle-*`; clear them after a stills pass.

**15. ★★★★★ REV 13 (Timur, 2026-12-05, "Feedback on the Oligarchs Nvidia video. Please fix all of these", V42 → render v11, NOT submitted).
THIS WITHDRAWS REV 11's FLASH / INVERT / BLACK-FRAME GRAMMAR (I.12) — the references' effects are kept only where listed here.** Each of his
nine notes is a standing rule for every editorial film:
1. **NO BLACK FRAMES, NO BLACK FLASHES** (*"Remove every black flash and blank black frame. They show up between scenes"*). No black FX
   frame, no black box behind a grow, no TV-noise frame, no white camera flash; a dark card is navy and is a designed scene, never a 1–2-f
   flash. Scenes change by a hard cut on the word, a short cross-fade (`FADE_F` 8 f, the outgoing shot stays underneath) or the slow grow.
   Check the decoded MP4 for any frame whose mean luma drops > 40 levels below both neighbours.
2. **NO SLIDING WIPES** (*"Remove the black sliding transition … No sliding black wipes anywhere in the video"*): `whip` and `drop` are gone
   from the engine (r11 ShotView); any old `enter: "whip"/"drop"` is played as the 8-f cross-fade.
3. **THE FRAME-GROW IS SLOW AND SMOOTH** (*"the animation is too fast and choppy. Replace it with a slower, smooth move"*): `GROW_F` 28 f
   (was ~10), scale 0.52 → 1 on an ease-in-out (`bezier(0.45,0,0.25,1)`), on the paper-white ground (no black box), a soft shadow until it
   fills; nothing may cut over it while it grows (V42 dropped the second portrait cut inside it).
4. **THE BRAND FONTS, ALWAYS** (*"Use the brand's fonts throughout. The current fonts aren't ours"*): STYLE.md's faces — **Figtree** (700–800)
   for captions, sentences and names, **Anton** for figures and slam words, Instrument Serif italic for an accent. Rev 11's Inter Tight is
   retired; import `VOICE` / `SLAM` from `src/bnx/fonts.ts`, never a font name typed by hand.
5. **A FIGURE THAT LANDS FLICKERS IN, SUBTLY, THEN HOLDS** (*"looks off. Redo it with a subtle flicker as it lands so it feels polished"*):
   `flick` (opacity 0 → .85 → .35 → 1 → .8 → 1 over 5 f) + `settle` (scale 1.04 → 1 over 8 f), no motion blur, no slide — V42's hook "$1",
   the $100 note and "MILLION", each on its own word. Use it on the hook's figure only, not on every number.
6. **THE INVERT IS FOR ONE OR TWO DELIBERATE MOMENTS** (*"Cut back the invert filter. It's overused … Only use it for one or two"*): V42 keeps
   two picture-only negative strobes (FELL, LOSE; 6 f each, the type keeps its colour); no `pinv`/`inv` FX, no negative or threshold-negative
   looks, and no hue-rotated grade that reads as an invert (the old `cool` turned faces cyan — it is now a plain blue tint, `r-cool`).
7. **NO FLASH FRAMES AROUND A FIGURE** (*"'$177 billion' … a white frame and a black frame flash in. Remove both"*): a number lands on its own
   footage by itself; no white/black frame, no shake, no film-burn overlay near it (only the two soft blue light leaks stay).
8. **CARDS OF ONE FAMILY MATCH** (*"make them match … Same border size and same background colour across both"*): consecutive cards that
   carry a sentence + a framed clip share ONE ground (white `#F5F9FD`) and ONE frame (V42 `CARD_CLIP`: 880 × 496 at y 960, the line at
   y 600, the figure at ~y 1330) — Oct 30, Dec 1, Forbes and "he fell out of".
9. **EVERY TEXT SCENE FINISHES AND STAYS READABLE** (*"'By December 1' is on screen for under half a second … must finish animating and stay
   readable before the cut … at least 1.5–2 seconds once the text has fully landed"*): one layout per sentence (or clause) that builds
   word by word and holds to its end (`capg`/`grow`, never a caption that swaps every word); every layout holds ≥ 45 f (1.5 s) after its
   last element lands. Where the voice runs on too fast, a PAUSE is cut into the voice at the quietest 10 ms between two words
   (`src/er/holds.ts` HOLD + `scratchpad/vo_holds.py` → `public/vo_r13.wav`; `wh(i)` gives the held onsets; V42 grew 59 → 77.5 s). The SRT reads
   the held timings (`scratchpad/fw_words_r13.json`).
- **"Change the song to the Yeat track"** (Timur, 2026-12-05, same session: *"change the song to the Yeet song that was used in the previous
  video. I mean the yeet track."*) = `music_yeat.mp3` (Videos 20/21's song; the source is in `Videos/Video 21 — Tesla Flying Roadster/public/`),
  copied as `public/bed_yeat.mp3`, played from its start at ONE volume matched as heard to the bed it replaced (−9.6 LUFS file → 0.165, its
  8-s windows within ~1.5 dB of the FOCUS bed after its quiet first 10 s). ⚠ It is a commercial track (V21's note): flag the rights.
- Also from the stills: white type over a pale picture is re-graded (`bluedeep`, the blue print at brightness 0.5), and a long caption is
  set as two fixed lines rather than wrapping one word onto a second line.

**16. ★★★★★ REV 14 (Timur, 2026-12-05, V42 → low-quality preview, NOT submitted; it OVERRIDES I.12's pace and effects and I.15's fonts).**
- **SLOWER, FEWER SCENES, NO FLASHING** (*"There's too much flashing and different scenes in the video … it shouldn't be that fast … a little
  bit slower"*). No rapid image chains (`MONT_ON = false`), no negative strobes, no light-leak overlays, no FX at all. A footage shot holds
  ≥ `MIN_SHOT` 45 f (1.5 s); a shorter one is dropped (the shot before plays on) or, right after a card, hands its start to the next shot.
  V42 went from 81 shots to 28 (about 4–5 picture changes per 10 s).
- **EVERY PICTURE CHANGE IS A SMOOTH CROSS-FADE** (*"the transitions should also be smoother, not so choppy … they should all have a smooth
  animation. Smooth."*; again: *"smoothing out the transitions"*): `FADE_F` 20 f, smoothstep-eased, the outgoing shot playing underneath. No
  hard cut, punch, blur, whip or drop entrance (the slow grow stays).
- **THE FONT FOR NAMES, BIG WORDS AND CAPTIONS IS INTER TIGHT BOLD** (*"Use interbold for the font for like Jensen Huang at 222 frames …
  big text like NVIDIA … the company behind the chips that power … the same font"*) — the face of v10's "JENSEN HUANG," (Inter Tight 800,
  tight). Anton stays on the figures and slam words. This replaces I.15 note 4's Figtree.
- **CAPTIONS ARE LOWERCASE** (*"Change the captions … instead of being all caps, just to lowercase font"*): `Cap` sets its text in lowercase
  Inter Tight Bold, a size up; the figure units too ("billion"). Names (JENSEN HUANG) and slam words stay caps.
- **NOTHING EVER SHAKES** (*"when it says lost, these screen shakes … Make sure that never happens again"*): the `shake` effect is removed
  from the engine (r11 `fxState`), not only from the film's FX list. No screen shake, no jolt, no wobble, ever.
- **NO FADE-IN ANIMATIONS; FIGURES RISE IN SMOOTHLY** (*"Animation needs to be smoother for the million, not for the dollar bill, and
  especially for the $1 … never do a fade in animation"*): type never fades or flickers in. A figure or a hook word rises up out of its own
  line (`Rise`: masked, ease-out, 14–16 f; no opacity, no scale); a text layout arrives with a short eased 22-px rise (`textRise`). The real
  $100 note keeps its landing.
- **A LOW-QUALITY RENDER TO LOOK AT** = one render at half size (`--scale=0.5 --crf=30`), no sweep, sent at once; never handed in.

**17. ★★★★★★ REV 15 (Timur, 2026-12-05, V42 → stills, NOT rendered, NOT submitted) — CLEAN MOTION GRAPHICS IN R1's OWN GRAMMAR, AND THE
VOICE IS NEVER CUT. THIS OVERRIDES I.12's FAST CUT GRAMMAR, I.14's "TYPE CARD ALWAYS CARRIES A REAL PICTURE" / FOOTAGE-UNDER-EVERYTHING AND
I.15 NOTE 9's VOICE PAUSES.** His words: *"Changing up the style, don't make all these flashy cuts. Focus more on clean motion graphics,
specifically … 5.1 seconds on the 600 billion or the $100 bill. Nobody is buying. Nobody's buying this type of style with minimalistic
something in the middle with text on the right. More like 1.5 seconds is 600 billion, and then additionally, like at 7 seconds they are buying
one day at 7.5 seconds. OpenAI is now at 9.5 seconds, and then 10.5, 11 seconds. Google's AI chips, this type of style, less of the stock
footage images only sometimes, and it needs to stay on the screen for a little bit longer. Use exactly the fonts that they use. Again, similar
to 39.6 seconds, like more than any benchmark score. That reputation, similar to this style, stops being the edge at 45 seconds … And then
occasionally that, motion stock footage, just try that. Smoother, calmer edits, not so flashy."* Then: *"I don't think it's a really nice idea
to make pauses between the voiceover … The pauses are really bad. So keep up everything that I said before for the notes … but please do not
basically cut the voiceover."*
- **★ NEVER CUT PAUSES INTO THE VOICEOVER.** The take plays as recorded (V42: `vo_trimmed.wav`, 1797 f; `holds.ts`/`vo_r13.wav` retired, the SRT
  reads `fw_words.json` again). Text holds come from the LAYOUT (a scene keeps its words on screen until the next scene), never from silence.
- **★ THE SCENE GRAMMAR IS R1's MOTION GRAPHICS (measured at the timestamps he named, `ref2/R1.mp4`):**
  - **R1 1.5 s, the TYPE SANDWICH** on a light-grey vignette ground (`#f8f8f8` centre → `#bcbcbc` edges): the figure huge on top ("$600"), a real
    picture over its lower edge (a fan of real $100 bills, or a rounded photo/clip card), the unit word huge under it ("BILLION"), all in black
    Inter Tight 800, tracking ≈ −0.055 em. V42: $1 / bills / MILLION, $177 → $133 / his photo (the figure ROLLS 177 → 133 on "one hundred
    thirty-three" while the photo drains to grey — one scene that stays), $1.26 / a moving GPU clip / TRILLION, $133 / bills / BILLION.
  - **R1 5.1 s, THE THING IN THE MIDDLE, WORDS LEFT AND RIGHT:** a small centred picture or logo tile inside four small red corner dots with a soft
    glow, a short phrase to its left, a word to its right; the middle element swaps on its word (V42: "that's [Huang, hearing clip] Jensen Huang,"
    → "the man who runs [the green NVIDIA tile] Nvidia,").
  - **R1 7.0–7.5 s, ONE SENTENCE IN THE MIDDLE WITH PICTURES FLOATING AROUND IT:** the sentence small and centred, 3–4 real pictures/clips arriving
    in the corners one per word (rising, sharpening from a blur) and drifting slowly outward.
  - **R1 8.2 s, BLACK WITH A SOFT CENTRE GLOW, A WHITE BLOCK TYPING THE WORDS:** each word is preceded for 6 f by a white block of its width, then
    the word replaces it (V42: "every minute. / for thirty days straight." + thirty small squares filling; "and here's the thing."; the question).
  - **R1 9.5 s, A SMALL MOVING CLIP INSIDE THE SENTENCE** on a flat light ground (word, clip card, word).
  - **R1 10.5–11 s headline cards are NOT copied** (a real outlet's article page would imitate a news outlet — the rule in C stands).
  - **R1 39.6 s, TIGHT STACKED WORDS OVER A SOFT CHART PANEL:** two left-aligned lines of bold Inter Tight (70 px, line gap ≈ 1.1 em) top-left,
    under them a pale lavender-grey rounded panel (`#eceef6`, radius 26, a soft shadow) with simple bars in R1's purple `#5a4fe0` / teal
    `#17b3a3` and an orange `#f07a2a` dashed outline for what was lost; real figures only (FACTCHECK).
  - **R1 45 s, BIG WHITE WORDS OVER RED MOVING FOOTAGE:** the clip printed red (`r-red` duotone, darkened at the centre), the big words Inter Tight
    700 white, the small words under them spaced out ("an   hour.", "did."). This is where moving stock footage lives — occasionally.
  - **R1 40.6 s, ONE MOVING CLIP FULL FRAME, SMALL WORDS ABOVE, ONE BIG WORD** (V42: the hearing clip, "he still holds / almost all / of his shares").
  - **R1 45.8 s, SPACED WORDS IN A ROW** on white ("he   fell   out   of").
- **★ THE FONTS ARE R1's: ONE TIGHT NEO-GROTESK FOR EVERYTHING** — Inter Tight 600 for the small sentences (50–76 px, tracking −0.045 em), 700 for
  names and the stacked chart words, 800 for the huge figures (−0.055 em). No Anton, no Figtree in this style. Captions are the sentences
  themselves, lowercase, with proper nouns and figures as R1 writes them ("in November,", "Jensen Huang,", "$1.26 trillion").
- **★ WORDS ARRIVE ONE BY ONE ON THEIR SPOKEN FRAME, AND THE LINE GLIDES TO STAY CENTRED** (R1 "they are buying the one they trust"): each word
  rises out of its own mask over 8 f (no fade); the line's centre eases as it grows (canvas-measured widths, so nothing jumps). Big figures rise
  out of their mask over 16 f. A finished line leaves by rising out of its mask (7 f) — it never fades.
- **★ LESS STOCK FOOTAGE, AND ONLY MOVING FOOTAGE.** Most scenes are type + one real picture on a light, black or red ground; full-frame footage
  only now and then (V42: 3 of 15 scenes). Every clip used is moving; photos sit in cards.
- **★ STAY ON SCREEN LONGER, FEWER SCENES.** One scene per sentence (V42: 15 scenes in 60 s, ~4 s each); inside a scene the type builds and the
  pictures arrive, but the ground and layout stay. A follow-on sentence about the same figure stays in the SAME scene (the $177 → $133 roll, the
  $44B → $1.5B a day chart).
- **★ CALM, SMOOTH EDITS.** Every scene change is a 14-f eased dissolve of the GROUNDS: the dissolve starts ≈ 20 f before the incoming scene's
  first word, so the incoming type builds on a settled ground and type never lies over type. Each scene drifts in 3 % over its life. No hard
  cuts, no flashes, no inverts, no shake, no strobes, no light leaks.
- **Use the real logo where the line names the company** (V42: the NVIDIA wordmark, Wikimedia Commons "Nvidia logo.svg", drawn as an SVG path),
  set as R1 sets logos (a coloured tile in the dotted box, or small on a chart panel). Never a fake logo; if a logo file is unreachable (Commons
  429), set the name in type and do not work around the block.
- **No grey placeholder rows (I.2 stands):** a ranking with no verified names is shown as type ("top 10") with the subject's real photo, which
  drops out of the panel on its word.

**18. ★★★★★★ REV 15b (Timur, 2026-12-05, V42 → Studio v27, NOT rendered, NOT submitted) — THE REV 15 STYLE, MADE OUR OWN.** His words: *"Just open the
studio with this style. And for the scenes … (24 seconds …) don't use that generic AI looking vector art of graphs. Try to replicate any graph you
see from these reference videos or ones from bankers … these colors are awful. Just use a neutral black or white or like a transparent type
graph. Yeah, and don't have him in a box. Then for [16.7 s] … It's the same scene with 2 different numbers. Just make sure to change it, and it's
black and white on frame 625. And then for frames 7.7 and 9, remove the red dots, change up the scenery a little bit so it doesn't look identical
to the other video. Again, same thing for 41.3 seconds … for 49 seconds, the spacing of the text is a little bit too far … Remove … the AI looking
box. Forbes, the world's richest, remove that. And then at the end scene, again, don't re-copy that same style at frame 53 seconds … remove his
… little head at 49.7 seconds in the bottom."* Each is a standing rule for every film in this style:
- **★ CHARTS ARE TRANSPARENT AND BLACK/WHITE.** No panel or card behind a chart, no purple/teal/orange: the bars and lines are black ink straight on
  the ground, with dashed hairline gridlines (rgba ink 0.18), small grey axis labels, a 3-px black baseline, black values; what was LOST is a
  dashed outline with diagonal black hatching (V42 `Grid`/`Bar`/`HATCH`: $177B → $133B with "−$44B"; the closes $204.64 → $152.55 as one black
  line drawn on "fell", "−25%" big in black). Real figures only. This replaces I.17's lavender panel / R1 colours.
- **★ THE PERSON IS NEVER IN A BOX.** A photo or clip of him has no frame, border, radius or shadow: its edges feather into the ground (`Card
  feather`, a radial mask from 55 % to transparent) — V42 Fortune's portrait and the 7.7 s hearing clip. Logos and object pictures may stay in
  cards.
- **★ TWO NUMBERS ARE TWO SCENES.** A second figure never reuses the first figure's scene with the digits swapped (V42's $177 → $133 roll on the same
  photo). The second gets its own layout: V42 `Dec1` — black and white type only, "by the first of December, / Forbes had him at" left-aligned, the
  old "$177B" in grey struck through by a black bar, the new "$133" huge and "billion" under it.
- **★ NEVER A COPY OF A REFERENCE LAYOUT; NO RED CORNER DOTS.** Use the references' grammar, never their exact composition or ornaments (R1's four red
  corner dots are banned). V42 7.7–9 s: the small line top-left, a big feathered clip, the name huge and left-aligned under it; on "Nvidia" the clip
  wipes away upward and the green wordmark rises on the bare ground (no tile). 41.3 s: white left-aligned lines above and below a vault picture
  on black — not R1's dotted box.
- **★ NORMAL TEXT SPACING.** A sentence is set with plain word spacing (no extra gap, no spaced-out "he   fell   out   of"); stacked lines sit at
  ~1.3× their size.
- **★ NO LABEL BOXES, NO NAME TAGS, NO LITTLE HEADS.** No "FORBES, THE WORLD'S RICHEST"-type caption, no ranking box, no small avatar/photo of him
  tucked at the bottom of a scene. V42 49 s = the sentence + "top 10" in grey, struck through on "He fell out".
- **★ THE ENDING NEVER REPEATS THE HOOK'S DEVICE.** The hook's type sandwich ($1 / bills / MILLION) is not reused for the final figure. V42 53 s =
  "$133" as a slab word with the RTX fan clip playing INSIDE the letters (`ClipType`, an SVG clipPath of the text), "billion" and "dollars." under it.
- **The Studio is rebuilt for the film Root points at** (`scratchpad/studio42.sh`: Main15, `vo_trimmed.wav`, and literal `media/…` paths shipped
  as well as media keys).

**19. ★★★★★★ REV 16 (Timur, 2026-12-05, V42 → Studio v29, NOT rendered, NOT submitted): "No, let's go back to the old style."** After seeing rev
15b, he rejected the clean motion-graphics style. **I.17 and I.18's LOOK is WITHDRAWN** (the R1 motion-graphics scenes, light grounds, the transparent
charts, the Inter Tight-only type sandwiches). The current editorial style is again **rev 14 (I.16, on the I.12–I.15 engine): real footage under the
type, slow 20-f cross-fades, shots ≥ 1.5 s, Inter Tight Bold lowercase captions with Anton figures and slam words, no flashes, no shake.** V42's
Root points at `Main11` again; `Main15` stays in the repo as history.
- **What still stands from I.17: the voice is never cut.** "The old style" did not bring back the pauses he had called "really bad": Main11 now reads
  the take's own onsets (`w(i) = WORDS[i][1]`, no `holds.ts`) and plays `vo_trimmed.wav` (1797 f). Where text then holds less than I.15 note 9's
  1.5 s, the layout carries it, never a pause in the voice.
- **"Go back to the old style" = the last version of the style he had before the change**, with every standing rule given since (here: the
  uncut voice) still applied — not an older render, and not a mix of the two styles.

**20. ★★★★★★ REV 17 (Timur, 2026-12-05, V42 → Studio v31, NOT rendered, NOT submitted): "No, go back to the even older style than this."** Asked
which, he picked **rev 12b — the v10 render** (I.12 + I.14: fast word cuts, the reference flashes/negatives/strobes, the artistic image chains,
the $1 / $100 note / MILLION hook on "about a million", Inter Tight + Anton). V42's `Main11.tsx` and `r11.tsx` are restored from commit 52e2180
byte for byte; the only change is the song — the Yeat track he asked for in rev 13 (`bed_yeat.mp3` at 0.165) instead of the FOCUS bed. The
voice is uncut (rev 12b already played `vo_trimmed.wav` on the take's own onsets). Rev 14's and rev 16's code is kept as
`scratchpad/Main11_rev14.tsx`, `r11_rev14.tsx`, `Main11_rev16.tsx`; Main15 (rev 15) stays as history.
- **For V42 the look of I.15 (rev 13), I.16 (rev 14), I.17/I.18 (rev 15) and I.19 (rev 16) is set aside by his choice**; the film is the v10 look
  again. What stays: the voice is never cut (I.17), the Yeat song (I.15), and every content/process rule.
- **★ A picture that is byte-identical code to a swept render is not rendered again:** copy its video stream (check the MD5) and re-render only
  the audio (`--codec=wav --props='{"solo":"audio"}'`), then measure the loudness and peak (V42 v12 from v10).
- **★ Before a hand-in, check the caption against the piece's brief** (V42: the brief bans a CTA asking for comments and gives the caption
  question — v10's caption had "Tell us in the comments").
- **When "go back" is ambiguous, ask which version** (name each with its render and what it looked like) rather than guessing; a wrong guess
  cost a round here (rev 16).

**21. ★★★★★★ REV 17b (Timur, 2026-12-06, V42 → Studio v32, NOT rendered, NOT submitted): "Show me the reference video you used to create this
style. Also, for all the images used, make sure that the main point of the image, the main subject, is clearly visible on screen."** (The five
reference reels R1–R5 were sent to him; the v10 style follows R1 most closely and takes its flashes, negatives and image chains from R3–R5.)
- **★ EVERY PICTURE SHOWS ITS MAIN SUBJECT, WHOLE AND READABLE, ON ITS SETTLED FRAME — in every film, every shot, chain links included.** The
  subject is the thing the picture is there for: the person's face, the logo, the chip, the card's fan, the building, the eye, the figure in a
  painting. It is NOT cut off by the 9:16 crop, NOT hidden under a caption, number or slam word, and NOT washed out by its look.
- **How to check (before every Studio handback):** dump the SHOTLIST (`out/shots.json`), take each shot's middle frame, build labelled contact
  sheets, and for every doubtful shot compare the SOURCE with the crop window drawn on it beside the rendered frame. Fix with `focus` (the
  subject's own x/y in the source), `start` (a passage of the clip where the subject is in frame), `push` (with the focus at an edge, the scale
  moves the subject away from the type: focus y 100 + a stronger push lifts a subject above a centred word), or a readable `look`. Then fresh
  stills at the shot's start, middle and end.
- **What the V42 audit fixed (12 of 94 shots):** the NVIDIA wall's eye logo held to the top of the frame (focus y 0 — its top touches the photo's own edge, so it cannot show more; a wall shot with headroom is the better pick next time); the chip clip showing the signature on
  the lid instead of the chip (start 20 → 75); the RTX card under $177 / $133 showing only its bracket (focus on the fan, clear of the channel
  bug); the HQ aerial with the building under "the whole company" (pushed in 1.3–1.4 from the bottom edge: the HQ large, above the caption);
  the NYSE trader's face under "25%" and unreadable as a threshold print (blue print, pushed from the bottom: face above the figure); the
  engraved eye under "LOSE" (pushed from the bottom: the eye above the word); the clock macro, the fan, the silicon disc and the eye macro
  centred on their subject; the Melencolia and eye-macro links taken off their washed-out negatives. 82 shots already read clearly.
- **A look never erases the subject:** a negative, threshold or cyan look is used only where the subject still reads in it (a white-on-white
  negative of a pale image, or a threshold print of a crowd, is replaced by the blue print).

**22. ★★★★★★★ REV 18 (Timur, 2026-12-06) — EVERY ANIMATION TYPE OF THE FIVE REELS, CATALOGUED FRAME BY FRAME; THE FILM LOOKS EXACTLY LIKE THEM,
ABOUT BANKERS. THIS OVERRIDES I.12 / I.14 WHERE THEY DIFFER (Anton, picture-only negatives, TV noise, shake, punch/whip/blur/drop cuts, grain,
pushes on clips).** His words: *"you need to scrutinize the animations within the video a lot more. Specifically, what happens in each
animations, categorize all the different types of animations separately, save their rules … the colors and specifically the font of the
text as well, how the text comes in, the animation of the text itself, the rest of the visuals, how they are structured as well, within the
pictures that are included, what's visible, what's not visible … You need to be looking at every single frame of these videos, trying to
perfect the rules … It needs to look exactly like in the reference videos, but about bankers. All the animations, they should be perfected."*
- **The evidence:** `Resources/style-editorial-reel/catalogue/R1.md … R5.md` (every frame decoded and seen on contact sheets; every effect
  read at full size; a full shot table per reel, 89–148 rows), `R{n}_evidence.jpg` (frame-by-frame strips of every animation type) and
  **`catalogue/RULES.md` — the cross-reel rule set by category (A transitions, B motion, C text entrances, D hold/exit, E type, F layouts,
  G colour, H pictures, I texture, J sound, K pacing, L the 15 build rules).** RULES.md is the authority for this style; REFERENCES.md is the
  older coarse read (its R4 section and the R1 "2×3 grid" are wrong — the catalogue corrects them).
- **★ TRANSITIONS:** the hard cut on the word between MOVING pictures is the grammar (61–114 a reel), type held across 2–5 cuts. The accents,
  copied exactly: 1-f full-frame negatives (type included — white → black; often the NEXT shot's negative one frame early), negative strobes
  (2–3 negatives on alternate frames), 2–10-f negative blocks, LOCAL negative boxes (a difference-white rectangle, 1 f, then a bigger one 2 f
  later), flat white flash frames (1–5 f) at FULL STOPS only, the next card cut in EMPTY with its first word 2–7 f later, a 1-f WHITE BOX of
  a tile's / framed clip's own size before its picture, tile builds (R5's 3×3 reveal of one clip), frame-grows (R2 78 → 100 % in 27 f; R1 in
  steps on words), at most 1–3 punch-ins (a scale jump, then an ease-out settle, no blur). **Never:** dissolves between scenes, slides,
  whips, drops, blur-ins as cuts, TV noise (no reel has it), screen shake (no reel has it, and Timur banned it), light leaks as a habit.
- **★ MOTION:** footage moves only by its own camera/subject — no push added on a clip; a still gets one slow move; composites (framed clips,
  sandwiches, cards with words) SHRINK ease-out (R1 −10 %, R3 1.6 → 1, R4 −10…−14 %, R5 −26…−30 %). **Every graphic move steps on twos and
  threes** (~12.5–15 unique images a second, verified on R1/R2/R4): type, frames, counters, grows and shrinks; footage runs at its own rate.
- **★ TEXT ENTRANCES:** a word is CUT ON whole, on its spoken syllable — in a pre-laid line (the first word off-centre, R1/R2/R4) or a
  re-centring build (R3/R5 white cards); captions over footage swap whole 1–3-word phrases. Named devices, each where its reel uses it:
  white-block typing (R1), typewriter with a thin bar cursor + giant pale echo (R4), 2-step fade + 25-px slide (R4), per-letter fade (R1's
  hook figure), colour flicker (R3 "$100"), slam entrances (cut / blur-clear + 1.31 → 1 / S-curve grow 0.48 → 1 / 1-f punch 128 → 100 % /
  blink with a blank frame). **Never:** rise-from-a-mask, bounce, overshoot pops, fades OUT; held type never moves.
- **★ TYPE:** Inter Tight throughout the sentence type — sentence case 500–600 at −0.06…−0.08 em (R1/R2/R4), captions 700 CAPS at −0.03 em
  (R3/R5), figures 800 at −0.06…−0.08 em (digits touching); **slam words in BEBAS NEUE caps (R3 glyph match; Anton retired — far too heavy)**;
  mixed scale (one huge word, tiny neighbours on one baseline). R1/R3/R5 have no shadow; Bankers uses R2's SOFT shadow over footage (never
  the old heavy halo) and nothing on cards. Numbers: "$1.26", "$133", no commas in rolling counters.
- **★ COLOUR:** grounds paper #FAFAFA, black #030303, the Bankers-blue card (the references' red card), ink #030303; the accent = Bankers blue
  #005DC8 with #7FB4F2 / navy; red only for a loss word. **Footage keeps its own colour** (no blanket "cool" grade), with whole-section
  treatments as R1's (one blue-duotone section, one B/W section) and per-link treatments inside art montages. A blue card never goes
  negative (its negative is orange); no grain layer.
- **★ PICTURES:** the literal noun, the subject large and whole (I.21), a face above the caption, framed clips showing the whole 16:9 picture.
- **★ SOUND:** a low hit under a slam word / strobe; the bed dips for 1–3 f before a slam (R5).
- **Scaling to 9:16:** a size measured as % of a landscape reference frame is translated by the frame WIDTH, a size up for the phone; a
  position as % of height keeps its %.

- **★ (rev 18 build, V42 → Studio v33) WHAT THE BUILD ADDED TO THE RULES:**
  - **A WHITE WORD-BUILD CARD CARRIES NO PICTURE** (R3's white cards, R5's final card): small caps re-centring word by word, then ONE big
    Bebas word ("AND HERE'S THE / THING."). This supersedes I.14's "a type card always carries a real picture" for that card family only;
    typing cards, inline-clip sentences and framed-clip cards keep their picture.
  - **NO DIFFERENCE-BLEND TYPE IN BANKERS.** R4's white-in-difference type turns YELLOW/ORANGE over a blue picture (the blue chain links);
    white type over footage and montages takes the soft shadow instead.
  - **A NEGATIVE NEVER LANDS ON A BLUE PICTURE** — not only the blue card: a blue-duotone link, the blue NYSE print or a clip with a blue
    backdrop (rtx_hero) inverts to orange/yellow. Put the 1-f negative, the strobe or the negative box on a neutral or B/W shot (V42 moved the
    "percent" box to the server clip on "November," and dropped the pre-negative into rtx_hero); a cyan link before a negative frame is made
    B/W first.
  - **A "pre" frame is the NEXT frame shown negative — its type included** (r11 Film11 draws the texts of f + 1 on a pre frame).
  - **A local negative box stays off the face** (I.21): put it on the background beside the subject.
  - **A held, centred figure never sits on a picture whose subject is centred** (V42's hourglass under "$61"): cut to a picture whose subject
    runs across the frame or sits above/below the type.
  - **The Studio bundles against an EMPTY public folder** (`studio42.sh` `--public-dir out/empty_public`): every medium is embedded or shipped
    under m/, and the 330-MB copy of `public/` each build left in out/ (never deleted, by the out/ rule) filled the disk.

**23. ★★★★★★★ REV 19 (Timur, 2026-12-06) — STRICT NUMBERS, RANDOMNESS AND SOUND EFFECTS. THE AUTHORITY IS `catalogue/RULES.md` M + N.**
His words: *"keep scrutinizing the reference videos because I still think that it's a little bit off. Just be very careful about the
animations, set strict rules to ensure that the videos that use this style come out exactly the way the reference videos are, okay? Take
into account randomness and this and that, everything. But also, I need you to implement sound effects … they have some sound effects that
make the video very satisfying to watch. I want you to analyze those sound effects using Earshot, completely scrutinize them as well, the
timing, everything. Keep in mind, sound effects, they remember the … rules for sound effects that I set … find appropriate sound effects
using either Epidemic Sound or Openverse and implement them into the video."*
- **★ The evidence:** V42's v13 preview measured against R1–R5 with ONE detector on all six films (`catalogue/review13/REVIEW.md`: 17 ranked
  differences with frame numbers; its scripts in `review13/py/`, sheets in `review13/sh/`) and five sound reports
  (`catalogue/sfx/SFX_R{1-5}.md`, mid/side spectra frame by frame; `sfx/tools/sfxscan.py`, `sfxzoom.py`). The rules are written into `Resources/style-editorial-reel/catalogue/RULES.md` as **section M (18
  strict rules with numbers and seeded randomness)** and **section N (sound)**; sections B, C10, A10, E, F and J were corrected where the
  measurements proved them wrong (R1/R2/R4 step the WHOLE picture; R3's slam blur is 1 f; R2's grow is on paper; the hook figure is 500–600
  with gaps; the counter counts UP; there are no designed pre-slam dips).
- **★ The rules in one line each (RULES.md M):** two cadence families, one per stretch — stepped (the whole picture on 2-2-3, 55–85 % of the
  film) or full rate (graphic moves every frame, stills frozen or ≤ 3 %); a sentence of ≥ 3 words is SMALL (cap 2.6–4.5 % W, ≤ 55 % W,
  ≤ 2 lines) and lives on a flat card (35–45 % card share); ≤ 3 figure moments, each a different device, weight 500–600; the hook sandwich
  fills ≥ 65 % H with a 3-note fan covering 35–50 % of the figure; inserts 36–66 % W, floats 8–25 % W, stuck photos 8–15 % W; ONE montage a
  film; ≥ 20 % of the runtime on the subject on video + one 3.5–5.5-s breather; ≥ 2 bursts and ≥ 3 calm windows a minute, CV ≥ 1.2; one B/W
  and one blue stretch; R1's typing card and R4's typewriter to their measured sizes; R3 slams blur 1 f and move every frame; the counter
  counts up; the frame-grow starts at 78 % on paper; build cards carry no picture; a hard cut into the close; card type at 46–54 % H.
- **★ RANDOMNESS IS SEEDED (the same every render):** footage→footage cuts sit −3…+1 f off the word onset ({0: 40 %, −1: 25 %, −2: 15 %,
  −3: 10 %, +1: 10 %}, `cw(i)`); montage links 2–5 f ({2: 60 %, 3: 30 %, 4: 7 %, 5: 3 %}, never more than 3 equal in a row, `montR`); the
  counter's values rise in ≥ 80 % of steps from 5–20 % of the target (`countVal`). Words, flashes, negatives and slams are never random.
- **★ SOUND EFFECTS ARE PART OF THIS STYLE (RULES.md N), under Timur's own rules first:** rule 18 (each effect linked to a visual, starting
  on its first frame and ending when the move ends — where a reel offsets an effect, Bankers puts it ON the frame), rule 16 (subtle,
  −16…−24 dB under voice + bed; never re-level the film, no ambience bed), rule 17 (no ping), §2.5.3 (no riser, ever — though every reel
  uses one). One sample per kind, reused: click (R5, each word cut on a card; a train on a strobe), double-click (R1, a burst of hardware
  cuts), thump (R3, the hook figure's landings), soft down-sweep (R2, a picture arriving), whoosh (only on a frame-grow), wide low boom
  (R2/R4, 2–3 section turns), impact + sub drop (R3, the loss slam). Front-loaded; nothing on footage cuts, negatives, flashes, montage
  links, typing or the typewriter; nothing in the last 2 s. The bed is switched, never ducked smoothly: under the counter it drops and
  slams back 1 f after the landing, and ONE 3.5–4-s music drop-out in the last third is the breather (Film11 `bedCuts`).
- **★ Sources:** Openverse (CC0 / CC BY only, the HQ preview files; a CC BY author goes in SFX_SOURCES.md and the post caption) — Epidemic
  Sound has no connector here. Openverse throttles anonymous use (100 a minute, 1,000 a day per IP; every request while throttled extends
  the wait): one cached request per query, queued and waited out, never worked around. Earshot is a Claude Code notification-sound plugin;
  it cannot analyse audio — the analysis is ffmpeg + numpy (mid/side band levels, spectral flux, zoom sheets).
- **★ Ask Timur before going past his rules:** the references' risers (all five reels) and their loudness (booms +3…+14 dB band power over
  the voice) both exceed Bankers' rules; V42 keeps rules 16 and §2.5.3 until he says otherwise.
- **★ THE KIT AS BUILT (V42 rev 19, Studio v34):** eight Openverse files in `public/sfx/` — `ov_click` (Gee-Jay, CC0), `ov_dclick` (pbimal, CC0),
  `ov_thump` (mpuffenbarger's body + SamsterBirdies' 3–9 kHz click, both CC0: 3 f, the click 9.4 dB under the body as R3's), `ov_sweep`
  (GameAudio, CC0, reversed + pitched: 1.0 kHz → 600 Hz in 10 f), `ov_whoosh` (ludvique, CC0), `ov_boom` (Rizzard, CC0, wide tail),
  `ov_impact` (original_sound, **CC BY 3.0 — credited in CAPTION.txt**), `ov_subdrop` (uzerx, CC0, 72 → 48 Hz). Every source and cut is in
  V42's `SFX_SOURCES.md`, the table with each file's measured shape in RULES.md N4. 37 cues; every one measured −16.1…−23.1 dB under voice +
  bed by `scratchpad/sfxmix42.py` (medians: boom −17.0, click −18.0, sweep −19.1, whoosh −19.0, thump/impact/subdrop −19.6, dclick −19.7);
  the GONE impact + sub drop together −16.1; the mix peak −0.8 dBFS with or without them. Run sfxmix42 after every cue or level change.
- **Openverse in practice:** the anonymous quota (1,000 requests a day per IP) ran out mid-search; the queue (`ovqueue2.sh`, one cached request
  per query) waited it out. Wikimedia's upload host refuses some LL-Q pronunciation files (403): skipped, not worked around. A kind with no
  clean match is built from two CC0 files (V42's thump: one file's body, another's high-passed click) and both are credited.
- **From Video 10 of 15 on, clone V42 rev 19** (r11.tsx + Main11.tsx + SfxLayer's sound kit), not rev 18.

**24. ★★★★★★★ FOOTAGE AND MUSIC OPTIONS (Timur, 2026-12-06).** His words: *"Make sure in the footage that you use that there's a main
subject, and the footage preferably should not be shaky. The footage should be high quality footage that is not shaky. If it is shaky, try
to stabilize it yourself. Also, for the music, I want a different option. I want more options. Give me songs that we've used with bankers in
the past, and also find me 5 songs that sound similar to the ones used in the reference videos. They do not have to be copyright-free songs.
They can just be regular songs. They should be regular songs."*
- **★ EVERY CLIP HAS A MAIN SUBJECT** (I.21 for video): one clear thing the shot is about, whole and readable in the 9:16 frame for the
  passage used — never a wide shot of nothing in particular, a crowd with no centre, or a blur.
- **★ HIGH QUALITY AND STEADY.** ≥ 1080p (I.8) and NOT SHAKY. Every clip's camera shake is measured before it goes into a film
  (`scratchpad/stab42.py --measure` in V42, below: the camera's frame-to-frame motion over the passage the film plays, its jitter = the
  distance from a quadratic fitted to the 15 frames around each frame, in pixels of a 1920-wide frame; the 9:16 cover crop shows it ×1.78). A steady pick beats a shaky one; a clip that must stay and shakes is
  **STABILISED BY US**, saved beside the original as `<clip>_stab.mp4` (same size, frame count and rate, so `start`/NF stay valid), media.ts
  pointed at it, and measured again. Deliberate camera moves (a slow pan, a dolly, an orbit) are not shake and are kept — the stabiliser
  smooths the jitter, not the move.
- **★ HOW (V42 rev 20, the tools to reuse): MEASURE THE PASSAGE, NOT THE CLIP; STABILISE ONLY THE PASSAGE; ZOOM ONLY FOR THE 9:16 WINDOW.**
  - Measure each shot's used source frames (`start` … `start + length`), never the whole file: `python3 -I scratchpad/stab42.py --measure
    clip:a-b …`. It fits a similarity (shift, roll, scale) to a 4×4 grid of block motions and drops the blocks that disagree, so a hand, a
    card or a sled moving through the shot (its SUBJECT) is not counted as camera shake; jitter = the distance from a quadratic fitted to
    the 15 frames around each frame (a pan or an ease fits the quadratic). < 1 px steady, 1–2.5 slight, > 2.5 SHAKY. (`shake42.py` is the
    first, translation-only version — a moving subject inflates it; a moving-average detrend counted the ends of a fast pan as shake.)
  - Stabilise with `python3 -I scratchpad/stab42.py clip:a-b@focusx …` (one argument per passage the film plays): each passage's path is
    fitted (quadratic, a line under 14 f) and every frame moved back onto it; ONE static zoom per clip, the smallest that keeps the 9:16
    window the film shows filled (607 of 1920 px at the shot's focus x, ±24 px); one bicubic resample; x264 crf 16. V42: zooms 1.005–1.06
    (1.125 for q_super's two passages, 1.23 for the clip inside STRAIGHT.'s letters).
  - ⚠ **Plain vidstab over the whole clip is NOT used:** it zoomed 1.3–1.6× to hide the borders of its biggest correction anywhere in the
    file — in a 9:16 crop that is the softness of a 720p source (I.8), and qct_board's arm made it zoom into the arm.
  - **A clip shaky in every window is replaced, not forced:** V42's qct_rack (handheld, 2.8–9 px in every 22-f window) gave its blue-section
    shot to rtx_line (a tripod shot, 0.1 px) and kept only its steadiest 8 frames (the NIC card, stabilised to 0.46 px) in the burst.
  - **A passage that is mostly an arm or a hand has no main subject:** V42's v_board moved from start 10 (a forearm over the server) to
    start 90 (the board's sockets and heatsinks). Check every changed shot on a still (the subject whole, clear of the caption).
  - **The camera is judged on the background:** rf_hands' hands move but its camera is still (0.02 px) — not stabilised (the zoom would
    only cost sharpness).
  - V42 result: 12 clips stabilised (q_super, qct_chip, q_board, qct_rack, q_mgx, qct_board, q_sled, rf_install, q_riser, qct_dimm,
    b_stack, qct_nic), every used passage ≤ 1.9 px (was up to 9.4 px), the steady clips left as they were.
  - ⚠ **V42's `scratchpad/usecount42.py` only reads the old Main.tsx** (rev 1–10). Since rev 11 the use guard is Main11's own GUARDS block
    (it throws on load if a key is used 3× or twice within 3 s; INNER lists the clips inside type components) — a still or render proves it.
- **★ MUSIC: OFFER OPTIONS.** When the song is open, give Timur (1) the songs Bankers has used (the Song Shelf,
  https://claude.ai/artifact/KiEAxwjT2zAsHDgg5MWD5d) and (2) five REGULAR songs (commercial releases are fine, his word) that sound like the
  references' beds (`catalogue/sfx/SFX_R1–5.md` §1: dark minimal 808 trap, 72–152 BPM, pads, no ducking), each measured against them, with
  a preview to listen to. He picks; the picked song is matched AS HEARD to the bed it replaces (the song rule above). ⚠ A commercial song is
  his call on rights (as the Yeat track).
  - **How they were found (V42 rev 20, `scratchpad/music/bedfeat.py`; candidates and measurements in `scratchpad/music/cands.json`, `feats.json`):** candidates from the iTunes Search
    API (its 30-s previews; a generic User-Agent; it throttles with 403 — calls ≥ 6 s apart, waited out), each measured for tempo (flux
    autocorrelation), hats (16th / triplet / 8th lags), sub sustain, stereo width, centroid and bass notes (a 16384-point FFT; the STFT's
    10.8-Hz bins pinned every song to F/C/A). The references' own beds are read from the catalogue (SFX_R1–5 §1), not re-measured: the
    voice and SFX over them pull the tempo off (R1 read 130.8 instead of 90.57).
  - **The five (Song Shelf v3, "Five regular songs like the reference reels"):** R1 → Starboy (The Weeknd feat. Daft Punk, 186/93 vs 90.6;
    dark synth + held 808 sub, quiet hats); R2 → goosebumps (Travis Scott, 130 vs 130.0; 808, claps on 2 and 4, busy hats, wide pad); R3 →
    HIGHEST IN THE ROOM (Travis Scott, 152/76 vs 151.7; pad drone over a long 808); R4 → Moonlight (Instrumental) (XXXTENTACION, 128 vs 124;
    808 on A/A#, as R4's A1/A#1); R5 → Lucid Dreams (Juice WRLD, 84 vs 83.2; mono 808 under a guitar loop). Runners-up: XO TOUR Llif3 (Lil
    Uzi Vert, 155/77.5, E/F# bass like R3's) and Too Many Nights (Metro Boomin & Future, 88 vs R1's 90.6). Only Moonlight is an
    instrumental; the others have vocals, so an instrumental version (none found on iTunes for Starboy or goosebumps) or Timur's OK on a
    vocal under the voice is needed.
  - **The Shelf is kept current:** each film's song goes into its "Song by video" table and the ranked list (longest-unused first) when
    the film is done.
  - **★ No song from the previous two videos (Timur, 2026-12-26).** "I don't want it to be repetitive with the previous two videos, so I should not have the song of the previous two videos."
    Leave both out of the options you offer, and never carry the last film's bed over as the default.
- **Publishing a Studio: one artifact version holds at most 256 MB** (V42 rev 20 hit it: the m/ folder kept every clip ever shipped).
  Compare the build's `m/` with the artifact's file listing and pass `null` for the m/ files the film no longer uses; send the new clips
  in publishes under 64 MB each, the new bundle in the LAST one (a bundle published before its clips points at files not there yet).
- **A render on a nearly full disk (V42 rev 20, 430 MB free):** hard-link only the media the film uses into a slim public folder
  (`cp -al` / `ln`, no space), bundle ONCE against it into `/tmp/remotion-webpack-bundle-<rev>`, and render every chunk from that bundle
  (`npx remotion render <bundle dir> …`) — `render src/index.ts` copies the whole 400-MB public folder for every chunk
  (`scratchpad/render_chunks20.sh`).

**25. ★★★★★★★ SOUND EFFECTS LIKE THE REFERENCES, THROUGH THE WHOLE FILM — AND THE ARTEMAS SONG (Timur, 2026-12-06, V42 rev 21).** His words:
*"Won't you hear in the reference videos that there are a ton more sound effects throughout the entire video? I want you to implement those
kinds of sound effects. Also, for the song, let's do the one I attached"* — his answer to rev 20's question (the references use a riser in
every reel, and their booms are louder than rule 16 allows: keep the rules or follow the reels?).
- **★ FOR THE EDITORIAL REEL STYLE THIS SUPERSEDES rule 16's −16…−24 dB, §2.5.3's "no riser" and I.23 / RULES.md N's "front-loaded,
  nothing on footage cuts, negatives, montage links or typing".** Rule 17 (no ping) and rule 18 (every effect linked to a picture event and
  starting on its first frame) stand. The 3-D World and older styles keep rule 16 and §2.5.3.
- **★ THE REFERENCES' KINDS, ALL OF THEM, WHEREVER THE MATCHING PICTURE EVENT IS** (`catalogue/sfx/SFX_R1–5.md`):
  - risers (≈ 40 f, R3/R5) under a line, cut dead on a section's cut — 4–5 a film: into the first figure, into the song's drop, into the
    loss slam, into a section's black gap, into the final image;
  - short swells (10–12 f, R2/R1) into slams, punches and flashes;
  - a sub boom on the cut a riser leads into, and a short sub hit (the boom cut to 8 f) on slam words;
  - R3's impact + sub drop on the loss word, and thumps on figure landings;
  - R5's click per word cut on a card, and click trains on strobes and tile builds; R1's double-click on picture carousels and bursts;
  - ticks on counter steps, typed words, figure units and every montage link (a train under the riser);
  - R1's glitch on negative frames, negative boxes and strobes;
  - R2's down-sweep on a photo popping in, and R2's whoosh on a frame-grow;
  - R2/R5's switched bed holes (2–3 f) before slams and on black gaps, besides the counter's 40 % bed and the one breather drop-out.
  V42 rev 21: 135 cues over 59 s, from frame 11 to the black hole (rev 19 had 37, front-loaded).
- **★ AT THE REFERENCES' LEVELS, ONE LEVEL PER KIND** (the reels use one sample at one level): Main11's `LV`, set with
  `scratchpad/sfxmix42.py`, which now prints each kind's median against voice + bed and the multiplier that reaches its `TARGET`:
  clicks and double-clicks −11 dB, ticks −15, glitches −12, risers −7 at their end, swells −9…−11, booms −5, hits −7, the impact −6, sub drops −7,
  thumps −9, sweeps and whooshes −10…−12. The reels: clicks −9…−11, ticks −10…−22, swells −10…0, down-sweeps −14…−1, booms +3…+8 in the sub band.
- **★ THE VOICE STAYS ON TOP.** No cue is louder than the voice in its 300 Hz–3 kHz band while a word is spoken (sfxmix42's "band vs vo"
  column; a gap in the voice reads +40, which is fine). V42 held five cues down: the notes' sweep under "a", the burst's last click under
  "power", the swell under "October,", the $44 thump, and the TOP 10 photos (ticks instead of sweeps). The mix: −19.2 LUFS integrated
  (−19.5 without the new cues), peak −2.7 dBFS.
- **★ A RISER ENDS ON ITS FILE'S LAST SAMPLE.** The samples are cut so the build ends with the file (ov_riser 42 f, ov_swell 12 f), and
  `into(kind, cut)` places one at cut − length with no fade. It stops dead about 1 f before the picture cut (AUDIO_LEAD; R5: −0.5 f), and
  the boom, the hit or the slam takes over on the cut.
- **The new samples (all CC0, V42's SFX_SOURCES.md):** ov_riser (rhythmpeople "Rpeople_RevCrash2"), ov_swell (burnttoys
  "cymbal-reversed-glassy-resonance"), ov_glitch (JacksonMiller0 "Glitch 01"), ov_tick (the kit's ov_click high-passed at 3 kHz). They are
  cut by `scratchpad/sfx21_mk.py`.
- **★ THE SONG is Timur's attachment, Artemas "i like the way you kiss me" (Instrumental)** → `public/bed_artemas.mp3` (142.8 s, a −9.6 LUFS
  file).
  - It plays at 0.173: Yeat's 0.165 + 0.4 dB, because its steady part measures −9.5 against Yeat's −9.1 (matched as heard).
  - It starts from frame 1 of the file (`bedStart`, Film11's new prop), so its first kick (6.47 s) lands on "That's" (f193) after the
    quiet intro under the hook; the bed hole before it and the riser into it make that the film's drop.
  - ⚠ It is a commercial song, so the rights are Timur's call, as with the Yeat track.
  - From Video 10 of 15 on, "the previous film's song" means this one unless he names another.
- **★ AN AUDIO-ONLY REVISION REUSES THE SWEPT PICTURE (I.20).** V42 v16 = v15's video stream bit for bit (same MD5) + a new audio-only render
  against a slim public folder (voice, song, sfx and brand: 14 MB, 21 s to render). v15's MP4 checks hold for its frames. The audio is
  checked for loudness, peak, clipping and sync: the MP4's quarter-frame envelope against sfxmix42's offline mix, lag 0, correlation 1.0.

**26. ★★★★★★★ THE SUBJECT CENTRED AND WHOLE, MORE OF THE PERSON ON VIDEO, AND OFFICIAL "NEWS-LEVEL" FOOTAGE ONLY (Timur, 2026-12-06, V42 rev 22).**
His words: *"for some of the scenes where footage is used or the pictures are used, the subject is out of frame. Like maybe a graphics card is
displayed horizontally rather than vertically, and that sort of leaves the main part of it out of frame … ensure that everything is like in all
the scenes, in all the footage scenes and the pictures, the main subject is actually centered on the video. And I want like more sort of footage
throughout the video, maybe footage from news pages or whatever … maybe 2 or 3 more scenes with footage where for example, if it's talking about
Jensen Huang, it's him walking or something like that with reporters there or something, or talking"*; then: *"it should be more like news level
footage. Like official footage … or reporter footage, not just some random footage of some NVIDIA GPUs filmed with a handheld camera. Because
that looks bad. It needs to look a little more official … not just like handheld, shaky camera, low quality footage. More like the type of footage
that they put on news … analyze the reference videos themselves as well."*
- **★ EVERY FOOTAGE AND PHOTO SHOT SHOWS ITS MAIN SUBJECT WHOLE AND CENTRED in the 9:16 frame** (a stricter I.21): not a slice of a landscape
  object, not a corner of a card, not an arm. A wide subject (a card lying flat, a long board, a rack row) is shown WHOLE — scaled down to the
  frame's width over a blurred fill of the same shot — rather than cover-cropped into a fragment.
  - **The tool (r11 `subjGeom`, Main11 `sj()` / `art()`):** each shot carries its subject's box in the source (`subj: [x0, y0, x1, y1]`,
    0–1), and the engine scales and places the picture so the box is centred on an anchor (`sa`, default x 540, y 800 above the caption) inside
    `maxw` × `maxh` of the frame; whatever the picture does not cover is filled by its own blurred copy (`fill: "blur"`, or "black").
  - A sub-1080p clip is never enlarged past `maxs` 1.35 (NASA B-roll) / 1.5 (the 720p hearing), so I.8's sharpness rule holds.
  - Check (`scratchpad/dump22.mjs` → `audit22.py` → `stills22.mjs`): stills of every changed shot at its start, middle and end, on a contact
    sheet; any shot whose subject is cut off, off-centre or under the type is reframed or replaced.
- **★ THE PERSON ON VIDEO, 2–3 MORE TIMES, IN NEWS-TYPE MOMENTS.** Huang standing for the oath with the press behind him, seated behind his
  name plate, and the press pack swarming the witness table at adjournment — on the lines about him and his fortune. V42 rev 22: seven Huang
  footage scenes (sh_b, sh_oath, sh_c, sh_f, sh_seat, sh_g, sh_scrum).
- **★ "NEWS LEVEL" = OFFICIAL, STEADY, WELL-LIT FOOTAGE.** That means the person in official settings (hearings, keynotes, interviews, stage)
  and the product shot by its makers or in a studio: whole, centred, on a plain ground, on a tripod or slider. It is what the references use:
  R1–R5 cut keynote/stage/hearing footage of the person, archival event footage, data centres and literal product shots.
  **Never** handheld expo-floor clips, fan vlogs or shaky phone footage, however on-topic. V42 retired every Charbax/QCT booth clip and the
  눈쟁이 Computex vlog.
- **★ LICENSED ONLY — A NEWS BROADCAST IS NOT.** Clips ripped from news channels stay banned (rule G). The licensed equivalents are:
  - Congress's own cameras (public domain; the Senate hearing gives the oath, the name plate, the press scrum, the room's wide shot);
  - the White House / NASA / NARA;
  - studio product B-roll under CC BY (ZMASLO's RTX 5090 on a white sweep / in the dark, Geekerwan's RTX 5080);
  - NASA's tripod/dolly B-roll.
  Say so to Timur when he asks for "news footage".
- **How the footage was found (V42 rev 22, the tools to reuse):**
  - `scratchpad/fetchseg.sh <url> <start> <dur> <out>` (V42) reads ONE continuous `-c copy` segment of the 3.5-hour hearing file. Per-frame remote seeks broke on
    AV1 ("Missing reference frame") and drew Commons 429s. It waits out 429 with long pauses and is never worked around.
  - Decode the segment locally and sample it at 1 fps on a contact sheet.
  - Find camera cuts with the mean-abs difference of a 160×90 grey decode (> ~25 is a cut).
  - Measure each passage with `stab42.py --measure` (every rev 22 passage ≤ 0.25 px).
  - Cut at crf 16, write NF from the measured frames, and register the clip in media.ts with its credit.
  - A passage whose subject leaves the frame (rf_install, rf_peg, rf_hands, rf_cable) or that is mostly a hand or an arm (a_dimm) is dropped,
    not reframed.
- ⚠ **(rev 22 sweep) A WHITE FLASH NEVER LEAVES ONE FRAME OF PICTURE BEFORE A WHITE CARD OR A PAPER GROW.** Two full-stop flashes (d 2) ended one
  frame before the next white card ("dollars.", f512) or paper frame-grow ("world.", f1506): white, ONE dark frame of the outgoing shot, white —
  the white/dark/white flicker of I.11's sweep note, in v15 and v16 unnoticed. A flash that precedes a light shot runs up to that shot's first
  frame (both now d 3). The MP4 check lists every one-frame dip > 40 levels below both neighbours (`scratchpad/mp4check22.py`); each one is
  matched to a designed strobe/negative in FXLIST or fixed.
- ⚠ **(rev 22 sweep) A NEW OR REFRAMED SHOT IS CHECKED AGAINST THE NEGATIVES THAT LAND ON IT.** Swapping clips moved two teal/blue pictures
  under existing negatives: the GPU die under the "one" strobe and the NASA cables under the "hour." negative, both turning orange (I.22).
  For every changed shot, list the FXLIST negatives (pre / inv / strobe / nbox) inside it (`scratchpad/fxdump22.mjs`) and look at those
  frames in the MP4; fix by cutting ON the word so the strobe starts on the neutral shot (cw → w), or by giving the shot `look: "bw"`.
- ⚠ **(rev 22 sweep) A CLIP'S PASSAGE MUST MOVE.** rtx_die is an eased push that stops at its frame 20; `start: 60` played 11 identical
  frames. Before picking `start`, measure the clip's own frame steps (mean-abs on a 160×90 grey decode) over the passage. The MP4 check
  flags ≥ 4 identical frames inside a footage shot; only montage stills and the close may hold.
- **★ "RENDER AND GIVE CAPTION" (Timur, 2026-12-06, after the v17 preview)** = the FINAL render of the approved cut, rendered fresh from
  ONE bundle of the committed code (never stitched from preview chunks of earlier bundles), named as a final (`…_v<n>.mp4`, no `_preview`),
  with its `.srt` and `_caption.txt` beside it in delivered/ and the caption text pasted in the reply, ready to post. The full MP4 sweep runs
  on it (frame-by-frame against the preview it replaces, flash.py and tabflicker.py on the decoded frames, fresh stills vs MP4, audio). It is
  NOT handed in or submitted: that still waits for his "hand in". The caption follows the brief's caption rules except where the piece's own
  script overrides them (V42: no "Tell us in the comments." — the script bans a comment CTA and gives the question).

## ★★★★ 2026-11-25 — THE BANKERS 3-D WORLD STYLE (Videos 38–41; CURRENT AGAIN from 2026-12-18 — see the 2026-12-18 section)

> **Timur, 2026-11-25:** the client asked to experiment with new styles to get more views. He sent 8 reference reels (a 3-D explainer
> channel, "SizedUnderstood") and said: *"examine them with great detail, and copy their style … what visuals they use, what background …
> which kind of visual it uses, what is the structure, where it uses specific visuals, where it uses real footage … what kind of animation …
> the new style has a main accent on 3D visuals and like a 3D world and atmosphere … all of the scenes should be in that style … but the
> main rules of the bankers should be kept"* — keep the Bankers logo (the bottom watermark and the end), the main colour BLUE ("really,
> really important") and the fonts. **Every scene of a new video is in this style; never a mix of the old and the new.**

**Where the evidence is:** `Resources/style-3d-world/` — `R1.md … R8.md` (per-reel, beat-by-beat breakdowns: timeline, transitions, overlays,
captions, look, real footage, pacing, audio, with measurements), `ref_R*_overview.png` (a frame every 3 s of each reel), `ref_captions.png`,
`ref_overlays.png`, `ref_detail.png`. The 8 reels: R1 Mercedes headlight (night road), R2 Microsoft undersea data centre, R3 COMAC electric
plane, R4 GTA 6 preload/servers, R5 Lamborghini V12 gearbox/e-motor, R6 Spanish train crash (LZB), R7 USB-C $10 vs $69, R8 traffic-light
induction loop. All 720×1280 at 30 fps, 63–98 s, −14.1 LUFS.

### A. KEPT FROM BANKERS (non-negotiable)
- **The logo:** the 30 % Bankers watermark at the bottom of every frame (§2.5.4) and the **BANKER$ close** at the end (§2.4). The references'
  "Follow" card is NOT copied — the BANKER$ close replaces it.
- **Blue is the main colour.** The references' single accent is lemon yellow (#F5FB14); in Bankers it is the **light blue** (`#7FB4F2` on
  overlays, `#B3CEEF` / `#4D8ED9` for glows in 3-D). The world is lit at **blue hour / night in the Bankers blue family** (cool key
  `#DCE8FA` from the upper left, navy hemisphere fill, pale-blue rims, navy fog `#0A2A52`, a sky from navy zenith through the logo blue to
  a pale horizon glow). Warm colour only in small practical lights (lamps, lit windows) and real objects' own small accents; red only for a
  failure/suspicion (the references' rule too); green only for money added.
- **The fonts:** captions and labels in **Figtree** (the house subtitle face — close to the references' geometric sans), big figures in
  **Anton**, the hero accent word in Instrument Serif italic.
- Content rules (CONTENT.md): fact-checked lines, dates never relative, no advice, no bias, no AI images of real people, real photos only
  credited, labels ≤ 4 words, figures only from FACTCHECK.md.

### B. THE GRAMMAR (copied from the references; measured)
1. **One continuous voice-over over ONE 3-D world.** No title card, no intro: frame 0 is already the hero 3-D shot with the first caption
   word. The voice runs to ~0.7 s before the close. Story shape: surprising claim (0–5 s) → proof it is real (a named product/place, a
   photo) → the mechanism in 3–5 steps, each with its own picture → a twist at ~55–65 % ("But why…?") → numbers/caveats → a one-line
   payoff that CALLS BACK to the opening image.
2. **A new visual idea every 2.2–3.3 s** (27–38 per film): a new framing, a reveal, a new object, a label, a counter. Every new sentence gets a
   new picture within ~0.5 s. A new label or counter every 1–2 s.
3. **The camera moves 70–90 % of the time:** slow, smooth push / dolly / orbit / follow / crane (≈ 2–15 % of the frame per second),
   eased; 0.2–1.2 s quick travels only between ideas. No static hold over ~4 s unless something in frame is animating.
4. **One world, one hero model, "home base" shots** that recur 3–5 times. Every explanation happens ON or INSIDE the real object:
   cutaways, **x-ray glass shells**, exploded views, macro close-ups, top-down diagram views of the same world, mass instancing for scale,
   everyday metaphors (balance scale, taxi meter, padlock and key).
5. **The signature reveal:** solid object → its shell turns to clear glass in 0.15–0.4 s (white rim light) → the camera pushes inside → a
   cutaway / exploded view → the active part GLOWS in the accent → a label → a counter → pull back.
6. **Transitions:** mostly continuous camera through the world, or a 0.2–0.5 s dissolve; 2–4 signature moves per film (push THROUGH an object
   into its inside; a shell turning to glass; through a boundary like a water surface or haze; real footage match-dissolved into the same
   composition in CG; an object morphing/folding into the next). Hard cuts only when motivated (a flash, an object passing the lens) —
   in our engine a push INTO a surface that fills the frame lands on a matching close-up (`cut: true`).
7. **Look:** clean, stylised-photoreal CG (real proportions and real logos, simplified detail, no grime); soft low-contrast key with
   haze/fog for depth, mild bloom on everything emissive, depth of field only on macros, a strong vignette, the lower 25–30 % of the
   picture pushed dark for the captions. One world, one light, one time of day per film (or per place). One saturated hero colour on a
   desaturated world.
8. **People:** rare and stylised in the references (hard hat, sleeves, disembodied hands). **In Bankers: none modelled** — real people appear
   only as credited real photos.

### C. THE CAPTION (karaoke — `src/w3d/karaoke.tsx`)
- Centred; a one-line chip's centre at **68–70 % of the height (≈ y 1310–1345 at 1920)**; two-line chips grow upward; never more than 2
  lines; max line width ~62 % W.
- Figtree ~56 px at 1080 wide (the references' 36–40 px at 720). **Word by word:** each word fades in (~0.1 s) on its voice onset; the
  CURRENT word is white bold, SPOKEN words grey regular (~#9AA6B6), FUTURE words hidden.
- Each line on its own dark translucent pill (black ≈ 70 %, radius ~9 px, padding ~12 px).
- **One keyword per chip** (a number, the noun being explained, or the twist's verb) inside a 2–3 px outline box with two filled dots
  on its top-left and bottom-right corners — in the Bankers light blue, not the references' yellow.
- Chips of 1–6 words (median 3), on phrase boundaries, ~0.6–2 s each; numbers shown as numerals ("$3,600", "1,900", "2011").

### D. OVERLAYS (`src/w3d/overlays.tsx`)
- **Safe zones:** panels, counters and photo cards in the **15–35 % height band (y ≈ 290–670)** with 3–9 % side margins; nothing in the
  caption band (y ≈ 1180–1460); keep the top ~220 px clear of text (Reels UI).
- **Labels (`Tag`):** small caps (Figtree 700, ~24–30 px) on a dark chip (~90 %), a 3–5 px left accent bar, a 1–2 px white leader to a
  6–8 px ring on the tracked 3-D point (projected through the live camera every frame); in over ~0.2 s on the spoken noun, hold 1–5 s,
  fade out. Bar colours code meaning: light blue = the key thing, teal = OK/data, amber = power/speed, red = failure/limit.
- **Counters (`Counter`):** a tiny caps label above a big figure with a small unit (hero ~100–115 px, in-scene ~55–60 px); they always ROLL
  (≈ 0.6–2 s) and land on the spoken word; optional thin progress bar.
- **Running pill (`Pill`):** for cumulative stories (cost, count, time) a top-right pill that keeps a running figure for most of the film
  (R7's price counter); each addition slides in as a "+$N" chip.
- **Real photos / footage (`Inset`):** only to PROVE something is real (the named person, product, document), 1–4.5 s each, ≤ 17 % of the
  runtime: a 16:9 card ~92 % W at the top over the running 3-D shot, or a white-bordered card ~85 % W, with a small grey credit
  ("Photo: CBS News / 60 Minutes"). A reconstructed event gets a small persistent disclaimer pill above the captions.
- Highlight geometry: thin accent rectangles / corner brackets tracked to 3-D objects; a strike line through a debunked number.

### E. SOUND
- The references: wall-to-wall voice, tight edit, mastered at −14 LUFS (LRA ~2 LU); a soft ambient/electronic pad 20–30 dB under the
  voice; almost no sound effects (a rare swoosh or impact swell). **In Bankers the bed follows Timur's 2026-11-25 ruling** ("the song is not
  heard at all … make it louder"): the song sits ~3.5 LU under the voice and is audible on phone speakers (Video 37 rev 3); effects stay
  sparse and quiet — one soft whoosh per big camera travel, a context sound only for a visible action.

### F. THE ENGINE (`src/w3d/` in Video 38 — clone it for every film in this style)
- **WebGL through `@remotion/three` 4.0.315 + `three` 0.169 + `@react-three/fiber` 9.1.** Headless Chrome renders it with SwiftShader
  (`chromiumOptions: { gl: "swangle" }`), ~7–9 s per 1080×1920 frame; render single-tab, plan 4–6 h for a full film.
- `kit.tsx`: `World3D` (ACES tone mapping, sRGB, soft shadows, a RoomEnvironment for reflections, FogExp2), ONE camera for the film
  (`makeCam(shots)`: `{a, b, pos, target, fov, arc, cut}`, smootherstep, a tiny drift), `projectWith` (the same camera maths for the HTML
  overlays), `HouseLights` (the Bankers key/fill/rim), `Sky`, `Glow` (additive light sprites), `canvasTex` (print and signage drawn on
  canvas with the house fonts), `rnd`.
- `Main.tsx` + `stations.tsx`: the film is a list of STATIONS (each a place in the world at its own origin, mounted only around its
  frames: `{id, origin, from, to, shots(), Scene, Overlay, sfx()}`); the camera path is all stations' shots in order; the karaoke, the
  watermark, the BANKER$ close (the camera lifts into the sky as the world dims) and the audio sit on top.
- `take.ts` (generated by `scratchpad/caps38.py` from the take's Scribe words): WORDS, CHIPS, SENT, `wf(word)`; every action keys to a word.
- Stills: `scratchpad/still38.mjs`.
- **Render: `scratchpad/render38.mjs`** (60-f muted h264 chunks, resumable, then an audio-only wav pass and a mux). Measured ~2–4 s/frame at
  concurrency 2 (≈ 1.5–2 h for 77 s). ⚠ The audio pass must pass `composition.props.solo = "audio"`: `inputProps` alone left the
  composition's resolved props on "picture", so it rendered the WebGL picture for 30 min and would have written silence.
- **★★★ THE CAMERA IS ONE SMOOTH GLIDE — NO STOP-AND-GO, NO BACK-AND-FORTH (Timur, 2026-11-26, V38 rev 2: "the camera movement …
  is not smooth … it just moves a bit, like each several shots … it shakes"; then "it goes a bit more to the right and then glitches
  back … it happens throughout the whole video … no fast movements back and forth").**
  - `CAM = smoothCam(makeCam(shots), TOTAL, cutFrames, 14)` (kit.tsx): a 14-f Gaussian over the whole path in camera space (aim point,
    view direction, log distance, fov, roll), segment by segment between hard cuts (point-reflected ends: cut frames stay exact).
    Its three guards, each from a glitch Timur saw: the window NEVER reaches into a flight between places (> 30 m runs stay raw —
    a window that did pulled every hold toward the next place and snapped back: 22 s, 26 s, 35 s, 52 s, 72 s); the 30 f either side of
    a hard cut stay raw (a push into / pull-back out of a cut is one designed ease); the strength is a PRODUCT of eased ramps (a
    min() of linear ramps kinked mid-segment and jolted the camera).
  - **Author shots without reversals:** never chain "round to the side → ahead → back behind" swings; one sweep per sentence.
    A move out of a close-up < 0.5 m whips — frame close-ups from ≥ ~1 m when the camera must leave them; a 50× zoom-out needs ≥ 40 f.
  - **Checks before every handback** (on the camera dump `scratchpad/camdump2_entry.ts` → out/cam_s.json):
    `python3 scratchpad/camjerk.py out/cam_s.json 12` — the image-motion change per frame of a point cloud at the subject (what the
    viewer sees); the published glitches measured 55–403 px/f², the fixed film ≤ 23. `camflow.py` lists slower direction changes
    (judge them by eye); `camsmooth_check.py` counts stop-and-go dips and proves the cut frames unchanged.
  - **★ Smoother = shots that OVERLAP, not a wider blur (Timur, rev 3: "smoothen the camera move as much as possible … really
    pleasant").** Start each shot 6–10 f before the previous one ends, so the camera never settles and restarts (V38: 11 stop-and-go
    dips → 3). Raising smoothCam's sigma 14 → 22 removed one dip but swung the framing up to 27° off the authored shot.
  - **★ The camera never passes through geometry, and a push never lands on a blank surface.** After smoothing, compare the smoothed
    path with the raw one (`camdump.sh`, then position deviation > 0.3 m and > 25 % of the aim distance) and LOOK at those frames:
    V38's fly-out swung 3.9 m wide through the brick beside the display window (8 f of brick), and the 70 s push went through a
    clear pane onto a blank back wall (8 grey frames). A move that threads an opening is flagged `raw: true` (kept as authored),
    and it looks where it is going until it is through.
- **★★ KEEP THE WHOLE VISUAL IN FRAME TO THE END OF ITS SCENE (Timur, V38 rev 3, 23 s: "you zoom in too much … the left part and
  the right part is cut off … the whole visual is seen throughout").** A construction whose meaning is its parts side by side (a
  balance's two pans, a pair, a row) is never pushed in on until a part leaves the frame; drift across it at the same distance.
- **★★ BETWEEN TWO PLACES THAT LOOK DIFFERENT, CROSS-DISSOLVE — never fly through empty haze (Timur, V38 rev 3, 24 s: "it looks a bit
  weird … a lot of changes at the same time. Make it more aesthetic and more clean and smooth").** The flight showed the empty ground,
  a light flare, a grid, a wall corner and then the kitchen in one second. `DISSOLVES` in Main.tsx: the incoming station's first shot
  is a cut at `at`; for 7 f either side a second canvas renders the other station with its own camera (the outgoing one still drifting
  on its last shot, both drifting the same screen direction) and the pictures cross-fade on a smootherstep. A cut shot at `at` lands on
  at + 1: key the swap there. Flights stay for places in one continuous world (a street, a plaza).
- **★★ A PROP IS THE REAL THING AT A GLANCE (Timur, V38 rev 4: the ticket "looks like a calendar … make it look like a lottery ticket …
  eye catching"; MIT's door "is just like a cutoff window"; the State House's open door showed "brown boxes").** Draw the details that
  make the real object recognisable: a draw ticket has a pre-printed security field, a game logo, balls, thermal QUICK PICK lines with
  QP, price/total, serials, barcodes, small print; a door reaches the floor with a threshold, leaves and pulls; an open door shows the
  room that is really behind it. A prop used in several scenes is ONE shared drawing (ticket_art.ts), and its printed figures follow
  FACTCHECK (Michigan Winfall $1 a play, Massachusetts Cash WinFall $2).
- **★ Things that fall come to rest ON the surface (Timur: the ticket "sinks into the ground … it should just lay down on the ground and
  stay there").** Compute the lowest corner of a falling/tipping object every frame (nest yaw → tilt → rock so a tip turns about the
  object's own edge) and keep it ≥ 0; check it numerically, not by eye.
- **★ PEOPLE — Timur's exception (V38 rev 4c, 2026-11-26: "add a retired couple … walking on the street … really detailed and realistic …
  their walking … realistic").** Generic CG people may be modelled when he asks (i_couple.tsx: skinned skeletons, layered clothing, a
  planted-foot gait — heel strike, foot roll, knee flex, pelvis bob/sway, counter-rotating shoulders, arm swing opposite the legs, a
  steady head; two cadences so a pair never walks in lockstep). They are NEVER a likeness of the real people the story is about: generic
  faces, kept at walking distance, no face close-ups. Review the walk on consecutive frames (feet planted, wrists neutral, hands relaxed,
  eyes not staring, mouths closed) before handback.
- **★ A hand-keyed push that cancels the camera's idle drift must use the kit's clock (V38 rev 4f, Timur: the 17 s push "spins"):** since
  the hook shift, makeCam's drift runs on REAL frames while a story-time station keys its shots in STORY frames, so its `undrift` adds
  HOOK_SHIFT. A push that ends looking straight down is the warning sign: a few cm of uncancelled drift there turns the picture ~100°.
- **★ smoothCam can invent a reversal: its window reaches back over a hard cut (point reflection) and pulls a fast pull-out's end back in
  (V38 48 s: 0.9 m in on "a group started", out again on "MIT" — the authored path was monotone).** Measure the SMOOTHED distance to the
  subject after every cut; a pull-out that leaves a cut is flagged `raw: true`. Ask which moment is meant before removing a designed move
  (Timur wanted the newspaper dive kept; only the small in-and-out was the glitch).
- **★ A pull-out is never followed by a dive back in (Timur, V38 rev 4f, 40 s: "zooms out, zooms in, and zooms out again … it should
  just zoom out continuously").** Check the camera's distance to the subject across a scene: once it pulls out it holds or keeps
  going out, until one final push into the next scene. And a camera that rises must not rise into an object passing over it.
- **★ Cut a voice line on its WAVEFORM end, not the transcriber's (V38 rev 4f: "the voice over doesn't finish saying 9 years"):** whisper
  ended "years." 0.35 s early and the splice chopped the closing "s" (a quiet sibilant after a dip).
- **A spoken line can be replaced without re-timing the film (V38 rev 4c): `shift.ts` HOOK_SHIFT.** The new hook line lives in REAL time
  (take_rt.ts: the voice, karaoke, hook, close); every other station keeps its checked STORY time (take.ts) and Main.tsx shifts its shots,
  cues, flashes, dissolves and overlays by HOOK_SHIFT; the bed starts HOOK_SHIFT earlier. Pin word onsets from the waveform where the
  transcriber drifts.
- **★★ SIGNS AND PRINT: graphics never overlap text (Timur, 2026-11-26: "the arrows and the Massachusetts title overlap each other").**
  A sign's arrows, icons or rules sit in their own band beside or below the legend — never inside its line; check every sign at full
  size. Real-world signs follow their real layout (US guide sign: destination legend, then the lane arrows under it).
- **★★ LANDMARK BUILDINGS ARE BUILT AS THE REAL BUILDING, IN DETAIL (Timur, 2026-11-26: MIT and the Massachusetts State House "a lot
  more detailed … a lot more eye-catching and just better overall").** A named building (MIT's Great Dome, the State House) carries
  its real architecture — colonnades, capitals, cornices, domes, drums, lanterns, steps, fences, windows, real inscriptions — not a
  generic dome on a box.
- **★ The song: "change the song to the video about …" = take that video's bed** (log.md lists each video's song); played as the file
  at ONE volume (STYLE 11.3), the drop on the line after the hook, the volume matched as heard to the bed it replaces.
- **★★★ NO GREY PLACEHOLDER LINES — REAL TEXT ON EVERY PRINTED SURFACE (Timur, 2026-11-26, V38 rev 2: "Again, gray lines appear.
  Please don't do that … let's add some rule to the bankers … to not use basically the gray lines. You use actual text when filling up").**
  Brochures, newspapers, reports, certificates, labels, receipts, screens: real, legible, plausible text in real typography (headings,
  body columns, small print, tables) drawn with `canvasTex` at ≥ 2048 px on the long side where the camera gets close — never bars,
  blurred strips or lines standing in for text. The words are facts from FACTCHECK.md, generic rules text or neutral description
  (no invented quotes, no invented figures).
- **★★ DETAIL, EVERYWHERE IT RECURS (Timur, same note):** every object is built "a lot more detailed … more realistic … more
  eye-catching" (houses, shop interiors, machines, cars, tubs, paper); and a detail fix applies to EVERY scene where that object
  appears again ("if the visuals come up again in the video … do them also the same exact"). Money is the real US note
  (`public/bill1.jpg`, the public-domain $1 scan) on every bill in the film.
- **★★★ CANVAS PRINT IS DRAWN ONLY AFTER THE FONTS HAVE LOADED — NO FONT-RACE FLICKER (Timur, 2026-12-01, V40: "in the very beginning,
  for the cash stacks, the yellow thing on them is glitching … at the very end as well … avoid this glitching for all future videos. Do
  sweeps that avoid this").** The $10,000 straps' print was drawn on a canvas when the $100 scan loaded, before Anton/Figtree had: each
  render TAB won or lost that race on its own, so frames from different tabs swapped between the Anton print and a fallback face and the
  straps flickered (hook 3–10 s, the scale 70–77 s). Every popscan "BLIP" on that static strap had been waved off as motion. The engine now
  (V40 kit, clone it):
  - `src/bnx/fonts.ts` exports `FONTS_READY` (every house face's `waitUntilDone()`); ⚠ `document.fonts.ready` / `document.fonts.check()`
    are NOT enough — before Remotion's loader registers a face, `check()` answers true for any family;
  - Main mounts the world only after `FONTS_READY` (held by delayRender), so every component's canvas is drawn with the real faces;
  - `canvasTex` goes through `fontSafeDraw` (drawn again and re-uploaded once the fonts are in, holding the frame); any module-level
    canvas (like a_tower's strap) waits on `FONTS_READY` itself;
  - **the guard:** kit wraps every canvas `fillText`/`strokeText`; text in a house face drawn before `FONTS_READY` logs `TEXEARLY`.
  - **The sweeps, before every render and on every MP4:** `node scratchpad/texcheck.mjs` (a still of every scene in a fresh tab; refuses on
    any TEXEARLY; its canary must be reported) — proven: it refuses the old strap code at 150 and 2160 and passes the fix on 20 scenes;
    and `python3 scratchpad/tabflicker.py <frames dir>` on the decoded MP4 (a tile that differs from both neighbours even after a ±40 px
    motion search, while the neighbours agree; cheap A-B-A test + motion-compensated confirm; canaries: a swap caught, a sliding repeating
    pattern not). It catches the big cases; a small strap under a swinging camera can hide from it, which is why texcheck checks the cause.
    A BLIP or FLICKER on a surface that is not itself moving is never waved off as motion: look at it in consecutive full-size frames.
- **Tags pinned to a station must leave BEFORE the camera flies off it** (V38: the balance's tags and RIGGED? hung over an empty floor,
  leader lines to nothing, for ~10 f). Key a tag's `out` to the next station's flight start, not to the word's end.

## ★★★★★★★ 2026-12-21 — V47 EQUIFAX GLITCH: "MAKE EVERYTHING WITHOUT ASKING ME" (Timur, 2026-12-21, on the V47 brief)
- For V47 (Video 15 of 15 brief, composition EquifaxGlitch, must post by Dec 23) Timur said: "make everything without asking me". Decide every
  open point yourself (script fixes from the fact-check, style conflicts, staging) and list the decisions in the report; do not stop to ask.
- This does NOT lift the Higgsfield rule (item 10 of the 2026-12-19 section): GPU time still needs his yes on the exact action and price.
  Without it the preview renders on the CPU here.
- Style for V47: the brief asks for the realistic, heavily textured Buffett-reel (V41) look; the brief wins over the 2026-12-21 clean-minimal
  rules for this film, but the sign system stays consistent (one plate style, Figtree) per minimal rule 1/11.
- **Lessons from the V47 integration (2026-12-21), standing rules:**
  - **A station's shots are clipped at the next station's window start** (Main.tsx `_lim`). H's per-frame keyPath shots ran past their window
    and overrode the next station's first cut: the camera flew between places (fastmoves 8,327 / 17,439 px/f at 298–328 and 1729–1737).
    After integrating builders, always run fastmoves on the dumped camera; a peak in the thousands is a shot leaking across a boundary.
  - **A texture loader redraws ONCE per batch, never once per map.** R's loader redrew the whole canvas on every arriving map; on SwiftShader a
    cold still with ~40 maps then waited past its 120-s delayRender and died ("req pbr white_planks_clean/nor_gl"), killing whole still queues.
    req_kit now counts pending loads and releases every handle after one redraw (timeout 230 s).
  - **The webpack cache lives in /dev/shm** (`node_modules/.cache` → /dev/shm/webpackcache): the root disk hit 0 bytes during the build.
  - **Only one dial per film**: the hook's monitor-wall tiles drew gauge arcs that competed with the macro scene's credit-score dial → flat bars.
  - **A counter that has not started shows no number** (the hook's display read "0 SCORES" for 14 frames before the count).
  - **A badge that lands over printed text arrives in ≤ 3 f** (the cutoff's APPROVED faded over 8 f and the header read through it, "CREDIT
    SCOREVED").
- **V47 hook = "the night map from Atlanta" (Timur, 2026-12-22, compared ideas 1–3: "go with the night map from Atlanta … The map must look
  realistic and detailed (my detail rule), not like a flat graphic … really cool, interacting and entertaining animations … input as much work as
  possible into the hook scene"; then "finish everything till the end without asking me").** Built from real data only (Census TIGER streets and
  roads, NASA Black Marble night lights, AWS terrain, Natural Earth; licences in SOURCES.md): the Equifax tower's crown flickers on "glitch", a red
  surge runs out through the real street network on "sent", one continuous rise over metro Atlanta to the curved US at night, red city by city
  (masked to the US: Canada and Mexico keep their own lights), data arcs, a 4,000,000 SCORES 3-D count landing on "4 million". Lessons:
  - **Red stays on the thing that carries it.** A surge's red belongs to the lamps, their tight pools and the carriageway; plazas, lots and
    sidewalks keep their own night colour (the first pass washed the whole ground pink).
  - **No black primitives.** Trees, planters and fountains read as black balls and discs from above until they get irregular canopies, a lit
    underside, a lighter rim and real water. Never leave a dark untextured shape in a hero frame.
  - **A scale change fades the finer layer out as the coarser fades in** (city street fibre vs metro roads at the handover), or the two double
    into a dense mesh.
  - **No 2-D place label with a leader line, even in a map hook** (CINEMATIC 3-D rules 6/10): the tower's own sign names the place.

## ★★★★★★ 2026-12-21 — CLEAN MINIMAL STYLE (Timur, V46 v1 preview notes; overrides any older "maximum detail / texture everything" rule that conflicts)
> **★ WITHDRAWN FOR V46 (Timur, 2026-12-21, after the v2 stills): "Stop … We're going back to the original video that we were editing before I told
> you to change the minimalistic style … keep the 3D style, keep the whole style just for the 42 million per day … don't make that a 3D thing with
> like swiping cards to change the numbers … Do not change the 3D-ness or the flow of the video."** V46 is the v1 film (commit 7e456de) again,
> unchanged, except that both $42M PER DAY moments (inflow ~6 s, perday ~43 s) use the clean floating count-up figure (Plus Jakarta Sans, clean46
> `Figure42`) instead of the split-flap board. The rules below are NOT applied to the film; do not restyle a film he has approved the look of
> when he only asked for one element.

Timur, 2026-12-21: "I don't want you to randomize all the assets, specifically signs, so much. Keep a consistent, clean, a little bit more
minimalist style. Not everything has to be so perfectly detailed. If it's in the background … Look at Fern professional style videos that we
could replicate." He set these rules for every video from now on:
1. **Consistent and clean, not random.** Every sign, plate and label in a film is the SAME design system: one font, one plate shape, one
   colour scheme. No mixing of wooden boards, gold plates, black flip boards and stamps. Backgrounds are simple and quiet and need not be
   detailed. The hero object is clean and readable. The look is Fern-like: simplified clean 3-D forms, soft matte or brushed materials,
   soft even light with gentle shadows, a small palette, nothing in the frame without a reason.
2. **One font: Plus Jakarta Sans** (`@remotion/google-fonts/PlusJakartaSans`) for every printed figure, label, plate and engraving, in
   every video. Weights 500–800 only. Everything aligned: centred or on one left edge, equal margins, no crooked or offset text.
3. **Never the flip-board / split-flap "3-D television" counter again.** For a figure use clean floating 3-D text, text on a whiteboard,
   or text engraved or printed on a real surface that belongs to the scene. Animate it by a count-up or by the number simply appearing,
   not by flipping cards.
4. **Camera: single-axis, eased moves.** One smooth eased push or rise per shot (e.g. start on a name, then rise straight up to the next
   thing). No dips, no curves, no combined forward-and-up "dog-paddle" moves.
5. **The picture must show what the line says.** A filing looks like a filing on a desk, not paper on a random wooden board. Every prop
   must make sense where it stands: no stray cylinders, no entry rails or turnstiles where nobody walks in, no little dots or patterns on walls.
6. **Backgrounds:** clean, e.g. a plain brushed-metal or plain painted wall. No low-quality or busy tiled textures, no saturated blue
   backdrops behind a vault. A vault looks like a steel vault (grey steel, not blue). Lights stay out of the way of the subject.
7. **Colour coding stays consistent:** cash = green/white bills, Treasury bills = one colour, labels = one plate style. No gold-and-black
   mixes, no stamps or seals for figures.
8. **Model scene:** the conveyor scene in V46 v1 (~34 s: blocks on a conveyor, small text in the background) is the reference for "easy to
   see, understand and visualize, clean and minimal" (minus the background dots and the odd vault).
9. **Falling objects tumble physically** (ragdoll-like: spin, bounce and settle), not slide in a straight line.
10. A real person may be shown only as a licensed photo when Timur asks for it; otherwise show the role by an object (e.g. a key or a door).
11. **★ (Timur, 2026-12-21 evening, V46 v2 stills) — FONT BACK TO THE BANKERS FONT; LIGHT BANKERS BLUE BACKGROUNDS.** Rule 2 is replaced:
   "Use whatever font the onboarding form asks for … the font that we were using before … Go back to that font." Every print, plate and 3-D
   letter is **Figtree** again (the Bankers font; `public/fonts/Figtree-{SemiBold,Bold,ExtraBold}.ttf` for 3-D text, `VOICE` for canvas).
   Plus Jakarta Sans stays ONLY on the two hero figures he named: the opening "$352 billion" ("Keep the 352 billion font at the very
   beginning") and the "$42 million per day" figure ("you can use that font"). Colours: "use a little bit more blue … Bankers blue, and pretty
   light, like nothing too crazy" behind the filing, the Treasury-bill desk ("make the yellow thing blue" — the oak desk is blue; "the
   treasury bill could just be white" — a white certificate with navy print), the BERKSHIRE HATHAWAY conveyor and fill bay ($15B A YEAR), and
   the opening vault ("the background of F2 … a light bankers blue"). "Keep it gray at the very end." Rule 6's "no saturated blue backdrops"
   still holds: light blue only (V46: wall #b3cdf0, haze #c3d8f2, desk #4a86d4), and the vault door itself stays grey steel.
12. **★ GPU PREVIEWS FAST (Timur, 2026-12-21: "Use GPU previews as fast as possible. Make this as fast as possible. Do whatever you need.")**
   — his go-ahead for the low-res Higgsfield GPU preview of this round, inside the standing 15-credit cap.

## ★★★★★★★ 2026-12-22 — CAMERA: ONE SMOOTH MOVE, NEVER SHAKY, NEVER TOO FAST (Timur, V47 preview v2 notes — the whole video and "our style overall")
> "camera movements should be smooth without any shakiness and too fast movements" … (32 s) "right now it's really shaky, and moves by point, it
> should be one smooth movement, this also relates to the whole video, and to our style overall."
1. **One continuous eased move per shot.** The camera never travels key-to-key with a slow-down at each key ("moves by point"): a shot is one
   ease-in, one steady glide, one ease-out. Between two shots of one place, a single move links them.
2. **No shake.** No jitter, no wobble, no rotation that flips back and forth; image motion changes gradually.
3. **Never too fast.** Image speed (scratchpad/camsmooth.py, median px/f at 1080×1920 round the aim) ≤ 30 px/f everywhere; slower is better.
4. **Scene changes inside a station are camera moves, not cuts,** where the places connect (V47: courthouse exterior → courtroom).
5. **Proof:** `scratchpad/camdump.sh` then `python3 scratchpad/camsmooth.py out/cam_s.json <a> <b>` must print PASS for every window (FAST /
   STEP / SHAKE lines = fail). camjerk.py alone is not enough: it masks flights and missed all of V47's fast moves.
6. **Other V47 v2 notes as standing rules:** background buildings never shimmer (filtered/mip-mapped window textures, no per-frame random
   flicker — only a scripted glitch may blink); signage text stays inside its sign; nothing upside down; a wreath hangs on its hook with its
   ribbon touching nothing; a gavel strikes with its face; no z-fighting cushions; a screen UI shows one idea, nothing overlapping.
7. **How (V47 rev 3, all windows PASS):** author the move as ONE spline through a few key poses and drive it by a designed IMAGE-speed profile
   (rise → glide → fall, one peak, never a dip), measured with camsmooth's own cloud, then emit `raw` per-frame shots with makeCam's idle drift
   subtracted. Tools: `src/w3d/cameq_glide.ts` (`glide(keys,{a,e,settle,v0})`), `dq_cam.ts` (`glidePath`), `cp_cam.ts` (`camGlide`),
   `scratchpad/dc_campath.py` (designer that writes a path file). Start at v0 ≈ 0.5 px/f after a cut, or camsmooth reads a false SHAKE.
8. **A budget, not a wish:** 30 px/f × frames = the image travel a window can afford. When a move doesn't fit, move the PROPS closer together
   (V47 court: flags ±3.9 → ±1.12 m, papers and gavel pulled in) or frame wider — never speed up and never drop the establishing view.
9. **Lessons:** a shimmering window grid came from a per-building seed sent through an interpolated varying (float jitter → hash) — snap seeds
   with floor(); a floating prop being "lifted by a hand" must keep its held end OFF frame every frame (project it per frame); bundle stills
   into /dev/shm (TMPDIR) — /tmp bundles of ~200 MB each filled the root disk mid-round. ★ /dev/shm is wiped on a restart: the GPU box
   script template lives in the video's `scratchpad/box_prev_v2.tpl` (placeholders `__PIC__` / `__PUT__`, never a signed URL in it), not
   only in /dev/shm (V47 rev 3 had to recover it from the transcript).

## ★★★★★ 2026-11-27 — CINEMATIC 3-D WORLD: TIMUR'S STYLE PREFERENCES (they override anything above that conflicts)

> **Timur, 2026-11-27, reviewing Video 38 (Selbees):** "the main change … I need it to be a little slower in terms of the camera movement in
> the 3D world. It's too fast … it doesn't look cinematic … overall it just needs to be more high quality and cinematic." Then: "save the
> changes that I just told you to make as style preferences." Every Bankers 3-D World film follows these from now on.

1. **CAMERA — SLOW AND CINEMATIC.** Slower moves overall, long eased glides, nothing fast or jittery. The camera is ALWAYS either framed on a
   subject or moving TO a subject — never wandering, drifting or travelling toward empty space (V38 ~2274 f "randomly wanders around").
2. **TRANSITIONS — SEAMLESS, PREFERABLY NO FADE-OUTS.** Scene changes are continuous camera moves through the world (push through / past an
   object, travel through the blue fog, a match on a shared object), not opacity fades or cross-dissolves wherever avoidable.
3. **THE DISTANCE IS ALWAYS COVERED BY BLUE FOG.** The world's edge, a flat empty horizon or a white washed-out distance must never be
   visible (V38 252 f "the distance looks flat … very white"; 1192 f "the end of the Earth is visible"). Dense Bankers-blue fog closes every
   view's distance; the sky stays, but its horizon sits inside the fog.
4. **MORE BLUE.** Lean the whole film further into the Bankers blues (lights, fog, materials, grade) — the main colour must dominate.
5. **THE MAIN VISUAL OF EVERY SCENE CASTS PROPER SHADOWS AND IS DETAILED.** Real cast shadows and contact shadows on the hero object(s),
   lit by the scene's key — never flat, bright, unlit (V38 897 f the two stacks; 37 s the cash register; 39 s the car). "If an object is a
   main visual in a scene, there needs to be shadows on it, and it needs to be detailed."
6. **NO 2-D LEADER LABELS FLOATING OVER THE PICTURE** (V38 69 f "Evart, Michigan" with its line: "it's sort of all over the screen … it's too
   much"). Removed until Timur picks a replacement from style frames. Panel-type counters he has accepted (e.g. "2003–2012 · 9 years") may
   stay. Figures that belong to objects become 3-D IN the world (e.g. V38 30 s "3,600" / "5,154": a plaque lying flat on the table in
   front of each stack, or on/behind the stack), not 2-D cards on the screen.
7. **SUBTITLES — LOW ON THE SCREEN, TEXT ONLY.** Bottom of the frame, as Bankers used to be; NO pill/background shape behind the words and NO
   keyword box (V38 255 f "9 years … covered by this blue box"). Just the words (karaoke word timing kept), legible on their own.
8. **NO PHOTOS / IMAGES** popping up in the film (V38 11.17 s Jerry and Marge Selbee, and any others) — removed.
9. **NO STRAY GRAPHIC LINES ON OBJECTS** (V38 749 f the blue line through the middle of the scale).
10. **(rev 6) LABELS: "NAMED BY THE SCENE"** — Timur picked option C: places and things are named by their own signage in the world (the
    EVART / MICHIGAN / POP. 1,903 city-limit sign), never a floating label; and NO panel counters at all ("the 2003 to 2012, 9 years, all of those
    … remove them"). Rule 6's panel exception is withdrawn.
11. **(rev 7, replaces rev 6's big words) FIGURES LIVE IN THE SCENE.** Timur, 2026-11-27: "Instead of on-screen text like $5 million, like the
    $1 million numbers, just add them somewhere within the scene that actually matches the visual itself and the scene itself." A key figure
    is printed ON an object that would really carry it, in its real typography: a jackpot meter over the counter, chalk on the board, an LED
    trailer sign, a gantry, a clipboard, a newspaper's dateline, a cheque, a plate on the money drum, a band on a stack, a store banner. No
    floating text over the picture at all (`BigWord` stays in overlays.tsx but Main `BIG_ON = false`). Pick the object from the sentence,
    never a generic sign; it lands on the spoken word like any other action.
12. **(rev 6) SUBTITLES = THE ORIGINAL BANKERS CAPTIONS, AT THE BOTTOM:** each chunk appears whole (Figtree 400, 50 px, white, no pill, no
    keyword box), centred low (y ≈ 1500), over a subtle smooth black fade at the foot of the frame. This replaces rule 7's word-by-word karaoke.
13. **(rev 6) NO UNLIT OBJECTS:** every opaque object casts and receives the key's shadow; where a real shadow can't reach (background shelves,
    street furniture, building feet), hand-place subtle, CORRECT fake contact shadows (soft dark gradients under and behind, darkened corners and
    junctions) matching the key's direction.
14. **(rev 6) SOUND ON VISIBLE ACTIONS:** context sound effects wherever something visibly acts (the car, chalk on a board, a drawer, paper,
    coins, footsteps …), quiet; new sounds may come from Openverse CC0 (record each in the video's scratchpad/SFX_SOURCES.md).
15. **(rev 6) PEOPLE, IF ANY:** Timur is considering faceless smooth BLUE people (no face, nose, ears; mitt hands) — built as an option in V38
    (`i_couple.tsx` MANNEQUIN, off); wait for his pick before using them.
16. **(rev 8) SOUND: SUBTLE, NEVER LOUD — AND KEEP THE ESTABLISHED SCORE.** Timur, 2026-11-27, on a pass that swapped the pings for new
    Earn Edits/Openverse sounds, added ambiences and lifted every effect to −9…−16 dB under the bed + voice: "These sounds are awful … undo the
    addition of new sounds … way too loud. Go back to the original sound effect volume." Then for one scene: "subtle sound effects … like coins
    dropping … synced, proper sound effects, but not loud." So: add sounds only where he names a moment, keyed to the frames the action
    really happens on (read the animation's own schedule), at about −16…−24 dB under the bed + voice; never re-level or re-score the whole
    film, never add ambience beds, unless he asks for that specifically.
17. **(rev 8) NO PING.** Timur, 2026-11-27: "Remove that ping throughout the video. Do not use it in the video." The `pingshort` / `ping`
    tonal ping is banned from Bankers films (V38: all 13 removed, the timer's 3:00 beep included).
18. **(rev 8) THE TWO SOUND RULES + CAMERA WHOOSHES.** Timur, 2026-11-27: "each sound effect should be linked to an actual visual or change"
    and "perfectly synced, meaning that the sound effect starts when the movement or visual starts and ends when the movement or visual
    finishes." Camera whooshes: only on FAST camera moves, measured on the film's own camera (V38 `scratchpad/fastmoves.py out/cam_s.json 40 18`
    → Main `FAST_MOVES`), one long subtle whoosh per move, time-stretched (pitch kept, SfxLayer `rate`) to the move's exact first and last
    frame, faded in/out inside it, ≈ −19 dB under the bed + voice. Re-measure after any camera change.

19. **(V40 rev 2, 2026-11-30) NO SKY TRANSITIONS, NO LAMP/GLOW ZOOMS.** Timur: "don't go up to the sky again … it looks really weird"; "make sure the house … appears
    right away from the start of the scene, without the movement up and back from the sky"; "don't do these transitions with the zoom in into the lamps"; the white LED-glow
    exit "looks really, really bad". A scene never leaves by rising into the sky or arrives from it, and never transitions through a lamp, a glow or a white frame. What he
    LIKES: "the transitions with the text or with the papers with the zoom in are great" — a push into a page/card/printed face landing on a matching paper — and, where he
    asks, a plain direct change (a hard cut from a settled slow framing onto the next scene's settled slow framing) or a short smooth cross-dissolve.

20. **(Video 8 of 15, 2026-12-02) ★★★ NOTHING UNLIT, NOTHING LOW QUALITY — THE MAIN SUBJECT IS PROPERLY LIT WITH NICE SHADOWS.** Timur: "I do not want any
    visuals that look unlit or low quality. If you're going to add visuals, especially ones that are the main subject in a scene, they need to be properly lit, so nice
    shadows." Every hero object: lit by the scene's key from the upper left, casting a real shadow-map shadow onto what it stands on (castShadow + receiveShadow, a
    shadow camera fitted tightly round it so the edge is crisp, not blocky), a soft contact shadow under it, a rim light to separate it from the fog, and real material
    (roughness/metalness, a normal or bump where the real thing has texture). Before the Studio goes back: a still of every scene's main subject checked for a missing
    or blocky shadow, a flat unlit face, a blown-out face, or a low-poly/placeholder silhouette — any one is a defect.
21. **(2026-12-02) ★★★ EVERY STUDIO LINK COMES WITH A RENDERED PREVIEW, AND THE PREVIEW IS SWEPT FIRST.** Timur: "make sure you do a proper sweep of the entire
    video before giving me back the rendered preview. From now on, every time you give me the studio link, I also want the rendered preview version." This is a
    standing order to render a PREVIEW MP4 whenever a Studio link goes back (it does not authorise handing in or submitting). The preview gets the full MP4 sweep of
    the glitch-check rule above — every frame decoded; flash, popscan and tabflicker; texcheck before the render; fresh stills vs MP4; audio level and peak; every
    flag looked at in consecutive full frames — and any fault is fixed and re-rendered (only the affected chunks) before the link and the preview go back together.
22. **(Video 8 of 15, rev 1, 2026-12-02/03) ★★★ THE DETAIL STANDARD: WHAT "MORE DETAILED, MORE REALISTIC, MORE EYE-CATCHING" MEANS.** Timur
    reviewed V41 scene by scene and asked, again and again, for "a lot more detailed … more realistic … more aesthetic … more eye-catching", and
    then: "remember … where I asked you to add more details … implement that also to the hook" and "memorize all the changes … add that to the
    Claude MD file". Every Bankers 3-D film is built to this list FROM THE FIRST BUILD (never wait for his notes); `scratchpad/REV1_41.md` in
    Video 41 holds the full notes. The test is always: **does it read as the real, expensive, hand-made object at a glance, close up?** A plain
    box, a flat colour, a smooth untextured surface or a caption floating on a shape is a defect.
    - **Captions belong TO an object, never pasted on a plain shape.** V41's "99.5% TO CHARITY" on a white box looked "pretty weird" → a
      luxury document case (lacquered walnut / deep-blue leather, brass corners and hinges, stitched edges, lid lip, velvet tray, feet) with
      the figure ENGRAVED on a brass plaque on its front; the matching small 0.5% object beside it (a brass-cornered leather folio) with its own
      plaque. "Like a designer's one, add some small details to it." Same for any figure: engraved, gold-foil-stamped, printed in its real
      typography on a real thing (rule 11).
    - **Every caption/legend sits fully INSIDE its border, with margin** ("ALL SHARES GIVEN BY goes a bit out of the borders"; "make sure the
      months captions don't go over the borders"). Check every plate, label and band at full size on the settled frame.
    - **Numbers and dates are BIG and legible at a glance** ("the numbers are too small and look weird"): a date or figure the voice names reads
      in the final framing (cap height ≥ ~5 % of the frame height), in a strong display face (Anton / an engraved bold serif) with real design
      around it (a guilloche or fine border, rules, ornaments — "change the design, the font, make them look better").
    - **Furniture is real and luxurious.** Chairs: executive leather — tufted or channel-stitched with a bump/normal texture, piping, visible
      stitching, buttons, padded arms, a wood or brass frame, a real base ("right now it's just blue chairs which look really weird … provide
      them with some texture"). Tables: ONE continuous leather/baize inlay — never stacked coplanar layers that show a seam. Shelves/credenzas:
      raised panels, mouldings, brass pulls, grain, front lips, label rails, uprights, a cornice, shadows under each shelf.
    - **Walls are never "blue boxes" or a flat blue plane.** Raised panels with mouldings, pilasters, a cornice, a dado/chair rail, a skirting,
      a picture rail, a fabric or plaster TEXTURE, real shadows; a wainscot gets panels and mouldings. Keep them blue. Check every wall for a
      panel with a different material or normal (V41 1:01: "one part is a bit grey").
    - **Lamps and sconces are built as the real fixture and hang the right way up:** a brass backplate screwed to the panelling, a curved arm,
      a fitter, a fabric shade with its lit inner glow, the bulb hidden. No coplanar brass parts (V41 23 s: "the golden part glitches off";
      32 s: "the lamp is upside down").
    - **Windows:** a real reveal/jamb, sill and mullions with depth; nothing interpenetrates the wall ("the white parts of the window overlap
      with the wall, and the top vertical one glitches").
    - **Doors, vaults and mechanisms are physically assembled:** the door face flush with (or proud of) its frame, handles, hubs and locks
      mounted ON the face ("the door handles should be connected to the safe"), real hinges with pins, a visible door edge, bolts into the edge;
      a machine panel (a time lock) is the real thing — brass-bezelled glass case, clock movements with fine dials, blued hands, engraved
      numerals — with every bezel and frame piece bevelled and separated ≥ 5 mm (no glitching corners).
    - **Brass and carved parts carry ornament:** gadrooned/reeded mouldings, an acanthus or egg-and-dart band, engraved borders, turned finials,
      ball feet ("add more detail, more texture to the bottom and the top of it — some carvings").
    - **Paper and documents are real documents:** a corporate release gets a letterhead, spaced caps, a double rule, NEWS RELEASE set large,
      the FOR IMMEDIATE RELEASE/date row, indented quotes, a page number, an END mark; on a warm stock with fibre/grain, a soft fold crease, a
      corner lift with its shadow, a clip or staple, slightly soft ink ("it's just too plain … the paper itself, the design of it"). Text
      verbatim from FACTCHECK.
    - **Books, binders and boxes:** cloth texture, rounded spines with raised bands, gilt-stamped titles and rules, worn corners, varied tilt
      and height, finger-pull rings, metal label holders with typed labels; archive boxes with lids, handle cut-outs, label holders, a little
      wear.
    - **Money is real banded money:** bricks of the real $100 scan (`public/bill100.png`) with visible layered paper edges, slight unevenness,
      soft corners, a little bill curl, and a real currency strap (guilloche border, the figure in a display face).
    - **Plaques and name plates are engraved and they LIGHT THEMSELVES.** A highlighted name or figure is never a glow pool or a light spot on
      the table ("delete those glows … make the name tags themselves glow … realistic and eye-catching"): the plate's own engraved letters
      turn emissive with bloom (warm white-gold, ramping in over ~8 f, held). One shared plate component wherever the object recurs (V41:
      `c_plate41.tsx` NamePlate on the boardroom table and the desk; rule "detail, everywhere it recurs"). Keep its glow low enough that the
      text stays sharp (V41: 0.6 on the desk, where full glow blurred "SUSIE · 73").
    - **Physical things move physically.** Sand falls as a thin, slightly irregular column of grains (not "a tube going down") that reaches the
      top of the growing pile EVERY frame ("make sure it actually connects"), the upper cone sinks smoothly with a funnel dimple, the pile grows
      smoothly; a domino chain is solved as a real wave (each block pivots on its front edge, accelerates, strikes, rebounds a hair, rests
      leaning on the next — never through a neighbour or the floor, checked numerically).
    - **Never a plain background, even in a hook** ("make sure there's some kind of background … it's not just going to be plain"): a real
      place in the Bankers blues — veined marble with soft reflections, inlaid brass lines, rails and stanchions, panelled walls with pilasters,
      warm sconces as small practicals, arches fading into blue fog.
    - **Lighting stays constant through a camera move** (V41 48 s: "a shadow glitches … a bit lighter and then darker"): no light, shadow box or
      gain that follows the shot; neighbouring stations' mount ranges meet with no gap. Prove it on a consecutive-frame strip.
    - **Settled framings are composed:** the final visual of a scene is centred in its last settled framing ("it's more towards the right.
      Make sure it's centred at the end").
    - **What he praised, to keep:** the push from the newspaper onto the share certificate ("the transition is really nice"), the hourglass
      ("really nice. I really like it."), the news desk ("really great … keep it as it is"), a slow continuous glide from one subject to the
      next instead of a cut (V41 23 → 24 s: "you don't have to make it so the camera just moves to the wall" → one eased glide, overlapping
      shots, arriving settled).
    - ⚠ **Detail must also survive the render:** a re-posed object (`matrix` prop) gets a NEW Matrix4 every render — a memoised one mutated in
      place is never re-applied by R3F, so the MP4 froze V41's falling dominoes while fresh stills looked right. Only the fresh-stills-vs-MP4
      compare catches it.

## 0. What this account is

- **The page:** short-form vertical videos for **Bankers — @bankers** (~361K followers, Sept 2026).
  Bankers is a client of Aperture Motion.
- **Platform and volume:** Instagram Reels only, 15 videos a month.
- **Subject:** headline events in banking, finance, the stock market and individual companies.
  - Each video is a **news post**: one current event carrying one evergreen teach.
  - The client's named interests:
    - what the big banks are doing (JPMorgan etc.)
    - rate decisions and FOMC meetings
    - upcoming market events
    - new IPOs
    - major companies, public or private (e.g. OpenAI)
- **Audience:** men aged 20–50 who invest in the stock market.
- **Currency:** always US dollars ($). US markets by default.
- **Tone:** clean, polished, calm and educational. No hype, no alarm, no cynicism, and **no bias of
  any kind** (§5).
- **Client goal:** a consistent ~30K views on every reel within three months.

## 1. Division of labour

- **The content chat** writes content-only prompts: hook, story, script, facts, and what appears on
  screen.
- **You own every visual decision** within §2: layout, pacing, transitions, camera. If a prompt
  seems to give a style instruction, treat it as intent, not spec.
- **Timur produces the voiceover himself** and hands you the audio file. Run the root VO pipeline
  on it.
  - **★ Since 2026-10-18 you may make it yourself** (Timur: "you have access to elevenlabs now, if I need a voiceover you can generate
    and implement it yourself"). Generate it with ElevenLabs from the FINAL corrected VO_SCRIPT.txt, in the account's voice (Video 12:
    "Jon – Calm Presence", picked from the voice list, never from memory). Then run the same VO pipeline, guard and mix on it. Say in
    the handback that the take was generated, with the voice and settings.
- **Revision prompts** come as LOCKED / CHANGED / DIAGNOSE FIRST. Touch only what is listed under
  CHANGED, and diagnose before editing.

---

## 2. THE LOOK — 100bps Style 3, exactly, with four swaps

> **Since 2026-09-28 the spec is `Bankers/STYLE.md`**, measured from Video 1 plus Timur's notes. This section is
> the history it grew from. Where they differ, STYLE.md wins.

**A Bankers video IS a 100bps Style 3 video.** Everything is kept as 100bps does it, and the same
authorities apply:

- the spec at the top of root `test/resources3/style3-preferences.md`
- the newest Style 3 build in the active look (V25 onward; currently Style 3 Video 26)

That covers the scene grammar, the 3D constructions, the `Turn` arcs, the key light and its
per-scene blend, the caption chips, the hero sentences (fly-through-the-lens, the ladder, the push),
the section flashes, the white story beats, rack focus, pacing, the SFX families, and mixing.

**Four things change (§2.1–§2.4), plus Timur's own additions in §2.5.** Since 2026-09-26 those
additions replace 100bps' camera and beat transitions with the journey camera (§2.5). Risers were tried
the same day and are banned (§2.5.3).

### 2.1 Colours — anchored on the LOGO BLUE, `#005DC8`

> Timur, 2026-09-25: "make the video theme a little bit lighter, since the blue that they have in
> their logo doesn't really match the blue there is during the video, and I need that blue to be
> present in the video itself … and black doesn't really fit that well with the kind of blue that
> they have."
>
> This supersedes the first spec (background `#000000`, blue `#6682D8`). The white `#FFFFFF` is
> kept.

| Role | Value | Derivation |
|---|---|---|
| **The logo blue**, the anchor | **`#005DC8`** | the client's own logo file |
| Ground (replaces black) | **`#001C3C`** | logo blue 70% toward black; white on it is 17:1 |
| Ground lift, under the key light | `#003470` | logo blue 44% toward black |
| Light (key cone, rims, glows, accent word) | **`#4D8ED9`** | logo blue 30% toward white; 5:1 on the ground |
| Hot core | `#B3CEEF` | logo blue 70% toward white |
| Deep beam | `#002F64` | logo blue 50% toward black |
| White | `#FFFFFF` | |

100bps is black and grey: a platinum key light, platinum accents, and grey chrome, text and lines.

- **Every grey becomes the logo blue's family.** Hard-coded or tokened, each is mapped by its
  lightness onto the ramp black → `#005DC8` → white:
  - a grey darker than the logo blue becomes a shade of it;
  - a lighter grey becomes a tint of it;
  - so the solids, bars, dials and candles are all the logo's own blue.
- **Pure `#000000` and `#FFFFFF`** in source stay as they are.
- **The ground is set by hand**, not mapped: navy, never black.
- **Light is a tint**, because `#005DC8` is too dark to read as light on the navy.
- **The mapping is code, not judgement:**
  - `bk()` in `Resources/bankers-palette.mjs` does the mapping.
  - `apply-palette.mjs` runs it over a cloned Style 3 source folder.
  - The theme is generated from the `BANKERS` tokens (the demo's `scratchpad/mktheme.mjs`).
- **Red:** 100bps' red (its one colour, used for negative states) stays exactly as 100bps uses it.

### 2.2 White-themed scenes

- **The stage:** 100bps' light stage (`#e8e8e8`) becomes white with a **slight tint of the logo
  blue**: `#EBF2FB` (8% `#005DC8`), with a lift of `#F5F9FD`.
- **Ink on it:** the navy ground, `#001C3C` (15:1). Not black.
- **Unchanged:** the number of white beats, their dissolves, and the caption ink swap all stay
  exactly as in 100bps.

### 2.3 Font

- **Built-graphic text** (the figures, the labels, the object text) is **Anton, weight 400**. This
  was already 100bps' face for it.
- **Subtitles stay exactly as 100bps does them** (Timur, 2026-09-25: "the subtitles should stay the
  way they were with 100bps, maybe except for the font if their proposed font looks good"). That
  covers the caption chips and the hero sentences: size, position, the ladder, the fly-through-the-
  lens entrance, the push, and the accent word's scale jump and gradient (in the blue family, §2.1).
- **The subtitle face is 100bps' own, NOT Anton** (Timur, 2026-09-25: "don't use their font for
  the subtitles, use the 100bps one, even in the next? part where the text should be that 100bps
  cursive sort of font").
  - Caption chips and hero sentences: **Figtree**, at 100bps' weights.
  - The hero's accent word: **Instrument Serif italic**, 100bps' "cursive" accent, with its scale
    jump and gradient (the gradient in the blue family, §2.1).
  - In `fonts.ts` this is `SUBTITLE_FACE = "figtree"`.
- So Anton is for built-graphic text only, which is where 100bps already uses it.

### 2.4 Logo

- **Where it goes:** the Bankers logo replaces the 100bps wordmark wherever 100bps shows its own
  brand, which is the outro.
- **The outro** is 100bps' `BrandClose` exactly (the blue halo, the scale-in, the position), with
  the Bankers logo in place of the "100bps" wordmark.
  - Timur, 2026-09-25: "keep the 100bps outro with bankers instead, I'll adjust it later."
  - **The outro's BANKER$ is filled with a gradient in the logo blue's family:** `#FFFFFF` at
    the top, through `#B3CEEF`, to `#4D8ED9` at the foot. Around it is a `#005DC8` glow, with one
    specular sweep and the mirror floor.
    - Timur, 2026-09-25: "make the bankers text at the very end the right color, look at their
      logo reference image". Then: "change the bankers text in the end to be more visible
      considering the background is almost the same color".
    - Flat `#005DC8` letters sat at 2.8:1 on the navy.
    - The supplied file's shape is used as a mask, so nothing is redrawn.
  - **Centred in the frame, and lit** (Timur: "center the bankers in the very end, and make it look
    sort of better and shinier in a way like you do with 100bps").
- **Logo files**, in `Resources/brand/`:
  - `bankers-logo-white.svg` on dark
  - `bankers-logo-black.svg` on the white stage
  - `bankers-logo-original.svg` is reference only
- **Logo rules:**
  - never redraw, stretch or outline the logo
  - no recolouring or effects, EXCEPT the outro's gradient fill, glow, sweep and reflection above, which
    Timur asked for
  - never separate the hand mark from the wordmark
  - never type "BANKERS" as a stand-in for it
- **No 100bps branding ever appears** in a Bankers video: no "100bps" wordmark, and no "Follow for
  more market breakdowns". If a take says the latter, cut it from the audio and the captions.

### 2.5 Timur's changes on top of 100bps (from the demo, 2026-09-25 → 26)

These are the only deliberate departures from 100bps. Each is Timur's instruction, recorded as he
gave it.

> History: on 2026-09-25, BIG animated captions with parallax and A → B travel were tried and FULLY
> UNDONE at his instruction. On 2026-09-26 he asked for the journey below, with captions at their
> NORMAL size. The journey is the standing rule. The big captions stay undone for ordinary lines;
> the closing question now gets TRACKING TEXT (§2.5.2), which he asked for to practise it for future
> videos.

#### 2.5.1 ★ ONE CONTINUOUS JOURNEY (Timur, 2026-09-26)

> "The video is one continuous journey. A virtual camera travels from point A to point B to point
> C; every scene is a place the camera arrives at, never a cut."

- **Depth layers in every scene:**
  - FG: sharp, large, and cropped by the frame edge.
  - MID: sharp; this is the construction.
  - On every camera move the layers travel at different speeds, so the parallax sells the depth.
- **★ NO BACKGROUND SHAPES, EVER (Timur, 2026-09-26: "I don't want those blurred shapes in the
  background. Remove that completely").**
  - The BG layer was deleted: the distant candles, the street of homes and the colonnade.
  - Behind the MID there is only the field and its key light.
  - Nothing sits blurred behind anything.
- **The engine is `Demo/src/demo/world.tsx`,** a pinhole camera over flat layers:
  - Each scene has a STATION, the camera position it is authored for.
  - Its layers sit at rest distances FG 0.5 and MID 1.
  - A layer at distance D draws at scale R/D, shifted by −Δ/D. The parallax is therefore geometry:
    FG moves 2× the MID.
  - **Defocus happens ONLY rushing PAST the lens** (`nearAt`).
  - **Going FAR, a layer FADES in instead of blurring** (`far`, per layer): a place the camera
    arrives at fades in as it nears. **That distance fade is an ENTRANCE only** (`farUntil`).
- **★ NO FADE-OUT TRANSITIONS (Timur, 2026-09-26: "no fade out transitions make them seemless
  directional ones instead").**
  - Everything leaves by MOVING out of frame: the tape slides off, the bars and the house rush past
    the lens, the Fed sinks out through the bottom, the arrows fly out, the question lifts out
    through the top, and the watermark sinks.
  - An opacity cut is allowed only after the thing is wholly off-screen.
  - This supersedes his earlier "when the camera is zooming out fade the pillars and valve out".
  - Set each `far` window wide enough that the fade lasts ≥ 10 f. The Fed columns once popped in
    over 3 f, and Timur saw it ("the pillars just sort of appear out of nowhere").
  - **Push-past handovers use a RACK FOCUS.** The outgoing MID racks out of focus (`nearAt` eased
    up over 8 f, from just before the push), and only then does the incoming MID come up out of
    depth behind it. That way they share ≥ 15 f without two sharp things ever touching.
  - Clone it; do not hand-tune per-layer speeds.
- **The camera path is a list of eased MOVES** (`MOVES` in `Demo.tsx`). A station is the camera's
  position at the end of the move that arrives there.
  - Every move is `rInOut` (a travel) or `rOut` (a settle), never linear.
  - An idle drift on x, y and z keeps the layers parallaxing while the camera holds.
- **Scene changes are camera moves through the layers,** one of three:
  - **push forward** past the foreground;
  - **slide sideways**, the layers parallaxing out one edge and in the other;
  - **crane**: the camera rises (or falls), so the current place sinks out through the bottom edge
    while the next one comes down from the top. It is one move, so FG pieces of the two places stay a
    fixed 2 × distance apart. The demo's Fed → question uses it, because a zoom-out converged the
    columns onto the dial and the arrows.
  - A **pull back** remains possible only if nothing converges into a collision and the outgoing
    place still leaves the frame by moving (never shrinking into a background).
- **Overlap:** outgoing and incoming scenes are on screen together for at least 0.5 s (15 f).
  `scratchpad/sweep.mjs` measures it per transition and refuses under 15 f.
- **Never a panel wiping in from any edge to change scene.**
- **FG placement:**
  - On a sideways move, the outgoing scene's FG sits on the side it LEAVES from, so it exits first
    and never sweeps across the construction. The incoming scene's FG sits on the side it arrives
    from.
  - At rest, FG stays clear of its own MID text, the caption slot and the bottom logo.
  - **FG arrives with the camera, out of depth, never by a sideways slide of its own** (Timur,
    2026-09-26: "the pillars shouldn't come in from the side, it makes their animation too
    rigid").
  - A pinhole-projected FG converges on the centre when far, so keep it invisible until it has
    spread clear of its MID: the Fed columns only show within 2.45× of their rest distance.
  - **An outgoing scene never touches the incoming scene's objects** (Timur: "the clock visuals
    with the pillars intersect the next scenes visuals").
- **Sharp against sharp is still a defect.** The zero-intersection rule stands (Timur, 2026-09-25:
  "the stopwatch intersects the bars, that is not ok").
  - Objects may pass in DEPTH, meaning one is defocused (≥ 4 px) behind or in front of the other.
  - Two sharp objects never share pixels. The sweep counts only sharp items for CROSS.
- **Every asset enters from an edge or from depth, and leaves the same way.** It is eased in and
  out, never linear, never snapping (Timur, 2026-09-26: "everything needs to have a smooth
  transition").
  - **Nothing may pop.** A growing solid's extrusion grows with its height and fades up over its
    first 12% of travel. A mortgage bar once appeared with its full cap and side in one frame:
    "the bar for the second scene also just sort of pops in".
  - Nothing switches on a threshold either: dial ticks light by a blend as the needle reaches them.
  - Figures and labels use `fromDepth()`.
  - Constructions arrive with their station.
  - The bottom logo rises in from the bottom edge and sinks back out.
- **Pacing: hold on the hook before the first move** (Timur, 2026-09-26: "add some waiting time on
  the first scene before transitioning to the next").
  - `captions_vo.mjs` inserts `VO_GAP` (24 f) of silence into the take in the pause after sentence
    1.
  - **★ The cut point comes from the WAVEFORM, never the transcript** (Timur, 2026-09-26: "cut the
    VO better because I hear the beginning of mortgage rates at around 2 seconds").
    - whisper put "Mortgage" at 2.50 s; the voice starts it at 2.24 s, so a transcript-midpoint cut
      sliced the "M" onto the first piece.
    - The script finds the silent run (≥ 40 ms under −50 dBFS) and the next onset (> −40 dBFS),
      cuts on a frame inside the silence, and moves a late word to its measured onset.
    - It REFUSES a cut outside the silence. This was proven by putting the old cut back.
  - `Demo.tsx` plays the WAV in two pieces around `VO_CUT`, and every later cue moves with the
    voice.
  - The first slide starts 15 f before sentence 2.
- **Nothing is ever static.**
  - Holding elements drift slightly: each FG piece has its own idle periods, and the MID keeps its
    `Turn` arc.
  - Several things are always mid-motion at different phases.
- **★ JOURNEY LESSONS FROM VIDEO 1 (2026-09-26; 11 places, each proven by the sweep):**
  - **Cranes fight the caption slot.** A place craning in from above crosses y 261–321 while a chip
    is showing, and one leaving through the top does the same.
    - Prefer pushes and slides. Crane only across a pause with no chip on screen.
    - A crane arrival's FG must sit on the side it comes from (top for a crane up). Otherwise, moving
      at 2×, it sweeps across its own MID.
  - **Every place brings its BASE with the camera:** the axis, the plinths, the logo, the tile floor.
    - Constructions cued only to their spoken words arrive EMPTY, and the half-second overlap
      collapses. Video 1's first sweep had six handovers under 15 f.
    - The spoken cues then light, grow and label what is already there.
  - **Slide distance ≥ the constructions' width + margin** (1,020 px for ~880-px MIDs). Two places
    at the same depth slide at the same speed, so they keep a fixed gap. The outgoing one is also
    wholly off-screen before it unmounts (560 px let the chart slide onto the memory module).
  - **Pushes take 44 f** (the question's took 56 f: the takeaway's wide plinths leave the frame
    fast); slides take 40 f.
    - A pushed-in MID uses far [1.8, 2.8]: it shows faint and small from the push's start. That is
      safe because the outgoing MID has already racked out.
    - A pushed-in FG uses far [1.3, 1.9], or later where its pinhole path converges onto its MID
      (the takeaway's bill used [1.15, 1.45]).
  - **The place table is the spine** (`PLACES` in `Video.tsx`): id, how the camera arrives
    (push / slideR / slideL), when (a sentence start from the take), and white or not.
    - Moves, stations, overlaps, rack focus, white dissolves, key lights and swooshes are all derived
      from it.
    - Each place's MID and FG live in `places/` and `fg.tsx`, wired by `places/registry.tsx`.
    - **Clone this structure for Video 2.**
  - **CSS 3-D walls:** with the origin on the shared edge, a floor object's side wall is
    `rotateY(-90deg)` and its front wall `rotateX(90deg)`. `rotateY(+90deg)` sank Micron's index
    column into the tiles, where it showed as a dashed line.

#### 2.5.1a ★★ EVERY OBJECT ON SCREEN NEEDS A REASON THE VIEWER GETS INSTANTLY (Timur, 2026-09-26, Video 1)

> "Make the micron card … more realistic. Right now it just looks like some black card, make it some item that
> is actually tied to micron." · "Change the object in the bottom right at 18 seconds to something more
> intuitive." · "Same with the shopping basket … replace it with something more connected to the context. Save
> this as a preference from now on, the reason these objects are on the screen should really make sense."

- **The test for every FG piece (and every prop):** could a viewer say in three words WHY it is there, from
  what the voice is saying at that moment? If not, it is decoration, and it goes.
- **What failed in Video 1, and why:**
  - A DRAM package drawn as a dark rounded square. It was technically "a Micron chip", but it READ as a black
    card. Replaced by a **Micron M.2 NVMe SSD**: a real Micron product with its label, contacts and parts.
  - A silicon wafer under the share-price chart. It was about chips, not about the sentence ("worth $320 billion
    … $1.2 trillion"). Replaced by an **LED stock ticker**: MU ▲ bright, JPM — dim.
  - A shopping basket for an "index-fund basket". That is a pun on a word in the brief, not the thing. Replaced
    by **the viewer's own index-fund statement**, MU and JPM highlighted among its holdings ("you already own
    both of them").
- **Literal beats clever. A recognisable real object beats an abstract one.** A product with its maker's label
  beats a generic part, and the thing the sentence NAMES beats a metaphor for it.
- It extends §0's "the real thing its lines name" and the root rule against placeholder shapes. Those ask
  whether an object is REAL; this asks whether its PRESENCE makes sense.

- **★ AND THE CORNER PIECES MUST BE WELL MADE (Timur, 2026-09-28, Video 2: "the visuals that appear either at the
  bottom right or bottom left should look better and be more detailed in general").** A FG piece is the object
  nearest the lens, so it must survive a close look. Build it like Video 1's SSD, not like an icon:
  - real construction: thickness and edges, the parts the real thing has (a receipt's thermal-print texture and
    its torn edge, a clipboard's spring clip and rivets, a wallet's stitching, card slots and fold);
  - material: gradients that follow ONE light (the key, upper-left), a specular edge, a soft contact shadow, and
    fine secondary detail (print lines, grain, reeding, screws);
  - legible, real text only where the real object carries it.
  - A flat shape with two gradients and three bars is a placeholder, and it fails the root CLAUDE.md
    placeholder rule.

- **★★ NO SCENE LASTS MORE THAN 6–7 SECONDS (Timur, 2026-09-28, Video 2: "there should be more scenes in the video,
  the audience needs to stay entertained. This doesn't mean that the video should get longer, it means that the long
  scenes should be split up into smaller ones. Don't let a scene last for more than 6-7 seconds").**
  - A place is measured from its arrival to the next arrival. A place that holds a longer stretch of the script is
    SPLIT on its sentences.
  - Each part gets its own construction, or, where the idea continues, the camera travels on to a new framing of the
    same construction, as Video 2's honest part moves from the gap to its two futures.
  - Same running time, more scenes: Video 2 went from 6 places to 12.
  - Check it on the TAKE's timings, not the provisional ones: a real read can stretch a place past 7 s.

- **★★ EVERY BANKERS VIDEO HAS REALISTIC HERO OBJECTS, NOT ONLY CHARTS (Timur, 2026-09-28: "the previous video had
  lots of those realistic visuals like gpus and stuff since it was relevant to the video. I want such scenes in all
  the bankers videos, so find some relevant visual and do the same thing").**
  - Video 1's MIDs were real things built in detail: the memory module, the AI processor with its HBM stacks, the bank
    and the chip.
  - Each video finds the real objects its lines name and makes several places around them: a gauge for a reading, a
    fuel dispenser for gas prices, a wallet for budgets.
  - Each object gets Video 1's level of construction: parts, depth, material, one light.
  - Charts still carry the numbers. The objects carry the story between them.

#### 2.5.1b ★ WHEN TWO SCENES LOOK VERY DIFFERENT, CARRY SOMETHING ACROSS (Timur, 2026-09-26, Video 1)

> "The transition at one minute and 25 seconds has an element that sort of just appears on screen, which
> isn't smooth, and overall it just isn't seamless enough due to the visuals being so different."

- It was the index (white tile floor, basket) pushing through to the takeaway (dark stage, a bank and a chip on
  plinths). Two defects compounded:
  - **The pop:** the takeaway's bank and chip sat HIDDEN behind the outgoing floor's full-frame blur. When that
    layer passed the lens and vanished, they were revealed in about 5 frames, and the $100 bill came in the
    same moment.
  - **Nothing was continuous:** a push-through is only seamless when the two places read as one world. White
    tiles to a dark hall does not.
- **The fix is a MORPH, not a push** (kind `morph`: no camera displacement, so both places share one
  coordinate space):
  - the floor DROPS away (a directional fall, never a fade) and the white stage drains with it;
  - the two company logos NEVER LEAVE: they hang as the floor falls from under them, then glide down onto the
    two plinths rising where the columns stood, recolouring with the stage;
  - the bank and chip arrive only once the plinths are up;
  - the basket drops out and the bill rises in, both from the bottom edge.
- **How it is built** (Video 1, `places/morph.ts`, cloneable):
  - **One copy of every shared number.** The morph's timings, the logos' boxes and the column-growth ramp are all
    imported by BOTH places, so the hand-over cannot drift apart. It was verified pixel-exact: the logos' ink
    boxes are equal on the frames either side of the swap.
  - **Timings are measured from the easing curve**, not guessed. On the house ease-in the floor clears the
    logo at 13 f, the plinth zone at 21 f and the frame at 26 f. The hand-over waits for the first, the plinths
    for the second.
  - **Items carried across are marked `data-probe-also="<place>"` while in transit.** The sweep's OVERLAP then
    counts them for both places (a canary proves it), and the mark comes off when they land. Unmarked, the
    count read 12 f and refused; marked for the whole scene, it read an inflated 156 f; marked in transit only,
    it reads the honest 30 f.
  - **FG pieces carry themselves through the bottom edge**, because there is no camera move to carry them. The
    outgoing piece falls WITH the floor (same displacement, so they never close on each other).
- **Rule:** before choosing a push or a slide between two places, ask what they SHARE (a company, an object, a
  number) and hand that element across the cut. If nothing is shared and the looks differ (white ↔ dark, flat ↔
  3-D), design a bridge object. Never let anything be revealed by another layer vanishing in front of it.
- Video 1 also: the EPS scene's "A YEAR AGO" / "EXPECTED" labels sit 22 px right of the $0 axis (Timur: "should
  be moved right a bit"), not flush on it.

#### 2.5.1c ★★ EVERY BANKERS VIDEO LOOKS LIKE THE LAST ONE (Timur, 2026-09-28, Video 2)

> "Recreate the hook scene completely, it doesn't look like a regular bankers video. Look at the last bankers video
> as a reference. Most of the scenes look completely different to the last video, and I don't like that so adjust the
> style until it looks like it did last video."

- ★★ Then, the same turn: "yeah this video literally doesn't look like the previous one at all. I need you to make it
  look like the previous one because thats the style that we're aiming for and need to stick to." **Video 1's look IS
  the Bankers style.** Every scene of every later video is built to sit inside Video 1 unnoticed.
- **The previous Bankers video is the LOOK reference for the next one** — not just its engine. Video 2's first cut
  kept Video 1's camera, captions and palette but drew its places as flat illustrations: a line chart on white, a
  flat pump, dashed paths, a paper receipt. That read as a different channel.
- **What makes a place look like Bankers** (from Video 1): extruded painted-face SOLIDS (`Solid`, `FIN`) on a
  `Turn` arc with a `Pool3D` floor under them; big Anton figures sitting above their solids; the blue-family
  finishes; the key-light cone on the navy ground; logos and real objects built as 3-D pieces, not line drawings.
- **A brief's content (and a mandated scene) is built IN that vocabulary.** The brief decides WHAT is on screen;
  the last video decides how it LOOKS.
- **Before handback, put a still of each new place beside the matching kind of place in the last video.** If it
  would not sit in that video unnoticed, it is not done.
- **★ THE HOOK MUST BE STRONG, and its STYLE comes from the 100bps (Style 3) hooks** (Timur, same day: "The hook
  does need to be strong, but you should take inspiration from some of the 100bps videos for the overall style of
  it"). So the hook is built from 100bps' hook grammar in the Bankers colours: one big construction centred on the
  key light, a hero figure that lands, extruded solids on their pool, something already moving on frame 0. Not a
  collage of the brief's props. ⚠ The CAMERA stays Video 1's (§2.5.1d): 100bps' slaved camera was tried on Video 2's
  hook and read as jitter.
- **★★★ AND IT HAPPENED AGAIN ON VIDEO 7 (Timur, 2026-10-07: "Overall, the video doesn't really look like the past videos that
  we've made for bankers, something is off. Its something with the visuals used and the colors I think, but I'm not sure. Compare
  this one to the previous ones, and fix it. Ensure that the full video respects the style's rules too.")** Every check was clean,
  and the film still read as another channel. Contact sheets of Videos 3–7 side by side (a frame every 2.5 s) showed why:
  - **Flat drawings instead of solids.** The teach was a flat dot grid, then a flat 2-D treemap; the honest part was thin strokes on
    empty navy; the bill was a flat pale card. Videos 3–6 build EVERY place from extruded, lit solids on a floor.
  - **Dark, low-contrast colour.** The hook's wall was 500 navy-on-navy tiles. Videos 3–6 put pale lit faces (white → `#B3CEEF`
    → `#347ED3`) with blue extrusions on the navy, so the frame reads bright and glossy; the dark is the ground, never the object.
  - **Small or off-centre constructions with half the frame empty** (the breadth bars in the upper left, the honest lines low and
    thin). Videos 3–6 centre ONE big object, ~70–85% of the width, standing on a floor at y ≈ 1300–1400.
  - **A chart that collapsed:** zero-based WEEKLY candles over 14 weeks are 10-px bodies on a 1,000-px column, so the scene
    read as a plain blue slab.
  - Rule slips the checks did not catch: completion marks mounted on a threshold (`past > 0.98 &&`), a tile colour switched at
    0.5, and the teach without a `Turn`.
  - **So:** the side-by-side comparison (STYLE §15.3) is a standing step with a tool, `Resources/lookcheck.py "<video folder>"`.
    It writes a sheet of every settled place above the last four films' places, and it is read BEFORE the handback, not after
    the user sees the film. Its numbers only report (and refuse a place emptier than anything in those films): measured, they
    could not tell the rejected build from Video 4, so the eye on the sheet decides.

#### 2.5.1d ★★★ THE CAMERA AND MOTION ARE VIDEO 1'S, EXACTLY (Timur, 2026-09-28, Video 2)

> First: "the video needs to feel more alive, it needs more movement and less parts where the camera stays still for too
> long … save that as a style preference." Then, having seen the result: "This video is absolutely terrible. Everything
> about it is wrong. Why the hell is the camera so jittery? Just make everything except for the content and some of the
> visuals the same as it was last video."

- **What made it jittery (never again):**
  - the idle float tripled (x ±14, y ±10, z ±0.02 instead of ±6 / ±4 / ±0.008);
  - a camera "beat" chained onto every sentence, so the frame lurched every 1–2 s;
  - the hook's camera SLAVED to a price series: it followed the zig-zag of the quarterly closes and jerked on every
    candle;
  - a camera jolt when a figure landed.
- **The rule now:** the camera is Video 1's engine, byte for byte (`world.tsx`, `track.tsx`: the same float, pushes,
  slides, tilts, rack focus and caption camera). Only the CONTENT and the scene objects are new in a later video.
- **"More movement" is met INSIDE the places, never by the camera.** Constructions draw, grow, light and turn on
  their words, the way Video 1's did (its candles drew, its bars rose, its tiles lit). Never add camera moves to fill
  a hold.
- **Never slave the camera to data.** A camera that follows a real series inherits every wiggle in it.
- **★ ZOOMS EASE IN WHAT THE EYE SEES (Timur, 2026-09-28: "the transitions with the zooming in feel a little linear,
  make sure to smooth out the camera movement when it starts moving and when it approaches the final destination").**
  - **Why an ease on z is not enough:** a layer's size is R / distance. Easing the camera's z (even in-out) still makes
    the arriving place grow fastest in the LAST frames: 1/D² is 5× steeper at the end of a 1.25 push.
  - **The fix:** push moves interpolate the arriving layer's DISTANCE geometrically, `D = Ds·(De/Ds)^e`, so the zoom
    RATE is what gets eased. `e` is a smootherstep (zero speed and zero acceleration at both ends).
  - The camera starts soft and lands soft. It applies to every place push, the caption pushes and the push-through
    to the close (`ease: "zoom"` in `world.tsx`).

#### 2.5.2 ★ THE CAPTION CAMERA — important lines only (Timur, 2026-09-26)

- **Captions stay at their normal size and in 100bps' form:** chips at y 291, hero sentences as
  they are.
- **On the important lines only** (the hook, the reveal, a key number), the caption gets a camera
  move of its own. The world camera moves with it, so the layers behind parallax in step. There are
  two kinds:
  - a slow eased **push-in** toward the text over the line's duration;
  - a short **pull-back** as it lands.
- **Never** on ordinary lines, never a linear zoom, never a pop.
- **★ TRACKING TEXT for the closing question** (Timur, 2026-09-26: "instead of using generic captions
  for when the VO says: So where do rates go next? … use the tracking text feature … to practice
  for future videos, so make sure it zooms closer to the text almost like its 3d").
  - **It is `Demo/src/demo/track.tsx`.** The line is set BIG in real CSS 3-D:
    - each line sits on its own depth plane (the accent word nearest), so the lines parallax as
      the camera dollies;
    - each word flies in FROM DEPTH on its spoken frame;
    - the camera then tracks in toward the text for the rest of the line (a world move too, so the
      FG arrows parallax with it), while the block turns slowly toward square-on and the
      letter-spacing opens.
  - **Faces:** Figtree, with the Instrument Serif italic accent and its gradient.
  - **Line spacing is 100bps' hero rhythm** (Timur, 2026-09-26: "the lines are too far apart, make
    the overall spacing between lines similar to the way it is with 100bps").
    - 100bps' line-height 1.25 leaves ≈ 0.5 × the size between a baseline and the next line's
      letters.
    - Lines are placed by baseline: the next line's INK top sits 0.5 × the upper line's size below
      it, from the font's own glyph metrics (`layout()`). A line-height rule opened a big empty
      band above the huge lowercase "next?".
  - **It LEAVES THROUGH THE TOP** as the camera tilts down onto the close — ALL of it, "next?"'s
    foot included, before the cut (Timur: "make the next? text leave the screen a little sooner since
    the bottom of it stays on screen in the end"; the lift is now 1800 px over 60 f). The logo fades in only as
    the gap between the question's lowest ink and the logo's top opens (`trackBottom()`, computed
    from the same geometry the text is drawn with). Timur: "the bankers at the end should not
    intersect with the other text at all".
  - **Use tracking text for a video's closing question or hero line in future Bankers videos.**
- The caption is modelled at distance 0.7, so a push of dz scales it by 0.7/(0.7 − dz). In the demo
  that is:
  - the hook: push-in, 6–79, dz 0.06, ≈ 9%;
  - the key number "7% this week.": pull-back as it lands, 98–118, dz 0.04, ≈ 6%;
  - the reveal "The Fed raised rates a quarter point.": push-in, 217–270, dz 0.05, ≈ 8%.

#### 2.5.3 ★ SOUND FOR THE JOURNEY (Timur, 2026-09-26)

> "Swoosh on large entrances, exits and camera moves, varied. Context sound effects only for
> actions visibly on screen."

- **A swoosh-family sound on every large entrance, exit and camera move,** a different one each
  time: `whooshsoft`, `swoosh`, `whooshlong`, `airwoosh`, `lowwoosh`.
  - Each is placed so its measured PEAK lands on the move's fastest frame, which is the middle of
    an `rInOut` move.
  - Peaks, in frames from the file start: swoosh 12, whooshlong 12, whooshsoft 8, airwoosh 21,
    lowwoosh 13.
- **⛔ NO RISER, EVER** (Timur, 2026-09-26: "remove the sfx used at 1 second, never use it again").
  - The riser swelling into "record" was the sound at 1 s.
  - All risers were removed, including his earlier "risers into every reveal".
  - Never reintroduce `riser.wav` in a Bankers video. This matches the Style 3 doctrine's "riser
    never".
- **Context SFX only for actions visibly on screen:** the tape printing, a pillar rising, the needle
  sweeping, a solid settling.
  - Nothing plays for a thing that is not moving in frame.
  - Nothing plays for a camera move except its swoosh.

#### 2.5.4 The bottom logo

- **A small Bankers logo at the bottom of every frame.** "Use bankers svg at bottom of video make
  it smaller."
  - The white file on dark, dissolving to the black file on the white stage.
  - **The sweep does not count it in collisions.** Everything passes beneath a watermark (like a
    broadcast bug), including the Fed sinking out through the bottom edge.
  - **A WATERMARK, at 30% opacity** (Timur, 2026-09-26: "the bankers logo at the bottom should be
    transparent, not that visible. It's more like a watermark"). It was 90%.
  - **130 px wide, centred at y ≈ 1745 — at the bottom of the frame** (Timur, 2026-09-25: "make it
    smaller and put it at the bottom"). It sits inside the Reels UI band, by his choice.
  - It is the client's transparent SVG. A WhatsApp copy arrives as a JPEG with a grey ground and
    no transparency, so do not use that copy.
  - It rises in from the bottom edge at the start and sinks back out as the outro's big logo
    arrives (§2.5.1: every asset enters and leaves from an edge or from depth).

#### 2.5.5 ★ LESS ON SCREEN — one short label per number (Timur, 2026-09-26)

> "Less unnecessary information like the info under the main number with the dots between notes
> and dates."

- **A figure carries at most ONE short label:** a year, a name, or TODAY / NOW / PEAK. Examples:
  "18.63%" over "1981", "$51,349" over "NASDAQ", "$2,465" over "AT 6.26%".
- **Never a "·"-chained note** such as "THE RECORD · OCT 9, 1981" or "RAISED · SEPT 17, 2026", and
  never a full date where a year says it.
- **No fine-print lines on screen:** loan terms, "price only", a series' formal name. They go in the
  POST CAPTION, which is the root rule for disclosures anyway. The caption chip and the voice carry
  the context.
- **The facts behind every figure still live in the data file** (dates, series, definitions), so
  the build summary and the post caption can cite them.
- **The demo predates this rule.** "RECORD CLOSE · SEPT 22" and "FED FUNDS · 3.75% → 4.00%" still
  sit under its figures; bring them in line on its next revision.

---

## 3. Building a video

1. **Folder:** `Videos/Video N — [short title]/`, numbered independently of every other account,
   each a standalone Remotion project. Studio port **3400 + N**, serve **4400 + N**. The demo is on
   **3400**.
2. **Video 1:** clone the newest Style 3 build (V25+), then run the Bankers pass:
   - `node Resources/apply-palette.mjs <src folder>`, then read its report;
   - `theme.ts` → the Bankers tokens (`Resources/bankers-palette.mjs`);
   - `fonts.ts` → every face is Anton 400;
   - the outro → the Bankers logo;
   - strip anything that names 100bps.
3. **Later videos** clone the previous Bankers video, which already carries the pass.
   - **★ Then copy `Resources/kit/*` over the clone's engine files, and run
     `node Resources/stylecheck.mjs "Videos/Video N — …"` before writing a single place** (STYLE.md §0, §15). It must
     end CLEAN before every handback, next to the every-frame sweep. A rule changes only when Timur asks: first
     STYLE.md and its §16, then `Resources/kit/` if the engine moves.
   - **Video 1** is `Videos/Video 1 — Micron vs JPMorgan/` (Studio 3401, serve 4401), the first
     client video (2026-09-26). It was cloned from `Demo/`; Video 2 cloned it (below).
     - It carries the place table, the guard ported from Style 3 Video 26 (`guard.mjs` +
       `guardtest.mjs`, armed before the take from `script.mjs`'s CHANGES), and the provisional take.
     - **The provisional take:** until Timur's VO lands, `synth.mjs` writes a word-timed take from
       the corrected script at the demo take's measured 3.26 words/s. `captions_vo.mjs` runs the
       same code on it as on the real `fw_words.json`, so the film re-times itself when the real
       take lands.
     - `render.mjs` refuses a master while the take is still synthetic.
     - **The real take landed 2026-09-26** (ElevenLabs "Jon – Calm Presence", 114.9 s → 97.8 s
       trimmed; the film runs 101.6 s).
       - It was read from the BRIEF, like four Style 3 and OffCamCelebs takes before it. All five
         corrected lines are in their brief form, and the guard caught every one on arrival and
         blocks the master.
       - **Asked to "render" while the guard blocked (2026-09-26):** `render.mjs --review` renders the
         film under ANOTHER name (`out/…_REVIEW_not-for-posting.mp4`) and never writes the master's
         path. The guard's refusal was first re-proven on the plain command. The master waits until
         the lines are re-recorded, or until Timur explicitly accepts them (then set `accepted: true`
         on those entries in `divergences.mjs` and regenerate).
       - The film re-timed itself from the transcript. Two anchors had to move because the take
         merged sentences: the makers' slide now hangs on the word "three", and the key-number
         caption camera on "ten".
   - **Music:** Timur chose the demo's Yeat bed for Video 1 anyway (2026-09-26: "Use the Yeat track
     anyway"). He confirmed it when the take landed ("vo in public, use yeat"). It is a commercial
     track, so flag the client's rights in every build summary until he confirms them.
     - **The Yeat track's DROP is at 13.33 s** of the source: its intro sits at about −19 to −23 dB,
       then it jumps to about −6 dB.
       - Played from the top, the drop fell mid-sentence.
       - So `bedsrc.mjs` starts the bed where the drop lands on the reveal line, "The company is
         Micron" (the first word of section `what`). The hook plays over the quiet intro.
       - The offset comes from the generated captions (`bedPlan()`), never from a typed frame.
     - **The envelope steps at the drop** (`bedenv.mjs`):
       - The intro is one window aimed 8 dB under the voice, the edge of the band.
       - The body uses 10 s windows at 3.5 dB speech-gated.
       - The gain changes in 0.1 s at the drop, where the music's own jump hides it.
       - Linear 10 s knots would have smeared a ramp across the drop.
       - Level, envelope and fades are baked into `public/bed.mp3`, and the volume is a static 1.
       - Measured: every window within 0.2 dB of its target.
     - The track is copied into the video's own `public/music_yeat.mp3`: the demo's relative path to
       Style 3 Video 26 no longer resolved one folder deeper.
   - **SFX levels (Video 1, measured from the rendered stem at full bandwidth):**
     - `PRESENCE` 1.59, and per-family swoosh volumes from their measured peaks: whooshlong 1.6,
       swoosh 1.5, airwoosh 0.8, lowwoosh 1.1, whooshsoft 1.0.
     - EVEN[] matches the files' MEANS, and their crest factors differ by about 6 dB.
     - Result: swooshes 15–18 dB under the voice peak, context 19–21 dB, subs about 26 dB (they are
       52 Hz, and a peak reading undersells them).
     - `scratchpad/sfxpeaks.mjs` measures it.
     - ⚠ Decode at 48 kHz. A 9 kHz decode filtered out the `data` bleeps and reported them as silence.
   - **Video 2** is `Videos/Video 2 — Sentiment vs Stocks/` (Studio 3402, serve 4402), built 2026-09-28,
     cloned from Video 1; **Video 3 clones Video 2.** Composition `SentimentVsStocks`. The brief capped it at
     80 s; it runs ≈ 59 s on the provisional take. Its lessons:
     - **★ Its first cut looked nothing like Video 1, and Timur rejected it (§2.5.1c, §2.5.1d).** The first build
       drew the brief's hook literally: a paper receipt as a far plane, a pale 3-D number, glow-blurred candles riding to
       the lens, and an exit flown through the paper. Its other places were flat illustrations. A second pass added
       camera beats, a tripled float and a camera slaved to the price data; that read as jitter. What stands now:
       - Every place is built from Video 1's pieces: blue solids, white Anton figures, pale labels under an axis,
         the pool, and Video 1's candle inks.
       - The camera is Video 1's engine byte for byte (`world.tsx`, `track.tsx` copied back).
       - The brief's props survive as content: the receipt is a corner FG piece (GAS $4.48), "48.1" is a figure,
         the candles are a real S&P 500 tape.
     - **Then twelve scenes (Timur, same day: 6–7 s per scene, realistic hero objects, better corner pieces).** Six places
       became twelve on their sentences. New realistic MIDs: a machined sentiment gauge on the demo's dial recipe, and a
       fuel dispenser. New corner pieces: survey binders, an earnings report, an hourglass. Two mechanisms were added:
       - `keepMid` / `keepFg` in the place table let the camera travel across ONE construction as successive scenes
         (the honest part: gap → futures → pull-back). A kept MID is marked `data-probe-also` for the framing it is in,
         so the sweep's overlap count sees it.
       - Consecutive white places form one white RUN (flood on the first, drain on the next dark one). The first
         version counted a white-after-white place as white from frame 0, and the whole film went white.
     - **Pushes ease in log-distance** (`ease: "zoom"`, §2.5.1d): Timur found them linear.
     - **The real take landed the same evening** ("vo in public, use a song other than the yeat one").
       - ElevenLabs "Jon – Calm Presence", 67.5 s raw → 58.3 s trimmed. The film runs 62.5 s, inside the 80 s cap.
       - **It was read from the BRIEF again.** Both corrected lines are in their brief form ("Every other time people felt
         this bad…" [high], "Sentiment measures what people pay" [low]). The guard caught both on arrival and blocks the
         master.
       - The hook's two fall cues follow the voice: on the corrected line they are the years; on the brief's they are
         "bad" and "falling". `captions_vo.mjs` decides with the guard's own pattern, read from divergences.json.
       - The take joined sentences with commas, so the hook's tape now slides in on the word "Yet" (`CUE.yet`), and the
         chips break at clause commas (STYLE §13.1).
       - Whisper split "74 | -year" and "all | -time", wrote "second lowest" open, and title-cased "Consumer Sentiment
         Survey". All are fixed in the generator.
       - A measured silence snap was added: 9 words moved to their onset.
       - The gap scene ran 7.8 s on this slower read. It is split: **gapB** is a camera pull-back across the same bars
         (x +60, z −0.2) after the calendar flips on "Today", and the calendar slides out with it (`exit`).
       - **The bed is the Succession track** (Timur: "use a song other than the yeat one"; STYLE §11.3). It is flat, so
         it plays from its top. Mixed from the rendered stems, it sits 3.5 dB under the voice in every 10 s window (within
         0.2 dB). The swooshes sit 15–18 dB and the context sounds 21–23 dB under the voice peak. The mix peaks at
         −3.3 dB.
     - **Timur's third review (2026-09-30): "the first half completely lacks good visuals … the hook scene is visually very
       weak, improve it a lot, perhaps by taking some inspiration from 100bps"; then "at 11 seconds, the screen randomly
       changes and becomes brighter".** Rules: STYLE.md §6.8, §9.6, §10.1, §16. The build:
       - **A forwarded hook revision prompt** (four depth planes, a soft gas receipt, a slamming extruded 48.1, erupting
         candles, ghost stacks, motes) was built, then SCRAPPED at Timur's word: "no, scrap the hook completely, don't listen
         to the prompt, undo the changes relating to the hook. Create some sort of chart hook scene, using inspiration from
         100bps". Nothing of it remains. (Its diagnosis step did find the old hook's frame 0 was an empty boxed panel.)
         ⚠ It also asked for a 1980 ghost "falling": when sentiment bottomed in May 1980 stocks were RISING, so that would
         have been false; check any "every other time" visual against divergences.json.
       - **The hook is now THE JAWS** (`places/jaws.tsx`): the S&P 500's month-end closes and the Michigan index, both as %
         change since Dec 2021 on ONE zero-based axis, leaving one bead and opening apart (stocks the bright thick ribbon to
         7,743 NEAR A RECORD, feelings to 48.1 WORSE THAN 2008 under 2008's low); the kicker lights 2022 red, when both fell
         together. Frame 0 is already ~30% drawn. `spxq.mjs` now also writes `SPX_M` (month-end closes, Dec 2021 →).
       - **First-half objects:** "On Friday" keeps the University's columns and gains Michigan's extruded Block M, with the
         last twelve readings TRACKED point to point into TODAY 48.1 (the base arrives with the camera, so it never lands
         empty); the 2008-vs-today scene is a real LED MARKET BOARD (housing, feet, bolts, lamp, a lamp field) whose two
         columns keep the honest drawdown chart — 2008 drains row by row to 57% with the lost rows dim red.
       - **The 11 s brightening was a one-frame jump of +69 levels** (frame 347 → 348): the pushed-past terminal hung over the
         white stage as a dark blur and was unmounted at once. The two monitors did the same into the pump (+43, 32.5 s).
         Pushed-past layers now dissolve over [t0 + 4, t0 + 26] (a distance-keyed fade ran in ~4 f at SETTLE's peak speed and
         still flashed). `scratchpad/flash.py` refuses any one-frame change over 25 levels; proven on the old frames.
       - **The hook was then stripped** ("too many random elements in the hook scene, like lines and stuff"): no zero line,
         no dashed record or 2008 level, no stretch, no band — only the two ribbons, their start, heads, names and verdicts.
       - **The flash fix, final form:** a fade on the pushed-past layer cut three hand-overs under 15 f (the lens pass sets
         their length), so instead the WHITE FLOOD waits until the outgoing place is through the lens: a push out of a dark
         place floods from t0 + 16, not t0 + 6 (`Video.tsx`). The frame brightens as one dissolve.
       - **Same day, more notes:** the pump's crown was drawn BEHIND the cabinet (its white cap cut across it) — now seated on
         it and drawn in front; the SFX at 11 s was shorter than its animation — process sounds now span their animation's
         own window (`proc()`, chained past the file's length) and the bundle refuses a short one (proven by sabotage); the
         data texture is rationed to 3 computing moments; the hook's red 2022 stretch DRAWS along each ribbon; and the 41 s
         scene gained the eight biggest companies' real marks (`marks.ts`, simple-icons CC0, Microsoft from its geometry;
         data.ts BIGGEST — ★ re-check against SPY's holdings on upload day) and three extruded PROFITS bars from zero
         (2025 → +32% → +15%, FactSet CY2026/CY2027), replacing a numberless rising curve.
       - **The bed is Daphni — "Poly"** ("use a different song" → WW3 → "different song" → he chose Poly), copied from
         OffCamCelebs 014, re-mixed from the rendered stems at 3.5 dB speech-gated per window. ⚠ Commercial: flag the rights.
     - **Timur's second review (2026-09-30).** He said the hook and the corner assets looked "claudy" (AI-generated), there
       were too many zooms after 42 s, and the "≠" blurred at 44 s. The demo "looked great because it focused on 15 seconds",
       and it "used assets like the roman pillars to create an animation". All rules are in STYLE.md §7.1, §7.6, §8.7a,
       §10.1, §10.2 and §16. The build:
       - **The hook is ONE construction**, a trading terminal (`places/terminal.tsx`):
         - how Americans feel since 2007 in the lower pane, the S&P 500's quarterly candles in the upper pane;
         - both zero-based, on one time axis;
         - the camera travels up (hookB) and pulls back (hookC), and red bands drop through both panes at 2008 and 2022.
         - The gauge and the receipt are gone.
       - **whatA is framed by the University of Michigan's columns** (`places/columns.tsx`), a FRAME layer that comes out of
         depth with the camera: the demo's Fed composition.
       - **Corner pieces only on the nozzle and wallet scenes**, rebuilt as extruded solids. Seven others were deleted.
       - **The "≠" and the honest part now arrive by slides**, and the caption push on "not the economy" is gone.
       - **Rack focus starts with the push**, not 6 f before.
       - **Kept constructions no longer far-fade on a pull-back.** The hook's terminal dimmed to about 20% under the default
         [1.25, 1.5]; kept MIDs now use [2.2, 3.2].
       - stylecheck enforces the new zoom rules (27 canaries).
     - **Timur's review of the wired cut (2026-09-29).** All eleven notes are in STYLE.md §16. The build:
       - **Camera:** every move is now on SETTLE (world.tsx): a soft start, then one long deceleration. Pushes run
         56 f, slides 48 and the question 64. Slides scale by the outgoing construction's distance, so what they leave
         crosses a full frame.
       - **FG pieces on a push** are projected by the landed camera and glide into their corner (FgEnter), instead of
         swelling out of the vanishing point.
       - **The hook's red candles** are a quick wave (14 f each, 2 f apart), lit on "time" and "bad", so 2022's fall has
         screen time.
       - **The hand-over into "On Friday":** the exit leaves as "…falling." ends, with tilt 160 and VO_GAP 12.
       - **The arrows** became two trading monitors (STYLE §10.2: nothing basic).
       - **The lows scene's red stretch** became a see-through extension of today's solid.
       - **The sweep's new VANISH / POP check** was proven on the old unscaled slide, which unmounted the gap while its
         edge was on screen.
         - Its first full run flagged 15 hits, and 13 were things leaving fast through an edge.
         - So an item now counts only if, extrapolated one frame at its own speed, it would still be on screen.
         - An ambiguous match (the bubble's stacked copies) falls back to "≥ 50% of it on screen".
         - What was left was real: the ≠ popped (its bars at `grow × 6` on OUT), and so did the closing logo (a
           40 px ramp).
       - **stylecheck's new SMOOTH check** bundles the real camera path and caps its acceleration. Its first run found
         the fly-through into the close (z +1.2 in 36 f); THRU now runs 56 f.
       - **Hand-overs held at ≥ 15 f** under the faster SETTLE push-past:
         - a pushed-in place fades up over [t0 − 4, t0 + 14];
         - FG pieces start gliding as the push starts;
         - the question lifts over 72 f.
     - **The STYLE.md audit (2026-09-28).** Timur: "Look at the last bankers video and create these rules. Then analyze
       this video and ensure that it follows them." STYLE.md was written from Video 1's measured source, and Video 2 was
       brought to CLEAN under `stylecheck.mjs` plus the every-frame sweep. What it fixed:
       - the caption scale snapping mid-chip (a Video 1 behaviour);
       - the question cutting "So be honest." 6 f after its last word;
       - the pump, the block and the rails popping in at t0 + 7 (`grow` on a fixed-size Solid);
       - halos mounted at `a > 0.97`, and the profits head and the candle head glow switched on or off in one frame;
       - raw 46/34/60/128 px text in the honest part;
       - the gauge and pump print moved to object print;
       - a text shadow, a red keypad key, and one off-token red;
       - no floor light under the sentiment line;
       - the kept wallet dissolving on the pull-back, and then resting as a sliver at the edge;
       - "6,000", "+50%" and "GAP" resting at the frame's edge. The sweep's new MARGIN check found the last two.
     - **The hook's candles are REAL:** quarterly OHLC aggregated from the daily closes by `scratchpad/spxq.mjs`,
       which refuses unless the film's verified levels come out exact. Quarterly, because 237 monthly candles are too
       thin to read at phone size.
     - **Probe (2026-09-28):** a TILTED SVG shape is judged by its outline quad (`shapeQuad`, used only when
       its hull agrees with the browser's box to 3 px, so the 2-D CTM under a CSS 3-D transform never leaks
       in). A tilted receipt's axis-aligned hull had "crossed" a caption the strip cleared by 150 px. Canaried both
       sides: in the page every frame, and in `sweep.mjs` (a hull-only overlap must not fire; a real one must).
     - **`<defs data-probe-skip>`:** a clipPath's rect and a mask's path are DOM geometry. The probe measured the
       chart's growing clip rect as a line through "51.7".
     - **Fade an SVG line with `opacity`, not with its colour's alpha.** The probe reads opacity, so a stroke
       faded to a transparent colour still counted, and an unseen grid line "crossed" the hook's figure.
     - **Tracking text: keep each line short.** On Video 1's fly-in, a word far from the centre projects toward the
       perspective origin as it comes out of depth. At the end of the five-word line "off than a year ago?", "ago?"
       landed over "year". The question was re-lined ("off than" / "a year ago?"), and the engine stayed Video 1's.
   - **Video 3** is `Videos/Video 3 — Interest vs Military/` (Studio 3403, serve 4403), built 2026-09-30, cloned from
     Video 2 with `Resources/kit/` copied over its engine; **Video 4 clones Video 3.** Composition `InterestVsMilitary`.
     The brief ("America Now Spends More on Interest Than on Its Military", RECORD HUNTER) capped it at 80 s; it runs
     70.3 s on the provisional take. Its build:
     - **The facts were verified before the script went back** (root CLAUDE.md), and four lines were corrected and armed
       in the guard BEFORE the take (`script.mjs` CHANGES → `divergences.mjs`; guardtest proves all five directions):
       - the debt is **$40.1T** (Treasury, Debt to the Penny, Sept 28, 2026), not the brief's "thirty-eight" [high];
       - $1,052B ÷ 335 days is **$3.14B a day**, "more than", not "almost" three billion [medium];
       - savers hold Treasuries through money market funds and savings BONDS, not savings accounts [medium];
       - "Nobody knows which yet", not "nobody controls" (a claim about who sets rates) [low].
       - CBO's own PDF could not be fetched (403 on WebFetch; a download in the browser pane). Its figures are quoted
         from the coverage of the review and cross-checked against Treasury's statement (DoD $832.63B, JEC).
       - ⚠ Treasury's "net interest" ($1,017B) is a different definition from CBO's "net interest on the public debt"
         ($1,052B): one dataset per figure family, never mixed.
     - **The brief's hook was a forwarded-prompt device** (a Capitol dome background, coins, motes, a slamming "$1
       TRILLION", a ticker). It was first built as a chart in the hook grammar (STYLE §10.1 as it then stood): THE OVERTAKE,
       two bars racing up one $0-based axis. Timur: "add some more interesting visuals to the hook scene … Right now it is
       too plain and simple", then "no, don't do a bar chart, replace the hook with something more creative entirely"
       (STYLE §10.1 now: a creative construction, not a chart).
     - **The hook is THE BALANCE** (`places/balance.tsx`): a trade balance.
       - A tank sits on the military's pan. On the other pan, a cast-iron weight stamped "%" GROWS (interest growing)
         until the beam tips to interest.
       - $833B and $1.05T land under their pans. On "…isn't even over" the weight grows on and the beam dips further
         (IN 11 MONTHS).
       - The camera then pushes into the weight.
       - Dropped drafts: a FALLING weight would have passed through the beam's arm above its own pan; a fighter jet
         parked behind the tank was hidden by it.
     - The brief's on-screen period stamp went to the post caption (§2.5.5).
     - **Sixteen places, all real objects or real data** (STYLE §6.8, §10.2): a desk calendar flipping October → August;
       the Pentagon as an aerial model; pallets of $100 bills on a warehouse floor (28 a day a year ago, three more
       delivered: +12%); the FRAME place — the camera pushes in between two towers of Treasury bond bundles to the stack of
       the debt; one Treasury bond with its coupon sheet (the coupons light on "price"); the 10-year yield since 2010; THE
       ROLLOVER, a rack of bonds on one fixed rail (2% bonds mature off one end, 5% ones roll in, the coupons under the rail
       grow); a stream of coins splitting to four holders (office tower, bank portico, desk globe, piggy bank); an open
       ledger (the same entry as COST and INCOME); two staircases from this year's bill for the honest part.
     - No corner pieces: none of its sentences is about an object you hold (STYLE §7.1).
     - **What the first every-frame sweep found (2026-09-30), and the fixes:**
       - **The FRAME can't part outward toward the next place.** The bond towers opened like the University's columns,
         and the right one swept through the bond certificate sliding in from that side (LINE). They now DROP out
         through the bottom edge just before the slide (STYLE §9.6's "a drop"). Choose a frame's exit by the next
         move's direction: doors only where the next place does not arrive through them.
       - **The probe cannot see paint order.** Print hidden under something opaque still counts: the flip calendar's
         flying pages' edges "crossed" the days of the page beneath, and the coupon sheet under the certificate
         "crossed" TREASURY BOND. Covered print is faded by how far it is uncovered (`calendar.tsx` `edgeY`), and the
         sheet shows only as it comes out from under.
       - **A pulled-back construction is carried a full frame by the next slide.** The rack's matured bonds parked just
         off-screen came back into view and crossed the incoming stream (CROSS, then VANISH at the unmount). They now
         slide far off (14 slots).
       - Deliveries come from the side the camera is arriving from, never through the outgoing place (the pallets).
       - **Print on a front object is "crossed" by everything behind it.** The pallets' "$100M" tag sat over the row
         behind; the unit now stands on the open floor ("$100M EACH"), and the day's total sits under the floor, so the
         push out carries it DOWN, not up through the next caption (SOFTCAP).
       - **A frame that drops must slow through the frame's edge** (INOUT, ending just below it): on IN the last bundle
         crossed the edge at ~150 px/f and was gone in one frame (VANISH).
       - **A push INTO a lit object floods the white stage early** (`whiteIn: 7`, not the push default 16). The hook's
         push dives into the lit interest bar, which fills the frame bright and clears the lens at t0 + 17–20; flooding at
         t0 + 16 left the dark stage showing between them, a −28-level dip in one frame (`flash.py`, frame 255). The
         default 16 exists for the opposite case (a DARK construction hanging over the white stage, Video 2).
       - Final state: stylecheck CLEAN, every-frame sweep CLEAN (every hand-over ≥ 15 f), flash CLEAN (worst 21.2).
       - ⚠ The machine was down to 0.4 GB free and a concurrency-4 sweep crashed ("Page crashed!"). `sweep.mjs` now takes
         `--concurrency=N`; Video 3 swept at 2.
     - **The real take landed the same day** ("vo in public").
       - **The take:** ElevenLabs "Jon – Calm Presence", 81.8 s raw → 69.7 s trimmed; the film runs 73.1 s, inside the
         80 s cap. It was read from the CORRECTED script this time: all four corrected lines as written, so the guard has
         nothing to block (0 active of 4, self-test proven).
       - **Whisper artifacts fixed in `captions_vo.mjs`, each would have shown on screen:**
         - "the U | .S." split a sentence → "US";
         - "one trillion and fifty-two billion dollars" came back as "$1 trillion and $52 billion" → "$1.052 trillion";
         - "The price of it is, for most of the 2010s," joined two sentences → split at "is.";
         - "around five" (percent) came back as "around $5" → "five".
         The generator refuses if any of those tokens is left.
       - **The mix:** the bed is Daphni — "Poly", as on Video 2. Flat, it came out ~10 dB OVER the voice; the envelope
         put it 3.5 dB under in every 10 s window (within 0.2 dB, speech-gated, from the rendered stems). Swooshes sit
         16.7–17.2 dB under the voice peak; the hook's chain was 15.5 and went down to 0.3. Full mix: −21.1 dB mean,
         −4.1 dB peak.
       - **On the real timing, four moves swallowed their place's last action** (the pallets' light wave, the lit
         coupons, "5.24%", INCOME): each landed as its scene left. Those moves now wait:
         `t0: Math.max(lead, actionCue + 30)` (root CLAUDE.md, VO pipeline step 7). "Pension funds, banks, foreign
         governments, and anyone…" came as ONE sentence, so whoB would have held 7.3 s; its travel now starts on
         "…holds the bonds". The later push into the rollover then needed tilt 420 (SOFTCAP).
       - **Identical small items can't be followed off-frame by the sweep's VANISH check** (its match must be
         unambiguous). The rack's two end-stop bolts were separate identical circles and were flagged as they left.
         Draw such repeats as ONE path.
       - Final state: stylecheck CLEAN, every-frame sweep CLEAN (every hand-over ≥ 15 f), flash CLEAN (worst 21.1).
     - **Screen follows the voice:** the stack prints no figure if the take says the brief's "thirty-eight trillion"
       (`SAYS_BRIEF`, the guard's own pattern).
     - **Timur's notes on the wired cut (2026-09-30):**
       - **"improve the calendar animation, make it more detailed and polished"** (`places/calendar.tsx`):
         - the flips RIFFLE, slow on October, quick through the winter, slowing into August;
         - each page CURLS as it turns (its lower half lags, most as it stands up);
         - a lifting page keeps its month ON the sheet: each line of print is mapped onto the curl, foreshortened with
           its true projected height, and fades only as it turns edge-on. With the print dropped by 35°, a blank sheet
           covered the whole calendar mid-flip;
         - a lifting page casts a moving shadow; the paper has punched holes and a twin-loop wire threaded through them
           (back loops behind, front loops over); the day grid has blue weekends; the stack still to come thins month
           by month, and the flipped pages build a lip over the wire.
         - Two sweep lessons: only ONE page may face the lens in flight at a time (each starts lifting as the one before
           passes vertical), or the nearer page's print overhangs the other's edge; and the flat page and board the print
           sits over carry `data-probe-skip`, since a nearer sheet's print legitimately overhangs them and the probe has
           no depth order.
       - **"in the interest is up 12% part the boxes closest to the camera intersect each other as they enter the
         scene"**: the three pallets were delivered leftmost-bound first, so the other two drove through it. The
         farthest-bound now goes first (STYLE §9.6). The sweep can't see this within one construction, so check every
         staggered entrance in the strips.
       - **"ensure that the sfx are timed right, especially in the hook scene and add some more throughout the video.
         Only SFX that have either been used in 100bps style 3 or in the previous bankers videos" (2026-10-01).** The score
         went from 50 cues to 87 (STYLE §11.0–11.2). What was wrong, measured on the sweep's own frames
         (`scratchpad/sfxmotion.py`, `whooshsync.py`):
         - **Every camera whoosh peaked 8–12 f late**: placed on the move's midpoint, while SETTLE peaks ~29% in. They now
           peak on the fastest frame (all within ±1 f).
         - **The hook's rattle missed its beam**: it was cued at "interest − 10" (frame 43). The beam swings hardest at
           15–30 and stops by ~88, so the rattle started 43 f late and ran 40 f after the beam stopped. It now spans the
           measured swing (`beamSwing`: wherever it turns ≥ 0.04°/f) and fades with it. The second swing on "…isn't even
           over" got its own. The travel to the interest pan (72 px) had the loudest whoosh, 2 f from "$1.05T": it is now
           whooshsoft 0.5.
         - **Every figure's hit sat on its word, 2–3 f after the figure visibly arrived** (OUT is front-loaded). Hits now
           go at 0.4 of `figLand` (word − 2).
         - **Added:**
           - a flick per calendar page as it passes vertical (10 in the riffle, on the frames' own flip spikes);
           - a tick per Pentagon ring and per staircase step;
           - coins as the coupons light and as the stream comes in (one every 13 f, the rate coins pass a point);
           - the rack's rattle per rollover, ending in a click as each new bond seats;
           - a ping as the bill lights;
           - flicks on the floor and ledger labels, 2% and the staircase headings;
           - a soft whoosh under the pallets' light wave and a lowwoosh as the bond towers drop;
           - a bloom as the hook's interest side takes the light, cut as the push dives in.
         - **Each place exports its windows** (registry.tsx `TIMES`), so no sound is placed by a copied offset.
           `sfxsheet.mjs` prints the score as heard and checks it (PILE, OFFSTAGE, KIND).
         - Levels were set from the rendered stem, 17–22 dB under the voice peak. A click at 0.8 measured 10.6 dB under and
           went down to 0.35; ticks needed 1.3. The mix is unchanged (−21.1 / −4.1 dB). Effects sit a median 31.5 dB under
           the voice in speech windows, and the bed stays within 0.2 dB of its target.
         - The refactor left the picture alone: the re-swept frames matched last night's, except tab-alternating raster
           noise (mean < 0.1 level). Sweep, flash, stylecheck and guard are all CLEAN.
       - **"change the song to yeat and render" (2026-10-01).** The bed went back to Yeat (`music_yeat.mp3`, from Video 1;
         STYLE §11.3), with the drop on the calendar section's first word (9.13 s) and the hook over the quiet intro.
         - The drop was re-measured in 10 ms windows: the hit is at 13.345 s, after a 10 ms gap. The gain step is centred
           0.05 s before it (DROP_SRC 13.29), so it completes in the gap.
         - Two controller passes put every window within 0.1 dB of target (intro 8.0, body 3.4–3.6), and the voice's last
           3.5 s at 4.0.
         - The master was rendered SINGLE-TAB (`render.mjs 1`): the sweep's two tabs rasterised alternate frames slightly
           differently.
   - **Video 4** is `Videos/Video 4 — Micron vs Apple/` (Studio 3404, serve 4404), built 2026-10-01, cloned from Video 3
     (module `src/profit/`); **Video 5 clones Video 4.** Composition `MicronVsApple`. The brief ("A Chip Maker Just
     Out-Earned Apple", a CALENDAR ENGINE news post on Micron's FQ4 2026 release) capped it at 80 s; it runs ≈ 68.5 s on the
     provisional take. Its build:
     - **Facts, verified at primary source before the script went back:** both companies' SEC 8-K press-release exhibits
       (Micron FQ4 2026: $54,229M / $37,701M / GAAP gross margin 86.8%; FY2026 $84,969M vs FY2025 $8,539M — Apple FQ3 2026:
       $109,417M / $29,789M) and Micron's annual net income FY2018–FY2025 from SEC XBRL (each 10-K's `NetIncomeLoss`).
       Five lines were corrected and armed in the guard BEFORE the take (`script.mjs` CHANGES; guardtest proves all
       directions): "only three companies make it" → "almost all of it" (CXMT began small-scale HBM3E, Aug 2026); "The price
       of memory did" → "more than doubled" (TrendForce: DRAM contract +93–98% in Q1 2026 alone); "the market already knew"
       dropped (results BEAT consensus; coverage blamed capex); "every past boom" → "many past booms"; "the most expensive
       thing in the computer" → "one of the most expensive parts" (the GPU costs more in an AI server).
     - ⚠ The guard's self-test caught a `\b` turned into a raw backspace by a shell string in `divergences.mjs` (control
       character in a pattern): fixed by rewriting the line from a Write-tool script, as the root rule says.
     - **The brief MANDATED a layered hook** (a blurred background chip, bars, defocused FG racks, motes, a slamming number).
       Built in the Bankers vocabulary (§2.5.1c): every plane SHARP, no motes, no bracket. Three depth planes as layers of
       their own (registry.tsx `planes`, Video.tsx): the chip at R 1.3, the bars at MID, the racks at R 0.7 with `pinXY`
       (they follow the camera across and parallax only in depth, so hookB's sideways recentring never swings them into the
       bars). Frame 0: the chip rising, both profit bars mid-growth, the racks sliding out from the edges. hookB pulls back
       (z −0.25) on "On half the sales" as the thinner see-through sales pair rises on the SAME scale; the exit is a push
       between the racks. The racks are the film's FRAME place (§10.2). The brief's stamp "Micron FQ4 2026 · Apple FQ3 2026"
       went on screen as each company's ONE label (FQ4 2026 / FQ3 2026: §5.7 bans the interpunct chain) and in full in the
       post caption.
     - **The brief's map of the three HBM makers** became three HBM stacks with their makers' marks (no map data in the
       project; the marks name the three in one second). ⚠ The first stacks were drawn tall with micro-bump dots between the
       dies, and in the stills they read as OFFICE BUILDINGS with rows of windows. They are now flat die PLATES (each face
       showing its eight banks) dropping out of an exploded column — what a chip stack looks like at a glance.
     - **Apple's mark** is not in the canonical `parts.tsx` Brand list, so it lives in the video's own `marks.ts` (generated
       by `scratchpad/mkmarks.mjs` from simple-icons' CC0 file, as Video 2's marks did).
     - **The price-stack proportions are real:** one dollar of Micron's price split by its FQ4 GAAP gross margin (cost 13.2%,
       profit 86.8%), so the "almost pure profit" picture is the actual split, not an invented one.
     - **What the sweeps found (2026-10-01):**
       - **A far plane never passes the lens.** The chip at R 1.3 stands beyond where the dive ends, so it hung over the white
         results as a dark blur and was unmounted at once: +76 levels in one frame (`flash.py`, 235 → 236). It now DROPS out
         through the bottom edge during the dive (`leave`, the move that carries the construction away).
       - **A near plane and a sideways travel:** the racks first parallaxed with the camera's x, so the pull-back's
         recentring would have swung them into the bars. `pinXY` keeps them on the aisle. The sales pair, its label and the
         axis line also wait until the pull-back has brought their side clear of the racks (CROSS 103–176).
       - **Every place's base arrives WITH the camera** (STYLE §6.9). Two hand-overs were under 15 f because a base came at
         t0 + 14 (the results) or only one stack's base came (the HBM).
       - **Lines from a coin's centre cut its print:** the split's radii ran through a centred "$1" (LINE). It now sits on
         the lower face, clear of every cut, and rides with its slice.
       - **A label that rides up with a travel** ("FQ4 2026") ended at y 369.9, under the 370 margin: whatB travels 290, not
         330.
       - **`whooshsync.py` measures each whoosh two ways.** A move into a WHITE place floods the stage while the camera moves:
         the raw frame difference peaked on the flood (takeA read −9 f), and a mean-removed one read the white field's
         radial light reshaping (honestB −7 f). A whoosh passes if either measure agrees within ±3 f, with both offsets
         printed: all 15 do. The fly-through's whoosh follows the camera's fastest frame here, measured; Video 3's sat
         between the camera's and the lift's. `flash.py` reads the frame number whatever its width (a `--range` run writes
         three digits). Final state: stylecheck CLEAN, every-frame sweep CLEAN (every hand-over ≥ 15 f), flash CLEAN.
     - **Timur's notes on the first cut (2026-10-01): "the text at the end should be on top of the blurred visual, not under
       it. Also, do a full intersection and violation sweep. Ensure that there are lots of SFX and they are timed right."**
       - **The question was UNDER the racked-out board:** world layers carry zIndex up to 6000, and the question, the chips and
         the watermark carry none. `<World>` now mounts in its own stacking context (STYLE §5.4a, a stylecheck [CHECK], which
         also flags Videos 2 and 3: built before the rule, they have the same defect).
       - **The violation sweep** (`scratchpad/violations.mjs`, STYLE §15.2a) measures clearance on the probe's frames. Its
         first run found 11 settled near-misses. Two were artifacts: the extruded figure's stepped copies read as ten overlapping
         texts (now `data-probe-skip`), and fat SVG paths' boxes (now counted as unmeasured, never passed). Nine were real:
         labels 3–13 px from their bars or plinth, a tag's "$" on its own edge, and strap prints that could not keep 14 px on a
         46 px strap (removed).
       - ⚠ **The probe maps SVG text through a 2-D transform under a 3-D `Turn`** (the documented ±10 px). A print on a swinging
         tag read 8 px from its edge while it was 18 px at rest. Give object print enough margin to hold under that error.
       - **The score went from 52 to 128 cues** (STYLE §11.4): every visible action has its family's sound, each timed by its
         animation's exported window. The data texture was REMOVED from five ordinary bar growths (it is rationed to drawn
         series: the nine years, MU's trace). It plays in the Studio on the provisional take (`SFX_PREVIEW = SYNTHETIC`).
       - **Looking at the kept frames found three defects both sweeps had passed** (contact sheets of every beat and hand-over
         from `sweepframes.mjs`). They were shape-on-shape or timing faults, which no probe measures:
         - the side HBM stacks' dies fell from above their makers' marks while the marks landed, so they dropped THROUGH
           SK hynix and Samsung. Each side stack now closes before its mark lands;
         - Apple's SALES label sat under an empty groove for 20 f before its bar reached it. It now lands with its figure, when
           the bar arrives;
         - the coins showed their cut lines before they split. Removing the white outline was not enough. The two wedges
           left an anti-aliased seam, one slice's thickness showed past the other's face, and each wedge's gradient was its
           OWN box's. Now the gradients are the coin's (`userSpaceOnUse`), all edges paint before all faces, and the intact coin
           is drawn whole over the slices until the cut opens;
         - SIZE (takeA) landed on "Sales", naming an empty ground line through the whole push (the violation sweep's transit
           list showed it 9 px from that line). It now lands as the tower tops out. On "big" its flick had piled into the
           floors' ticks.
       - **The levels, measured against Video 3's stem** (`sfxlevels.py`, STYLE §11.4): camera whooshes, clicks, pings and
         subs matched within 0.5 dB. Flicks, context swooshes and whooshsofts sat 2–4 dB under; 23 cues were raised. The SFX
         stem peaks at −18.8 dBFS (Video 3: −18.2).
       - ⚠ `captions.ts` still held a `tellUs` cue at 1633 ("Sales TELL you how"), written before its anchor was fixed and never
         regenerated. Nothing read it yet. Regenerated, it is 1939. Re-run the captions generator after any anchor edit.
     - **The real take landed the same evening** ("I put the vo in public").
       - **The take:** ElevenLabs "Jon – Calm Presence", 84.0 s raw → 71.5 s trimmed; the film runs 74.9 s (2247 f), inside
         the 80 s cap. It was read from the CORRECTED script: the guard has 0 active of 5, and guardtest proves every direction.
       - **Whisper artifacts fixed in `captions_vo.mjs`; each would have shown on screen:**
         - "$37 | .7", "$29 | .8" and "$8 | .5" were split tokens. The decimal merge now keeps a leading "$";
         - **"Price." was missing.** Whisper dropped the one-word answer in context, though the clip transcribed alone reads
           "price.". It is inserted where the audio has it (24.27–24.67 s), and the generator refuses if that gap is silent;
         - "centers" → "centres" (the script's spelling); "boom and bust" → "boom-and-bust".
       - **Late starts:** 11 words after punctuation came back late, by 0.05–0.27 s. "Sales" was zero-length 8 f after the
         word began. A walk back to the end of each pause fixes them (root CLAUDE.md, VO pipeline step 6).
       - **The take ran three sentences on after a comma** ("…than Apple, on half the sales.", "…in sales and $37.7…",
         "…booms ended, and the stock…"). `HOOK_B_AT` looked for a sentence starting "On half", found none, and would have
         crashed the composition. honestC's "barely moved" sentence would have opened 1.5 s early, on "That's how". Both now
         anchor on WORDS (`CUE.onHalf`, `CUE.andStock`), as does the hook's caption push.
       - **Two places ran over 7 s on the slower read** (whyA 7.10, honestA 7.13). The waits after their last actions were
         trimmed (whyB doubled + 26, honestA Ten + 32, honestB $6 + 27); every action still finishes 10–16 f before its move.
       - **The mix:** the Yeat bed, its drop on "Last night" (6.70 s). Flat, the body sat ~14 dB OVER the voice; two
         controller passes put every window within 0.1 dB (intro 8.0, body 3.4–3.6), and the voice's last 3.5 s at 4.4.
         The voice stem sits at −23.2 mean / −5.2 peak. SFX run 17–23 dB under the voice peak (textures to 29). Full mix:
         −21.5 dB mean, −3.9 dB peak.
       - Final state: stylecheck CLEAN, every-frame sweep CLEAN (every hand-over ≥ 15 f), violations CLEAN on settled
         frames, flash CLEAN (worst 24.1), every camera whoosh within ±3 f, sfxsheet clean, and contact sheets of all 198
         beat and hand-over frames looked at.
     - **Timur's notes on the wired cut (2026-10-01):**
       - **"don't say anything like last night in the video because we don't know when it'll be uploaded. Just use dates.
         Send me the new VO script adjusting for this"** (now a standing rule, §4). Eight lines were re-dated: "just made",
         "Last night" → "On September thirtieth", "latest quarter" → "June quarter", "didn't double this year" → "didn't
         double their output", "A year ago" / "This year" → "fiscal 2025 / 2026", "In 2023" → "fiscal 2023" (consistency),
         "Right now" → "In 2026". All eight are armed in the guard (13 entries, every direction proven), and the first take
         now blocks the master on them. The anchors that keyed on the old words (`night`, `ago`, "latest quarter",
         "year ago") now find either take's wording.
       - **"in the hook scene, the two bars that appear on the very right should have some more space since the metal
         parts of the chip in the middle intersect one of the bars."** The pull-back recentres the camera, and the far
         plane (R 1.3) parallaxes LESS than the bars, which carried the chip's right pins into Apple's see-through sales
         bar. The sweep could not see it: the chip is a `data-probe-skip` surface, and this is shape-on-shape across
         planes. The chip went to 560 wide (from 640) on the same centre; the sales pair moved 60 px out, and the racks
         24 px out each side (otherwise the right rack crossed the axis, CROSS 145–183). The pins now stand ~22 px from
         "$37.7B" and ~36 px from the bar. `HOOK_CENTER` and the axis length were typed numbers that would have stayed on
         the old layout; they are derived from `BARS` now.
         ⚠ **Check a far plane's edges against the MID at the END of every sideways or depth move,** not at its start.
       - **"fix the animation for the left and right stacks at second 33"** (the HBM side stacks on "three companies").
         They dropped die by die, 1 f apart, each from its own height with its own fade; in ~20 f that was a jumble of
         half-clear plates in mid-air. Each side stack now comes in as ONE exploded column (its 12 dies evenly apart, fading
         in together) and closes onto its base in one eased move, the left first; the plates never cross. Each closes before
         its maker's mark lands. The score's chainshort spans each close.
     - **The second take landed the same night** ("I put the vo in public"), read from the re-dated script: the guard has
       0 active of 13, and every corrected line is said as written. Raw 89.2 s → 76.0 s trimmed; the film runs 79.4 s, inside
       the 80 s cap but close.
       - **Whisper:** "out-earn Apple" came back as "outear an Apple", both times; it is now merged, and the generator refuses
         a stray "outear". It caught "Price." this time. 17 late starts were walked back (up to 0.25 s).
       - **A breath in the hold:** the pause after "possible." holds an audible inhale (−38 to −45 dB). The cut logic read
         the breath as the next line (a −40 dB onset), put the cut half way to it, then refused it as not silent. The cut
         now goes on the QUIETEST frame boundary in the pause (−52 dB here), and the line starts at speech level (−30 dB),
         as the root VO pipeline step 6 says. The breath plays before "On September 30th".
       - **A chip never ends on a bare "and":** "in sales and | $37.7 billion…" became "in sales | and $37.7 billion in profit."
       - **Four places ran 7.4–8.4 s** on the slower read with the dates' extra words. whatA was retimed (the dive waits
         through the hold; Apple's row comes 4 f earlier). whyA, whyD and honestA each split with a camera travel across
         their construction (STYLE §1.3): whyA2 eases back after "Price." to set the fab beside the tag; whyD2 pulls back on
         "In fiscal 2026" as the stack builds; honestA2 eases in toward the red 2023 bar. 18 places now, the longest 6.93 s.
       - **The mix:** the Yeat drop lands on "On September 30th" (6.50 s); every bed window is within 0.1 dB of target
         (intro 8.0, body 3.4–3.6), and the voice's last 3.5 s sit at 3.5. SFX run 16.5–28 dB under the voice peak, median
         20; the camera whooshes are loudest, as on Video 3 (16.7). Full mix: −21.5 dB mean, −5.0 dB peak.
       - **★ Timur, 2026-10-02: "use everything in its right place for the song, then render."** The bed is now Radiohead's
         "Everything In Its Right Place" (Instrumental), `public/music_radiohead.mp3`, copied from Style 1 Video 1's
         `public/` (267.5 s, stereo, 48 kHz; the 19 s file in Downloads and Style 3 V32's `music_previews/` is only a
         preview). Measured in 4 s windows it holds −15 to −17 dB from its first second, with no quiet intro and no drop,
         so it plays from its top in one regime (`DROP_SRC` null) and bedenv.mjs holds 3.5 dB per 10 s window. The Yeat
         envelope and baked bed are archived (`scratchpad/bedenv.yeat.json`, `bed.yeat.mp3`). ⚠ Commercial (Radiohead):
         the client needs the rights before this posts publicly.
       - **The sweep after the travels:** whyA2's ease-back shows the price tag ~6% smaller, and its "$" came 12.3 px under
         the hole's ring. A smaller ring and a smaller "$", centred between ring and foot, keep ~26 tag units each side
         (≥ 17 px). The kept frames also showed Micron's SALES label landing beside an EMPTY groove: the same class as Apple's,
         fixed earlier for Apple's variant only. Both now land as their bar arrives.
       - Final state: stylecheck CLEAN (18 places, longest 6.93 s), every-frame sweep CLEAN (every hand-over ≥ 15 f),
         violations CLEAN on settled frames, flash CLEAN (worst 23.6), all 18 camera whooshes within ±3 f, sfxsheet clean,
         guard clear, and contact sheets of 217 frames looked at.
     - **Timur, 2026-10-02: "the hook scene is sort of too crammed together."** After the pull-back everything sat
       in ~700 px. The chip was a 560 × 1040 slab with all four bars and "$37.7B" drawn across its face, its pins threading
       between the two pairs. The sales pair was pressed against the right rack, and the racks took ~30% of the width.
       - **The chip now stands ABOVE the bars:** a 340 × 450 package on the frame's centre, its foot ending above "$37.7B".
         The hook reads top to bottom (caption, chip, figure, bars), each with its own air.
       - The racks moved 40 px further out each side (slim edges), and the pull-back went from z −0.25 to −0.3.
       - ⚠ A far plane's R changes how it MOVES, not its size at its own station: pushing the chip from R 1.3 to 1.5 changed
         nothing in the close-up. To de-clutter layers, change the object's own size and position.
       - Hook range sweep CLEAN, violations CLEAN, stylecheck CLEAN.
     - **★ Timur, 2026-10-05: "remake the hook, right now there are too [many] elements on the screen in it."** By its last
       frame the hook held ~15 things: the chip, four bars, four figures, two labels, an axis, and server racks down both
       edges. ★ **A hook carries the FEWEST elements that tell its first line: its two real objects, a figure per side and
       at most one or two short labels, nothing decorative (no near-plane racks, no far-plane wallpaper, no second chart).**
       Count the hook's elements on its last frame before handback; more than ~6 is a defect.
       - **Rebuilt as THE CHIP AND THE iPHONE** (`places/hook.tsx`; the layered hook is archived in `retired/hook_layered.tsx`).
         A Micron memory chip settles onto the pool (moving on frame 0); "$37.7B" slams down under it with PROFIT; on "than
         Apple" an iPhone (its back: the iPhone 17 Pro camera plateau, the Apple mark) slides in at the chip's size as the camera
         pulls back, and "$29.8B" lands under it; on "on half the sales" the iPhone GROWS to 2.02× the chip's height (Apple's
         sales over Micron's, from `data.ts`). The big thing earned less. Six things on the last frame.
       - The construction is drawn at 1.15× about the chip's foot and hookB pulls back 0.35, recentring in x AND y (both derived
         from the construction's extent in hook.tsx, never typed). The racks were the film's FRAME place (§10.2); the camera
         now dives between the chip and the iPhone instead.
       - Checks: sweep 0–300 CLEAN, violations CLEAN, stylecheck CLEAN, sfxsheet clean, flash worst 18.1. hookB's airwoosh peaks
         at 86 and the picture moves most at 87.
     - **Timur, 2026-10-02: "make the slice that gets cut off the pie on the 70 cents scene larger for micron since its
       70/100."** Both slices of each coin used to move apart. On Micron's coin the small, dimmed 30% COST wedge drifted off
       and read as the piece cut off; on Apple's the 27% KEPT piece did. Now each coin tells it the same way: the slice the
       company KEPT slides out (34 px along its bisector, lit), and the cost slice stays in place and dims. ★ When a split
       shows a share, the piece that comes OUT is the share the voice names, on every object that shows it.
     - **Timur, 2026-10-02: "add the same micron stack animation for samsung and sk hynix on the scene at 35 seconds."**
       The side stacks now build die by die exactly like Micron's (each die dropping 14 f out of the exploded column), on
       "three companies", 2 f apart (Micron's 3 f would run past the scene). SK hynix's and Samsung's marks land only when
       their stack is complete (three + 29 / + 33), as the three light up on "almost all of it". This replaces the one-move
       closing column of 2026-10-01. Range sweep 560–1100 CLEAN, violations CLEAN, stylecheck CLEAN.
     - **Timur, same day: "look the piece of the pie chart that gets separated needs to be larger for the micron pie chart. It
       should be 70% of the pie chart."** The first fix (the kept slice sliding 34 px down-right) still read wrong: whichever
       piece is DIMMED and set apart reads as the separated one. Now the kept slice is CENTRED ON 12 O'CLOCK and lifts 60 px
       straight up, out of the coin, toward its "70¢" / "27¢". The cost slice stays put, barely dimmed, as what is left of the
       coin, and a dashed outline marks the hole. The figures rose 32 px to keep their air. The coin's thickness layers carry
       `data-probe-skip`: a cut line hidden 24 px under a face read as a LINE through "$1".
       ★ The separated piece must be unmistakable: it MOVES clearly away (≥ ~60 px), it is lit, and the remainder stays
       where the whole object was.
     - **Timur, same day: "the screen with the MU visual is a little too simple and random. Make it more relevant to the
       context. Improve it, don't replace it."** The board kept MU, its flat trace and the news marker, and now states the
       story. The marker carries RESULTS in lamps (block 3 × 5 letters: a diagonal S read as a 5). A ticker strip in its own
       housing under the board crawls the news, "MICRON PROFIT $37.7B IN ONE QUARTER", one lamp column every 2 f, with
       "PROFIT $37.7B" centred as the voice says "on the news". There is still no price and no move on screen (the brief).
       Range sweep 1780–2010 CLEAN, violations CLEAN, stylecheck CLEAN.
     - **Timur, 2026-10-02: "28 sec change the money tag for something else" and "37 sec - 55 sec repeating boring animations
       with the same concept of losing and gaining money please change that just ask it to redesign those scenes."** Four
       constructions in a row were money amounts growing or shrinking: the price tag doubling (whyA2), the banded-money
       stack (whyC), the 1-vs-10 profit blocks (whyD), and the profit bars around zero (honestA). ★ Standing lesson: across
       consecutive scenes, vary the CONCEPT and the MECHANISM, not just the object. Several "a money amount grows/shrinks"
       scenes in a row read as one boring animation repeated, even when every object is different.
       - **The redesign:**
         - **whyA2 (28 s):** a PRICE THERMOMETER on its printed backboard, scale 1× / 2× / 3× linear from zero, centred
           under the stick. It rises in on "Price.", its 2× line lights on "the price of memory", and the column climbs
           past 2× to 2.3× on "more than doubled". The fab's dashed 2× stays empty: same mark, two outcomes.
         - **whyC:** an AUCTION. One memory chip in a glass case on a pedestal under a spotlight (supply), and a crowd of
           bidding paddles rising from the frame's bottom edge (demand). Each paddle carries a server (the data centres),
           not invented bidder numbers. The bids lift higher on "every extra dollar of price", and the gavel strikes on
           "pure". The lot is drawn at 1.35×: at 1× it was a detail in empty space.
         - **whyD/whyD2:** a MECHANICAL COUNTER. The drums roll to "$ 8.5 B" under a FISCAL 2025 plate; the plate flips to
           2026 (a new cue, `fy26`); on "$85 billion" the digits SLIDE ONE PLACE LEFT past the fixed decimal point and a 0
           rolls in ("$ 85.0 B"); 10× lands. Ten times shown as the decimal point moving.
         - **honestA/honestA2:** a ROLLER COASTER whose track IS FY2018–FY2025 net income, on one scale from the ground
           (zero). It draws itself on "boom-and-bust" with the car behind its head; the car plunges into 2023's red pit
           on "lost"; −$5.8B lands. FY2026 is left out: on this scale it would flatten every cycle (it is the counter's).
         - **Timur, same day: "undo the changes to that price tag visual, bring it back instead of this thermometer."** The
           price tag is back, exactly as it was: it swings in on "Price.", its dashed 2× outline draws, and it grows past it.
           The thermometer is withdrawn. ★ Timur likes the tag: keep it; "change X for something else" can be reversed once
           he has seen the alternative.
         - **Timur: "make the cart on the roller coaster more realistic and smoother."** The car stepped from sample to sample
           and took its tilt from two points either side, so it shuffled and wobbled. Everything on the track now moves by ARC
           LENGTH, interpolated between samples. The tilt comes from a tangent smoothed over ±16 px, and the track grows
           continuously. The car is a real coaster car: a chassis wrapping the rail, running wheels on top and up-stop wheels
           under it, a tub with a rounded nose and side stripe, two rows of rounded seat backs with lap bars. A two-car train
           was tried and dropped: the 2023 pit is a tight V (the real data), and two rigid cars folded into each other there.
         - **Timur, same evening: "the cart on the roller coaster should be slower and smooth."** The car was still tied 30 px
           behind the drawing track. It rode 2018 → 2022 in under a second (61 px/frame at its fastest), stopped DEAD on
           2022's point (which sits on the drop's slope, so it hung there tilted 56°), waited 40 frames, then dropped, and it
           came to rest tilted 40° on the pit's wall. The car now has its own ride (`places/coastride.ts`, pure, measured
           frame by frame by `scratchpad/ridecheck.mjs` on the real module):
           - it waits on the LEVEL top of the first hill, leaves from rest once the scene has slid in, and eases through each
             bend (it slows where the track turns tightly, blended over ~150 px so it never lurches);
           - it crawls to a stop where the track is level on top of the last hill, hangs, then drops from rest, gathering
             speed and braking to rest LEVEL on the pit's floor;
           - its wheel sets sit on the rail and the body follows the line between them, so it tilts as a rigid car does.
           Measured: top speed 61 → 13 px/frame, no speed step anywhere (≤ 1.3 px/f²), tilt ≤ 12°/frame (it was 96° in one
           frame), level at both rests. ★ **A car or any object that RIDES a path moves on its own eased timeline, never
           pinned to a drawing line's head. It stops only where a real one could stand still: level ground.**
         - Retired files: `retired/dollars.tsx`, `tenx.tsx`, `cycle.tsx`. The pit fades from dark red to the stage's navy:
           a near-black red failed stylecheck COLOUR (neither the logo blue's family nor a loss red).
   - **Video 5** is `Videos/Video 5 — Nvidia Buyback/` (Studio 3405, serve 4405), started 2026-10-05, cloned from Video 4
     (module `src/buyback/`). Composition `NvidiaBuyback`. The brief: "Nvidia Is Spending $235 Billion Buying Itself" (the
     Sept 28, 2026 $150B authorization; one teach: what a buyback does), with a MANDATED layered hook (a GPU die, an extruded
     "$235 BILLION", share certificates streaming into the die, McDonald's on the same scale).
     - **The script was verified and SENT before the build** (root rule, 2026-10-01). Seven lines are corrected and armed in the
       guard; guardtest proves every direction. The one FALSE line: "on Friday, the stock closed at a record high". Oct 2 was a
       record INTRADAY high ($237.88); the close ($233.95) sat under May 14's record close ($235.74). Quartz's "closed at an
       all-time high" was filed two hours before the close. ★ **Check a "record close" against the day's actual close, never a
       story filed during the session.** "$5.7 trillion" was intraday as well ($5.649T at the close → "nearly five point seven").
     - **★ THE BRIEF'S WORD COUNT IS IN DIGITS; THE VOICE READS SPELLED NUMBERS.** "~180 words, sized to fit" became 268 words
       spelled out, and it measured ≈ 87.5 s of voice, over the 80 s cap with the close. That figure is the synthetic take
       (synth.mjs) × Video 4's measured ratio, real 75.6 s / synthetic 64.6 s = 1.17 with the same voice. Seven lines were
       tightened for length (script.mjs `TRIMS`, not armed in the guard: the longer lines are not wrong); every beat stays.
       Now 231 words, ≈ 76 s of voice. **Measure every brief's script this way before sending it.**
     - **The build: seven constructions, sixteen places** (the full list heads `src/buyback/Video.tsx`).
       - The die and its certificates, then a certificate stack against McDonald's bar.
       - A horizontal record board.
       - NVDA's real daily candles, $0-based, with an area under the closes so the band has body.
       - The pie.
       - The profit tank with its two pipes.
       - The value tower and its 4% slab.
       - Three quote plates: the low, the record, and NEXT with rolling drums.
       - Each construction that carries more than 7 s of voice is TRAVELLED across.
       - Every place's first frame is computed ONCE (`places/registry.tsx` T0), and the constructions' windows and the score
         read it there.
     - **The mandated hook, built to the fewest-elements rule** (Timur's note of the same day). Sharp, no motes, no bracket
       (STYLE §10.1).
       - Five certificates in flight, not a dense stream.
       - The brief's "bars beside the number" became a certificate-printed BUYBACK bar and McDonald's bar with its arches.
       - The exit is a push AIMED at the die (`aim` + `tilt` derived in hook.tsx): the camera follows the last certificate in.
     - **What the first stills caught:**
       - The die drawn as a 6 × 6 even grid read as an office building's WINDOWS. It was redrawn as silicon: GPCs of SM tiles,
         an L2 band, memory-interface strips with PHY bumps.
       - A stack of thin sheets read as a tower's floors.
       - A travel and a lifted slab both pushed into the caption band.
       - "ABOUT 4%" clipped the frame edge.
     - **Logos on white are NAVY, not their own colours:** stylecheck COLOUR refuses Nvidia's green, so the marks follow Video
       4 (navy on white, white on dark).
     - **The real take landed the same day** ("I also put the VO in public"), read from the corrected script.
       - The guard shows 0 active of 7, and every line is said as corrected.
       - 83.1 s raw → 69.8 s trimmed; the film runs 73.1 s.
       - **Whisper JOINED "share back" into "shareback"**, the reverse of its usual compound split. captions_vo.mjs splits it
         back, and the pie's travel anchors on "buys a share back".
       - The take ran "…4% of NVIDIA, because NVIDIA is worth…" on as one sentence, so the tower's travel anchors on the WORD
         "because".
       - The bed is the previous video's Radiohead, every window at 3.5 dB within 0.1, the tail included.
     - **★ Timur, 2026-10-05: "Fix the pie chart animation, since the slices in the pie should be removed as if they were
       actually in the pie, and not overlap the rest of the pie as they are rising."** Each removed slice was drawn on TOP of
       the pie and rose 240 px, so it crossed the slices behind it. ★ **An object taken out of a construction leaves the way
       the real thing would:** it slides straight out along its own radius, in its own depth (painter's order with the rest),
       and dissolves once clear of the rim. It never passes over the parts it was cut from.
     - **★ Timur, same note: "The second scene sort of just copies the visual from the previous video, so choose a different
       visual."** The record board was Video 4's results rows again: horizontal extruded bars with marks and figures on white.
       It is now a HIGH JUMP (`places/record.tsx`): two uprights with $0–$250B marks, and the crossbar raised to $150B
       (RECORD), with Apple's 2024 bar dashed at $110B. ★ **Compare each new scene's construction with the PREVIOUS video's
       scenes, not only with this film's.** The no-repeat rule held within the film, while the scene still copied the last
       film's signature.
     - **Timur, 2026-10-05: "the share certificate at the end of the hook should be above the bar chart layer, not below it."**
       The certificates were painted before the comparison bars, so the last one, flying from the lens into the die, passed
       BEHIND the bars. ★ **Whatever flies from the lens is the nearest thing in the shot: it paints over every part of the
       construction it crosses.** Painting order follows depth, not the order the parts were written in.
     - **Timur, 2026-10-05: "use another song".** No song was named, so the bed became the Succession track, the established
       Bankers alternative (Video 2), copied from Video 2's `public/`. The Radiohead envelope and baked bed are archived
       (`scratchpad/bedenv.radiohead.json`, `bed.radiohead.mp3`). ⚠ Commercial (HBO): flag the client's rights.
     - **⚠ A clone carryover the cloning checklist missed: `sweep.mjs` held the previous film's place ids, TYPED by hand.**
       - Every hand-over of the new film read "0 f" against names that no longer exist (whatC, whyA…), and the sweep refused
         for the wrong reason.
       - It now DERIVES the list from Video.tsx's PLACES and refuses if it finds none.
       - After cloning, grep the scratchpad for the previous film's PLACE IDS as well as its module name and composition id.
   - **Video 6** is `Videos/Video 6 — Confidence vs Cruises/` (Studio 3406, serve 4406), started 2026-10-05, cloned from Video 5
     (module `src/confidence/`). Composition `ConfidenceVsCruises`. The brief: the Conference Board's September confidence
     (81.9, lowest since April 2014) against Carnival's Q3 results on the same morning. One teach: soft data versus hard data.
     It mandates a layered hook: a cruise ship, a confidence line diving to "81.9", "$7.6B" rising, survey cards and boarding
     passes.
     - **Twelve lines corrected and armed before the take; guardtest proves every direction.**
       - **The FALSE one:** "a record 7.6 billion dollars in customer deposits". It is a THIRD-QUARTER record; deposits peak
         every spring, at $9.0B on May 31, 2026. ★ **Read what the company calls a record ("third-quarter record", "record
         for the period") before a line says "a record".**
       - "Same Americans" overstates: US guests are 55.8% of Carnival's revenue.
       - "Wall Street barely reacts to a bad survey" is contradicted by research (this index's surprises do move stocks).
         The line now says what happened that day: the S&P 500 −0.17%.
       - "Usually follows" became "can follow".
       - The rest are relative time: "just" ×2, "On Tuesday", "next year", "next summer", "this year".
     - The bed is the previous video's Succession track (rule: the same song unless Timur names another).
     - **The real take landed the same day** ("vo in public, continue"), read from the corrected script: 98.9% of its words in
       order, every correction said, the guard at 0 active of 12. 77.8 s raw → 65.2 s trimmed; the film runs 68.6 s.
       - Whisper wrote "S | &P | 500" (three tokens) and "third quarter" as two words: captions_vo.mjs merges the first, and
         the `q3` cue accepts either.
       - The bed: every 10-s window and the tail at 3.5 dB under the voice, within 0.1.
     - **The build: ten constructions in sixteen places** (the list heads `src/confidence/Video.tsx`).
       - The brief's hook as three DEPTH PLANES (registry.tsx `planes`): the ship at R 1.25, the line and figures at 1,
         the survey cards and boarding passes at 0.6. ★ **A plane behind the MID must still pass the lens on the exit
         push:** at R ≤ 1.25 + the travel's pull-back it is gone by the push's end, so it never unmounts on screen (VANISH).
         The dive's aim and tilt are DERIVED from the dive point and the ship's plane distance ((p − 540)·R).
       - The exit's first dive point (the bow, y 1405) needed a 496-px tilt, past STYLE §8.3's 420: it moved up to deck 3's
         glass front.
       - Every year's low 2014–2026 (counted from the index's own months, so "lowest since 2014" is shown, not asserted);
         Carnival's Q3 deposits as stacks of $1B blocks; a ship's deck plan half lit; a canal lock whose water level is
         CCL's price; a survey on a clipboard beside a card terminal; a spirit level; a cash register; a suitcase with a 2027
         tag; two dominoes. None repeats Video 5's die, high jump, candles, pie, tank, tower or quote plates.
       - **A gradient id can look like a colour to the checker:** `#fcFace` parsed as a hex (hue 57°) and COLOUR refused.
         Name gradient ids with a non-hex letter early (`fuelFace`).
     - **★★ Timur, 2026-10-05: "the third scene is a bar chart after the bar chart in the second scene. Prevent these sorts of
       things by avoiding visual repetition in the same video. Replace it with different visuals."** The yearly-lows columns
       (whatA) were followed by Carnival's deposits as four stacks of $1B blocks (whatB). Different objects, but the same
       VISUAL: a row of solids whose heights are the data. The no-repeat audit had compared objects, never kinds.
       - The deposits became a banknote-counting machine counting Carnival's deposits up to $7.6B (`places/counter.tsx`).
       - ★ **Every place now declares its construction KIND** (STYLE §10.2: bars, line, candles, pie, dial, steps, grid, fill,
         counter, object), and **every kind except `object` appears at most once per film**. stylecheck KINDS refuses a missing,
         unknown or repeated kind from Video 6 on, and proves itself on canaries.
       - **The same audit, done by eye on the objects, found three more repeats the note implied:**
         - a second cruise ship (in the lock) right after the deck plan of one: the lock now lifts a CCL channel buoy;
         - two machines with keypads and displays (the teach's card terminal, then a cash register), with the counting machine
           a third: the register became the survey's postage-paid reply envelope beside a heavy bank deposit bag;
         - the survey card again, on the register's counter.
         ★ **Before handback, list every scene's KIND and its hero object's FAMILY (ship, machine with a display, card, …) and
         look for any family twice.** The check covers kinds; families are still judged by eye.
     - **★★ Timur, 2026-10-05: "Instead of having the cruise together with the other visuals in the hook scene, I want you to first
       show the rest, and when the cruise is mentioned, the camera should sort of pan in some direction and only the cruise ship
       along with related visuals should be visible."** The brief's layered hook had stacked both subjects in one frame (the ship
       behind the line and "81.9"). It is now TWO framings: hookA holds the confidence line, "81.9", 2014 and the falling survey
       cards; on "Cruise bookings" the camera slides right to hookB, which holds only the ship, "$7.6B" / Q3 RECORD and the
       boarding passes. ★ **When a hook names two subjects, give each its own framing and pan on the word** (STYLE §10.1).
     - **★ Timur, 2026-10-05: "the blur effect doesn't have any intro transition, I need you to fix that. It needs to happen
       smoothly."** The push-past rack ran over 4 frames, so the outgoing place (the hook's cruise framing at rackGain 2.2) jumped from
       sharp to ~16 px of blur in about two. The rack's blur is now the full rack's blur × an INOUT ramp over the push's first 12 f (18 left the outgoing sharp while the incoming faded up; the incoming now fades up over [t0 + 2, t0 + 14])
       (Video.tsx `rackNear`, which solves the nearAt that gives exactly that blur at the layer's live distance) (STYLE §8.4).
     - **★ Timur, 2026-10-05: "start the line at the very beginning earlier, and add that smooth camera follow effect to it."** The
       hook's line was already two-thirds drawn on frame 0. It now starts at its first point on frame 0, framed close in on its
       head; the framing follows the head on a smoothed path and eases back to the whole line as "81.9" lands (hook.tsx
       `follow`; STYLE §10.1).
     - **★ Timur, 2026-10-05: "right now the camera following the line at the beginning is too jittery, look at how its done in the
       100bps videos."** Two faults, both found by reading Style 3 V29's `MonthPair` and V12's stake column: my follow moved INSIDE
       the Turn (100bps puts the camera transform AROUND it), and it aimed at a moving average of the series, which still bobbed with
       the 2020 dip (100bps aims at a steady eased value). Now one transform wraps the Turn, aimed at a straight path from the line's
       first point to its last. `scratchpad/followjit.py` measures it on lossless single-tab frames (survey cards and the landing
       "81.9" masked — its own scale is not the camera): 0 reversals, worst jerk ≤ 0.17 px (limit 1.5). The follow framing sits at
       y 990, not 900: at 900 the line's box (its 2019 peak, off-screen left) reached the caption band as it eased back.
       - ⚠ The same frames rendered with TWO tabs differ on alternate frames in the falling survey cards (a filtered SVG in a rotated
         card): tab raster state. The master renders single-tab (render.mjs 1), and the Studio previews in one tab.
     - **Timur, 2026-10-05: "remove the survey visuals that keep falling in the very beginning of the video."** The survey cards
       (the brief's "survey cards tumbling down") are gone with their depth plane; the opening is the line and "81.9" alone. The
       boarding passes in the cruise framing stay. (STYLE §10.1: no props falling through the opening framing.)
     - **Timur, 2026-10-05: "change the icon for prices."** The price tag over "prices" became a shopping cart with groceries in it
       (a milk carton and a loaf): the cost of goods the survey's write-ins named.
     - **Timur, 2026-10-05: "use yeat for the song."** The bed became the Yeat track (`music_yeat.mp3`, from Video 4's public/), its
       drop (13.29 s in the source) landing on "On September 29" with the hook over its quiet intro (8 dB under the voice), the
       body 3.5 dB under. The Succession envelope and bed are archived (`bedenv.succession.json`, `bed.succession.mp3`).
       ⚠ Commercial: flag the client's rights.
     - **★★★ Timur, 2026-10-05: "fix up the dominoes, especially the edges. Also enforce the no overlap rule throughout the entire
       video: No visuals from different scenes should overlap, even if its one fading out and the other fading in."** STYLE §9.8
       (the same rule OffCamCelebs adopted as its rule 41 that day): hand-overs keep places apart in space (slides) or in time
       (pushes: the outgoing dissolves through the lens before the incoming shows), and the question no longer holds over the racked
       honest part. The sweep's SCENES check judges every cross-place pair at any opacity, blurred or not, flyers included.
       - **How it was enforced:**
         - **Pushes** (the dive through the ship's glass, and the terminal → the spirit level): every layer of the outgoing place
           (MID, depth planes, FG, frame) dissolves over [t0 + 4, t0 + 16] as it swells at the lens (`PUSH_OUT`). The incoming
           place fades up over [t0 + 16, t0 + 28] (`PUSH_IN`). The field stands alone 6 f between them.
         - **The question** became a SLIDE (STYLE §8.10). It starts 33 f before "Have", carries the dominoes out through the left
           edge, and leaves a 4-f gap before the first word. Its old hero rack is gone.
         - **Slides** were already apart in space. The first full run found no cross-place pixel anywhere, including the hook's
           boarding-pass plane on the pan.
       - **The checks:**
         - `scratchpad/scenes.mjs` (imported by `sweep.mjs`) refuses any cross-place overlap at any opacity. Its canaries: a 10%
           blurred overlap must fire; touching, a carried item and one place's own layers must not; a tilted hull-only overlap
           must not.
         - The sweep's HANDOVER line measures each push and the question in time: they may never share a frame, and the gap must be
           under 8 f. Slides keep OVERLAP ≥ 15 f.
         - Final full sweep: SCENES CLEAN on all 2058 frames.
       - **The sound followed:** a push's whoosh now peaks mid-dissolve (t0 + 10, STYLE §11.1); the camera's fastest frame falls on
         the empty field. The opening's whoosh moved to +27: with the survey cards gone, "81.9" arriving is the motion.
         whooshsync: all within ±3 f.
     - **★★ Timur, same note, then: "also fix up the suitcase, and any other complex visuals, as most of them are messed up when you look
       closely."** Every object was rendered at rest at full size and inspected part by part (`scratchpad/closeups.mjs`), and every
       glitch fixed (STYLE §6.8a). The dominoes' fault was the class: a rounded face with sharp extrusions bolted on, a depth that
       rotated with the tilted domino, and SOFT's thickness painted across HARD's face.
     - **Timur, 2026-10-07: "use the song I put in the new 100bps video's public folder."** The bed is now Future, "LIKE ME"
       (Instrumental): the Y2Mate rip in Style 3 Video 34's public/, copied in as `public/music_likeme.mp3` (STYLE §11.3).
       - **The track:** an intro at −16 to −18 dB, then the beat hits at 12.85 s, with no gap before it.
       - **The drop:** DROP_SRC 12.80, so the 0.1 s gain step completes as the beat lands. The hit falls on "On September 29"
         (10.02 s in the film).
       - **The mix:** two controller passes from the rendered stems put every window within 0.1 dB of its target: the intro
         at 8.0 dB under the voice, the body and the tail at 3.4–3.5. The full mix is −22.2 dB mean, −5.2 dB peak, with no
         clipping.
       - **Archived:** the Yeat envelope and bed (`bedenv.yeat.json`, `bed.yeat.mp3`).
       - ⚠ A rip of a commercial track: flag the client's rights.
     - **Rendered on Timur's word (2026-10-07, "render")**, single-tab: `out/confidence_vs_cruises.mp4`.
       - **The file:** 68.65 s, h264 1080×1920 at 30 fps, AAC 48 kHz stereo, 22.2 MB.
       - **The guard** cleared it (0 of 12 blocking).
       - **Verified on the file:**
         - −22.2 dB mean / −5.2 dB peak, exactly the probe's numbers;
         - the tail after the voice is the bed alone, fading from −26 to −38 dB;
         - the worst one-frame brightness change on the decoded frames is 19.3 levels (limit 25).
       - **Served** on 4406 through srv.us forward 10. A full download through the tunnel matched the file byte for byte.
     - **Timur, 2026-10-06: "the blue shadow for the white line in the very beginning is too thick, make it thinner."** The hook line's
       extrusion used the solids' step (8 × +2.4 / −1.7, ≈ 23 px): under the opening's 1.5× follow it read as a ~35 px blue band under
       a 12 px line. It is now 8 × +1.0 / −0.7 (≈ 10 px). STYLE §6.3: a drawn line's extrusion is thin.
     - **Timur, 2026-10-06: "what are those two unlit windows on the cruise? fix that."** The bridge wing I added in the close-up pass
       carried two windows drawn DARK by hand, outside the loop that lights the other windows, so they stayed unlit as the whole ship lit up.
       Every window is now drawn by one helper (`win` in hook.tsx): the wing's two have the row's size and 12 px spacing, and light in
       the same left-to-right wave. STYLE §6.8a: a repeated part behaves as its siblings do; check objects after their animation, not
       only at rest. The other lit repeats were checked and are deliberate (the deck plan's unlit half is the "half booked" story).
     - **Sweep lessons from this build:**
       - **A construction drawn under `data-probe-skip` is invisible to the hand-over count:** four hand-overs read 0–13 f
         until the main SVGs were measured. Skip only things in flight.
       - **A depth plane behind a kept MID needs the MID's `data-probe-also` too** (Video.tsx `tag()`), or it counts for the
         wrong framing.
       - **The probe boxes SVG `<text>` by the font's full height, taller than its ink**, so print in a tight SVG surface (keys,
         a postage box, a label bar) reads as crowding its edges while it looks centred. Put such print in HTML over the SVG's
         frame (teach.tsx `KeyDigits`, costs.tsx `EnvelopePrint`); the HTML ink boxes are calibrated.
       - **LINE samples SVG outlines with a 2-D matrix, which drifts under a Turn while the object moves**: the "9" key "crossed"
         its own digit for 15 frames of the terminal's descent. Checked at full size (centred, nothing crosses), and listed.
   - **Video 7** is `Videos/Video 7 — Record High Narrow/` (Studio 3407, serve 4407), started 2026-10-07, cloned from Video 6
     (module `src/narrow/`), with `Resources/kit/` copied over its engine. Composition `RecordHighNarrow`. The brief: "A Record High.
     Three Out of Four Stocks Are Falling." (RECORD HUNTER), the S&P 500's Oct 6 record close against weak breadth. One teach: the
     index is weighted by company size. It mandated a layered hook (a 500-tile wall, the line drawn live, five tiles rising as
     towers, an exit flown between them).
     - **Facts, checked before the script went back** (three research agents in parallel). Twelve lines are corrected and armed in
       the guard; guardtest proves every direction:
       - "Three out of four… are FALLING" → "Seven out of ten… are in a downtrend" [high]. On the record day, 29.48% of S&P 500
         stocks were above their 50-day average (Investing.com S5FI). The brief's 25% was The Kobeissi Letter's undated
         late-September reading. ★ And "below the 50-day" is not "falling": Oct 6 itself was a broad up day (NYSE advancers 1.93
         to 1; the equal-weight index matched the cap-weighted +0.6%).
       - "That's not a rally. That's five companies." → "Five companies are nearly a third of it." [high]. The record day was
         broad, and "not a rally" is a judgment (§5).
       - "Twenty-eight percent" → "thirty-one" [high]. ★ 28.42% is the top five TICKER LINES. Alphabet has two share classes, so
         the five largest COMPANIES are 30.86% (SPY, Oct 5). **Merge share classes before any "top N companies" figure.**
       - The breadth lines are dated to Oct 6 in ONE dataset (S5FI / S5TH). "And the index keeps rising" became the verified
         same-day contrast: 134 NYSE new lows against 50 new highs on the record day (WSJ Markets Diary).
       - No relative time ("just", "On Tuesday", "today"). "Buy 'the whole market'" became "an S&P 500 fund": spoken aloud, the
         quotation marks vanish.
     - **★ The brief's word count was in digits again** (Video 5's lesson). Spelled for the voice the corrected script ran 246
       words, ≈ 78 s of voice. Two trims and a few tightened corrections brought it to 234 words, with no claim cut.
     - **The take landed the same day**, read from the corrected script: guard 0 of 12. It trimmed to 77.0 s, which would have
       made an 80.9-s film against the 80-s cap. ★ It was FITTED before any word was cut (root CLAUDE.md, 023): a 3% atempo
       stretch (pitch kept) gave 74.8 s of voice and a 78.3-s film. The unstretched trim is kept in `out/`.
     - **Weights, ONE dataset:** SPY's full holdings as of Oct 2 (Schwab's page, 506 lines, read in the built-in browser; the Oct 5
       stockanalysis.com page shows only 25 rows without an account). `scratchpad/weights.mjs` merges share classes (501
       companies) and REFUSES unless every spoken weight claim holds on the list: NVDA 8.49%, top five 30.69%, bottom 250 8.06%.
     - **The hook line is ZERO-BASED** (§5): weekly closes since 2019 (2,305 → 7,819). The April-to-October run on its own would
       only "climb" on a cropped axis.
     - **The hook, built in the Bankers vocabulary:** every plane SHARP, no motes, and RECORD HIGH lands with weight and no
       overshoot (the brief asked for "overshoot"; the house lands with weight, no bounce). It is its own CSS 3-D rig
       (spine.tsx): the wall at z −520 tilted back 26°, the line at z 0, the type at z +140, and five tiles rising as glass
       towers. Its camera follows the line's head on a steady path, then pulls back on the reveal. The exit push's aim and tilt
       come from the towers' projected centre (`hookDive`).
       - ★ **An `opacity` below 1 on a `preserve-3d` element FLATTENS it in Chrome.** The wall's fade-out turned the towers
         into flat squares. The fade now goes on each tile's colour.
     - **The spine is ONE construction in one file** (KIND "grid"), so the brief's sanctioned recurrence does not trip the KINDS
       check: the hook's wall, then the teach's 500 equal tiles → a squarified map of the 501 companies by weight → Nvidia 8.5%.
       ★ Three teach travels in a row broke the CAMERA rule, so the middle one is a SLIDE along the same construction. The five
       giants ride it into a block (31%), and the bottom 250 stream into a strip beside it on the same area scale (8%).
     - The bed is "LIKE ME" (STYLE §11.3), its drop on "On October 6th": every window within 0.1 dB (intro 8.0, body 3.5).
     - **Sweep lessons from this build:**
       - **A construction that slides off-screen comes BACK on a slide in the other direction.** The teach's map left through the
         left edge on the slide to the comparison. The slide back to the bill brought it in again, under the bill (SCENES,
         frames 1474–1515), then unmounted it on screen (VANISH). It now dissolves while wholly off-screen.
       - **A shape cropped by an SVG viewport, or hidden by `overflow: hidden`, is still measured whole.** Each half of the cut
         bill drew the whole bill's frame and oval. As the slice lifted, its invisible outlines "crossed" the other half's print
         (clearance gap 0). Each half now draws ONLY its own shapes and print.
       - **Print laid across a construction's internal seams reads as crossed by them** (the five tiles' edges through "31%").
         The five MERGE into one block as they land, before the figure appears. Things flying past printed type arc around it,
         their sideways travel leading their climb.
       - **A figure must stay readable before the move that removes it.** 8.5% on its own word had under a second before the
         five lifted out. It now appears on "NVIDIA", counts up to land on "nine", and the slide waits ~1 s.
       - **A slide's hand-over needs both places' bases on screen.** The breadth scene's measure label was hidden until its word,
         so the slide into it shared 11 f. Shown with the camera's arrival, it shares 20.
       - **A camera travel goes where its construction's action is**, so the travel's whoosh lands on what the picture does most
         (whooshsync measured the bars' re-growth and the bill's lift, 21 and 11 f after the camera's peak). The travels now
         start on those actions.
       - ★ **`renderFrames` pads names to the RANGE's width** (root CLAUDE.md, V33). A re-swept range under frame 1000 left 3-digit
         copies beside the full set, and flash.py refused it. `scratchpad/remerge.mjs <a>-<b>` re-sweeps a range, normalises the
         names, merges the probe's frames and refuses unless the set is still every frame once. A range must contain a push or
         the close's fly-through, or the sweep's "no defocused item" self-check refuses.
     - **★ RESTYLED THE SAME DAY (Timur: "the video doesn't really look like the past videos … something with the visuals used and
       the colors"; §2.5.1c).** Every place was rebuilt in the series' solids, with the journey, the cues and the score unchanged:
       - **Hook:** the 500 tiles are lit keycaps on the ramp under the key light's pool (they were near-transparent navy); the
         towers are solid lit boxes; 71% is white with its label in the red, as Video 2's 48.1.
       - **Record close:** 34 MONTHLY candles (Jan 2024 → the record month, aggregated in `spx.mjs`) on an extruded floor rail.
         The 14 weekly candles, zero-based, were 10-px bodies on a 1,000-px column and read as a blue slab.
       - **Breadth:** two big 100% columns side by side (50-day, 200-day): the lit share above from the floor, the see-through
         red share below stacked on it. The thin bars sat in the upper left with half the frame empty.
       - **NYSE:** the facade in solids (extruded pediment, cornice, frieze, round columns with capitals and bases, steps). Its
         hairline flutes broke §6.9a. The board's flaps now turn as a real split-flap: the old top falls, then the new bottom drops.
       - **Teach:** keycaps set in an extruded slab on a Turn; the five merge into an extruded block and the bottom 250 into an
         extruded strip; the index is a lit ribbon. 8.5% moved above the map: the 860-px map's Nvidia tile is 168 px wide. Two
         rule slips went with it: a tile colour switched at 0.5 and a light wave that mounted each tile on a threshold.
       - **Bill:** a slab with stepped depth, a stronger engraving, the slice lifting into FIN.lit.
       - **Honest:** lit ribbons (thin extrusion), bead heads blended in, a floor rail. It had mounted its dots on `past > 0.98`
         and drawn by a guessed path length, which left a stray dot at a future's end before it drew (now `pathLength` 1).
       - **★ Timur, after the restyle: "the animation for the boxes at 37 seconds should be smoother, really focus on making it look
         good"** (the five giants lifting out of the map and riding the slide into their block, teachC). Then, the same minute:
         **"same thing for the one at 40 seconds, it should be smoother and the direction shouldn't change so abruptly for the
         little boxes"** (the bottom 250 streaming into their strip on a down-and-up arc). Treated as a class: every move of a
         piece between two framings is judged frame by frame (see STYLE §9.9).
       - **★ Timur, same session: "the background should be a little darker/less visible in the hook scene."** The lit keycap wall
         had swung too far from the first build's navy glass: it competed with the line and RECORD HIGH. A hook's backdrop
         construction sits clearly BELOW the line and the type in brightness (STYLE §10.1).
         Then: **"the edges of the group of boxes in the background of the hook scene shouldn't be visible, make them larger, but
         don't change the size of the lighting on them."** The wall now runs past the frame at every camera position of the hook
         (an unlit margin of tiles around the 500), and the key light's pool keeps its size in pixels.
         Then: **"the edge of the group of blocks is still visible, like I said, make the blocks in the background larger so that
         they can more easily fill up the screen. Also, the record high text should be smaller and right above the end of the line
         on the right. When the 5 blocks rise, they cannot intersect with the line, 5 blocks that are below the line need to
         rise."** The tiles are now 1.5× larger (the wall fills the frame at every camera position, its light the same size in
         pixels); RECORD HIGH sits small, right-aligned just above the record dot, in the line's own plane; the five towers are
         tiles BELOW the line on screen, chosen so their risen caps stay clear of it.
         Then: **"I told you to not touch the lighting for the hook scene, make sure its darker at the top when the camera zooms
         out so that the edge of the group of boxes isn't really visible."** The key light's pool stays exactly as it was (its
         size and centre in pixels on the wall, `poolAt`); on top of it the wall darkens toward its FAR top rows, reaching the
         navy before the wall ends, so the pulled-back framing shows no top edge. ⚠ When a note says "don't touch X", change
         nothing about X, and say in the handback that X is untouched and how that was checked.
         Then: **"instead of the record high text, add sp500, make it smaller, and ensure that it doesn't intersect with that circle
         that appears at the end of the line."** The label is now "S&P 500" (64 px, extruded, still landing on the reveal), sitting
         above the record dot with its box clear of the dot's glow ring at the ring's largest while the label is on screen. ⚠ The
         glow ring is `data-probe-skip`, so the sweep cannot see this clearance: it is computed from the ring's own radius.
         Then, after the render: **"LIKE I SAID MAKE SURE THE BACKGROUND OF THE HOOK SCENE IS FULLY COVERED IN THOSE BOXES."** ⚠ I had
         read "darker at the top so the edge isn't visible" as "fade the top boxes out", which left the top of the frame EMPTY navy:
         the opposite of what he asked for three times. The wall's boxes now cover the WHOLE frame at every frame of the hook (the
         wall runs far past the top edge; `scratchpad/wallcover.mjs` projects its outline and refuses any frame it does not
         cover), the top boxes keep their colour (darker only because they sit outside the light), and nothing fades them out.
         **Lesson: when a note names the goal ("fully covered", "edges not visible"), check the fix against the goal itself, not
         against the mechanism I chose.**
       - **Timur, same message: "replace the 100 dollar bill with a real bill."** Asked whether to download the BEP's public-domain
         Series 2009 $100 obverse from Wikimedia Commons (it carries Franklin's portrait), he answered: "I change my mind, don't add
         the real bill." The drawn bill stays.
       - **Timur: "the background in the hook scene is still messed up, theres a point on the upper half of the screen where you
         clearly see a gap between a group of blocks and the rest that are above. It should be consistent throughout the entire
         screen."** Cause: the 500 central tiles each sank 36 px (translateZ) as they dimmed, the margin around them did not, so
         from the reveal on a seam opened where the two groups met. No tile moves on its own any more: the dimming is colour only
         and the wall sinks as one. ⚠ **Anything that moves PART of a repeated backdrop opens a seam where the moved part meets
         the rest — check the boundary between any two groups of one backdrop at full size, after every animation that touches
         one group.**
       - **Timur, same moment: "Also make the circle that appears at the end of the line smaller."** The record dot's glow ring went
         from r 60–110 to r 30–56 (resting 40); the S&P 500 label's clearance is computed from the new radius.
       - **Timur: "the new york stock exchange 3d visual [could] look a lot better, improve it and focus on the details."** The facade
         was rebuilt from the real building's parts (11 Wall St / 18 Broad St): six Corinthian columns (acanthus capitals with
         volutes and abacus, fluted shafts in ≥ 20-px channels, Attic bases), end pilasters, a three-fascia architrave, the
         inscribed frieze, a dentilled cornice, the pediment with its sculpture group in low relief, the glass window wall behind
         the colonnade with each column's shadow on it, and the stylobate and steps. One light from the upper left throughout.
       - **Timur: "at exactly 37.27, a bunch of boxes turn into a larger box, but it isn't smooth enough."** The five landed tiles
         were cross-faded into a separate block whose face carried ONE gradient while each tile carried its OWN, so the picture
         swapped texture as it faded. Now the five share the block's gradient from the lift on (one light across the group), their
         seams and bevels fade out as they fuse, and the block's depth grows out of them over 16 f: nothing changes but the seams
         closing and the thickness arriving.
       - **Timur: "the stock exchange looks decent but the 3d effect is gone. It needs to look 3d."** The detailed rebuild drew the
         architecture as one flat SVG; only the steps, the board and the pediment kept their extrusion. Every part now has real
         depth on ONE vector up and to the right (stepped copies, dark at the back): the entablature as one deep block, each
         column and pilaster its own thickness, the pediment on the same vector, the window wall set back behind the colonnade.
         ⚠ **Detail never replaces depth: a Bankers object gains detail ON its extruded solids, not instead of them.**
       - **Timur, next: "the stock exchange building looks weird, simplify it, but make it look more 3d."** The 12-step copies
         left stair-stepped edges on the pediment and the entablature and dark slivers between the capitals, and the small parts
         (acanthus leaves, dentils, fasciae, the sculpted figures) read as clutter. The facade is now a FEW BIG SOLIDS, each with
         clean faces drawn as real polygons on the one up-right vector: a deep pediment prism with a recessed tympanum, an
         entablature block with the inscription, six ROUND columns drawn as true cylinders in the same oblique projection (block
         capital and plinth on each), square end piers, a window wall set well back behind them with the porch floor showing,
         and the steps. ⚠ **When a detailed object reads "weird", the fix is fewer, larger, deeper parts, not more detail: a
         part smaller than ~20 px at the film's framing is noise, and stepped copies are for shapes a polygon cannot draw.**
       - **★ Timur, same session: "use candlesticks for the scene at one minute"** (the honest part, THE INDEX against MOST STOCKS and
         the two futures, which had been lit ribbons). It is now two candle series with the futures as ghost candles of equal
         weight. The record close (whatA) is also candles, so the honest part's KIND line carries a `style-exempt` marker naming
         this request: a repeat of a chart kind Timur asks for by name is his call, recorded, never silent (STYLE §10.2).
       - **What the brighter look broke, and how each was found:**
         - The hook rig's `overflow: hidden` cut the lit wall into hard straight edges inside the frame on the opening frames (under
           ARRIVE the layer starts smaller than the frame). Dark tiles had hidden it. The clip is gone; the wall fades into the
           ground at its own rim (`TILE_POOL`).
         - A bright construction arriving on a push becomes the move's biggest change: the whatC → teachA whoosh read 15 f early
           (whooshsync). Slowing the wall's fade fixed that and opened an 8-f empty field (the push gap must stay under 8). The wall
           now ARRIVES DIM under a veil that lifts over the next two seconds: whoosh +1 f, gap 6 f.
         - `followjit.py` read the analytically unchanged follow as jittery (6 px): phase correlation locks onto a PERIODIC lit
           grid's pitch. `FOLLOWJIT_INK=235` measures the line's ink alone: 0 reversals, worst jerk 0.97 px.
           ★ After the wall was darkened, the ink-only measure rose to 1.8 px in steady plateaus every 3–4 frames: the line's
           GROWING HEAD adds new ink each frame and biases the correlation. Masking the head's side (`followjit.py … 1 84 0 520`)
           gives 0.18 px with the whole frame: measure a drawing follow on what is already drawn.
   - **⚠ Brand files load from the video's own `public/`** (copies of `Resources/brand/`, loaded
     with `staticFile()`), never imported from `../../../Resources`.
     - Imported from outside the project, the render bundled them fine.
     - The Studio, though, served them as an undecodable URL, and `<Img>` threw an error every few
       seconds during playback (Timur, 2026-09-26: "I keep getting an error message every few
       seconds").
4. **Worked example:** `Demo/`, the 15-second demo. It is Style 3 Video 26's grammar with the pass
   applied, built as the §2.5.1 journey:
   - `world.tsx` is the camera and the depth layers.
   - `scenery.tsx` holds each place's FG and BG.
   - `MOVES`, the stations and the caption camera are in `Demo.tsx`.
   - Clone those three for Video 1.
   - **Style frames (2026-09-26): four NEW visuals in the look, stills only.** Timur asked for "3-4
     style frames to showcase some new visuals but in this style. No video needed".
     - They are composition `BankersFrames` (`Demo/src/frames/Frames.tsx`), rendered by
       `scratchpad/frames.mjs` and saved in `Bankers/Style frames/2026-09-26 new visuals/`:
       1. a mortgage-rate terrain since 1971;
       2. $100-bill stacks for the payment on $400,000 (white stage);
       3. the Fed's staircase since 2022;
       4. Nasdaq vs S&P 500 as two ribbons of $10,000, under the tracking text.
     - Every figure is real FRED data (`scratchpad/frames_data.mjs`), or stated arithmetic on a
       stated hypothetical loan.
     - They are a menu of constructions for future videos. Log whichever one a video uses in
       `Videos/log.md`.
5. **The sweep** (`scratchpad/sweep.mjs` + `src/demo/Probe.tsx`) is the measured check for §2.5.1.
   Run it before every handback, and read its whole report.
   - **CROSS:** two sharp items of different groups overlapping. A layer's depth-of-field blur
     travels on its group as `data-blur`; items blurred ≥ 4 px are logged but never collide.
   - **OVERLAP:** refuses any scene change with under 15 f of co-visibility.
   - **CLIP:** only for PINNED text (caption, question, logo). World text crossing the edge is the
     camera carrying it out.
   - **HTML text is measured by its INK.** The horizontal extent comes from a Range; the vertical
     extent comes from the font's own glyph metrics (canvas `measureText` on the element's computed
     font), scaled by the Range's on-screen height.
     - This found a real near-touch the line-box method hid: the comma of "27,244" against its
       label.
     - Proven by squeezing the question's lines together and watching TEXT fire.
   - **Big shapes** (> 60% of the frame: a bar rushing past the lens) count toward OVERLAP but never
     collide. **Groups carrying `data-exiting`** (the question lifting away) are not CLIPs.
   - **A shape under a blur filter is logged as DEFOCUSED, not dropped** (Video 1).
     - It may be a glow, or an object still easing in from depth. Either way it is on screen.
     - Dropping it made every arriving place invisible to the overlap count: hook → chip read 0 f.
   - **Video 8** is `Videos/Video 8 — Emergency Oil Low/` (Studio 3408, serve 4408), started 2026-10-09, cloned from Video 7
     (module `src/oil/`), with `Resources/kit/` copied over its engine. Composition `EmergencyOilLow`. The brief: "America's Emergency
     Oil Is at a 44-Year Low" (RECORD HUNTER): the SPR at 283M barrels, its lowest since 1982. One teach: a reserve is a shock
     absorber. It mandated a layered hook (a glass tank behind, the SPR line drawn live across it, barrels rolling past the lens).
     - **Facts, checked before the script went back** (three research agents in parallel). Seven lines corrected and armed in the guard:
       - "a hurricane shut a QUARTER of Gulf oil production" → "nearly two-thirds", dated Oct 8 [high]. The 25% was the Oct 7
         report; Oct 8's was 62.89% (issued on bsee.gov by the Marine Minerals Administration, which since July 2026 has merged
         BOEM and BSEE).
       - "The coast it hit holds over half of America's refineries" → "The Gulf Coast holds over half of America's refining
         capacity" [high]. Over half is CAPACITY (54.4%), not the count (58 of 130); and Isaias had not made landfall, near
         Pensacola, where the coast holds ~3% of US capacity.
       - "Today, about 284 million" → "On October second, about two hundred and eighty-three million" (EIA's latest week:
         282.983M; 284 was a rounding of an earlier week). Plus relative time ("just", "today's prices"), "cut off" →
         "effectively closed" (EIA's words), and "kept" → "keeps".
       - ★ The brief's consumption figure (20.1M b/d) was an older STEO: the October STEO says 20.60 → 13.7 days, still "about
         two weeks".
       - ★ **Two Brent series disagree by ~$25 in 2026:** EIA's daily Brent is a SPOT price; the "$100.20 on Oct 7" is ICE
         FUTURES. The candles are drawn from futures (BZ=F daily, aggregated in `scratchpad/oildata.mjs`, which refuses unless
         Mar 12's $100.46 and Oct 7's $100.20 come out exact).
     - **The take landed the same day**, read from the corrected script (guard 0 of 7). It trimmed to 77.7 s; a 3% atempo stretch
       made 75.4 s of voice and a 78.9-s film. The unstretched trim is kept in `out/`.
     - **The hook, built in the Bankers vocabulary:** the tank is its own depth plane (R 1.25) behind the line, drawn on ONE scale
       with it (1 px per million barrels), so the oil's front edge IS the line's level and follows its head; the "dashed line to
       1982" is the oil's own surface. Kept from the brief: no text on frame 0, three planes, type only after the picture says it.
       Set aside for house rules: the blurred tank (§2.5.1), the motes and the overshoot (§10.1). ⚠ A line hook draws from its
       start (STYLE §10.1), but the brief asked for frame 0 "a third drawn" with the tank visible: it starts ~a quarter in, and the
       follow is MILD (1.08×, leaning 30% to the head) — the first 1.22× follow pushed the tank into the caption band and cropped it
       on frame 0. ⚠ Like Video 7, the hook draws a line live (the brief's mandate) — the log's "no same hook type twice" is flagged.
     - **★★ Timur, after the first handback (2026-10-09): "RECREATE ALL THE VISUALS, BE MORE CREATIVE AND STOP DEVIATING FROM THE
       ORIGINAL SMOOTH BANKERS STYLE. THE VISUALS NEED TO BE DETAILED AND GOOD LOOKING."** The first build drew most places as flat
       SVG illustrations (a map sheet, a flat disc, line-drawn valves, a sea plane of tiny rigs, a hand-drawn pump): every check was
       clean and the film still read as another channel. Every place is rebuilt in the series' own vocabulary — `Solid` blocks with
       the FIN gradients, white inset, cap and side, glows and pools, big Anton figures sitting on their solids, detailed real
       objects at Videos 1–6's level of construction — and each idea is staged more inventively, not as a diagram.
       **The smoothness reference he named, the same turn: "look at the smoothness of visuals in the Americans now feel worse video for
       100bps" and "the Two companies are now fifteen percent video"** — Style 3 Video 30 ("Americans Feel Worse Than 2008. Stocks Are
       at a Record.") and Style 3 Video 28 ("The S&P 500 Has Never Been This Concentrated in Two Stocks"). Their renders and source are
       the bar for how smooth and polished the rebuilt places must look and move.
       **And, the same turn: "overall, the style (fonts and some of the visuals), look a little too childish. I need you to sharpen them up
       a tiny bit, make the vibe more premium and smooth."** So: labels at the small end of the range (30–32 px), widely tracked and
       muted, one per figure; figures clean white Anton without chunky blue extrusions; objects in darker graphite-blue and chrome
       with fine detail (hairline seams, screws, inset bezels, soft speculars) rather than pale, rounded, toy-like fills; no
       hand-drawn or cartoon shapes; colour used sparingly.
       ⚠ **Before building a place, open the matching kind of place in Videos 4–7 and build with the same parts. A drawing that only
       LOOKS like the brief's object is not a Bankers visual.**
     - **Process lessons:** the clone's rename missed tools that join the module path as `"src", "narrow"` (still.mjs failed on a
       missing captions file) — grep the scratchpad for the old module name in split form too. A helper file in `places/` must
       declare a KIND or live outside it (stylecheck KINDS): the shared drawing helpers are `src/oil/okit.tsx`. Looping flow
       pulses (`% 1`) fade with their position so they never pop back at full strength.
     - **★★★ THE REVISION BRIEF (2026-10-09, LOCKED / CHANGED / DIAGNOSE FIRST): "the current build reads as AI-generated because the
       scenes are illustrative and over-detailed. Replace them with the simple, chart-led vocabulary."** It became the standing rule for
       every Bankers video: `Resources/visual-vocabulary.md` (pointer at the top of this file; STYLE.md §6.8, §10.2 and §16). It supersedes
       the "detailed real objects" notes above. What changed in Video 8:
       - **Diagnosis** (one still per beat, `scratchpad/beats.mjs old|new`, sheets by `beatsheet.py`): the tank's liquid and the hook's
         rolling barrels and calendar; the Gulf Coast cutaway with its caverns and wellheads; the 1973 pump and its sign; the machined
         reserve gauge with lamps; the Hormuz diorama with tankers; the valve manifold and pipe; the ghost path; the coil-over shock
         absorbers; the rig under the storm spiral; the refinery on the pie. Kept: the 727M / 283M bars and the candles (now daily).
       - **Rebuilt as:** the hook's three planes (a plain glass cylinder behind, out of focus, its solid block at 40% ON THE CHART'S SCALE —
         rim = 714M capacity, cap = 283M; the line with its soft fill; the type in front), 14 DAYS over 14 squares, a push INTO the glowing
         dot that blooms and floods the white; four text-only beats as tracking text in the world (the chips step aside for them:
         `places/words.tsx` TEXT_SPANS); date blocks for 1973 and MARCH 2026 with a document card; the cylinder for FILL / RELEASE and
         THEN / NOW; 2026's DAILY Brent candles from $0; 63% over a progress bar; a 54% ring gauge; three equal floor cards; the question on a
         light frame with two pill buttons.
       - **Facts re-checked for the new items** (agent, 2026-10-09): the floors are Fortune, Oct 5 (DOE 70M "to safely manage the
         caverns", via a DOE spokesperson; Rapidan's "soft-ish floor" ~170M) and Misra's Aug 25 op-ed (~250M "practical operational
         floor"). ⚠ **The brief's "25.08% shut in as of Oct 8" is the OCT 7 report** (MMA: Oct 6 9.24%, Oct 7 25.08%, Oct 8 62.89%); the
         take says "nearly two-thirds", so the screen shows 63%. Its "284M" is shown as the take's 283M. Interpunct labels ("70M · DOE
         MINIMUM") became a figure plus one label (§5.7).
       - **Engine (asked for):** `track.tsx` takes `ink` (navy on the white stage, blended), and its accent gradient sits on an INNER span
         (the Style 3 V33 solid-box fix), with the unarrived accent word keeping its padding. stylecheck KINDS gains `text` (repeatable).
       - **Set aside, and said so:** the brief's "out of focus" background is honoured for the hook's cylinder although §2.5.1 says no
         blurred shapes behind — the brief asked for it by name.
     - **★★ Timur on the vocabulary rebuild, the same day: "the video is a bit better overall now but the visuals are too simplistic.
       They need to have more detail and actually be relevant to the context of the scene. For example the 1973 scene is just a
       block. That is too simple and random."** Recorded as "SIMPLE IS NOT BARE" (visual-vocabulary.md, STYLE §16): every scene shows
       its sentence's own sourced data at chart/instrument detail. What changed:
       - 1973: a block printed "1973" → a $0-based STEP CHART of Saudi Arabian Light's posted price through the embargo, $2.90 →
         $5.12 (Oct 16) → $11.65 (Jan 1974), the embargo's months shaded (Oct 19, 1973 – Mar 18, 1974).
       - Fill/release: an arbitrary level → the reserve's REAL last cycle on a graduated cylinder: bought back 347M (Jul 2023) → 415M
         (Feb 2026), released to 283M (Oct 2), its level read out as it moves.
       - March: a date block and a blank document → the real March 2026 calendar page with Mar 11 (the IEA agreement) ringed, then the
         release as a GRID of 40 squares of 10M barrels: the US's 172M lit, then the rest of the 400M from 32 countries.
       - THEN / NOW: unlabelled cylinders → graduated, with their barrels and DAYS OF COVER (727M ÷ 2010's 19.18M b/d ≈ 38 days;
         283M ÷ 20.6M ≈ 14).
       - 63%: a plain progress bar → the Gulf's Oct 8 output as 102 slices of 20,000 b/d, 64 going dark while 63% and 1,282,879 b/d count.
       - 54%: a plain ring → all US refining capacity in its five PADD regions with a legend of shares (EIA, Jan 1, 2026).
       - The floors: three cards → a level gauge at today's 283M with the three floors on its zero-based scale, one finish (no winner).
       - The hook's cylinder is graduated every 100M. KINDS now: line, steps, fill, bars, grid, candles, counter, pie, dial, text,
         object. ⚠ Facts NOT shown because sources disagree: the strait's closure date (EIA: Mar 2 and Feb 28) and the Jan/Oct 1, 1973
         price steps (OCR only).
     - **★★ Then: "too many on screen text scenes, replace them with good visuals"** (no text-only beats in Bankers from now on; the
       vocabulary and STYLE §16 record it; tracking text stays for the closing question). The four sentences became:
       - "It's called the Strategic Petroleum Reserve. Salt caverns on the Gulf Coast," → the reserve's SPLIT-FLAP BOARD (`board.tsx`):
         its name lights, then the four sites flip in with their state and capacity (DOE: 247M, 170M, 220M, 76M). Cavern counts are
         NOT shown: DOE's site page gives West Hackberry 21 caverns, its Quick Facts 22.
       - "Without the release… / …working exactly as designed." → the candle chart gains a RELEASE PANE, like a trading chart's volume
         pane: the barrels that left the SPR each week (EIA weekly, Mar 20 → Oct 2), drawn as the camera eases down onto it, then the
         total, 132M SINCE MARCH. No counterfactual path.
       - "Nobody knows when the next shock comes." → a TIMELINE of the reserve's presidentially authorized emergency releases (1991
         GULF WAR 17M, 2005 KATRINA 11M, 2011 LIBYA 31M, 2022 UKRAINE 180M, 2026 HORMUZ 172M — DOE's History of SPR Releases; 2026 carried
         out as an exchange), beads sized by barrels, and an unplaced NEXT ? drifting on the dashed future.
       - Sweep lessons: a far-right element (the NEXT bead) is the last thing a slide carries out, so the question's slide starts 43 f
         before its first word; a dashed line through a bead's text is broken round it; files edited by both shell scripts and the Write
         tool had MIXED line endings, which made multi-line edit anchors miss — normalise to LF before scripting an edit.
     - **★★ Then: "why would you add the buttons at the very end? with the different options? Don't deviate from the style."** The
       brief's pill buttons and light frame for the question were removed: the close is the house close exactly (tracking text on the
       dark field). The hook's background cylinder is SHARP again (STYLE §2.5.1), dim behind the line. Rule: a brief's vocabulary
       narrows what a scene shows and never overrides the style (visual-vocabulary.md, last section; STYLE §16).
     - **Then: "instead of the cylinder in the background in the hook scene, make an oil barrel visual with an oil symbol on it. Make it
       look good".** The hook's backdrop is a steel 55-gallon OIL DRUM (`spine.tsx` OilDrum): rolled body shaded round its curve, weld
       seam, two pressed rolling hoops with lit edges, chime, lid with two bungs, and an oil-drop emblem in a ring between the hoops; true
       drum proportions (H/W ≈ 1.47), sized so its lid stays clear of 283M BARRELS and the emblem clear of the dashed 1982 level. Sharp,
       dim behind the line, brightening on "that tank". The cylinder stays in the fill/release and THEN / NOW scenes.
     - **2026-10-10: "remove the lowest since 1982 text in the hook".** The record line is gone; the dashed level to 1982's point
       carries "since 1982" on its own. 283M BARRELS now lands in its slot on "…1982", sized like 14 DAYS (150 px), so the type rail
       reads 283M BARRELS → 14 DAYS. Its separate flick cue went with it (one landing, one sub).
     - **★ Then: "that faint white background filter … in the area below the line chart in the hook scene … replace that with an
       american flag, make it look good, but keep the opacity low and keep it see through. The oil barrel should also smooth into the
       scene from below, not just be on screen from the start."** The area under the hook's line is the US flag drawn to its
       construction (13 stripes, the canton with 50 stars; official colours, STYLE §2.2's flag exception), clipped to the area, low
       opacity, see-through, fading down to the floor like the old fill. The drum RISES from below the frame into its place (an
       ease-in-out, no overshoot) instead of standing there from frame 0.
     - **★ Then: "the bloom transition at 9 seconds needs to have that lens bloom effect, just like in 100bps".** The hook's exit push
       into the glowing dot (→ whatA) gets 100bps' LENS BLOOM treatment, rebuilt in Bankers' blues and white (the TECHNIQUE crosses,
       never 100bps' palette or branding).
     - **★ Then: "make the oil barrel enter when the camera zooms back out at around 3 seconds, and also make the camera zoom in closer to
       the line as it follows it before the barrel entrance".** The hook's opening follow is a CLOSE follow on the line's head (a real
       zoom in on the drawing line, tracking it), and the drum rises into place DURING the reveal's pull-back (~3 s, "…its lowest
       level"), so the pull-back discovers it, not the opening.
     - **★ Then: "the barrel should appear when the Heres how that sentence starts".** The drum rises into place as "Here's what that
       tank is actually for." begins (fastest on "tank"), not during the reveal's pull-back; it is absent from the hook until then.
     - **★ 2026-10-11: "instead of the 283M text add the 1983, and move the 283 down next to the end of the chart, and make it
       smaller".** The hook's big figure slot now carries the YEAR, landing on "…since 1982". It is drawn as **1982**, not the
       "1983" typed: the voice says 1982 and the dashed level lands on Oct 1982 (EIA: the last lower week, 280.802M), and the
       screen may never differ from the voice. This was flagged to Timur. 283M is a small value label beside the line's end dot, in
       the chart's own plane, so it rides the camera with the chart.
     - **★ 2026-10-12: "change the song to a good man with a broken heart", then at once "actually just use yeat"** (with Video 8's
       Studio open). The bed is the YEAT track (`music_yeat.mp3`, the established Bankers bed of Videos 1, 4 and 6), re-cut so its
       drop lands on the `what` section's first word and re-mixed from the rendered stems (intro 8 dB under the voice, body 3.5).
       LIKE ME's envelope and baked bed are archived (`bedenv.likeme.json`, `bed.likeme.mp3`). The 2026-10-11 MP4 still carries
       LIKE ME: a new render is needed for the Yeat version (only on Timur's word).
     - **Built (2026-10-10):** `src/oil/flare.tsx` (LensBloom, Style 3's optics and 41/4/32 timing, ghosts in the ramp, no CSS filter on
       a ghost), peaking at whatA t0 + 14 inside the pause (asserted), its source the dot projected through hookA's layer every frame,
       receding onto the board's name; the push's whoosh sits on the bloom's own rise (peak − 0.55 × swell) and whooshsync judges it
       against the LIGHT (`SFX_SHEET.LIGHT`). The follow is 1.55× at a FIXED height (at 1.6× easing to today's level the 2010 peak
       crossed the caption).
     - ⚠ **TWO CHECKS READ CACHED INPUTS, AND BOTH PASSED ON STALE ONES.** `flash.py` and `whooshsync.py` read `out/sweep_frames/`, which
       only `sweep.mjs 1 --keep` (the FULL film) refreshes. `whooshsync.py` also reads `out/sfx_cues.json`, which only
       `sfxsheet.mjs --json` writes. Range sweeps and a plain `sfxsheet.mjs` leave both stale. Two "CLEAN" results this session were
       read off yesterday's frames: the flag and drum round, and the first bloom pass. After any visual or score change, run the
       full `--keep` sweep and `sfxsheet --json` before trusting either check, and check the kept frames' date.
   - **Video 9** is `Videos/Video 9 — SpaceX vs Carriers/` (Studio 3409, serve 4409), started 2026-10-11, cloned from Video 8
     (module `src/sx/`, composition `SpaceXVsCarriers`). The brief: SpaceX's 800 MHz deal (announced Oct 8, 2026) and the carriers'
     Oct 9 sell-off; HARD 80-s cap; the brief's ★ HOOK SCENE mandatory (three planes; three stock lines over a phone).
     - **The script went back first** (root rule): three research agents verified every line live (the events post-date the model's
       training). Ten corrections, the guard armed before the take. The ones that matter:
       - "just spent" → "has reportedly agreed to pay about": nothing paid (FCC approval pending); the $8B is the WSJ's anonymous
         sources (terms undisclosed).
       - "doesn't compete in a single city yet" → "doesn't sell a phone plan of its own anywhere yet": Starlink already reaches
         T-Mobile customers as T-Satellite.
       - "simple physics" was Forbes's paraphrase — Schulman said "because of physics" (Jul 24 call); both CEO lines → "has said".
       - Verizon −8.75% is "almost nine", not ten. "On Thursday/Friday", "just", "Right now" → dates / dropped (§4).
     - **AT&T and Verizon went ex-dividend on Oct 9**: the reported moves (−9.81%, −8.75%) are net of the dividends (raw −10.82%,
       −10.14%). One basis everywhere — the reported one — in the voice, the hook's line ends, the bars and the $57B.
     - **The hook's lines are REAL closes** (Sep 25 → Oct 8, three history tables agreeing to the cent), each rebased to its own
       Oct 8 close so all three meet at the break, then the reported Oct 9 move. Not "flat": T-Mobile wanders 5% in the window — the
       brief's "flat and steady" was intent; the data wins.
     - **Built the house way where the brief asked otherwise** (visual-vocabulary.md, last section): the background phone is SHARP,
       the three text-only beats are visuals (a launch-target track, a $57B / 0 panel, a balance easing level), the closing question
       is the house tracking text (no "I'D SWITCH / I'D STAY" pills), labels carry no "·" chains. The licence's OWNER flap flipping
       T-MOBILE → SPACEX would say T-Mobile sold to SpaceX (it sold to Grain in Aug 2026): two true fields instead, BUYER SPACEX and
       FORMER OWNER T-MOBILE. The card arrives by a truck beside the chart, not over it (the probe has no occluder model).
     - **The take ran 90 s raw** (80.7 s trimmed): FITTED before any word was cut — pauses ≥ 0.25 s tightened, a 3.8% pitch-kept
       stretch (`scratchpad/vo_fit.py`, ceiling 4%) and the end hold cut to 76 f (STYLE §1.5's 96 — the root rule's third lever).
       79.6 s. Whisper heard "Verizon CEO" (the possessive dropped) and "sprint": cue on "CEO", Sprint capitalised.
     - The bed is LIKE ME again (the standing rule: the previous video's song). Its drop sits 0.1 s before "On October 8th", so it
       lands 3 f early, on the push into the coverage ring (`bedsrc.mjs`). Mixed from the rendered stems: intro 8.0 dB under the
       voice, body 3.5 ± 0.2.
     - ⚠ The log's "never the same hook chart type twice running" is broken by the brief's mandatory line hook (Video 8 opened on a
       line too) — flagged to Timur, built as the brief specifies.
     - **★ THE FULL INTERSECTION + VIOLATION SWEEP (Timur, 2026-10-12: "do a full intersection sweep and a sweep for any violations of
       the rules or glitches/wrong visuals").** Every automated check was CLEAN on the first pass (stylecheck, the every-frame sweep,
       SCENES, violations, flash, whooshsync, sfxsheet). The defects came from LOOKING (every place at rest at full size, plus the
       hand-over contact sheets) and from a subagent reading the source against STYLE.md. Fixed:
       - **The hook's names, lines and "$" sat across the phone's bezel.** The phone is `data-probe-skip`, so NO probe check can see
         anything crossing it. The phone grew to 780 px and the chart, the names (30 px) and $8 BILLION (100 px) were refit ≥ 24 px
         inside its screen (`hook.tsx`). **A skipped object is a blind spot: look at everything that crosses it, every build.**
       - The ring's ticks sat on its extruded side (each now starts beyond the ring's reach along its own direction, depth
         included). "T-MOBILE + SPRINT": Anton's small, low "+" read as a separator dot, so the label is now SPRINT MERGER. STARLINK
         ran 20 px into the phone's camera pill (`phone.tsx` now fits the carrier name to the gap). With the camera eased back for the
         fourth slab, the AT&T slab sat cut by the frame edge (teachD now x 84 / z −0.16). AT&T's quote card stood EMPTY for 7 s; it
         now rises in on its own line, as the lone Verizon card (now centred) eases aside. "VALUE LOST, OCT 9" → "VALUE LOST ON OCT 9".
         The bet chart's first expected step was a 5-px drop that read as a misjoin; the dashes now restart on each step.
       - **Pops (one-frame on/off), found by the source audit:** the bet steps were sliced by `Math.ceil(progress × years)` (now a
         continuous clip); the $57B counter switched on at full strength; the Starlink dot was mounted on `dot < 0.999`; the ring arc's
         40-px round cap appeared whole; the launch track's ticks and its 2027 label; the merger arrowhead; the stamp's fade keyed to
         an ease-out.
       - Also: two of three phones are ticked, not all three (the voice says "most"). The balance levels ON "right" (it used to settle
         2 f before the question's slide). The drop bars grow over 26 f (§9.3). The deal document no longer repeats the licence card
         ("800 MHz", BUYER SPACEX): it is THE DEAL with a sign-off block, where Grain and SpaceX have signed, the FCC's line is empty,
         and PENDING lands on it.
       - **The re-sweep caught three side effects of the fixes:**
         - $8 BILLION's BOX ran into the falls' box. CROSS compares a diagonal path by its box, and the front plane draws ~5 px right
           of its layout x, so it is now right-aligned 30 px left of the break.
         - AT&T's card rose while Verizon's was still moving aside (EDGE, 3 f). It now rises once that spot is clear, on "CEO".
         - The stamp's 1.25× punch came 9.9 px from "FCC" (V1 in transit). It now punches 1.12× and sits 20 px further right.
       - ⚠ `remerge.mjs` on a range with no defocused item (no push, no close) is refused by the sweep's own self-check: extend
         the range to the film's end.
     - **★ Timur, 2026-10-12: "the line chart in the beginning should be attached to the phone, and move with the phone, and the
       phone just disappears on scene. I need you to never allow abrupt disappearing of visuals"; then "make the phone more 3d and
       realistic".** Both are STYLE rules now (§9.6, §6.8a).
       - **The vanish:** the hook phone was its own depth plane (R 1.4). It trailed the rest in the truck to the licence, and its
         window closed with its edge still on screen (315 → 318). No check saw it, because the phone was `data-probe-skip`. It now
         lives in the MID with its chart (one layer, one Turn): they move as one and slide off together.
       - **`scratchpad/popscan.py`** proves "nothing appears or disappears in one frame" in PIXELS, so probe-skipped things are
         covered too. It reads the full sweep's kept frames in tiles, and a change counts only when motion cannot explain it: shapes
         are matched under the area's measured displacement (phase correlation) and a local search, and an edge entry is motion. It
         reports VANISH, POP and BLIP, with canaries from real frames. On the old frames it caught the phone at 315 → 316.
         - Its false alarms are designed fast motion: slides at peak speed, repeating patterns (month ticks, a row of identical
           phones) and the question's tracking text. Each one was looked at and is listed in `scratchpad/popscan_ok.json` with its
           reason. Excused findings are printed every run, and a stale excuse is reported.
         - **A VANISH can never be excused.** Run it with `flash.py` after every full `--keep` sweep;
           `scratchpad/popview.py <frame>` shows a finding as a strip.
       - **The phone (`phone.tsx`) is the real handset in 3-D:** the front outline swept along the depth as ONE smooth convex body
         (no stepped copies) in polished graphite-blue metal, with a rounded edge (a highlight, a mid-band groove, a back seam). The
         keys stand proud on the right side's own sheared plane. The front has a chrome band, black glass, a black border, the
         display, the island with its lens, one glass sheen and a contact shadow. Every phone in the film uses it.
       - **"the 8 billion text should also be anchored to the phone"** (same day): $8 BILLION and SPACEX left their R 0.8 plane for
         the phone's layer. The hook is now ONE layer, with no depth planes (STYLE §9.6).
     - **★ Timur, 2026-10-12: "Be a little more creative with the visuals, for example in the partly from space scene add a satellite
       on one end of the line. Do such a thing for most scenes."** It is a standing rule in `Resources/visual-vocabulary.md` (the
       2026-10-12 section) and STYLE §10.2. It overrides the NEVER list for the object the sentence names. Seven scenes got one,
       each acting on its own words and none repeated:
       - **whatE:** a Starlink satellite (chassis and two solar wings) glides in from the left and settles; the dashed arc and its dot
         leave from under it.
       - **whatB:** the glass block became an office building (banded upper floors, a windowed side, a roof plant box, a glass
         lobby), with three signal arcs coming in through its wall to the phone before its bars light.
       - **hookC:** a rosette seal with ribbon tails pressed onto the licence between the two rows' flips. A mast was rejected
         because its waves would repeat whatB's arcs.
       - **whatD:** a gavel on its sound block under DOJ CONDITION, raised, striking on "condition" (an accelerating fall, then rest).
       - **teachA:** a SIM card under END 2027 ("a phone plan of its own").
       - **teachB:** four chips dropped onto a stack on the EXPECTED side ("a bet"), each with a solo coin cue.
       - **honestC:** a pen gliding in on "sign off" and resting beside PENDING on the FCC's line.
       - Every new action has its cue in the score (a swoosh for the glides, a sub for the seal and the gavel, flick, coin).
     - **★ Timur, same day: "at 28 seconds, the scene should start with just the phone and then sort of zoom out and move up slowly to
       get the satellite visible. Also, the satellite should be bigger and detailed."**
       - whatE lands on the phone alone (bigger, centred). A new travel, **whatE2**, pulls the camera back and up over 56 f (z −0.15,
         y −330) on "a phone network it plans…". 56 f is the house's longest travel (stylecheck CAMERA refused 64).
       - **z −0.25 broke the next hand-over** (whatE2 → whatF: 8 f, then 10). Two reasons:
         - At 1.25× its rest distance the place sat exactly where `farFade` starts.
         - The next slide is scaled by the outgoing place's distance (`slideK`), so the incoming drop travelled 15% further.
         - The fix: z −0.15 and a per-place `slideK: 1` on whatF. The outgoing still crosses 887 px, leaving x ≈ 721 for −166. Now
           19 f.
       - **A camera move that zooms a place out changes the NEXT slide's scale:** check that hand-over every time.
     - **★ Timur, same day: "the visuals are still a little bit plain, like for example the phone screen doesn't have anything on it in
       the satellite scene. Find something relevant and add it. Apply this to other similar scenes"** (STYLE changelog, 6.8a/10.2). The
       content lives in `src/sx/screens.tsx` and goes in through phone.tsx's `children`. Each piece is the phone's own UI for its
       sentence, every state change cross-fades, and the text is object print:
       - **whatE:** SEARCHING, its radio arcs lighting in turn (a sine wave, no switching), then CONNECTED as the signal lands, and a
         message bubble rising in, VIA SATELLITE.
       - **whatB:** NO SERVICE, then CALL CONNECTED over a counting timer, with the handset button lit (Lucide's "phone" outline,
         filled; my own drawing read as headphones).
       - **whatC:** each phone shows 800 MHz, landing with its check, dim on the phone without one.
       - **teachC–D:** each network slab carries a cell-mast emblem in deep blue (white was faint on the slabs' pale tops). Starlink's
         dashed slab carries an orbit and its satellite. **Superseded the same day, below.**
     - **★ Timur, same day: "try to be more visual, like with the 3 companies bar scene, instead of bars just add those signal towers
       themselves with the company's logo on or above them"** (STYLE changelog, 10.2).
       - **The slabs are now three cell towers:** a concrete footing, braced steel legs over a lighter back face (the oblique), a
         platform, antenna panels, a microwave dish and a beacon mast. Their signal arcs breathe on "networks", and each company's
         mark sits above its tower in navy (simple-icons, never brand colours).
       - **They build from the ground up through a FEATHERED mask (80 px soft):** a hard clip moving ~57 px a frame showed the
         platform's whole row in one frame (popscan f1480). Each mark waits until its own tower is ≥ 80% built.
       - **The fourth is Starlink:** a dashed, see-through satellite and its beam to the ground, sliding in. The towers lean back on
         "overnight" as the slabs did.
       - **The marks:** `public/brand/{att,verizon,tmobile}.svg`, copied from simple-icons 13.21.0 in Aperture Demos/Video 1's
         node_modules (no download). `scratchpad/mkcarriers.mjs` writes them to `src/sx/carrierlogos.ts`, a separate module because
         parts.tsx (Logo/BRAND) is a canonical ENGINE file.
       - The drop bars (whatF) carry the same marks over their names.
     - **★ Timur, same day: "54:28 - 58:17 the scene needs changing, blue box looks awful needs some sort of new creative visual"** (teachE,
       STYLE changelog 10.2). The deep blue panel became two real things:
       - **a swing PRICE TAG:** a pointed tag with an eyelet and a loose string loop, the three carriers' marks printed on it, its
         markdown counting up in loss red (−$57B), and VALUE LOST ON OCT 9 under it;
       - **a mechanical tally COUNTER under it:** six drums all at 0, their windows lighting in turn through "switched", under
         CUSTOMERS SWITCHED.
       - KIND stays `counter`. A string running up to nowhere read as unfinished, so it hangs from the eyelet in a loop.
     - **★ Timur, same day: "59 sec replace verizon ceo with a real picture and change up the scene to make the quote box look better with
       a new font. I put his pic in public"** (STYLE changelog 5.2/6.8a).
       - `public/face.jpg` was cut out with `shared/tools/cutout.py` (u2net_human_seg, cached, no download; one person in the
         frame) and cropped to `public/schulman_bust.png`.
       - Each card now has a round portrait on its top edge (Remotion `<Img>`), the NAME in Anton (data.ts QUOTES `name`), the role,
         and the words in Instrument Serif italic (ACCENT; raw size, so `data-print`) in sentence case.
       - AT&T's card showed the AT&T mark until Timur supplied `public/john stankey.jpg` the same day. It was cut out the same way
         (`stankey_cutout.png`, one person in the frame) and cropped to `stankey_bust.png`, framed so his head reads the same size as
         Schulman's in the disc (equal weight, §10.3). The source is only 618 × 412, which is enough for the 192-px portrait.
     - **RENDERED 2026-10-12 ("render")** single-tab: `out/spacex_vs_carriers.mp4`, 79.66 s, 24.2 MB, h264 1080×1920 at 30 fps plus
       AAC 48 kHz stereo. The guard was clear (10 divergences, all cleared by the take).
       - **Audio:** peak −3.9 dB, mean −22.5. Every 10-s window sits at −22.1 to −23.2, and the tail after the voice is −28.4 dB,
         bed only.
       - **28 MP4 frames against fresh stills:** worst 48-px tile 7.1 levels, none over 12.
       - **`flash.py` and `popscan.py` were run on the MP4's own decoded frames** (both now take a frames-folder argument), and
         both are CLEAN. Three reviewed slides landed 2 f later in the MP4, so their `popscan_ok.json` entries now cover both.
       - It is served on 4409 (srv.us forward 16, `tunnel4409.ps1`). serve.mjs's page title still said Video 8: a clone
         carryover, now fixed.
     - **★ Timur, 2026-10-12, after that render: "I forgot to change the song, use DAPHNI - Poly".** The bed is now Daphni, "Poly"
       (`public/music_daphni_poly.mp3`, copied from Video 3's public/). It has no drop, so it plays from its top (DROP_SRC null)
       in one regime.
       - **Mixed from the rendered stems:** 3.3–3.8 dB under the voice in every 10-s window and the tail (worst 0.3 dB off its
         target). The full mix peaks at −3.6 dB, mean −22.4, and the tail after the voice is −28.9 dB, bed only.
       - LIKE ME's envelope and bed are archived (`scratchpad/bedenv.likeme.json`, `out/archive/bed.likeme.mp3`).
       - **RE-RENDERED with Poly ("re render", same night)**, single-tab: `out/spacex_vs_carriers.mp4`, 79.66 s, 24.2 MB, guard
         clear. The LIKE ME master is archived as `out/archive/spacex_vs_carriers_likeme.mp4`.
         - Audio: peak −3.7 dB, mean −22.4, windows −21.8 to −23.4, and the tail after the voice is −28.8 dB. It correlates with
           the Poly mix probe at r 0.989, lagged by exactly Remotion's 2048-sample AAC delay.
         - Picture: 28 frames against fresh stills, worst tile 7.0. `flash.py` and `popscan.py` are CLEAN on the MP4's own frames.
         - ⚠ The render died TWICE (at 20% and 10%) when the session restarted, along with the Studio, the hosts and the tunnels,
           all of them `Start-Process` children. It finished only when launched through WMI (root CLAUDE.md, Handback).
       - ⚠ **Flagged to Timur:** the quote is Dan Schulman's (Verizon CEO since Oct 2025). The photo must be of him: the card prints
         his name beside it, and a photo of anyone else would misattribute the quote.
       - The move lives in ONE place: `starlink.tsx` `REVEAL`, which Video.tsx reads.
       - **The satellite can't drop in from above:** it would cross the caption band (STYLE §5.4). It enters from the LEFT edge at its
         own height, under the band. Its screen path is set, and its WORLD position is solved from the camera's own move every frame
         (zoomFrac/zoomT, ORIGIN 540/960), so the two land together. Measured on the render, it settles at x ≈ 372, y ≈ 430.
       - It is ~510 px at rest and detailed: a box chassis with a 4 × 2 phased array, a laser-link turret and a star tracker on top,
         a thruster, an emitter dome underneath, truss booms, and two-panel wings with hinges. The arc draws from its dome once it has
         landed and reaches the phone on "space". It mounts only from the reveal's first frame, while it is still beyond the left edge:
         the push's arrival draws this layer small, and that would have pulled it into view early.
       - PLANNED moved to 34 px under the phone. At + 60 it ended 8 px above the watermark.
       - **Clone carryover:** `closeups.py` still listed Video 7's objects. `scratchpad/closeplan.mjs` now derives each place's
         rest frame and crop from `probe_frames.json`, and closeups.py refuses without it.
       - Flagged, not changed:
         - the drop bars and the slabs are both rows of three carrier solids on white (both are in the brief);
         - the bet chart's heights are a diagram, not data;
         - $8 BILLION's extrusion and blurred shadow are in the brief, but go against "type is flat" and "plain white Anton";
         - the kit's `Turn` can round its yaw to 0.00° (the V33 one-frame snap), which is an ENGINE change.
   - **Video 10** is `Videos/Video 10 — Same Payment Smaller House/` (Studio 3410, serve 4410), started 2026-10-13, cloned from Video 9
     (module `src/mtg/`, composition `SameBudgetSmallerHouse`). The brief: mortgage rates at 7.40% (PMMS, Oct 8, 2026), the highest
     since Nov 2023, and what that does to a fixed $2,500 monthly payment ($404K → $361K of loan). HARD 80-s cap; a mandatory four-plane
     hook; and **★★ THE DEMO ANCHOR**, a style reset (top of this file; `Resources/visual-vocabulary.md`).
     - **The script went back first** (one research agent; every claim confirmed at primary source: PMMS 7.40 / 7.28 / 6.30, the last
       higher reading 7.44 on Nov 16, 2023, a streak of exactly seven weekly rises, the Sept 16 FOMC hike, the first since Jul 2023).
       Seven relative-time lines were re-dated and armed in the guard (all low); `VO_SCRIPT.txt` was sent before the build.
     - **Built in the demo's world:** the navy field and one soft spotlight, glossy satin symbolic solids (`src/mtg/house.tsx`: the
       recurring HOUSE; `glossy.tsx`: arrow, coin, price tag, fluted column, card), one centred hero, objects that build in place.
       The house is the brief's one recurring spine and looks different each time: centred and shrinking in the hook (k 0.3), large and
       turned with a price tag in the teach (k 0.6), small and square-on under the sentence (k 0.18).
     - **The hook in four planes** (`places/hook.tsx`, registry `planes`): a glossy RATE DIAL behind like a moon (R 1.5, defocused as
       the brief asks; its hub hidden behind the gable so it rises over the roof; 6/7/8% clear of the roof's depth and the chimney),
       the house on a reflective platform (MID), 7.40% extruded in front (R 0.8), a defocused up-arrow nearest (R 0.55). The needle
       sweeps 6.30 → 7.40 on "rates… highest"; a travel (hookB) eases down and in as 7.40% defocuses away and $2,500 A MONTH lands; the
       house shrinks to 0.894 (the loan's ratio) with its dashed old outline, and −$43K lands on "forty thousand". The exit DIVES INTO
       THE LIT WINDOW (aim and tilt derived from the window as the shrink leaves it) through Video 8's LENS BLOOM, peaking in the pause
       and receding onto the Oct 8 bar's foot. The hook ends 17 f after line two (the brief: ≤ 0.6 s).
     - **⚠ −$43K does not fit "in the gap":** a 10.6% shrink leaves a ~50-px strip. It sits just over the old roof's peak, in the
       dial's face, left of the needle (flagged).
     - **ONE light frame** (the Fed's portico, honestA). That broke STYLE §4.1's 1-in-3 cadence, so §4.1 and stylecheck WHITE now judge
       Video 10 on by the demo anchor: exactly one white run (canaries for none, one and two). Videos 1–9 keep the old rule (Video 9
       re-checked CLEAN).
     - **Two bar scenes** (the rates in WHAT, the loans in TEACH) are both the brief's: each KIND line carries `style-exempt:` with the
       brief's words. ⚠ The KINDS check reads files ALPHABETICALLY, so the marker must be on the file it reaches second; it is on both.
     - **Two sentence beats** (`places/words.tsx`, Video 8's tracking text in the world, chips stepping aside via `TEXT_ON`, held to
       the end of the chip on screen so no chip is cut mid-show): "Same budget. / Smaller / house." over the small house, and
       "Your / own rate" over a card and a coin that LIGHT on "credit" and "down payment". Neither is text-only (the 2026-10-09
       withdrawal): each shares its place with its sentence's object.
     - ⚠ A regex edit through a shell heredoc ate a backslash again (`/^Video (\d+)/` became `/^Video (d+)/` in stylecheck.mjs; this very note lost its backslash the same way and was re-typed through Edit): the WHITE
       gate silently fell back to the old rule. Fixed through Edit, and the gate now refuses if it cannot read a "Video N" number.
     - **Timur's notes on the first Studio pass (2026-10-13), each recorded the moment it was given:**
       - **"make sure the house properly sits on the circular surface in the hook scene"**, then **"same with the visual at 21 seconds, and
         fix the house up there too"**. The platform was a flat ellipse under the front face, while the house's depth recedes up-right,
         so the back of every house hung past the rim. Each platform is now a circle on the house's OWN ground (`house.tsx` floorOf: a
         sheared ellipse in the oblique, centred under the whole footprint, radius checked against the footprint's half-diagonal), with a
         contact shadow; the hook's reflection is the gable front's only. The 21 s house was turned 0.6 and read as a barn: now 0.45, 540
         wide, centred with its depth. The class reached all three houses (hook, teachA, teachD). STYLE.md changelog, 6.3 / 10.2.
         ⚠ Draw such a floor as a PATH: a sheared `<circle>` is boxed by the probe as its unsheared square (1,300 px wide), and CROSS fired.
       - **"in general, the visuals should be more detailed, like in 100bps videos" — "I mean the 3d visuals, not the charts or graphs"**
         (STYLE.md changelog 6.8a / 10.2; visual-vocabulary.md DEMO ANCHOR). The house gained foundation, siding, trim, shingle courses,
         gutter and downspout, shutters, a framed sill, a panelled door with its step and lamp, a capped chimney; the coins a raised rim,
         reeding and a bead ring; the arrows bevelled faces; the card chip contacts, contactless mark and embossing; the portico dentils and
         an architrave. Charts were left clean.
       - **"find a better visual for the scene at 45 seconds"** (honestB, "…They follow long-term bond yields."): the two plain arrows
         became a coupled pair on a rail — BOND YIELDS leads, MORTGAGE RATES is pulled after it.
       - **"replace the arrow at 55 seconds with a better visual too"** (honestD, "And rates can fall as quickly as they rose."): the turning
         arrow became a glossy ball in a half-pipe, rolling from the high side down through the bottom (fastest) and up the other side
         to the same height — down as quick as up, and no lean either way (§5). STYLE changelog 10.2: a plain arrow is never a scene's hero.
     - **The real take landed the same night** ("I also put the VO in public"; Timur: "use the same song"). ElevenLabs "Jon – Calm
       Presence", read from the CORRECTED script: 100% of its words in order, the guard 0 of 7 (every re-dated line said as corrected).
       67.9 s raw → 60.5 s trimmed; the film runs 64.1 s, inside the 80-s cap. Whisper split THOUSANDS ("$40 | ,000") as well as
       decimals, and wrote "30 year" unhyphenated; the read ran "Same budget, smaller house." and "So be honest, would you…" on as one
       sentence each — the generator restores the script's stops (the words and times stay the take's). 20 word starts moved to their
       measured onsets. On the slower read the loan bars held 8.6 s, so a travel (teachC2, down and in toward the lower bar on "At 7.4…")
       splits them; the coin stack's first coin sat 3 f from $2,500's sub and goes silent.
       The bed is Daphni "Poly" (the previous video's song, as asked): every 10-s window and the tail at 3.5 dB under the voice within
       0.2 dB. Full mix −22.7 dB mean, −4.3 dB peak; SFX peak 17.5 dB under the voice's; after the voice, bed only at −28.8 dB.
       ⚠ The pop scan's VANISH at 1327 was a STROBE: the portico's dentils (one every 28 px) moved ~2 periods a frame at the slide's
       peak speed. Coarsened to one every 50 px. A repeat finer than a slide's per-frame step strobes, whatever STYLE §6.9a's 20 px.
     - **⚠ A NEAR-MISS RENDER (2026-10-13).** `render.mjs --check` — a flag this script did not have — was read as the concurrency
       (NaN), passed the guard on the clear take and began a master render; it died at 0% (NaN broke the pool), and no file was written.
       The script now fails closed on unknown flags and bad concurrency, and `--check` runs the guards only (root CLAUDE.md, Guards).
       ⚠ The renderer's own port finder also failed ("Tried 10 times to find a free port"): a browser connection's SOURCE port held
       0.0.0.0:3000 and Remotion kept choosing it. `RPORT=<port>` pins the server's port in every render tool.
     - **What the every-frame sweep and the pixel scans found (2026-10-13), and the fixes:**
       - **`<defs>` and a clipped reflection are DOM geometry.** The hook house's platform reflection (the house mirrored, clipped to
         the disc, masked) and its clip ellipse and mask rect were measured whole: they "crossed" 7.40% and $2,500. Both are
         `data-probe-skip` now (Video 2's lesson, again).
       - **A coin's rim path closed with a straight line ACROSS its face**: hidden under the face, read as a stroke through the "$".
         It now closes along the face's front arc (`glossy.tsx` Coin); coins lying under another carry `under` (face not measured).
       - **A slide's overlap is set by the incoming place's LEFTMOST item and the outgoing's RIGHTMOST** (slideR), and SETTLE crosses
         the frame's middle at ~60 px/f. Modelled on SETTLE, the model matched the sweep exactly (11 f, 13 f), and it set the layout:
         the loan bars' zero line at x 80 (names 22 px right of it), the coin stack at 570 → 17 f.
       - **A bar grown on OUT stands ~15% tall at full strength on its first frame: a POP** (popscan, the loan bars at 952). Grows are
         INOUT now, and things that fade in fade over TIME (8–10 f), never over an OUT progress (the swing tag and the top coin popped
         in at 36–45% opacity).
       - **popscan's canaries were Video 9's frame picks.** Its moving block came from a fixed spot that was flat navy in this film (a
         featureless block cannot be tracked as it slides, so the slide canary fired), and its ground frame was the teachA house (an
         opaque block uncovered real detail each frame). The canaries now take the most TEXTURED patch and the QUIETEST ground strip
         from frames across the film, so they hold for any film. The question's fast lift is the one reviewed exception
         (`popscan_ok.json`).
       - Final state: stylecheck CLEAN (13 places, longest 6.2 s; one light frame), every-frame sweep CLEAN (every hand-over on the
         rule), violations CLEAN, flash CLEAN (worst 19.1), popscan CLEAN (3 reviewed), every camera whoosh within ±3 f, sfxsheet
         clean, guard proven. Studio 3410 via WMI, srv.us forward 17 (`tunnel3410.ps1`).
     - **Rendered with Poly on Timur's word ("render", 2026-10-13), then the song changed.** The single-tab master (launched through
       WMI with `RPORT`) finished at 64.13 s, 19.4 MB, h264 + AAC, guard 0 of 7. Before it was verified Timur wrote **"nevermind, stop it
       and change the song to everything in its right place"**; it had already finished, so it is archived unverified as
       `out/archive/same_budget_smaller_house.poly.mp4` and the master path is free.
       - **The bed is now Radiohead, "Everything In Its Right Place" (Instrumental)**, `public/music_radiohead.mp3`, copied from Video
         5's public/ (the same file as Videos 4–5, md5 b10b3791…). It holds −16.1 to −16.6 dB over the film's length, with no intro and
         no drop, so it plays from its top (`DROP_SRC` null). STYLE §11.3.
       - **The mix, from freshly rendered stems:** one controller pass put every 10-s window and the tail at 3.4–3.6 dB under the
         speech-gated voice (worst 0.1 dB off). Full mix −22.7 dB mean, −4.0 dB peak; after the voice, the bed alone at −27.4 dB.
       - Poly's envelope and baked bed are archived (`scratchpad/bedenv.poly.json`, `out/archive/bed.poly.mp3`);
         `music_daphni_poly.mp3` stays in public/, unmounted. ⚠ Commercial (Radiohead): flag the client's rights.
     - **RENDERED with Radiohead ("now render", 2026-10-13)**, single-tab through WMI with `RPORT`: `out/same_budget_smaller_house.mp4`,
       64.13 s, 19.4 MB, h264 1080×1920 at 30 fps plus AAC 48 kHz stereo; guard 0 of 7. Verified on the file:
       - **Audio:** −22.7 dB mean, −4.1 dB peak; 10-s windows −22.3 to −22.8 (the last, with the outro, −25.2); after the voice the
         bed alone at −27.4 dB. It correlates with the Radiohead mix probe at r 0.966, lagged by exactly Remotion's 2048-sample AAC
         delay (42.7 ms), and with Poly's bed at 0.018 (session scratchpad `whichbed.py`).
       - **Picture:** 28 MP4 frames against fresh stills, worst 48-px tile 3.5 levels (limit 18). `flash.py` (worst 19.1) and
         `popscan.py` (the 3 reviewed question-lift BLIPs) are CLEAN on the MP4's own decoded frames.
       - **Served** on 4410 through srv.us forward 18 (`tunnel4410.ps1`, a reconnect loop); a full download through the tunnel matched
         the file byte for byte, and range requests answer 206.
   - **Video 11** is `Videos/Video 11 — JPMorgan Buyback Pause/` (Studio 3411, serve 4411), started 2026-10-14, cloned from Video 10
     (module `src/jpm/`, composition `JPMorganBuybackPause`; the clone script is the session's `clone11.mjs`: no node_modules, out/, take
     or mix state, Video 10's places left behind). The brief: "JPMorgan's $50 Billion, Barely Touched" — the Q3 2026 results (Oct 13):
     a $50B buyback plan, ~$1.06B used in its first quarter. HARD 80-s cap; the brief's ★ HOOK SCENE mandatory; the DEMO ANCHOR again.
     - **The script went back first** (two research agents, JPMorgan's 8-K of Oct 13 — exhibits 99.1 release and 99.2 supplement — and
       its June 24 release): every figure in the brief held. Five lines corrected and armed in the guard before the take (all low):
       - "gave itself fifty billion dollars" → "gave itself PERMISSION to buy back fifty billion dollars": the program is an
         authorization "of up to $50 billion", no money set aside;
       - "Last quarter" → "Three months in"; "is still unused" → "At the end of September, … was still unused" (relative time, §4);
       - "A buyback is HOW a company hands cash back" → "one way" (dividends are the other);
       - "BUT its CEO … flagged" → "Its CEO … flagged": "But" set the risks against JPMorgan's stated reason (§5, the brief's own
         equal-weight rule).
       - ★ The supplement's line is "Aggregate repurchases of common stock" (not "common stock repurchased"); the release's $664M is the
         NET figure (1,057 − 393 of employee issuances). The film uses GROSS throughout; the $15.8B "excluding a significant item" adds
         back $658M PRE-tax ($498M after tax) and is not used.
     - **The build, in the demo's world** (`src/jpm/block.tsx`: the GLOSSY BLOCK — one billion dollars — is the film's unit):
       - **hookA/hookB** (`places/wall.tsx`, KIND grid, ONE file for both framings of the spine): the logo embossed behind (R 1.5,
         defocused as asked), the wall of 50 blocks lighting row by row bottom to top, $50 BILLION extruded in front (R 0.8), a
         defocused block nearest (R 0.55); on "Three months in" one block slides out printing $1.06B / JUL–SEP and the 49 dim; the
         camera dives into it through the lens bloom onto the plinth.
       - ⚠ **The bloom grows for 41 f before its peak on the cut**, so anything that happens in the last ~1 s of the hook's line is
         swallowed by light. The block's slide and print were moved to the START of line two ("Three months in"), where they read for
         ~1 s before the swell. Time a hook's payoff against the bloom's onset, not against the cut.
       - whatA a plinth carrying the logo, $50B, APPROVED JUNE 24 · whatB/whatB2 five quarterly bars on one $0 axis (Q3 2026 barely
         off the floor, $1.06B; the travel up to $8.3B) · whatC a short WIDE coin stack, $15.3B, PROFIT (wide and low, not Video 10's
         tall stack) · teachA/teachA2 a glossy disc of ten slices: they part, the front share lights 10%, the back slice leaves along its
         radius, the nine widen, 11% · teachB four blocks glide on a rail and ease to a stop, a magnifying glass settles over one, "investors
         ask / why." · answerA BUSINESS & CLIENTS lowers onto BUYBACKS · answerB WHITE (the one light frame) arrow, bar, dial · honestA a
         shelf takes three weights and holds, "may be / manageable." · honestB the wall again, straight on and closer, the open slot.
       - The brief's two "text-only" beats are built the house way: each shares its place with its object (words.tsx).
       - The bed is Radiohead, "Everything In Its Right Place" (Video 10's last song, the standing rule); HAS_VO/MUSIC/SFX off until the
         take lands (the score plays in the Studio as a preview).
     - **What the sweeps and the close-ups found (2026-10-14), and the fixes:**
       - **A block that comes FORWARD out of a wall:** the wall's blocks behind it read as LINEs through its print (the probe has no
         depth). Only the blocks it really covers go under `data-probe-skip`, and only while it is out (`wall.tsx` covered()).
       - **Print on a pie slice rides WITH the slice** (the parting moved the slice, not its 10%), sits low in the wedge where it is
         widest, and a 10% → 11% change is IN SEQUENCE (out, then in): overlapped, the two read as text on text.
       - **A rail nearly the frame's width cannot leave on a 1,020-px slide** (VANISH as it unmounted): the next slide's `slideK` 1.15.
         The same for the wall before the question: `slideK` 1.2, and the slide starts 32 f before the first word (gap 5 f).
       - **A figure wider than its bar touches the bar beside it** ($1.06B over the short Q3 2026 bar): the last gap is wider.
       - **GlossyArrow's five stepped copies show as a sawtooth at large sizes** (the light frame's 370-px arrow): its extrusion is now
         drawn in steps of ≤ 2 px (`glossy.tsx`). **A magnifying glass shows the scene under it, magnified** (the rail as well as the
         block) — a block floating in dark glass read wrong; the view through the glass is `data-probe-skip` (the probe cannot see the
         glass's clip and measured the magnified rail at its full width).
       - The weights' clicks piled on the beat's flicks (sfxsheet PILE): they seat before the beat's first word.
     - **★★ Timur's notes on the first Studio pass (2026-10-14): "some of the scenes are too visually simple, like the coin scene. I need
       more complex but good and relevant visuals. Also, I want you to fix the fact that the jpmorgan text in the first scene isn't
       visible, and be creative about the way it blends with the visual."** Recorded in visual-vocabulary.md (DEMO ANCHOR: no scene is
       "one plain object and a number") and STYLE.md's changelog (6.8a/10.2, 10.1). Treated as a CLASS — every scene that was one plain
       object and a number was rebuilt as a relevant composition (the charts stayed clean):
       - **The logo** was a dim, defocused shape BEHIND the wall, half hidden by its top row. It is now ENGRAVED in a glossy lintel over
         the wall — the vault's nameplate — sharp, its recess deep blue with a lit lower lip; the bottom-to-top ripple runs up into it and
         a band of light sweeps across the letters. The wall returns with the same lintel in the honest part. The background plane went
         (three planes remain: wall, $50 BILLION, the near block).
       - **whatA** a plain slab under $50B → the bank's VAULT DOOR in its wall: bevelled ring with rivets, eight bolts, two hinges, a
         three-spoke wheel on a raised hub, the logo on a nameplate; on "approved" the wheel turns, the bolts draw back, light leaks
         round the seam (`places/vault.tsx`).
       - **whatC** (the scene he named) a short stack → a coin HOARD on a glossy floor: three stacks build, two loose coins, a large coin
         rolls in and stands on its edge (its "$" turns as it rolls; its reflection in the floor).
       - **teachA** the plain pie → the disc on a polished platter, a banded BUNDLE OF CASH settling onto every slice on "hands spare
         cash back" (each rides with its slice; the leaving slice takes its cash with it).
       - **answerA** two slabs → a CASCADE of two trays: the billion-blocks fill BUSINESS & CLIENTS first, and only then one falls past it
         into BUYBACKS — the hierarchy as what fills first.
       - **answerB** three bare objects → three STATIONS on glossy pedestals: an up-arrow with a price tag hanging from it, a house
         before stepping bars (homes and stocks), a dial whose needle climbs a lit arc.
       - **honestA** a shelf and cubes → a sturdy bench (beam, legs on feet, cross-brace, bolts) taking three glossy WEIGHTS with ring
         handles.
       - **"remember to use 100bps sfx in the video where they apply"** (Timur, same day; STYLE §11.0): the score was re-cut to 100bps'
         family-per-job doctrine — chain under the bars climbing, the tray drops and the risk bars; datashort as the stake re-reckons
         10% → 11%; swoosh for the coin rolling in and the cash arriving; pings only on numbers arriving ($8.3B, the 10% stake); a tick
         on "one quarter"; clicks only as latches (the vault's bolts, the disc's last slice); a sub as the bench's load is seated.
     - **The real take landed the same evening** ("I put the VO in public"). ElevenLabs "Jon – Calm Presence", read from the CORRECTED
       script: 100% of its words in order, the guard 0 of 5. 73.1 s raw → 66.1 s trimmed; the film runs ~69.7 s, inside the 80-s cap.
       - Whisper wrote "J | .P. | Morgan" again (three tokens: merged in the generator), and split the close wrongly ("So be honest, is
         the biggest bank… something? Or is this nothing?") — the script's stops are restored: "So be honest." and ONE 13-word question.
       - On the slower read the light frame held 7.6 s: a travel (answerB2, down and in on "high asset prices") splits it, still the one
         white run.
       - The bed is Radiohead (Video 10's last song): every 10-s window and the tail 3.3–3.8 dB under the speech-gated voice (worst
         0.3 dB off). Full mix −22.6 dB mean, −3.5 dB peak; after the voice, the bed alone at −30.2 dB.
       - SFX levelled against Video 10 family by family (`sfxlevels.py`): the context swooshes sat ~8 dB under Video 10's and the soft
         whooshes ~4 dB; raised to within 1–3 dB. ⚠ `sfxlevels.py` reads `out/sfx_cues.json`: re-run `sfxsheet.mjs --json` after a take
         re-times the film, or it measures silence where the cues used to be (it read −180 dB for most families until it was).
       - ⚠ Close-up lessons: a cash bundle under ~90 px wide read as grey bricks (now pale, banded, two high); feet plates wider than their
         leg AND offset forward read as skis (now centred under the leg); a cross-brace between two legs is drawn BEHIND them; a rolling
         coin's "$" crossing the stacks it passes reads as a LINE (only what it really covers goes under `data-probe-skip`).
     - **★★ Timur's notes of 2026-10-15, built the same session** (every rule is in STYLE.md §16; the body is §8.2/§8.7):
       - **The hook builds itself, block by block, in a random order** (`wall.tsx` buysOf: a FIXED seed, so every render is the same):
         14 blocks already in place on frame 0, the other 36 flying in one at a time from their own side, height and tilt, the last
         seating on "fifty". It first slid in row by row from alternate sides ("make an animation of its stock literally moving into
         place from the left and right sides" → "the buying back should happen individually to the blocks, and it should be more
         randomized"). The opening push starts from twice the distance (ARRIVE z −0.5 over 30 f).
       - **"$1.06B" prints from the first quarter of the block's slide**, not as it arrives ("should appear sooner").
       - **The camera — intensity, not speed.** "Use 100bps speed and camera movement amounts" was first built as 32–36 f hand-overs on
         the kit's new `FAST` curve with chains of short keys; Timur: "too jittery … I mainly meant the intensity, not the speed or
         consistency". Now: the Bankers durations on SETTLE, an 8% depth arc on every slide, Turns −6° → +4.5°, close zooms, and one or
         two long FOLLOW keys per place ("the camera actually follows the line"; "in the coin scene, the camera should follow the coin
         into the scene"). The caption camera's pull on "$1 billion" went (it reversed against the bars' follow). stylecheck: CAMERA
         (Video 11 on) and the new STILL check, each canaried.
       - **The hook's zooms are anchored on the wall's top edge**: zoomed about the frame's centre, the lintel and its wordmark rose under
         the captions (stills 148–200). The dive's aim includes the hook key's offset.
       - **The coin follow**: the coin rolls in from the RIGHT (the camera's direction of travel) as the slide settles, and a key with an
         explicit `pan` carries the camera on with it; the hoard is laid out 80 px left (`profit.tsx` SX) so it ends centred.
       - **Smooth dark-blue metal**, not bright satin ("too bright and cartoony … smooth metallic … keep the blue", then "a bit too gray …
         a little more dark blue"): a tone map over the solids' colour literals (session scratchpad `metalmap3.mjs`: v2 inverted exactly,
         re-mapped at ~95% of the satin's saturation, mids darker) and a 4-stop chrome face on the block. **Paper money keeps the first
         build's finish** (`finish="paper"`: "keep the stacks that were on the pie chart the same, they were good").
       - **Text over the construction must separate from it**: the wall steps down 40% in light as $50 BILLION lands, a painted navy pool
         sits behind the figure, the lintel's wordmark is a BRIGHT INLAY (a deep-blue recess vanished into the darker steel), and the
         used block's print is white over a navy shadow ("like I said, the text in the hook scene isn't properly visible").
       - **The vault in real depth** (`places/vault.tsx`, the plane rig `src/jpm/rig.tsx` ported from Style 3 Video 38): wall plate,
         collar and bolts, hinge barrels, a 60-px door with its rim bolts, nameplate, dial and a four-spoke wheel; the wheel spins, the
         lock clicks, the door opens. It opened 72° first and "glitched" (a plane stack seen near edge-on shows its slices): it opens
         20° now ("only make it open a little"). Opening, not closing: the line is an approval.
       - **The pie in real depth** (`places/slices.tsx`): a flat disc in the rig at a 62° tilt, every height a plane of all ten wedges,
         painted bottom-up — the slices show their outer wall and cut faces as they part and the back one leaves ("make sure the pie
         slices at 29 seconds are 3d").
       - **The hook's exit 8 f later** ("make the transition out of the hook scene happen a little later"): the bloom's white now peaks as
         the new bed's drop lands on "America's…" (the FLARE assertion allows ≤ 10 f into the line).
       - **The bed is `public/711.mp3`** (Timur: "I put in a song in public use that"): its big drop (117.38 s) lands on the what
         section's first word; the hook rides the build. Mixed from the rendered stems: intro 8.0 dB under the voice, every 10-s window
         and the tail 3.3–3.7 dB under (within 0.2). The Radiohead state is archived (`bedenv.radiohead.json`, `out/archive/`).
       - **Then the bed's level, twice.** "The audio level of the song changes at the beat drop": the two-regime mix stepped the gain
         DOWN 5.8 dB at the hit, because 711's build rises into its drop. `DROP_HOLD` (bedsrc.mjs) now eases the gain from the build's
         level to the body's over the 2.5 s before the drop. Held flat at the body's gain, the build had fallen ~13 dB under the voice:
         "I can barely hear it". Now the build sits 6 dB under the voice and the body 3.0 (was 3.5), every window within 0.2 dB.
       - **What the first every-frame sweep of the new camera found, all from the camera's intensity**: Q3 2025 and $1.06B past the
         margins (a milder bars follow, the bars' Turn −5° → 3.5°), the lens's close framing reaching the trays on the slide
         (answerA slideK 1.15), INFLATION cut by the left edge (the dial's key zooms about its own height), "manageable." past the margin
         (the bench's second key eases back as it lands), the honest wall's lintel in the captions (its push anchored on the wall's top
         edge). The pop scan caught the hook's blocks entering at ~200 px a frame (now each starts just beyond the edge of the framing at
         its own start frame, on a smoothstep), the lintel's 1,500-px slide (now 1,060 px, in-out), and the vault's wheel spinning ¾ turn
         in 26 f (now ½ turn in 30 f). Then the bars were re-spaced (170 px apart, the last gap kept at 195 so $1.06B clears Q2 2026: a
         group 940 px wide had no room for any zoom) and the dial's key zooms 5% about x 650 (its stations' labels span the full width).
       - **★ A RENDER-ONLY GLITCH (after the first master, "the business and clients and buybacks text glitches at 41 seconds" — "the
         glitch only happens in the rendered version").** The tray labels faded out mid-crossfade in the MP4 only. Two causes, one class:
         the label's colour crossfaded white → navy through the face's own shade, and the face's gradient STOPS were recomputed every frame
         — a sequential render can keep a gradient's old stops (the stale-paint class of root CLAUDE.md, OffCamCelebs 028). Fixed as a
         class: no `<defs>` changes per frame any more — GlossyBlock and the trays draw a static dim finish and a static lit finish over
         it at opacity; labels keep ONE colour (white over a navy outline). `scratchpad/seqcheck.mjs <from> <to>` renders a range
         sequentially in one tab and compares it with fresh stills in 48-px tiles: CLEAN at 1150–1250 (worst 3.1). Run it on any range
         the user calls render-only. The song fades out slowly from the closing logo's entrance (66.3 s) to the last frame.
         **⚠ THAT FIX WAS WRONG: the glitch was still in the second master** (user: "in the render the initial glitch … is also present,
         fix it and revert the changes you made to the style of the text"; and "the dollar signs glitch at 21 seconds"). The label style
         was reverted (navy-on-lit ink crossfade, the lower tray's 0.8 blue). **The real cause: SVG text inside a `preserve-3d` Turn,
         under the place's depth-of-field blur** (`world.tsx`'s CSS filter on the layer). On the first blurred frame of the exit (f1253)
         the MP4 drew BUYBACKS ~75 px up, above its tray, and BUSINESS & CLIENTS not at all; the coin stacks' "$" marks vanished the same
         way (f677). The Studio's GPU compositor draws it right. The probe I ran first (seqcheck at 1150–1250) stopped three frames
         short of the exit, so it said CLEAN. **Fix: `kit.tsx` Turn is FLAT** (still yaws in perspective; every 3-D object already has its
         own rig in a flat wrapper) and its yaw never sits at 0.00°. ⚠ **Flat alone did NOT fix it**: the third master still had it.
         The mis-draw needs the tab to have drawn the place's EARLIER frames: a sequential run from f1246 was clean, one from f1200
         broke f1253, and a fresh browser per 60-frame chunk broke it too (so neither JPEG capture nor a long session is the cause).
         **The fix that held: the Turn's contents are a new DOM every frame (`key={f}` in `kit.tsx`)**, so every frame is drawn as a
         fresh still draws it. Proven on runs that reproduced it (1200–1258, 560–684). ★ A seqcheck has to START early enough to
         reproduce: begin it at the place's arrival, never a few frames before the bad one.
         ★ **Find a render-only glitch in the MP4 FIRST**: decode every frame around the time the user names and look for the one that
         changes (here the blur's first frame, 41.8 s), and run seqcheck over the place's whole window, hand-overs included.
       - **Final state (2026-10-15):** stylecheck CLEAN (CAMERA with arcs and keys; STILL longest 37 f); the every-frame sweep CLEAN
         (SCENES clean, every hand-over on the rule); violations CLEAN on settled frames; flash CLEAN (worst 18.9); popscan CLEAN (7
         reviewed); every camera whoosh within ±3 f; sfxsheet clean; full mix −22.4 dB mean, −4.0 dB peak; guard proven; not rendered.
   - **Video 12** is `Videos/Video 12 — Paycheck vs Prices/` (Studio 3412, serve 4412, srv.us forward 21 via the session's
     `tunnel3412.ps1`), started 2026-10-16, cloned from Video 11 (module `src/pay/`, composition `PaycheckVsPrices`). The brief:
     "Paychecks Went Up. They Buy Less." (CALENDAR ENGINE): BLS Real Earnings and CPI for September, both released Oct 14, 2026.
     HARD 80-s cap; the hook (RUNNING UP A DOWN ESCALATOR) mandatory; the DEMO ANCHOR and every STYLE §16 rule.
     - **The script went back first.** Five low corrections armed in the guard before the take (relative time: "over the past year",
       "a year ago", "last year", "right now"; and the FedWatch line's clause order). 193 words, ≈ 69 s of voice. ONE dataset: BLS Real
       Earnings + BLS CPI (Sept 2026) and CME FedWatch as reported Oct 14.
     - **The real-wage line is COMPUTED** from BLS's published levels (`data.ts` REAL_YOY, self-checked against them): real average
       hourly earnings, 12-month change, Oct 2024 → Sep 2026. **Oct 2025 has no CPI** (the shutdown), so its point is null and the line
       bridges it dashed. The BLS v1 API returns three years only: v2 POST for older values; bls.gov blocks curl (read in the browser).
     - **`src/pay/p3.tsx`: real-depth solids as SVG.** Corners projected through the rig, faces painted far to near with STATIC
       gradients plus a chrome-ramp overlay, culled by PROJECTED WINDING (`seen`): exact in perspective. The old orientation test
       blinked faces out near the frame's edges. Every 3-D object of the film is built on it, under `<svg key={f}>` (Video 11's
       render-only class).
     - **Sweep lessons:** faces skipped by default faked the hand-over gaps (now measured by default; `skip` only for faces print sits
       over, the probe having no depth); a textPath is measured by its whole diagonal box, so the escalator's rail print is
       `data-probe-skip`; anything of a place left off-screen at a slide's start is carried INTO view by the slide (the hook's walls
       and plate were cut back); things that appear in the air come out of DEPTH and fade up over their first frames (popscan); a floor
       is painted before what stands on it, always.
     - **SFX lessons:** a whoosh on a push peaks where the picture changes most, which is the INCOMING place fading up (~15 f after
       mid-dissolve) when it is bright (`PEAK_SHIFT`, measured by whooshsync); a repeating tick within 4 f of a ping, and a stop click
       at 97% of a ride that ends under an arrival's whoosh, are PILEs: the clicks go on the frame the thing comes to REST.
     - **The real take landed the same day** (ElevenLabs "Jon – Calm Presence", read from the CORRECTED script: 100% of its words in
       order, guard 0 of 5). 74.0 s raw → 67.8 s trimmed; the voice ends at 68.0 s.
       - **Whisper:** it heard "A raise smaller…" as "Arrays smaller…", which is split back with the generator refusing a stray
         "Arrays". It wrote "3 | .7 | %?" as THREE tokens, and the percent sign is joined too.
       - **Timing:** on the take the hook held 7.4 s, so the exit slide starts 16 f after the −0.7% label, not 30. SETTLE swells
         ~14 f in, so the payoff still reads ≥ 1 s first.
       - **★ The bed (Timur, 2026-10-16: "use the same song for now, but remind me to change it"):** 711.mp3 at one volume, a
         PLACEHOLDER. Remind him to change it in every handback until he names the song. Its drop (117.38 s) lands on "On"
         (MUSIC_FROM_S 110.75). At 0.146 the body sits 3.1 dB under the speech-gated voice, every 10-s window 2.9–3.4.
     - **★★ Timur, the same day: "the 3d style is definitely nice, especially near the beginning of the video, but you shouldn't overuse
       it … Pay and prices scene, gasoline scene, weekly pay scene and gas scene should all become 2d."** A standing rule now (STYLE
       §6.1a): 2-D by default, real 3-D only where the idea needs depth. The four scenes were rebuilt as house 2-D solids with the same
       parts, timings and exports: `src/pay/flat.tsx` (`FBox`, `FPrism`: Video 11's `Pillar` finishes in SVG, static gradients); the
       columns are Video 11's `Pillar` itself. The escalator, the reports, the plane, the balance, the grid and the averages stay 3-D.
     - **★ REVISION 2 (Timur, 2026-10-18; recorded in STYLE §16 the same day).** His notes, in film order:
       - hook: nothing on the handrail (the +3.7% PRICES print goes); remove the vertical white line and the see-through line beside it;
         the escalator FULLY 3-D, the plane under the steps closed, the camera-facing side covered with a designed side panel; the
         bundle's shape stays, its LABEL restyled to the house type;
       - reports (7 s): the CPI and REAL EARNINGS books and the white calendar block "don't look 3D" — lighting and shadows wrong;
         REAL EARNINGS too long: smaller and centred;
       - the whole film: every SFX cue synced to its motion; NO ping in the hook; a quiet escalator sound;
       - the pump (20 s, "the gas 3D object… looks blocky"): realistic and detailed, at past Bankers objects' level;
       - the plane (26 s): a better model, not blocky or "AI generated";
       - every 3-D object: lighting and shadows "look like unrendered 3D objects" — fixed in the kit, not left to the render;
       - 31 s (the balance): the top of the +3% box glitches; its lighting; 47 s (the grid): lighting;
       - 59 s (the gas can) and 63 s (the averages): more detail;
       - "The rest of the video is great."
       - **Built the same day:**
         - **The kit's light (`src/pay/p3.tsx`):** Lambert against one key (upper left, in front), a fill from the camera, a soft
           specular, shadow sides tinted BLUE (a grey shade read as dirt), `shade()`/`matBox()` for any base colour, the chrome sheen scaled
           by each face's turn to the lens, a static spotlight FALLOFF over every face, 0.7-px seam strokes, and `contactShadow()` (14
           faint rings: six read as stepped halos on the white stage). The old term kept every face within a step of mid-grey.
         - **The hook:** the escalator closed as a real machine (clad truss with chrome trim, panel joints and kick trim, its end
           face, outer decking, glass, and the handrail looping round a half-round NEWEL at the landing); no rail print; the start line's two
           marks gone; the label is an upright card on the bundle's band in the house type, which turns over to −0.7% REAL PAY.
         - **The objects:**
           - the reports: shaded pages with page lines, a taller calendar with rings so its 14 clears the second report, REAL EARNINGS
             at 34 px centred, and contact shadows. A falling report fades as ONE group: faded face by face, it showed through itself;
           - the plane: a loft (`xloft`) with nose, tail cone, window band, cheatline, windscreen, swept wings and winglets, turbofans on
             pylons, the tail, and the stand moved under the forward cabin (under the wing its post rose out of the near engine);
           - the pump and the gas can: rebuilt with `flat.tsx` `FSolid`/`rrect` (rounded, each facet shaded, catchlight bevel) and their
             real parts;
           - the balance: the strap always paints after the bundle it wraps (the 31-s glitch was a painter's-sort tie);
           - the grid: lit tiles keep their deep blue on the white stage;
           - the averages: shaded bundles, note seams, banknote faces on the top bundles, and contact shadows.
         - **SFX:** no hook ping (a flick on the card's turn); the escalator's running sound is `chain` at 0.11–0.15 in overlapping 84-f
           runs; teachA's whoosh shift removed (whooshsync).
         - **Checks:** stylecheck, the every-frame sweep, violations, flash, popscan, sfxsheet, whooshsync and guardtest are all CLEAN.
           Not rendered.
     - **★ REVISION 3 (Timur, 2026-10-18, the same evening; STYLE §16 rows of that date):**
       - the hook's +3% label card: floating, with a "shadow" behind it, appears abruptly, its flip glitched and ugly → print on a real
         surface, ink in, COUNT the change;
       - the escalator's sound: not the bicycle chain — a real, quiet escalator whir;
       - ~13 s: a sound with the bars is not synced;
       - 25 s: IN ONE MONTH does not fit its panel;
       - 30 s: the balance's block shows the strap's side through its white top; "maybe instead of a block, think of something more
         relevant and creative";
       - 711.mp3 stays for now ("I'll name the song later").
       - **Built the same evening:**
         - **The hook's figure is PRINTED on the bundle's currency strap** (a pale-blue paper strap, 150 wide), inked in as it counts
           +0.0 → +3.0% on "…went up", then counting DOWN through zero to −0.7% as the bundle is carried below where it began. Its ink
           turns to the house red past zero, and PAY cross-fades to REAL PAY. No card, no flip, no hit.
         - **The escalator's sound** is `public/sfx/escalator.wav`, synthesized by `scratchpad/mkescalator.py`: a motor hum whose pitch
           rises with the speed-up, the belt's whir, a comb clack per step at the treads' rate, made for the hook's speed-up window and
           length. Video.tsx refuses if either moves.
           - It plays on its OWN `<Audio>` in Video.tsx: the kit's SfxLayer is canonical (stylecheck ENGINE refused an edit to it).
           - Level from the rendered stems (`scratchpad/esclevel.py`): ~19 dB under the voice, ~7.5 under the hook's bed.
         - **13 s:** `chain.wav` is loud for its first ~18 f, dips 15 dB from f24 and swells again at f80, and one cue asked to span
           both columns (346–462) ran out at 90 f. So it swelled at 13.6 s between the climbs. Every repeating rattle now goes through
           `rattle()`: chainshort fitted to exactly its animation, with copies 24 f apart for longer runs. It also fixed the grid's, the
           week's and the averages', which ran 4–12 f past their file.
         - **25 s:** IN ONE MONTH at 28 px / 4 tracking, centred in its door panel.
         - **30 s:** the balance's bundle and strap replaced by a PAYCHECK: a pay envelope standing on the beam, its cheque standing up
           out of the top (on it, painted after it, never inside it), and +3.0% PAY in its address window.
         - **Tool:** violations.mjs V2 now judges two SVG texts by their INK QUADS (sheared print's boxes overlapped while the letters
           stood clear). It has a quiet canary and a firing twin, and with the branch sabotaged it refuses.
         - **Checks:** every check CLEAN; guard proven; not rendered.
     - **★ THE SONG (Timur, 2026-10-18: "use this song" — "Strings + 808 + Beat", from his Downloads):** the 711.mp3 placeholder is
       retired; the reminder stops.
       - **The file:** copied untouched to `public/strings808.mp3` (71.5 s, stereo, 44.1 kHz). It is constant-energy from its first bar,
         so it has no drop to land and plays from frame 0. It fades out on its own from 49 s and is silent by 64 s, while the voice runs
         to 68 s.
       - **Extended at his word** ("a crossfaded splice back to an earlier bar"): `scratchpad/extend808.py` → `public/strings808_ext.wav`.
         It cuts at the bar line 38.68 s and jumps back exactly 16 bars to 11.25 s, with a 40-ms equal-power crossfade and no level
         change. The seam's level is equal either side, and no sample step is sharper than the track's own.
         - ⚠ The tempo must come from the FULL-BAND spectral flux: the low band alone read 124 BPM, but it is 140 (bar 1.714 s). An
           un-smoothed flux scores every candidate 0.1–0.2; smoothed over 40 ms, the chosen seam scores rhythm 0.36 before and 0.58
           after.
       - **ONE volume, 12/97** (Remotion rounds to 1/97 steps; 11/97 measured 3.6). The body sits 2.8 dB under the speech-gated voice,
         every 10-s window 2.3–3.1 (`scratchpad/session/sep12.py`), fading from the closing logo. The full mix measures −22.3 dB mean,
         −3.5 dB peak.
       - **The escalator sound went back to 1.0** under this louder bed: 15 dB under the voice, 11 under the bed (`esclevel.py`).
     - **★ RENDERED 2026-10-18** (Timur: "render, always ensure that there aren't any glitches in the rendered version").
       - **The master:** `out/paycheck_vs_prices.mp4`, single tab via WMI (`scratchpad/session/render12.cmd`). 2137 f, 71.3 s, 25.5 MB,
         h264 1080×1920 at 30 fps, AAC 48 kHz stereo; −22.3 dB mean, −3.5 dB peak; the tail fades to silence.
       - **Glitch-checked on the file** (`scratchpad/session/mp4glitch.cmd`):
         - every frame decoded: the pop scan is CLEAN. Its one finding, f1674, was WEEKLY PAY's counter digit, pushed over the threshold
           by encoding (the MP4 matches the Studio frames to 0.6 levels), and is logged as a reviewed counter;
         - flash is CLEAN (worst 17.8, limit 25);
         - the MP4 against fresh stills, every 4th frame of the film, is CLEAN (worst tile 3.9, limit 10).
       - **Served** on 4412 through srv.us forward 22 (same throwaway key as the Studio's 21).
     - **★ REVISION 4 (Timur, 2026-10-18; STYLE §16 rows of that date), then RE-RENDERED.** The first master is archived as
       `out/archive/paycheck_vs_prices_v1_before-rev4.mp4`.
       - **Bar SFX:** the bike chain was 24–28 dB under the new song, so it was scored but never heard. Now ×7 (`CHAIN_LIFT`, ~8 dB under
         the bed) on every rattle, plus a ping as each column's figure lands. A cue's level is checked on the stems against the bed in
         its own window.
       - **The camera, every place: ZOOM IN → MOVE → ZOOM OUT** (`phrase()` in Video.tsx), every key gliding at 0.9 depth
         (`KEY_GENTLE`).
         - The hook follows the bundle ~90% centred (`onBundle`: c 0.5 plus a pan and a `panY`) in ONE glide up to the top of its climb
           (`HOOK_TOP`) and ONE down. Four rest-to-rest keys had stopped the camera every ~40 f.
         - stylecheck PHRASE + GLIDE hold this from Video 12 on: five canaries, proven by refusing a single-drift hold.
       - **Captions:** a gap under 12 f between chips is closed (`CHIPS_V`): the 5-f blank at 1825 read as a glitch. A chip that begins
         under the closing question never shows (`CHIPS_SHOWN`): "Tell us below." flashed for 2 f at 2051.
       - **Shadows** fade on their object's own ramp. A falling report's fade is keyed to FRAMES, not to a slice of its in-out drop.
       - **Tightened by the sweep:**
         - margins on the closer framings (19, 31, 39, 52 s);
         - the slide to the pump's vanish (an out key wider than the arrival framing);
         - 0% against the zero line;
         - the 47-s whoosh (its travel is the move again; the push-in after it gentler);
         - the report dropping past the calendar's 14, logged as reviewed motion.
       - **RE-RENDERED 2026-10-18** ("render when you're ready"): `out/paycheck_vs_prices.mp4`, 2137 f, 71.3 s, 27.1 MB, −22.3 dB mean,
         −3.5 dB peak. Glitch-checked on the file: pop scan and flash CLEAN on every decoded frame; the MP4 against fresh stills, every
         4th frame, CLEAN (worst tile 3.8, limit 10). Served on the same link (srv.us forward 22).
   - **Video 13** is `Videos/Video 13 — Layoffs Since 1969/` (Studio 3413, srv.us forward 23 via the session's `tunnel3413.ps1`), built
     2026-10-19/20, cloned from Video 12 (module `src/job/`, composition `LayoffsSince1969`). The brief: "Fewer Layoffs Than Any Stretch
     Since 1969" — DOL's weekly claims, 199,000 in the week to Oct 10 (released Oct 15), the fifth straight week under 200,000. HARD 80-s
     cap; the hook (FIVE WEEKS UNDER THE BAR) mandatory; the DEMO ANCHOR and every STYLE §16 rule.
     - **The script went back first.** Every figure checked at primary source (DOL's release and its claims database since 1967; BLS for
       the labor force and payrolls). Three low corrections armed in the guard: "workers" → "workforce… twice as big" (the screen shows
       the LABOR FORCE), "most up-to-date OFFICIAL read" (private trackers publish too), "Few layoffs ARE". ⚠ 1969 holds as "the last time
       that happened" (no run of even three weeks under 200K since Nov 1969), but NOT as "the longest streak" (1969's ran 16 weeks): no
       line or label says "longest" or "record". The Oct 10 figure is an ADVANCE estimate, revised Oct 22: re-check before posting.
     - **The take was GENERATED by Claude in ElevenLabs** (Bankers §1, 2026-10-18): "Jon – Calm Presence", eleven_v4, from the final
       VO_SCRIPT.txt; it read 100% as written (guard 0 of 3). 64.0 s raw → 58.8 s trimmed; the film runs 62.3 s. Whisper split
       "199 | ,000" (joined in captions_vo.mjs) and ran three sentences on after commas (split back at their stops).
     - **The bed is "Strings + 808 + Beat"** (the previous video's song), `strings808_ext.wav` at one volume 12/97: 2.3–3.0 dB under the
       speech-gated voice in every 10-s window, the tail 3.0 (Video 12's accepted level). Full mix −22.3 dB mean, −3.5 dB peak.
     - **Built:** the hook in real depth (`places/limbo.tsx`: the rail, the limbo bar at exactly 200K on the columns' own zero-based scale,
       the five weeks at their real heights, the tally, the whip back to 1969 as the construction's own dolly, and the SPINE RETURN —
       the bar side-on with a sixth slot NEXT WEEK ? and a ghost column wandering equally above and below the bar); the clock, counter,
       calendar, lunch pails, mailbox, day-tiles (the light frame) and payroll bars as house 2-D; the office tower in real depth. The
       brief's two bar charts (the pails and the payrolls) carry `style-exempt:` on their KIND lines.
     - **Lessons from the build:**
       - **A gradient id that matches the kit's own collides silently.** `FlatDefs id="ck"` defines `ckFace`, `ckLit`, `ckCap` and
         `ckSide`; the clock's own `ckFace` came second, so its pale dial drew in the house face blue (and Thursday's `thLit` the same).
         Never name a gradient `<flatDefs id>` + Face/Lit/Cap/Side.
       - **`...fromDepth()` spread after a `transform` REPLACES it** (it returns its own transform): the payroll figures lost their
         centring and sat on their bars. Put fromDepth on an inner div, as the house figures do.
       - **A distance fade at the lens blinks at whip speed.** The first whip (5,200 px of dolly on SETTLE in 48 f) carried things through
         the near-lens fade in one or two frames: the pop scan's blinks at 170–181. Now the whip is an in-out over 59 f, the bar scene
         dissolves by TIME as it rushes at the lens (the house push-past), the rail and markers fade only once they are off the frame,
         and the dashed lane fades before the speed builds.
       - **Things the probe has no depth for:** columns passing before and behind the uprights, and an envelope going in behind a
         closing door, are not measured while in flight; hidden neighbour digits on a drum counter (clipped by `overflow`) are skipped.
       - **A slide's overlap needs both places' BASES on screen:** the payroll's month names now arrive with the camera (13 f → on the
         rule), and 1969 and the office tower rest a little off centre (a key plus a pan), so each shares its slide out for ≥ 15 f.
         A slide may not be shortened below 1,020 px (stylecheck CAMERA).
       - **★ A REGULAR GRID STROBES AT A SLIDE'S PEAK SPEED.** A slide peaks at ~50–70 px a frame (more when the place it leaves was
         zoomed in: the slide scales with that distance). Any grid spaced under about twice that step (window bays, day cells, wire
         rings) jumps half its own spacing a frame: to the eye a wagon-wheel strobe, to the pop scan a VANISH it cannot excuse. Fixed
         by spacing, not by the checker: the tower went to three wide bays and a one-bay side, the calendar's cells to 112 px and its
         rings from 13 to 6, and the counter's zoom eased (dz 0.12 → 0.06) so the slide after it is a plain frame wide.
       - **★ PAINT ORDER FROM THE EYE, NOT FROM AVERAGE DEPTH.** Two solids separated by a plane: whichever side holds the EYE is
         nearer. From the hook's upper right the left upright is always behind the columns and the right one always in front
         (`limbo.tsx` `eyeX`); sorted by average depth, a column flipped in front of or behind an upright in one frame.
       - **A distance fade at the lens and an edge-on face both blink at speed:** the office's right face went edge-on mid-slide (its
         turn now ends at −14°), and the hook's last column left the frame too fast to follow (columns now leave at 26 a frame, arrive at
         40, the speed blended through the bar).
     - **Final state (2026-10-20):** stylecheck CLEAN; the every-frame sweep CLEAN (SCENES clean, every hand-over on the rule);
       violations CLEAN on settled frames; flash CLEAN (worst 19.3); popscan CLEAN (15 reviewed motion findings, none a VANISH, each
       looked at); every camera whoosh within ±3 f; sfxsheet clean; SFX families within ~1.5 dB of Video 12's; guard proven; not
       rendered.
     - **★ THE SONG (Timur, 2026-10-20: "use this song, make sure audio levels are right"):** Luke Muzzic, "Me And The Devil" (Instrumental),
       copied untouched from the chat upload to `public/music_devil.mp3` (182.6 s, stereo, 44.1 kHz). It replaces "Strings + 808 + Beat"
       for Video 13, and by the standing rule it is the next video's bed too unless he names another. ⚠ A commercial track: flag the
       client's rights.
       - It holds −7 to −10 dB in 2-s windows from its first second to 178 s (no intro, drop or fade in the film's length), so it plays
         from its top. But at one volume it sat 2.7–4.7 dB under the voice across the 10-s windows, so a slow envelope (linear in dB between
         window centres) is BAKED into `public/bed_devil.wav` by `scratchpad/bedbake13.py`, a controller run on the rendered stems, and played
         at volume 1. One correction put every window at 3.36–3.71 dB under the speech-gated voice (house 3.5); the voice's last 3.5 s sit at
         4.2 (the safe side). Full mix −22.7 dB mean, −4.2 dB peak; after the voice, the bed alone, fading.
       - ⚠ Its intro is sparse hits over near-silence (−24 dB a second, −60 dB at the median 33-ms frame): judge it in seconds or windows,
         never by a per-frame median.
     - **★★ Timur on that render (2026-10-20): "the music needs to begin at the start, not at around 5 seconds. Also, like I said, adjust the
       audio levels to the way they are in previous bankers videos, the song is too loud now."** Two standing rules:
       - **The music is heard from the film's first frame.** A song whose own opening is a sparse or quiet intro is cut to start where its
         music proper begins (find it on the waveform), never left to arrive seconds into the hook.
       - **The bed's level is matched to the previous Bankers films AS HEARD, not by plain RMS.** The 3.5-dB RMS rule put this denser,
         brighter track audibly louder than Videos 11–12's beds. Measure the bed against the voice in K-weighted loudness (LUFS) on the
         rendered stems and match the previous films' figure.
       - **Built the same day:**
         - The song opens with four lone hits over silence (0.19, 1.54, 2.88, 4.23 s; −50 dB between them), and its music proper enters on
           the fifth hit (5.58 s). So the bed is cut from 5.55 s, and music is heard from the first 100 ms.
         - Videos 10–12's beds, measured by `scratchpad/lufsgap13.py` (K-weighted, BS.1770, voice speaking; canary: a −20 dBFS sine in both
           channels reads −20.0 LUFS):
           - V10: 4.6 LU under the voice, p90 3.4, p98 2.7;
           - V11: 6.0, 4.3, 4.0;
           - V12: 4.0, 3.2, 2.5.
         - This song at its RMS-set level read 4.7 / 3.1 / 1.5, and cut from the beat 4.0 / 2.4 / 0.9: its hits came at the voice.
         - `bedbake13.py` now controls K-weighted loudness: 5.8 LU under in every 10-s window (5.75–5.83), p90 4.25, p98 2.67, inside the
           previous films' range. It is baked as `public/bed_devil_r2.wav` (a new name, so the Studio can't replay a cached bed).
         - Mix −23.1 dB mean, −3.3 dB peak.
         - The 2026-10-20 MP4 carries the old bed and is out of date until a re-render.
     - **★★ Timur, the same day: "what are those wierd new sound effects that you added? remove them. just keep the ones from before the
       prompt." Then: "use more of the 100bps sound effects".** STYLE §16 records both:
       - **No synthesized SFX in a Bankers film.** The made sounds (public/sfx13, `mksfx13.py`, now marked retired) were removed, and the
         pack cues they had replaced are back exactly (the clock's chain, click and flick; the drums' chain and click; the mailbox's
         whooshsofts, click and flick; the tiles' chain and sub; the floors' ticks).
       - **More 100bps cues, family per job:**
         - a soft whoosh as each car passes the beam;
         - a flick as "200,000 CLAIMS" prints;
         - the data texture as 1969's slots light and as the calendar counts its weeks;
         - a tick as the lobby lights;
         - a click as the sixth slot warms.
       - 83 cues; sfxsheet clean. The families sit within ~1–2 dB of Video 12's (sfxlevels.py; the one sub reads hot only because the
         tiles' chain shares its window). Mix −23.1 dB mean, −3.3 dB peak.
     - **RE-RENDERED 2026-10-20 ("render")** with the re-cut, re-levelled bed and the pack-only score. The first master is archived as
       `out/layoffs_since_1969_v1_old-bed-and-sfx.mp4`.
       - **The file:** `out/layoffs_since_1969.mp4`, 1869 f, 62.4 s, 28.6 MB.
       - **Audio:** −23.1 dB mean, −3.3 dB peak; the music at −23 dB in the first half-second; the tail fades to −67 dB; r 0.9999 against
         the mix probe.
       - **Picture:** flash CLEAN; the MP4 against fresh stills CLEAN (worst tile 4.2). The pop scan's one finding is again the calendar
         edge at 697, the same traced slide (58 → 74 → 38 px a frame; the MP4 within 1.2 levels of the source).
       - **Served** on the same srv.us forward 24 link; byte-for-byte match.
     - **RENDERED 2026-10-20** (Timur: "render, ensure there aren't any issues in the rendered version"), single tab via WMI
       (`scratchpad/session/render13.cmd`): `out/layoffs_since_1969.mp4`, 1869 f, 62.4 s, 28.6 MB, h264 1080×1920 at 30 fps, AAC 48 kHz
       stereo; guard 0 of 3. Audio −22.7 dB mean, −4.2 dB peak (the mix probe's exact figures; r 0.9999 against it at Remotion's 2048-sample
       AAC delay); after the voice the bed alone, fading to −68 dB. Glitch-checked on the file (`scratchpad/session/mp4glitch13.cmd`):
       - flash CLEAN (worst 19.3) on every decoded frame; the MP4 against fresh stills, every 4th frame, CLEAN (worst tile 4.2, limit 10);
       - the pop scan on the MP4's frames found a BLIP at 162 (the stand's base in the whip: added to the reviewed dissolve) and a VANISH at
         697 → 698. ⚠ The VANISH is the calendar card's left edge sliding out on the hand-over to the pails, traced frame by frame as a smooth
         ease (58, 66, 72, 74, 70, 62, 56 … px a frame). It crossed the tile in one 62-px step, past the scan's 48-px local search. The MP4 is
         within ~2 levels of the source render there, and the source's frames pass the same scan. Not a glitch, so the master was kept, and
         it was reported to Timur as the scan's one open finding. A VANISH is never written into the excuse file.
       - Served on 4413 through srv.us forward 24 (session `tunnel4413.ps1`, `scratchpad/session/serve4413.cmd`); a full download through
         the link matched the file byte for byte.
     - **★ REVISION 1 (Timur, 2026-10-20; STYLE §16 rows of that date).** His notes, in film order:
       - hook: "I really, really like the idea… Lots of motion" — but the objects are "not detailed enough… very simplistic": replace the
         week BLOCKS on the path with something more creative; make the 200,000 CLAIMS stand and the path more detailed; every object
         metallic and shiny like the day-tiles at 36 s; the 1969 at 7 s the same; the camera CENTRED at ~8 s (it sat "a little far to the
         right");
       - the clock (10 s): a good idea, not polished enough — the rim shows its rectangles; a smooth metallic surface, more 3-D, more
         detailed;
       - the counter: "great"; the calendar: good, but its top details (rings, header) more 3-D and detailed;
       - the mailbox: "absolutely terrible, at least the top of it", and the letter glitches through its door — rebuild it as a real 3-D
         Bankers object, satisfying and smooth, the door opening correctly and the letter going in correctly; redesign the letter;
       - the office tower (41 s): more detailed, "too plain right now";
       - the spine (55 s): the same changes as the hook; NEXT WEEK ? ABOVE the slot, not beside it;
       - the SFX: synced properly, with new, correct sounds for the right visuals where possible.
       - **Built the same day:**
         - **The kit (`p3.tsx`):** a `gloss` sheen on any face and `steelBox()` (metalBox + gloss on the faces turned to the lens + catchlight
           lines on the top's front and left edges): the house metal for every rebuilt object.
         - **The hook and the spine (`limbo.tsx`):** the week blocks became five steel FLATCARS on the rail (wheels, frame, deck, couplers),
           each carrying a stack of claim forms strapped down, its band printing the week's figure; the bar is a steel I-BEAM printed
           200,000 CLAIMS on its web between round posts on bolted bases, the left post carrying the five-slot tally; year plaques on steel
           frames; 1969 a chrome numeral on a steel plinth. The camera centres 1969 as it lands (hookB's pan). NEXT WEEK ? sits ABOVE the
           beam's sixth slot.
         - **The clock:** in real depth, no Turn: a 160-slice drum, a chrome bezel as ONE evenodd ring with a gloss sheen (no visible
           facets), a step ring, the dial printed on the face, a date window, hands with shadows, glass, a steel nameplate.
         - **The calendar's top:** the header band with depth, shadow and gloss, punched holes, twin-wire loops front and back.
         - **The office tower:** spandrels, glass with gloss, slab bands, mullion fins, a parapet, a louvred crown, a spire and beacon, lobby
           mullions, a door, a canopy and steps, painted roof-first so the crown never covers the top floor.
         - **The mailbox:** in real depth: an arched steel shell with OUTWARD normals (inward ones drew its inside), a dark mouth and lip ring,
           rivets, a door hinged at its foot (it opens 100° on its hinge, the outer and inner faces chosen by `seen`), latch tab and hinges,
           and a flag on its own plane. The letter is a real envelope (flap, perforated stamp, postmark, address lines) that rises in front of
           the open mouth, slides in clipped to it, and is gone once the door shuts.
         - **The sounds (`scratchpad/mksfx13.py` → `public/sfx13/`):** the pack has nothing for these, so each is SYNTHESIZED and cut to its
           own motion from TIMES: the flatcars' steel roll swelling as each clears the beam; the clock's tick-tock, gear clicks along the
           hands' eased sweep, the date ratchet and a latch on 8:30; each drum's clicks as its digits pass and a clack as it lands; the
           mailbox door's hinge and stop, the letter's paper slide, the door's shut and the flag's catch; a keycap click per day-tile and
           THU's lift; a light switch per floor. They REPLACE the pack's chain, ticks, clicks and whooshes on those actions; each scene's
           file plays on its own `<Audio>` (SfxLayer is canonical), and Video.tsx REFUSES if the windows a file was made for have moved
           (proven by moving one). Levels from the rendered stem: the roll ~16 dB under the voice, the clicks and clunks 11–14 dB under,
           all under the camera whooshes.
       - **What the checks found on the rebuild, and the fixes:**
         - "200,000 CLAIMS" was crowded by the I-beam's flanges (its 40-px web; the flanges overhang it in perspective): web 64.
         - The mailbox was all `skip` until its letter, so the hand-over read a 39-f gap, then a POP and a VANISH as the letter's skip
           switched. The post and foot are measured; the letter is measured throughout and fades into the box's dark (never switched off).
           **Never toggle `data-probe-skip` on a thing while it is on screen: the probe reads the toggle as a pop.**
         - Centring 1969 cut the hook → clock slide to 13 f. The clock stands 100 px right at its arrival, and its keys pan it back to the
           centre. ⚠ The 1969 key aims in SCREEN space (`centreOn`), the clock's in its PLACE's space, where the pan carries the whole offset.
         - At 8:30 the minute hand covered the date window under the hub: the window now sits between the 12 and the hub.
         - The last flatcar left the frame at ~115 px a frame in the whip's first frames (VANISH): the cars dissolve with the whip's first
           10 f (`carPast`), the stand later.
         - NEXT WEEK ? above its slot made the spine leave ~3 f sooner: the question's slide starts 27 f before its first word (was 31).
         - Four whooshes re-timed on the new pictures (PEAK_SHIFT hookB −1, honestA +6, honestC +15). The opening's whoosh starts on frame
           0. whooshsync now judges the film's opening against the camera's own early peak, because the rolling cars outgrow it.
         - `scratchpad/session/dumptimes13.mjs` only bundled; it now writes `out/times13.json` itself. The sound plan had been cut from a
           stale dump, and the guard passed because the plan's windows had not moved.
         - Final state: stylecheck CLEAN; the every-frame sweep CLEAN (every hand-over on the rule); violations, flash and popscan CLEAN (the
           stand's dissolve in the whip reviewed); every whoosh within ±3 f; guard proven; mix −22.3 dB mean, −3.5 dB peak; not rendered.
   - **Video 14** is `Videos/Video 14 — Phones Worst Quarter/` (Studio 3414, serve 4414, srv.us forward 25 via the session's
     `tunnel3414.ps1`), built 2026-10-21, cloned from Video 13 (module `src/phn/`, composition `PhonesWorstQuarter`). The brief: "The Worst
     Quarter Ever for Phones" — IDC's 3Q26 smartphone shipments, −22%, the largest year-on-year drop on record (released Oct 14). HARD 80-s
     cap; the hook (THE CHIP LEAVES THE PHONE) mandatory; the DEMO ANCHOR and every STYLE §16 rule.
     - **The script went back first.** IDC's release (dateline Oct 14, posted Oct 15), IDC's Feb 26 blog and Micron's Sept 30 8-K (FY25
       $8,539M, FY26 $84,969M GAAP net income). Six corrections armed in the guard before the take: "the two biggest" (medium), the
       low-end brands "about thirty percent or more" (medium), "tends" (low), "the makers of the cheapest phones get squeezed first"
       (medium), "memory price RISES are slowing" (high: prices still rise, the pace slows), "doesn't expect the market to recover before
       2028" (low). The brief's on-screen stamp goes in the post caption (§5.7).
     - **The take was GENERATED by Claude** (ElevenLabs "Jon – Calm Presence", eleven_v4) from the final VO_SCRIPT.txt: 72.8 s raw → 66.7 s
       trimmed; the film runs 70.2 s. Whisper read 97.8% of the script; captions_vo.mjs merges "%" tokens and restores four sentence stops.
     - **The bed is "Me And The Devil"** (Video 13's song, the standing rule), the file as given from its fifth hit (5.55 s) at ONE volume
       (STYLE §11.3), set from this film's rendered stems by K-weighted loudness against Videos 10–13.
     - **★ THE HOOK WAS REBUILT (Timur, 2026-10-21: "the hook scene should be recreated, right now there isn't enough motion in it and it is
       too simple. Come up with a better idea, considering the last two bankers videos made"; STYLE §16).** One phone turning while one chip
       flew to a rack was too still beside Video 12's escalator and Video 13's limbo rail. It is now THE FORMATION (`places/hook.tsx`): fifty
       lit phones five abreast and ten deep on a dark floor, a wave of light running through the rows and the formation drifting toward the
       lens from frame 0; −22% lands over it; on "biggest drop on record" ELEVEN of the fifty (11/50 = 22%, asserted against data.ts) topple
       backwards one after another, front to back, and go dark; on "The reason is AI." their memory chips rise out and stream as a swarm,
       riding the camera's travel, into an AI rack whose eleven bays light in turn; AI lands. Each phone is built from its own outline and
       turned about its base's back edge (a fall), not by a rig of its own (one rig keeps one perspective). Its score: a tick on every other
       landing (8 f apart), the data texture under the bays filling. The opening zoom aims at y 900 (a centred push) so −22% never rides up
       into the caption.
     - **★ REVISION 1 (Timur, 2026-10-21; STYLE §16 rows of that date):** the hook floor's edges fade out; the screen-shine wave narrower
       and more visible; no white box round any chip; AI fits its header; the rack's sockets on its own turned face, the rack more
       realistic; the pallets' base cleaned up and the cartons made recognisable as phone boxes; −22% moved clear of the ghost; the
       brand bars' one-frame colour change fixed and a gap under the platform; every phone a detailed realistic handset (31, 35, 40, 49,
       60 s); the supply chips go INTO the phone and the rack; the cylinder's foot seated in a collar; the shelf's tier labels redesigned;
       the dial rebuilt as a detailed 3-D instrument with a smooth needle and 0% clear of it; the spine's signs redesigned.
       Built the same day: `phone14.tsx` FlatPhone/phoneFaces rebuilt as real handsets (titanium frame, side buttons, CameraModule with
       layered lenses, wallpaper, island); FlatChip has no halo; the hook's chips morph their shape onto the rack's turned face as they seat;
       the supply chips go in behind the phone and the rack (painted after them); the gauge is Video 13's clock recipe (pace.tsx); the spine
       is the phone showing IDC's outlook as a recovery bar (spine.tsx). Every check CLEAN; not rendered.
       ⚠ A raw-text patch helper wrote its own end marker into shelf.tsx when a replacement was EMPTY, and the sweep caught it as a text
       ("@@@END") — any edit tool must handle an empty replacement, and grep for its markers after use.
     - **★ THE SONG (Timur, 2026-10-21: "use this song"): "Golden Hour"**, his file from Downloads, copied untouched to
       `public/music_goldenhour.mp3` (308 s, stereo, 44.1 kHz; md5 6bcb3ade…). It replaces "Me And The Devil" for Video 14 and, by the
       standing rule, is the next video's bed unless he names another. One volume, music from the first frame, level as heard (STYLE §11.3).
       ⚠ Commercial or not, flag the client's rights in the handback until Timur confirms them.
     - **RENDERED 2026-10-21 ("render")**, single tab via WMI (`scratchpad/session/render14.cmd`): `out/phones_worst_quarter.mp4`, 2106 f,
       70.25 s, 28.0 MB, h264 1080×1920 at 30 fps, AAC 48 kHz stereo; guard 0 of 6. Audio −23.5 dB mean, −4.2 dB peak; r 0.9999 against the
       mix probe at Remotion's 2048-sample AAC delay; after the voice the song alone, fading. Glitch-checked on the file
       (`scratchpad/session/mp4glitch14.cmd`): flash CLEAN (worst 19.1); the MP4 against fresh stills, every 4th frame, CLEAN (worst tile 3.9);
       the pop scan on the MP4's frames flagged two designed motions only the encoded frames push over its threshold (−22% sliding out at the
       travel's peak, 165; the buyer stand's post sliding in, 1140, 15 levels) — looked at and logged as reviewed; never a VANISH. Served on
       4414 through srv.us forward 26 (session `tunnel4414.ps1`, `scratchpad/session/serve4414.cmd`); a full download matched byte for byte.
     - **Built:** the hook in real depth (`places/hook.tsx`); everything else house
       2-D (`flat.tsx`) except the spine's return (`places/spine.tsx`, the hook's phone dark on a rail of years). Brand marks for the five
       makers are simple-icons paths in `src/phn/phonelogos.ts` (`scratchpad/mkphonelogos.mjs`), drawn navy on the white stage.
     - **Lessons from the build:**
       - **A traveller carried by a camera move rides the move's own curve.** The chip flew on its own ease while the camera travelled on
         SETTLE, which peaks ~29% in, so the camera outran it and the chip left the frame mid-flight. It now takes the travel's SETTLE for
         the distance and eases only its own step on screen (`hook.tsx` `cam`).
       - **A decoration on a figure reads as a glitch.** A small chevron over −22% read as a mark scratched across the "2"; it went.
       - **A label over a tall object in the upper third meets the caption band** (AI DATA CENTER over the giant rack): labels go under
         the floor.
       - **A shelf's brackets stand between the tiers**, never under a tier's label.
       - **A thing settling onto a surface comes out of DEPTH toward it** (the chip onto the phone's back), never down across the
         surface's own parts (it crossed the camera island).
       - **A part hidden behind a solid hides its print too.** The chip's MEMORY was drawn after the phone's faces while the chip was
         still behind it, so it showed through the phone (popscan f158). The chip comes in front only once it has cleared the top edge,
         and its print fades in then.
       - **A face turning edge-on fades with its projected width** (`phone14.tsx` back): culled at 11 px wide, it read as a VANISH.
       - **Tracking text: a low line on a FAR plane crosses the lines above as its words fly in from depth** (they start near the block's
         centre). The question's lowest line sits on a near plane, just behind the accent.
       - **A network timeout fetching Google Fonts kills the sweep**, and every check after it then reads the PREVIOUS frames. Read the
         sweep's own lines before trusting the rest of a run.
     - **Final state (2026-10-21):** stylecheck CLEAN; the every-frame sweep CLEAN (SCENES clean, every hand-over on the rule); violations
       CLEAN on settled frames; flash CLEAN (worst 19.0); popscan CLEAN (2 reviewed question motions); every camera whoosh within ±3 f;
       sfxsheet clean; SFX families within ~2 dB of Video 13's; the bed 5.9 LU under the voice (p90 4.3, p98 2.7, as Video 13's 5.8 /
       4.25 / 2.67); mix −22.9 dB mean, −3.8 dB peak; guard 0 of 6 blocking; not rendered.
   - **Video 15** is `Videos/Video 15 — SpaceX AI Revenue/` (Studio 3415, serve 4415, srv.us forward 27 via the session's
     `tunnel3415.ps1`), built 2026-10-22, cloned from Video 14 (module `src/spx/`, composition `SpaceXAIRevenue`). The brief: "SpaceX Is a
     Rocket Company. Its Biggest Business Is AI." — SpaceX's Q3 2026 results (8-K, Oct 20, 2026, Exhibit 99.1). HARD 80-s cap; the hook (THE
     PAYLOAD IS AI) mandatory; the DEMO ANCHOR and every STYLE §16 rule.
     - **The script went back first.** Every line held at primary source (data.ts asserts each spoken claim against the 8-K's figures), so
       there is no correction to arm: guardtest proves the guard on a PLANTED entry when the live list is empty (a check whose failure mode
       is "pass" must be made to fire).
     - **The take was GENERATED by Claude** (ElevenLabs "Jon – Calm Presence", eleven_v4) from the final VO_SCRIPT.txt: 71.1 s raw → 63.7 s
       trimmed. The pause after the hook is VO_GAP 36 (not 12): the payload lands on "combined" and must read ≥ 1 s before the lens bloom
       starts to grow (Video.tsx FLARE asserts it).
     - **The hook** (`places/hook.tsx`, real depth): the rocket as a vertical LOFT (`yloft`, shared with the spine via `rocketParts`), its
       climb inside the construction (the pad falls away), the crane to the nose the world's (hookB), and the payoff's opening-out the
       construction's own zoom (`ZF`/`PIVOT`), so the payload's swell and the rocket's shrink ride one curve. The fairing halves are open
       shells (inner faces painted before the payload, outer after). ⚠ Laid out by eye first, the payload covered the caption band and the
       rocket's base left the frame: solve PIVOT/ZF from the ROCKET'S VISIBLE PART (the adapter down, once the fairing is gone).
     - **Set aside, and said so:** the brief's ping on "AI $7.56B" (STYLE §16 2026-10-18: no ping in the hook — a sub lands it); its "·"
       label chains (separate lines); its on-screen stamp (post caption, §5.7).
     - **Lessons:** a p3 `contactShadow` pushed into a face list without a −1e6 depth paints OVER nearby faces (the pie's gap read as a grey
       slab); a drawer pulled out toward a camera that looks down covers the drawer BELOW it on screen, so the deepest drawer goes lowest.
     - **★ REVISION 1 (Timur, 2026-10-22; STYLE §16 rows of that date).** His notes: the hook's rocket far more detailed and as good-looking
       as the film's other objects; the fairing halves to FALL under gravity, not exit sideways; the payload "cube" — say what it is, and if
       made up, replace it with a real thing; the 11-s visual an actual thing; no rectangle round the SpaceX logo; the 28-s server more
       detailed and 3-D; the 35-s rocket the same as the hook's; the 38-s cabinet's cash improved, no drawer showing through its top, more
       cabinet detail; the 42-s blocks replaced by something that means revenue; only SFX he has approved, synced. The song: he will send
       one (until then Golden Hour stays).
       - **Built the same day:** the rocket's polished finish (`hook.tsx` `polish`: a side key, a strong terminator, a specular stripe), seam
         rings, the raceway, thin lattice grid fins on hinge blocks, legs with pushers and feet, the fairing's separation ring and seam, 48-
         facet lofts; the halves kicked clear then FALLING (an accelerating drop, ≤ 16° lean); the payload a real data-center AI chip (package
         board with pads and capacitors, interposer, compute die printed AI, six HBM stacks; $7.56B on the board) painted in layers; the 11-s
         scene SpaceX's printed results release (Exhibit 99.1) as a paper stack with a binder clip (`pad.tsx`); the server rebuilt in real depth
         (`compute.tsx`: lid off, eight GPU heat sinks, CPUs and memory, fan wall, bezel); the cabinet drawn in layers with each drawer painted
         only OUTSIDE the carcass (behind the top's lip nothing is drawn), banded $100 bundles four deep, pressed side panels, frame, plinth
         and feet; the ×9.3 scene as coin stacks in real depth (`grid.tsx`), each stack dropping in under gravity.
       - **Lessons:** an `after` set on a face AFTER the face list was copied (`L()` spreads into new objects) is lost — attach prints before
         copying; a flat package's interposer painted by average depth covered the memory stacks at its edges — paint layered parts in fixed
         layers; a vertical body under the frame's high key reads matte — light a turned body with a lower side key so it shows a terminator
         and a highlight; cash low in a tall drawer is hidden from a camera above — fill it up toward the front's top edge.
     - **Then (same day): "rocket surface should be smooth"** (STYLE §16). Each loft band's visible facets are now ONE polygon filled with a
       gradient across it, a stop per facet's shade (`hook.tsx` `smoothBand`), so the light runs round the curve with no stripes. The
       gradient ids carry the frame (`tagFrame`), so a sequential render never reuses an id whose stops changed (Video 11's stale paint).
     - **★ REVISION 2 (Timur, 2026-10-22: "a weird line right above what looks like the solar panel, and below it as well… at around 2 seconds,
       part of the rocket at the bottom of the screen sort of glitches… make those parts closed off until the part that opens actually opens…
       focus a lot more on the details of this rocket… there shouldn't be any mistakes on it"; STYLE §16).** Built the same day:
       - **The lines by the grid fins** were two 6-unit bands either side of the interstage (a light one in the body's ink, a dark ring) and
         a 1-unit ledge (the interstage at RB + 1). The interstage is now ONE band at RB, flush; the weld seams are fine grooves a shade under
         the body (`SEAM_INK`), never black rings.
       - **The 2-s glitch:** a leg's average depth sat within a few units of the smooth body band's, so they swapped paint order as the rocket
         turned. Every attachment is now painted by its SIDE (in front of every band when it faces the camera, behind when it doesn't).
       - **Closed until it opens:** before separation the fairing is one closed shell (`closedFairing`, the same 48 facets the halves split
         into), flush with the stage at RB, with no seam strip and no inside showing; the halves exist only from the first frame they move.
       - **Polish:** the nose is 24 sections on one smooth profile (six coarse rings stepped their light), the boattail an S-curve of 16
         sections, band outlines 1.6 px so neighbours never leave a hairline; the legs are black carbon panels lying ON the body, tapering
         to the tip (they were light sticks standing off it), and the raceway a flush curved cover. Inspected at full size at 0, 20, 40,
         62–64, 112 and 121–128.
     - **Then (same day): "instead of the grok text, use the grok logo"** (STYLE §16). At Timur's yes, Wikimedia Commons'
       `Grok-feb-2025-logo.svg` (2.4 KB; source grok.com, author X.AI Corp; listed public domain as simple shapes and text, a trademark
       all the same) was copied untouched to `public/brand/grok-feb-2025-logo.svg`; its paths are in `src/spx/groklogo.ts` (mark +
       wordmark), drawn white, 250 wide, on the server's monitor glass.
     - **And: "the camera starts with an angle too low in the hook scene."** Frame 0 framed the empty floor under the pad with the nose cut
       off at the top. The opening push now starts raised (`ARRIVE_Y` 260 in Video.tsx: the whole rocket on its pad in frame) and settles
       onto the hook's framing as it lands at frame 30.
     - **And: "try finding and including the right sound effects for the hook scene, make sure they are good"** (STYLE §16). The pack has
       nothing for a rocket, so Claude generated effects in ElevenLabs (`eleven_text_to_sound_v2`, flow jhhQ5RdUCVpBTSi72YkC, ~2 cents for
       eight 1-s takes; the takes kept are in `scratchpad/sfx-src/` with SOURCE.txt). `scratchpad/mkhooksfx.py` places them on the hook's
       frames in ONE file, `public/sfx15/hook.wav`, played on its own `<Audio>` (the kit's SfxLayer is canonical), and Video.tsx REFUSES if
       the separation or the rise moves (proven by moving one):
       - the LIFT-OFF RUMBLE at full from frame 0 (the engines are lit), falling away by frame 108 as the camera climbs off the engines. The
         connector only returns 1-s clips, so it is lengthened by overlapping windowed grains of the take's own sustained part (fixed seed,
         no repeating loop) and low-passed to sit distant. About 10 dB under the speech-gated voice;
       - the fairing's BOLT HIT on frame 121, as the halves start to part (measured on the stem: 120.7), 15 dB under the voice peak; the pack
         swoosh stays on the halves falling;
       - the AI chip's POWER-UP from frame 125 as it rises and glows, loudest at 148.5 (the rise's middle), faded rather than cut; it
         replaces the pack whooshsoft there. The sub on "combined" stays.
       - Mix −23.4 dB mean, −4.6 dB peak; sfxsheet, stylecheck CLEAN.
     - **Then: "remove the sound effect that occurs at around 4 seconds and 26 milliseconds, and add a rocket sound effect that is sort of
       long and continues throughout the hook scene"** (STYLE §16). The 4-s sound was the fairing's bolt hit (120.7 f): withdrawn. The rocket
       now ROARS from frame 0 to the hand-over (four steady 2-s ElevenLabs takes chained by equal-power crossfades, leaving with the push into
       the bloom, frames 255–283); `mkhooksfx.py <rise0> <whatA>`, guarded on both (proven by moving one).
     - **Then: "give me a few options for the sfx for the rocket, takeoff and while its in the air, I'll choose which one you use."** More
       takes were generated (ignition ×3, flight ×6; the "airy, high in the sky" takes came back as fly-by whooshes and were dropped).
       `scratchpad/sfx_options.py` puts each option IN PLACE (the hook's first 9.5 s with the voice, song and other effects, from the
       rendered stems) into `out/sfx_options/`: takeoff A deep boom, B crackling blast, C distant ignition (each over flight 1); flight
       1 deep steady, 2 close powerful, 3 crackling distant (each after takeoff A). Until Timur picks, the film carries flight 1 with no
       takeoff layer.
     - **Then: "they're all wrong, they don't sound like a rocket taking off"** (STYLE §16: a real thing sounds like that thing; prefer a real
       recording). At Timur's yes, NASA's real Falcon 9 launch audio was downloaded: "SpaceX CLPS IM-2 Live Launch Coverage - Pad Mic 1 (1),
       Pad Mic 2 (2)" (KSC-20250226-AU-ILW01-0002, 4.2 MB, credit NASA/Isaac Watson), kept untouched in `scratchpad/sfx-src/` with its map
       in SOURCE.txt. `sfx_options.py` now cuts the options straight from it, each flight sound ONE unbroken stretch: takeoff A ignition +
       build (close mic, 123.15 s), B straight into the blast (125.6 s), C the roar arriving (far mic, 151 s); flight 1 crackling roar (far
       mic, 162 s), 2 deep climb (far mic, 229 s), 3 close rising (close mic, 136 s). The generated previews were moved to
       `out/sfx_options/rejected_generated/`. Credit NASA in the post caption if the client wants sources listed.
     - **★ CHOSEN: "last one seems good"** (`nasa_flight_3_close_rising.mp3` = takeoff A + flight 3). `mkhooksfx.py` builds exactly that into
       `public/sfx15/hook.wav`: the close pad mic's ignition and build (123.15 s, 3.6 s), then the same mic as the rocket rises off the pad
       (136.0 s, unbroken), to the hand-over, plus the chip's power-up. Measured on the stems: ignition 12 dB under the speech-gated voice,
       the rising roar 9 dB under, fading naturally as the rocket climbs away; mix peak −4.6 dB. sfxsheet, stylecheck, guard CLEAN.
     - **Then the 4–5-s sound (STYLE §16).** "You removed the wrong one. Re add the previous one, remove the one I hear now" — I took that to
       be the halves' pack swoosh (peak 4.1 s), restored the bolt hit and removed the swoosh. Then: "the sound effect that I DON'T LIKE IS
       STILL PLAYING AT 5 seconds REMOVE IT": it was the chip's POWER-UP hum (loudest 4.95 s). The hum is gone, the swoosh is back, the bolt
       hit stays. **Lesson: when a sound is named by its time, list every cue sounding within ±1 s of it (score + hook.wav) and name the one
       you are removing in the reply.** `mkhooksfx.py <sep0> <whatA>` now.
     - **"the rocket sound is good, it just needs to be a little more consistent and not get quieter then louder again."** The recording's
       dip (between the ignition crack and full thrust) and its fade (the rocket climbing away) are levelled by a slow gain (0.3-s RMS,
       smoothed 0.8 s) to −31 dBFS, and the ignition crack is held within 3 dB of it: every 0.25 s from 0.15 s to the hand-over sits at
       −29…−33.
     - **"add some sort of fire to the bottom of the rocket"** → drawn flames (plume, tongues, a billow) → "does not look good at all",
       "too cartoony, make it more of just some sort of bloom" (STYLE §16). The fire is now ONLY soft radial light (`hook.tsx` `flameOf`):
       a white-hot core in the nozzles, a warm glow below, a pool on the pad while close, a haze screened over the base; warm colours
       `style-exempt:` by name.
     - **"theres a bug at around 36 seconds, some stacks of cash just appear"** (the cabinet): a row of bundles was drawn only once its
       drawer had opened far enough to hold ALL of it, so a row popped in. `bundle()` now takes a cut `zc` (the opening): the part still in
       the carcass isn't drawn, the top note's print is clipped to what is out, and the cash slides out with the drawer (every frame
       1066–1122 rendered: smooth curves, no one-frame jump).
     - **"the sound for the rocket should be a little deeper and quieter by a tiny bit"**: played at 0.92 speed (~1.5 semitones down),
       4th-order low-pass ~3 kHz, held at −32.5 dBFS (was −31). Power centroid 614 Hz, 53% of it under 300 Hz.
     - **"make the text on the rocket be on the rocket even at the start of the video"**: the mark, ROCKETS AND STARLINK and $7.0B are
       painted on from frame 0 (`mq = lq = gq = 1`); the $7.0B flick is gone (nothing lands).
     - **"at the start of the rocket sfx, the volume gets too loud for a bit"**: the ignition crack still ran ~4 dB over the roar. The
       limiter now holds every 50-ms window within 0.5 dB of the level (CEIL), and the start eases in over 0.15 s: max −31.7 against a
       median −33.1.
     - **"fix shadows for the scene at 30 secs"** (the pie, STYLE §16): the kit's contactShadow grew a rounded box evenly, which on this
       steep view showed as a grey ring round the pie, above it too. `pie.tsx` `wedgeShadow`: each piece's own footprint, a contact line
       at the base, soft layers leaning away from the key, navy-tinted, riding with its piece.
     - **"remove the 7 billion text on the rocket, make the spacex logo bigger"; "add the text that would normally be on their rocket"**
       (STYLE §16): $7.0B and ROCKETS AND STARLINK are gone; the mark is 164 wide (was 112). The SpaceX WORDMARK is not in the project
       (simple-icons' spacex is the X-and-swoosh only); Commons has it public-domain ("SpaceX logo black.svg", 1.2 KB) — pending
       Timur's yes to download.
     - **"put more effort into the design of the standing object to the right of the rocket"**: `towerParts` — four corner columns on a
       footing, girts and X-braces on all four faces (open lattice), decks with railings every third level, a trussed crew-access arm
       ending in the white room, a lightning mast (kept below the caption band). The 35-s rocket (spine) got the same tower.
     - **Wordmark (Timur's yes):** Commons "SpaceX logo black.svg" (1.2 KB, public domain) copied untouched to
       `public/brand/spacex-wordmark.svg`, paths in `src/spx/spxwordmark.ts`. `wordmarkOn()` paints it vertically down the first stage,
       reading top to bottom, as a Falcon 9 wears it, on both rockets; both marks on the second stage are 164 wide.
     - **"sfx gets too loud and seems very bad quality at around 2 seconds, it needs to sound more like a rocket, deeper"** (STYLE §16:
       never a clipped stretch). At ~2 s the takeoff ran into the close mic's blast, which CLIPS in the source (1–5% of samples from
       126 s). Rebuilt from clean stretches only (< 0.1% clipped): the ignition crack and early build (123.15 s, 1.5 s), then the close
       mic's rise (136.6 s) blended with the far mic's deep rumble (229.6 s); 0.88 speed, 4th-order roll-off ~2.2–2.6 kHz, lows +2.5 dB.
       Power centroid 181 Hz (75% under 150 Hz, 15% in 200 Hz–1 kHz so a phone still hears it); +5 dB lows (centroid 133 Hz) was too
       deep for phone speakers.
     - **"render when its done"** → all checks CLEAN → the master render started (single tab, WMI) → **"nevermind, cancel the render and
       use the 711 song instead"**: the render's process tree was stopped (no partial MP4 written; `out/render15.log` marked CANCELLED).
     - **★ THE SONG IS 711** (STYLE §16): `public/711.mp3` from Video 12 (md5 07f395e8…, the same file as Video 11). Its hit at 117.38 s
       (`scratchpad/bed15.py`, found on the waveform; the riser out of the silent gap starts ~116.3) lands on "On" (frame 271) as the lens
       bloom peaks: `MUSIC_FROM_S` 108.35, the build under the hook as written. **ONE gain, 12/97** — Timur: "the drop should not get
       quieter, that's the good part. Don't adjust sound levels, keep them the same throughout the video"; "pick one sound level that is
       good". lufsgap13.py: after the drop 7.0–7.6 LU under the voice per window, the loudest window 5.9 (the house level), the build 12.0.
       Mix −22.9 dB mean, −4.5 dB peak. ⚠ Commercial: flag the client's rights.
     - **"louder for the song"**: 15/97 (+1.9 dB), one gain still. lufsgap13.py: 5.65 LU under the voice on average (the house figure,
       as Videos 13–14), the loudest window 3.9, the build 10.0. Mix −22.3 dB mean, −4.3 dB peak. Then "tiny bit louder": 16/97 (+0.6 dB).
     - **RENDERED 2026-10-22** ("Render the master now, and glitch-check the MP4"), single tab via WMI: `out/spacex_ai_revenue.mp4`, 68.0 s,
       25.8 MB, h264 1080×1920 30 fps + AAC; −22.1 dB mean, −4.2 dB peak, the tail fading. On the MP4: flash CLEAN (19.3), vs fresh stills
       CLEAN (worst tile 4.6), popscan CLEAN after one reviewed BLIP (1949, the question lifting out; crops looked at). Served on 4415 via
       srv.us forward 28 (https://ewvrytoiecrtbew3h5ch5fscwq.srv.us/).
   - **Video 16** is `Videos/Video 16 — Private Equity Backlog/` (Studio 3416, serve 4416), built 2026-10-23, cloned from Video 15 (module
     `src/pe/`, composition `PrivateEquityBacklog`). The brief: "33,575 Companies Private Equity Hasn't Sold" — PitchBook's global count of
     PE-owned companies awaiting exit at Jun 30, 2026; the teach: how private equity gets paid. HARD 80-s cap; the hook (THE STOCKROOM THAT
     ONLY FILLS) mandatory; the DEMO ANCHOR and every STYLE §16 rule.
     - **The script went back first.** Five corrections armed in the guard before the take: "investors like pensions" (low); payouts "for
       four years running" (Bain's own claim — its latest point is the 12 months to Q3 2025, not calendar 2025) (medium); "listed in the U.S."
       (Dealogic is a US count) (medium); "private equity exits of American companies were worth" (PitchBook counts exits of US PE-backed
       companies, sellers of any nationality) (high); "American private equity fundraising" (a US figure) (medium). ⚠ PitchBook's
       decade-earlier figure is its own ESTIMATE with no year: the screen says A DECADE EARLIER (EST.), and no line calls the count a record.
     - **The take was GENERATED by Claude** (ElevenLabs "Jon – Calm Presence", eleven_v4), read as written (guard 0 of 5): 80 s raw → 71.9 s
       trimmed; the film runs 76.2 s.
     - **Built by five builders at once:** the hook and the spine's return by the lead (`places/hook.tsx`, `rackback.tsx`: carton-flow
       racking in real depth — three punched upright frames, inclined roller lanes, stop lips, an exit gate on a spring onto a run-out
       conveyor, sealed cartons with a tape seam and one embossed pictogram each, every carton's roll a deterministic queue per lane), the
       other places by four subagents in parallel, each owning its own files (a shared brief in `scratchpad/session/PLACE_BRIEF.md`).
     - **Decisions, flagged:** the brief's ping on MORE THAN DOUBLE is a SUB (STYLE §16 2026-10-18: no ping in the hook); the tin's label is
       SALE AGREED TO A PRIVATE EQUITY FIRM, not the brief's "SOLD" (Reuters: agreed, not closed — the voice says "agreed to sell"); the
       stamp goes in the post caption (§5.7); the bell's strike is a quiet pingshort (the pack has no bell, and `ding` was never approved in
       a Bankers film); the dial's arrival is a PUSH, because the spine's stream runs on past the frame and no slide could carry it clear.
     - The bed is 711 (Video 15's song), its drop (117.38 s) on "On October 19th" (frame 262), ONE gain 15/97: at 16/97 it sat 4.6 LU
       under the voice (this film's body sits on more of the drop), one step down holds Video 15's level as heard (5.13 LU, lufsgap13.py).
     - **★ THE PROBE HAS NO DEPTH ORDER, SO A 3-D PLACE DECLARES WHAT ITS PRINT SURFACES HIDE** (`hook.tsx` `hideBehind`): any face whose
       screen box meets an opaque print surface's box (the header beam's print, the decade tag, the spine's figure plates) is not measured.
       Decide it by REGION, every frame from the rig, for the whole hold — switched on a cue (the plates' first frame), the sweep reads the
       hidden faces as vanishing. Before it, the hook alone had 6 violations of print "crossed" by cartons behind it.
     - **Lessons from seven check runs:** a place built with nearly every face `skip` is invisible to the hand-over count (the tin read as
       arriving 132 f late); a margin brush under a zoom is fixed in the place's LAYOUT, not by re-aiming keys (IMPROVE moved 10 px, the bars
       moved in); print measured during a push's arrival is judged at the arriving SCALE (PENSION FUND now inks as the push lands); a white
       flood under an outgoing label reads as the label vanishing (teachD floods from t0 + 32); coins hopping a pocket in 3–5 f strobe as
       pops (each now 16–29 f, ≤ 19 px a frame); a range re-sweep (`remerge.mjs`) settles a local fix without a 20-minute full sweep.
     - **Final state (2026-10-23):** stylecheck CLEAN; the every-frame sweep CLEAN (SCENES clean, every hand-over on the rule) but for the
       closing question's 2–4-f word crossings as words fly in from depth (the canonical track.tsx; plane depth made no difference — listed,
       not refused); violations, flash, popscan (11 reviewed motions in `popscan_ok.json`), sfxsheet and whooshsync CLEAN; guard 0 of 5
       blocking; not rendered. Studio 3416 via WMI, srv.us forward 29 (https://oz5j3d3cobr72iu6bmljbkxxom.srv.us/).
     - **★ REVISION 1 (Timur, 2026-10-23; STYLE §16 rows of that date).** "Overall… pretty well"; the bars "absolutely fantastic". Built:
       - the hook's cartons as darker corrugated board (shading pulled toward the navy, a board falloff, the cut flute edge, crushed-corner
         wear, flap seams, glossy tape with a torn end; `CartonDefs`, shared with the spine);
       - the tin's bandages as solids (backing thickness, raised pad, pressed vent dimples, own shadows, a loose heap);
       - the register's cash (note edges, band, the top note's face, coin cups), receipt (printed lines, total, barcode, serrated edge,
         curl) and body (key legends, SALE display bezel, printer cover, vents, lock key);
       - the coin tray: each year's coins rise straight out to a staircase, then glide level onto the ledge one by one; a load-time check
         refuses any graze, sink or reach of the 15 line;
       - the bell scene: the end cap painted over the crossbeam (the "3D bug"), now cap-on-post; podium pilasters, trim, a moulded panel,
         an engraved bell seal, plinth; fluted pedestals on stepped bolted bases;
       - the spine: the "line through the boxes" was the level-0 front beam's catchlight and the gate's hinge at the cartons' own depth
         (their paint order flipped as each carton passed) — the beams paint behind the stream and the latched flap is gone; the stream's
         spacing 172 → 260 (two cartons overlapped across the turn); the header's lip, connector plates, ribs and end caps; the conveyor as a
         machine (lit rollers with end bosses, a lipped box-section frame with bolts, braced legs on feet, a drive motor, a roller transfer).
       - The full sweep then found one more of the paint-order class in the hook (the sold carton passing under the lifted gate, 144): the
         gate paints over what passes beneath it, the carton over the gate only once past its tip; and the exit lane's front carton now
         waits in its slot from frame 0. All checks CLEAN again; not rendered.
     - **★★ THE SFX LIBRARY IS NOW TIMUR'S EPIDEMIC SOUND SET (2026-10-23, STYLE §16: "from now on, use these sound effects in the videos…
       Ensure to sync all sound effects correctly").** The 14 files are kept as supplied in `Resources/sfx-epidemic/`;
       `Resources/sfx-epidemic/mkpack.sh <out dir>` cuts one clean hit per family into a video's `public/sfx/` (mono 44.1 kHz WAV, faded).
       The families keep their names and jobs (whooshsoft, whooshlong, airwoosh, swoosh, lowwoosh, sub, ping, pingshort, flick, coin, click,
       tick, data, datamid, datashort); three are new — `clock` (time passing), `type` (printing), `flash` (a snapshot or a record) — added
       to the CANONICAL `Resources/kit/SfxLayer.tsx` (gain, length, onset) and to `sfxsheet.mjs`'s peak table and approved families. thud,
       chain and chainshort stay from the old pack (the set has nothing for those jobs). Data, ping and whooshlong were already cuts of these
       files. The old pack is archived in Video 16's `out/archive/sfx-pack-before-2026-10-23/`.
       - **Sync:** a cue builder places a file by its audible ONSET, so the whoosh tables carry each file's ONSET → PEAK gap (whooshlong 5,
         swoosh 12, airwoosh 9, lowwoosh 8, whooshsoft 2; sub 6). The old table had swoosh 2 and airwoosh 21 and five hand-tuned
         PEAK_SHIFTs cancelling those errors; with the true gaps the shifts are the picture's own 1–2 f. `peakAt(s, f)` puts a file's PEAK on
         a frame (booms, flashes, coins). Every camera whoosh within ±3 f of its move's measured peak (whooshsync).
       - **Levels:** gains first by the equal-mean rule, then matched family by family to Video 15's heard levels on the rendered stems
         (`sfxlevels.py "../Video 15 — SpaceX AI Revenue"`). Equal mean misjudges sparse hits: the coin read 18 dB hot, the page turn 8.6;
         the Clock's ticks GROW through the file, so it is levelled at its loudest tick (−26 dBFS), not its mean. SFX stem peak −14.7 dBFS
         (Video 15: −15.0); full mix −22.4 mean, −4.1 peak.
       - **Video 16's new jobs:** the typewriter as 33,575 prints on the header, as the receipt feeds and as the bell scene's dates print; the
         clock under "for four years running" with a coin as each earlier year's stack completes; the camera flash on A RECORD; booms (sub)
         placed by their peak.
       - Then (same day): no bike chain under the spine's stream (~57 s), and no whoosh under the fly-through into the close (1:13 — the
         lowwoosh, confirmed from the cue list before it was removed). STYLE §16.
     - **RENDERED 2026-10-23** ("Render the master now, and glitch-check the MP4"), single tab via WMI: `out/private_equity_backlog.mp4`,
       2286 f, 76.25 s, 44.9 MB, h264 1080×1920 30 fps + AAC 48 kHz stereo; guard 0 of 5. Audio −22.4 dB mean, −4.1 dB peak (the mix probe's
       figures); after the voice, the song alone fading (−32.7 dB). On the MP4: flash CLEAN (19.2); vs fresh stills, every 4th frame, CLEAN
       (worst tile 4.6); popscan's one finding a VANISH at 1157→1158 — "A RECORD" carried out by the slide into the bell scene, traced frame
       by frame as a smooth ease (10 … 46 … 72 px a frame), past the scan's 48-px search; not a glitch, kept and reported (Video 13's class,
       never written into the excuse file). Served on 4416 via srv.us forward 30 (https://zc3ufcbzkmbeti3um5ahwqs2gu.srv.us/); a download
       through the link matched the file byte for byte (one long transfer broke and resumed).
       - ⚠ Older Bankers videos keep their own copy of the old SfxLayer; stylecheck ENGINE will now report them as differing from the kit,
         which is history, not a fault. A new video clones Video 16 (with its `public/sfx/`).
   - **Video 1's sweep** takes its 12 place ids from `PLACE_IDS` in `sweep.mjs`; update the list
     whenever the places change.
     - The caption chip is a full-width div: once the caption camera scaled it, its element box
       faked edge clips and corner collisions.
     - A Range's height is the font's whole content area: Anton at 120 px faked a hit on the label
       below it.
   - **Proven by firing (2026-09-26):** a FG candle moved into the hook caption was caught as CROSS,
     then reverted.
   - **★ "FULL INTERSECTION SWEEP" (Timur, 2026-09-26: "meaning you fully go through the video
     trying to find intersecting elements and fix them").** When he asks for one:
     - sweep EVERY frame (`node scratchpad/sweep.mjs 1 --keep`), not every 2nd or 3rd;
     - FIX every hit, then re-run until clean;
     - then look at the kept frames (`out/sweep_frames/`, half size) for shape-on-shape overlaps,
       which no probe measures.
     - It is a fix job, not a report.
   - **Three blind spots the every-3rd sweep had, closed in Video 1 (2026-09-26):**
     - **EDGE:** a label crossing the edge of a div or img of its OWN group, such as "$1.22T" 2 px
       into the Micron logo box under it. CROSS compared only different groups.
     - **LINE:** an SVG stroke through a text. A path's box holds every label on its chart, so no
       box test could see the dashed 4× gridline running through "3.8×". The probe now samples
       every visible path, line and rect with `getPointAtLength` and tests the points against the
       text's ink. A per-frame canary proves it: a line through a text must hit, and a line beside
       it must not.
     - **TEXT from 30% opacity:** it was 90%, so a crossfade's ghosted overlap never counted.
     - **SOFTCAP:** a defocused figure that still READS crossing the pinned caption or question.
       For text, that means blur under a quarter of the letter height; for a shape, under 12 px. CROSS skips every defocused item as depth. That is right for a
       glow and wrong for the race's "$1.22T", which passed about 8 px soft behind "Micron almost
       quadrupled." for 12 frames. Only the visual pass saw it. The probe now logs each item's
       layer blur (`bl`).
     - Each new check has a must-flag and a must-not-flag fixture in `sweep.mjs`.
     - **SVG text is measured by its INK in its own space.** Its element box is the whole font cell,
       and on a TILTED label (the takeaway's $100 bill) that box's axis-aligned hull "crossed" rings
       and borders the numeral never touched. The probe now takes `getBBox()` plus the font's metrics,
       maps the ink rect through `getScreenCTM`, and LINE tests stroke points in the label's own
       rotated space. A per-frame canary proves it: a line through a tilted "100" must hit, and one
       under its baseline (inside the hull, outside the ink) must not.
   - **What the visual pass of Video 1 changed (2026-09-26):**
     - **Push-past layers defocus 1.8× harder** (`blurGain` in `world.tsx`), so whatever crosses
       the caption band on its way past the lens is a glow, not letters. Push-ins and resting
       layers are unchanged.
     - **A push's incoming place gates in one frame later** (t0 + 3). At eps → cycle, the year labels
       showed a frame before the EPS bars crossed the 4 px defocus mark.
     - **An FG piece must not PARK under the watermark.** The watermark is for things passing
       beneath it. The index basket's rim sat under it for 7 s, so it moved 110 px left. Keep FG
       pieces clear of x 475–605 at the bottom.
     - **Tracking-text gaps are descender-aware** (`track.tsx` DESC_CLEAR): the "y" of "you" came
       within 5 px of "Micron" as the camera dollied in. Lines with no descender above them keep the
       approved GAP exactly.
   - **Build a TILTED piece in SVG, not HTML** (Video 1's SSD and fund statement). The probe measures HTML
     by axis-aligned boxes, which swell about 30 px at −18° and flagged a 16 px gap as a crossing. SVG texts
     carry their ink QUAD (`q`), and the sweep compares quads by the separating-axis test (canaried both
     ways). Line samples are clipped to their own SVG's viewport, so a logo's clipPath-hidden artwork is
     not "drawn".
   - **Logos are inline SVG paths** (`parts.tsx` Logo ← `brandsvg.ts`, generated from `public/brand/` by
     `scratchpad/mkbrand.mjs`; re-run it if a logo file changes). As a CSS mask the JPMorganChase wordmark
     jittered in the render (Timur, 2026-09-26). See the root CLAUDE.md Assets note for the measurement.
   - **What the pass deliberately KEEPS:** a push's incoming place shows through the outgoing
     one's blur. That is the §2.5.1 push-past depth, not an intersection, and the stronger blur
     keeps it soft.
   - **★ BLUR DOES NOT MAKE BIG TYPE UNREADABLE — A PUSH MUST NOT CARRY A FIGURE THROUGH THE
     CAPTION (Video 1, 2026-09-26).**
     - A push toward the frame's centre sends everything in the upper third straight up through
       the pinned caption band.
     - Anton at 130 px still READ at 16 px of blur. The race's "$1.22T", then "3.8×", sat behind
       "Micron almost quadrupled." for 10 frames, and the 1.8× blur only softened them.
     - The fix is geometry, not blur:
       - leave a place whose big figures sit HIGH by a slide (the race now goes on to the AI
         package with `slideR`);
       - or give its push a `tilt` (the camera rises while pushing, so the outgoing place sinks as it
         swells; the hook → chip push rises 120 px).
     - SOFTCAP now judges blur against the letter height, flagging any text blurred less than a
       quarter of its own height. It was proven by firing on the pre-fix render: it caught exactly
       the three texts seen by eye.
     - When building a place, keep its big figures out of the upper third if a push leaves it.
6. **Check:** search `Bankers/` for "100bps", "100 bps" and "market breakdowns" before every
   handback. The only hits allowed are in this file and the archive.
7. **Log each video** in `Videos/log.md`: its hook chart type, hero objects and main scene types.
   - Never open two consecutive videos with the same hook chart type or hero object.
   - Never repeat a signature composition within any five-video run (15 posts a month makes a
     stale feed the main risk).

## 4. Accuracy

- The root file's "Facts and claims" rules apply: one dataset per video, ★-flag every live figure,
  verify at primary source, and the screen follows the voice.
- Chart shapes follow real data. Say in the build summary when a series had to be approximated.
- **★ NO RELATIVE TIME IN THE SCRIPT: USE DATES [T 2026-10-01, Video 4: "don't say anything like last night in the video
  because we don't know when it'll be uploaded. Just use dates."]** The upload date is unknown, so a time word pinned to
  the day of writing is wrong by the time it airs.
  - Out: "last night", "yesterday", "today", "this week", "this year", "a year ago", "right now", "just" (as in "just
    made"), "latest quarter".
  - In: the date or the period it names: "On September 30", "Apple's June quarter", "in fiscal 2025".
  - Apply it when verifying every brief's script, before the corrected VO_SCRIPT goes back. Arm the guard against
    the relative wording, as for any other corrected line.
- **End every build with a build summary** covering:
  - what was built
  - every hard number on screen, with its source
  - asset and photo sources
  - open flags

## 5. Editorial rules — the client's hard rule: NO BIAS

- **No investment calls:** no buy/sell/hold, no price targets as advice, no "bargain" framing. This
  is educational content, not financial advice.
- **No directional lean.** Never imply what a market or stock will do. Where the market is heading
  is shown only as what markets are **pricing** (futures, FedWatch odds, consensus), attributed.
- **Honest scale:** bars start at zero, and no axis is stretched or window cropped to dramatise a
  move.
- **Equal treatment of up and down.** No villains or heroes. Politically neutral: a politician
  appears only as the source of an action.
- **No hype:** no siren or alert graphics, no flashing red. And not the page's old voice: no "banks
  vs you" cynicism.
- **Real people and brands are allowed:** photo cards, logos, flags. Photos must be real and
  sourced, never AI stand-ins, and every source goes in the build summary.
- **On-screen voice** is "we" / "us", never "I" / "me".

## 6. What changed from the original rules (2026-09-25)

Dropped, because 100bps does it differently and Timur asked for 100bps:

- **Captions:** the 4–5 word beats with a per-word brightness ramp, and the one-accent-word colour
  rule. 100bps' caption chips and hero sentences replace them.
- **Section frames:** the full-bleed blue frames carrying a title. 100bps' section flash replaces
  them, in blue.
- **End card:** the ring end card with its follow cue. The 100bps outro with the Bankers logo
  replaces it.
- **Other design rules:**
  - the watermark
  - the 36px legibility floor
  - the Reels safe-zone margins
  - the on-screen "as of" stamp
  - "THE curve" easing (100bps' own curves are used)
- **"Navy fields" ban:** gone. Dark greys now map to deep shades of the blue.

**Superseded:** the "royal" palette exploration and every earlier board, frame and demo. All are
archived in `Archive/`. The palette is §2.1.

Kept, because they are content or process rather than design: §0, §1, §3–§5, and the ban on 100bps
branding.

### Lessons, 2026-12-19 (V45 v5)
- GPU watch loops count PREV_DONE markers only; never grep for "error" (a harmless webpack cache warning matched and printed a false RENDER_FAIL).
- When copying a builder's work into the real project, copy its code, textures (public/tex) and sfx (public/sfx) together, and check that every cueAt name has a wav before rendering audio.
- (2026-12-20, V45 v6) Stations stay mounted 8 frames before and after their window, and a scene's own directionalLight is global: it lit the next and previous scenes (the "flash" on the Tesla at 43.7 s and the October room going lighter then darker at 48 s). Lights inside a station's Scene must render only inside its own window (see d46_open `lit`). After integrating, scan each cut for a brightness step 8 frames later.
- (2026-12-20) Disk: each still job bundles all of public/ (~140 MB) into /tmp. With several builders at once the disk fills: give builders TMPDIR=/dev/shm/<letter>, and clear their old still folders between rounds.
- (2026-12-20, Timur, V45 v7) A big figure that changes on screen ($1.1T to $1.45T) must change SMOOTHLY: count the number up or down in place over about 1 s, not a fast swap. The label (PEAK) appears once the count lands.
- (2026-12-20, Timur, V45 v7) A sound belongs to the moving part that makes it: a vault's sound starts when the handle starts turning (a gear/ratchet over the turn), the latch click lands as the door starts to open, the heavy rumble follows the swing. Nothing plays before the motion starts.
- (2026-12-20, Timur, V45 v7) Objects must never pass into each other (a desk lamp's shade into a monitor); check every shot of a set after moving anything. A phone's screen is clipped to the phone's rounded display, never a square plane past the frame's corners. No specular hot spots on TV screens (make the panel matte).
- (2026-12-20, V45 v7) A GPU sequence render can drop a heavy model on the FIRST frame it is mounted (the man vanished at 869 for one frame; a local still of the same frame was fine). Mount heavy models (people, GLBs) 8 f before they are needed, hidden (visible=false), and check the first frame of every such mount in the final.
- (2026-12-20, V46) Bundling on the GPU box: start the parallel render workers one at a time, or bundle once and share it. Two workers bundling at the same moment crashed one ("unsettled top-level await"), and the wrapper still joined and uploaded the 4 ranges that survived. Before any PUT, check that the joined preview has the full frame count (ffprobe nb_read_packets). An upload URL works once: a short PUT uses it up, so ask for a new one. An L40S can fail to start with no free GPU (0 credits charged); trying again worked. V46 preview: 7.25 cr.
- (2026-12-20, V45 v7) Splicing a replacement frame into an MP4: ffmpeg overlay with enable='eq(n,N)' hit the WRONG frame (1042 instead of 869). Use trim=end_frame/start_frame + concat by frame number, then re-sweep the result.
