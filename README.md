<div align="center">
  <!-- logo:start -->
  <a href="https://github.com/nsaunders/sheetcode#gh-light-mode-only"><img src=".github/wordmark-light.svg" width="400" alt="Sheetcode — Typed rules in. Plain CSS out."></a>
  <a href="https://github.com/nsaunders/sheetcode#gh-dark-mode-only"><img src=".github/wordmark-dark.svg" width="400" alt="Sheetcode — Typed rules in. Plain CSS out."></a>
  <!-- logo:end -->

  <!-- badges:start -->

<a href="https://github.com/nsaunders/sheetcode/tree/next"><img src="https://img.shields.io/badge/branch-next-ffd700" alt="branch next"></a>
<a href="https://www.npmjs.com/package/sheetcode/v/next"><img src="https://img.shields.io/npm/v/sheetcode/next?label=npm&amp;color=ffd700" alt="npm version"></a>
<a href="https://github.com/nsaunders/sheetcode/blob/next/LICENSE"><img src="https://img.shields.io/badge/license-MIT-ffd700" alt="MIT license"></a>
  <!-- badges:end -->
</div>

<!-- next-branch-warning:start -->

<!-- prettier-ignore -->
> [!WARNING]
> This is the **`next`** branch. For the stable release, switch to [`latest`](https://github.com/nsaunders/sheetcode/tree/latest).

<!-- next-branch-warning:end -->

## Overview

Write a stylesheet as a typed object and get plain CSS back. Sheetcode is useful
for rules that can’t go in a `style` prop: keyframes, pseudo-elements, and
styles for markup you don’t control. It doesn’t inject CSS or depend on a
framework.

## Install

<!-- install:start -->

```sh
npm install sheetcode@next
```

<!-- install:end -->

## Example

```ts
import { createStyleSheet } from "sheetcode";

const styleSheet = createStyleSheet({
  ".notice::before": {
    content: '"→"',
    marginInlineEnd: "0.5rem",
    animation: "enter 160ms ease-out",
  },
  "@keyframes enter": {
    from: { opacity: 0 },
    to: { opacity: 1 },
  },
  "@media (prefers-reduced-motion: reduce)": {
    ".notice::before": { animation: "none" },
  },
});

const css = styleSheet();
```

`createStyleSheet()` returns a function that generates the CSS on its first call
and caches the string. Keep its input static and use trusted CSS only: Sheetcode
doesn’t sanitize selectors or values for embedding in HTML.

Use camelCase or kebab-case property names, and write units explicitly (for
example, `"12px"`). Custom properties keep their spelling. Nested selectors must
contain `&`; Sheetcode emits native CSS nesting as written. It also supports
`@property`, individual `@keyframes` stops, and the grouping rules `@media`,
`@supports`, `@container`, `@layer`, `@scope`, and `@starting-style`.

## Contributing

See [Contributing](CONTRIBUTING.md) for checks, commit messages, and releases.

## License

[MIT](LICENSE)
