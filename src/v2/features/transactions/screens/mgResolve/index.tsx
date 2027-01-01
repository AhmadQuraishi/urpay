import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ScreenWithMultiSteps from 'src/v2/components/templates/screens/screenWithMultiSteps';
import {MgResolveScreenNames, IMgResolveStates} from './types';
import {MgResolveContext} from './context';
import useController from './useController';
import SenderInfoStep from './senderStep';
import ReceiverInfoStep from './receiverStep';

const Stack = createNativeStackNavigator();

const MoneygramResolve = () => {
  const {resolveStates} = useController();

  return (
    <ScreenWithMultiSteps<MgResolveScreenNames, IMgResolveStates>
      states={resolveStates}
      screenNames={MgResolveScreenNames}
      initialScreen={MgResolveScreenNames.SENDER_INFO}
      context={MgResolveContext}>
      <Stack.Screen
        name={MgResolveScreenNames.SENDER_INFO}
        component={SenderInfoStep}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={MgResolveScreenNames.RECEIVER_INFO}
        component={ReceiverInfoStep}
        options={{headerShown: false}}
      />
    </ScreenWithMultiSteps>
  );
};

export default React.memo(MoneygramResolve);

