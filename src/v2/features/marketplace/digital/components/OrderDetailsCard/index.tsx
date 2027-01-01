//@flow

import Clipboard from '@react-native-clipboard/clipboard';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {useDispatch} from 'react-redux';
import Text from 'src/v2/components/atoms/text';
import {
  getImagePathForType,
  getProductImageFullPath,
} from 'src/v2/features/marketplace/digital/util';
import {PageSpace} from 'urpay/components';
import {SetToast} from 'urpay/redux/redux.actions';
import OrderDetailsCardSkelton from './orderDetailsCardSkelton';
import {style} from './styles';
import type {OrderDetailsCardProps} from './types';
import MarqueeText from 'src/v2/features/marketplace/digital/components/MarqueeText';
import {MediaGalleryEntryRole} from 'src/v2/features/marketplace/api/marketplace.types';
import * as React from 'react';
import {useMemo} from 'react';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import BarcodeModal from 'src/v2/features/marketplace/digital/components/BarcodeModal';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Button from 'src/v2/components/atoms/button';
import Card from 'src/v2/components/atoms/card';
import Image from 'src/v2/components/atoms/media/image';

export const OrderDetailsCard = ({
  orderDetails,
  disabled = false,
  incrementId,
}: OrderDetailsCardProps) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const voucherCode =
    orderDetails?.voucher_details?.voucher_code ||
    orderDetails?.vouchers_items?.[0]?.voucher_code;
  const serialNumber =
    orderDetails?.voucher_details?.serial_number ||
    orderDetails?.vouchers_items?.[0]?.serial_number;
  const hasImage =
    orderDetails?.voucher_details?.has_image ||
    orderDetails?.vouchers_items?.[0]?.has_image;

  const isVirtual = orderDetails?.type === 'virtual';
  const [barcodeModalVisible, setBarcodeModalVisible] = React.useState(false);
  const copyCode = (code) => {
    Clipboard.setString(code);
    dispatch(SetToast(t('Digitals.CodeCopied'), 'success'));
  };

  if (orderDetails.placeholder) {
    return (
      <OrderDetailsCardSkelton
        
      />
    );
  }

  const displayingBarCodeQRCodeDetails = () => {
    setBarcodeModalVisible(true);
  };

  const closeBarcodeModal = () => {
    setBarcodeModalVisible(false);
  };

  const imageUrl = useMemo(() => {
    if (!Array.isArray(orderDetails?.media_gallery_entries)) {
      return null;
    }
    const url = getProductImageFullPath(
      getImagePathForType(
        orderDetails?.media_gallery_entries,
        MediaGalleryEntryRole.Thumbnail
      )
    );

    return url;
  }, [orderDetails]);

  return (
    <Card style={[styles.mainContainer, {opacity: disabled ? 0.5 : 1}]}>
      <View style={styles.contentContainer}>
        <Image
          style={styles.image}
          sourceType="image"
          name={imageUrl ? imageUrl : 'defaultImgOption1'}
          resizeMode="contain"
        />
        <View
          
          style={styles.rightContentContainer}>
          <View
            
            style={styles.nameRowContainer}>
            <View
              
              style={styles.nameContainer}>
              <View style={{marginBottom: 6}}>
                <MarqueeText
                  text={orderDetails.name}
                />
              </View>
              <AmountLabel
                amount={orderDetails.original_price}
                amountSize="M"
                currencySize="M"
                decimalSize="XS"
              />
            </View>
            {/* {renderRightCorner()} */}
          </View>
          {voucherCode || serialNumber ? (
            <View style={styles.rowContainer}>
              <View
                
                style={styles.voucherContainer}>
                <View
                  
                  style={styles.voucherTextContainer}>
                  <Text
                    
                    textSize="XXS"
                    color={AppStylesV2.content_paragraph}
                    label={
                      isVirtual
                        ? t('Digitals.Details.Label1', 'Your Code:')
                        : t('UrpayStore.Purchased.Label9', 'Serial No.')
                    }
                  />
                  <PageSpace
                    
                    size={4}
                  />
                  <Text
                    
                    textSize="XS"
                    color={AppStylesV2.content_heading}
                    numberOfLines={1}
                    label={`${isVirtual ? voucherCode : serialNumber} `}
                  />
                </View>
                {isVirtual && (
                  <>
                    <Button
                      type="secondary_default"
                      appearance="input_field_button"
                      iconName="mpCopyV2"
                      iconFill={AppStylesV2.header_icon_fill}
                      iconSize={15}
                      onPress={() => copyCode(voucherCode)}
                    />
                    {hasImage && (
                      <>
                        <PageSpace size={6} isHorizontal />
                        <Button
                          type="secondary_default"
                          appearance="input_field_button"
                          style={[styles.copyContainer]}
                          iconName="mpBarcodeV2"
                          iconFill={AppStylesV2.header_icon_fill}
                          iconSize={15}
                          onPress={displayingBarCodeQRCodeDetails}
                        />
                      </>
                    )}
                  </>
                )}
              </View>
            </View>
          ) : null}
        </View>
      </View>
      <BarcodeModal
        visible={barcodeModalVisible}
        onClose={closeBarcodeModal}
        incrementId={incrementId}
        serialNumber={serialNumber}
        storeName={orderDetails.name}
        storeImage={imageUrl}
      />
    </Card>
  );
};
