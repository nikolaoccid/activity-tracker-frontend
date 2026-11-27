module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended', 'plugin:react-hooks/recommended'],
  ignorePatterns: ['dist', '.eslintrc.cjs', 'src/shared/api/codegen'],
  parser: '@typescript-eslint/parser',
  plugins: ['react-refresh', 'simple-import-sort', 'boundaries'],
  settings: {
    'import/resolver': { node: { extensions: ['.js', '.ts', '.tsx'] } },
    'boundaries/elements': [
      { type: 'app', pattern: 'src/app', mode: 'folder' },
      { type: 'feature', pattern: 'src/features/*', mode: 'folder', capture: ['feature'] },
      { type: 'shared', pattern: 'src/shared', mode: 'folder' },
      { type: 'test-support', pattern: 'src/test', mode: 'folder' },
    ],
    'boundaries/ignore': ['**/*.test.ts', '**/*.test.tsx', 'src/architecture.test.ts'],
  },
  overrides: [
    {
      // One way to build a form control: the shared fields (label, error wiring, touch sizing). No raw controls in features.
      files: ['src/features/**/*.tsx'],
      excludedFiles: ['**/*.test.tsx'],
      rules: {
        'no-restricted-syntax': [
          'error',
          {
            selector: "JSXOpeningElement[name.name=/^(input|select|textarea)$/]",
            message: 'Use TextField / SelectField / ReadOnlyField from shared/ui/form-fields.',
          },
        ],
      },
    },
  ],
  rules: {
    // Named exports only: one name per thing everywhere, easier to find and rename.
    'no-restricted-exports': ['error', { restrictDefaultExports: { direct: true, named: true, defaultFrom: true } }],
    'no-restricted-imports': ['error', { patterns: ['pivotal-ui*', '**/codegen/*'] }],
    'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    '@typescript-eslint/no-explicit-any': 'error',
    '@typescript-eslint/ban-ts-comment': 'error',
    'no-console': 'error',
    'simple-import-sort/imports': 'error',
    'simple-import-sort/exports': 'error',
    '@typescript-eslint/no-unused-vars': 'warn',
    // app -> features -> shared; features see each other only through index.ts (also covered by architecture.test.ts)
    'boundaries/element-types': [
      'error',
      {
        default: 'disallow',
        rules: [
          { from: 'app', allow: ['app', 'feature', 'shared'] },
          { from: 'feature', allow: ['feature', 'shared'] },
          { from: 'shared', allow: ['shared'] },
          { from: 'test-support', allow: ['shared'] },
        ],
      },
    ],
    'boundaries/entry-point': [
      'error',
      {
        default: 'disallow',
        rules: [
          { target: ['feature'], allow: 'index.ts' },
          { target: ['app', 'shared'], allow: '**' },
        ],
      },
    ],
  },
};
