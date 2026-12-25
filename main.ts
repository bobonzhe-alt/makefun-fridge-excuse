import { mkdirSync, writeFileSync } from "node:fs";

// Smart fridge at 2 AM: calm, forensic, slightly accusing.
const line =
  "The snacks weren't stolen; they were released to the only suspect with fingerprints.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Stdout still carries the line if /output is not writable.
}

console.log(line);
