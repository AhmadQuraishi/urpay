import {PrivateRoutes as PRV_Routes} from '../../../routes/RoutesList';
import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import TransactionsDetails from '../screens/transactionsDetails';
import TransactionsList from '../screens/transactionsList';
import {
  MoneygramResolve,
  TransfastResolve,
  MoneygramAmend,
  MoneygramCancel,
  TransfastAmend,
  TransfastCancel,
  TransactionsQattaGroups,
} from '../screens';

const Stack = createNativeStackNavigator();

export const TransactionsRoutes = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      headerMode={'none'}>
      <Stack.Screen
        name={PRV_Routes.DASHBOARD.TRANSACTIONS_LIST}
        component={TransactionsList}
      />
      <Stack.Screen
        name={PRV_Routes.TRANSACTIONS.TRANSACTIONS_DETAILS}
        component={TransactionsDetails}
      />
      <Stack.Screen
        name={PRV_Routes.TRANSACTIONS.QATTA_GROUPS}
        component={TransactionsQattaGroups}
      />
      <Stack.Screen name={'mgResolve'} component={MoneygramResolve} />
      <Stack.Screen
        name={PRV_Routes.REMITTANCE.TRANSFAST_MANUAL_RESOLVE}
        component={TransfastResolve}
      />
      <Stack.Screen
        name={PRV_Routes.DASHBOARD.MONEYGRAM_AMEND}
        component={MoneygramAmend}
      />
      <Stack.Screen
        name={PRV_Routes.DASHBOARD.MONEYGRAM_CANCEL}
        component={MoneygramCancel}
      />
      <Stack.Screen
        name={PRV_Routes.REMITTANCE.AMEND_TRANSFAST}
        component={TransfastAmend}
      />
      <Stack.Screen
        name={PRV_Routes.REMITTANCE.CANCEL_TRANSFAST}
        component={TransfastCancel}
      />
    </Stack.Navigator>
  );
};
