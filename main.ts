import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// BTC Tomorrow: Sharpest Price Call Wins —
// BTC flushed $51,108 (Dec 4 16:00 UTC) to $41,334 (Dec 5 13:00 UTC),
// then bounced and reclaimed the 61.8% retrace at $47,375
// and is now coiling $46,500-$48,600 around it. The call: holding
// $47,375 turns the level that capped the recovery into the springboard,
// and thin midweek books carry price to the next shelf, the 78.6%
// retrace at $49,000. Wrong on an hourly close below $46,221.
const line =
  "BTC closes Tuesday 8 December at $49,000, the 78.6% retrace of the $51,108-$41,334 flush. The bounce reclaimed the 61.8% level at $47,375 and coils $46,500-$48,600 around it; holding it opens $49,000. Wrong on an hourly close below $46,221, the 50% retrace.";

// The gate is 1-400 characters: refuse to write anything outside it,
// so a bad edit can never ship an invalid entry.
if (line.length < 1 || line.length > 400 || line.trim().length === 0) {
  throw new Error(`entry is ${line.length} chars, outside the 1-400 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, line, "utf8");

// Round-trip check: read the file back and refuse to finish if what
// landed on disk is not exactly the line, so a partial write or an
// encoding slip (multi-byte characters, truncated output) can never
// pass silently.
if (readFileSync(outPath, "utf8") !== line) {
  throw new Error("entry.txt does not match the line after write");
}
