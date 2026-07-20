import js from '@eslint/js';
import globals from 'globals';
import nodePlugin from 'eslint-plugin-n';
import prettierPlugin from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';

export default [
  // ─── Ignored paths ─────────────────────────────────────────────────────────
  { ignores: ['node_modules', 'logs', 'temp', 'public', 'certs'] },

  // ─── Node.js ES Module files ────────────────────────────────────────────────
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.es2021,
      },
    },
    plugins: {
      n: nodePlugin,
      prettier: prettierPlugin,
    },
    rules: {
      // ── ESLint recommended — downgraded to warn for gradual adoption ─────────
      ...Object.fromEntries(
        Object.entries(js.configs.recommended.rules).map(([rule, val]) => [
          rule,
          Array.isArray(val) ? ['warn', ...val.slice(1)] : val === 'error' ? 'warn' : val,
        ])
      ),

      // ── Node.js plugin rules — downgraded to warn ───────────────────────────
      ...Object.fromEntries(
        Object.entries(nodePlugin.configs['recommended-module'].rules).map(([rule, val]) => [
          rule,
          Array.isArray(val) ? ['warn', ...val.slice(1)] : val === 'error' ? 'warn' : val,
        ])
      ),

      // ── Turn off rules that clash with our project structure ────────────────
      'n/no-unpublished-import': 'off',
      'n/no-missing-import': 'off',
      'n/no-process-exit': 'off',

      // ── Code quality — warn only (safe for gradual adoption) ────────────────
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      'no-console': 'off',
      'no-debugger': 'warn',
      'no-undef': 'warn',

      // ── Prettier integration ────────────────────────────────────────────────
      'prettier/prettier': 'warn',
    },
  },

  // ─── Prettier disables all conflicting ESLint style rules ─────────────────
  prettierConfig,
];
