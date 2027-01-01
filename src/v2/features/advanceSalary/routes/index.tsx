import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {PrivateRoutes as PRV_Routes} from '../../../routes/RoutesList';

import AdvanceSalaryRequest from 'src/v2/features/advanceSalary/screens/requests';
import AdvanceSalaryConfirmation from 'src/v2/features/advanceSalary/screens/confirmation';
import WaitingView from 'src/v2/features/advanceSalary/screens/waitingView';
import ContractDetails from 'src/v2/features/advanceSalary/screens/contracts';
import AdvanceSalarySuccess from 'src/v2/features/advanceSalary/screens/success';
import AdvanceSalaryDashboard from 'src/v2/features/advanceSalary/screens/dashboard';
import AdvanceSalaryOnBoarding from 'src/v2/features/advanceSalary/screens/onboarding';
import AdvanceSalaryViewContract from 'src/v2/features/advanceSalary/screens/viewContract';
import AdvanceSalaryInformation from 'src/v2/features/advanceSalary/screens/information';
import AdvanceSalaryIVR from 'src/v2/features/advanceSalary/screens/ivr';

const Stack = createNativeStackNavigator();

export const AdvanceSalaryRoutes = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName={PRV_Routes.ADVANCE_SALARY.DASHBOARD}>
      <Stack.Screen
        name={PRV_Routes.ADVANCE_SALARY.DASHBOARD}
        component={AdvanceSalaryDashboard}
      />
      <Stack.Screen
        name={PRV_Routes.ADVANCE_SALARY.ONBOARDING}
        component={AdvanceSalaryOnBoarding}
      />
      <Stack.Screen
        name={PRV_Routes.ADVANCE_SALARY.INFORMATION}
        component={AdvanceSalaryInformation}
      />
      <Stack.Screen
        name={PRV_Routes.ADVANCE_SALARY.REQUESTS}
        component={AdvanceSalaryRequest}
      />
      <Stack.Screen
        name={PRV_Routes.ADVANCE_SALARY.CONFIRMATION}
        component={AdvanceSalaryConfirmation}
      />
      <Stack.Screen
        name={PRV_Routes.ADVANCE_SALARY.WAITING}
        component={WaitingView}
      />
      <Stack.Screen
        name={PRV_Routes.ADVANCE_SALARY.IVR}
        component={AdvanceSalaryIVR}
      />
      <Stack.Screen
        name={PRV_Routes.ADVANCE_SALARY.CONTRACTS}
        component={ContractDetails}
      />
      <Stack.Screen
        name={PRV_Routes.ADVANCE_SALARY.SUCCESS}
        component={AdvanceSalarySuccess}
      />
      <Stack.Screen
        name={PRV_Routes.ADVANCE_SALARY.VIEW_CONTRACT}
        component={AdvanceSalaryViewContract}
      />
    </Stack.Navigator>
  );
};

export default AdvanceSalaryRoutes;
