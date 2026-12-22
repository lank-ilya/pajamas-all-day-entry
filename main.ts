import { mkdirSync, writeFileSync } from "node:fs";

// My excuse, delivered with total confidence and zero trousers.
const excuse =
  "These aren't pajamas, they're a power suit for someone whose only meeting today is with the fridge at 3 p.m.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
