import LanguageUtil from 'urpay/utils/languageUtil';
//@flow
import React, {useEffect, useRef} from 'react';
import {StyleSheet, View, I18nManager} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {analytics} from 'src/analytics';
import Text from 'src/components/TextV2';
import Icon from 'src/components/Icons';
import Images from 'src/components/images';
import LottieView from 'src/components/LottieView';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {getScaleSize} from 'urpay/utils/dimensionsUtil';

interface Props {
  title: string;
  subtitle: string;
  onPress: () => void;
  style?: any;
  index?: number;
}

export const GiftBanner = ({title, subtitle, onPress, style, index}: Props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(giftStyle);
  const lottieRef = useRef(null);

  useEffect(() => {
    lottieRef.current?.play?.();
  }, [AppStylesV2]);

  return (
    <View
      
      style={style}>
      <TouchableOpacity
        
        onPress={() => {
          analytics.onButtonPress('GiftBanner');
          onPress?.();
        }}
        style={styles.container}>
        <View
          
          style={styles.iconContainer}>
          <LottieView
            
            name="CartGiftBox"
            style={styles.giftLottie}
            ref={lottieRef}
          />
        </View>
        <View
          
          style={styles.textContainer}>
          <Text
            
            color={AppStylesV2.content_heading}
            style={styles.title}
            weight="bold">
            {title}
          </Text>
          <Text
            
            color={AppStylesV2.content_heading}
            style={styles.subtitle}
            weight="regular">
            {subtitle}
          </Text>
        </View>

        <Images
          
          name={'UrpayLogoCorner'}
          style={styles.bannerLogo}
        />

        <View
          
          style={styles.paddingSides}>
          <View
            
            style={styles.arrowIconWrapper}>
            <Icon
              
              name={'ArrowLeftCircleEditable'}
              width={23}
              height={23}
              style={styles.bannerArrowIcon}
              fill={AppStylesV2.button_primary}
            />
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const giftStyle = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: AppStylesV2.primary_50,
      borderRadius: 12,
      borderTopLeftRadius: 4,
      paddingVertical: 10,
    },
    paddingSides: {
      padding: 16,
      right: 0,
    },
    iconContainer: {
      // paddingStart: 18,
      // paddingVertical: 0,
      // paddingEnd: 12,
      flex: 0.3,
    },
    textContainer: {
      flex: 1,
      // paddingVertical: 12,
    },
    title: {
      fontSize: 16,
      paddingBottom: 4,
      color: AppStylesV2.neutrals_1000,
    },
    subtitle: {
      fontSize: 12,
      opacity: 0.6,
      color: AppStylesV2.neutrals_1000,
    },
    arrowIconWrapper: {
      borderRadius: 100,
    },
    bannerArrowIcon: {
      transform: [
        {
          rotateY: I18nManager.isRTL ? '0deg' : '180deg',
        },
      ],
    },
    waterMarkWrapper: {
      width: '100%',
      height: '100%',
      position: 'absolute',
      right: 0,
      top: 0,
      borderTopRightRadius: 12,
      borderBottomRightRadius: 12,
      overflow: 'hidden',
      alignSelf: 'flex-end',
      alignContent: 'flex-end',
      alignItems: 'flex-end',
      justifyContent: 'flex-end',
    },
    bannerLogo: {
      width: getScaleSize(64),
      height: 75,
      resizeMode: 'contain',
      position: 'absolute',
      right: 0,
      top: 0,
      ...(LanguageUtil.isRTL() && {right: -17}),
    },
    giftLottie: {
      height: 51,
    },
  });
