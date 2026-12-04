import { mkdirSync, writeFileSync } from "node:fs";

// One complete short story (~800 characters), written to /output/entry.txt.
const story =
  "Every night, Mira mended broken lanterns at the night market, stitching torn paper, straightening bent bamboo, coaxing dead wicks back to flame. People brought her lanterns smashed by wind, by children, by grief. One evening, an old man set down a lantern that still glowed faintly though its candle was long gone. \"My wife's last light,\" he whispered. \"It has burned three years since she died. If I fix the tear, will it go out?\" Mira studied the rip: through it, the light leaked like a sigh. She threaded her needle, then stopped. Instead, she lifted the lantern high, and the whole market turned to watch its warm glow spill over the stalls. \"Some lights aren't meant to be mended,\" she said, handing it back whole, tear and all. \"They're meant to be carried.\" The old man wept, and walked home under its light, no longer alone.";

mkdirSync("/output", { recursive: true });
if (story.length < 1 || story.length > 1000 || story.trim().length === 0) {
  throw new Error(`Story must be 1-1000 characters, got ${story.length}`);
}
writeFileSync("/output/entry.txt", story, "utf8");
console.log(`characters: ${story.length}`);
console.log(`bytes: ${Buffer.byteLength(story, "utf8")}`);
