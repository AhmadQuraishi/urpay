//@flow

import getTestId from 'urpay/utils/getTestId';
import Clipboard from '@react-native-clipboard/clipboard';
import {useTranslation} from 'react-i18next';
import {Image, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {AmountCurrency} from 'src/components/AmountCurrency';
import Button from 'src/components/ButtonV2';
import Card from 'src/components/CardV2';
import Text from 'src/components/TextV2/TextV2';
import {
  getImagePathForType,
  getProductImageFullPath,
} from 'src/features/marketplace/digital/util';
import {PageSpace} from 'urpay/components';
import {SetToast} from 'urpay/redux/redux.actions';
import OrderDetailsCardSkelton from './orderDetailsCardSkelton';
import {style} from './styles';
import type {OrderDetailsCardProps} from './types';
import MarqueeText from '../MarqueeText';
import {MediaGalleryEntryRole} from 'src/features/marketplace/api/marketplace.types';
const defaultImage = require('src/assets/img/defaultImgOption1.png');
import * as React from 'react';
import {useMemo} from 'react';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Tags from 'src/components/TagsV2';
import CircleButton from 'src/components/CircleButton';
import TagsV3 from 'src/components/TagsV3';
import {getStatusType} from 'src/features/marketplace/util';
import BarcodeModal from '../BarcodeModal.';
import {getDMPGiftModeProps} from 'urpay/redux/redux.selectors';

export const OrderDetailsCard = ({
  orderDetails,
  disabled = false,
  selected = true,
  onActionPress = () => {},
  actionType = 'none',
  incrementId,
}: OrderDetailsCardProps) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const giftMode = useSelector(getDMPGiftModeProps);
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
  const getTagConfig = (type, styles) => {
    switch (type) {
      case 'return rejected':
        return {
          style: styles.returnRejectedStyle,
          textKey: t('General.Tags.ReturnRejected', 'Return Rejected'),
        };
      case 'return submitted':
        return {
          style: styles.returnSubmitteStyle,
          textKey: t('General.Tags.ReturnSubmitted', 'Return Submitted'),
        };
      default:
        return {
          style: null,
        };
    }
  };
  const type = getStatusType(orderDetails);
  const tagConfig = useMemo(() => getTagConfig(type, styles), [type, styles]);

  if (orderDetails.placeholder) {
    return (
      <OrderDetailsCardSkelton
        {...getTestId(
          'OrderDetailsCardSkelton.231d602e-a464-4690-968b-0930ec7b05c5'
        )}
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

  const ReturnStatusTag = ({type, config}) => (
    <TagsV3
      type={type}
      textKey={config?.textKey || type}
      overridedStyle={config.style}
    />
  );

  const renderRightCorner = () => {
    switch (actionType) {
      case 'reorder':
        return (
          <Button
            label={t('Reorder.IconicButton')}
            size="small"
            action={onActionPress}
            disabled={disabled || (giftMode?.isGiftMode && !isVirtual)}
            style={styles.reorder}
          />
        );
      case 'refunded':
        return (
          <Tags
            text={t('General.Tags.Refunded', 'refunded')}
            textColor={AppStylesV2.content_positive}
            bgColor={AppStylesV2.background_light_positive}
            style={styles.tag}
            index={0}
          />
        );
      case 'returnStatus':
        return <ReturnStatusTag type={type} config={tagConfig} />;
      case 'multiSelection':
        return (
          <CircleButton
            label=""
            size={22}
            iconSize={selected ? 12 : 22}
            icon={selected ? 'CheckedWhite' : 'SelectionCircle'}
            action={onActionPress}
            index={0}
            style={styles.multiSelection}
            iconViewStyles={styles.multiSelectionIcon}
            disabled={disabled}
          />
        );
    }
  };
  return (
    <Card
      withShadow
      style={[styles.mainContainer, {opacity: disabled ? 0.5 : 1}]}>
      <View style={styles.contentContainer}>
        <Image
          {...getTestId('Image.ad1f7c48-ea32-41c8-9d53-42c8e4aae4c4')}
          style={styles.image}
          source={
            imageUrl
              ? {
                  uri: imageUrl,
                }
              : defaultImage
          }
        />
        <View
          {...getTestId('View.69b9ba66-551a-4791-bdb5-b339883fb4fe')}
          style={styles.rightContentContainer}>
          <View
            {...getTestId('View.718fca95-9c59-4575-8f04-469fba23edfd')}
            style={styles.nameRowContainer}>
            <View
              {...getTestId('View.4628a994-9afe-4087-b1be-ed43c6657352')}
              style={styles.nameContainer}>
              <View style={{marginBottom: 6}}>
                <MarqueeText
                  {...getTestId(
                    'MarqueeText.56200573-e53f-474e-ba1c-b4b6df038ddf'
                  )}
                  text={orderDetails.name}
                />
              </View>
              <AmountCurrency
                {...getTestId(
                  'AmountCurrency.3fa6b83a-d107-47e0-8e37-cd91f1adbbaa'
                )}
                amount={orderDetails.original_price}
                amountSize={14}
                amountColor={AppStylesV2.content_heading}
                currencyColor={AppStylesV2.content_heading}
                currency={t('general.sar')}
                currencySize={14}
              />
            </View>
            {renderRightCorner()}
          </View>
          {voucherCode || serialNumber ? (
            <View style={styles.rowContainer}>
              <View
                {...getTestId('View.24f9dff8-4540-4a13-9b16-c0f8c95a0da9')}
                style={styles.voucherContainer}>
                <View
                  {...getTestId('View.b2d0a065-b58a-459a-b28e-63a00ae4d31f')}
                  style={styles.voucherTextContainer}>
                  <Text
                    {...getTestId('Text.d1a113b4-7b49-45ca-9ace-1286801855b5')}
                    size={10}
                    color={AppStylesV2.content_paragraph}>
                    {isVirtual
                      ? t('Digitals.Details.Label1', 'Your Code:')
                      : ('UrpayStore.Purchased.Label9', 'Serial No.')}
                  </Text>
                  <PageSpace
                    {...getTestId(
                      'PageSpace.38dbeb60-0aaf-4207-a391-5975c404366f'
                    )}
                    size={4}
                  />
                  <Text
                    {...getTestId('Text.91259268-3a69-4268-a9c9-2b2c599674bf')}
                    size={12}
                    color={AppStylesV2.content_heading}
                    numberOfLines={1}>
                    {isVirtual ? voucherCode : serialNumber}{' '}
                  </Text>
                </View>
                {isVirtual ? (
                  <Button
                    size="small"
                    type="transparent"
                    style={styles.copyContainer}
                    icon="CopyV3"
                    iconFill={AppStylesV2.header_icon_fill}
                    iconSize={15}
                    action={() => {
                      copyCode(voucherCode);
                    }}
                  />
                ) : null}
              </View>
              {isVirtual && hasImage ? (
                <Button
                  size="small"
                  type="transparent"
                  style={[styles.copyContainer, styles.barcodeButton]}
                  icon="Barcode"
                  iconFill={AppStylesV2.header_icon_fill}
                  iconSize={18.78}
                  action={displayingBarCodeQRCodeDetails}
                />
              ) : null}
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
