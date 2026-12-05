// Bitcoin Price Tomorrow — one number, one reason.
// Writes the call to entry.txt inside the harness output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const call =
  "$46,850 — after four straight down closes and a capitulation washout that flushed leveraged longs, Sunday's thin book and a weekend pause in ETF redemptions let short-covering reclaim Friday's close and squeeze toward the breakdown shelf.";

// Guard the brief's hard rules before writing: one exact price, short text.
function validateCall(text: string): void {
  const prices = text.match(/\$\d[\d,]*/g) ?? [];
  if (prices.length !== 1) {
    throw new Error(`Call must carry exactly one price; found ${prices.length}.`);
  }
  if (text.length > 280) {
    throw new Error(`Call must fit 280 characters; got ${text.length}.`);
  }
  if (text.includes("\n")) {
    throw new Error("Call must stay on one line.");
  }
}

validateCall(call);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), call + "\n", "utf8");
