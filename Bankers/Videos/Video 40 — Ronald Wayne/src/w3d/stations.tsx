// @ts-nocheck
// V40 stations (integrator-owned), in story order (windows.ts). Builders: A hook/line · B atari/contract/mark · C start/order/debt ·
// D house/exit/ending · E cost/sale/auction.
import { ST as hook } from "./st_hook";
import { ST as atari } from "./st_atari";
import { ST as start } from "./st_start";
import { ST as contract } from "./st_contract";
import { ST as mark } from "./st_mark";
import { ST as order } from "./st_order";
import { ST as debt } from "./st_debt";
import { ST as house } from "./st_house";
import { ST as exit } from "./st_exit";
import { ST as cost } from "./st_cost";
import { ST as ending } from "./st_ending";
import { ST as sale } from "./st_sale";
import { ST as auction } from "./st_auction";
import { ST as line } from "./st_line";
export const STATIONS = [hook, atari, start, contract, mark, order, debt, house, exit, cost, ending, sale, auction, line];
