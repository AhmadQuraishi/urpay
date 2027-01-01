// @flow

import {useEffect, useRef, useState, useCallback} from 'react';
import {usePreloadAd} from 'src/v2/features/advertisements/hooks/useAdController';
import AppContext from 'urpay/utils/AppContext';
import remoteConfig from 'urpay/utils/remoteConfig';
import {IModalController} from 'src/features/dashboard/interface/modal.interface';

export const MARKETING_BANNER_STORAGE_KEY = 'INTERSTITIAL_DISPLAY_AD_AFTER';

interface IModal extends IModalController {
  displayInterstitial: boolean;
}

const useController = (adId: string): IModal => {
  const [displayInterstitial, setDisplayInterstitial] = useState(false);
  const resolveRef = useRef<any>(null);
  const {responseData} = usePreloadAd(adId, false);

  const interstitialAd = remoteConfig.getGeneralConfig()?.interstitialAd;
  
  const canDisplayByTime = useCallback(() => {
    try {
      const now = new Date().getTime();
      const displayAfter = AppContext.get(MARKETING_BANNER_STORAGE_KEY, true);
      return !displayAfter || displayAfter < now;
    } catch (e) {
      console.log('Interstitial timing check failed:', e);
      return false;
    }
  }, []);

  const loadData = useCallback(async () => {
    return new Promise<void>((resolve) => {
      if (!!responseData) {
        resolve?.();
      } else {
        resolveRef.current = resolve;
      }
    });
  }, []);

  const canShow = () => {
    return !responseData?.withError && canDisplayByTime();
  };

  const show = () => {
    setDisplayInterstitial(true);
    if (interstitialAd?.timeFrameInHour) {
      const nextTime =
        new Date().getTime() + interstitialAd.timeFrameInHour * 60 * 60 * 1000;

      AppContext.put(MARKETING_BANNER_STORAGE_KEY, nextTime, true);
    }
  };

  useEffect(() => {
    if (responseData && resolveRef.current) {
      resolveRef?.current?.();
      resolveRef.current = null;
    }

    // if (responseData && !responseData.withError && canDisplayByTime()) {
    //   setDisplayInterstitial(true);
    // }
    console.log("getAd.InterstitialModal.responseData",responseData)
  }, [responseData, canDisplayByTime]);

  return {
    loadData,
    canShow,
    show,
    displayInterstitial,
  };
};

export default useController;
