// @ts-nocheck
// Recovered from the published Studio bundle (webpack-concatenated output; TS types were stripped by the build).
import { loadFont } from "@remotion/google-fonts/Figtree";
import { loadFont as Anton_loadFont } from "@remotion/google-fonts/Anton";
import { loadFont as ArchivoBlack_loadFont } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as Archivo_loadFont } from "@remotion/google-fonts/Archivo";
import { loadFont as JetBrainsMono_loadFont } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as InstrumentSerif_loadFont } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as InterTight_loadFont } from "@remotion/google-fonts/InterTight";
import { loadFont as BebasNeue_loadFont } from "@remotion/google-fonts/BebasNeue";

const _F = [loadFont(), Anton_loadFont(), ArchivoBlack_loadFont(), Archivo_loadFont("normal", { weights: ["600", "700"] }), JetBrainsMono_loadFont(), InstrumentSerif_loadFont("italic", { weights: ["400"] }), InterTight_loadFont("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] }), BebasNeue_loadFont()];
// ★ V40 rev 3d: every font face as one promise. Canvas print (kit canvasTex, a_tower's strap) waits for it: a canvas drawn before the
//   face loaded keeps the fallback font for the whole render in THAT tab, so tabs disagree and the print flickers frame to frame.
export const FONTS_READY = Promise.all(_F.map((x) => x.waitUntilDone())).then(() => (typeof document !== "undefined" && document.fonts ? document.fonts.ready : undefined));
export const VOICE = _F[0].fontFamily;
// ★ V42 rev 4 (Timur, 2026-12-04: "use the font that was used in the previous bankers videos … keep the capital letters"): the display
//   words are the house face Figtree in Black (900) caps, not Anton. SHOUT_K scales sizes written for Anton (Figtree caps run ~1.45× wider).
export const SHOUT = _F[0].fontFamily;
export const SHOUT_W = 900;
export const SHOUT_K = 0.8;
export const shoutTrack = (t) => Math.min(t ?? 0.02, 0.02);
const DISPLAY = _F[2].fontFamily;
export const DISPLAY_TEXT = _F[3].fontFamily;
const DATA = _F[4].fontFamily;
export const ACCENT = _F[5].fontFamily;
const SHOUT_SQUEEZE = 0.78;
// ★ V42 rev 11 (Timur, 2026-12-05: "copy exactly the fonts that they use"): the references' type, measured — a tight neo-grotesk
//   (Inter Tight 500 sentence case / 700 caps captions / 800 numbers) and Anton for the slam words.
export const SANS = _F[6].fontFamily;
export const SLAM = _F[1].fontFamily;
// ★ V42 rev 18 (Timur, 2026-12-06; CLAUDE.md editorial I.22): the references' slam face, matched glyph for glyph on R3 (CRASHED, SHUT DOWN)
//   and, squeezed to ~74 %, on R5 (WEAPONIZED) — Bebas Neue. Anton is retired for editorial films (far heavier than the reels' slam words).
export const GOTHIC = _F[7].fontFamily;
