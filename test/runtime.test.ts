import assert from "node:assert/strict";
import { before, describe, it, mock } from "node:test";

import { createStyleSheet } from "../src/index.ts";

const testCases: {
  [description: string]: {
    given: Parameters<typeof createStyleSheet>[0];
    expect: { development: string; production: string };
  };
} = {
  "serializes declarations, custom properties, and native nesting in source order":
    {
      given: {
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
      },
      expect: {
        development: `.notice {
  margin-inline-end: 0.5rem;
  background-color: red;
  -ms-overflow-style: none;
  --AccentColor: rebeccapurple;
  &::before {
    content: "→";
  }
  @media (width > 600px) {
    margin-inline-end: 1rem;
  }
}
`,
        production:
          '.notice{margin-inline-end:0.5rem;background-color:red;-ms-overflow-style:none;--AccentColor:rebeccapurple;&::before{content:"→";}@media (width > 600px){margin-inline-end:1rem;}}',
      },
    },
  "serializes keyframes and registered custom properties inside grouping rules":
    {
      given: {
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
      },
      expect: {
        development: `@supports (display: grid) {
  @property --progress {
    syntax: "<number>";
    inherits: false;
    initial-value: 0;
  }
  @keyframes progress {
    from {
      --progress: 0;
    }
    12.5% {
      --progress: 0.125;
    }
    to {
      --progress: 1;
    }
  }
  .bar {
    animation-name: progress;
  }
}
`,
        production:
          '@supports (display: grid){@property --progress{syntax:"<number>";inherits:false;initial-value:0;}@keyframes progress{from{--progress:0;}12.5%{--progress:0.125;}to{--progress:1;}}.bar{animation-name:progress;}}',
      },
    },
};

for (const NODE_ENV of ["development", "production"] as const) {
  describe(`in ${NODE_ENV} mode`, () => {
    before(() => {
      mock.property(process, "env", { NODE_ENV });
    });

    for (const description in testCases) {
      it(description, () => {
        const { given, expect } = testCases[description]!;
        const actual = createStyleSheet(given);
        assert.equal(actual, expect[NODE_ENV].trim());
      });
    }
  });
}
