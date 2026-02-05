const typescriptEslintPlugin = require("@typescript-eslint/eslint-plugin");
const typescriptParser = require("@typescript-eslint/parser");

module.exports = [
  {
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaVersion: 2020,
        sourceType: "module",
      },
    },
    plugins: {
      "@typescript-eslint": typescriptEslintPlugin,
    },
    rules: {
      "spaced-comment": "warn",
      "no-duplicate-imports": "error",
      "no-console": "error",
      semi: ["error", "always"],
      eqeqeq: ["error", "smart"],
      "no-multiple-empty-lines": [
        "error",
        {
          max: 1,
        },
      ],
      "@typescript-eslint/no-var-requires": "off",
      "@typescript-eslint/explicit-module-boundary-types": "off",
    },
    ignores: [
      "build/*",
      "!build/index.js",
      "dist/*",
      "bundle.js",
      ".*/*",
      ".*",
      ".sequelizerc",
      "src/data/migrations*",
      "src/data/models*",
      "src/data/seeders*",
      "rabbitmq_data/**/*",
      "rabbitmq_data/",
    ],
  },
  {
    files: ["*.ts", "*.tsx"],
    rules: {
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/explicit-module-boundary-types": "off",
    },
  },
];
