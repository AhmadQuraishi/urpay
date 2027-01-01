import React, {useContext} from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import ScreenWithMultiSteps from 'src/v2/components/templates/screens/screenWithMultiSteps';
import {KidKYC} from 'src/components/KidKYC';
import VerifyChild from './verifyChild';
import useController from './controller';
import {WalletLinkingFlowContext, WalletLinkingScreens} from './context';

const Stack = createStackNavigator();

const ChildKyc = () => {
  const ctx = useContext(WalletLinkingFlowContext);
  return (
    <KidKYC
      onSubmit={ctx?.states?.onUpdateFamilyMemberKYC as any}
      onPressBack={ctx?.states?.prevStep}
      source="P"
    />
  );
};

const FamilyWalletLinking = () => {
  const states = useController();

  return (
    <ScreenWithMultiSteps
      states={states}
      initialScreen={WalletLinkingScreens.VERIFY_CHILD}
      screenNames={WalletLinkingScreens}
      context={WalletLinkingFlowContext}>
      <Stack.Screen
        name={WalletLinkingScreens.VERIFY_CHILD}
        component={VerifyChild}
      />
      <Stack.Screen
        name={WalletLinkingScreens.CHILD_KYC}
        component={ChildKyc}
      />
    </ScreenWithMultiSteps>
  );
};

export default React.memo(FamilyWalletLinking);
