import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React, {FC} from 'react';
import ScreenWithMultiSteps from 'src/v2/components/templates/screens/screenWithMultiSteps';

import BeneficiaryContextFlow from '../context'; 
import AllBeneficiaries from '../screens/allBeneficiaries';
import {useBeneficiariesDashboardController} from './useController';
import BeneficiaryDetails from '../screens/local/details';
 import {BeneficiaryScreens, IBeneficiaryState} from '../types';
import AddBeneficiary from '../screens/local/addBeneficiary';
import EditBeneficiary from '../screens/local/editBeneficiary';
import ConfirmScreen from '../screens/local/addBeneficiary/confirmScreen';
import AddBeneficiaryOTPScreen from '../screens/local/addBeneficiary/OTP';
import AddBeneficiaryIVRScreen from '../screens/local/addBeneficiary/IVR';

import InternationalBeneficiaryDetails from '../screens/international/details';
import MtoDetails from '../screens/international/details/mto';
import AddInternationalBeneficiary from '../screens/international/addBeneficiary';
import LocalActivateIvrScreen from '../screens/local/details/activateBeneficiaryIvr';
import InternationalActivateIvrScreen from '../screens/international/details/activateBeneficiaryIvr';
import BeneficiaryFormScreen from '../components/InternationalBeneficiaryForm';
import ContactBeneficiaryDetails from '../screens/contact/details';
   
const Stack = createNativeStackNavigator();

interface IBeneficiariesDashboardProps {
  route?: any;
  onSuccess?: () => void;
  onCancel?: () => void;
  initialScreen?: BeneficiaryScreens;
  states?: IBeneficiaryState;
}

const BeneficiariesDashboard: FC<IBeneficiariesDashboardProps> = (props) => {
  const {route} = props;
  const initialData = route?.params;
  // Extract screen parameter from navigation (for nested navigation)
  const screenParam = (initialData as any)?.screen;
  const initialScreen = screenParam || props.initialScreen || BeneficiaryScreens.ALL;

  const mergedStates: IBeneficiaryState = {
    ...props.states,
    beneficiaryData: initialData || props.states?.beneficiaryData || {},
  };

  const {contextValue} = useBeneficiariesDashboardController({
    ...props,
    states: mergedStates,
    initialScreen,
  });

  return (
    <ScreenWithMultiSteps
      context={BeneficiaryContextFlow}
      states={contextValue}
      screenNames={BeneficiaryScreens}
      initialScreen={initialScreen}>
      <Stack.Screen
        name={BeneficiaryScreens.ALL}
        component={AllBeneficiaries}
        initialParams={route?.params}
      />
      <Stack.Screen
        name={BeneficiaryScreens.DETAILS}
        component={BeneficiaryDetails}
      />
      <Stack.Screen
        name={BeneficiaryScreens.EDIT}
        component={EditBeneficiary}
      />
      <Stack.Screen name={BeneficiaryScreens.ADD} component={AddBeneficiary} />
      <Stack.Screen
        name={BeneficiaryScreens.CONFIRM}
        component={ConfirmScreen}
      />
      <Stack.Screen
        name={BeneficiaryScreens.OTP}
        component={AddBeneficiaryOTPScreen}
      />
      <Stack.Screen
        name={BeneficiaryScreens.ADD_LOCAL_BENEFICIARY_IVR}
        component={AddBeneficiaryIVRScreen}
      />
      <Stack.Screen
        name={BeneficiaryScreens.ACTIVATE_IVR}
        component={LocalActivateIvrScreen}
      />
      <Stack.Screen
        name={BeneficiaryScreens.INTERNATIONAL_DETAILS}
        component={InternationalBeneficiaryDetails}
      />
      <Stack.Screen
        name={BeneficiaryScreens.INTERNATIONAL_MTO_DETAILS}
        component={MtoDetails}
      />
      <Stack.Screen
        name={BeneficiaryScreens.INTERNATIONAL_ADD}
        component={AddInternationalBeneficiary}
      />
      {/* Wallet flow uses the same component with isGlobalWalletFlow param */}
      <Stack.Screen
        name={BeneficiaryScreens.INTERNATIONAL_ADD_GLOBAL_WALLET}
        component={AddInternationalBeneficiary}
      />
      <Stack.Screen
        name={BeneficiaryScreens.INTERNATIONAL_EDIT}
        component={BeneficiaryFormScreen}
      />
      <Stack.Screen
        name={BeneficiaryScreens.INTERNATIONAL_ACTIVATE_IVR}
        component={InternationalActivateIvrScreen}
      />
      <Stack.Screen
        name={BeneficiaryScreens.CONTACT_DETAILS}
        component={ContactBeneficiaryDetails}
      />
    </ScreenWithMultiSteps>
  );
};

BeneficiariesDashboard.displayName = 'BeneficiariesDashboard';

export default BeneficiariesDashboard;
