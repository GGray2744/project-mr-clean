import globals from 'globals'
import reactRefresh from 'eslint-plugin-react-refresh'
import config from "@ethang/eslint-config/eslint.config.js";
import tseslint from "typescript-eslint";
import reactConfig from "@ethang/eslint-config/config.react.js";
import importPlugin from 'eslint-plugin-import';

export default tseslint.config(
  {
    ignores: ['dist'],
  },
  ...config,
  ...reactConfig,
  importPlugin.flatConfigs.recommended,
  {
    files: [
      '**/*.{ts,tsx}'
    ],

    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        project: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },

    settings: {
      'import/resolver': {
        typescript: {},
      },
    },

    plugins: {
      'react-refresh': reactRefresh,
    },

    rules: {
      'stylistic-ts/quotes': [
        'error',
        'single',
        {
          avoidEscape: true,
          allowTemplateLiterals: true,
        }
      ],
      'arrow-body-style': [
        'error',
        'as-needed',
      ],
      'unicorn/filename-case': [
        'error',
        {
          cases: {
            'camelCase': true,
            'pascalCase': true,
          }
        }
      ],
      'react/naming-convention/filename': 'off', // Covered by unicorn/filename-case
      'max-statements': [
        'error',
        20
      ],
      'yoda': [
        'error',
        'never',
        {
          "exceptRange": true,
        }
      ],
      'stylistic-ts/no-extra-parens': 'off',
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            // enforce unidirectional codebase:

            // e.g. src/app can import from src/features but not the other way around
            {
                target: './src/features',
                from: './src/app',
            },

            // e.g src/features and src/app can import from these shared modules but not the other way around
            {
              target: [
                  './src/components',
                  './src/hooks',
                  './src/lib',
                  './src/types',
                  './src/utils',
              ],
              from: [
                './src/features',
                './src/app',
              ],
            },
          ],
        },
      ],

      // Disabled due to a bug handling alias imports starting with '~'
      // See: https://github.com/eslint-community/eslint-plugin-n/issues/379
      'n/no-extraneous-import': 'off',

      'perfectionist/sort-imports': [
        'error',
        {
          internalPattern: ['^~.*/.*'],
        }
      ],

      'unicorn/prevent-abbreviations': 'off',
    },
  },
);
