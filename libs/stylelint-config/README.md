# @enigmatry/stylelint-config

> Enigmatry's shareable config for stylelint.

To see the rules that this config uses, please read the [config itself](./index.js).

## Installation

```
npm install stylelint @enigmatry/stylelint-config --save-dev
```

## Usage

Just set your `stylelint` config to:

```json
{
  "extends": "@enigmatry/stylelint-config"
}
```


### Extending the config

Simply add a `"rules"` key to your config, then add your overrides and additions there.

For example, to change the `at-rule-no-unknown` rule to use its `ignoreAtRules` option, change the `indentation` to tabs, turn off the `number-leading-zero` rule, and add the `unit-allowed-list` rule:

```json
{
  "extends": "stylelint-config-standard",
  "rules": {
    "at-rule-no-unknown": [
      true,
      {
        "ignoreAtRules": ["extends", "ignores"]
      }
    ],
    "@stylistic/scss/indentation": "tab",
    "@stylistic/scss/number-leading-zero": null,
    "unit-allowed-list": ["em", "rem", "s"]
  }
}
```

## Upgrading to 22.x

**Requires stylelint 18.3 or later, as a peer dependency** — install it in your project. The config also moves to `@stylistic/stylelint-plugin` 6.1, `stylelint-scss` 7.6 and `stylelint-config-property-sort-order-smacss` 12. Stylelint 18 needs Node `^22.22.2`, `^24.15.0` or `>=26`.

**Every `@stylistic/<rule>` is now `@stylistic/scss/<rule>`.** From version 6 the plugin's unprefixed rules no longer read SCSS. Rename the rule in your own overrides and in every `stylelint-disable` comment.

**A path in `extends` needs its filename.** Stylelint 18 no longer resolves a directory: `"./libs/stylelint-config"` becomes `"./libs/stylelint-config/index.js"`. Extending the package by name is unaffected.

**CLI flags changed in Stylelint 18.** Short aliases of long flags and camelCase flags are gone, `--cache=false` is `--no-cache`, and colour in CI logs needs `--color`.

**New rules.** `scss/selector-no-invalid`, `scss/function-no-missing-interpolation-in-custom-property`, `scss/at-rule-conditional-no-parentheses`, `scss/no-duplicate-load-rules`, `display-notation` (`short`), `@stylistic/scss/aspect-ratio-notation` (`ratio`) and the `@stylistic/scss/value-slash-space-*` pair (`always`). `declaration-block-single-line-max-declarations` moved from Stylelint to the plugin and now also checks single-line at-rule blocks.

**Run `--fix` once and review the diff.** The plugin fixed many false negatives in version 6, so a project that was clean can report formatting it did not report before.

**Keep `--fix` out of the script CI runs.** A fixable violation repaired in an ephemeral checkout turns the build green while the committed source stays non-compliant. Split the scripts instead:

```json
{
    "scripts": {
        "lint": "stylelint \"src/**/*.scss\"",
        "lint:fix": "stylelint --fix \"src/**/*.scss\""
    }
}
```

Quote the glob. On Linux agents npm runs scripts through `/bin/sh`, which expands an unquoted `src/**/*.scss` as `src/*/*.scss` and silently lints a fraction of the files — Windows `cmd.exe` does not, so this only shows up on CI.

## About Enigmatry

Entry is the open-source foundation Enigmatry builds client systems on. Enigmatry is a software company from Rotterdam, founded in 2006, with teams in Belgrade and Novi Sad.

* How we use Entry for clients: https://www.enigmatry.com/en/entry/
* How we build, with agents under checks: https://www.enigmatry.com/en/how-we-build/

Apache-2.0 © Enigmatry
