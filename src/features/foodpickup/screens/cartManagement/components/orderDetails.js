// @flow

import getTestId from 'urpay/utils/getTestId';
import {useNavigation} from '@react-navigation/core';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';

import Button from 'src/components/ButtonV2';
import {ModalRoutes} from 'src/routes/RoutesList';
import ClearCartModal from './ClearCartModal';
import SwipeableItems from './swipeableItem';
import {AppStylesV2} from 'src/AppV2.style';

const OrderDetails = ({cart, setItems, totals}) => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const clearModalRef = React.useRef();

  const clearCart = () => {
    clearModalRef.current.open();
  };

  return (
    <>
      <View
        {...getTestId('View.2ca4874a-27c0-44f7-8584-a9272b3b26f1')}
        style={styles.header}>
        <Button
          label={t('foodPickup.cart.clearCart')}
          size="small"
          type="secondary"
          action={clearCart}
          style={styles.clearCartBtn}
        />
      </View>
      <SwipeableItems
        {...getTestId('SwipeableItems.7e7023aa-0ad5-4467-917c-ef2f440bb651')}
        items={cart?.items}
        setItems={setItems}
        totals={totals}
        vendorId={cart?.vendor_id}
        branchId={cart?.branch_id}
      />
      <View
        {...getTestId('View.c47fdc84-d69e-4c73-80ee-6b396046684a')}
        style={styles.addMore}>
        <Button
          label={t('foodPickup.addMore')}
          size="large"
          type="secondary"
          action={() =>
            navigation.navigate(ModalRoutes.NGO.MENULIST, {
              vendor_id: cart.vendor_id,
              id: cart.branch_id,
            })
          }
        />
      </View>

      <ClearCartModal
        {...getTestId('ClearCartModal.62570465-28c1-44c2-a2ec-9a3f09a8a5c1')}
        ref={clearModalRef}
        setItems={setItems}
      />
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: AppStylesV2.page_padding,
  },
  clearCartBtn: {
    marginBottom: 8,
  },
  addMore: {
    marginTop: 15,
    marginHorizontal: AppStylesV2.page_padding,
  },
});
export default OrderDetails;
