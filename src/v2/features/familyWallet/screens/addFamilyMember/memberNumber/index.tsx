import React from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import InputField from 'src/v2/components/atoms/inputField';
import ContactListSheet from 'src/v2/components/templates/sheets/contactListSheet';

const MemberNumber = () => {
  const {
    inputData,
    onTextChange,
    buttonEnabled,
    contactsRef,
    onContactSelect,
    onIconPress,
    navToMemberBD
  } = useController();

  const viewStyle = useStyle(styles);

  return (
    <ScreenWithScroll
      headerProps={{
        closeIndicator: 'BOTH',
        headerLabel: {key: 'neopFamilyWallet.Mobile.Header'},
        stepsProps: {
          currentStep: 2,
          steps: 3,
        },
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'Next.Button'},
          onPress: navToMemberBD,
          disabled: !buttonEnabled,
        },
      }}>
      <InputField
        keyboardType="numeric"
        placeholder={{key: 'LoginReg.Registration.Label1'}}
        returnKeyType="done"
        style={viewStyle.inputField}
        value={inputData}
        maxLength={10}
        onTextChange={onTextChange}
        endIconName="profileUser"
        onEndIconPress={onIconPress}
      />

      <ContactListSheet ref={contactsRef} onContactSelect={onContactSelect} />
    </ScreenWithScroll>
  );
};

export default React.memo(MemberNumber);
