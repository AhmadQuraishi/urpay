// @flow

import {MultiStepFlowContext} from '../../../../components';
import {Loader} from '../../../../components/Loader/Loader.tsx';
import {SuccessScreenV2} from '../../../../components/SuccessScreen';
import {useCheckFamily} from 'src/hooks/useCheckFamily';
import {StackActions, useNavigation} from '@react-navigation/core';

import * as React from 'react';
import {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, StyleSheet, View} from 'react-native';
import getTestId from 'urpay/utils/getTestId';

const {height} = Dimensions.get('window');

export const AddMoneySuccess = (): React.Node => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {checkFamily} = useCheckFamily();

  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    setLoading(true);
    await checkFamily();
    setLoading(false);
    navigation.dispatch(StackActions.pop(1));
  };

  const state =
    React.useContext<FamilyWalletAddMoneyContext>(MultiStepFlowContext);

  const {money} = state;

  const amount = Number(money.replace(/,/g, '')) ?? 0;

  return (
    <View style={{height: '100%'}}>
      <SuccessScreenV2
        {...getTestId('SuccessScreen.012ec3e9-801f-416c-9991-8cd1fae82ece')}
        title={t('SuccessMsg.Title')}
        description={{text: t('SuccessMsg.W2W.Description')}}
        amount={amount}
        btn={{label: t('General.Done'), action: onSubmit}}
      />
      <Loader
        {...getTestId('Loader.77d27ca2-06c0-45fb-b325-d173541f7014')}
        visible={loading}
      />
    </View>
  );
};

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      height,
      paddingTop: AppStylesV2.tabs_height * 1.5,
    },
  });
