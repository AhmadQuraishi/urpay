// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {EnterAmount} from './enterAmount';
import {Result} from './result';
import {View} from 'react-native';
import {TransferOptions} from './transferOptions';
import {useNavigation} from '@react-navigation/core';
import {useDispatch} from 'react-redux';
import {MultiStepFlow} from '../../../../components/MultiStepFlow/multiStepFlow';
import SelectCountry from './selectCountry';
import DeliveryOption from './deliveryOption';
import Currency from './currency';
import {useTheme} from 'src/Theme/useTheme';

export type SendMoneyToInternationalBeneficiaryPriceEstimatorContextType = {
  values: {},
  setFormValues(data: any): void,
  setActiveStep(step: number): void,
};

export const PriceEstimator = (props: Props): React.Node => {
  const [state, setState] = React.useState({
    activeStep: 0,
  });
  const [calculationData, setCalculationData] = React.useState(null);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const close = () => {
    navigation.goBack();
  };

  const setValues = (newValues: Object) => {
    setState({...state, ...newValues});
  };

  const {AppStylesV2} = useTheme();
  return (
    <View {...getTestId('View.bfe2eb37-a9a9-4e75-94d7-3e9216a4310e')}>
      <MultiStepFlow
        {...getTestId('MultiStepFlow.af74e775-ecd6-433f-a3fb-6f6cf4a912ba')}
        unmountComp={false}
        keepComponentIndex={[0]}
        activeStep={state.activeStep}
        style={{backgroundColor: AppStylesV2.background_default}}
        states={{
          state: state,
          calculationData: calculationData,
          setCalculationData: setCalculationData,
          close: close,
          setValues: setValues,
        }}>
        <SelectCountry
          {...getTestId('SelectCountry.08a8eea4-4508-45a0-b594-dbe634d47ced')}
        />
        <DeliveryOption
          {...getTestId('DeliveryOption.8f4cd77e-3b4e-4423-b34a-381c77eb11c7')}
        />
        <Currency
          {...getTestId('Currency.df825104-5f38-483f-b017-fd1a9124caeb')}
        />
        <EnterAmount
          {...getTestId('EnterAmount.5eac66f4-acf6-4b75-a3c7-ac89679b4eb4')}
        />
        <TransferOptions
          {...getTestId('TransferOptions.226fac11-b417-4921-ac94-e17e24df3d0e')}
        />
        <Result {...getTestId('Result.56c60a91-c413-4569-895c-4705fed43d64')} />
      </MultiStepFlow>
    </View>
  );
};
