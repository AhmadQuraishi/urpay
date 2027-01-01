import React, {useMemo} from 'react';
import {View} from 'react-native';

import style from './styles';
import {OrderDetailsCardHeaderProps} from './types';
import {useTranslation} from 'react-i18next';
import {useStyle} from 'src/Theme/useStyle';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import Clipboard from '@react-native-clipboard/clipboard';
import KeyValCellView from 'src/v2/components/molecules/KeyValCellView';
import Tags, {TagType} from 'src/v2/components/atoms/tags';

const OrderDetailsCardHeader = ({item}: OrderDetailsCardHeaderProps) => {
  const {t} = useTranslation();
  const styles = useStyle(style);
  const dispatch = useDispatch();

  const getTagConfig = React.useCallback((type) => {
    switch (type) {
      case 'delivered':
        return {
          iconName: 'mpCheckV2',
          style: styles.deliveredStatus,
          textKey: {key: 'General.Tags.Delivered'},
        };
      case 'placed':
        return {
          iconName: 'mpPendingTagV2',
          style: styles.placedStyle,
          textKey: {key: 'General.Tags.Placed'},
        };
      case 'canceled':
        return {
          iconName: 'mpInfoV2',
          style: styles.canceledStyle,
        };
      case 'inDelivery':
        return {
          iconName: 'mpOutForDelivartV2',
          style: styles.outForDeliveryStyle,
          textKey: {key: 'General.Tags.InDelivery'},
        };
      default:
        return {
          iconName: 'mpInfoV2',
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
    new: 'PENDING' as TagType,
    aborted: 'CANCELED' as TagType,
    delivered: 'COMPLETED' as TagType,
    canceled: 'CANCELED' as TagType,
    confirmed: 'PENDING' as TagType,
    completed: 'COMPLETED' as TagType,
    cancelled: 'CANCELED' as TagType,
    refunded: 'COMPLETED' as TagType,
    invoiced: 'ACTIVE' as TagType,
  };
  const rawStatus = item?.shipment_status;
  const type =
    statusTypeMapping[rawStatus] || statusTypeMapping[rawStatus?.toLowerCase()];
  const tagConfig = useMemo(
    () =>
      /out[-_ ]?(for|of)?[-_ ]?delivery/i.test(rawStatus) ||
      /outfordelivery/i.test(rawStatus)
        ? getTagConfig('inDelivery')
        : getTagConfig(type),
    [rawStatus, getTagConfig, type]
  );
  console.log({tagConfig});

  return (
    <View style={styles.container}>
      <View style={styles.leftContainer}>
        {item.shipment_number && (
          <View style={styles.shipmentIdContainer}>
            {/* Shipment ID commented for this ticket DW-115510 */}
            <KeyValCellView
              id={'UrpayStore.Placed.Label'}
              title={t('UrpayStore.Placed.Label', 'Shipment ID: ')}
              subtitle={`  ${item.shipment_number}`}
              copyable
              onSubtitleLinkPress={() => handleCopy(item.shipment_number)}
            />
          </View>
        )}

        <KeyValCellView
          id={'UrpayStore.Placed.Label'}
          title={{key: 'UrpayStore.DelevStat.Label3'}}
          subtitle={`${item.estimated_delivery}`}
        />
      </View>

      <Tags
        type={type || rawStatus}
        label={tagConfig?.textKey}
        IconName={tagConfig?.iconName}
        style={tagConfig?.style}
      />
    </View>
  );
};

export default OrderDetailsCardHeader;
