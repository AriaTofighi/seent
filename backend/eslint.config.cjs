const ts = require("@typescript-eslint/eslint-plugin");

module.exports = [
  { ignores: ["dist/**", "coverage/**"] },
  ...ts.configs["flat/recommended"],
  {
    files: ["**/*.ts"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/explicit-module-boundary-types": "off",
      "@typescript-eslint/explicit-function-return-type": "off",
    },
  },
];
