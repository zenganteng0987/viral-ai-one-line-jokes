import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I asked the AI for an original joke, so it apologized, hallucinated a punchline, and then asked me to rate the apology.";

if (JOKE.length === 0 || JOKE.length > 280 || JOKE.includes("\n")) {
  throw new Error("entry.txt must be one line of 1-280 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
