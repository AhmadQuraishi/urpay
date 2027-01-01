// @flow
import React, {useMemo} from 'react';
import {View, Clipboard} from 'react-native';
import Tags from 'src/components/TagsV3';
import style from './styles';
import type {OrderDetailsCardHeaderProps} from './OrderDetailsCardHeader.types';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import {TextV2} from 'urpay/components';
import {useStyle} from 'src/Theme/useStyle';
import Button from 'src/components/ButtonV2';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';

const OrderDetailsCardHeader = ({item}: OrderDetailsCardHeaderProps) => {
  const {t} = useTranslation();
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();
  const dispatch = useDispatch();

  const getTagConfig = React.useCallback((type, styles) => {
    switch (type) {
      case 'delivered':
        return {
          iconName: 'delivered',
          style: styles.deliveredStatus,
        };
      case 'placed':
        return {
          iconName: 'TagPending',
          style: styles.placedStyle,
        };
      case 'canceled':
        return {
          iconName: 'TagCanceled',
          style: styles.canceledStyle,
        };
      case 'inDelivery':
        return {
          iconName: 'TagOutForDelivery',
          style: styles.outForDeliveryStyle,
          textKey: t('General.Tags.InDelivery', 'InDelivery'),
        };
      default:
        return {
          iconName: null,
          style: null,
        };
    }
  }, []);
  const handleCopy = (shipmentNumber: string) => {
    if (shipmentNumber) {
      Clipboard.setString(shipmentNumber);
      dispatch(SetToast(t('Digitals.CodeCopied'), 'success'));
    }
  };

  const statusTypeMapping = {
    new: 'placed',
    aborted: 'canceled',
    delivered: 'delivered',
    canceled: 'canceled',
    confirmed: 'placed',
    completed: 'delivered',
    cancelled: 'canceled',
    refunded: ' ',
    invoiced: ' ',
  };
  const rawStatus = item?.shipment_status;
  const type =
    statusTypeMapping[rawStatus] || statusTypeMapping[rawStatus?.toLowerCase()];
  const tagConfig = useMemo(
    () =>
      /out[-_ ]?(for|of)?[-_ ]?delivery/i.test(rawStatus) ||
      /outfordelivery/i.test(rawStatus)
        ? getTagConfig('inDelivery', styles)
        : getTagConfig(type, styles),
    [rawStatus, getTagConfig, styles, type]
  );

  return (
    <View style={styles.container}>
      <View style={styles.leftContainer}>
        <View style={styles.shipmentIdContainer}>
          {/* Shipment ID commented for this ticket DW-115510 */}
          {/* <TextV2 style={styles.labelText} size="14">
            {t('UrpayStore.Placed.Label', 'Shipment ID: ')}
          </TextV2>
          <TextV2 style={styles.valueText} size="14">
            {item.shipment_number}
          </TextV2> */}
          {item?.shipment_number && (
            <Button
              iconFill={AppStylesV2.content_action}
              size="small"
              style={styles.copyContainer}
              icon="CopyV3"
              action={() => {
                handleCopy(item?.shipment_number);
              }}
            />
          )}
        </View>
        <View style={styles.deliveryContainer}>
          <TextV2 size={'12'} style={styles.labelText} >
            {t('UrpayStore.DelevStat.Label3', 'Estimated delivery:')}
          </TextV2>
          <TextV2 size={'12'} style={styles.valueText}>{item.estimated_delivery}</TextV2>
        </View>
      </View>
      <Tags
        type={type || rawStatus}
        textKey={tagConfig?.textKey}
        withIcon
        overridedIconName={tagConfig.iconName}
        overridedStyle={tagConfig.style}
      />
    </View>
  );
};

export default OrderDetailsCardHeader;
