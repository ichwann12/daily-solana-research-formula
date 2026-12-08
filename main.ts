// Daily Solana Research Formula — make.fun entry.
// Writes the formula text (1-600 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula =
  "07:00 WIB cron (Python): 1) Ingest CoinGecko SOL/top-20 prices, Birdeye DEX volume+liquidity, Helius/Solscan whale flows + new tokens, Santiment/X sentiment. 2) Score tokens: 1h move, volume vs 7d median, liquidity, holder growth; GPT-5 summarises top 5 only. 3) Alert if >8% 1h move + volume 2x median, or new token >$500k liquidity + 200 holders/24h. 4) Telegram instant alerts, 07:00 WIB email digest; 1 alert/token/6h, mute 24h after 3 alerts. 5) Retry 3x backoff, stagger calls to respect rate limits, cache last good data, alert on missing feed; quiet days still log no signal.";

if (formula.length < 1 || formula.length > 600) {
  throw new Error(`Formula is ${formula.length} chars; must be 1-600`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_BOT_DIR ?? "";
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, formula, { encoding: "utf8", mode: 0o644 });
console.log(`Wrote ${formula.length} characters to ${outPath}`);
