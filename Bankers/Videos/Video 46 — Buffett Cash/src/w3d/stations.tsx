// @ts-nocheck
// ★ V45 v5 (2026-12-19, Timur's v4 notes): fourteen stations, each place used once (rule 15), V41-level detail with CC0 PBR textures.
//   hook/lineT armored truck (H, 4000) · listing Nasdaq studio + closing warehouse (A, -3000 z) · peak/post/open the desk (D, 800)
//   news/dec4/now street, shop window, the one tower shot (N, -400/-800/0) · vault (V, 1600) · rocketcar Starbase + Tesla (L, 2400)
//   oct/fair October room + money hall (W, 3200/3240).
import { ST as hook } from "./st_hook";
import { ST as listing } from "./st_listing";
import { ST as closing } from "./st_closing";
import { ST as peak } from "./st_peak";
import { ST as post } from "./st_post";
import { ST as news } from "./st_news";
import { ST as vault } from "./st_vault";
import { ST as rocketcar } from "./st_rocketcar";
import { ST as open } from "./st_open";
import { ST as oct } from "./st_oct";
import { ST as dec4 } from "./st_dec4";
import { ST as now } from "./st_now";
import { ST as fair } from "./st_fair";
import { ST as lineT } from "./st_lineT";
export const STATIONS = [hook, listing, closing, peak, post, news, vault, rocketcar, open, oct, dec4, now, fair, lineT];
