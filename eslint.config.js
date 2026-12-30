import defaultEnigmatryConfiguration from './libs/eslint-config/index.js';
import vitest from '@vitest/eslint-plugin';
import { defineConfig } from "eslint/config";

export default defineConfig([
    ...defaultEnigmatryConfiguration,
    {
        ignores: ['libs/scss-foundation/coverage/**']
    },
    {
        files: ['libs/**/*.ts'],
        rules: {
            '@angular-eslint/use-injectable-provided-in': 'off', // TODO BP-1753: 7 injectables (date/time adapters, event plugins, spinner overlay, field formatter) are provided where used
            '@typescript-eslint/no-explicit-any': 'error',
            '@typescript-eslint/no-unnecessary-condition': 'error',
            'no-restricted-imports': ['error', {
                patterns: [{
                    group: ['src/**'],
                    message: 'Libraries must not import from the demo app. The `src/*` tsconfig path exists only for generated demo-app code.'
                }]
            }]
        }
    },
    {
        files: ['libs/entry-components/search-filter/entry-search-filter.component.ts'],
        rules: {
            'import/max-dependencies': 'off' // TODO BP-1753: 21 imports, one over the limit; the component needs splitting up
        }
    },
    {
        files: ['libs/entry-form/**/*.ts'],
        rules: {
            '@angular-eslint/prefer-standalone': 'off' // TODO BP-1647: 8 declarations in entry-form are still NgModule-declared; two of its modules still pull in Formly
        }
    },
    {
        files: ['libs/**/*.spec.ts'],
        plugins: { vitest },
        rules: {
            'import/no-extraneous-dependencies': ['error', { packageDir: import.meta.dirname }],
            'vitest/consistent-each-for': ['error', { describe: 'each', it: 'each', suite: 'each', test: 'each' }],
            'vitest/consistent-test-it': ['error', { fn: 'it', withinDescribe: 'it' }],
            'vitest/consistent-vitest-vi': ['error', { fn: 'vi' }],
            'vitest/expect-expect': ['error', { assertFunctionNames: ['expect'] }],
            'vitest/hoisted-apis-on-top': 'error',
            'vitest/max-expects': ['error', { max: 4 }],
            'vitest/max-nested-describe': ['error', { max: 2 }],
            'vitest/no-alias-methods': 'error',
            'vitest/no-commented-out-tests': 'error',
            'vitest/no-conditional-expect': 'error',
            'vitest/no-conditional-in-test': 'warn',
            'vitest/no-conditional-tests': 'error',
            'vitest/no-disabled-tests': 'error',
            'vitest/no-done-callback': 'error',
            'vitest/no-duplicate-hooks': 'error',
            'vitest/no-focused-tests': 'error',
            'vitest/no-identical-title': 'error',
            'vitest/no-import-node-test': 'error',
            'vitest/no-interpolation-in-snapshots': 'error',
            'vitest/no-large-snapshots': ['warn', { maxSize: 50 }],
            'vitest/no-mocks-import': 'error',
            'vitest/no-restricted-matchers': ['warn', {
                toBeTruthy: 'Avoid toBeTruthy; assert the specific condition instead.',
                toBeFalsy: 'Avoid toBeFalsy; assert the specific condition instead.'
            }],
            'vitest/no-standalone-expect': 'error',
            'vitest/no-test-prefixes': 'error',
            'vitest/no-test-return-statement': 'error',
            'vitest/no-unneeded-async-expect-function': 'error',
            'vitest/padding-around-after-all-blocks': 'error',
            'vitest/padding-around-after-each-blocks': 'error',
            'vitest/padding-around-before-all-blocks': 'error',
            'vitest/padding-around-before-each-blocks': 'error',
            'vitest/padding-around-describe-blocks': 'error',
            'vitest/padding-around-test-blocks': 'error',
            'vitest/prefer-called-exactly-once-with': 'warn',
            'vitest/prefer-called-times': 'error',
            'vitest/prefer-called-with': 'error',
            'vitest/prefer-comparison-matcher': 'error',
            'vitest/prefer-each': 'error',
            'vitest/prefer-equality-matcher': 'error',
            'vitest/prefer-expect-type-of': 'error',
            'vitest/prefer-expect-resolves': 'error',
            'vitest/prefer-hooks-in-order': 'warn',
            'vitest/prefer-hooks-on-top': 'warn',
            'vitest/prefer-import-in-mock': 'error',
            'vitest/prefer-importing-vitest-globals': 'error',
            'vitest/prefer-lowercase-title': ['warn', { ignore: ['describe'] }],
            'vitest/prefer-mock-promise-shorthand': 'error',
            'vitest/prefer-mock-return-shorthand': 'error',
            'vitest/prefer-snapshot-hint': 'warn',
            'vitest/prefer-spy-on': 'error',
            'vitest/prefer-strict-boolean-matchers': 'error',
            'vitest/prefer-strict-equal': 'error',
            'vitest/prefer-to-be': 'error',
            'vitest/prefer-to-be-object': 'error',
            'vitest/prefer-to-contain': 'error',
            'vitest/prefer-to-have-been-called-times': 'error',
            'vitest/prefer-to-have-length': 'warn',
            'vitest/prefer-todo': 'warn',
            'vitest/prefer-vi-mocked': 'error',
            'vitest/require-awaited-expect-poll': 'error',
            'vitest/require-hook': ['error', { allowedFunctionCalls: [] }],
            'vitest/require-local-test-context-for-concurrent-snapshots': 'error',
            'vitest/require-mock-type-parameters': ['warn', { checkImportFunctions: false }],
            'vitest/require-to-throw-message': 'error',
            'vitest/require-top-level-describe': 'error',
            'vitest/valid-describe-callback': 'error',
            'vitest/valid-expect': 'error',
            'vitest/valid-expect-in-promise': 'error',
            'vitest/valid-title': ['error', { allowArguments: false, ignoreTypeOfDescribeName: false }],
            // Spec tables are literal test data, and describe/it.each callbacks nest and grow by design.
            '@typescript-eslint/no-magic-numbers': 'off',
            'max-lines-per-function': ['error', 140],
            'max-nested-callbacks': ['error', 7]
        }
    },
    {
        files: ['libs/**/*.html'],
        rules: {
            '@angular-eslint/template/cyclomatic-complexity': 'off', // TODO BP-1753: 12 sites in 4 templates (entry-table x7) need the templates split up
            '@angular-eslint/template/no-non-null-assertion': 'off' // TODO BP-1753: 15 `!` assertions in 9 templates (entry-table x7)
        }
    }
]);