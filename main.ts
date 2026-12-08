import { mkdirSync, writeFileSync } from "node:fs";

// V2 final, scorecard 95 vs V1 88: asked to write like me, it behaved exactly like me.
// Concrete scene, specific number (47 tabs), clean final twist (deadline move).
const joke =
  "I asked the AI to write like me, and it opened 47 tabs and asked if the deadline could move.";

if (!joke.trim() || joke.length > 280 || joke.includes("\n")) {
  throw new Error("joke must be one line of 1-280 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke + "\n", "utf8");
console.log(joke);
