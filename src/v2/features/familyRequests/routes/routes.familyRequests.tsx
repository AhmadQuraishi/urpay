import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import FamilyRequestList from '../screens/familyRequestList';
import FamilyRequestDetail from '../screens/requestDetails';
import FamilyWalletLinking from '../screens/walletLinking';

const Stack = createStackNavigator();

export const FamilyRequestsRoutes = () => {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={PrivateRoutes.FAMILY_REQUESTS_V2.LIST}>
      <Stack.Screen
        name={PrivateRoutes.FAMILY_REQUESTS_V2.LIST}
        component={FamilyRequestList}
      />
      <Stack.Screen
        name={PrivateRoutes.FAMILY_REQUESTS_V2.DETAILS}
        component={FamilyRequestDetail}
      />
      <Stack.Screen
        name={PrivateRoutes.FAMILY_REQUESTS_V2.WALLET_LINKING}
        component={FamilyWalletLinking}
      />
    </Stack.Navigator>
  );
};

export default FamilyRequestsRoutes;
