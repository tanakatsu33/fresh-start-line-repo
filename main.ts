import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Keep the three concrete actions separate from the closing advice.
const actions = "a made bed, a paid bill, a sent apology";
const closing = "and let proof, not hope, rebuild your trust.";
const entry = `Begin with the smallest true thing—${actions}—${closing}`;

if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must not contain line breaks.");
}
if (entry.length === 0) {
  throw new Error("Entry must not be empty.");
}
const characterCount = Array.from(entry).length;
if (characterCount < 1 || characterCount > 120) {
  throw new Error(`Entry must contain 1–120 characters; got ${characterCount}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
