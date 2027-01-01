import React, {useMemo} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ScreenWithMultiSteps from 'src/v2/components/templates/screens/screenWithMultiSteps';
import PlayNow from './components/playNow';
import ScratchNWin from './components/scratchNWin';
import useController from './controller';
import {ScratchGameContext} from './context';
import {ScratchGameFlowState, ScratchGameScreenNames} from './types';

const Stack = createNativeStackNavigator();

const ScratchGame = () => {
  const {values, loading, onPlayNow, onNoThanks, onSuccess} = useController();

  const initialScreen = useMemo(
    () =>
      values.activeStep > 0
        ? ScratchGameScreenNames.SCRATCH_N_WIN
        : ScratchGameScreenNames.PLAY_NOW,
    [values.activeStep]
  );

  const states: ScratchGameFlowState = useMemo(
    () => ({
      values,
      loading,
      onPlayNow,
      onNoThanks,
      onSuccess,
    }),
    [values, loading, onPlayNow, onNoThanks, onSuccess]
  );

  return (
    <ScreenWithMultiSteps<
      typeof ScratchGameScreenNames,
      ScratchGameFlowState
    >
      context={ScratchGameContext}
      screenNames={ScratchGameScreenNames}
      initialScreen={initialScreen}
      states={states}>
      <Stack.Screen
        name={ScratchGameScreenNames.PLAY_NOW}
        component={PlayNow}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={ScratchGameScreenNames.SCRATCH_N_WIN}
        component={ScratchNWin}
        options={{headerShown: false}}
      />
    </ScreenWithMultiSteps>
  );
};

export default React.memo(ScratchGame);
