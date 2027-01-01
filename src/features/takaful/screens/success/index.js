import React from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigation, useRoute} from '@react-navigation/core';

import {SuccessScreenV2} from 'src/components/SuccessScreen';
import {PrivateRoutes} from 'src/routes/RoutesList';
import getTestId from 'src/util/getTestId';

const TakafulSuccess = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();

  const {totalAmount} = route.params || {};
  return (
    <SuccessScreenV2
      title={t('SuccessMsg.Title')}
      subTitle={t('SuccessScreen.InsuranceAmount')}
      description={{text: t('SuccessScreen.Takaful.Description')}}
      amount={totalAmount}
      btn={{
        label: t('General.Done'),
        action: () => navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD),
      }}
      animation={'MoneySent'}
      withBanner
      screenName={PrivateRoutes.TAKAFUL.POLICY_FORM}
    />
  );
};

export default TakafulSuccess;
