
const esmPackages = [
  '(jest-)?react-native',
  '@react-native(-community)?',
  '@react-native-vector-icons',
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
  transformIgnorePatterns: [`node_modules/(?!(${esmPackages.join('|')})/)`],
};
