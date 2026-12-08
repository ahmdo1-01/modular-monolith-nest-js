// eslint.config.mjs
export default [
  {
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['../**/internal/**', 'src/modules/*/internal/**'],
              message:
                'Do not import from another module’s internal/ folder. Use its public/ interface instead.',
            },
          ],
        },
      ],
    },
  },
];