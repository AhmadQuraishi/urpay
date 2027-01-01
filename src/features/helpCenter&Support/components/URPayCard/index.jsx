import {StyleSheet, View} from 'react-native';
import React from 'react';
import {Util} from 'urpay/utils/index';
import {useTheme} from 'src/Theme/useTheme';
import {useTranslation} from 'react-i18next';
import {cardsLabeles} from '../../constants';
import Card from 'src/components/CardV2';
import {useStyle} from 'src/Theme/useStyle';
import {TextV2} from 'urpay/components';
import FastImage from 'react-native-fast-image';
import IconsV2 from 'src/components/IconsV2';

const ITEM_IMG_WIDTH = 140;
const ITEM_HIEGHT = 100;
export const URPayCard = ({item, onPress}) => {
  const {AppStylesV2} = useTheme();
  const _styles = useStyle(styles);
  const {t} = useTranslation();

  return (
    <Card onPress={onPress} style={_styles.container}>
      <View>
        <FastImage
          source={{
            uri: Util.RemoteConfig.getCardsConfig()?.[
              item.cardProduct.productCode
            ]?.images?.cardUrl,
          }}
          style={_styles.cardImg}
          resizeMode="stretch"
        />
        <View style={_styles.logo}>
          <IconsV2
            name={'UrPayLogo'}
            fill={AppStylesV2.content_inverted}
            width={40}
            height={10}
          />
        </View>
      </View>

      <View style={_styles.content}>
        <TextV2 size="16" color={AppStylesV2.content_paragraph}>
          {'****' + ' ' + item.cardDetails.MaskedPan?.slice(-4)}
        </TextV2>
        <TextV2 size="16" color={AppStylesV2.dark}>
          {item.cardDetails.userData === '4'
            ? t(cardsLabeles[item.cardProduct.productCode].labelDigital)
            : t(cardsLabeles[item.cardProduct.productCode].labelPhysical)}
        </TextV2>
      </View>
    </Card>
  );
};

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      marginBottom: 16,
      height: ITEM_HIEGHT,
      flexDirection: 'row',
      padding: 0,
      paddingHorizontal: 0,
    },
    cardImg: {
      height: '100%',
      width: ITEM_IMG_WIDTH,
    },
    content: {
      padding: 16,
      justifyContent: 'center',
    },
    logo: {
      position: 'absolute',
      top: 16,
      right: 8,
    },
  });
