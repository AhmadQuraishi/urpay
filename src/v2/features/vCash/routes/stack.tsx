import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import Dashboard from '../screens/dashboard';
import Rules from '../screens/rules';
import ProgressDetails from '../screens/progressDetails';
import VCashOverviewProvider from '../components/vCashOverviewProvider';
import type { VCashStackParamList } from './types';

const Stack = createStackNavigator<VCashStackParamList>();

export const VCashRoutes = () => (
  <VCashOverviewProvider>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name={PrivateRoutes.V_CASH.DASHBOARD}
        component={Dashboard}
      />
      <Stack.Screen name={PrivateRoutes.V_CASH.RULES} component={Rules} />
      <Stack.Screen
        name={PrivateRoutes.V_CASH.PROGRESS_DETAILS}
        component={ProgressDetails}
      />
    </Stack.Navigator>
  </VCashOverviewProvider>
);
