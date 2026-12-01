
const esmPackages = [
  '(jest-)?react-native',
  '@react-native(-community)?',
  '@react-native-vector-icons',
  '@react-native-async-storage',
  '@react-navigation',
  'react-native-screens',
  'react-native-safe-area-context',
  'react-redux',
  '@reduxjs/toolkit',
  'immer',
  'redux',
  'reselect',
];

module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['<rootDir>/jest.setup.js'],
  transformIgnorePatterns: [`node_modules/(?!(${esmPackages.join('|')})/)`],
};
