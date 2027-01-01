//@flow

import React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import IconsV2 from 'src/components/IconsV2';
import {StrokeText} from 'src/features/eidAlFitrGame2025/components/StrokeText';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';

const width = getScreenWidth(60);
const height = width * 0.33;

type Props = {
  icon?: string;
  headerTitle: string;
  contentTitle: string;
};

const RankBanner = ({contentTitle, headerTitle, icon}: Props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();

  return (
    <View style={styles.content}>
      <IconsV2
        name={icon ?? 'topRewardDisplay'}
        width={width}
        height={height}
        fill={AppStylesV2.background_action}
        style={{
          position: 'absolute',
          resizeMode: 'contain',
          alignSelf: 'center',
        }}
      />

      <StrokeText
        style={{
          fontSize: 20,
          fontWeight: 'bold',
          color: AppStylesV2.eid_solid_white,
        }}
        colorStroke="black"
        strokeWidth={3}
        width={width}
        height={30}
        textAnchor="middle">
        {headerTitle}
      </StrokeText>

      <StrokeText
        style={{
          fontSize: 24,
          fontWeight: 'bold',
          color: AppStylesV2.softOrange,
          zIndex: 1,
        }}
        colorStroke="black"
        strokeWidth={3}
        width={width}
        height={38}
        textAnchor="middle">
        {contentTitle}
      </StrokeText>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
    },
    headerContainer: {
      shadowOpacity: 1,
      shadowRadius: 1,
      shadowColor: 'black',
      elevation: 2,
      backgroundColor: 'transparent',
      position: 'absolute',
      top: 0,
    },
    content: {
      alignItems: 'center',
    },
  });

export default RankBanner;
