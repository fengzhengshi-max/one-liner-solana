import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "On Solana, sending money works like sending a text: a dollar lands anywhere in the world in under a second, for less than a penny.";

// The gate only accepts 1-200 characters: fail loudly instead of
// submitting an entry the scorer would mark invalid.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
