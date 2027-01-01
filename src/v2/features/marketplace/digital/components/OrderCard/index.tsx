//@flow

import {useNavigation} from '@react-navigation/core';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {MediaGalleryEntryRole} from 'src/v2/features/marketplace/api/marketplace.types';
import StackedAvatars from 'src/v2/features/marketplace/digital/components/StackedAvatars';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {
  formateDate,
  getImagePathForType,
  getProductImageFullPath,
} from 'src/v2/features/marketplace/digital/util';
import MarketPlaceOrderStatus from 'src/v2/features/marketplace/components/OrderStatus';
import OrderCardSkelton from './orderCardSkelton';
import styles from './styles';
import type {OrderCardProps} from './types';
import {useTheme} from 'src/Theme/useTheme';
import Card from 'src/v2/components/atoms/card';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Text from 'src/v2/components/atoms/text';

const OrderCard = ({order, loading}: OrderCardProps) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation<any>();
  if (loading) {
    return <OrderCardSkelton />;
  }

  const shipmentStatuses =
    order?.items?.map((shipment) => shipment?.shipment_status) || [];
  const handleOrderDetails = () => {
    navigation.navigate(MarketPlaceRoutesList.PAST_ORDER_DETAILS, {
      order,
      cartEnabled: true,
      shipmentStatuses,
    });
  };

  return (
    <Card
      style={styles.mainContainer}
      onPress={handleOrderDetails}
      analyticsLabel="OrderCard">
      <View style={styles.orderNumberContainer}>
        <View>
          <Text
            textSize="M"
            weight="regular"
            color={AppStylesV2.content_heading}
            style={styles.orderNumber}
            label={`${t('digitalMarketplace.orderNo')}${order.increment_id}`}
          />
          <Text
            textSize="XS"
            weight="regular"
            color={AppStylesV2.content_paragraph}
            label={formateDate(order.created_at, 'order')}
          />
        </View>
        <View>
          <MarketPlaceOrderStatus
            status={order.status}
            shipmentStatuses={shipmentStatuses}
          />
        </View>
      </View>
      <View style={styles.amountContainer}>
        <AmountLabel
          amount={`${order.grand_total}`}
          amountSize="XL"
          decimalSize="M"
          currencySize="XL"
        />
        <StackedAvatars
          avatars={order?.items?.map((item) =>
            getProductImageFullPath(
              getImagePathForType(
                item?.media_gallery_entries,
                MediaGalleryEntryRole.Thumbnail
              )
            )
          )}
          maxAvatarToShow={3}
        />
      </View>
    </Card>
  );
};
export default OrderCard;
