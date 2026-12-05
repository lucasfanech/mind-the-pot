// Learn more https://docs.expo.dev/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Sur un disque exFAT, macOS crée des fichiers AppleDouble "._*" à côté des vrais fichiers.
// Expo Router les prendrait pour des routes : on les exclut du bundle.
const appleDouble = /(^|[\\/])\._[^\\/]*$/;
const existing = config.resolver.blockList;
config.resolver.blockList = [...(Array.isArray(existing) ? existing : existing ? [existing] : []), appleDouble];

module.exports = config;
