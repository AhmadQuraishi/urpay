// @flow

import getTestId from 'urpay/utils/getTestId';
import {useNavigation} from '@react-navigation/native';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';
import {AppHeader} from 'src/components/AppHeaderV2';
import PageContainer from 'src/components/PageContainer';
import CancelOrderStepOne from './CancelOrderStepOne';

export const CancelOrderScreen = ({route, props}) => {
  const {onCancel, order, rejectionReasons} = route.params;
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();

  return (
    <View
      {...getTestId('View.e93a000e-9014-4611-82d4-db2ab7b0cc6e')}
      style={{backgroundColor: AppStylesV2.background_default, flex: 1}}>
      <AppHeader
        headerText={t('foodPickup.cancelOrder.header')}
        withHeaderIcon={true}
        leftIcon={{
          icon: 'ArrowLeft',
          action: () => {
            navigation.goBack();
          },
        }}
      />
      <PageContainer
        {...getTestId('PageContainer.f8687476-38e9-435a-aeed-60b728a276b8')}
        bgColor={AppStylesV2.background_default}
        withPadding={false}
        withScroll={true}
        withBottomPadding={true}
        style={{paddingBottom: 130, flex: 1}}>
        <View
          {...getTestId('View.36bc55a7-ce47-4f9b-b462-f842aeacb797')}
          style={{flex: 1}}>
          <CancelOrderStepOne
            {...getTestId(
              'CancelOrderStepOne.86a63cb1-b197-4c04-ac34-4bfd95b89660'
            )}
            onCancel={onCancel}
            order={order}
            rejectionReasons={rejectionReasons}
          />
        </View>
      </PageContainer>
    </View>
  );
};

export default CancelOrderScreen;
