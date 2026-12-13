import assert from "node:assert/strict";
import { test } from "node:test";

import { createStyleSheet } from "../src/index.ts";

test("serializes declarations, custom properties, and native nesting in source order", () => {
  const sheet = createStyleSheet({
    ".notice": {
      marginInlineEnd: "0.5rem",
      "background-color": "red",
      msOverflowStyle: "none",
      "--AccentColor": "rebeccapurple",
      padding: null,
      opacity: undefined,
      "&::before": { content: '"→"' },
      "@media (width > 600px)": { marginInlineEnd: "1rem" },
    },
  });

  assert.equal(
    sheet(),
    '.notice{margin-inline-end:0.5rem;background-color:red;-ms-overflow-style:none;--AccentColor:rebeccapurple;&::before{content:"→";}@media (width > 600px){margin-inline-end:1rem;}}',
  );
});

test("serializes keyframes and registered custom properties inside grouping rules", () => {
  const sheet = createStyleSheet({
    "@supports (display: grid)": {
      "@property --progress": {
        syntax: '"<number>"',
        inherits: false,
        "initial-value": 0,
      },
      "@keyframes progress": {
        from: { "--progress": 0 },
        "12.5%": { "--progress": 0.125 },
        to: { "--progress": 1 },
      },
      ".bar": { animationName: "progress" },
    },
  });

  assert.equal(
    sheet(),
    '@supports (display: grid){@property --progress{syntax:"<number>";inherits:false;initial-value:0;}@keyframes progress{from{--progress:0;}12.5%{--progress:0.125;}to{--progress:1;}}.bar{animation-name:progress;}}',
  );
});

test("does no work until the first call, then caches even an empty result", () => {
  let reads = 0;
  const sheet = createStyleSheet({
    get ".rule"() {
      reads++;
      return { color: "red" };
    },
  });
  const emptyRules = {};
  const empty = createStyleSheet(emptyRules);

  assert.equal(reads, 0);
  assert.equal(sheet(), ".rule{color:red;}");
  assert.equal(sheet(), ".rule{color:red;}");
  assert.equal(reads, 1);
  assert.equal(empty(), "");
  Object.assign(emptyRules, { ".rule": { color: "red" } });
  assert.equal(empty(), "");
});
