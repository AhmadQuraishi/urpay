import React from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import {RadioGroup} from 'src/v2/components/organisms/radioGroup';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';

import {useSadadAmountController} from './useController';

type Props = NativeStackScreenProps<
  SadadBillsStackParamList,
  'SadadSelectAmount'
>;

const SadadSelectAmount: React.FC<Props> = () => {
  const {options, value, setValue, onPressNext} = useSadadAmountController();
  return (
    <ScreenWithScroll
      footerProps={{
        primaryButton: {
          label: {key: 'General.Next'},
          onPress: onPressNext,
        },
      }}
      headerProps={{
        headerLabel: {key: 'neoCard&Pay.SelectAm.Title'},
        subTitleLabel: {key: 'neoCard&Pay.SelectAm.Des'},
        closeIndicator: 'BOTH',
      }}>
      <RadioGroup
        withRadius
        withBorder
        value={value}
        options={options}
        onValueChange={setValue}
        showSelectionBackground
      />
    </ScreenWithScroll>
  );
};

export default SadadSelectAmount;
