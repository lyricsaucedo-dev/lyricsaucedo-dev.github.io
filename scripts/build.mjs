import { cp, mkdir, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const MAX_BYTES = 25 * 1024 * 1024;

const INCLUDE = [
  "index.html",
  "404.html",
  "bio.css",
  "bio.js",
  "links.js",
  "favicon.ico",
  "robots.txt",
  "sitemap.xml",
  "_redirects",
  "_headers",
  "CNAME",
  "assets",
  "portfolio",
  "outis",
];

async function walk(dir, files = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full, files);
    else files.push(full);
  }
  return files;
}

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

for (const name of INCLUDE) {
  await cp(path.join(root, name), path.join(dist, name), { recursive: true });
}

const skipped = [];
const oversized = [];
for (const file of await walk(dist)) {
  const info = await stat(file);
  if (info.size > MAX_BYTES) {
    skipped.push({ file: path.relative(dist, file), size: info.size });
    await rm(file);
  }
}

if (skipped.length) {
  console.warn("Skipped files over Cloudflare Pages' 25 MiB limit:");
  for (const item of skipped) {
    console.warn(`  ${item.file} (${(item.size / (1024 * 1024)).toFixed(2)} MiB)`);
  }
}

for (const file of await walk(dist)) {
  const info = await stat(file);
  if (info.size > MAX_BYTES) oversized.push(file);
}

if (oversized.length) {
  throw new Error("Build output still contains files over 25 MiB.");
}

console.log(`Built ${dist}`);
