
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';

import Button from '../../components/ButtonV2';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import LabelValue from '../../components/LabelValue/labelValue';
import {ConfirmSlider} from '../../components/ConfirmSlider';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import type {SendMoneyToInternationalBeneficiaryCreateNewContextType} from './sendMoneyToInternationalBeneficiaryCreateNew';

import {Util} from 'urpay/utils';

type Props = {};
export const SendMoneyToInternationalBeneficiaryCreateNewConfirmation = (
  props: Props,
): React.Node => {
  const {t} = useTranslation();
  const multiStepContext: SendMoneyToInternationalBeneficiaryCreateNewContextType =
    React.useContext(MultiStepFlowContext);

  const onEdit = () => {
    multiStepContext.setFormValues({
      details: [],
    });
    multiStepContext.setActiveStep(0);
  };

  const onConfirm = async () => {
    multiStepContext.setActiveStep(4);
  };

  return (
    <View

{...getTestId('View.a9c7547c-2f29-4e75-b989-b5ce90a7c3f4')}
      style={{
        height: Util.Functions.GetDeviceDimensions().height - 200,
        justifyContent: 'space-between',
        paddingHorizontal: 30,
        paddingBottom: 30,
      }}>
      <View
{...getTestId('View.d966a6d8-5afd-414c-b862-16ad8da66558')}
>
        <LabelValue data={multiStepContext.values?.details} />
      </View>
      <View style={{marginTop: 20}}>
        <ConfirmSlider

{...getTestId('ConfirmSlider.e95bf796-5efe-42fb-a3c1-fc4cfb768489')}
          onConfirm={onConfirm}
          placeholder={t('moneyGram.confirm')}
        />
        <PageSpace
{...getTestId('PageSpace.ac388c0c-68e6-4639-a8bd-bd98d4dc11c8')}
 />
        <Button label={t('general.edit')} action={onEdit} type={'tertiary'} />
      </View>
    </View>
  );
};
