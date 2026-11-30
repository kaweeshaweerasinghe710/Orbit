/**
 * Packages shipped as untranspiled ESM must be transformed by Babel.
 * Extend this list as native/ESM dependencies are added.
 */
const esmPackages = [
  '(jest-)?react-native',
  '@react-native(-community)?',
  '@react-native-vector-icons',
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
