#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const data = readFileSync(join(root, "data.json"), "utf8").trim();
const progressPath = join(root, "progress", "index.html");
const html = readFileSync(progressPath, "utf8");
const next = html.replace(
  /<script type="application\/json" id="hera-data">[\s\S]*?<\/script>/,
  `<script type="application/json" id="hera-data">\n${data}\n    </script>`
);
if (next === html) {
  console.error("Could not find hera-data script in progress/index.html");
  process.exit(1);
}
writeFileSync(progressPath, next);
console.log("Synced data.json into progress/index.html");
