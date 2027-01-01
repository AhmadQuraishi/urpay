import React from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import InputField from 'src/v2/components/atoms/inputField';

const MemberId = () => {
  const {inputData, validation, buttonEnabled, onTextChange} = useController();

  const viewStyle = useStyle(styles);

  return (
    <ScreenWithScroll
      headerProps={{
        closeIndicator: 'BOTH',
        headerLabel: {key: 'neopFamilyWallet.IDNum.Header'},
        stepsProps: {
          currentStep: 1,
          steps: 3,
        },
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'Next.Button'},
          onPress: validation,
          disabled: !buttonEnabled,
        },
      }}>
      <InputField
        keyboardType="numeric"
        placeholder={{key: 'LoginReg.Registration.Label2'}}
        returnKeyType="done"
        style={viewStyle.inputField}
        value={inputData}
        maxLength={10}
        onTextChange={onTextChange}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(MemberId);
