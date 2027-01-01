//@flow

import getTestId from 'urpay/utils/getTestId';
import { TouchableOpacity, View } from 'react-native';
import React, { useCallback } from 'react';
import FastImage from 'react-native-fast-image';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme } from 'src/Theme/useTheme';
import type { ViewStyle } from 'react-native/Libraries/StyleSheet/StyleSheet';
import { TextV2 } from 'urpay/components';

type Props = {
  adDetails: any,
  bannerStyle?: ViewStyle,
};
function NativeAdView(props: Props) {
  const { AppStylesV2 } = useTheme();
  const {
    adDetails,
    bannerAction,
    logViewEvent,
    width,
    height,
    overrideHeight,
  } = props;
  useFocusEffect(
    React.useCallback(() => {
      async function callLogViewEvent() {
        if (!adDetails) {
          return;
        }
        if (logViewEvent) {
          await logViewEvent(adDetails);
        }
      }
      callLogViewEvent();
    }, [])
  );

  const onClick = useCallback(() => {
    bannerAction(adDetails);
  }, [bannerAction, adDetails]);
  return (
    <TouchableOpacity
      {...getTestId('TouchableOpacity.c3d966cf-8511-469c-877b-8d9fdb6b8ca4')}
      onPress={onClick}
      activeOpacity={0.9}
      style={[
        {
          minHeight: height,
          width: width,
          zIndex: 1000000,
          backgroundColor: AppStylesV2.background_default,
          borderTopRightRadius: 16,
          borderBottomEndRadius: 16,
          borderBottomStartRadius: 16,
          overflow: 'hidden',
        },
        props.bannerStyle,
      ]}
    >
      <FastImage
        {...getTestId('FastImage.86994092-ea7f-4d4f-86d6-f2c219b481fa')}
        resizeMode={'cover'}
        source={{ uri: adDetails?.img_url }}
        style={{
          width: '100%',
          height: height / 2,
        }}
      />
      <View
        {...getTestId('View.22b84283-cd3f-4dc7-a0e8-81df10ce6434')}
        style={{ padding: 8, minHeight: height / 2 }}
      >
        <TextV2
          {...getTestId('TextV2.f48b3262-4f63-4c88-92c7-c56774795009')}
          size="16"
          weight="bold"
          style={{ marginBottom: 4 }}
        >
          {adDetails.title}
        </TextV2>
        <TextV2
          {...getTestId('TextV2.e711092e-5981-4702-bd18-c9bd0bdf3b22')}
          weight="regular"
          size="12"
        >
          {adDetails.description}
        </TextV2>
      </View>
    </TouchableOpacity>
  );
}

export default React.memo(NativeAdView);
