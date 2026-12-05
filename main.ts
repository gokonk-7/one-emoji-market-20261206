// One Emoji for the Market Today — make.fun entry
// The market on 6 Dec 2026: BTC -12.6% in 24h, ETH -13.1%, ~$3.9B of
// liquidations in a day, 520,000+ traders wiped out. The day's own term
// is the liquidation FLUSH — and a flush needs a toilet.
//
// Deterministic, no network, stdlib only. Writes exactly one emoji
// (one line, no words) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "🚽";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EMOJI + "\n", "utf8");
