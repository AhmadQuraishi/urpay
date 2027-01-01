// @flow
import React from 'react';
import type {Node} from 'react';
import {QATTA_ROUTES} from '../constants';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  QattaDashboardScreen,
  GroupDetailsScreen,
  GroupsHistoryScreen,
  QattaHistoryScreen,
} from '../screens';

const StackNavigation = createNativeStackNavigator();

export const QattaRoutes = (): Node => {
  return (
    <StackNavigation.Navigator
      headerMode="none"
      initialRouteName={QATTA_ROUTES.QATTA_DASHBOARD}
      screenOptions={{headerShown: false}}>
      <StackNavigation.Screen
        name={QATTA_ROUTES.QATTA_DASHBOARD}
        component={QattaDashboardScreen}
      />
      <StackNavigation.Screen
        name={QATTA_ROUTES.GROUP_DETAILS}
        component={GroupDetailsScreen}
      />
      <StackNavigation.Screen
        name={QATTA_ROUTES.GROPUPS_HISTORY}
        component={GroupsHistoryScreen}
      />
      <StackNavigation.Screen
        name={QATTA_ROUTES.QATTA_HISTROY}
        component={QattaHistoryScreen}
      />
    </StackNavigation.Navigator>
  );
};
