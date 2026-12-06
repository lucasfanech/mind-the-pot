// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    // "._*" : fichiers AppleDouble créés par macOS sur les disques exFAT.
    // promo-video/ : projet Remotion autonome (vidéo promo), hors de l'app.
    ignores: ['dist/*', 'android/*', '**/._*', 'promo-video/*'],
  },
]);
