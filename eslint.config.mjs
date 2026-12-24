// @ts-check
import eslint from '@eslint/js';
import boundaries from 'eslint-plugin-boundaries';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const shared = { element: { type: 'shared' } };
const appOrShared = { element: { type: ['app', 'shared'] } };
const featureEntryPoint = { element: { type: 'feature', fileInternalPath: 'index.ts' } };

export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'src/shared/api/codegen'] },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: { globals: { ...globals.browser, ...globals.es2020 } },
    linterOptions: { reportUnusedDisableDirectives: true },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      'simple-import-sort': simpleImportSort,
      boundaries,
    },
    settings: {
      'boundaries/elements': [
        { type: 'app', pattern: 'src/app' },
        { type: 'feature', pattern: 'src/features/*', capture: ['feature'] },
        { type: 'shared', pattern: 'src/shared' },
        { type: 'test-support', pattern: 'src/test' },
      ],
      'boundaries/ignore': ['**/*.test.ts', '**/*.test.tsx', 'src/architecture.test.ts'],
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      // Named exports only: one name per thing everywhere, easier to find and rename.
      'no-restricted-exports': ['error', { restrictDefaultExports: { direct: true, named: true, defaultFrom: true } }],
      'no-restricted-imports': ['error', { patterns: ['pivotal-ui*', '**/codegen/*'] }],
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': 'error',
      '@typescript-eslint/no-unused-vars': 'warn',
      'no-console': 'error',
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
      // app -> features -> shared; features see each other only through index.ts (also covered by architecture.test.ts)
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: [
            { from: { element: { type: 'app' } }, allow: { to: [appOrShared, featureEntryPoint] } },
            { from: { element: { type: 'feature' } }, allow: { to: [shared, featureEntryPoint] } },
            { from: { element: { type: 'shared' } }, allow: { to: shared } },
            { from: { element: { type: 'test-support' } }, allow: { to: shared } },
          ],
        },
      ],
    },
  },
  {
    // One way to build a form control: the shared fields (label, error wiring, touch sizing). No raw controls in features.
    files: ['src/features/**/*.tsx'],
    ignores: ['**/*.test.tsx'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: 'JSXOpeningElement[name.name=/^(input|select|textarea)$/]',
          message: 'Use TextField / SelectField / ReadOnlyField from shared/ui/form-fields.',
        },
      ],
    },
  },
);
