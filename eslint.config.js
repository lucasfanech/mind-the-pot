// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    // "._*" : fichiers AppleDouble créés par macOS sur les disques exFAT.
    ignores: ['dist/*', 'android/*', '**/._*'],
  },
]);
