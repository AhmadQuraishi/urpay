import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import SadadMOICategories from 'src/v2/features/sadadMOI/screens/categories';
import SadadMOIConfirmation from 'src/v2/features/sadadMOI/screens/confirmation';
import SadadMOIForm from 'src/v2/features/sadadMOI/screens/form';
import SadadMOIModes from 'src/v2/features/sadadMOI/screens/modes';
import SadadMOIOtp from 'src/v2/features/sadadMOI/screens/OTP';
import SadadMOIServices from 'src/v2/features/sadadMOI/screens/services';
import SadadMOISuccess from 'src/v2/features/sadadMOI/screens/success';
import SadadMOIViolations from 'src/v2/features/sadadMOI/screens/violations';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import {MOIStackParamList} from './types';

const Stack = createNativeStackNavigator<MOIStackParamList>();

export const MOIRoutes = () => {
  return (
    <Stack.Navigator
      initialRouteName={PrivateRoutes.SADAD_MOI.MODES}
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen
        name={PrivateRoutes.SADAD_MOI.MODES}
        component={SadadMOIModes}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD_MOI.CATEGORIES}
        component={SadadMOICategories}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD_MOI.SERVICES}
        component={SadadMOIServices}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD_MOI.FORM}
        component={SadadMOIForm}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD_MOI.VIOLATIONS}
        component={SadadMOIViolations}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD_MOI.CONFIRMATION}
        component={SadadMOIConfirmation}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD_MOI.OTP}
        component={SadadMOIOtp}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD_MOI.SUCCESS}
        component={SadadMOISuccess}
        options={{gestureEnabled: false}}
      />
    </Stack.Navigator>
  );
};
