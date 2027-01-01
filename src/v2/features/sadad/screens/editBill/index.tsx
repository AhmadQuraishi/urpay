import React from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import InputField from 'src/v2/components/atoms/inputField';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import Screen from 'src/v2/components/templates/screens/screen';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';

import {useEditBillController} from './useController';
import {Keyboard, TouchableWithoutFeedback, View} from 'react-native';

type Props = NativeStackScreenProps<SadadBillsStackParamList, 'SadadEditBill'>;

const SadadEditBill: React.FC<Props> = () => {
  const {isDisabled, name, loading, onChangeName, onPressEdit} =
    useEditBillController();

  return (
    <Screen
      headerProps={{
        headerLabel: {key: 'neoC&P.BillDDP.Title2'},
        closeIndicator: 'BOTH',
      }}
      footerProps={{
        primaryButton: {
          disabled: isDisabled,
          label: {key: 'General.Save'},
          onPress: onPressEdit,
          loading,
        },
      }}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={{flex: 1}}>
          <PageSpace />
          <InputField
            placeholder={{key: 'neoC&P.BillDDP.Label5'}}
            value={name}
            onTextChange={onChangeName}
            maxLength={20}
          />
        </View>
      </TouchableWithoutFeedback>
    </Screen>
  );
};

export default SadadEditBill;
