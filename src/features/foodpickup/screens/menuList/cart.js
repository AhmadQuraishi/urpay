// @flow

import getTestId from 'urpay/utils/getTestId';
import {useNavigation} from '@react-navigation/core';
import {useFocusEffect} from '@react-navigation/native';
import React, {useCallback} from 'react';
import {useTranslation} from 'react-i18next';

import useFoodPickupCart from 'src/hooks/useFoodPickupCart';
import {ModalRoutes} from 'src/routes/RoutesList';

import FloatButton from 'src/components/floatingButton';
import {Util} from 'urpay/utils';

export const NGOCartMenu = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {totals, readAndValidateCart, isValidating} = useFoodPickupCart();

  useFocusEffect(
    React.useCallback(() => {
      readAndValidateCart().then();
    }, [])
  );
  const onClick = useCallback(() => {
    navigation.navigate(ModalRoutes.NGO.CART_MANAGEMENT);
  }, []);

  return (
    <>
      {totals === null ? (
        <></>
      ) : (
        <>
          <FloatButton
            {...getTestId('FloatButton.e678cdd7-08c0-4600-a5f6-d729d343658d')}
            onPress={onClick}
            loading={isValidating}
            label={`${t(
              'foodPickup.cart.viewCart'
            )} (${Util.Functions.MoneyFormat(
              totals?.total_price_after_vat
            )} ${t('general.sar')})`}
          />
        </>
      )}
    </>
  );
};
