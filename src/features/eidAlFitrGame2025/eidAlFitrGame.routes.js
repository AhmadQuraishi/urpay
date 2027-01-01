//@flow

import type {Node} from 'react';
import getTestId from 'urpay/utils/getTestId';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import {PrivateRoutes} from '../../routes/RoutesList';
import {EidiyaGameOnboarding} from './screens/EidiyaGameOnboarding';
import {EidiyaGameReward} from './screens/EidiyaGameReward';
import {EidiyaGame2025} from './screens/game';
import {EarnMoreLives} from './screens/EarnMoreLives';
import GameContext from './context/GameContext';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {useDispatch} from 'react-redux';

const Stack = createNativeStackNavigator();

export const EidAlFitrGameRoutes = (): Node => {
  const dispatch = useDispatch();

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
  }, []);

  return (
    <Stack.Navigator
      {...getTestId(
        'StackNavigation.Navigator.1464a059-cf0b-45c4-9fc8-a4b5bb430a99'
      )}
      headerMode="none"
      initialRouteName={
        GameContext.IsFirstTime()
          ? PrivateRoutes.EID_AL_FITR_GAME_2025.EIDIYA_ONBOARDING
          : PrivateRoutes.EID_AL_FITR_GAME_2025.EIDIYA_REWARD
      }
      screenOptions={{
        headerShown: false,
        gestureEnabled: false, // Disables gestures for all screens in the navigator
      }}>
      <Stack.Screen
        {...getTestId(
          'StackNavigation.Screen.49095345-ca4e-45fd-8395-6da77cc888d0'
        )}
        name={PrivateRoutes.EID_AL_FITR_GAME_2025.EIDIYA_ONBOARDING}
        component={EidiyaGameOnboarding}
      />
      <Stack.Screen
        {...getTestId(
          'StackNavigation.Screen.06c31d53-adbc-4b64-a517-72c3577bfddd'
        )}
        name={PrivateRoutes.EID_AL_FITR_GAME_2025.EIDIYA_REWARD}
        component={EidiyaGameReward}
      />
      <Stack.Screen
        {...getTestId(
          'StackNavigation.Screen.06c31d53-adbc-4b64-a517-72c3577bfddd'
        )}
        options={{gestureEnabled: false}}
        name={PrivateRoutes.EID_AL_FITR_GAME_2025.EIDIYA_GAME_2025}
        component={EidiyaGame2025}
      />

      <Stack.Screen
        {...getTestId(
          'StackNavigation.Screen.06c31d53-adbc-4b64-a517-72c3577bfddd'
        )}
        name={PrivateRoutes.EID_AL_FITR_GAME_2025.EARN_MORE_LIVES}
        component={EarnMoreLives}
      />
    </Stack.Navigator>
  );
};
