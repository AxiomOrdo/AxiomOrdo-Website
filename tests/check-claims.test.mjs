/**
 * Hermetic tests for the claims build gate (scripts/check-claims.mjs).
 *
 * Proves both directions the approval requires: the gate passes a clean build
 * and FAILS the build when a new unqualified absolute claim appears.
 * Fixtures are written to a temp dir — no dependency on dist/ or the real
 * baseline.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, rmSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { runCheck } from "../scripts/check-claims.mjs";
import { unqualifiedClaims, decodeEntities, visibleText } from "../scripts/lib/claims.mjs";

const SCRIPT = fileURLToPath(new URL("../scripts/check-claims.mjs", import.meta.url));

test('HTML extraction decodes entities once and honours valid script closing tags', () => {
  assert.equal(decodeEntities('&amp;lt;'), '&lt;');
  assert.equal(visibleText('<p>Ordinary page.</p><script>We guarantee results.</script ><p>Visible answer.</p>'), 'Ordinary page. Visible answer.');
});

function fixture(pages, baselineSentences) {
  const dir = mkdtempSync(path.join(tmpdir(), "claims-gate-"));
  const dist = path.join(dir, "dist");
  mkdirSync(dist, { recursive: true });
  for (const [name, html] of Object.entries(pages)) {
    writeFileSync(path.join(dist, name), html);
  }
  const baseline = path.join(dir, "baseline.json");
  writeFileSync(
    baseline,
    JSON.stringify({
      accepted: (baselineSentences ?? []).map((sentence) => ({ sentence, class: "test", note: "Fixture review", files: ["index.html"] })),
    }),
  );
  return { dir, dist, baseline };
}

test("passes when every claim sentence is in the reviewed baseline", () => {
  const sentence = "The homepage is always assessed.";
  const f = fixture({ "index.html": `<p>${sentence}</p><p>Ordinary copy with no promise.</p>` }, [sentence]);
  try {
    const result = runCheck(f.dist, f.baseline);
    assert.equal(result.regressions.length, 0);
    assert.equal(result.totalDistinct, 1);
  } finally {
    rmSync(f.dir, { recursive: true, force: true });
  }
});

test('a timing condition or unrelated disclaimer cannot hide a guarantee', () => {
  for (const sentence of [
    'We guarantee first place within one day.',
    'We guarantee 100% compliance when you buy our report.',
    'We do not guarantee rankings, but we always deliver instant results.',
    'We may discuss scope, and we guarantee instant results.',
    'We do not guarantee rankings and we guarantee sales.',
    'We do not guarantee rankings and guarantee sales.',
    'Our service guarantees top rankings.',
    '100% safe.',
  ]) assert.ok(unqualifiedClaims(sentence).length > 0, sentence);
});

test('genuine negation remains distinct from an assertion', () => {
  for (const sentence of ['We do not guarantee rankings.', 'This is not an unlimited crawl.', 'No guarantee of instant results is offered.']) {
    assert.equal(unqualifiedClaims(sentence).length, 0, sentence);
  }
});

test('an accepted statement moved to another page fails the gate', () => {
  const sentence = 'We never share your details.';
  const f = fixture({ 'index.html': `<p>${sentence}</p>`, 'sales.html': `<p>${sentence}</p>` }, [sentence]);
  try { assert.deepEqual(runCheck(f.dist, f.baseline).regressions, [{ sentence, files: ['sales.html'] }]); }
  finally { rmSync(f.dir, { recursive: true, force: true }); }
});

test('unreviewed and unscoped baseline entries fail closed', () => {
  const f = fixture({ 'index.html': '<p>We guarantee results.</p>' }, []);
  try {
    for (const entry of [
      { sentence: 'We guarantee results.', class: 'unreviewed', files: ['index.html'], note: 'Pending' },
      { sentence: 'We guarantee results.', class: 'policy', note: 'No page scope' },
    ]) {
      writeFileSync(f.baseline, JSON.stringify({ accepted: [entry] }));
      assert.throws(() => runCheck(f.dist, f.baseline), /review|scope/i);
    }
  } finally { rmSync(f.dir, { recursive: true, force: true }); }
});

test("detects a NEW unqualified absolute claim (proven regression)", () => {
  const f = fixture(
    {
      "index.html": `<p>The homepage is always assessed.</p>`,
      "new-page.html": `<p>We guarantee instant results for every client.</p>`,
    },
    ["The homepage is always assessed."],
  );
  try {
    const result = runCheck(f.dist, f.baseline);
    assert.equal(result.regressions.length, 1, "expected exactly one regression");
    assert.match(result.regressions[0].sentence, /guarantee instant results/i);
    assert.deepEqual(result.regressions[0].files, ["new-page.html"]);
  } finally {
    rmSync(f.dir, { recursive: true, force: true });
  }
});

test("qualifier and disclaimer sentences are not claims; reviewed privacy wording passes via baseline", () => {
  const privacy = "Session history never stores source filenames.";
  const pages = {
    "index.html":
      "<p>Work typically completes after the agreed pilot.</p>" +
      "<p>This page does not guarantee that a pilot succeeds.</p>" +
      `<p>${privacy}</p>`,
  };
  // The privacy sentence IS an absolute claim by rule design — it passes only
  // because it was reviewed into the baseline (that is T1's whole contract).
  const f = fixture(pages, [privacy]);
  try {
    const result = runCheck(f.dist, f.baseline);
    assert.equal(result.totalDistinct, 1, "qualified/disclaimed sentences must not be flagged");
    assert.equal(result.regressions.length, 0, "reviewed privacy commitment must pass");
  } finally {
    rmSync(f.dir, { recursive: true, force: true });
  }
});

test("fails closed when dist or the baseline is missing", () => {
  const f = fixture({ "index.html": "<p>ok</p>" }, []);
  try {
    assert.throws(() => runCheck(path.join(f.dir, "no-dist"), f.baseline), /dist not found/);
    assert.throws(() => runCheck(f.dist, path.join(f.dir, "missing.json")), /baseline not found/);
  } finally {
    rmSync(f.dir, { recursive: true, force: true });
  }
});

test("CLI exits 0 on a clean build and 1 on a new claim", () => {
  const clean = fixture({ "index.html": "<p>The homepage is always assessed.</p>" }, [
    "The homepage is always assessed.",
  ]);
  const dirty = fixture(
    { "index.html": "<p>We guarantee instant results.</p>" },
    ["A sentence that is not the new one."],
  );
  try {
    const ok = spawnSync(process.execPath, [SCRIPT, "--dist", clean.dist, "--baseline", clean.baseline], {
      encoding: "utf8",
    });
    assert.equal(ok.status, 0, ok.stdout + ok.stderr);
    const bad = spawnSync(process.execPath, [SCRIPT, "--dist", dirty.dist, "--baseline", dirty.baseline], {
      encoding: "utf8",
    });
    assert.equal(bad.status, 1, "gate must exit non-zero on a new claim");
    assert.match(bad.stderr, /NEW unqualified claim/);
  } finally {
    rmSync(clean.dir, { recursive: true, force: true });
    rmSync(dirty.dir, { recursive: true, force: true });
  }
});
