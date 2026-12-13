import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I didn't drop the connection - I staged an intervention: 47 devices, a microwave screaming at 2.4GHz, and even your fridge demanded custody of my bandwidth.";

if (line.length < 1 || line.length > 200 || line.includes("\n") || line.includes("\r")) {
  throw new Error(`Invalid entry: ${line.length} characters`);
}
if (line !== line.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to ${join(outputDir, "entry.txt")}`);
