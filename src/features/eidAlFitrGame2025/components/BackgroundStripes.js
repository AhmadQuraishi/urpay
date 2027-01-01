//@flow

import type {Node} from 'react';
import React from 'react';
import {StyleSheet, View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import languageUtil from 'urpay/utils/languageUtil';

const screenWidth = getScreenWidth();

const DEFAULT_BOTTOM_STRIPE_CONFIG = [
  {value: screenWidth * 0.1, angle: 30, width: 30},
  {value: screenWidth * 0.3, angle: 15, width: 35},
  {value: screenWidth * 0.5, angle: 0, width: 40},
  {value: screenWidth * 0.7, angle: -15, width: 35},
  {value: screenWidth * 0.9, angle: -30, width: 30},
];

export const TopStripes = (): Node => {
  const styles = useStyle(style);
  const topAngles = [-60, -30, 0, 30, 60];

  return (
    <View style={styles.topStripes}>
      {topAngles.map((angle, index) => (
        <View
          key={`top-stripe-${index}`}
          style={[
            styles.stripe,
            {
              right: languageUtil.isRTL() ? '50%' : undefined,
              left: languageUtil.isRTL() ? undefined : '50%',
              transform: [
                {translateX: -20},
                {rotate: `${angle}deg`},
                {translateY: -150},
              ],
            },
          ]}
        />
      ))}
    </View>
  );
};

export const BottomStripes = (): Node => {
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();
  const screenWidth = getScreenWidth();

  const stripeConfigs = DEFAULT_BOTTOM_STRIPE_CONFIG;

  return (
    <View style={styles.bottomStripes}>
      {stripeConfigs.map((config, index) => (
        <View
          key={`bottom-stripe-${index}`}
          style={[
            styles.stripe,
            {
              right: languageUtil.isRTL() ? config.value : undefined,
              left: languageUtil.isRTL() ? undefined : config.value,
              width: config.width,
              transform: [
                {translateX: -config.width / 2},
                {rotate: `${config.angle}deg`},
                {translateY: 150},
              ],
              height: 250,
            },
          ]}
        />
      ))}
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    topStripes: {
      position: 'absolute',
      top: -20,
      left: 0,
      right: 0,
      height: 300,
    },
    bottomStripes: {
      position: 'absolute',
      bottom: -120,
      left: 0,
      right: 0,
      height: 300,
      zIndex: -1,
    },
    stripe: {
      position: 'absolute',
      width: 40,
      height: '100%',
      backgroundColor: `${AppStylesV2.eid_solid_white}10`,
    },
  });
