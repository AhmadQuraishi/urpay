import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import { PrivateRoutes as PRV_Routes } from '../../../routes/RoutesList';
import SelectCardScreen from 'src/v2/features/topUp/features/cards/screens/selectCard';
import ManageCardScreen from 'src/v2/features/topUp/features/cards/screens/manageCard';

import MokafaaPointsAmount from 'src/v2/features/topUp/features/mokafaaPoints/screens/enterAmount';

import AutoTopupHowItWorks from 'src/v2/features/topUp/features/moneySettings/screens/autoTopup/howItWorks';

import AutoTopupCVV from 'src/v2/features/topUp/features/moneySettings/screens/autoTopup/cvv';
import TopUpLanding from 'src/v2/features/topUp/screens/landing';
import TopUpEnterAmount from 'src/v2/features/topUp/features/cards/screens/enterAmount';
import { TopupContextProvider } from 'src/v2/features/topUp/context/topupContext';
import TopUpSuccess from 'src/v2/features/topUp/screens/success';
import MokafaaPointsConfirmation from 'src/v2/features/topUp/features/mokafaaPoints/screens/confirmation';
import MokafaaPointsOTP from 'src/v2/features/topUp/features/mokafaaPoints/screens/otp';
import ScanNewCard from 'src/v2/features/topUp/features/cards/screens/scanCard';
import EnterDetailsManually from 'src/v2/features/topUp/features/cards/screens/enterDetailsManually';
import EnterCVV from 'src/v2/features/topUp/features/cards/screens/enterCVV';
import BankVerification from 'src/v2/features/topUp/features/cards/screens/bankVerification';
import SettingsLanding from 'src/v2/features/topUp/features/moneySettings/screens/landing';
import BalanceLimit from 'src/v2/features/topUp/features/moneySettings/screens/autoTopup/balanceLimit';
import TopupAmount from 'src/v2/features/topUp/features/moneySettings/screens/autoTopup/topupAmount';
import AutoTopupConfirmation from 'src/v2/features/topUp/features/moneySettings/screens/autoTopup/confirmation';
import AutoTopupSuccess from 'src/v2/features/topUp/features/moneySettings/screens/autoTopup/success';
import AutoTopupSettings from 'src/v2/features/topUp/features/moneySettings/screens/autoTopup/settings';
import LowBalanceBalanceLimit from 'src/v2/features/topUp/features/moneySettings/screens/lowBalanceAlert/balanceLimit';
import LowBalanceAlertSettings from 'src/v2/features/topUp/features/moneySettings/screens/lowBalanceAlert/settings';
import ApplePayEnterAmount from 'src/v2/features/topUp/features/applePay/screens/enterAmount';
const Stack = createStackNavigator();

export const TopupRoutes = () => {
  return (
    <TopupContextProvider>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={PRV_Routes.TOPUP.TOPUP_LANDING}>
        <Stack.Screen name={PRV_Routes.TOPUP.TOPUP_LANDING} component={TopUpLanding} />
        <Stack.Screen
          name={PRV_Routes.TOPUP.ENTER_AMOUNT}
          component={TopUpEnterAmount}
        />
        <Stack.Screen
          name={PRV_Routes.TOPUP.TOPUP_APPLE_PAY}
          component={ApplePayEnterAmount}
        />
        <Stack.Screen
          name={PRV_Routes.TOPUP.SELECT_CARD}
          component={SelectCardScreen}
        />
        <Stack.Screen
          name={PRV_Routes.TOPUP.MANAGE_CARD}
          component={ManageCardScreen}
        />
        <Stack.Screen
          name={PRV_Routes.TOPUP.SCAN_CARD}
          component={ScanNewCard}
        />
        <Stack.Screen
          name={PRV_Routes.TOPUP.ADD_NEW_CARD}
          component={EnterDetailsManually}
        />
        <Stack.Screen
          name={PRV_Routes.TOPUP.ENTER_CVV}
          component={EnterCVV}
        />
        <Stack.Screen
          name={PRV_Routes.TOPUP.LOYALTY.AMOUNT}
          component={MokafaaPointsAmount}
        />
        <Stack.Screen
          name={PRV_Routes.TOPUP.BANK_VERIFICATION}
          component={BankVerification}
        />
        <Stack.Screen
          name={PRV_Routes.TOPUP.LOYALTY.CONFIRMATION}
          component={MokafaaPointsConfirmation}
        />
        <Stack.Screen
          name={PRV_Routes.TOPUP.LOYALTY.OTP}
          component={MokafaaPointsOTP}
        />
        <Stack.Screen
          name={PRV_Routes.TOPUP.TOPUP_SUCCESS}
          component={TopUpSuccess}
          options={{ gestureEnabled: false }}
        />
        <Stack.Screen
          name={PRV_Routes.TOPUP.SETTINGS}
          component={SettingsLanding}
        />
        <Stack.Screen
          name={PRV_Routes.AUTO_TOPUP.TUTORIAL}
          component={AutoTopupHowItWorks}
        />
        <Stack.Screen
          name={PRV_Routes.AUTO_TOPUP.SETTINGS}
          component={AutoTopupSettings}
        />
        <Stack.Screen
          name={PRV_Routes.AUTO_TOPUP.LIMIT}
          component={BalanceLimit}
        />
        <Stack.Screen
          name={PRV_Routes.AUTO_TOPUP.TOPUP_AMOUNT}
          component={TopupAmount}
        />
        <Stack.Screen
          name={PRV_Routes.AUTO_TOPUP.CONFIRMATION}
          component={AutoTopupConfirmation}
        />
        <Stack.Screen name={PRV_Routes.AUTO_TOPUP.CVV} component={AutoTopupCVV} />
        <Stack.Screen
          name={PRV_Routes.AUTO_TOPUP.SUCCESS}
          component={AutoTopupSuccess}
        />
        <Stack.Screen
          name={PRV_Routes.TOPUP.LOW_BALANCE_ALERT.BALANCE_LIMIT}
          component={LowBalanceBalanceLimit}
        />
        <Stack.Screen
          name={PRV_Routes.TOPUP.LOW_BALANCE_ALERT.SETTINGS}
          component={LowBalanceAlertSettings}
        />
      </Stack.Navigator>
    </TopupContextProvider>
  );
};
