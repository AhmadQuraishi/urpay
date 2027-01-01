module.exports = {
  root: true,
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true,
    },
  },
  env: {
    es6: true,
    node: true,
    browser: true,
    jest: true,
  },
  extends: [],
  globals: {
    __DEV__: 'readonly',
  },
  rules: {
    'no-undef': 'error',
    // Suppress "rule not found" for inline eslint-disable comments
    'react-hooks/exhaustive-deps': 'off',
    'react-hooks/rules-of-hooks': 'off',
    'react/react-in-jsx-scope': 'off',
    'prettier/prettier': 'off',
    '@typescript-eslint/no-unused-vars': 'off',
  },
  plugins: ['react-hooks', 'react'],
  overrides: [
    {
      // JS/JSX files — use hermes-eslint + ft-flow to handle Flow syntax
      files: ['*.js', '*.jsx'],
      parser: 'hermes-eslint',
      plugins: ['ft-flow'],
      rules: {
        'no-undef': 'error',
        'ft-flow/define-flow-type': 'warn',
        'ft-flow/use-flow-type': 'warn',
      },
    },
    {
      // TS/TSX files — TypeScript already checks for undefined, so disable no-undef
      files: ['*.ts', '*.tsx'],
      parser: '@typescript-eslint/parser',
      parserOptions: {
        ecmaVersion: 2021,
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
      },
      plugins: ['@typescript-eslint'],
      rules: {
        'no-undef': 'off',
        '@typescript-eslint/no-unused-vars': 'off',
      },
    },
  ],
};
