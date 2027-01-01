//@flow

import getTestId from 'urpay/utils/getTestId';
import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {useAdController} from 'src/v2/features/advertisements/hooks/useAdController';
import AdView from './components/AdView';
import VideoPosterAdView from './components/VideoPosterAdView';
import {View} from 'react-native';
import Carousel from 'src/components/Reanimated.Carousel/carousel';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import NativeAdView from './components/NativeAdView';
import {VideoPreloader, getVideoUrlFromAd} from './utils/VideoPreloader';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
import {isEmpty} from 'lodash';

type Props = {
  screenName: string,
  onLoadAd: (success: boolean) => void,
  marginSize?: number,
  ratioValue?: number,
  bannerWidth?: number,
  onCustomClick?: (adDetails: any | void) => void,
  onAdClick?: (adDetails: any | void) => void,
  bannerStyle?: ViewStyle,
};

export const AdContainer = (props: Props) => {
  const {
    onLoadAd,
    bannerWidth,
    bannerHeight,
    marginSize = 32,
    nativeView,
  } = props;
  const {ads, selectedVideoAd, handleVideoClose} = useAdController(props);

  // Extract video URLs from ads for preloading
  const videoUrlsToPreload = useMemo(() => {
    if (!ads?.length) return [];
    return ads
      .map(({adDetails}) => getVideoUrlFromAd(adDetails))
      .filter(Boolean);
  }, [ads]);

  useEffect(() => {
    if (onLoadAd) {
      onLoadAd(!!ads?.length);
    }
  }, [ads]);

  const adSize = useMemo(() => {
    if (ads?.length > 0) {
      const {requestParams, adDetails} = ads[0];
      const {ad_size} = adDetails || {};
      const ratio = {adSize};
      const width = bannerWidth || requestParams.width;
      const height =
        bannerHeight ||
        (ad_size?.ratio && ad_size?.ratio * requestParams.width) ||
        requestParams.height;

      return {width, height, ratio};
    }
  }, [ads]);

  const renderItem = useCallback(
    ({item, index}) => {
      const {requestParams, bannerAction, logViewEvent, adDetails} = ads[index];
      const {ad_type, cta_content_type} = adDetails || {};
      const marginEnd = ads.length > 1 ? marginSize / 2 : 0;
      const {width, height, ratio} = adSize;
      const actualWidth = width - marginEnd;
      const actualHeight = (ratio && ratio * actualWidth) || height;
      const viewProps = {
        adDetails,
        bannerAction,
        logViewEvent,
        width: actualWidth,
        height: actualHeight,
        bannerStyle: props.bannerStyle,
      };

      let style = {};

      if (ads.length > 1) {
        style = {
          marginEnd: marginEnd,
        };
      }

      let AdElement = AdView;
      if (ad_type?.toLowerCase() === 'native') {
        AdElement = nativeView || NativeAdView;
      }

      return (
        <View
          {...getTestId('View.21cebb68-5a43-445c-b937-0dad7fd9289a.' + index)}
          style={style}>
          <AdElement
            {...getTestId(
              'AdElement.c01205a5-ed75-41e8-8bcc-e4817b7500fd.' + index
            )}
            {...viewProps}
          />
        </View>
      );
    },
    [ads, props.bannerStyle]
  );

  if (ads?.length === 1) {
    const item = {index: 0, item: ads[0]};
    return (
      <>
        <VideoPreloader urls={videoUrlsToPreload} />
        <View style={{alignItems: 'center'}}>{renderItem(item)}</View>
        <VideoPosterAdView
          visible={isEmpty(selectedVideoAd) ? false : true}
          adDetails={selectedVideoAd}
          onClose={handleVideoClose}
        />
      </>
    );
  } else if (ads?.length > 1) {
    const {width, height} = adSize;
    return (
      <>
        <VideoPreloader urls={videoUrlsToPreload} />
        <View
          {...getTestId('View.0fa1f3f5-2e6a-4935-a276-748e377bbad1')}
          style={{marginStart: 0}}>
          <Carousel
            {...getTestId('Carousel.1b27ea36-b2f9-45d1-b90f-56764de45696')}
            // showBothCards={true}
            snapOffset={marginSize / 2 - marginSize / 4}
            contentContainerStyle={{paddingStart: marginSize / 2}}
            data={ads}
            renderItem={renderItem}
            onSnapToItem={(index) => index}
            width={getScreenWidth()}
            itemWidth={width}
            itemHeight={height}
          />
        </View>
        <VideoPosterAdView
          visible={isEmpty(selectedVideoAd) ? false : true}
          adDetails={selectedVideoAd}
          onClose={handleVideoClose}
        />
      </>
    );
  }
  return <View {...getTestId('View.a34a81ce-c5a8-4863-8ac3-bd076680ef2a')} />;
};

// export default React.memo(AdContainer);
