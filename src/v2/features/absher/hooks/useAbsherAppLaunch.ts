import {useCallback} from 'react';
import {Linking} from 'react-native';

import {absherAppUri, absherStoreUrl, isAbsherAppInstalled} from '../constants';

export function useAbsherAppLaunch() {
  const launchAbsherApp = useCallback(async () => {
    const installed = await isAbsherAppInstalled();
    const url = installed ? absherAppUri : absherStoreUrl;

    if (url) {
      await Linking.openURL(url);
    }
  }, []);

  return {launchAbsherApp};
}
