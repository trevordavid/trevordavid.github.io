const js = require("@eslint/js");
const globals = require("globals");

module.exports = [
  { ignores: ["_site/**"] },
  js.configs.recommended,
  {
    files: ["js/**/*.js"],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: "script"
    },
    rules: {
      "no-console": "off"
    }
  },
  {
    files: ["js/**/*.js"],
    ignores: ["js/*-worker.js"],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node
      }
    }
  },
  {
    files: ["js/*-worker.js"],
    languageOptions: {
      globals: globals.worker
    }
  }
];
