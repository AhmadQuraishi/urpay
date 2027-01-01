import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {MoneyRequestProvider} from '../context';

// Screen imports
import DashboardScreen from '../screens/dashboard';
import ContactSelectionScreen from '../screens/contactSelection';
import EnterAmountScreen from '../screens/enterAmount';
import RequestDetailsScreen from '../screens/requestDetails';
import NotesScreen from '../screens/notes';
import ConfirmationScreen from '../screens/confirmation';
import OTPScreen from '../screens/otp';
import SuccessScreen from '../screens/success';
import UnsavedNumberScreen from '../screens/unsavedNumber';
import EnterNameScreen from '../screens/enterName';
import RequestViewerScreen from '../screens/requestViewer';
import QRCodeScreen from '../screens/qrCode';
import { useRoute } from '@react-navigation/core';

const Stack = createNativeStackNavigator();

export const MoneyRequestRoutes = () => {
  const route = useRoute();
  const isFamilyFlow = (route?.params as any)?.flowType === 'family';
  return (
    <MoneyRequestProvider>
      <Stack.Navigator
        initialRouteName={
          isFamilyFlow
            ? PRV_Routes.MONEY_REQUEST.ENTER_AMOUNT
            : PRV_Routes.MONEY_REQUEST.DASHBOARD_HOME
        }
        screenOptions={{
          headerShown: false,
          gestureEnabled: false,
        }}>
        <Stack.Screen
          name={PRV_Routes.MONEY_REQUEST.DASHBOARD_HOME}
          component={DashboardScreen}
          initialParams={route?.params}
        />
        <Stack.Screen
          name={PRV_Routes.MONEY_REQUEST.CONTACT_SELECTION}
          component={ContactSelectionScreen}
        />
        <Stack.Screen
          name={PRV_Routes.MONEY_REQUEST.UNSAVED_NUMBER}
          component={UnsavedNumberScreen}
        />
        <Stack.Screen
          name={PRV_Routes.MONEY_REQUEST.ENTER_NAME}
          component={EnterNameScreen}
        />
        <Stack.Screen
          name={PRV_Routes.MONEY_REQUEST.ENTER_AMOUNT}
          component={EnterAmountScreen}
          initialParams={route?.params}
        />
        <Stack.Screen
          name={PRV_Routes.MONEY_REQUEST.REQUEST_DETAILS}
          component={RequestDetailsScreen}
        />
        <Stack.Screen
          name={PRV_Routes.MONEY_REQUEST.NOTES}
          component={NotesScreen}
        />
        <Stack.Screen
          name={PRV_Routes.MONEY_REQUEST.CONFIRMATION}
          component={ConfirmationScreen}
        />
        <Stack.Screen
          name={PRV_Routes.MONEY_REQUEST.OTP}
          component={OTPScreen}
        />
        <Stack.Screen
          name={PRV_Routes.MONEY_REQUEST.SUCCESS}
          component={SuccessScreen}
        />
        <Stack.Screen
          name={PRV_Routes.MONEY_REQUEST.REQUEST_VIEWER}
          component={RequestViewerScreen}
        />
        <Stack.Screen
          name={PRV_Routes.MONEY_REQUEST.QR_CODE}
          component={QRCodeScreen}
        />
      </Stack.Navigator>
    </MoneyRequestProvider>
  );
};
