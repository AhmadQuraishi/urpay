//@flow

import type {Node} from 'react';

import {EmkanDashboard} from '.';
import {PrivateRoutes} from '../../routes/RoutesList';
import {EmkanApplicationFlow} from './EmkanApplicationFlow';
import {EmkanOnboarding} from './EmkanOnboarding';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';

const StackNavigation = createNativeStackNavigator();

export const EmkanRoutes = (): Node => {
  return (
    <StackNavigation.Navigator
      headerMode="none"
      screenOptions={{headerShown: false}}>
      <StackNavigation.Screen
        name={PrivateRoutes.EMKAN.EMKAN_ONBOARDING}
        component={EmkanOnboarding}
      />
      <StackNavigation.Screen
        name={PrivateRoutes.EMKAN.EMKAN_APPLICATION_FLOW}
        component={EmkanApplicationFlow}
      />
      <StackNavigation.Screen
        name={PrivateRoutes.EMKAN.EMKAN_DASHBOARD}
        component={EmkanDashboard}
      />
    </StackNavigation.Navigator>
  );
};
