// Your Dog's One-Line Yelp Review of Living With You
// A program that writes one line (<= 199 chars) to /output/entry.txt:
// a Yelp-style review of living with its owner, from the dog's point of view.

import { mkdirSync, writeFileSync } from "node:fs";

// The review: one specific household detail (the Roomba he apologises to,
// the couch spot he vacates at 9 p.m.), dog reasoning end to end, Yelp shape
// (stars up front, verdict at the end) without crowding out the joke.
const LINE =
  "★★★★☆ He apologizes to the Roomba when he bumps it, then steps over me like furniture. Four stars. The warm couch spot he vacates at 9 p.m. is excellent.";

if ([...LINE].length > 199) {
  throw new Error("review exceeds the 199-character cap");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
