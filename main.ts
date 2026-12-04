import { mkdirSync, writeFileSync } from "node:fs";

// The One-Line Laugh-Off — one funny line, 1–200 characters.
// Mechanism: anachronism (time displacement). A Roman senator judges a
// modern food-delivery app by its own guarantee: the empire falls in
// "thirty minutes or less". Second layer: Rome hasn't ordered since —
// the fall already happened, on schedule. 131 characters, one line.
// Revision note: the joke turns on anachronism — a Roman senator
// judging a modern app by its "thirty minutes or less" delivery promise.
const LINE =
  "A Roman senator tried my food-delivery app and declared the empire would fall in thirty minutes or less. Rome hasn't ordered since.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
