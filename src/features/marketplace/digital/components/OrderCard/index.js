//@flow

import getTestId from 'urpay/utils/getTestId';
import {useNavigation} from '@react-navigation/core';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {AmountCurrency} from 'src/components/AmountCurrency';
import Card from 'src/components/CardV2';
import Text from 'src/components/TextV2/TextV2';
import {MediaGalleryEntryRole} from 'src/features/marketplace/api/marketplace.types';
import StackedAvatars from 'src/features/marketplace/digital/components/StackedAvatars';
import MarketPlaceRoutesList from 'src/features/marketplace/routes/RoutesList';
import {
  formateDate,
  getImagePathForType,
  getProductImageFullPath,
} from 'src/features/marketplace/digital/util';
import MarketPlaceOrderStatus from 'src/features/marketplace/components/OrderStatus';
import OrderCardSkelton from './orderCardSkelton';
import styles from './styles';
import type {OrderCardProps} from './types';
import {useTheme} from 'src/Theme/useTheme';

const OrderCard = ({
  order,
  shipmentStatuses = [],
  onOrderSelected,
  ...rest
}: OrderCardProps) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();

  if (order.placeholder) {
    return (
      <OrderCardSkelton
        {...getTestId('OrderCardSkelton.935802ee-acc3-4980-b932-4f082009edf1')}
      />
    );
  }
  const handleOrderDetails = () => {
    if (onOrderSelected) {
      onOrderSelected(order);
    } else {
      navigation.navigate(MarketPlaceRoutesList.PAST_ORDER_DETAILS, {
        order: order,
        cartEnabled: true,
        shipmentStatuses: shipmentStatuses,
        ...rest,
      });
    }
  };

  return (
    <Card style={styles.mainContainer} onPress={handleOrderDetails}>
      <View
        {...getTestId('View.73616e05-0ccc-4d5d-90e2-ba15f3a6320e')}
        style={styles.orderNumberContainer}>
        <View {...getTestId('View.b6fef53c-6e9c-4c5f-85cc-8a3bd8cd2940')}>
          <Text
            {...getTestId('Text.2e8d8c49-8a37-447c-b441-298c31f0e878')}
            size={16}
            weight={10}
            color={AppStylesV2.content_heading}
            style={styles.orderNumber}>
            {`${t('digitalMarketplace.orderNo')}${order.increment_id}`}
          </Text>
          <Text
            {...getTestId('Text.a24850e9-7616-48a9-aa41-b7a24150c8e4')}
            size={12}
            weight={10}
            color={AppStylesV2.content_paragraph}>
            {formateDate(order.created_at, 'order')}
          </Text>
        </View>
        <View {...getTestId('View.cf680f95-1d2b-44fb-8a9a-769a589f0862')}>
          <MarketPlaceOrderStatus
            {...getTestId(
              'DMPOrderStatus.2ac107af-f0b5-4dc0-b938-650496fb738d'
            )}
            status={order.status}
            shipmentStatuses={shipmentStatuses}
          />
        </View>
      </View>
      <View
        {...getTestId('View.56900c8d-d08e-4947-a511-95b2505865a2')}
        style={styles.amountContainer}>
        <AmountCurrency
          {...getTestId('AmountCurrency.5b28b74f-c921-4b79-807e-c0131f3baab4')}
          amount={`${order.grand_total}`}
          amountColor={AppStylesV2.content_heading}
          currencyColor={AppStylesV2.content_heading}
          currency={t('general.sar')}
          amountSize={24}
          currencySize={14}
          currencyStyle={styles.currencyStyle}
        />
        <StackedAvatars
          {...getTestId('StackedAvatars.f2fea59a-6e1f-4747-a48d-acff02360cd5')}
          avatars={order?.items?.map((item) =>
            getProductImageFullPath(
              getImagePathForType(
                item?.media_gallery_entries,
                MediaGalleryEntryRole.Small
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
