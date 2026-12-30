# @enigmatry/eslint-config

> ESLint [shareable config](http://eslint.org/docs/developer-guide/shareable-configs.html) for the Enigmatry style guide.

## Installation

```
$ npm install --save-dev eslint @enigmatry/eslint-config
```

## Usage

Once the `@enigmatry/eslint-config` package is installed, you can use it by specifying `@enigmatry/eslint-config` in the [`extends`](http://eslint.org/docs/user-guide/configuring#extending-configuration-files) section of your [ESLint configuration](http://eslint.org/docs/user-guide/configuring).

```js
import defaultConfiguration from "@enigmatry/eslint-config";
import { defineConfig } from "eslint/config";

export default defineConfig([
    ...defaultConfiguration,
    {
        "files": ["src/**/*.ts"],
        "rules": {
            // Additional, per-project rules...
        }
    }
]);
```

## Upgrading to 22.x

The 22.x line tracks Angular 22 and enables the full `@angular-eslint` and `@angular-eslint/template` rule sets. Expect a large first run. These are the points that actually bite:

**This is the Angular 22 line.** It requires angular-eslint 22.9, ESLint 10.17 and typescript-eslint 8.79 or later. Angular 21 projects stay on 21.x until they upgrade.

**ESLint is a peer dependency and the plugins are caret ranges.** The config no longer pins exact versions: `eslint` comes from your project (`^10.17.0`), and the plugins resolve to the newest release within their major. Your lockfile decides what is installed, so a plugin's new minor can reach you with a lockfile refresh rather than with a release of this package.

**New rules in this release.** Errors: `@angular-eslint/no-global-document`, `@angular-eslint/template/no-multi-token-class-key`, `@angular-eslint/template/prefer-let-for-async-pipe`, `@typescript-eslint/no-unsafe-never`, `@typescript-eslint/no-unsafe-operand`, `@typescript-eslint/no-unused-destructure-type-properties`, `@typescript-eslint/prefer-at`, `@typescript-eslint/restrict-comparison-operands`, `logical-assignment-operators`, `no-constant-binary-expression`, `no-unassigned-vars` and `promise/spec-only`. Warning: `@typescript-eslint/no-misleading-return-type`.

**Existing rules report more.** `@angular-eslint/template/conditional-complexity` now counts `@if` and `@else if` conditions, `@angular-eslint/template/valid-aria` reports camelCase ARIA names in `attr.` bindings, and `@typescript-eslint/prefer-optional-chain` reports nullish-check ternaries.

**The `import/*` rules are back**, now from `eslint-plugin-import-x`, which supports ESLint 10. It is registered under the `import` name, so existing overrides and disable comments keep working. `import/order` now sorts in groups — packages, then path aliases, then relative imports — and is autofixable. Imports resolve through your root `tsconfig.json`, path aliases included; a project that runs ESLint from a folder without one sets `import-x/resolver-next` itself. Against the 21.x list, `import/default`, `import/namespace`, `import/no-deprecated`, `import/no-named-as-default`, `import/no-named-as-default-member` and `import/unambiguous` are off, because TypeScript or `@typescript-eslint/no-deprecated` already covers them, and `import/enforce-node-protocol-usage` is gone, because the plugin has no such rule.

**`@stylistic/eslint-plugin` 6 prints three deprecation warnings per run**, for `array-bracket-spacing`, `object-curly-spacing` and `object-property-newline`. They still work. Their replacement, `@stylistic/list-style`, is off: besides spacing it requires every wrapped list to be one item per line, and its autofix joins a list wrapped several items per line into a single line that `@stylistic/max-len` then rejects.

**Do not run `eslint --fix` unreviewed.** `@angular-eslint/prefer-service-decorator` rewrites `@Injectable({ providedIn: 'root' })` into `@Service()`, which exists only in Angular 22. On an Angular 21 codebase that autofix produces code that does not compile — a trial run on a ~900-component app turned 66 services into `'@angular/core' has no exported member 'Service'` build errors. Fix in batches and build after each one.

**Templates are linted for the first time.** Until 22.x the config's HTML glob was `*.html`, which matches only the project root, so no template rule ever ran on a real project. It is now `**/*.html`. Nothing about your templates changed — the backlog was simply invisible. On that same ~900-component app the first run reported roughly 1700 violations, about 70% of them auto-fixable, led by `template/prefer-self-closing-tags`, `template/attributes-order` and `consistent-component-styles`.

**`@angular-eslint/prefer-standalone` is an error.** Every component, directive and pipe declared with `standalone: false` is reported. `ng g @angular/core:standalone --mode=convert-to-standalone --path=<folder>` converts them a folder at a time; when Prettier is installed it also reformats every file it touches, which a temporary `.prettierignore` listing those folders prevents. Relax the rule as shown under *Staging the migration* below if you cannot convert yet.

**Selectors ship `off`.** `component-selector` and `directive-selector` are off because a shared config cannot know your prefix. Re-enable them with your own:

```js
rules: {
    "@angular-eslint/component-selector": ["error", { "type": "element", "prefix": "app", "style": "kebab-case" }],
    "@angular-eslint/directive-selector": ["error", { "type": "attribute", "prefix": "app", "style": "camelCase" }]
}
```

**Staging the migration.** Prefer taking the config whole and relaxing the rules you have not burned down yet over staying on the old version:

Keep the TypeScript and template rules in separate objects: the `@angular-eslint/template` plugin is only registered for the HTML files, so naming a `template/*` rule in an object that also matches `**/*.ts` fails the whole run with `could not find plugin "@angular-eslint/template"` and nothing gets linted.

```js
export default defineConfig([
    ...defaultConfiguration,
    {
        "files": ["src/**/*.ts"],
        "rules": {
            // TODO: burn down, then delete this block
            "@angular-eslint/consistent-component-styles": "warn",
            "@angular-eslint/prefer-signals": "off"
        }
    },
    {
        "files": ["src/**/*.html"],
        "rules": {
            // TODO: burn down, then delete this block
            "@angular-eslint/template/prefer-self-closing-tags": "warn",
            "@angular-eslint/template/attributes-order": "warn"
        }
    }
]);
```

## About Enigmatry

Entry is the open-source foundation Enigmatry builds client systems on. Enigmatry is a software company from Rotterdam, founded in 2006, with teams in Belgrade and Novi Sad.

* How we use Entry for clients: https://www.enigmatry.com/en/entry/
* How we build, with agents under checks: https://www.enigmatry.com/en/how-we-build/

Apache-2.0 © Enigmatry
