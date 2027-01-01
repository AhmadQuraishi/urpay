import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import RegistrationThroughParent from '../index';

const Stack = createStackNavigator();

/**
 * Stack wrapper for the v2 registration-through-parent flow.
 *
 * SCAFFOLD / NOT YET WIRED:
 * This flow is not registered in `src/v2/routes/routes.public.js` yet — that file
 * still imports the legacy component from
 * `src/features/authentication/auth.registration.throughParent`.
 *
 * To finish the migration:
 *  1. Import `RegistrationThroughParent` (this feature) in routes.public.js.
 *  2. Uncomment the REGISTRATION_THROUGH_PARENT Stack.Screen in
 *     `src/v2/features/verification/screens/multiStepVerifications/index.tsx`
 *     and point it at this component.
 */
export const RegistrationThroughParentRoutes = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen
      name={PrivateRoutes.AUTHENTICATION.REGISTRATION_THROUGH_PARENT}
      component={RegistrationThroughParent}
    />
  </Stack.Navigator>
);
