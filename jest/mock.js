import mockRNCNetInfo from '@react-native-community/netinfo/jest/netinfo-mock';
import mockDeviceInfo from 'react-native-device-info/jest/react-native-device-info-mock';

const mockFunction = jest.fn();

jest.mock('react-native-phrase-sdk', () =>
  jest.fn().mockImplementation(() => ({
    requestTranslation: jest.fn(() => {}),
  }))
);

jest.mock('react-native-device-info', () => mockDeviceInfo);

jest.mock('react-native-uuid', () => ({
  v1: mockFunction,
}));

jest.mock('@dynatrace/react-native-plugin', () => {});

jest.mock('react-native-push-notification', () => {});

jest.mock('react-native-geolocation-service', () => {});

jest.mock('react-native-blob-util', () => {});

jest.mock('react-native-fs', () => {
  return {
    mkdir: jest.fn(),
    moveFile: jest.fn(),
    copyFile: jest.fn(),
    pathForBundle: jest.fn(),
    pathForGroup: jest.fn(),
    getFSInfo: jest.fn(),
    getAllExternalFilesDirs: jest.fn(),
    unlink: jest.fn(),
    exists: jest.fn(),
    stopDownload: jest.fn(),
    resumeDownload: jest.fn(),
    isResumable: jest.fn(),
    stopUpload: jest.fn(),
    completeHandlerIOS: jest.fn(),
    readDir: jest.fn(),
    readDirAssets: jest.fn(),
    existsAssets: jest.fn(),
    readdir: jest.fn(),
    setReadable: jest.fn(),
    stat: jest.fn(),
    readFile: jest.fn(),
    read: jest.fn(),
    readFileAssets: jest.fn(),
    hash: jest.fn(),
    copyFileAssets: jest.fn(),
    copyFileAssetsIOS: jest.fn(),
    copyAssetsVideoIOS: jest.fn(),
    writeFile: jest.fn(),
    appendFile: jest.fn(),
    write: jest.fn(),
    downloadFile: jest.fn(),
    uploadFiles: jest.fn(),
    touch: jest.fn(),
    MainBundlePath: jest.fn(),
    CachesDirectoryPath: jest.fn(),
    DocumentDirectoryPath: jest.fn(),
    ExternalDirectoryPath: jest.fn(),
    ExternalStorageDirectoryPath: jest.fn(),
    TemporaryDirectoryPath: jest.fn(),
    LibraryDirectoryPath: jest.fn(),
    PicturesDirectoryPath: jest.fn(),
  };
});

jest.mock('react-native-share', () => {});

jest.mock('@eabdullazyanov/react-native-sms-user-consent', () => {});

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

jest.mock('@react-native-firebase/crashlytics', () =>
  jest.fn().mockImplementation(() => ({
    log: mockFunction,
    recordError: mockFunction,
  }))
);

jest.mock('@react-native-firebase/messaging', () => ({
  __esModule: true, // this property makes it work
  default: () => ({
    requestPermission: jest.fn(),
    onTokenRefresh: jest.fn(),
  }),
  AuthorizationStatus: {
    AUTHORIZED: 1,
    PROVISIONAL: 2,
    NOT_DETERMINED: 3,
    DENIED: 4,
  },
}));

jest.mock('@react-native-firebase/remote-config', () => ({
  __esModule: true,
  default: () => ({
    remoteConfig: jest.fn(() => ({
      setDefaults: jest.fn(),
    })),
  }),
}));

jest.mock('@react-native-firebase/analytics', () => {
  return () => ({
    logEvent: jest.fn(),
    setUserProperties: jest.fn(),
    setUserId: jest.fn(),
    setCurrentScreen: jest.fn(),
  });
});

jest.mock('@react-native-firebase/firestore', () => {});
jest.mock('@react-native-firebase/auth', () => {});
jest.mock('@react-native-firebase/database', () => {});

jest.mock('react-native-permissions', () =>
  require('react-native-permissions/mock')
);

jest.mock('react-native-webview', () => {
  const { View } = require('react-native');
  return {
    WebView: View,
  };
});

jest.mock('@react-native-community/datetimepicker', () => jest.fn());

// jest.mock('react-native-image-crop-picker', () => jest.fn());

jest.mock('enzyme/src/selectors', () => jest.fn());

// jest.mock('d3-shape', () => jest.fn());

jest.mock('@react-native-community/netinfo', () => mockRNCNetInfo);

jest.mock('react-native-sound', () => {
  class SoundMock {
    constructor(path, type, callback) {
      if (callback) callback(null);
    }
  }

  SoundMock.prototype.setVolume = jest.fn();
  SoundMock.prototype.setNumberOfLoops = jest.fn();
  SoundMock.prototype.play = jest.fn();
  SoundMock.prototype.stop = jest.fn();

  SoundMock.setCategory = jest.fn();
  SoundMock.MAIN_BUNDLE = 'Bundle';

  return SoundMock;
});

const reactotron = {
  setAsyncStorageHandler: () => reactotron,
  configure: () => reactotron,
  useReactNative: () => reactotron,
  use: () => reactotron,
  connect: () => reactotron,
  clear: () => reactotron,
  createEnhancer: () => reactotron,
};

jest.mock('reactotron-react-native', () => reactotron);

jest.mock('react-native-view-shot', () => {
  return {
    capture: () => mockFunction,
  };
});

const constants = {
  Aspect: {},
  BarCodeType: {},
  Type: { back: 'back', front: 'front' },
  CaptureMode: {},
  CaptureTarget: {},
  CaptureQuality: {},
  Orientation: {},
  FlashMode: {},
  TorchMode: {},
};

jest.mock('react-native-camera', () => constants);
