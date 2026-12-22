
require("jquery");
require("jasmine-core");
const jasmineJQ = require("@metahub/karma-jasmine-jquery");
const js = require("@eslint/js");
const globals = require("globals");

const rules = {
  "no-prototype-builtins": "off",
  "no-template-curly-in-string": "error",
  "array-callback-return": "error",
  "default-case": "error",
  "no-fallthrough": "error",
  "no-global-assign": "error",
  "no-extend-native": "error",
  "no-invalid-this": "warn",
  "eqeqeq": "warn",
  "no-alert": "error",
  "no-eval": "error",
  "no-with": "error",
  "consistent-return": "warn",
  "no-tabs": "error",
  "arrow-spacing": "error",
  "no-undefined": "error",
  "global-require": "error",
  "no-var": "error",
  "no-useless-escape": "warn",
  "no-control-regex": "off",
  "no-unused-vars": [
    "error", { "caughtErrors": "none" }
  ],
  "indent": [
    "error",
    2,
    {
      "SwitchCase": 1
    }
  ],
  "linebreak-style": [
    "error",
    "unix"
  ],
  "max-len": [
    "error",
    {
      "ignoreStrings": false,
      "ignoreTrailingComments": false,
      "ignoreComments": false,
      "code": 120
    }
  ],
  "quotes": [
    "error",
    "single"
  ],
  "semi": [
    "error",
    "always"
  ],
  "dot-location": [
    "error",
    "property"
  ],
  "brace-style": [
    "error",
    "1tbs"
  ],
  "camelcase": [
    "error",
    {
      "properties": "always"
    }
  ],
  "no-console": 0,
  "space-before-function-paren": [
    "error",
    "never"
  ],
  "keyword-spacing": [
    "error",
    {
      "before": true,
      "after": true
    }
  ],
  "array-bracket-spacing": [
    "error",
    "never"
  ],
  "comma-spacing": [
    "error",
    {
      "before": false,
      "after": true
    }
  ],
  "max-depth": [
    "error",
    8
  ]
};

module.exports = [
  js.configs.recommended,
  {
    plugins: {
      jasmineJquery: jasmineJQ
    },
    "languageOptions": {
      "parserOptions": {
        "ecmaVersion": 2018,
        "sourceType": "module"
      },
      globals: {
        "Mark": true,
        "loadFixtures": true,
        ...globals.commonjs,
        ...globals.amd,
        ...globals.node,
        ...globals.browser,
        ...globals.browser,
        ...globals.jasmine,
        ...globals.jquery,
      },
    },
    files: ["**/*"],
    rules: rules
  },

  {
    plugins: {
      jasmineJquery: jasmineJQ
    },
    "languageOptions": {
      "parserOptions": {
        "ecmaVersion": 2018,
        "sourceType": "module"
      },
      globals: {
        "Mark": true,
        "loadFixtures": true,
        ...globals.commonjs,
        ...globals.amd,
        ...globals.node,
        ...globals.browser,
        ...globals.browser,
        ...globals.jasmine,
        ...globals.jquery,
      },
    },
    files: ["test/**/*"],
    rules: {
      ...rules,
      "no-invalid-this": "off"
    },
  }
];
