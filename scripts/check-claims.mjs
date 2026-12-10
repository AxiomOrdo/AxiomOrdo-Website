#!/usr/bin/env node
/**
 * Build gate for Ordo Signal audit finding 01 — unqualified absolute claims.
 *
 * Fails the build when any page under dist/ contains an unqualified absolute
 * claim sentence that is NOT in the reviewed baseline: a proven regression,
 * not every absolute phrase. The baseline doubles as the classification
 * record for sentences that were reviewed and accepted (policy wording,
 * scoped privacy commitments and labelled illustrative copy).
 *
 *   node scripts/check-claims.mjs                      # gate: exit 1 on a new claim
 *   node scripts/check-claims.mjs --update-baseline    # write UNREVIEWED candidates; review required
 *   node scripts/check-claims.mjs --dist D --baseline B
 *
 * Fail-closed: missing dist, missing baseline or unparseable baseline all
 * exit non-zero. The rule is scripts/lib/claims.mjs — the same code the
 * measurement harness reports as finding 01.
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { unqualifiedClaims, visibleText } from "./lib/claims.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function argValue(flag, fallback) {
  const i = process.argv.indexOf(flag);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

export function listHtmlFiles(dir) {
  const out = [];
  const walk = (current) => {
    for (const name of readdirSync(current).sort()) {
      const full = path.join(current, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (name.endsWith(".html")) out.push(path.relative(dir, full).replaceAll("\\", "/"));
    }
  };
  walk(dir);
  return out;
}

/** sentence -> Set of relative files, over every built page. */
export function scanClaims(distDir) {
  const found = new Map();
  for (const rel of listHtmlFiles(distDir)) {
    const html = readFileSync(path.join(distDir, rel), "utf8");
    for (const { sentence } of unqualifiedClaims(visibleText(html))) {
      if (!found.has(sentence)) found.set(sentence, new Set());
      found.get(sentence).add(rel);
    }
  }
  return found;
}

export function runCheck(distDir, baselinePath) {
  if (!existsSync(distDir)) throw new Error(`dist not found at ${distDir} — run the build first`);
  if (!existsSync(baselinePath)) throw new Error(`claims baseline not found at ${baselinePath} (fail closed)`);
  let baseline;
  try {
    baseline = JSON.parse(readFileSync(baselinePath, "utf8"));
  } catch (error) {
    throw new Error(`claims baseline unreadable: ${error.message}`);
  }
  if (!Array.isArray(baseline.accepted)) throw new Error("claims baseline has no accepted[] list (fail closed)");
  for (const entry of baseline.accepted) {
    if (!entry.sentence || !entry.class || entry.class === "unreviewed" || !entry.note?.trim() ||
        !Array.isArray(entry.files) || !entry.files.length || entry.files.some(file =>
          typeof file !== "string" || !file.endsWith(".html") || file.startsWith("/") || /[\\:*]/.test(file) || file.split("/").includes(".."))) {
      throw new Error("Every accepted claim needs a reviewed class, rationale and exact file scope (fail closed)");
    }
  }
  const accepted = new Set(baseline.accepted.map(e => e.sentence));
  const found = scanClaims(distDir);
  const regressions = [...found].map(([sentence, files]) => ({
    sentence,
    files: [...files].filter(file => !baseline.accepted.some(entry => entry.sentence === sentence && entry.files.includes(file))),
  })).filter(entry => entry.files.length);

  const stale = [...accepted].filter((sentence) => !found.has(sentence));
  return { totalDistinct: found.size, acceptedCount: accepted.size, regressions, stale };
}

function updateBaseline(distDir, baselinePath) {
  const found = scanClaims(distDir);
  const baseline = {
    audit: "os-769b77a67413",
    rubric: "2.1.0",
    rule: "scripts/lib/claims.mjs — unqualified absolute claim sentences (finding 01)",
    policy:
      "Unreviewed candidates. Every sentence needs a reviewed classification, rationale and exact file scope before the gate can pass.",
    accepted: [...found.keys()].sort().map((sentence) => ({ sentence, class: "unreviewed", note: "", files: [...found.get(sentence)] })),
  };
  writeFileSync(baselinePath, `${JSON.stringify(baseline, null, 2)}\n`);
  console.log(`check-claims: wrote ${baseline.accepted.length} UNREVIEWED candidates to ${baselinePath}; the gate will fail until each is reviewed.`);
}

function main() {
  const distDir = path.resolve(argValue("--dist", path.join(ROOT, "dist")));
  const baselinePath = path.resolve(
    argValue("--baseline", path.join(ROOT, "seo", "claims-baseline-os-769b77a67413.json")),
  );
  try {
    if (process.argv.includes("--update-baseline")) {
      updateBaseline(distDir, baselinePath);
      return;
    }
    const result = runCheck(distDir, baselinePath);
    console.log(
      `check-claims: ${result.totalDistinct} distinct unqualified-claim sentences built, ` +
        `${result.acceptedCount} accepted in baseline, ${result.regressions.length} regression(s).`,
    );
    for (const sentence of result.stale) {
      console.log(`check-claims: note — baseline sentence no longer present (consider shrinking): "${sentence.slice(0, 100)}"`);
    }
    if (result.regressions.length) {
      for (const r of result.regressions) {
        console.error(`check-claims: NEW unqualified claim (not in baseline): "${r.sentence}"`);
        console.error(`  in: ${r.files.slice(0, 5).join(", ")}${r.files.length > 5 ? ` (+${r.files.length - 5})` : ""}`);
      }
      console.error("check-claims: FAIL — reword the sentence or review it into the baseline deliberately.");
      process.exit(1);
    }
    console.log("check-claims: PASS");
  } catch (error) {
    console.error(`check-claims: ${error.message}`);
    process.exit(1);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
