// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    // "._*" : fichiers AppleDouble créés par macOS sur les disques exFAT.
    // promo-video/ et promo-video-en/ : projets Remotion autonomes (vidéo promo FR et EN), hors de l'app.
    ignores: ['dist/*', 'android/*', '**/._*', 'promo-video/*', 'promo-video-en/*'],
  },
]);
