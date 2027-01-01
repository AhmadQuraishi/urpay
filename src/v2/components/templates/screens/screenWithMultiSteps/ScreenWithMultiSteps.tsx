import React, {memo, useMemo, createContext, useContext} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useController} from './useController';
import {IScreenWithMultiStepsProps, MultiStepFlowContextType} from './types';

const ScreenWithMultiSteps = <
  T = Record<string, string>,
  S = Record<string, any>,
>({
  children,
  states = {} as S,
  scrollEnabled = true,
  initialScreen,
  screenNames,
  context,
  overlay,
}: IScreenWithMultiStepsProps<T, S>) => {
  const Stack = useMemo(() => createNativeStackNavigator(), []);

  const {contextValue, getInitialRouteName, navRef, syncWithNavigation} = useController({
    states,
    initialScreen,
    screenNames,
    children,
  });

  return (
    <context.Provider
      value={contextValue as MultiStepFlowContextType<T, S> | null}>
      <>
        <Stack.Navigator
          screenOptions={{
            gestureEnabled: scrollEnabled,
            headerShown: false,
          }}
          screenListeners={({navigation: nav, route}) => {
            // Capture the INNER navigator's navigation so goToScreen/goToNext/
            // goToPrev navigate within this Stack rather than the parent.
            navRef.current = nav as typeof navRef.current;
            return {
              focus: () => syncWithNavigation(route.name),
            };
          }}
          initialRouteName={getInitialRouteName()}>
          {children}
        </Stack.Navigator>
        {overlay}
      </>
    </context.Provider>
  );
};

const MemoizedScreenWithMultiSteps = memo(ScreenWithMultiSteps) as any;
MemoizedScreenWithMultiSteps.displayName = 'ScreenWithMultiSteps';

// Utility function to create a flow-specific context
export const createFlowContext = <
  T = Record<string, string>,
  S = Record<string, any>,
>() => {
  return createContext<MultiStepFlowContextType<T, S> | null>(null);
};

export default MemoizedScreenWithMultiSteps;
