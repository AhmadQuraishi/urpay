module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    // Dynatrace babel plugin disabled - incompatible with React Native 0.84
    // '@dynatrace/react-native-plugin/instrumentation/BabelPluginDynatrace',
    [
      'module:react-native-dotenv',
      {
        allowUndefined: true,
        moduleName: '@env',
        path: '.env',
        safe: false,
      },
    ],
    [
      require.resolve('babel-plugin-module-resolver'),
      {
        root: ['./src'],
        extensions: [
          '.js',
          '.jsx',
          '.ts',
          '.tsx',
          '.android.js',
          '.android.tsx',
          '.ios.js',
          '.ios.tsx',
        ],
        alias: {
          /* A series of entries which re-map imports to lookup locations relative to the 'baseUrl'. */
          'urpay/api': ['./src/api'],
          'urpay/apiMagento': ['./src/apiMagento'],
          'urpay/assets': ['./src/assets'],
          'urpay/components': ['./src/components'],
          'urpay/features': ['./src/features'],
          'urpay/constants': ['./src/constants'],
          'urpay/container': ['./src/container'],
          'urpay/hooks': ['./src/hooks'],
          'urpay/i18next': ['./src/i18next'],
          'urpay/redux': ['./src/redux'],
          'urpay/routes': ['./src/routes'],
          'urpay/utils': ['./src/util'],
          'urpay/types': ['./src/types'],
          'urpay/env': ['./env'],
          'urpay/App': ['./App'],
          src: ['./src'],
          src2: ['./src/v2'],
        },
      },
    ],
    'babel-plugin-transform-flow-enums', // Add Flow enums transformation

    [
      '@babel/plugin-transform-react-jsx',
      {
        runtime: 'automatic',
        importSource: '@dynatrace/react-native-plugin',
      },
    ],

    [
      'react-native-reanimated/plugin',
      {
        relativeSourceLocation: true,
      },
    ],
  ],
  // env: {
  //   production: {
  //     plugins: ['transform-remove-console'],
  //   },
  // },
};
