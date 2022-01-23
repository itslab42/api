module.exports = {
  root: true,
  env: {
    node: true,
    es6: true
  },
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2021
  },
  plugins: ['@typescript-eslint'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/eslint-recommended',
    'plugin:@typescript-eslint/recommended',
    'prettier'
  ],
  overrides: [
    {
      files: [
        'src/events/ReadyEvent.ts',
        'src/utils/commandsManager.ts',
        'src/commands/general/HelpCommand.ts',
        'src/commands/developer/*.ts',
        'src/structures/CommandContext.ts'
      ],
      rules: {
        '@typescript-eslint/no-non-null-assertion': 'off'
      }
    },
    {
      files: ['src/structures/CommandContext.ts'],
      rules: {
        '@typescript-eslint/no-explicit-any': 'off'
      }
    }
  ]
}
