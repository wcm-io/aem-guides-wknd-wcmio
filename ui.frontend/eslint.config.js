'use strict';

const tseslint = require('typescript-eslint');

module.exports = tseslint.config(
    {
        ignores: ['../ui.apps/', 'dist/', 'node_modules/', 'src/main/webpack/tests/', 'util.js', 'webpack.*.js', 'clientlib.config.js', 'eslint.config.js']
    },
    ...tseslint.configs.recommended,
    {
        files: ['**/*.ts', '**/*.js'],
        rules: {
            'curly': 1,
            '@typescript-eslint/no-unused-vars': 1,
            '@typescript-eslint/no-unused-expressions': 1,
            '@typescript-eslint/explicit-function-return-type': 0,
            '@typescript-eslint/no-explicit-any': 0,
            'max-len': [1, 150],
            'new-parens': 1,
            'no-bitwise': 1,
            'no-cond-assign': 1,
            'eol-last': 1,
            'func-style': ['error', 'declaration', { allowArrowFunctions: true }],
            'semi': 1,
            'no-var': 0
        }
    }
);
