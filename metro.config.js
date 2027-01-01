const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const defaultConfig = getDefaultConfig(__dirname);
const {
  resolver: { sourceExts, assetExts, blockList },
} = defaultConfig;

const digitalAiPath = path
  .resolve(__dirname, 'digitalAi')
  .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const config = {
  transformer: {
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: true,
        inlineRequires: true,
      },
    }),
    babelTransformerPath: require.resolve(
      '@dynatrace/react-native-plugin/lib/dynatrace-transformer'
    ),
  },
  resolver: {
    // Digital.ai plugin templates ship a package.json named "PLUGIN_NAME",
    // which collides in the haste map and breaks bundling.
    blockList: [blockList, new RegExp(`^${digitalAiPath}${path.sep}.*`)],
    assetExts: [...assetExts.filter((ext) => ext !== 'svg'), 'lottie'],
    sourceExts: [
      ...sourceExts.filter((ext) => ext !== 'lottie'),
      'scss',
      'sass',
      'svg',
    ],
    // Use browser condition for packages like axios that have conditional exports
    unstable_conditionNames: ['browser', 'require', 'react-native'],
  },
  reporter: require('@dynatrace/react-native-plugin/lib/dynatrace-reporter'),
};

module.exports = mergeConfig(defaultConfig, config);
