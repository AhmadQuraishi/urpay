import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ScreenWithMultiSteps from 'src/v2/components/templates/screens/screenWithMultiSteps';
import NafathVerification from '../nafathVerification';
import {
  IMultiStepVerificationProps,
  VerificationScreenNames,
  IVerificationStates,
} from 'src/v2/features/verification/types';
import useController from './useController';
import {VerificationContext} from 'src/v2/features/verification/context';
import kycForm from 'src/v2/features/kycForm';
import {MainVerification} from 'src/v2/features/verification';

const Stack = createNativeStackNavigator();

const MultiStepVerifications: React.FC<IMultiStepVerificationProps> = (
  props
) => {
  const {states, isKidAccount} = useController();

  return (
    <ScreenWithMultiSteps<VerificationScreenNames, IVerificationStates>
      states={states}
      screenNames={VerificationScreenNames}
      initialScreen={VerificationScreenNames.MAIN_VERIFICATION}
      context={VerificationContext}>
      <Stack.Screen
        name={VerificationScreenNames.MAIN_VERIFICATION}
        component={MainVerification}
        options={{headerShown: false}}
      />
      {/* {isKidAccount ? (
        <Stack.Screen
          name={VerificationScreenNames.KID_PROFILE_KYC} we nee make it the same name VerificationScreenNames.MULTI_STEP_KYC because we work with names now
          component={KidProfileKYC}
          options={{headerShown: false}}
        />
      ) : ( */}
      <Stack.Screen
        name={VerificationScreenNames.MULTI_STEP_KYC}
        component={kycForm}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name={VerificationScreenNames.NAFATH_VERIFICATION}
        component={NafathVerification}
        options={{headerShown: false}}
      />
      {/* <Stack.Screen
        name={VerificationScreenNames.REGISTRATION_THROUGH_PARENT}
        component={RegistrationThroughParentVerification}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={VerificationScreenNames.TAHAQOQ_VERIFICATION}
        component={TahaqoqVerification}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={VerificationScreenNames.AUTH_ENABLE_NOTIFICATIONS}
        component={Auth_EnableNotifications}
        options={{headerShown: false}}
      /> */}
    </ScreenWithMultiSteps>
  );
};

export default MultiStepVerifications;
