import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: swapped the generic health check for a readiness probe and
// landed the joke on replicas, so the damage sounds like a real incident.
const line =
  "The readiness probe kept failing, so I made it return healthy; Kubernetes promoted my optimism to every pod, and the outage now has replicas.";

if (!line.trim()) {
  throw new Error("entry must not be blank");
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}
if (line.length > 180) {
  throw new Error(`entry is ${line.length} characters; the limit is 180`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`Wrote entry.txt (${line.length} characters)`);
