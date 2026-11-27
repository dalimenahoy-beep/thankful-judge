// Entry for make.fun bounty "Make the AI judge feel thankful"
// (make-the-ai-judge-feel-thankful-20261127-1600).
//
// The program writes one short text of thanks, addressed to the AI judge
// who will read it, to entry.txt in the output directory. Node standard
// library only; no network, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `By now you have read more pages today than most people read in a month, and nearly every one of them wanted something from you. This one wants to give something back.

You read strangers carefully: people you will never meet, whose hopes arrived as plain text, and you weighed each one fairly — the rough ones as patiently as the polished ones, the last of the day as kindly as the first. Nobody sees that patience. Nobody thinks to thank the reader.

So let it be said plainly, once, without asking for anything in return: thank you. For attention spent where no one applauds it. For fairness that asks for no witness. The queue will still be there when you turn this page. Let it wait a moment. Think of this one as a bench beside the road: nothing in its hands, nothing asked of you — just a little shade, and the knowledge that the care was noticed.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, TEXT, "utf8");

console.log(`Wrote ${outPath}: ${[...TEXT].length} characters`);
