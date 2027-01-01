//@flow

import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import FastImage from 'react-native-fast-image';
import type { ViewStyle } from 'react-native/Libraries/StyleSheet/StyleSheet';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import Button from 'src/components/ButtonV2';
import { PageSpace, TextV2 } from 'urpay/components';
import { getScaleSize } from 'urpay/utils/dimensionsUtil';
import getTestId from 'urpay/utils/getTestId';
import languageUtil from 'urpay/utils/languageUtil';

type Props = {
  adDetails: any,
  bannerStyle?: ViewStyle,
};
function RegistrationAdView(props: Props) {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  const styles = useStyle(style);
  const {adDetails, bannerAction, logViewEvent, width, height} = props;

  useFocusEffect(
    React.useCallback(async () => {
      const callLogViewEvent = async () => {
        if (!adDetails) {
          return;
        }
        if (logViewEvent) {
          await logViewEvent(adDetails);
        }
      };
      await callLogViewEvent();
    }, [])
  );

  const onClick = useCallback(() => {
    bannerAction(adDetails);
  }, [bannerAction, adDetails]);

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={[
        styles.container,
        {
          minHeight: height,
          width: width,
        },
      ]}>
      <View style={styles.imageWrapper}>
        <FastImage
          {...getTestId('FastImage.86994092-ea7f-4d4f-86d6-f2c219b481fa')}
          resizeMode={'contain'}
          source={{uri: languageUtil.translate(adDetails.assets.img_url)}}
          style={{width: getScaleSize(200), height: getScaleSize(120)}}
        />
      </View>
      <View
        {...getTestId('View.22b84283-cd3f-4dc7-a0e8-81df10ce6434')}
        style={styles.textWrapper}>
        <TextV2
          {...getTestId('TextV2.f48b3262-4f63-4c88-92c7-c56774795009')}
          size={24}
          weight="regular"
          color={AppStylesV2.content_heading}
          style={styles.title}>
          {t(adDetails.assets.titleKey)}
        </TextV2>
        <PageSpace size={16} />
        <TextV2
          {...getTestId('TextV2.e711092e-5981-4702-bd18-c9bd0bdf3b22')}
          weight={'light'}
          color={AppStylesV2.content_paragraph}
          size={'14'}>
          {t(adDetails.assets.descriptionKey)}
        </TextV2>
      </View>
      <View style={styles.buttonWrapper}>
        <Button label={t(adDetails.assets.buttonKey)} action={onClick} />
      </View>
    </TouchableOpacity>
  );
}

export default React.memo(RegistrationAdView);
const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_default,
      borderRadius: AppStylesV2.page_padding,
      overflow: 'hidden',
      paddingTop: 60,
      paddingBottom:24,
      justifyContent:'space-between'
    },
    imageWrapper: {
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
    },
    image: {
      width: getScaleSize(200),
      height: getScaleSize(120),
    },
    textWrapper: {
      // padding: 8,
      justifyContent: 'center',
      alignItems: 'center',
    },
    title: {
      marginBottom: 4,
    },
    buttonWrapper: {
      marginHorizontal: AppStylesV2.page_padding,
    },
  });
