// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import _ from 'lodash';

import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import LabelValue from '../../components/LabelValue/labelValue';
import {ConfirmSlider} from '../../components/ConfirmSlider';
import {SendMoneyToLocalBeneficiaryCreateNewNewContextType} from './sendMoneyToLocalBeneficiaryCreateNew';
import CardsTitle from '../../components/CardsTitle/CardsTitle';

type Props = {};
export const SendMoneyToLocalBeneficiaryCreateNewConfirmation = (
  props: Props
): React.Node => {
  const {t} = useTranslation();
  const multiStepContext: SendMoneyToLocalBeneficiaryCreateNewNewContextType =
    React.useContext(MultiStepFlowContext);

  const onConfirm = async () => {
    multiStepContext.setActiveStep(2);
  };

  return (
    <View
      {...getTestId('View.9abcbaf1-89ab-4482-b747-2d28d47d953a')}
      style={{paddingHorizontal: 15}}>
      <CardsTitle
        {...getTestId('CardsTitle.3ad63853-dfe7-47ad-9449-ee6099fc4439')}
        title={t('beneficiaries.confirmation')}
        message={t('beneficiaries.messages.38')}
      />
      <View
        {...getTestId('View.64e512d4-87de-4ba5-8bbd-e9dc3689ecb4')}
        style={{marginBottom: 20}}>
        <LabelValue data={multiStepContext.values.details} column={true} />
      </View>
      <ConfirmSlider
        {...getTestId('ConfirmSlider.5697e106-94fb-45ff-b5ce-68271099d316')}
        onConfirm={onConfirm}
        placeholder={t('moneyGram.confirm')}
      />
    </View>
  );
};
