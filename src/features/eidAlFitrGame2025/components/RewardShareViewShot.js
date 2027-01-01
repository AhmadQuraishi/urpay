// @flow

import React, {useEffect, useRef} from 'react';
import {StyleSheet, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import ViewShot from 'react-native-view-shot';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import getTestId from 'urpay/utils/getTestId';
import {Util} from 'urpay/utils/index';
import {CenterContent} from './CenterContent';
import type {Node} from 'react';
import {getScreenHight, getScreenWidth} from 'urpay/utils/dimensionsUtil';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';

function generateRandomInteger() {
  const lowCeil = Math.ceil(10000);
  const highFloor = Math.floor(100000000);
  const randomFloat = lowCeil + Math.random() * (highFloor - lowCeil);
  return Math.floor(randomFloat);
}

type Props = {
  onCaptureImage?: (uri: string) => Promise<void> | void,
  containerStyle?: ViewStyle,
  // Game state props to pass to CenterContent
  isGiftReceived?: boolean,
  haveReachedMaxPoints?: boolean,
  amount?: number,
  frontAnimatedStyle?: ViewStyle,
  backAnimatedStyle?: ViewStyle,
  captureDelay?: number,
};

export const RewardShareViewShot = ({
  onCaptureImage,
  containerStyle,
  isGiftReceived = true,
  haveReachedMaxPoints = true,
  amount = 0,
  frontAnimatedStyle,
  backAnimatedStyle,
  captureDelay = 500,
}: Props): Node => {
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();
  const viewRef = useRef(null);
  const {t} = useTranslation();

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (viewRef.current && onCaptureImage) {
        try {
          const uri = await viewRef.current?.capture();
          onCaptureImage(uri);
        } catch (err) {
          console.error('onCaptureImage', err);
        }
      }
    }, captureDelay);

    return () => clearTimeout(timer);
  }, [onCaptureImage, captureDelay]);

  const captureOptions = {
    fileName: `urpay-${generateRandomInteger()}-qrcode`,
    format: 'jpg',
    quality: 0.9,
  };

  return (
    <ViewShot
      {...getTestId('ViewShot.2506f613-02b0-4888-9ddb-a522cafc0767')}
      ref={viewRef}
      style={[styles.container, containerStyle]}
      options={captureOptions}>
      <View style={{marginTop: getScreenHight(40)}}>
        <CenterContent
          isGiftReceived={isGiftReceived}
          haveReachedMaxPoints={haveReachedMaxPoints}
          amount={amount}
          hideStripes
          frontAnimatedStyle={frontAnimatedStyle}
          backAnimatedStyle={backAnimatedStyle}
          nextPlayTime={null} // We don't want countdown in share image
          hideLastRoundScore={true}
        />
      </View>
    </ViewShot>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_action,
      justifyContent: 'center',
      alignItems: 'center',
      height: getScreenHight(),
      width: getScreenWidth(),
      position: 'absolute',
      right: getScreenWidth(),
    },
  });
