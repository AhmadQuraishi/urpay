import React, {useMemo} from 'react';
import Clipboard from '@react-native-clipboard/clipboard';
import {useTranslation} from 'react-i18next';
import {Image, View, StyleSheet} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {analytics} from 'src/analytics';
import IconsV2 from 'src/components/IconsV2';
import {PageDivider} from 'src/components/PageDivider';
import Text from 'src/components/TextV2/TextV2';
import Env from 'urpay/env';
import CachedImage from '../CachedImage';
import {
  getProductMediaGalleryEntry,
  getProductImageFullPath,
  GIFT_CARD_HEIGHT,
  GIFT_CARD_WIDTH,
} from 'src/v2/features/marketplace/digital/util';
import {MediaGalleryEntryRole} from 'src/v2/features/marketplace/api/marketplace.types';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';

const defaultImage = require('src/assets/img/defaultImgOption1.png');

const GiftCouponCard = ({
  giftDetails,
  showCoupon = false,
  containerStyles = {},
  giftDetailsNameTextProps = {},
  giftCardBrandStyles,
  giftCardHeight = 'undefined',
  dividerStyle = undefined,
  copyTextColor = undefined,
  copyIcon = 'dmpSplit-voucher-copy',
  showCopyToast = false,
}) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const imageUrl = useMemo(() => {
    const url = getProductImageFullPath(
      getProductMediaGalleryEntry(
        giftDetails?.media_gallery_entries,
        MediaGalleryEntryRole.Small
      )?.file ?? ''
    );
    return url;
  }, [giftDetails?.media_gallery_entries]);

  const renderBackgroundImage = () => {
    const {gift_occasion_card} = giftDetails ?? {};
    const {bgUrl, color} = gift_occasion_card ?? {};
    if (!bgUrl) {
      return (
        <View
          
          style={[styles.bgWrapper, styles.solidCard]}
        />
      );
    }

    return (
      <View
        
        style={[styles.bgWrapper, {backgroundColor: color}]}>
        <View
          
          style={styles.backdrop}
        />
        <CachedImage
          
          uri={bgUrl}
          style={styles.bgImage}
        />
      </View>
    );
  };

  return (
    <View
      
      style={[styles.card, {height: giftCardHeight}, containerStyles]}>
      {renderBackgroundImage()}
      <View
        
        style={styles.cardContent}>
        <Image
          
          resizeMode={'contain'}
          source={
            imageUrl
              ? {
                  uri: imageUrl,
                  headers: {
                    'X-IBM-Client-Id': Env.XIBMClientId,
                  },
                }
              : defaultImage
          }
          style={[
            showCoupon ? styles.imageSmall : styles.imageLarge,
            giftCardBrandStyles,
          ]}
        />
        <View
          
          style={
            giftDetailsNameTextProps.numberOfLines == 2
              ? styles.twoLinesNameContainer
              : {}
          }>
          <Text
            
            size={showCoupon ? 12 : 24}
            weight={510}
            color={AppStylesV2.content_inverted}
            style={styles.textCenter}
            {...giftDetailsNameTextProps}>
            {giftDetails?.name}
          </Text>
        </View>
        {showCoupon && (
          <View
            
            style={styles.couponContainer}>
            <View
              
              style={styles.couponDetails}>
              <Text
                
                size={12}
                weight={510}
                color={AppStylesV2.content_inverted}>
                {t('EVoucher.GDeatails.Label')}
              </Text>
              <Text
                
                numberOfLines={1}
                size={16}
                weight={510}
                color={AppStylesV2.content_inverted}
                style={styles.couponCode}>
                {giftDetails?.vouchers_items?.[0]?.voucher_code}
              </Text>
            </View>
            <TouchableOpacity
              
              onPress={() => {
                analytics.onButtonPress('CopyVoucherCode');
                showCopyToast &&
                  dispatch(SetToast(t('Digitals.CodeCopied'), 'success'));
                Clipboard.setString(
                  giftDetails?.vouchers_items?.[0]?.voucher_code
                );
              }}
              style={styles.copyButton}>
              <IconsV2
                
                name={copyIcon}
                width={16}
                height={16}
              />
              <Text
                
                size={12}
                color={copyTextColor ?? AppStylesV2.new_color_33}
                style={styles.copyButtonText}>
                {t('Copy.Button')}
              </Text>
            </TouchableOpacity>
          </View>
        )}
        <PageDivider
          
          style={[styles.divider, dividerStyle]}
          borderColor={AppStylesV2.background_light}
        />
        <Text
          
          size={18}
          weight={510}
          color={AppStylesV2.content_inverted}
          style={styles.textCenter}
          numberOfLines={3}>
          "{giftDetails?.gift_message}"
        </Text>
      </View>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    card: {
      borderRadius: 20,
      marginVertical: 0,
      minWidth: GIFT_CARD_WIDTH,
      minHeight: GIFT_CARD_HEIGHT,
    },
    solidCard: {
      backgroundColor: AppStylesV2.solid_color_21,
      borderRadius: 20,
    },
    imageSmall: {
      width: 53,
      height: 53,
      alignSelf: 'center',
      marginBottom: 8,
    },
    imageLarge: {
      width: 73,
      height: 73,
      alignSelf: 'center',
      marginBottom: 16,
    },
    textCenter: {
      textAlign: 'center',
    },
    twoLinesNameContainer: {
      display: 'flex',
      minHeight: 60,
      maxHeight: 60,
      justifyContent: 'center',
    },
    couponContainer: {
      backgroundColor: AppStylesV2.background_light_10,
      padding: 8,
      borderRadius: 12,
      marginTop: 12,
      display: 'flex',
      justifyContent: 'space-between',
      width: '100%',
      alignItems: 'center',
      flexDirection: 'row',
    },
    bgWrapper: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderRadius: 20,
    },
    backdrop: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: AppStylesV2.background_dark_10,
      borderRadius: 20,
    },
    bgImage: {
      width: '100%',
      height: '100%',
    },
    couponDetails: {
      paddingEnd: 25,
      flex: 1,
    },
    couponCode: {
      marginTop: 4,
    },
    copyButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.button_secondary,
      borderRadius: 8,
      padding: 10,
    },
    copyButtonText: {
      marginLeft: 5,
    },
    divider: {
      marginVertical: 16,
    },
    cardContent: {
      flex: 1,
      padding: 24,
    },
  });

export default GiftCouponCard;
