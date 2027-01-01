// src/navigation/AppNavigator.tsx
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {PrivateRoutes} from 'src/routes/RoutesList';
import WalkingTrackerScreen from './screens/thirtyMinStepTraker/WalkTrackerScreen';
import ThirtyMinMap from './screens/thirtyMinMap';
import ThirtyMinResultsBoard from './screens/thirtyMinResultsBoard';
import ThirtyMinOnBoarding from './screens/thirtyMinOnBoarding';
import WalkingResultScreen from './screens/thirtyMinResult/WalkingResultScreen';

const Stack = createNativeStackNavigator();

const StepTrackerRoutes = () => {
  return (
    <Stack.Navigator
      initialRouteName={
        PrivateRoutes.WALKING_THIRTY_MIN_GAME.STEP_TRACKER_DASHBOARD
      }
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
      }}>
      <Stack.Screen
        name={PrivateRoutes.WALKING_THIRTY_MIN_GAME.STEP_TRACKER_DASHBOARD}
        component={ThirtyMinOnBoarding}
      />
      <Stack.Screen
        name={PrivateRoutes.WALKING_THIRTY_MIN_GAME.STEP_TRACKER_MAP}
        component={ThirtyMinMap}
      />
      <Stack.Screen
        name={PrivateRoutes.WALKING_THIRTY_MIN_GAME.STEP_TRACKER}
        component={WalkingTrackerScreen}
      />
      <Stack.Screen
        name={PrivateRoutes.WALKING_THIRTY_MIN_GAME.WALKING_RESULT_SCREEN}
        component={WalkingResultScreen}
      />
      <Stack.Screen
        name={PrivateRoutes.WALKING_THIRTY_MIN_GAME.STEP_TRACKER_BOARD}
        component={ThirtyMinResultsBoard}
      />
    </Stack.Navigator>
  );
};

export default StepTrackerRoutes;
