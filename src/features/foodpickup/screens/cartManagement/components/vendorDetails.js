// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {View, StyleSheet} from 'react-native';
import Text from 'src/components/TextV2';
import type {NGOCART} from '../../menuItemDetails';
import {Avatar} from 'src/components/Avatar';
type Props = {
  cart: NGOCART | any,
};

const VendorDetails = (props: Props): any => {
  const {cart} = props;
  const {t, i18n} = useTranslation();
  return (
    <>
      <View
        {...getTestId('View.f125f47f-1ea7-41c2-8245-0c5c8ab6d4de')}
        style={styles.container}>
        <Avatar size={42} type={'img'} name={cart?.vendor_avatar} />
        <Text size={16} style={styles.name} weight={510}>
          {i18n.language === 'ar' ? cart?.vendor_name_ar : cart?.vendor_name}
        </Text>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 45,
    marginBottom: 24,
  },
  name: {
    marginLeft: 5,
  },
});
export default VendorDetails;
