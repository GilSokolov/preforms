import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import angularPlugin from "@angular-eslint/eslint-plugin";
import js from "@eslint/js";
import preforms from "./eslint-rules/index.js";

export default [
  { ignores: ["dist/**", "**/*.html"] },
  {
    ...js.configs.recommended,
    rules: {
      ...js.configs.recommended.rules,
      "no-undef": "off",
    },
  },
  {
    files: ["**/*.ts"],
    languageOptions: {
      parser: tsParser,
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
      "@angular-eslint": angularPlugin,
    },
    rules: {
      ...tsPlugin.configs.recommended.rules,
      ...angularPlugin.configs.recommended.rules,
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/explicit-function-return-type": "off",
      "@typescript-eslint/no-wrapper-object-types": "off",
      "@typescript-eslint/no-unsafe-function-type": "off",
      "@typescript-eslint/no-unused-expressions": "off",
      "@angular-eslint/no-input-rename": "off",
      "@angular-eslint/prefer-inject": "off",
      "no-undef": "off",
      // Form definitions are untrusted: never compile strings to code (see expression.ts).
      "no-new-func": "error",
      "no-eval": "error",
      "no-implied-eval": "error",
    },
  },
  {
    // Naming rules from docs/api-decisions.md. Specs define throwaway host components.
    files: ["src/**/*.ts"],
    ignores: ["**/*.spec.ts", "src/lib/testing-utils.ts"],
    plugins: { "@angular-eslint": angularPlugin, preforms },
    rules: {
      "@angular-eslint/component-selector": [
        "error",
        { type: "element", prefix: "preforms", style: "kebab-case" },
      ],
      "@angular-eslint/directive-selector": [
        "error",
        { type: "attribute", prefix: "preforms", style: "camelCase" },
      ],
      "preforms/element-naming": "error",
      "preforms/prefixed-css-classes": "error",
      "preforms/file-naming": "error",
    },
  },
];
