// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import Button from '../../components/ButtonV2';
import {useNavigation} from '@react-navigation/core';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {ModalRoutes} from '../../routes/RoutesList';

type Props = {
  accountHolderName?: string,
};
export const SendMoneyToBeneficiaryIVR_Result = (props: Props): React.Node => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const multiStepContext = React.useContext(MultiStepFlowContext);

  const navigateToTransfer = () => {
    navigation.goBack();
    navigation.navigate(ModalRoutes.REMITTANCE.INTERNATIONAL_TRANSFER, {
      beneficiaryId: multiStepContext.values.beneficiaryId,
      // TODO: handle referesh
      refreshBeneficiaries: () => {},
    });
  };

  const close = () => {
    multiStepContext?.close?.();
  };

  return (
    <View
      {...getTestId('View.cfcb654d-28ee-4c47-a7bf-2afc02ea1fc9')}
      style={{
        height: '100%',
        paddingTop: 50,
        justifyContent: 'space-between',
      }}>
      <View
        {...getTestId('View.9c118260-be54-4a91-b412-4dfa110b252c')}
        style={{flex: 2, justifyContent: 'center'}}>
        <SuccessNewContainer
          {...getTestId(
            'SuccessNewContainer.a439f490-4703-4f85-8aae-eb929bce4179'
          )}
          style={{paddingTop: 0, marginTop: 0}}
          message={t('beneficiaries.messages.44')}
          title={t('dashboard.thankYou')}
        />
      </View>
      <PageSpace
        {...getTestId('PageSpace.e001e224-2a6b-4939-96b7-0f01c8e272e4')}
      />
      <PageSpace
        {...getTestId('PageSpace.e21d1b1b-e89d-46aa-8de4-962e9b2aa675')}
      />
      <View
        {...getTestId('View.ec21b6e9-c6fb-41ce-b4c7-94f77a96ebd9')}
        style={{marginHorizontal: 30, marginTop: 'auto', marginBottom: 30}}>
        <Button
          label={t('general.transferNow')}
          action={navigateToTransfer}
          type={'tertiary'}
          style={{marginTop: 20}}
        />
        <Button
          label={t('general.later')}
          action={close}
          type={'primary'}
          style={{marginTop: 20}}
        />
      </View>
    </View>
  );
};
