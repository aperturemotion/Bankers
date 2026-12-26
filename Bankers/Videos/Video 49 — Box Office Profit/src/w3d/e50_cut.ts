// @ts-nocheck
// ★ V49 builder E (build 2) — the one place where the stadium's giant screen and the ticket booth meet. The screen's picture (the plate) is the booth's own first frame, rendered wider:
//   at the cut the plate's middle fills the frame exactly as the booth's first frame does.
export const CUT_D = 4.35, CUT_Y = 0.445, CUT_FOV = 34;       // the booth's first camera: straight on, this far from the glass's plane (z 0), at this height over the counter
export const PLATE_R = 1.43, PLATE_K = 1.16;                  // the plate's width : height, and its height in film frames (1.16 = 8 % more picture above and below)
export const PLATE_FOV = (2 * Math.atan(Math.tan((CUT_FOV * Math.PI) / 360) * PLATE_K) * 180) / Math.PI;
