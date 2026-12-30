import defaultEnigmatryConfiguration from '../../libs/eslint-config/index.js';
import { join } from "node:path";
import { defineConfig } from "eslint/config";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import { createNodeResolver } from "eslint-plugin-import-x";

export default defineConfig([
    ...defaultEnigmatryConfiguration,
    {
        ignores: ['src/assets/**', 'src/**/generated/**']
    },
    {
        files: ['src/**/*.ts'],
        settings: {
            'import-x/resolver-next': [createTypeScriptImportResolver({ project: join(import.meta.dirname, '../../tsconfig.json') }), createNodeResolver()]
        },
        rules: {
            '@typescript-eslint/no-explicit-any': 'error',
            '@typescript-eslint/no-unnecessary-condition': 'error'
        }
    },
    {
        // The example implements the abstract EntryPermissionService and its component provides it against that token.
        files: ['src/app/examples/permissions/permissions-example/permission.service.ts'],
        rules: {
            '@angular-eslint/use-injectable-provided-in': 'off'
        }
    },
    {
        // TODO BP-1646: the Formly examples and the Form page stay NgModule-declared until Formly is removed.
        files: ['src/app/examples/form/**/*.ts', 'src/app/examples/validation/formly/**/*.ts'],
        rules: {
            '@angular-eslint/prefer-standalone': 'off'
        }
    },
    {
        files: ['src/app/examples/form/form-example.module.ts'],
        rules: {
            'import/max-dependencies': 'off' // TODO BP-1646: the module goes away with the Formly examples
        }
    },
    {
        files: ['src/**/*.html'],
        rules: {
            '@angular-eslint/template/cyclomatic-complexity': 'off' // TODO BP-1753: 1 site, the example viewer template, needs splitting up
        }
    }
]);