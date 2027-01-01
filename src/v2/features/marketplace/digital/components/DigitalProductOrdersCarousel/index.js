// @flow

import * as React from 'react';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {View} from 'react-native';
import style from './styles';
import Text from 'src/components/TextV2/TextV2';
import Button from 'src/components/ButtonV2';
import {
  MarketplaceProductType,
  type DigitalProductPlaceholder,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {
  digitalOrderHistoryToCardInfo,
  initialPlaceHolders,
} from 'src/v2/features/marketplace/digital/util';
import {SetToast} from 'src/redux/redux.actions/setToast';
import api from 'urpay/api';
import ProductCard from 'src/v2/features/marketplace/components/ProductCard';
import {useFocusEffect, useNavigation} from '@react-navigation/core';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import type {DMPOrderHistoryProduct} from 'src/v2/features/marketplace/api/marketplace.types';
import DMPListEmptyComponent from '../DMPListEmptyComponent';
import type {DigitalProductOrdersCarouselProps} from './types';
// import { useTheme } from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import DigitalCardsSlider from '../DigitalCardsSlider';
import {addOrIncrementItemQuantity} from '../../util/cartUtil';
import {getProductSourceType} from 'src/v2/features/marketplace/util';
import {getDMPGiftModeProps} from 'urpay/redux/redux.selectors';

const DigitalProductOrdersCarousel: React$AbstractComponent<any, any> =
  React.forwardRef(
    ({onOrderItemsFetched}: DigitalProductOrdersCarouselProps, ref) => {
      // const {AppStylesV2}  = useTheme()
      const styles = useStyle(style);
      const {t} = useTranslation();
      const dispatch = useDispatch();
      const navigation = useNavigation();
      const giftMode = useSelector(getDMPGiftModeProps);
      const [orderItems, setOrderItems] =
        useState<(DMPOrderHistoryProduct | DigitalProductPlaceholder)[]>(
          initialPlaceHolders
        );

      React.useImperativeHandle(ref, () => ({
        refresh,
      }));

      const refresh = useCallback(async () => {
        setOrderItems(initialPlaceHolders);
        await getOrders();
      }, []);

      const isLoading = useMemo(
        () => orderItems.every((orderItem) => orderItem.placeholder),
        [orderItems]
      );

      useFocusEffect(() => {
        getOrders();
        return () => {}; // Return cleanup function
      });

      const getOrders = async () => {
        const ordersResponse =
          await api.API_Calls.Store.getOrderHistoryProducts({
            pageSize: 8,
            page: 1,
          }).catch((e) => e);
        if (ordersResponse?.withError !== false) {
          dispatch(
            SetToast(api.getErrorMessage(ordersResponse.errorCode), 'danger')
          );
          if (orderItems.some((item) => item.placeholder)) {
            setOrderItems([]);
          }
          return;
        }
        //giftMode?.isGiftMode

        const {body} = ordersResponse ?? {};
        const {items} = body ?? {};
        let previousOrders = giftMode?.isGiftMode
          ? items?.filter(
              (item) => item?.type_id === MarketplaceProductType.Virtual
            )
          : items;

        setOrderItems(
          previousOrders?.map((item) => ({...(item: any), placeholder: false}))
        );
        onOrderItemsFetched?.(items.length);
      };

      const renderItem = ({
        item,
        index,
      }: {
        item: DMPOrderHistoryProduct | DigitalProductPlaceholder,
        index: number,
      }) => {
        const cardInfo = digitalOrderHistoryToCardInfo(item);
        return (
          <ProductCard
            
            index={index}
            cardInfo={cardInfo}
            onPress={() => goToProductDetails(item)}
            containerStyles={styles.card}
            titleNumberOfLines={1}
            onCartButtonPressed={addToCart}
            iconName="V1#Plus"
            iconSize={16}
            productType={MarketplaceProductType.Virtual}
          />
        );
      };

      const goToProductDetails = useCallback(
        (item: DMPOrderHistoryProduct | DigitalProductPlaceholder | null) => {
          const sku = item?.sku ?? null;
          if (!sku) {
            return;
          }
          navigation.navigate(MarketPlaceRoutesList.PRODUCT_DETAILS, {
            sku: sku,
            itemName: item?.name,
            productSourceType: getProductSourceType({
              product_type: item?.type_id,
            }),
          });
        },
        []
      );

      const addToCart = useCallback(
        async (sku: string) => {
          return addOrIncrementItemQuantity(sku)
            .then(() => {
              dispatch(
                SetToast(t('digitalMarketplace.addToCartSuccessMsg'), 'success')
              );
              return true;
            })
            .catch((e) => {
              dispatch(SetToast(api.getErrorMessage(e.errorCode), 'danger'));
              return false;
            });
        },
        [dispatch, t]
      );

      const renderOrderItems = () => {
        if (orderItems.length < 1) {
          return (
            <View
              
              style={[styles.pb100, styles.ph36]}>
              <DMPListEmptyComponent
                
                title={t('DigitalPro.EmHis.Title')}
                description={t('DigitalPro.EmHis.Description')}
                icon="receipt-editable"
              />
            </View>
          );
        }
        return (
          <>
            <View
              
              style={[styles.pageHorizontalSpace, styles.containerRow]}>
              <Text
                
                size="20">
                {t('DigitalPro.Order.Secion1')}
              </Text>
              <Button
                action={() => {
                  navigation.navigate(MarketPlaceRoutesList.PAST_ORDERS);
                }}
                size="small"
                type="secondary"
                label={t('ViewHistory.Button')}
              />
            </View>
            <View
              
              style={styles.mt16}
              pointerEvents={isLoading ? 'none' : 'auto'}>
              <DigitalCardsSlider
                
                data={orderItems}
                renderItem={renderItem}
              />
            </View>
          </>
        );
      };

      return (
        <View >
          {renderOrderItems()}
        </View>
      );
    }
  );

export default DigitalProductOrdersCarousel;
