import type { ESLint } from 'eslint';
import { defineConfig, globalIgnores } from 'eslint/config';
import js from '@eslint/js';
import typescriptEslintEslintPlugin from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import globals from 'globals';

const typescriptPlugin = typescriptEslintEslintPlugin as unknown as ESLint.Plugin;

const config = defineConfig([
  globalIgnores(['**/dist/**']),
  // ESLint JS
  {
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: globals.node },
    rules: {
      'accessor-pairs': ['error'],
      'array-callback-return': ['error'],
      'no-await-in-loop': ['error'],
      'no-constructor-return': ['error'],
      'no-duplicate-imports': ['error', { allowSeparateTypeImports: true }],
      'no-inner-declarations': ['error'],
      'no-promise-executor-return': ['error'],
      'no-self-compare': ['error'],
      'no-template-curly-in-string': ['error'],
      'no-unassigned-vars': ['error'],
      'no-unmodified-loop-condition': ['error'],
      'no-unreachable-loop': ['error'],
      'no-use-before-define': ['error'],
      'no-useless-assignment': ['error'],
      'require-atomic-updates': ['error'],
      'block-scoped-var': ['error'],
      camelcase: ['error', { properties: 'always' }],
      complexity: ['warn', { max: 10 }],
      'consistent-return': ['error'],
      'consistent-this': ['error'],
      'default-case': ['error'],
      'default-case-last': ['error'],
      'default-param-last': ['error'],
      'dot-notation': ['error'],
      eqeqeq: ['error'],
      'func-name-matching': ['error'],
      'func-style': ['error', 'declaration'],
      'grouped-accessor-pairs': ['error'],
      'guard-for-in': ['error'],
      'logical-assignment-operators': ['error'],
      'max-depth': ['warn', { max: 4 }],
      'max-params': ['warn', { max: 3 }],
      'no-alert': ['warn'],
      'no-array-constructor': ['error'],
      'no-bitwise': ['error'],
      'no-caller': ['error'],
      'no-console': ['warn'],
      'no-div-regex': ['error'],
      'no-else-return': ['error'],
      'no-eq-null': ['error'],
      'no-eval': ['error'],
      'no-extend-native': ['error'],
      'no-extra-bind': ['error'],
      'no-extra-label': ['error'],
      'no-implicit-coercion': ['error'],
      'no-implicit-globals': ['error'],
      'no-implied-eval': ['error'],
      'no-inline-comments': ['error'],
      'no-invalid-this': ['error'],
      'no-iterator': ['error'],
      'no-label-var': ['error'],
      'no-labels': ['error'],
      'no-lone-blocks': ['error'],
      'no-lonely-if': ['error'],
      'no-loop-func': ['error'],
      'no-multi-assign': ['error'],
      'no-nested-ternary': ['warn'],
      'no-new': ['error'],
      'no-new-func': ['error'],
      'no-new-wrappers': ['error'],
      'no-object-constructor': ['error'],
      'no-octal-escape': ['error'],
      'no-param-reassign': ['error'],
      'no-proto': ['error'],
      'no-return-assign': ['error'],
      'no-script-url': ['error'],
      'no-sequences': ['error'],
      'no-shadow': ['error'],
      'no-throw-literal': ['error'],
      'no-undef-init': ['error'],
      'no-undefined': ['error'],
      'no-underscore-dangle': ['error'],
      'no-unneeded-ternary': ['error'],
      'no-unused-expressions': ['error'],
      'no-useless-call': ['error'],
      'no-useless-computed-key': ['error'],
      'no-useless-concat': ['error'],
      'no-useless-constructor': ['error'],
      'no-useless-rename': ['error'],
      'no-useless-return': ['error'],
      'no-var': ['error'],
      'no-void': ['error', { allowAsStatement: true }],
      'object-shorthand': ['error'],
      'operator-assignment': ['error'],
      'prefer-arrow-callback': ['error'],
      'prefer-const': ['error'],
      'prefer-exponentiation-operator': ['error'],
      'prefer-object-has-own': ['error'],
      'prefer-object-spread': ['error'],
      'prefer-promise-reject-errors': ['error'],
      'prefer-regex-literals': ['error'],
      'prefer-rest-params': ['error'],
      'prefer-spread': ['error'],
      'prefer-template': ['error'],
      'symbol-description': ['error'],
      yoda: ['error']
    }
  },
  // TypeScript ESLint
  {
    files: ['**/*.ts', '**/*.tsx'],
    plugins: { '@typescript-eslint': typescriptPlugin },
    languageOptions: {
      parser: tsParser,
      parserOptions: { projectService: true }
    },
    extends: [
      '@typescript-eslint/strict-type-checked',
      '@typescript-eslint/stylistic-type-checked'
    ],
    rules: {
      '@typescript-eslint/require-await': 'off',
      '@typescript-eslint/no-empty-function': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
      '@typescript-eslint/consistent-type-exports': ['error'],
      '@typescript-eslint/consistent-type-imports': ['error'],
      '@typescript-eslint/method-signature-style': ['error'],
      '@typescript-eslint/no-floating-promises': ['error'],
      '@typescript-eslint/no-import-type-side-effects': ['error'],
      '@typescript-eslint/no-misused-promises': [
        'error',
        { checksVoidReturn: { attributes: false } }
      ],
      '@typescript-eslint/prefer-readonly': ['error'],
      '@typescript-eslint/promise-function-async': ['error'],
      '@typescript-eslint/require-array-sort-compare': ['error'],
      'default-case': 'off',
      '@typescript-eslint/switch-exhaustiveness-check': [
        'error',
        { requireDefaultForNonUnion: true }
      ],
      // TypeScript-aware versions of the core rules above
      'consistent-return': 'off',
      '@typescript-eslint/consistent-return': ['error'],
      'default-param-last': 'off',
      '@typescript-eslint/default-param-last': ['error'],
      'no-invalid-this': 'off',
      '@typescript-eslint/no-invalid-this': ['error'],
      'no-shadow': 'off',
      '@typescript-eslint/no-shadow': ['error'],
      'no-use-before-define': 'off',
      '@typescript-eslint/no-use-before-define': ['error']
    }
  }
]);

export default config;
