import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ScreenWithMultiSteps from 'src/v2/components/templates/screens/screenWithMultiSteps';
import MainVerification from '../mainVerification';
import NafathVerification from '../nafathVerification';
import {
  IMultiStepVerificationProps,
  VerificationScreenNames,
  IVerificationStates,
} from '../../types';
import {useController} from './useController';
import {VerificationContext} from '../../context';
import kycForm from 'src/v2/features/kycForm';

const Stack = createNativeStackNavigator();

const MultiStepVerifications: React.FC<IMultiStepVerificationProps> = (
  props
) => {
  const {verificationStates, isKidAccount} = useController(props);

  return (
    <ScreenWithMultiSteps<VerificationScreenNames, IVerificationStates>
      states={verificationStates}
      screenNames={VerificationScreenNames}
      initialScreen={VerificationScreenNames.MAIN_VERIFICATION}
      context={VerificationContext}>
      <Stack.Screen
        name={VerificationScreenNames.MAIN_VERIFICATION}
        component={MainVerification}
        options={{headerShown: false, gestureEnabled: false}}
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
        options={{headerShown: false, gestureEnabled: false}}
      />

      <Stack.Screen
        name={VerificationScreenNames.NAFATH_VERIFICATION}
        component={NafathVerification}
        options={{headerShown: false, gestureEnabled: false}}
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
