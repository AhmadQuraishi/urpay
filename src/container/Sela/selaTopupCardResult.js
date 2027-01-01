// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigation, useRoute} from '@react-navigation/core';
import {PrivateRoutes} from '../../routes/RoutesList';
import {Util} from 'urpay/utils';
import {useDispatch} from 'react-redux';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {SuccessfulTopUp} from '../../components/topUp.success/successfulTopUp';

export const SelaTopupCardResult = (props) => {
  const navigation = useNavigation();
  const amount = useRoute().params?.amount;
  const transactionReferenceId = useRoute().params?.transactionReferenceId;
  const goToList = useRoute().params?.goToList;
  const dispatch = useDispatch();
  const publicRoute = useRoute().params?.publicRoute;

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, []);

  const goToCardsList = () => {
    if (publicRoute) {
      navigation.navigate('LoginWithCamera');
    }
    if (goToList) {
      navigation.navigate(PrivateRoutes.DASHBOARD.SELA_CARD_LIST);
    } else {
      navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
    }
  };

  const goToDashboard = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
  };

  const {t, i18n} = useTranslation();
  return (
    <SuccessfulTopUp
      {...getTestId('SuccessfulTopUp.57b4c547-8dce-475a-beae-d6b8dcbace3f')}
      amount={Util.Functions.MoneyFormat(amount)}
      close={goToCardsList}
      message={t('sela.messages.9')}
      isModal={false}
    />
  );
};
