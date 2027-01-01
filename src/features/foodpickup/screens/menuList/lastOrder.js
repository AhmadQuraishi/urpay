// @flow
import getTestId from 'urpay/utils/getTestId';
import {View} from 'react-native';
import Card from 'src/components/CardV2';
import Text from 'src/components/TextV2/TextV2';
import React, {useEffect, useState} from 'react';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import API from 'src/api';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {AppStylesV2} from 'src/AppV2.style';
import Button from 'src/components/ButtonV2';
import useFoodPickupCart from 'src/hooks/useFoodPickupCart';
import _ from 'lodash';
import {useFocusEffect} from '@react-navigation/core';
import {ModalRoutes} from 'src/routes/RoutesList';
import {useNavigation} from '@react-navigation/native';
import {Util} from 'urpay/utils';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const LastOrder = ({branch_id, shopData}) => {
  const [loading, setLoader] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();

  const {cart, itemsQty, generateItemsQty} = useFoodPickupCart();
  let totalQty = Object.values(itemsQty);
  totalQty = _.sum(totalQty);

  useEffect(() => {
    if (!totalQty) {
      getLastOrderData();
    }
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      generateItemsQty().then();
    }, [])
  );

  const getLastOrderData = async () => {
    try {
      setLoader(true);
      let lastOrderData = await API.API_Calls.NGO.getLastOrder({
        branch_id,
      });
      if (lastOrderData.withError === true) {
        dispatch(
          SetToast(API.getErrorMessage(lastOrderData.errorCode), 'danger')
        );
      } else {
        if (lastOrderData?.body?.order?.status === 'delivered') {
          setOrderData(lastOrderData.body.order);
        }
      }
      setLoader(false);
    } catch (e) {
      setLoader(false);
      if (e?.body?.data !== null) {
        dispatch(
          SetToast(
            API.getErrorMessage(e.errorCode || e.header.status),
            'danger'
          )
        );
      }
    }
  };

  const addItemToCart = async (itemDetails, shopData) => {
    let dataFlow = [...itemDetails?.menu?.addons_group];
    let selectedDataFromFlow = {};

    const currentCart = await AsyncStorage.getItem(
      Util.Constants.ASYNC_STORAGE_KEYS.NGO_CART
    );
    const cartDetails = currentCart ? JSON.parse(currentCart) : null;

    const onSelect = (item, addons_group, qt, rowIndex) => {
      const parentId = addons_group.id;

      if (item.addons_group?.length) {
        if (rowIndex !== undefined && dataFlow[rowIndex + 1] !== undefined) {
          dataFlow[rowIndex + 1] = item.addons_group;
        } else {
          dataFlow = [...dataFlow, item.addons_group];
        }
      }

      if (selectedDataFromFlow[parentId]) {
        selectedDataFromFlow = {
          ...selectedDataFromFlow,
          [parentId]: {
            ...selectedDataFromFlow[parentId],
            [item.id]: {
              qty: qt,
              name_en: item.name_en,
              name_ar: item.name_ar,
              price: item.price,
              id: item.id,
              index: rowIndex,
              parentId: parentId,
            },
          },
        };
      } else {
        selectedDataFromFlow = {
          ...selectedDataFromFlow,
          [parentId]: {
            [item.id]: {
              qty: qt,
              name_en: item.name_en,
              name_ar: item.name_ar,
              price: item.price,
              id: item.id,
              index: rowIndex,
              parentId: parentId,
            },
          },
        };
      }
    };

    const addonsItemController = (item, addons_group, rowIndex) => {
      itemDetails?.addons?.forEach((addon) => {
        if (addon.id === item.id) {
          onSelect(item, addons_group, addon.qty, rowIndex);
        }
      });
    };

    dataFlow.forEach((addons_group, rowIndex) => {
      addons_group.items.forEach((item, itemIndex) => {
        addonsItemController(item, addons_group, rowIndex);
      });
    });

    let list = [];

    if (selectedDataFromFlow !== undefined) {
      let addons = Object.values(selectedDataFromFlow);
      addons.forEach((addon) => {
        list = list.concat(Object.values(addon));
      });
    }

    const sharedCartData = {
      vendor_id: shopData?.vendor.vendor_id || shopData?.vendor.id,
      branch_id: shopData?.id,
      vendor_name: shopData?.vendor?.name,
      vendor_name_ar: shopData?.vendor?.name_ar,
      vendor_avatar: shopData?.vendor?.avatar,
      type: 'Personal',
      location: shopData?.street,
      location_ar: shopData?.street_ar,
      closureTime: shopData?.closure_time?.closes_in,
      distance: shopData?.distance,
      lat: shopData?.lat,
      lng: shopData?.lng,
    };

    let updatedItemsArray = [];

    if (cartDetails) {
      const existingItemIndex = _.findIndex(
        cartDetails.items,
        (item) => item.menu_id === itemDetails?.summary?.menu_id
      );

      if (existingItemIndex > -1 && list.length === 0) {
        cartDetails.items[existingItemIndex].qty += itemDetails?.summary?.qty;
      } else {
        cartDetails.items.push({
          cartItemId: new Date().getTime(),
          menu_id: itemDetails?.summary?.menu_id,
          qty: itemDetails?.summary?.qty,
          name: itemDetails?.menuName,
          name_ar: itemDetails?.menuNameAr,
          price: itemDetails?.menuPrice,
          img: itemDetails?.menuImg,
          addons: list,
          localAddons: selectedDataFromFlow,
          localDataFlow: [dataFlow],
        });
      }

      updatedItemsArray = cartDetails.items;
    } else {
      updatedItemsArray = [
        {
          cartItemId: new Date().getTime(),
          menu_id: itemDetails?.summary?.menu_id,
          qty: itemDetails?.summary?.qty,
          name: itemDetails?.menuName,
          name_ar: itemDetails?.menuNameAr,
          price: itemDetails?.menuPrice,
          img: itemDetails?.menuImg,
          addons: list,
          localAddons: selectedDataFromFlow,
          localDataFlow: [dataFlow],
        },
      ];
    }

    const completeCartData = {
      ...sharedCartData,
      items: updatedItemsArray,
    };

    await AsyncStorage.setItem(
      Util.Constants.ASYNC_STORAGE_KEYS.NGO_CART,
      JSON.stringify(completeCartData)
    );
  };

  const handleReorder = async () => {
    for (const item of orderData?.orderDetails) {
      await addItemToCart(item, shopData);
    }
    navigation.navigate(ModalRoutes.NGO.CART_MANAGEMENT);
  };

  if (totalQty || (!loading && !orderData)) {
    return null;
  }

  const firstItemName =
    i18n.language === 'en'
      ? orderData?.orderDetails?.[0]?.menuName
      : orderData?.orderDetails?.[0]?.menuNameAr;
  const remainingCount = (orderData?.orderDetails?.length || 0) - 1;

  return (
    <View
      {...getTestId('View.b9b6f1aa-be3e-48a3-9054-6aaeed2df00b')}
      style={{
        paddingLeft: 16,
        paddingRight: 16,
        paddingBottom: 14,
      }}>
      {loading ? (
        <ActivityIndicator
          {...getTestId(
            'ActivityIndicator.48419e53-f641-4469-ae81-59c6c46c1318'
          )}
        />
      ) : (
        <Card withShadow>
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <View
              {...getTestId('View.172eba46-0071-4682-8dc6-f34623f53041')}
              style={{maxWidth: '70%'}}>
              <Text
                {...getTestId('Text.74b392c1-7d29-40e4-9710-886d2ab1c12b')}
                color={AppStylesV2.content_heading}
                size={16}
                weight={510}>
                {t('LastOrders.Title')}
              </Text>
              <View
                {...getTestId('View.3088a9a4-ceaa-4f92-bc49-62e9c795a25e')}
                style={{
                  flexDirection: 'row',
                  maxWidth: '100%',
                }}>
                <Text
                  {...getTestId('Text.f8422b96-a515-4f29-ba7f-b7fed4338084')}
                  color={AppStylesV2.content_paragraph}
                  size={14}
                  weight={510}
                  numberOfLines={1}
                  style={{
                    marginTop: 12,
                    maxWidth: remainingCount ? '70%' : '100%',
                  }}>{`${firstItemName}`}</Text>
                {remainingCount ? (
                  <Text
                    {...getTestId('Text.2ffba176-72e9-457c-8b42-267967856008')}
                    color={AppStylesV2.content_paragraph}
                    size={14}
                    weight={510}
                    style={{
                      marginTop: 12,
                      marginRight: 12,
                    }}>
                    {t('FB.LastOrder.Des', {
                      itemName: '',
                      itemCount: remainingCount,
                    })}
                  </Text>
                ) : null}
              </View>
            </View>
            <Button
              size="small"
              style={{paddingLeft: 12, paddingRight: 12}}
              label={t('Reorder.IconicButton')}
              icon={'FoodReorder'}
              action={handleReorder}></Button>
          </View>
        </Card>
      )}
    </View>
  );
};
