#!/usr/bin/env node
/**
 * Writes the homepage markup into index.html so that every link, heading and
 * status is present in the initial HTML, before and without JavaScript.
 *
 *   node scripts/prerender-homepage.mjs          render <App /> into index.html
 *   node scripts/prerender-homepage.mjs --check  exit 1 if index.html is out of date
 *
 * Run it after any change under src/, then build as usual. The browser script
 * hydrates this markup; it does not replace it.
 */
import { readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "node_modules", ".prerender");
const htmlFile = path.join(root, "index.html");
const checkOnly = process.argv.includes("--check");

// Build the server entry with the project's own Vite config, so assets are
// inlined exactly as they are in the browser bundle and hydration matches.
await build({
  root,
  mode: "production",
  logLevel: "error",
  build: { ssr: "src/homepage/entry-server.tsx", outDir, emptyOutDir: true, minify: false },
});

const { render } = await import(`${pathToFileURL(path.join(outDir, "entry-server.js")).href}?t=${Date.now()}`);
const markup = render();
await rm(outDir, { recursive: true, force: true });

const slot = /<div id="root">[\s\S]*<\/div><!--\/root/;
const before = await readFile(htmlFile, "utf8");
if (!slot.test(before)) {
  console.error('index.html must contain <div id="root"></div> followed directly by the <!--/root ... --> marker.');
  process.exit(1);
}
const after = before.replace(slot, () => `<div id="root">${markup}</div><!--/root`);

if (checkOnly) {
  if (after !== before) {
    console.error("index.html is out of date. Run: node scripts/prerender-homepage.mjs");
    process.exit(1);
  }
  console.log("index.html matches the components.");
} else {
  await writeFile(htmlFile, after);
  console.log(`Prerendered ${markup.length.toLocaleString("en-GB")} characters into index.html.`);
}
