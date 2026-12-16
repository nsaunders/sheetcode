import { createStyleSheet } from "../src/index.ts";

createStyleSheet({
  ".notice": {
    display: "grid",
    padding: "1rem",
    "--tempo": 2,
    "&:hover": { marginInlineEnd: "1rem" },
  },
  "@media (min-width: 40rem)": { ".notice": { display: "block" } },
  "@keyframes enter": { "50%": { opacity: 0.5 } },
  "@keyframes foo": {
    "from,50%,to": { transform: "scale(1.05)" },
  },
});

// @ts-expect-error CSS properties must be spelled correctly.
createStyleSheet({ ".notice": { colour: "red" } });
// @ts-expect-error Keyword properties are constrained by csstype.
createStyleSheet({ ".notice": { boxSizing: "floaty" } });
// @ts-expect-error Unitless nonzero lengths are not valid.
createStyleSheet({ ".notice": { padding: 12 } });
// @ts-expect-error Group rules at the top level take selectors, not declarations.
createStyleSheet({ "@media (width > 1px)": { color: "red" } });
// @ts-expect-error Keyframe blocks take stops, not arbitrary selectors.
createStyleSheet({ "@keyframes enter": { ".notice": { opacity: 1 } } });
// @ts-expect-error Keyframe stops take declarations, not nested selectors.
createStyleSheet({ "@keyframes enter": { to: { "&:hover": { opacity: 1 } } } });
// @ts-expect-error @property requires the inherits descriptor.
createStyleSheet({ "@property --x": { syntax: '"*"' } });

// @ts-expect-error Style sheet cannot be a callback.
createStyleSheet(() => ({
  ".foo": {
    color: "red",
  },
}));

createStyleSheet({
  // @ts-expect-error Selector rule body cannot be a callback.
  ".notice": () => ({
    color: "red",
  }),
});

createStyleSheet({
  // @ts-expect-error At-rule body cannot be a callback.
  "@media (min-width: 40rem)": () => ({
    ".notice": { display: "block" },
  }),
});

createStyleSheet({
  // @ts-expect-error Keyframes rule body cannot be a callback.
  "@keyframes foo": () => ({
    from: {
      width: 0,
    },
    to: {
      width: "100px",
    },
  }),
});

createStyleSheet({
  "@keyframes foo": {
    // @ts-expect-error Keyframe rule body cannot be a callback.
    from: () => ({
      width: 0,
    }),
  },
});

createStyleSheet({
  "@property --x": {
    syntax: '"*"',
    inherits: false,
  },
  "@property --y": {
    syntax: "'*'",
    inherits: false,
  },
  // @ts-expect-error @property requires initial-value
  "@property --z": {
    syntax: '"<number>"',
    inherits: false,
  },
});
