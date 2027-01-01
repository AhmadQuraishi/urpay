// @flow
import * as React from 'react';
import {useDispatch} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

import type {NGOCART} from '../container/foodPickup.NGO/menuItemDetails';
import type {ValidateCartResType} from '../api/ngo.types';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';

const UseFoodPickupCart = (): any => {
  const [itemsQty, setItemsQty] = React.useState<{[id: string]: number}>({});
  const [cart, setCart] = React.useState<NGOCART>(null);
  const [isValidating, setIsValidating] = React.useState(false);
  const [totals, setTotals] = React.useState<ValidateCartResType>(null);
  const [hasLoadedCart, setHasLoadedCart] = React.useState(false);
  const [promocode, setPromocode] = React.useState(null);
  const dispatch = useDispatch();

  React.useEffect(() => {
    readAndValidateCart().then();
  }, []);

  React.useEffect(() => {
    readAndValidateCart().then();
  }, [promocode]);
  const readAndValidateCart = async () => {
    try {
      const savedCartJSON = await AsyncStorage.getItem(
        Util.Constants.ASYNC_STORAGE_KEYS.NGO_CART
      );
      if (savedCartJSON) {
        const savedCart = await JSON.parse(savedCartJSON);
        setCart(savedCart);
        const res = await validateAndSaveCart(savedCart).then();
        return Promise.resolve(res);
      } else {
        setCart(null);
        setTotals(null);
      }
    } catch (e) {
      AsyncStorage.removeItem(Util.Constants.ASYNC_STORAGE_KEYS.NGO_CART);
      dispatch(SetToast('failed to read cart', 'warning'));
    } finally {
      setHasLoadedCart(true);
    }
  };

  const generateItemsQty = async () => {
    let finalResult = {};
    try {
      const cart = await AsyncStorage.getItem(
        Util.Constants.ASYNC_STORAGE_KEYS.NGO_CART
      );
      let cartData = JSON.parse(cart);
      cartData?.items?.forEach((item) => {
        if (finalResult[item.menu_id]) {
          finalResult[item.menu_id] = finalResult[item.menu_id] + item.qty;
        } else {
          finalResult[item.menu_id] = item.qty;
        }
      });
      setItemsQty(finalResult);
    } catch (e) {
      console.error('generateItemsQty', e);
    }
  };
  const validateAndSaveCart = async (fullCart: NGOCART) => {
    if (!fullCart) {
      return Promise.reject('please provide a cart to validate');
    }
    setIsValidating(true);
    try {
      const allItems = [];
      for (const item of fullCart?.items) {
        const addonsIDs = [];
        const addons_qty = {};
        for (const addon of item?.addons) {
          addonsIDs.push(addon.id);
          addons_qty[`${addon.id}`] = addon.qty;
        }
        allItems.push({
          menu_id: item.menu_id,
          qty: item.qty,
          addon_ids: addonsIDs,
          addon_ids_qty: addons_qty,
        });
      }
      const response = await API.API_Calls.NGO.validateCart({
        vendor_id: fullCart.vendor_id,
        branch_id: fullCart.branch_id,
        type: 'personal',
        car_id: null,
        card_id: null,
        useWallet: false,
        coupon_code: promocode,
        items: allItems,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        setCart(fullCart);
        setTotals(response.body);
        AsyncStorage.setItem(
          Util.Constants.ASYNC_STORAGE_KEYS.NGO_CART,
          JSON.stringify(fullCart)
        );
      }
      return Promise.resolve({withError: false});
    } catch (e) {
      return Promise.resolve({withError: true, errorCode: e?.header?.status});
    } finally {
      setIsValidating(false);
    }
  };

  const removeCart = async () => {
    setCart(null);
    await AsyncStorage.removeItem(Util.Constants.ASYNC_STORAGE_KEYS.NGO_CART);
    setTotals(null);
  };

  return {
    itemsQty,
    generateItemsQty,
    validateAndSaveCart,
    cart,
    totals,
    isValidating,
    hasLoadedCart,
    readAndValidateCart,
    removeCart,
    setPromocode,
  };
};

export default UseFoodPickupCart;
