// Funniest CAPTCHA One-Liner (remake): a fresh angle from the original.
// The CAPTCHA speaks in its own voice — suspicious, faintly smug, and
// fake-polite. It asks the human to find their dignity in the grid,
// declares the answer incorrect, and thanks them for looking anyway:
// the sting is that there was nothing to find.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Prove you're human: select all squares containing your dignity. Incorrect — there were none, but thank you for looking.";

const chars = [...line].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("entry must be a single trimmed line");
}
// Gate guard: the joke must stay the machine speaking to the human —
// an instruction, a verdict, and fake-polite thanks, all in one line.
if (!line.startsWith("Prove you're human:") || !line.includes("Incorrect")) {
  throw new Error("entry must keep the CAPTCHA voice: instruction + verdict");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
