// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {useCallback, useMemo} from 'react';
import Interstitial from 'src/v2/features/advertisements/components/Interstitial';
import AppContext from 'urpay/utils/AppContext';
import remoteConfig from 'urpay/utils/remoteConfig';

export const MARKETING_BANNER_STORAGE_KEY = 'INTERSTITIAL_DISPLAY_AD_AFTER';

const FirstTimeLoginInterstitial = (): any => {
  const {interstitialAd} = useMemo(() => {
    return remoteConfig.getGeneralConfig();
  });

  const canDisplayInterstitial = useMemo(() => {
    try {
      if (!interstitialAd) return false;
      const now = new Date().getTime();
      const displayAfter = AppContext.get(MARKETING_BANNER_STORAGE_KEY, true);
      return !displayAfter || displayAfter < now;
    } catch (e) {
      console.log('startup modal error ===', e);
    }
    return false;
  }, [interstitialAd]);

  const onLoadAd = useCallback((success: boolean) => {
    if (success) {
      AppContext.put(
        MARKETING_BANNER_STORAGE_KEY,
        new Date().getTime() + interstitialAd.timeFrameInHour * 60 * 60 * 1000, // Store the next display time
        true
      );
    }
  }, []);

  if (!canDisplayInterstitial || !interstitialAd) {
    return null;
  }

  return (
    <Interstitial
      {...getTestId('Interstitial.b976badc-a39d-4a4d-a6e5-ae9b93956409')}
      onLoadAd={onLoadAd}
      screenName="FIRST_TIME_LOGIN"
    />
  );
};

export default React.memo(FirstTimeLoginInterstitial);
