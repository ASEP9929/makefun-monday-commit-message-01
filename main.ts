// The Monday Morning Commit Message — u-carbon-forge-the-monday-morning-commit-message-e1c0ff59
// Writes one single-sentence git commit message to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "fix: prod broke Monday because my temporary Friday hotfix survived the weekend and got promoted to load-bearing architecture";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
