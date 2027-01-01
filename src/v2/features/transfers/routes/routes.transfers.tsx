import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import TransfersDashboard from '../screens/transfersDashboard';

const Stack = createNativeStackNavigator();

export const TransfersRoutes = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      headerMode={'none'}
      initialRouteName={PRV_Routes.TRANSFERS.TRANSFERS_DASHBOARD}>
      <Stack.Screen
        name={PRV_Routes.TRANSFERS.TRANSFERS_DASHBOARD}
        component={TransfersDashboard}
      />
    </Stack.Navigator>
  );
};
