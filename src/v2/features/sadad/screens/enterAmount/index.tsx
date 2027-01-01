import React from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import Text from 'src/v2/components/atoms/text';
import ScreenWithEnterAmount from 'src/v2/components/templates/screens/screenWithEnterAmount';
import {VALIDATION_MODE, LABEL_TYPE} from 'src/v2/components/templates/screens/screenWithEnterAmount/constants';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';

import {useTheme} from 'src/Theme/useTheme';

import {useSadadAmountController} from './useController';

type Props = NativeStackScreenProps<
  SadadBillsStackParamList,
  'SadadEnterAmount'
>;

const SadadEnterAmount: React.FC<Props> = () => {
  const {AppStylesV2} = useTheme();
  const {hint, initialValue, suggestedAmounts, onPressNext} =
    useSadadAmountController();
  return (
    <ScreenWithEnterAmount
      validationMode={VALIDATION_MODE.TRANSFER}
      headerProps={{
        headerLabel: {key: 'neoC&P.BillFull.Title1'},
        closeIndicator: 'BOTH',
      }}
      initialAmount={initialValue}
      isDecimal
      suggestedAmounts={suggestedAmounts}
      maxValue={99999}
      consumptionType="OUTGOING"
      currencies={['SAR']}
      lableType={LABEL_TYPE.BALANCE}
      onSubmit={onPressNext}>
      <Text
        align={'center'}
        label={hint}
        textSize="S"
        color={AppStylesV2.content_paragraph}
      />
    </ScreenWithEnterAmount>
  );
};

export default SadadEnterAmount;
