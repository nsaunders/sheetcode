import eslint from "@eslint/js";
import prettier from "eslint-config-prettier/flat";
import importSort from "eslint-plugin-simple-import-sort";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["cjs", "esm"] },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    plugins: { "simple-import-sort": importSort },
    rules: {
      "@typescript-eslint/consistent-type-imports": "error",
      "simple-import-sort/imports": "error",
    },
  },
  prettier,
);
