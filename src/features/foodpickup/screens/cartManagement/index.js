// @flow

import getTestId from 'urpay/utils/getTestId';
import {useNavigation} from '@react-navigation/core';
import {useFocusEffect} from '@react-navigation/native';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {View, StyleSheet} from 'react-native';
import {useDispatch} from 'react-redux';
import API from 'src/api';
import {AppHeader} from 'src/components/AppHeaderV2';
import useFoodPickupCart from 'src/hooks/useFoodPickupCart';
import {SetToast} from 'urpay/redux/redux.actions';
import {PrivateRoutes} from 'src/routes/RoutesList';
import CartDetails from './components/cartDetails';
import EmptyCart from './components/emptyCart';

const CartManagement = (): any => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [isCartEmpty, setIsCartEmpty] = React.useState(false);
  const validationRef = React.useRef();
  const {
    validateAndSaveCart,
    cart,
    totals,
    isValidating,
    hasLoadedCart,
    readAndValidateCart,
    removeCart,
    setPromocode,
  } = useFoodPickupCart();
  useFocusEffect(
    React.useCallback(() => {
      readAndValidateCart().then((res) => {
        if (res.withError === true) {
          dispatch(SetToast(API.getErrorMessage(res.errorCode), 'danger'));
        }
      });
    }, [])
  );

  const setCartItems = async (items: Array<any>) => {
    if (items?.length > 0) {
      const newCart = {...cart, items: items};

      if (validationRef.current) {
        clearTimeout(validationRef.current);
      } //todo to make it faster
      // validationRef.current = setTimeout(async () => {

      const res = await validateAndSaveCart(newCart);

      if (res.withError === true) {
      }
    } else {
      removeCart();
      setIsCartEmpty(true);
    }
  };

  const goBack = () => {
    navigation.goBack();
    setPromocode(null);
  };

  const closeCartManagement = () => {
    navigation.navigate(PrivateRoutes.NGO.FOODPICKUP);
    setPromocode(null);
  };

  const isCartLoadedAndEmpty = (isCartEmpty || !cart?.items) && hasLoadedCart;
  return (
    <View
      {...getTestId('View.aecafd44-89e2-4778-b636-e49fee69ab6f')}
      style={styles.container}>
      <AppHeader
        headerText={t('FoodPickup.Cart.Title')}
        leftIcon={
          isCartLoadedAndEmpty
            ? undefined
            : {
                icon: 'ArrowLeft',
                action: goBack,
              }
        }
        rightIcon={[
          {
            icon: 'Cancel',
            action: closeCartManagement,
          },
        ]}
      />
      {isCartLoadedAndEmpty ? (
        <EmptyCart
          {...getTestId('EmptyCart.098d0e51-a5fd-4223-85aa-d12918ffb7f8')}
          isCartCleared={isCartEmpty}
        />
      ) : (
        <CartDetails
          {...getTestId('CartDetails.b2f23bb8-dd22-4ff0-aab8-235de776ca95')}
          cart={cart}
          totals={totals}
          isValidating={isValidating}
          setItems={setCartItems}
          setPromocode={setPromocode}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFC',
  },
});
export default CartManagement;
