// The Bankers EDITORIAL REEL palette (CLAUDE.md, 2026-12-03 section A): the references' red → the logo blue, black → navy-black,
// white → blue-tinted paper white, yellow highlighter → light blue marker.
export const C = {
  blue: "#005DC8", // the logo blue — the references' red card
  blueDeep: "#003470",
  navy: "#00112A", // the references' black card (never pure black)
  navyLift: "#062B5C",
  ink: "#001C3C", // type on white
  paper: "#F5F9FD", // the references' white card
  paperEdge: "#DCE7F5",
  light: "#4D8ED9",
  marker: "#7FB4F2", // the highlighter + corner dots + frame accents
  hot: "#B3CEEF",
  white: "#FFFFFF",
  red: "#D7263D", // loss/failure words only, ≤ 3 a film
  credit: "rgba(255,255,255,0.55)",
  creditOnLight: "rgba(0,28,60,0.5)",
};
export type CardBg = "blue" | "navy" | "white";
export const isLight = (bg?: CardBg) => bg === "white";
export const W = 1080, H = 1920;
export const CAP_Y = 1300; // small caps caption centre (lower middle, above the watermark at 1745)
