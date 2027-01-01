// @flow

import * as React from 'react';
import { View } from 'react-native';
import style from './styles';
import Images from 'src/components/images';
import IconsV2 from 'src/components/IconsV2';
import Text from 'src/v2/components/atoms/text';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import { EntitlementWrapper } from 'src/components/entitlementWrapper';
import { Util } from 'urpay/utils/index';

const MokafaaBanner = (): React.Node => {
  const { AppStylesV2 } = useTheme();
  const styles = useStyle(style);
  const { t } = useTranslation();
  return (
    <EntitlementWrapper
      
      action={'hide'}
      pageKey={Util.Constants.ITEM_ENTITLEMENTS.DMP_MOKAFA_LABEL}>
      <View
        
        style={styles.container}>
        <View
          
          style={styles.watermarkWrapper}>
          <Images
            
            name={'UrpayWhiteCorner'}
            style={styles.watermark}
          />
        </View>
        <View
          
          style={styles.content}>
          <IconsV2
            
            name="MokafaaIcon"
            width={65}
            height={25}
            fill={AppStylesV2.primary}
          />
          <View
            
            style={styles.divider}
          />
          <View
            
            style={styles.texts}>
            <Text
              
              label={t('DigitalPro.Mokaffa1.Title', 'Redeem Mokafaa Points')}
              textSize="M"
              color={AppStylesV2.content_heading}
              style={styles.bannerTitle}
            />
            <Text
              
              label={t('DigitalPro.Mokaffa1.Des', 'Tap here to redeem your points')}
              textSize="XS"
              color={AppStylesV2.content_heading}
              weight="light"
              style={styles.bannerDescription}
            />
          </View>
          <View style={styles.fill} />
          <View
            
            style={[styles.arrowIconWrapper]}>
            <IconsV2
              
              name={'ArrowLeftCircleEditable'}
              fill={AppStylesV2.button_primary}
              width={23}
              height={23}
              style={styles.bannerArrowIcon}
            />
          </View>
        </View>
      </View>
    </EntitlementWrapper>
  );
};

export default MokafaaBanner;
