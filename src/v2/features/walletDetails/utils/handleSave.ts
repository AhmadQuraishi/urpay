import {Platform, PermissionsAndroid} from 'react-native';
import {t} from 'i18next';
import {Util} from 'urpay/utils/index';
import Share from 'react-native-share';
import RNFS from 'react-native-fs';
import ReactNativeBlobUtil from 'react-native-blob-util';
import {RootReducer} from 'urpay/App';
import {SetToast} from 'urpay/redux/redux.actions';

// Downloads the base64 PDF: iOS -> "Save to Files"; Android -> public Downloads
// with a native DownloadManager notification.
// Returns true when the file was saved, false when it failed or was cancelled.
export const savePdf = async (
  link: string,
  headerTitle: string
): Promise<boolean> => {
  if (!link || !headerTitle) return false;

  try {
    if (Util.Functions.IsIOS()) {
      const cachePath = `${RNFS.CachesDirectoryPath}/${headerTitle}`;
      await RNFS.writeFile(cachePath, link, 'base64');
      await Share.open({
        url: `file://${cachePath}`,
        type: 'application/pdf',
        saveToFiles: true,
      });
      RootReducer.dispatch(SetToast(t('General.DownloadSuccess'), 'success'));
      return true;
    }

    // Android 10+ (API 29): write into the public Downloads collection via
    // MediaStore (no storage permission needed), then register the file with
    // DownloadManager so the OS shows the native download notification.
    if (Number(Platform.Version) >= 29) {
      // Keep the copy in external storage so DownloadManager can read it for
      // the notification entry; MediaStore write makes it visible in Downloads.
      const filePath = `${RNFS.ExternalCachesDirectoryPath}/${headerTitle}`;
      await RNFS.writeFile(filePath, link, 'base64');
      await ReactNativeBlobUtil.MediaCollection.copyToMediaStore(
        {name: headerTitle, parentFolder: '', mimeType: 'application/pdf'},
        'Download',
        filePath
      );
      await ReactNativeBlobUtil.android.addCompleteDownload({
        title: headerTitle,
        description: t('General.DownloadSuccess'),
        mime: 'application/pdf',
        path: filePath,
        showNotification: true,
      });
      RootReducer.dispatch(SetToast(t('General.DownloadSuccess'), 'success'));
      return true;
    }

    // Android 9 and below: needs storage permission to write to Downloads.
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
    );
    if (granted !== PermissionsAndroid.RESULTS.GRANTED) return false;

    const downloadPath = `${RNFS.DownloadDirectoryPath}/${headerTitle}`;
    await RNFS.writeFile(downloadPath, link, 'base64');
    await ReactNativeBlobUtil.android.addCompleteDownload({
      title: headerTitle,
      description: t('General.DownloadSuccess'),
      mime: 'application/pdf',
      path: downloadPath,
      showNotification: true,
    });
    RootReducer.dispatch(SetToast(t('General.DownloadSuccess'), 'success'));
    return true;
  } catch (e: any) {
    // react-native-share throws when the user dismisses the sheet; ignore that.
    if (e?.message?.includes('User did not share')) return false;
    Util.Functions.Logging(`savePdf ${e?.message ?? e}`, 'error');
    return false;
  }
};
