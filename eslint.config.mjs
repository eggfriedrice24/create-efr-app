import antfu from "@antfu/eslint-config";

export default antfu({
  type: "lib",
  typescript: true,
  formatters: true,
  stylistic: {
    indent: 2,
    semi: true,
    quotes: "double",
  },
  ignores: [
    "**/dist/**",
    "**/node_modules/**",
    "**/templates/**",
    "my-*/**",
    "test-*/**",
    "awesome-*/**",
  ],
}, {
  rules: {
    "no-console": "off",
    "ts/consistent-type-definitions": ["error", "type"],
    "node/prefer-global/process": "off",
  },
});
