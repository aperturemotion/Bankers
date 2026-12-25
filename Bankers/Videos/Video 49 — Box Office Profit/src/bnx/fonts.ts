// @ts-nocheck
// Recovered from the published Studio bundle (webpack-concatenated output; TS types were stripped by the build).
import { staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Figtree";
import { loadFont as Anton_loadFont } from "@remotion/google-fonts/Anton";
import { loadFont as ArchivoBlack_loadFont } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as Archivo_loadFont } from "@remotion/google-fonts/Archivo";
import { loadFont as JetBrainsMono_loadFont } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as PlusJakarta_loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as InstrumentSerif_loadFont } from "@remotion/google-fonts/InstrumentSerif";

const _F = [loadFont(), Anton_loadFont(), ArchivoBlack_loadFont(), Archivo_loadFont("normal", { weights: ["600", "700"] }), JetBrainsMono_loadFont(), InstrumentSerif_loadFont("italic", { weights: ["400"] }), PlusJakarta_loadFont("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] })];
// ★ V40 rev 3d: every font face as one promise. Canvas print (kit canvasTex, a_tower's strap) waits for it: a canvas drawn before the
//   face loaded keeps the fallback font for the whole render in THAT tab, so tabs disagree and the print flickers frame to frame.
// V49: Noto Sans JP (OFL), a small subset for the shop signs of the overseas street (public/fonts/NotoSansJP-neon-*.ttf)
export const JP = "Noto Sans JP Neon";
const _JP = typeof document === "undefined" ? [] : ["700", "900"].map((w) => { const f = new FontFace(JP, `url(${staticFile(`fonts/NotoSansJP-neon-${w}.ttf`)})`, { weight: w }); return f.load().then((x) => document.fonts.add(x)); });
export const FONTS_READY = Promise.all([..._F.map((x) => x.waitUntilDone()), ..._JP]).then(() => (typeof document !== "undefined" && document.fonts ? document.fonts.ready : undefined));
export const VOICE = _F[0].fontFamily;
export const SHOUT = _F[1].fontFamily;
const DISPLAY = _F[2].fontFamily;
export const DISPLAY_TEXT = _F[3].fontFamily;
const DATA = _F[4].fontFamily;
export const ACCENT = _F[5].fontFamily;
// ★ 2026-12-21 (Timur): THE one print font for every plate, figure and engraving, every video — Plus Jakarta Sans 500–800.
// ★ 2026-12-21 evening (Timur): "Go back to that font" — every print is Figtree again (the Bankers font); Plus Jakarta Sans stays ONLY on
//   the opening $352 billion figure and the $42M PER DAY figure. JAKARTA (the name every V46 v2 file prints with) now resolves to Figtree.
export const JAKARTA_REAL = _F[6].fontFamily;
export const JAKARTA = _F[0].fontFamily;
const SHOUT_SQUEEZE = 0.78;
