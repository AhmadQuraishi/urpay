/**
 * International Add Beneficiary - Main Entry Point
 *
 * This screen orchestrates the international beneficiary creation flow
 * using the business module and Firebase JSON configurations.
 */

import React from 'react';
import ScreenWithMultiSteps from 'src/v2/components/templates/screens/screenWithMultiSteps';
import BeneficiaryContextFlow from '../../../context';
import {BeneficiaryScreens} from '../../../types';
import {useController} from './useController';

// Import screens - using Stack.Screen components
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import CountryScreen from './country';
import TransferDetailsScreen from './transferDetails';
import GlobalWalletsScreen from './globalWallets';
import BeneficiaryFormScreen from '../../../components/InternationalBeneficiaryForm';
import ConfirmationScreen from './confirmation';
import OTPScreen from './otp';
import IVRScreen from './ivr';
import TermsScreen from './terms';

const Stack = createNativeStackNavigator();

const AddInternationalBeneficiary: React.FC = () => {
  const {contextValue, initialScreen} = useController();

  return (
    <ScreenWithMultiSteps
      context={BeneficiaryContextFlow}
      states={contextValue}
      screenNames={BeneficiaryScreens}
      initialScreen={initialScreen}>
      <Stack.Screen
        name={BeneficiaryScreens.INTERNATIONAL_ADD_GLOBAL_WALLET}
        component={GlobalWalletsScreen}
      />
      <Stack.Screen
        name={BeneficiaryScreens.INTERNATIONAL_ADD_COUNTRY}
        component={CountryScreen}
      />
      <Stack.Screen
        name={BeneficiaryScreens.INTERNATIONAL_ADD_TRANSFER_DETAILS}
        component={TransferDetailsScreen}
      />
      <Stack.Screen
        name={BeneficiaryScreens.INTERNATIONAL_ADD_DETAILS}
        component={BeneficiaryFormScreen}
      />
      <Stack.Screen
        name={BeneficiaryScreens.INTERNATIONAL_CONFIRM}
        component={ConfirmationScreen}
      />
      <Stack.Screen
        name={BeneficiaryScreens.INTERNATIONAL_OTP}
        component={OTPScreen}
      />
      <Stack.Screen
        name={BeneficiaryScreens.INTERNATIONAL_IVR}
        component={IVRScreen}
      />
      <Stack.Screen
        name={BeneficiaryScreens.INTERNATIONAL_TERMS}
        component={TermsScreen}
      />
    </ScreenWithMultiSteps>
  );
};

export default React.memo(AddInternationalBeneficiary);
