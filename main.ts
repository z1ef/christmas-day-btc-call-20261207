// Christmas Day Bitcoin Call — one forecast, one case.
//
// Facts as of 2026-12-07 ~11:52 CST (all checked live at build time):
// - BTC spot $47,079 (CoinGecko), +6.6% in 24h, -22.1% in 7 days,
//   -38.0% in 30 days, -62.7% from the $126,080 all-time high (Oct 6 2025).
// - Dec 5 low was about $41,000; the rebound to $47,079 is ~+15% off that
//   low, driven by $239M of liquidations in 24h, $148M of them shorts —
//   a short squeeze, not fresh spot buying.
// - US spot BTC ETFs: -$715.6M on Dec 3 (IBIT -$420.4M, FBTC -$203.6M),
//   -$535.7M on Dec 4 (IBIT -$528M); November total -$6.2B, the worst
//   month since the ETFs launched. ETH ETFs: 15 straight days of outflows.
// - Fed decision Dec 9: a 25bp hike to 4.00-4.25% is priced at ~95.6%
//   (CME FedWatch); Nov CPI follows Dec 10. Fear & Greed index: 8/100.
// - Next resistance: the $47,000 weekend high, then $50,000.
//
// The call is derived, not guessed: $47,079 x 1.04 = $48,962, rounded to
// $49,000. The +4% is the base case — a grind toward the $50,000 test
// that stalls there on thin holiday liquidity with no ETF inflow
// catalyst, rather than a V-shape reclaim or a fresh leg down.

const ENTRY_TEXT =
  "Bitcoin trades at $47,079 on Dec 7, up 6.6% in 24 hours after touching about $41,000 on Dec 5 — a 15% snapback driven by $239M of liquidations, $148M of them shorts, not spot buying. The damage is real: US spot ETFs lost $715.6M on Dec 3 and $535.7M on Dec 4, $6.2B in November, a record, and the Fed is priced at 95.6% to hike 25bp on Dec 9. But the hike is already priced in, fear is 8/100 (extreme), and the selling looks exhausted: the Dec 5 low held. Base case: BTC grinds toward the $50,000 test, stalls on thin holiday liquidity with no ETF inflow catalyst, and settles near $49,000 — $47,079 x 1.04. Call: $49,000 on Christmas Day, range $45,000-$52,000, confidence 55%. Wrong if BTC closes below $42,000 before Dec 20, or if two straight days of ETF inflows over $300M point to $52,000+.";

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grader runs with working directory / (read-only) and
// MAKEFUN_OUTPUT_DIR=/output, so never write a relative path: resolve
// the output directory from the environment and write entry.txt there.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
const ENTRY_PATH = join(OUTPUT_DIR, "entry.txt");

writeFileSync(ENTRY_PATH, ENTRY_TEXT, "utf8");

// Read-back verification: the file the judge scores must contain exactly
// the forecast text and nothing else — no trailing newline. The gate
// requires 1-800 characters of non-whitespace UTF-8 text. Fail loudly
// instead of silently leaving a malformed entry behind.
const written = readFileSync(ENTRY_PATH, "utf8");
if (written !== ENTRY_TEXT) {
  throw new Error(
    `entry.txt mismatch: expected ${JSON.stringify(ENTRY_TEXT)} ` +
      `but found ${JSON.stringify(written)}`,
  );
}
if (written.length < 1 || written.length > 800 || !/\S/.test(written)) {
  throw new Error(
    `entry.txt must be 1-800 non-whitespace chars, got ${written.length}`,
  );
}

console.log(`Wrote ${written.length} chars to ${ENTRY_PATH}`);
