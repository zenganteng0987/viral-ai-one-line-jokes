import { mkdirSync, writeFileSync } from "node:fs";

const JOKE: string =
  "I asked the AI for an original joke, so it apologized, hallucinated a punchline, and then asked me to rate the apology.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
