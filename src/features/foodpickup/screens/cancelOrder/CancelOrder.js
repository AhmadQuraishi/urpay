// @flow
import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {TouchableOpacity, View} from 'react-native';

import {useNavigation} from '@react-navigation/native';
import TextV2 from 'src/components/TextV2';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';

const CancelOrder = (props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const {order, handleNewOrderStatus} = props;
  const navigation = useNavigation();

  const open = () =>
    navigation.navigate(PrivateRoutes.NGO.CANCEL_ORDER, {
      order,
      rejectionReasons: props.rejectionReasons,
      onCancel,
    });

  const onCancel = () => {
    handleNewOrderStatus();
    navigation.goBack();
  };

  return (
    <>
      <View
        {...getTestId('View.b8865e81-b63f-435f-9b34-7b3a9eafd9b7')}
        style={{
          paddingTop: 10,
          paddingBottom: 30,
          paddingHorizontal: AppStylesV2.page_padding,
          textAlign: 'center',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.a9e70f86-f0b1-41d6-92dd-a2c1977cec03'
          )}
          onPress={open}>
          <TextV2
            {...getTestId('TextV2.c220a2a8-14d1-425f-b372-96859827d0d4')}
            color={AppStylesV2.primary}
            size={'14'}
            weight={'regular'}>
            {t('foodPickup.cancelOrder.header')}
          </TextV2>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default CancelOrder;
