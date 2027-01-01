//@flow

import getTestId from 'urpay/utils/getTestId';
import type {Node} from 'react';

import {FamilyRequestList} from '.';
import {PrivateRoutes} from '../../routes/RoutesList';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import FamilyRequestDetail from './screens/RequestDetails';
import {FamilyWalletLinking} from './screens/WalletLinking';
import {useTranslation} from 'react-i18next';
import AppContext from 'urpay/utils/AppContext';

const StackNavigation = createNativeStackNavigator();

export const FamilyRequestRoutes = (): Node => {
  const {t} = useTranslation();
  AppContext.put('t', t);

  return (
    <StackNavigation.Navigator
      {...getTestId(
        'StackNavigation.Navigator.1464a059-cf0b-45c4-9fc8-a4b5bb430a99'
      )}
      headerMode="none"
      initialRouteName={PrivateRoutes.FAMILY_REQUEST.FAMILY_REQUEST_LIST}
      screenOptions={{headerShown: false}}>
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.49095345-ca4e-45fd-8395-6da77cc888d0'
        )}
        name={PrivateRoutes.FAMILY_REQUEST.FAMILY_REQUEST_LIST}
        component={FamilyRequestList}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.06c31d53-adbc-4b64-a517-72c3577bfddd'
        )}
        name={PrivateRoutes.FAMILY_REQUEST.FAMILY_REQUEST_DETAILS}
        component={FamilyRequestDetail}
      />
      <StackNavigation.Screen
        {...getTestId(
          'StackNavigation.Screen.4cbf45a3-d888-49ac-a51f-160edb9a21e6'
        )}
        name={PrivateRoutes.FAMILY_REQUEST.FAMILY_WALLET_LINKING}
        component={FamilyWalletLinking}
      />
    </StackNavigation.Navigator>
  );
};
