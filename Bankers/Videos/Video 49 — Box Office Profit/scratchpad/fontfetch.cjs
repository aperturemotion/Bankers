// every Google font file the film asks for → public/fonts/gf (used by src/bnx/fontlocal.ts while rendering)
const fs = require("fs"), { execFileSync } = require("child_process"), U = new Set();
global.FontFace = class { constructor(f, u) { U.add(u.match(/url\((.*?)\)/)[1]); } load() { return Promise.resolve(); } }; global.document = { fonts: { add() {} } }; global.window = global.window || {};
const G = (n) => require(`@remotion/google-fonts/${n}`).loadFont;
G("Figtree")(); G("Anton")(); G("ArchivoBlack")(); G("Archivo")("normal", { weights: ["600", "700"] }); G("JetBrainsMono")(); G("InstrumentSerif")("italic", { weights: ["400"] });
G("PlusJakartaSans")("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] }); G("Newsreader")("normal", { weights: ["400", "600", "700"], subsets: ["latin"] }); G("Caveat")("normal", { weights: ["500", "700"], subsets: ["latin"] });
const l = [...U]; console.log(l.length, "files"); for (const u of l) { const o = "public/fonts/gf/" + u.split("/").pop(); if (!fs.existsSync(o)) execFileSync("curl", ["-sf", "--retry", "4", "-m", "30", "-o", o, u]); }
