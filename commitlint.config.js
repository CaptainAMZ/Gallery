module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'body-leading-blank': [2, 'always'],
    'footer-leading-blank': [2, 'always'],
    'header-max-length': [2, 'always', 72],
    'subject-case': [2, 'never', ['upper-case', 'pascal-case', 'start-case']],
    'scope-enum': [
      2,
      'always',
      [
        'global',
        'galley',
      ],
    ], 
    'type-enum': [
      2,
      'always',
      [
        'feat',
        'fix',
        'docs',
        'style',
        'ref',
        'test',
        'chore',
        'conf',
        'perf',
      ],
    ],
  },
};