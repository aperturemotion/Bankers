# V46 Buffett Cash — sources (checked 2026-12-20)

## Primary
- Berkshire Hathaway Form 10-Q, quarter ended Sep 30, 2026:
  https://www.sec.gov/Archives/edgar/data/1067983/000119312526452412/brka-20260930.htm
  - Insurance and Other: cash and cash equivalents $36,034M; short-term investments in U.S. Treasury Bills $336,735M.
  - Railroad, Utilities and Energy: cash and cash equivalents $4,666M.
  - Payable for purchases of U.S. Treasury Bills: $20,489M (purchases in September that settled in October).
  - MD&A: cash, cash equivalents and Treasury Bills of insurance and other businesses **$352.3B, net of payables for purchases** — the figure the film uses.
- Berkshire Q3 2026 earnings release (Exhibit 99.1, Nov 7, 2026):
  https://www.sec.gov/Archives/edgar/data/1067983/000119312526452530/brka-ex99_1.htm
  - BNSF operating earnings after tax $1,729M; insurance investment income $2,734M; total operating earnings $12,705M.
- U.S. Treasury, Daily Treasury Bill Rates, 2026 (13-week bill, Nov 30, 2026): bank discount 4.21%, coupon equivalent 4.31%.
- berkshirehathaway.com/news/dec0126.pdf (Warren E. Buffett died Dec 1, 2026), sep1826.pdf, may0525.pdf (Greg Abel CEO from Jan 1, 2026).

## OUR MATH (from the two datasets above; not stated in any filing)
- Bills share of gross cash + bills: 336,735 / 377,435 = 89.2% → "about nine of every ten dollars".
- $352.3B × 4.31% (coupon equivalent) = $15.18B a year before tax → "about fifteen billion".
- ÷ 365 = $41.6M a day → "about forty-two million" / $42M PER DAY.
- After 21% tax: $12.0B a year ≈ $3.0B a quarter vs BNSF $1.73B (Q3 2026) → "more than its own railroad".
- $10,000 13-week bill at the 4.21% discount rate: 10,000 × (1 − 0.0421 × 91/360) = $9,894 → +$106.

## Look
- Berkshire Hathaway wordmark on the vault door, US Treasury seal on the bill stacks, BNSF logo on its bar (logos allowed on real carriers, CLAUDE.md 2026-12-19 rule 11).
- PBR textures: Poly Haven / ambientCG CC0 (listed per station in PLAN.md).
- Song: 711.mp3 (V38/V45 bed).

## Style 3 revision (2026-12-22, Timur's notes)
- Photo of Greg Abel: Wikimedia Commons "File:Greg Abel.jpg" by Tankforwin (own work, 27 Oct 2025), CC BY-SA 4.0 —
  https://commons.wikimedia.org/wiki/File:Greg_Abel.jpg (original https://upload.wikimedia.org/wikipedia/commons/4/4e/Greg_Abel.jpg).
  Shown unaltered (cropped only by its rounded frame), credited on screen under the photo ("Photo: Tankforwin, CC BY-SA 4.0").
  File: public/photo/greg_abel_commons.jpg (inlined in src/bnx/photo_abel.gen.ts for the Studio).
- Bell toll under the RIP stone: public/sfx/belltoll.wav, our own additive synthesis (scratchpad/synth_bell.py; no third-party audio).
  The CC0 Commons recording "Cloche Marcel Notre Dame de Paris.ogg" (M4RC3LNOTES) was chosen but upload.wikimedia.org answered 429
  (rate limit) every time; swap it in when it downloads.
- Calendar: drawn after Timur's reference photo (ref/timur_calendar_ref.png); December 2026 grid (Dec 1 = Tuesday).
- Filing node: the real cover wording of Berkshire's Form 10-Q for the period ended September 30, 2026 (SEC filing above), set in our own design.

## Revision 2026-12-22 (Timur's second S3 note)
- 10-Q cover (public/photo/brk_10q_q3_2026_cover.jpg, in src/bnx/filing_assets.gen.ts): the cover page of Berkshire Hathaway Inc.'s
  Form 10-Q for the quarter ended September 30, 2026, berkshirehathaway.com/qtrly/3rdqtr26.pdf (a public SEC filing), resized to 900 px.
- Berkshire Hathaway wordmark (public/photo/berkshire_wordmark_ink.svg): Wikimedia Commons File:Berkshire_Hathaway.svg, a text-only logo
  (public domain as text below the threshold of originality; a trademark of Berkshire Hathaway Inc.), recoloured to navy #0A1E3C.
- Crumble under the RIP stone (public/sfx/crumble.wav), ★ replaced 2026-12-22 (third note: "sounds like a bulldozer"): one CC0
  recording by Joseph SARDIN, BigSoundBank.com #1634 "Wheelbarrow of limestone, reversed", the 5.60–7.45 s span (a fine gravel pour),
  high-passed at 200 Hz, faded; 1.85 s. (Was our mix of #580, #1634 and #1837 with a thump.)
- RIP headstone: drawn after Timur's reference photo (ref/timur_rip_ref.png). T-bill flow: after his wallet-flow reference
  (ref/timur_flow_ref_wallet.png); the T-bill icon is our own drawing with its real wording.
- **Third note (2026-12-22), real photos in place of drawings:**
  - US Treasury Building, Washington, D.C.: photo by Carol M. Highsmith, Library of Congress, LCCN 2011631001 (public domain);
    sky removed and cropped below the flag (scratchpad tools/sky.py).
  - Stock certificate: Chicago, Burlington & Quincy Railroad Co., 100 shares, 1885, engraved by American Bank Note Co. (public
    domain), Wikimedia Commons "File:Aktie_Chicago_Burlington.jpg" (3840-px rendition); scan edge cropped. CB&Q is a BNSF predecessor.
  - Locomotive: BNSF #5984, GE ES44AC, Rozet, Wyoming, 2018 — photo by **James St. John, CC BY 2.0** (Flickr 29059077408 via
    Wikimedia Commons); cut out of its background, trailing unit removed. Credit required: in CAPTION.txt.
- Animation smoothness: measured from ref/ref_for_animations.mp4 (Timur's reference; only its easing is used).

- **Fifth note (2026-12-22), sounds** (mixed by scratchpad/mix_sfx5.py; the bell and the old crumble are no longer played):
  - Notes landing (cashland1, cashland2, cashheavy.wav): Epidemic Sound, "Paper, Impact, Money, Notes, Bills, Wad, Throw Down On Surface"
    01 and 02, downloaded for this video only (licence: one download, one video).
  - Headstone out of the ground (unearth.wav): Epidemic Sound "Designed, Rumble, Earth, Growing, Raising From Ground" (this video only),
    with CC0 BigSoundBank.com recordings by Joseph SARDIN: #0580 Tombstone opening, #1305 Dig with a shovel, #1634 Wheelbarrow of
    limestone reversed, #1837 Jumping on dirt road 1.
