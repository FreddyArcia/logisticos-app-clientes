const { getDefaultConfig } = require('@expo/metro-config');

console.log('Start config');

const defaultConfig = getDefaultConfig(__dirname);

console.log(defaultConfig.transformer);

defaultConfig.transformer.babelTransformerPath = require.resolve("react-native-svg-transformer");
defaultConfig.resolver.sourceExts.push('svg');
defaultConfig.resolver.assetExts = defaultConfig.resolver.assetExts.filter(ext => ext !== "svg");

module.exports = defaultConfig;