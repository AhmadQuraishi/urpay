// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {useContext} from 'react';
import {MultiStepFlowContext} from 'src/components';
import {useNavigation} from '@react-navigation/native';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {SuccessScreenV2} from 'src/components/SuccessScreen';
import {View} from 'react-native';

export const JoodSuccess = () => {
  const multiStepContext = useContext(MultiStepFlowContext);
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const done = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
  };
  return (
    <View style={{height: '100%'}}>
      <SuccessScreenV2
        {...getTestId('SuccessScreen.96977e9a-ce96-45d5-b2c2-3fd001b80c1e')}
        title={t('SuccessMsg.Title')}
        subTitle={t('SuccessScreen.Donation')}
        description={{text: t('Donation.Success.Description')}}
        amount={multiStepContext.feeData?.amount}
        currency={t('general.sar')}
        btn={{label: t('General.Done'), action: done}}
      />
    </View>
  );
};
