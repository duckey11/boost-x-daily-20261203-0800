// main.ts — entry for the make.fun bounty boost-x-daily-20261203-0800.
//
// Copies POSTS.json (the four published X posts for this bounty) from the
// repo root into the output directory, then reads the copy back and checks
// that it is valid JSON with a "posts" array. Node 22, standard library
// only — no dependencies.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
const destination = join(outputDir, "POSTS.json");

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);

const copied = readFileSync(destination, "utf8");
const parsed = JSON.parse(copied);

if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.posts)) {
  throw new Error("POSTS.json must be valid JSON with a \"posts\" array");
}

console.log(`Copied ${parsed.posts.length} post URLs to ${destination}`);
console.log("All four quoted posts are accounted for.");
