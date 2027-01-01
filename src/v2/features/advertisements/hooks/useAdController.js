import getTestId from 'urpay/utils/getTestId';
import {useQuery, useQueryClient} from '@tanstack/react-query';
import {fetchAdDetails, logEvent} from '../utils';
import {useCallback, useEffect, useMemo, useState} from 'react';
import useAdReqParams from 'src/v2/features/advertisements/hooks/useAdReqParams';
import {Linking} from 'react-native';
import Constant from '../constant';
import FastImage from 'react-native-fast-image';
import AppContext from 'src/util/AppContext';
import {Util} from 'src/util';

export const usePreloadAd = (screenName, preloadOnly = true) => {
  return loadAd({screenName, ratioValue: 2.2, preloadOnly});
};

const loadAd = ({
  screenName,
  marginSize = 32,
  ratioValue = 2.2,
  preloadOnly = false,
  limit = 1,
}) => {
  const requestParams = useAdReqParams({
    screenName,
    marginSize,
    ratioValue,
    limit,
  });
  const response = useQuery({
    queryKey: ['getAdDetails', requestParams],
    queryFn: fetchAdDetails,
  });

  if (response.status === 'pending') {
    return {responseData: null, requestParams};
  }

  const responseData = response?.data;

  const ads = responseData?.body;
  if (!responseData?.withError) {
    ads?.map((adDetails) => {
      if (adDetails?.img_url) {
        FastImage.preload([
          {
            uri: adDetails.img_url,
          },
        ]);
      }
    });
  }

  if (preloadOnly) {
    return null;
  }
  return {responseData, requestParams};
};

export const useAdController = (params) => {
  const [selectedVideoAd, setSelectedVideoAd] = useState(null);
  const routeToScreenNameConfig = JSON.parse(
    Util.RemoteConfig.deepLinkingMap()?._value
  );
  const queryClient = useQueryClient();
  const {screenName, marginSize, ratioValue, limit, onCustomClick, onAdClick} =
    params;
  const response = loadAd({
    screenName,
    marginSize,
    ratioValue,
    limit,
    preloadOnly: false,
  });

  const {responseData = null, requestParams = null} = response;

  const invalidateAdDetails = useCallback(() => {
    queryClient
      .invalidateQueries({queryKey: ['getAdDetails', requestParams]})
      .then();
  }, [requestParams]);

  const bannerAction = useCallback(
    async (adDetails) => {
      try {
        // Check if content type is video
        const isVideo = adDetails?.cta_content_type?.toLowerCase() === 'video';

        if (isVideo) {
          // Open video modal instead of default action
          setSelectedVideoAd({...adDetails});

          // For videos, just log the event
          await logEvent(Constant.CTA_EVENTS.CLICK, adDetails);
          return;
        }

        if (adDetails?.custom_click) {
          if (onCustomClick) {
            onCustomClick?.(adDetails);
            logEvent(Constant.CTA_EVENTS.CLICK, adDetails).then;
          } else {
            alert('Please define onCustomClick');
            logEvent(Constant.CTA_EVENTS.CLICK, adDetails).then;
          }
        } else if (await Linking.canOpenURL(adDetails?.cta)) {
          const destinationRoute = adDetails?.cta
            ?.toString()
            ?.split('urpay://')?.[1]
            ?.split('?')?.[0]
            ?.split('/');
          const lastRout = destinationRoute?.[destinationRoute?.length - 1];
          const destination_route =
            routeToScreenNameConfig?.routeToSuccess?.[lastRout] ??
            routeToScreenNameConfig?.routeToScreenName?.[lastRout] ??
            lastRout;
          const clickTimestamp = new Date().toISOString();
          const clickData = {
            ad_id: adDetails?.ad_id,
            click_date: clickTimestamp,
            source_route: screenName,
            destination_route: destination_route,
            campaign_id: adDetails?.campaign_id,
            ad_name: adDetails?.ad_name,
          };

          await Linking.openURL(adDetails?.cta)
            .then(async () => {
              await logEvent(Constant.CTA_EVENTS.CLICK, clickData);
              console.log(
                'destinationRoute',
                {destination_route, clickData},
                'pendingCta.' + destination_route
              );
              await AppContext.put(
                'pendingCta.' + destination_route,
                clickData,
                true
              );
            })
            .catch(() => {
              logEvent(Constant.CTA_EVENTS.CLICK_FAIL, clickData).then;
            });
          onAdClick?.(adDetails);
        }
      } catch (error) {
        logEvent(Constant.CTA_EVENTS.CLICK_FAIL, adDetails).then;
      }
    },
    [onCustomClick, requestParams, onAdClick]
  );
  // // Handle video modal close
  const handleVideoClose = useCallback(() => {
    setSelectedVideoAd(null);
  }, []);
  const logViewEvent = useCallback(
    async (adDetails) => {
      await logEvent(Constant.CTA_EVENTS.VIEW, adDetails);
      invalidateAdDetails();
    },
    [requestParams]
  );

  const ads = responseData?.body;
  const retAds = useMemo(() => {
    const _ads = [];
    ads?.map((adDetails) => {
      _ads.push({
        adDetails,
        requestParams,
        responseData,
        bannerAction,
        logViewEvent,
      });
    });
    return _ads;
  }, [ads]);

  return {ads: retAds, selectedVideoAd, handleVideoClose};
};
