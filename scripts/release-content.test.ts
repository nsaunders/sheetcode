import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

import { releaseReadme } from "./release-content.ts";

const source = await readFile(new URL("../README.md", import.meta.url), "utf8");
const previewWarning = /This is the \*\*`next`\*\* branch/;

test("updates GitHub README links and restores preview instructions after promotion", () => {
  const stable = releaseReadme(source, "v0.1.0");
  assert.match(stable, /tree\/v0\.1\.0/);
  assert.match(stable, /shields\.io\/badge\/npm-v0\.1\.0-406dde/);
  assert.match(stable, /npm install sheetcode\n/);
  assert.doesNotMatch(stable, previewWarning);
  assert.match(stable, /wordmark-dark\.svg/);
  const preview = releaseReadme(stable, "next");
  assert.match(preview, previewWarning);
  assert.match(
    preview,
    /shields\.io\/npm\/v\/sheetcode\/next\?label=npm&amp;color=726d7a/,
  );
  assert.match(preview, /npm install sheetcode@next/);
  assert.equal(releaseReadme(preview, "next"), preview);
});

test("makes npm README assets absolute and omits the GitHub warning", () => {
  const readme = releaseReadme(source, "v0.1.0-next.0", true);
  assert.match(
    readme,
    /raw\.githubusercontent\.com\/nsaunders\/sheetcode\/v0\.1\.0-next\.0\/\.github\/wordmark-light\.svg/,
  );
  assert.match(readme, /npmjs\.com\/package\/sheetcode\/v\/0\.1\.0-next\.0/);
  assert.match(readme, /shields\.io\/badge\/npm-v0\.1\.0--next\.0-726d7a/);
  assert.match(readme, /blob\/v0\.1\.0-next\.0\/CONTRIBUTING\.md/);
  assert.doesNotMatch(readme, previewWarning);
  assert.doesNotMatch(readme, /#gh-dark-mode-only|wordmark-dark\.svg/);
  assert.throws(
    () => releaseReadme(source, "development"),
    /Invalid release ref/,
  );
});
