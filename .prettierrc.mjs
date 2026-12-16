import * as jsdoc from "prettier-plugin-jsdoc";

export default {
  printWidth: 80,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: false,
  trailingComma: "all",
  bracketSpacing: true,
  arrowParens: "avoid",
  proseWrap: "always",
  plugins: [jsdoc],
  tsdoc: true,
  jsdocSeparateTagGroups: true,
};
