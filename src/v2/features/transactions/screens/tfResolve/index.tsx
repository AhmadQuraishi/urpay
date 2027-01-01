import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ScreenWithMultiSteps from 'src/v2/components/templates/screens/screenWithMultiSteps';
import {TfResolveScreenNames, ITfResolveStates} from './types';
import {TfResolveContext} from './context';
import useController from './useController';
import ReceiverInfoStep from './receiverStep';

const Stack = createNativeStackNavigator();

const TransfastResolve = () => {
  const {resolveStates} = useController();

  return (
    <ScreenWithMultiSteps<TfResolveScreenNames, ITfResolveStates>
      states={resolveStates}
      screenNames={TfResolveScreenNames}
      initialScreen={TfResolveScreenNames.RECEIVER_INFO}
      context={TfResolveContext}>
      <Stack.Screen
        name={TfResolveScreenNames.RECEIVER_INFO}
        component={ReceiverInfoStep}
        options={{headerShown: false}}
      />
    </ScreenWithMultiSteps>
  );
};

export default React.memo(TransfastResolve);

