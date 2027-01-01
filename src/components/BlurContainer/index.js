// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {Platform} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  style: any,
  type: 'light' | 'dark',
  blurAmount: number,
  withBlure: boolean,
};
export const BlurContainer = ({blurAmount = 10, type = 'light', ...props}: Props) => {
  const {AppStylesV2} = useTheme();

  if (Platform.OS === 'android' && props.withBlure !== true) {
    return (
      <View
        {...getTestId('View.c71788a7-02c3-4062-a7e7-e17fbf1e09a8')}
        style={[props.style, {background: 'transparent'}]}>
        {props.children}
      </View>
    );
  }

  return (
    <View
      {...getTestId('View.a979af1f-f3c6-4892-9420-4c3d4cd8d6be')}
      style={{flex: 1}}>
      <View
        {...getTestId('View.1953237c-90bd-41a6-b807-274fd7726e33')}
        style={props.style}
        blurType={type}
        blurAmount={blurAmount}
        reducedTransparencyFallbackColor={AppStylesV2.content_inverted}
      />
      {props.children}
    </View>
  );
};
