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
createStyleSheet({ "@property --progress": { syntax: '"<number>"' } });
