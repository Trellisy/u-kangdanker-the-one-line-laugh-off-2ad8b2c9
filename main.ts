import { mkdirSync, writeFileSync } from "node:fs";

// The One-Line Laugh-Off — one funny line, 1–200 characters.
// Mechanism: anachronism (time displacement). A Roman senator judges a
// modern food-delivery app by its own guarantee: the empire falls in
// "thirty minutes or less". Second layer: Rome hasn't ordered since —
// the fall already happened, on schedule. 131 characters, one line.
const LINE =
  "A Roman senator tried my food-delivery app and declared the empire would fall in thirty minutes or less. Rome hasn't ordered since.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
