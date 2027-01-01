//@flow

import type {Node} from 'react';

import React from 'react';
import {StyleSheet} from 'react-native';
import FastImage from 'react-native-fast-image';

export const RewardBackground = (props: any): Node => {
  const {children, style} = props;

  return (
    <FastImage {...props} style={[StyleSheet.absoluteFill, style]}>
      {children}
    </FastImage>
  );
};
