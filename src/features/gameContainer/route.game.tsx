// src/navigation/AppNavigator.tsx
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import {PrivateRoutes} from 'src/routes/RoutesList';
import GameDashboard from './screens/dashboard';
import {GameLauncher} from './screens/game';
import {MoreAttempts} from './screens/moreAttempts';
import OnBoarding from './screens/onboarding';
import Score from './screens/score';
import AppContext, {GAME_CONTAINER_ONBOARDING} from 'urpay/utils/AppContext';
import Config from './utils/config';
import SuccessScreen from './screens/successScreen';
import InAppWebView from './screens/components/InAppWebView';

const Stack = createNativeStackNavigator();

const GameRoutes = () => {
  Config.resetInstance();

  const instance = Config.getInstance();
  const wasOnboardingShown = AppContext.get(
    GAME_CONTAINER_ONBOARDING + instance.getGameId(),
    true
  );

  return (
    <Stack.Navigator
      initialRouteName={
        wasOnboardingShown
          ? PrivateRoutes.GAME_ROUTES.DASHBOARD
          : PrivateRoutes.GAME_ROUTES.ONBOARDING
      }
      screenOptions={{headerShown: false, gestureEnabled: false}}>
      <Stack.Screen
        name={PrivateRoutes.GAME_ROUTES.ONBOARDING}
        component={OnBoarding}
      />
      <Stack.Screen
        name={PrivateRoutes.GAME_ROUTES.MORE_ATTEMPTS}
        component={MoreAttempts}
      />
      <Stack.Screen
        name={PrivateRoutes.GAME_ROUTES.GAME}
        component={GameLauncher}
      />
      <Stack.Screen
        name={PrivateRoutes.GAME_ROUTES.DASHBOARD}
        component={GameDashboard}
      />

      <Stack.Screen
        name={PrivateRoutes.GAME_ROUTES.SUCCESS}
        component={SuccessScreen}
      />
      <Stack.Screen name={PrivateRoutes.GAME_ROUTES.SCORE} component={Score} />
      <Stack.Screen
        name={PrivateRoutes.GAME_ROUTES.TERMS_PAGE}
        component={InAppWebView}
      />
    </Stack.Navigator>
  );
};

export default GameRoutes;
