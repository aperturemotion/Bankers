// @ts-nocheck
// ★ V48 hook — the print of the gift tag frozen in the ice: CHRISTMAS / +9.1% on cream card, gold rules, brass eyelet, holly (moved here from the old house scene)
import { canvasTex, cardBase, txt, FIG } from "./a48_kit";
import { TAG } from "./i48_lay";
const TW = 3072, TH = Math.round((3072 * TAG.h) / TAG.w);
export const tagTex = () => canvasTex("a48_bigtag", TW, TH, (c, w, h) => {
  cardBase(c, w, h, 7); const k = h * 0.24, i = 62;
  c.strokeStyle = "#B8893A"; c.lineWidth = 16; c.beginPath(); c.moveTo(i, h - i); c.lineTo(w - i, h - i); c.lineTo(w - i, k + i * 0.45); c.lineTo(w - k - i * 0.45, i); c.lineTo(k + i * 0.45, i); c.lineTo(i, k + i * 0.45); c.closePath(); c.stroke();
  c.lineWidth = 5; const j = 98; c.beginPath(); c.moveTo(j, h - j); c.lineTo(w - j, h - j); c.lineTo(w - j, k + j * 0.45); c.lineTo(w - k - j * 0.45, j); c.lineTo(k + j * 0.45, j); c.lineTo(j, k + j * 0.45); c.closePath(); c.stroke();
  // the eyelet's brass ring
  c.lineWidth = 34; c.strokeStyle = "#C79A48"; c.beginPath(); c.arc(w / 2, h * 0.085, h * 0.047, 0, 7); c.stroke();
  // holly in the two lower corners: leaves with a midrib, berries
  for (const s of [-1, 1]) { c.save(); c.translate(w / 2 + s * (w / 2 - 300), h * 0.262); c.scale(s, 1); for (const a of [-0.5, 0.35]) { c.save(); c.rotate(a); c.fillStyle = "#1F5A3A"; c.beginPath(); c.moveTo(0, 0); for (let q = 0; q < 4; q++) c.quadraticCurveTo(-(20 + q * 38), 22, -(38 + q * 38), 46 - q * 6); c.lineTo(-190, 0); for (let q = 3; q >= 0; q--) c.quadraticCurveTo(-(38 + q * 38), -22, -(q * 38), q ? -(46 - q * 6) : 0); c.fill(); c.strokeStyle = "#7DB08C"; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(-180, 0); c.stroke(); c.restore(); } c.fillStyle = "#B81E28"; for (const [x, y] of [[8, -8], [26, 20], [-8, 26]]) { c.beginPath(); c.arc(x, y, 19, 0, 7); c.fill(); } c.restore(); }
  txt(c, "CHRISTMAS", w / 2, h * 0.35, 296, { w: 800, color: "#12325F", track: 18 });
  c.font = `800 1000px ${FIG}`; const fit = Math.min(980, (1000 * (w - 400)) / c.measureText("+9.1%").width); txt(c, "+9.1%", w / 2, h * 0.865, fit, { w: 800, color: "#A3141F" });
});
