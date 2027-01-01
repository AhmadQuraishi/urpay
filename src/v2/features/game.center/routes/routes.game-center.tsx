import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import GameCenterConfig from '../utils/config';

import GamesDashboard from '../screens/gamesDashboard';
import GameScreen from '../screens/game';
import ScoreScreen from '../screens/score';
import LeaderboardScreen from '../screens/leaderboard';
import MoreAttemptsScreen from '../screens/moreAttempts';
import SuccessScreen from '../screens/success';
import GamesList from '../screens/gamesList';

const Stack = createNativeStackNavigator();

export const GameCenterRoutes = () => {
  GameCenterConfig.resetInstance();

  return (
    <Stack.Navigator
      screenOptions={{headerShown: false, gestureEnabled: false}}>
      <Stack.Screen
        name={PrivateRoutes.GAME_CENTER.GAMES_DASHBOARD}
        component={GamesDashboard}
        options={{gestureEnabled: true}}
      />
      <Stack.Screen
        name={PrivateRoutes.GAME_CENTER.GAME}
        component={GameScreen}
      />
      <Stack.Screen
        name={PrivateRoutes.GAME_CENTER.SCORE}
        component={ScoreScreen}
      />
      <Stack.Screen
        name={PrivateRoutes.GAME_CENTER.LEADERBOARD}
        component={LeaderboardScreen}
      />
      <Stack.Screen
        name={PrivateRoutes.GAME_CENTER.MORE_ATTEMPTS}
        component={MoreAttemptsScreen}
      />
      <Stack.Screen
        name={PrivateRoutes.GAME_CENTER.SUCCESS}
        component={SuccessScreen}
      />
      <Stack.Screen
        name={PrivateRoutes.GAME_CENTER.GAMES_LIST}
        component={GamesList}
      />
     
    </Stack.Navigator>
  );
};

export default GameCenterRoutes;
