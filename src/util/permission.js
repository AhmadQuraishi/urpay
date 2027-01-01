import {Linking, Platform} from 'react-native';
import * as Permissions from 'react-native-permissions';
import {Util} from '.';
import languageUtil from './languageUtil';

const GEO_PERMISSION = Platform.select({
  ios: Permissions.PERMISSIONS.IOS.LOCATION_ALWAYS,
  android: Permissions.PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
});

const CAMERA_PERMISSION = Platform.select({
  ios: Permissions.PERMISSIONS.IOS.CAMERA,
  android: Permissions.PERMISSIONS.ANDROID.CAMERA,
});

const PHOTO_PERMISSION = Platform.select({
  ios: Permissions.PERMISSIONS.IOS.PHOTO_LIBRARY,
  android: null,
});
export const CONTACTS_PERMISSION = Platform.select({
  ios: Permissions.PERMISSIONS.IOS.CONTACTS,
  android: Permissions.PERMISSIONS.ANDROID.READ_CONTACTS,
});

const PHOTO_LIBRARY = Platform.select({
  ios: Permissions.PERMISSIONS.IOS.PHOTO_LIBRARY,
  // Android 10+ (API 29) needs no runtime permission to save the app's own
  // media; WRITE_EXTERNAL_STORAGE is only required (and only grantable) below.
  android:
    Platform.Version < 29
      ? Permissions.PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE
      : null,
});

function requestPermission(permission) {
  return async () => {
    // null means no runtime permission is required on this platform/version
    if (!permission) {
      return true;
    }
    const status = await Permissions.check(permission);

    if (status === Permissions.RESULTS.GRANTED) {
      return true;
    } else {
      Permissions.request(permission).then((res) => {
        // handleDeniedPermission(res);
      });
      return false;
    }
  };
}

export const urpayPermission = {
  location: requestPermission(GEO_PERMISSION),
  camera: requestPermission(CAMERA_PERMISSION),
  gallery: requestPermission(PHOTO_PERMISSION),
  contacts: requestPermission(CONTACTS_PERMISSION),
  photoLibraryWrite: requestPermission(PHOTO_LIBRARY),
};

const handleDeniedPermission = (result) => {
  if ([Permissions.RESULTS.DENIED].indexOf(result) > -1) {
    Permissions.openSettings().catch(() =>
      console.warn('cannot open settings')
    );
  }
};

export const IOSCameraPermission = () => {
  try {
    if (Util.Functions.IsIOS()) {
      Permissions.check(Permissions.PERMISSIONS.IOS.CAMERA).then((result) => {
        if ([Permissions.RESULTS.BLOCKED].indexOf(result) > -1) {
          Util.Functions.Alert(
            languageUtil.t('general.cameraPerm'),
            languageUtil.t('general.messages.13'),
            'camera',
            languageUtil.t('general.settings'),
            languageUtil.t('general.cancel'),
            (id, isAccept) => {
              if (isAccept) {
                Linking.openSettings();
              }
            }
          );
        }
      });
    }
  } catch (error) {}
};
