// @flow

import {Image, View} from 'react-native';
import React from 'react';
import {useMemo} from 'react';
import Text from 'src/components/TextV2/TextV2';
import {
  getProductMediaGalleryEntry,
  getProductImageFullPath,
  trimTextToLength,
} from 'src/v2/features/marketplace/digital/util';
import {PageSpace} from 'urpay/components';
import style from './styles';
import {useTranslation} from 'react-i18next';
import Button from 'src/components/ButtonV2';
import Clipboard from '@react-native-clipboard/clipboard';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import type {MarketplaceOrderResultCardProps} from './types';
import {MediaGalleryEntryRole} from 'src/v2/features/marketplace/api/marketplace.types';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import IconsV2 from 'src/components/IconsV2';
import BarcodeModal from '../../digital/components/BarcodeModal';

const defaultImage = require('src/assets/img/defaultImgOption1.png');

const MarketPlaceOrderResultCard = ({
  orderDetails,
  description,
  showCopy = true,
  labelKey = 'Digitals.Details.Label1',
  hasImage = false,
  serialNumber,
  orderId,
  showCodeContainer = true,
}: MarketplaceOrderResultCardProps) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [barcodeModalVisible, setBarcodeModalVisible] = React.useState(false);

  const copyCode = (code: string) => {
    if (code) {
      Clipboard.setString(code);
      dispatch(SetToast(t('Digitals.CodeCopied'), 'success'));
    }
  };

  const imageUrl = useMemo(() => {
    const url = getProductImageFullPath(
      getProductMediaGalleryEntry(
        orderDetails?.media_gallery_entries ?? [],
        MediaGalleryEntryRole.Small
      )?.file ?? ''
    );
    return url;
  }, [orderDetails?.media_gallery_entries]);

  const displayingBarCodeQRCodeDetails = () => {
    setBarcodeModalVisible(true);
  };

  const closeBarcodeModal = () => {
    setBarcodeModalVisible(false);
  };

  return (
    <View
      
      style={[styles.container, !showCodeContainer && {minHeight: 0}]}>
      <View
        
        style={[styles.cardBg]}>
        <IconsV2 name={'voucherCardBg'} fill={AppStylesV2.background_action} />
      </View>
      <View
        
        style={styles.p12}>
        <View
          
          style={styles.avatarAndNameContainer}>
          <Image
            
            style={styles.productImage}
            source={imageUrl ? {uri: imageUrl} : defaultImage}
          />
          <PageSpace
            
            size={6}
            isHorizontal
          />
          <Text
            
            size={16}
            weight={510}
            color={AppStylesV2.content_inverted}
            numberOfLines={1}>
            {trimTextToLength(orderDetails.name, 30)}
          </Text>
        </View>
        <View style={styles.rowContainer}>
          {showCodeContainer ? (
            <View style={styles.voucherContainer}>
              <View>
                <Text
                  
                  size={14}
                  weight={510}
                  color={AppStylesV2.content_inverted + '99'}>
                  {t(labelKey, 'Your Code:')}
                </Text>
                <PageSpace size={4} />
                <Text
                  
                  size={16}
                  style={
                    hasImage
                      ? styles.descriptionTextWithQR
                      : styles.descriptionText
                  }
                  ellipsizeMode={hasImage ? 'tail' : 'clip'}
                  weight={510}
                  color={AppStylesV2.content_inverted}
                  numberOfLines={1}>
                  {description}
                </Text>
              </View>
              <PageSpace size={8} isHorizontal />
              {showCopy ? (
                <Button
                  
                  size="small"
                  type="transparent"
                  style={styles.copyContainer}
                  icon="CopyV3"
                  iconFill={AppStylesV2.content_action}
                  action={() => {
                    copyCode(description);
                  }}
                />
              ) : null}
            </View>
          ) : null}
          {hasImage && orderId ? (
            <View style={[styles.voucherContainer, styles.barCodeContainer]}>
              <Button
                size="small"
                type="transparent"
                style={[styles.copyContainer]}
                icon="Barcode"
                iconFill={AppStylesV2.header_icon_fill}
                iconSize={18.78}
                action={displayingBarCodeQRCodeDetails}
              />
              <BarcodeModal
                visible={barcodeModalVisible}
                onClose={closeBarcodeModal}
                incrementId={orderId}
                serialNumber={serialNumber}
                storeName={orderDetails.name}
                storeImage={imageUrl}
              />
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
};
export default MarketPlaceOrderResultCard;
