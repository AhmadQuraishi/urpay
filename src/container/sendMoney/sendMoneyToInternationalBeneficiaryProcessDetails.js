// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import type {SendMoneyToInternationalBeneficiaryProcessContextType} from './sendMoneyToInternationalBeneficiaryProcess';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {SendMoneyToInternationalBeneficiaryProcessMoneyGram} from './sendMoneyToInternationalBeneficiaryProcessMoneyGram';
import {SendMoneyToInternationalBeneficiaryProcessH2H} from './sendMoneyToInternationalBeneficiaryProcessH2H';
import {Text, View} from 'react-native';

type Props = {};
export const SendMoneyToInternationalBeneficiaryProcessDetails = (
  props: Props
): React.Node => {
  const multiStepContext: SendMoneyToInternationalBeneficiaryProcessContextType =
    React.useContext(MultiStepFlowContext);
  const {t} = useTranslation();

  return (
    <View
      {...getTestId('View.1b7250b7-dd11-4bcc-9b90-74696ee29f04')}
      style={{height: '100%'}}>
      {multiStepContext.values.transferOption === 'MoneyGram' ? (
        <SendMoneyToInternationalBeneficiaryProcessMoneyGram
          {...getTestId(
            'SendMoneyToInternationalBeneficiaryProcessMoneyGram.1d01e03f-825c-4ec1-8ac6-789d4eb79c97'
          )}
        />
      ) : multiStepContext.values.transferOption === 'H2H' ? (
        <SendMoneyToInternationalBeneficiaryProcessH2H
          {...getTestId(
            'SendMoneyToInternationalBeneficiaryProcessH2H.93ce8e93-e7ec-4627-91de-b4763661b938'
          )}
        />
      ) : (
        <></>
      )}
    </View>
  );
};
