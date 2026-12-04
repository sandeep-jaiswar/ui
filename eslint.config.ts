import fs from "node:fs"
import path from "node:path"
import js from "@eslint/js"
import markdown from "@eslint/markdown"
import { defineConfig } from "eslint/config"
import importPlugin from "eslint-plugin-import"
import jsxA11y from "eslint-plugin-jsx-a11y"
import react from "eslint-plugin-react"
import globals from "globals"
import tseslint from "typescript-eslint"

const eslintIgnore = [
  ".git/",
  ".next/",
  "node_modules/",
  ".storybook/",
  "dist/",
  "build/",
  "coverage/",
  "*.min.js",
  "*.config.js",
  "*.d.ts",
  "docs/",
]

function getDirectoriesToSort() {
  const ignored = [".git", ".next", ".vscode", "node_modules"]
  return fs
    .readdirSync(process.cwd())
    .filter((f) => fs.statSync(path.join(process.cwd(), f)).isDirectory())
    .filter((f) => !ignored.includes(f))
}

export default defineConfig([
  {
    ignores: eslintIgnore,
  },
  js.configs.recommended,
  {
    ...react.configs.flat.recommended,
    files: ["**/*.{jsx,tsx}"],
  },
  ...tseslint.configs.recommended,
  importPlugin.flatConfigs.recommended,
  jsxA11y.flatConfigs.recommended,
  markdown.configs.recommended,
  {
    files: ["**/*.md"],
    rules: {
      "no-irregular-whitespace": "off",
    },
  },
  {
    files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    settings: {
      react: { version: "detect" },
      "import/resolver": {
        node: true,
        typescript: true,
      },
    },
    rules: {
      "import/no-unresolved": [
        "error",
        {
          ignore: ["^@base-ui/react/(button|input|accordion)$"],
        },
      ],

      "import/order": [
        "warn",
        {
          groups: ["builtin", "external", "internal", "parent", "sibling", "index"],
          pathGroups: [
            {
              pattern: "@/**",
              group: "internal",
            },
            ...getDirectoriesToSort().map((dir) => ({
              pattern: `${dir}/**`,
              group: "internal",
            })),
          ],
          pathGroupsExcludedImportTypes: ["builtin"],
          alphabetize: {
            order: "asc",
            caseInsensitive: true,
          },
        },
      ],
      "react/react-in-jsx-scope": "off",
      "no-console": "warn",
      "jsx-a11y/no-autofocus": "off",
      "no-debugger": "error",
      "react/prop-types": "off",
    },
  },
  {
    files: ["src/cli/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}", "scripts/**/*.{js,mjs,cjs,ts,mts,cts}"],
    rules: {
      "no-console": "off",
    },
  },
])
