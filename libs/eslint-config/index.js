import tseslint from "typescript-eslint";
import { defineConfig } from 'eslint/config';
import angular from "angular-eslint";
import pluginPromise from "eslint-plugin-promise";
import stylistic from "@stylistic/eslint-plugin";
import noSecrets from "eslint-plugin-no-secrets";
import { createNodeResolver, importX } from "eslint-plugin-import-x";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import nounsanitized from "eslint-plugin-no-unsanitized";
import unusedImports from "eslint-plugin-unused-imports";
import arrowFunctions from "eslint-plugin-prefer-arrow-functions";

export default defineConfig(
  ...angular.configs.tsRecommended,
  {
    ignores: ["src/**/generated/", "src/polyfills.ts", "src/@enigmatry/**", "**/api-reference.ts",
      '.angular/**', '.vscode/**', 'bin/**', 'coverage/**', 'dist/**', 'node_modules/**', 'obj/**']
  },
  {
    "processor": angular.createProcessor(),
    "files": ["src/**/*.ts", "libs/**/*.ts"],
    "languageOptions": {
      "ecmaVersion": "latest",
      "sourceType": "module",
      "parser": tseslint.parser,
      "parserOptions": {
        "projectService": true,
        "tsconfigRootDir": import.meta.dirname
      },
    },
    "settings": {
      "import-x/extensions": [".ts", ".mts", ".cts", ".js", ".mjs", ".cjs"],
      "import-x/external-module-folders": ["node_modules", "node_modules/@types"],
      "import-x/resolver-next": [createTypeScriptImportResolver(), createNodeResolver()]
    },
    "plugins": {
      "no-unsanitized": nounsanitized,
      "@stylistic": stylistic,
      "@typescript-eslint": tseslint.plugin,
      "import": importX,
      "no-secrets": noSecrets,
      "prefer-arrow-functions": arrowFunctions,
      "promise": pluginPromise,
      "unused-imports": unusedImports,
    },
    "rules": {
      "@angular-eslint/component-class-suffix": "error",
      "@angular-eslint/component-max-inline-declarations": "error",
      "@angular-eslint/component-selector": "off",
      "@angular-eslint/computed-must-return": "error",
      "@angular-eslint/consistent-component-styles": "error",
      "@angular-eslint/contextual-decorator": "error",
      "@angular-eslint/contextual-lifecycle": "error",
      "@angular-eslint/directive-class-suffix": "error",
      "@angular-eslint/directive-selector": "off",
      "@angular-eslint/inject-at-top": "error",
      "@angular-eslint/no-async-lifecycle-method": "error",
      "@angular-eslint/no-attribute-decorator": "error",
      "@angular-eslint/no-developer-preview": "error",
      "@angular-eslint/no-duplicates-in-metadata-arrays": "error",
      "@angular-eslint/no-empty-lifecycle-method": "error",
      "@angular-eslint/no-experimental": "error",
      "@angular-eslint/no-forward-ref": "error",
      "@angular-eslint/no-global-document": "error",
      "@angular-eslint/no-implicit-take-until-destroyed": "error",
      "@angular-eslint/no-input-prefix": "off",
      "@angular-eslint/no-input-rename": "error",
      "@angular-eslint/no-inputs-metadata-property": "error",
      "@angular-eslint/no-lifecycle-call": "error",
      "@angular-eslint/no-output-native": "error",
      "@angular-eslint/no-output-on-prefix": "error",
      "@angular-eslint/no-output-rename": "error",
      "@angular-eslint/no-outputs-metadata-property": "error",
      "@angular-eslint/no-pipe-impure": "error",
      "@angular-eslint/no-queries-metadata-property": "error",
      "@angular-eslint/no-uncalled-signals": "error",
      "@angular-eslint/pipe-prefix": "off",
      "@angular-eslint/prefer-host-metadata-property": "error",
      "@angular-eslint/prefer-inject": "error",
      "@angular-eslint/prefer-on-push-component-change-detection": "error",
      "@angular-eslint/prefer-output-emitter-ref": "error",
      "@angular-eslint/prefer-output-readonly": "error",
      "@angular-eslint/prefer-service-decorator": "error",
      "@angular-eslint/prefer-signal-model": "error",
      "@angular-eslint/prefer-signals": "error",
      "@angular-eslint/prefer-standalone": "error",
      "@angular-eslint/reactive-context-must-read-signal": [
        "error",
        {
          "checkResources": true
        }
      ],
      "@angular-eslint/relative-url-prefix": "error",
      "@angular-eslint/require-lifecycle-on-prototype": "error",
      "@angular-eslint/require-localize-metadata": "error",
      "@angular-eslint/runtime-localize": "off",
      "@angular-eslint/sort-keys-in-type-decorator": "off",
      "@angular-eslint/sort-lifecycle-methods": "error",
      "@angular-eslint/use-component-selector": "error",
      "@angular-eslint/use-component-view-encapsulation": "error",
      "@angular-eslint/use-injectable-provided-in": "error",
      "@angular-eslint/use-lifecycle-interface": "error",
      "@angular-eslint/use-pipe-transform-interface": "error",
      "@stylistic/array-bracket-spacing": [
        "error",
        "never"
      ],
      "@stylistic/arrow-parens": [
        "error",
        "as-needed",
        {
          "requireForBlockBody": false
        }
      ],
      "@stylistic/arrow-spacing": "error",
      "@stylistic/block-spacing": "error",
      "@stylistic/brace-style": "error",
      "@stylistic/comma-dangle": [
        "error",
        "never"
      ],
      "@stylistic/comma-spacing": "error",
      "@stylistic/comma-style": "error",
      "@stylistic/computed-property-spacing": "error",
      "@stylistic/curly-newline": "off",
      "@stylistic/dot-location": [
        "error",
        "property"
      ],
      "@stylistic/eol-last": "off",
      "@stylistic/exp-jsx-props-style": "off",
      "@stylistic/function-call-spacing": "error",
      "@stylistic/generator-star-spacing": "error",
      "@stylistic/implicit-arrow-linebreak": "off",
      "@stylistic/indent": [
        "off",
        "tab"
      ],
      "@stylistic/indent-binary-ops": "off",
      "@stylistic/jsx-quotes": "error",
      "@stylistic/key-spacing": "error",
      "@stylistic/keyword-spacing": "off",
      "@stylistic/line-comment-position": "off",
      "@stylistic/linebreak-style": "off",
      "@stylistic/lines-around-comment": "off",
      "@stylistic/lines-between-class-members": [
        "off",
        "always",
        {
          "exceptAfterSingleLine": true
        }
      ],
      "@stylistic/list-style": "off",
      "@stylistic/max-len": [
        "error",
        {
          "code": 150,
          "ignoreComments": true
        }
      ],
      "@stylistic/max-statements-per-line": "error",
      "@stylistic/member-delimiter-style": [
        "error"
      ],
      "@stylistic/multiline-comment-style": "off",
      "@stylistic/multiline-ternary": "off",
      "@stylistic/new-parens": "error",
      "@stylistic/newline-per-chained-call": [
        "error",
        {
          "ignoreChainWithDepth": 2
        }
      ],
      "@stylistic/no-confusing-arrow": "off",
      "@stylistic/no-extra-parens": [
        "error"
      ],
      "@stylistic/no-extra-semi": [
        "error"
      ],
      "@stylistic/no-floating-decimal": "off",
      "@stylistic/no-mixed-operators": "off",
      "@stylistic/no-mixed-spaces-and-tabs": "off",
      "@stylistic/no-multi-spaces": "error",
      "@stylistic/no-multiple-empty-lines": "error",
      "@stylistic/no-tabs": "off",
      "@stylistic/no-trailing-spaces": "error",
      "@stylistic/no-whitespace-before-property": "error",
      "@stylistic/nonblock-statement-body-position": [
        "error",
        "below"
      ],
      "@stylistic/object-curly-spacing": [
        "error",
        "always"
      ],
      "@stylistic/object-property-newline": [
        "error",
        {
          "allowAllPropertiesOnSameLine": true
        }
      ],
      "@stylistic/one-var-declaration-per-line": "off",
      "@stylistic/operator-linebreak": "off",
      "@stylistic/padded-blocks": [
        "error",
        "never"
      ],
      "@stylistic/padding-line-between-statements": "off",
      "@stylistic/quote-props": [
        "error",
        "as-needed"
      ],
      "@stylistic/quotes": [
        "error",
        "single",
        {
          "allowTemplateLiterals": "always"
        }
      ],
      "@stylistic/rest-spread-spacing": [
        "error",
        "never"
      ],
      "@stylistic/semi": "error",
      "@stylistic/semi-spacing": "error",
      "@stylistic/semi-style": "off",
      "@stylistic/space-before-blocks": "error",
      "@stylistic/space-before-function-paren": [
        "error",
        "never"
      ],
      "@stylistic/space-in-parens": "error",
      "@stylistic/space-infix-ops": "error",
      "@stylistic/space-unary-ops": "error",
      "@stylistic/spaced-comment": "off",
      "@stylistic/switch-colon-spacing": "error",
      "@stylistic/template-curly-spacing": "error",
      "@stylistic/template-tag-spacing": "error",
      "@stylistic/type-annotation-spacing": [
        "error",
        {
          "after": true,
          "before": true,
          "overrides": {
            "colon": {
              "after": true,
              "before": false
            }
          }
        }
      ],
      "@stylistic/type-generic-spacing": "error",
      "@stylistic/type-named-tuple-spacing": "error",
      "@stylistic/wrap-iife": "off",
      "@stylistic/wrap-regex": "off",
      "@stylistic/yield-star-spacing": "error",
      "@typescript-eslint/ban-ts-comment": "off",
      "@typescript-eslint/consistent-type-definitions": "error",
      "@typescript-eslint/consistent-type-exports": [
        "error",
        {
          "fixMixedExportsWithInlineTypeSpecifier": true
        }
      ],
      "@typescript-eslint/consistent-type-imports": [
        "off"
      ],
      "@typescript-eslint/default-param-last": [
        "error"
      ],
      "@typescript-eslint/dot-notation": [
        "error"
      ],
      "@typescript-eslint/init-declarations": [
        "off"
      ],
      "@typescript-eslint/naming-convention": "off",
      "@typescript-eslint/no-array-constructor": [
        "error"
      ],
      "@typescript-eslint/no-array-delete": "error",
      "@typescript-eslint/no-deprecated": "error",
      "@typescript-eslint/no-dupe-class-members": [
        "error"
      ],
      "@typescript-eslint/no-empty-function": [
        "error"
      ],
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-generated-empty-object-type": "error",
      "@typescript-eslint/no-implied-eval": [
        "error"
      ],
      "@typescript-eslint/no-import-type-side-effects": "error",
      "@typescript-eslint/no-invalid-this": [
        "error"
      ],
      "@typescript-eslint/no-magic-numbers": [
        "error",
        {
          "enforceConst": true,
          "ignore": [
            0,
            1
          ],
          "ignoreArrayIndexes": true,
          "ignoreClassFieldInitialValues": true,
          "ignoreDefaultValues": true,
          "ignoreEnums": true,
          "ignoreNumericLiteralTypes": true,
          "ignoreReadonlyClassProperties": true,
          "ignoreTypeIndexes": true
        }
      ],
      "@typescript-eslint/no-meaningless-void-operator": [
        "error",
        {
          "checkNever": false
        }
      ],
      "@typescript-eslint/no-misleading-return-type": "warn",
      "@typescript-eslint/no-mixed-enums": "error",
      "@typescript-eslint/no-non-null-asserted-nullish-coalescing": "error",
      "@typescript-eslint/no-non-null-assertion": "error",
      "@typescript-eslint/no-redeclare": [
        "error"
      ],
      "@typescript-eslint/no-redundant-type-constituents": [
        "error"
      ],
      "@typescript-eslint/no-restricted-types": "error",
      "@typescript-eslint/no-shadow": [
        "error"
      ],
      "@typescript-eslint/no-unnecessary-parameter-property-assignment": "error",
      "@typescript-eslint/no-unnecessary-type-annotations": "off",
      "@typescript-eslint/no-unnecessary-template-expression": "error",
      "@typescript-eslint/no-unnecessary-type-conversion": "error",
      "@typescript-eslint/no-unsafe-declaration-merging": [
        "error"
      ],
      "@typescript-eslint/no-unsafe-enum-comparison": "off",
      "@typescript-eslint/no-unsafe-function-type": "error",
      "@typescript-eslint/no-unsafe-never": "error",
      "@typescript-eslint/no-unsafe-operand": "error",
      "@typescript-eslint/no-unsafe-return": "off",
      "@typescript-eslint/no-unsafe-type-assertion": "off",
      "@typescript-eslint/no-unsafe-unary-minus": "error",
      "@typescript-eslint/no-unused-destructure-type-properties": "error",
      "@typescript-eslint/no-unused-expressions": [
        "error"
      ],
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          "argsIgnorePattern": "^_",
          "destructuredArrayIgnorePattern": "^_",
          "varsIgnorePattern": "^_"
        }
      ],
      "@typescript-eslint/no-use-before-define": [
        "error"
      ],
      "@typescript-eslint/no-useless-constructor": [
        "error"
      ],
      "@typescript-eslint/no-wrapper-object-types": "error",
      "@typescript-eslint/parameter-properties": "off",
      "@typescript-eslint/prefer-at": "error",
      "@typescript-eslint/prefer-optional-chain": "error",
      "@typescript-eslint/prefer-promise-reject-errors": "off",
      "@typescript-eslint/prefer-readonly": "off",
      "@typescript-eslint/prefer-readonly-parameter-types": "off",
      "@typescript-eslint/related-getter-setter-pairs": "error",
      "@typescript-eslint/require-await": [
        "error"
      ],
      "@typescript-eslint/require-types-exports": "off",
      "@typescript-eslint/restrict-comparison-operands": "error",
      "@typescript-eslint/restrict-plus-operands": "error",
      "@typescript-eslint/restrict-template-expressions": "error",
      "@typescript-eslint/return-await": [
        "error"
      ],
      "@typescript-eslint/use-unknown-in-catch-callback-variable": "off",
      "accessor-pairs": "off",
      "array-callback-return": "error",
      "arrow-body-style": "off",
      "block-scoped-var": "error",
      "camelcase": "warn",
      "capitalized-comments": "off",
      "class-methods-use-this": "off",
      "complexity": "error",
      "consistent-return": "error",
      "consistent-this": "error",
      "constructor-super": "error",
      "curly": "error",
      "default-case": "warn",
      "default-case-last": "error",
      "default-param-last": "off",
      "dot-notation": "off",
      "eqeqeq": "error",
      "for-direction": "error",
      "func-name-matching": "off",
      "func-names": "error",
      "func-style": "error",
      "getter-return": "error",
      "grouped-accessor-pairs": "warn",
      "guard-for-in": "warn",
      "id-denylist": "off",
      "id-length": [
        "error",
        {
          "max": 50,
          "min": 1
        }
      ],
      "id-match": "off",
      "import/avoid-barrel-files": "off",
      "import/avoid-importing-barrel-files": "off",
      "import/avoid-namespace-import": "off",
      "import/avoid-re-export-all": "off",
      "import/consistent-type-specifier-style": "off",
      "import/default": "off",
      "import/dynamic-import-chunkname": "off",
      "import/export": "error",
      "import/exports-last": "off",
      "import/extensions": "off",
      "import/first": "error",
      "import/group-exports": "off",
      "import/max-dependencies": [
        "error",
        {
          "ignoreTypeImports": false,
          "max": 20
        }
      ],
      "import/named": "off",
      "import/namespace": "off",
      "import/newline-after-import": "error",
      "import/no-absolute-path": "off",
      "import/no-amd": "error",
      "import/no-anonymous-default-export": "error",
      "import/no-commonjs": "error",
      "import/no-cycle": [
        "error",
        {
          "ignoreExternal": true
        }
      ],
      "import/no-default-export": "off",
      "import/no-deprecated": "off",
      "import/no-duplicates": "error",
      "import/no-dynamic-require": "off",
      "import/no-empty-named-blocks": "error",
      "import/no-extraneous-dependencies": "error",
      "import/no-import-module-exports": "error",
      "import/no-internal-modules": "off",
      "import/no-mutable-exports": "error",
      "import/no-named-as-default": "off",
      "import/no-named-as-default-member": "off",
      "import/no-named-default": "error",
      "import/no-named-export": "off",
      "import/no-namespace": "off",
      "import/no-nodejs-modules": "off",
      "import/no-relative-packages": "off",
      "import/no-relative-parent-imports": "off",
      "import/no-rename-default": "off",
      "import/no-restricted-paths": "off",
      "import/no-self-import": "error",
      "import/no-self-package-import": "error",
      "import/no-unassigned-import": "off",
      "import/no-unresolved": "off",
      "import/no-unused-modules": "off",
      "import/no-useless-path-segments": "error",
      "import/no-webpack-loader-syntax": "error",
      "import/order": [
        "error",
        {
          "alphabetize": {
            "caseInsensitive": true,
            "order": "asc"
          },
          "groups": [
            "builtin",
            "external",
            "internal",
            "parent",
            "sibling",
            "index"
          ]
        }
      ],
      "import/prefer-default-export": "off",
      "import/prefer-namespace-import": "off",
      "import/unambiguous": "off",
      "init-declarations": "off",
      "logical-assignment-operators": [
        "error",
        "always",
        {
          "enforceForIfStatements": true
        }
      ],
      "max-classes-per-file": [
        "error",
        1
      ],
      "max-depth": [
        "error",
        3
      ],
      "max-lines": [
        "error",
        150
      ],
      "max-lines-per-function": [
        "error",
        40
      ],
      "max-nested-callbacks": [
        "error",
        3
      ],
      "max-params": [
        "error",
        8
      ],
      "max-statements": [
        "error",
        20
      ],
      "new-cap": [
        "error",
        {
          "capIsNewExceptions": [
            "Attribute",
            "Component",
            "ContentChild",
            "ContentChildren",
            "Directive",
            "Host",
            "HostBinding",
            "HostListener",
            "Inject",
            "Injectable",
            "Input",
            "NgModule",
            "Optional",
            "Output",
            "Pipe",
            "Self",
            "Service",
            "SkipSelf",
            "Subjectize",
            "ViewChild",
            "ViewChildren"
          ]
        }
      ],
      "no-alert": "error",
      "no-array-constructor": "off",
      "no-async-promise-executor": "error",
      "no-await-in-loop": "error",
      "no-bitwise": "error",
      "no-caller": "error",
      "no-case-declarations": "error",
      "no-class-assign": "error",
      "no-compare-neg-zero": "error",
      "no-cond-assign": "error",
      "no-console": "error",
      "no-const-assign": "error",
      "no-constant-binary-expression": "error",
      "no-constant-condition": "error",
      "no-constructor-return": "error",
      "no-continue": "off",
      "no-control-regex": "error",
      "no-debugger": "error",
      "no-delete-var": "error",
      "no-div-regex": "error",
      "no-dupe-args": "error",
      "no-dupe-class-members": "off",
      "no-dupe-else-if": "error",
      "no-dupe-keys": "error",
      "no-duplicate-case": "error",
      "no-duplicate-imports": "off",
      "no-else-return": "error",
      "no-empty": "off",
      "no-empty-character-class": "error",
      "no-empty-function": "off",
      "no-empty-pattern": "warn",
      "no-empty-static-block": "off",
      "no-eq-null": "error",
      "no-eval": "error",
      "no-ex-assign": "error",
      "no-extend-native": "error",
      "no-extra-bind": "error",
      "no-extra-boolean-cast": [
        "error",
        {
          "enforceForInnerExpressions": true
        }
      ],
      "no-extra-label": "error",
      "no-fallthrough": "error",
      "no-func-assign": "error",
      "no-global-assign": "error",
      "no-implicit-coercion": "off",
      "no-implicit-globals": "error",
      "no-implied-eval": "off",
      "no-import-assign": "error",
      "no-inline-comments": "off",
      "no-inner-declarations": "error",
      "no-invalid-regexp": "error",
      "no-invalid-this": "off",
      "no-irregular-whitespace": "error",
      "no-iterator": "error",
      "no-label-var": "error",
      "no-labels": "error",
      "no-lone-blocks": "error",
      "no-lonely-if": "error",
      "no-loop-func": "error",
      "no-loss-of-precision": "error",
      "no-magic-numbers": "off",
      "no-misleading-character-class": "error",
      "no-multi-assign": "error",
      "no-multi-str": "warn",
      "no-negated-condition": "error",
      "no-nested-ternary": "off",
      "no-new": "off",
      "no-new-func": "error",
      "no-new-native-nonconstructor": "error",
      "no-new-wrappers": "error",
      "no-nonoctal-decimal-escape": "error",
      "no-obj-calls": "error",
      "no-object-constructor": "error",
      "no-octal": "error",
      "no-octal-escape": "error",
      "no-param-reassign": "error",
      "no-plusplus": "off",
      "no-promise-executor-return": "error",
      "no-proto": "error",
      "no-prototype-builtins": "error",
      "no-redeclare": "off",
      "no-regex-spaces": "error",
      "no-restricted-exports": "off",
      "no-restricted-globals": "off",
      "no-restricted-imports": "off",
      "no-restricted-properties": "off",
      "no-restricted-syntax": "off",
      "no-return-assign": "off",
      "no-script-url": "error",
      "no-secrets/no-pattern-match": "off",
      "no-secrets/no-secrets": [
        "error",
        {
          "ignoreContent": [
            "__zone_symbol__UNPATCHED_EVENTS"
          ]
        }
      ],
      "no-self-assign": "error",
      "no-self-compare": "error",
      "no-sequences": "error",
      "no-setter-return": "error",
      "no-shadow": "off",
      "no-shadow-restricted-names": "error",
      "no-sparse-arrays": "error",
      "no-template-curly-in-string": "error",
      "no-ternary": "off",
      "no-this-before-super": "error",
      "no-throw-literal": "off",
      "no-unassigned-vars": "error",
      "no-undef": "off",
      "no-undef-init": "error",
      "no-undefined": "off",
      "no-underscore-dangle": "off",
      "no-unexpected-multiline": "error",
      "no-unmodified-loop-condition": "error",
      "no-unneeded-ternary": "error",
      "no-unreachable": "error",
      "no-unreachable-loop": "error",
      "no-unsafe-finally": "error",
      "no-unsafe-negation": "error",
      "no-unsafe-optional-chaining": "error",
      "no-unsanitized/method": "error",
      "no-unsanitized/property": "error",
      "no-unused-expressions": "off",
      "no-unused-labels": "error",
      "no-unused-private-class-members": "error",
      "no-unused-vars": "off",
      "no-use-before-define": "off",
      "no-useless-assignment": "error",
      "no-useless-backreference": "error",
      "no-useless-call": "error",
      "no-useless-catch": "error",
      "no-useless-computed-key": "error",
      "no-useless-concat": "error",
      "no-useless-constructor": "off",
      "no-useless-escape": "error",
      "no-useless-rename": "error",
      "no-useless-return": "error",
      "no-var": "error",
      "no-void": "error",
      "no-warning-comments": "warn",
      "no-with": "error",
      "object-shorthand": "error",
      "one-var": "off",
      "operator-assignment": "error",
      "prefer-arrow-callback": "error",
      "prefer-arrow-functions/prefer-arrow-functions": [
        "warn",
        {
          "allowedNames": [
            "ngAfterContentChecked",
            "ngAfterContentInit",
            "ngAfterViewChecked",
            "ngAfterViewInit",
            "ngDoBootstrap",
            "ngDoCheck",
            "ngOnChanges",
            "ngOnDestroy",
            "ngOnInit"
          ],
          "allowNamedFunctions": false,
          "classPropertiesAllowed": true,
          "disallowPrototype": true,
          "returnStyle": "implicit",
          "singleReturnOnly": false
        }
      ],
      "prefer-const": "error",
      "prefer-destructuring": "off",
      "prefer-exponentiation-operator": "off",
      "prefer-named-capture-group": "off",
      "prefer-numeric-literals": "warn",
      "prefer-object-has-own": "off",
      "prefer-object-spread": "off",
      "prefer-promise-reject-errors": "off",
      "prefer-regex-literals": "off",
      "prefer-rest-params": "error",
      "prefer-spread": "error",
      "prefer-template": "error",
      "preserve-caught-error": "error",
      "promise/always-return": "off",
      "promise/avoid-new": "warn",
      "promise/catch-or-return": [
        "error",
        {
          "allowThen": true,
          "terminationMethod": [
            "catch",
            "finally"
          ]
        }
      ],
      "promise/no-callback-in-promise": "off",
      "promise/no-multiple-resolved": "error",
      "promise/no-native": "off",
      "promise/no-nesting": "off",
      "promise/no-new-statics": "error",
      "promise/no-promise-in-callback": "off",
      "promise/no-return-in-finally": "warn",
      "promise/no-return-wrap": [
        "error",
        {
          "allowReject": true
        }
      ],
      "promise/param-names": "error",
      "promise/prefer-await-to-callbacks": "off",
      "promise/prefer-await-to-then": "off",
      "promise/prefer-catch": "warn",
      "promise/spec-only": [
        "error",
        {
          "allowedMethods": [
            "try"
          ]
        }
      ],
      "promise/valid-params": "warn",
      "radix": "error",
      "require-atomic-updates": "error",
      "require-await": "off",
      "require-unicode-regexp": "warn",
      "require-yield": "error",
      "sort-imports": "off",
      "sort-keys": "off",
      "sort-vars": "off",
      "strict": "off",
      "symbol-description": "error",
      "unicode-bom": "off",
      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": [
        "warn",
        {
          "args": "after-used",
          "argsIgnorePattern": "^_",
          "vars": "all",
          "varsIgnorePattern": "^_"
        }
      ],
      "use-isnan": "error",
      "valid-typeof": "error",
      "vars-on-top": "off",
      "yoda": "warn"
    }
  },
  {
    "files": ["**/*.html"],
    "extends": [
      ...angular.configs.templateRecommended,
      ...angular.configs.templateAccessibility,
    ],
    "rules": {
      "@angular-eslint/template/alt-text": "error",
      "@angular-eslint/template/attributes-order": "error",
      "@angular-eslint/template/banana-in-box": "error",
      "@angular-eslint/template/button-has-type": "error",
      "@angular-eslint/template/click-events-have-key-events": "error",
      "@angular-eslint/template/conditional-complexity": [
        "error",
        {
          "maxComplexity": 3
        }
      ],
      "@angular-eslint/template/cyclomatic-complexity": [
        "error",
        {
          "maxComplexity": 5
        }
      ],
      "@angular-eslint/template/elements-content": "error",
      "@angular-eslint/template/eqeqeq": "error",
      "@angular-eslint/template/i18n": "off",
      "@angular-eslint/template/interactive-supports-focus": "error",
      "@angular-eslint/template/label-has-associated-control": "error",
      "@angular-eslint/template/mouse-events-have-key-events": "error",
      "@angular-eslint/template/no-any": "error",
      "@angular-eslint/template/no-autofocus": "error",
      "@angular-eslint/template/no-call-expression": "off",
      "@angular-eslint/template/no-distracting-elements": "error",
      "@angular-eslint/template/no-duplicate-attributes": [
        "error",
        {
          "allowStylePrecedenceDuplicates": true
        }
      ],
      "@angular-eslint/template/no-empty-control-flow": "error",
      "@angular-eslint/template/no-inline-styles": [
        "error",
        {
          "allowBindToStyle": true
        }
      ],
      "@angular-eslint/template/no-interpolation-in-attributes": "error",
      "@angular-eslint/template/no-multi-token-class-key": "error",
      "@angular-eslint/template/no-negated-async": "off",
      "@angular-eslint/template/no-nested-tags": "error",
      "@angular-eslint/template/no-non-null-assertion": "error",
      "@angular-eslint/template/no-outerhtml": "error",
      "@angular-eslint/template/no-positive-tabindex": "error",
      "@angular-eslint/template/prefer-at-else": "error",
      "@angular-eslint/template/prefer-at-empty": "error",
      "@angular-eslint/template/prefer-built-in-pipes": "error",
      "@angular-eslint/template/prefer-class-binding": "error",
      "@angular-eslint/template/prefer-contextual-for-variables": "error",
      "@angular-eslint/template/prefer-control-flow": "error",
      "@angular-eslint/template/prefer-let-for-async-pipe": "error",
      "@angular-eslint/template/prefer-ngsrc": "off",
      "@angular-eslint/template/prefer-self-closing-tags": "error",
      "@angular-eslint/template/prefer-static-string-properties": "error",
      "@angular-eslint/template/prefer-style-binding": "error",
      "@angular-eslint/template/prefer-template-literal": "error",
      "@angular-eslint/template/require-switch-default": "error",
      "@angular-eslint/template/role-has-required-aria": "error",
      "@angular-eslint/template/table-scope": "error",
      "@angular-eslint/template/use-track-by-function": "error",
      "@angular-eslint/template/valid-aria": "error"
    }
  }
);
