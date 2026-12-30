import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const productsSource = fs.readFileSync(
  path.join(root, "lib", "products.ts"),
  "utf8"
);

// Extract every product block's id, category, image, hoverImage
const imageMatches = [...productsSource.matchAll(/image:\s*"([^"]+)"/g)].map(
  (m) => m[1]
);
const hoverMatches = [
  ...productsSource.matchAll(/hoverImage:\s*"([^"]+)"/g),
].map((m) => m[1]);
const idMatches = [...productsSource.matchAll(/id:\s*"([^"]+)"/g)].map(
  (m) => m[1]
);

let errors = 0;

// 1. No external CDN URLs
for (const url of [...imageMatches, ...hoverMatches]) {
  if (/^https?:\/\//i.test(url)) {
    console.error(`ERROR: External CDN image found: ${url}`);
    errors++;
  }
  const diskPath = path.join(root, "public", url.replace(/^\//, ""));
  if (!fs.existsSync(diskPath)) {
    console.error(`ERROR: Missing file in public/: ${url}`);
    errors++;
  }
}

// 2. Unique primary images
const seenPrimary = new Set();
for (let i = 0; i < imageMatches.length; i++) {
  const img = imageMatches[i];
  if (seenPrimary.has(img)) {
    console.error(`ERROR: Duplicate primary image on ${idMatches[i]}: ${img}`);
    errors++;
  }
  seenPrimary.add(img);
}

// 3. Unique hover images (prevents cross-category hover leaks!)
const seenHover = new Set();
for (let i = 0; i < hoverMatches.length; i++) {
  const img = hoverMatches[i];
  if (seenHover.has(img)) {
    console.error(`ERROR: Duplicate hoverImage on ${idMatches[i]}: ${img}`);
    errors++;
  }
  seenHover.add(img);
}

console.log(
  `Audited ${idMatches.length} products (${imageMatches.length} primary, ${hoverMatches.length} hover). Errors: ${errors}`
);
if (errors > 0) process.exit(1);
