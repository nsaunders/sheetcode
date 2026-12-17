<div align="center">
  <!-- logo:start -->
  <a href="https://github.com/nsaunders/sheetcode#gh-light-mode-only"><img src=".github/wordmark-light.svg" width="400" alt="Sheetcode — Typed rules in. Plain CSS out."></a>
  <a href="https://github.com/nsaunders/sheetcode#gh-dark-mode-only"><img src=".github/wordmark-dark.svg" width="400" alt="Sheetcode — Typed rules in. Plain CSS out."></a>
  <!-- logo:end -->

  <!-- badges:start -->

<a href="https://github.com/nsaunders/sheetcode/tree/v0.1.1-next.0"><img src="https://img.shields.io/badge/tag-v0.1.1--next.0-ffd700" alt="tag v0.1.1-next.0"></a>
<a href="https://www.npmjs.com/package/sheetcode/v/0.1.1-next.0"><img src="https://img.shields.io/badge/npm-v0.1.1--next.0-ffd700" alt="npm version"></a>
<a href="https://github.com/nsaunders/sheetcode/blob/v0.1.1-next.0/LICENSE"><img src="https://img.shields.io/badge/license-MIT-ffd700" alt="MIT license"></a>
  <!-- badges:end -->
</div>

<!-- next-branch-warning:start -->

<!-- prettier-ignore -->
> [!WARNING]
> This is the **`next`** branch. For the stable release, switch to [`latest`](https://github.com/nsaunders/sheetcode/tree/latest).

<!-- next-branch-warning:end -->

## Overview

Write a stylesheet as a typed object and get plain CSS back.

Use it when you want CSS type-checking, style object composition, or access to
TypeScript values.

## Install

<!-- install:start -->

```sh
npm install sheetcode@next
```

<!-- install:end -->

## Example

```ts
import { createStyleSheet } from "sheetcode";

export const spinAnimation = "spin";

export const css = createStyleSheet({
  "*, *::before, *::after": {
    boxSizing: "border-box",
  },
  body: {
    margin: 0,
  },
  [`@keyframes ${spinAnimation}`]: {
    to: {
      transform: "rotate(1turn)",
    },
  },
});
```

## Notes

- Both camelCase and kebab-case property names are supported. camelCase property
  names like `backgroundColor` are converted to kebab-case, for example
  `background-color`.
- Custom properties are not transformed. For example, `--bgColor` remains
  `--bgColor` in the the CSS output.
- Declaration values are never transformed.
- Nested selectors must contain `&`. Sheetcode emits native CSS nesting as
  written.
- Supported at-rules include `@property`, `@keyframes`, `@media`, `@supports`,
  `@container`, `@layer`, `@scope`, and `@starting-style`.

<!-- prettier-ignore -->
> [!WARNING]
> Use trusted CSS only: The `createStyleSheet` function doesn’t
> sanitize selectors or values for embedding in HTML.

## Contributing

See [Contributing](CONTRIBUTING.md) for checks, commit messages, and release
process.

## License

[MIT](LICENSE)
