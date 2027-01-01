import {Config} from '@jest/types';

const config: Config.InitialOptions = {
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  preset: 'react-native',
  setupFilesAfterEnv: ['<rootDir>/jest/test_setup.js'],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?@react-native|react-native|^@react-native.*|@react-native-mapbox-gl.*|^redux-persist.*|@react-native-picker|react-navigation|@babel|@react-navigation/.*|@unimodules/.*|unimodules|@sentry/.*|@babel/.*))',
  ],
  testPathIgnorePatterns: ['/node_modules/*'],
  setupFiles: [
    './jest/mock.js',
    './node_modules/react-native-gesture-handler/jestSetup.js',
  ],
  moduleNameMapper: {
    'urpay/(api|assets|components|config|constants|data|hooks|i18n|navigation|redux|screens|services|utils)/(.*)':
      '<rootDir>/src/$1/$2',
    '\\.svg': '<rootDir>/jest/svgMock.js',
    '\\.(lottie)$': '<rootDir>/jest/lottieMock.js',
  },
  collectCoverageFrom: [
    'src/**/*.{ts,tsx,js,jsx}',
    '!/node_modules/',
    '!**/module/**',
    '!**/@types/**',
    '!**/**.style.ts',
    '!__tests__/custom_files/',
  ],
  coverageThreshold: {
    global: {
      branches: 5,
      functions: 5,
      lines: 10,
      statements: 10,
    },
  },
};

export default config;
