module.exports = {
  root: true,
  extends: '@react-native',
  overrides: [
    {
      // Jest globals (jest, describe, expect…) in setup and test files.
      files: ['jest.setup.js', '**/__tests__/**', '**/*.test.{ts,tsx}'],
      env: { jest: true },
    },
  ],
};
