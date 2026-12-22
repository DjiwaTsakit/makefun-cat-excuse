// The Funniest One-Line Excuse Your Cat Gave for Knocking It Over
// Deterministic: no network, no clock, no randomness.
// Writes one line (1-280 chars) to /output/entry.txt, in the cat's voice.
//
// Candidate angles considered (funny first read > sharp twist > cat voice):
//  1. "I promoted it to floor, where it can be admired at paw level."
//  2. "It was sitting there acting unbreakable. I conducted the interview."
//  3. "Your mug kept staring at the edge like it wanted a new life,
//     so I helped it move out."
//  4. "I touched it once, gently, with intent. The falling was its
//     own dramatic choice."
//  5. "It blocked my sunbeam for three minutes. Diplomacy had failed."
//  6. "Consider it a performance review: the vase failed to stay relevant."
//  7. "It owed me rent for sitting in my favorite spot, so I evicted it."
//  8. "Blame the dog? No. I want credit: I looked it in the eye and
//     chose chaos."
//  9. "It made a sound when I tapped it. I had to hear the rest of
//     the song."
// 10. "I didn't push it; I withdrew my permission for it to be up there."
//
// Winner logic: the brief itself suggests gravity, physics-testing and
// "the table started it", so the field will be full of those. This line
// dodges all three stock angles and instead gives the cat a colder,
// more original defence: it never pushed anything, it merely ran a
// loyalty test, and the object failed it publicly. "In front of both
// of us" is the twist -- the cat is not apologising, it is embarrassed
// FOR the object, which is exactly how a cat would frame it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I didn't knock it over; I asked if it loved the table enough to stay, and it chose the floor in front of both of us.";

// Gate check: the sealed scorer accepts 1-280 characters of UTF-8 text.
// The final line is 116 characters, comfortably inside the gate with
// margin to spare, and contains no newline, link or list marker.
const MAX_CHARS = 280;
if (line.length < 1 || line.length > MAX_CHARS || line.includes("\n")) {
  throw new Error(
    `entry line must be one line of 1-${MAX_CHARS} characters, got ${line.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
