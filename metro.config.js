// Learn more https://docs.expo.dev/guides/customizing-metro
const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Sur un disque exFAT, macOS crée des fichiers AppleDouble "._*" à côté des vrais fichiers.
// Expo Router les prendrait pour des routes : on les exclut du bundle.
const appleDouble = /(^|[\\/])\._[^\\/]*$/;
// promo-video/ est un projet Remotion autonome (avec ses propres node_modules) : Metro ne doit pas le parcourir.
const promoVideo = new RegExp(`^${path.join(__dirname, 'promo-video').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[\\\\/].*`);
const existing = config.resolver.blockList;
config.resolver.blockList = [...(Array.isArray(existing) ? existing : existing ? [existing] : []), appleDouble, promoVideo];

module.exports = config;
