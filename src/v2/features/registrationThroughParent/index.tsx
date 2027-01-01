import React, {useCallback, useMemo, useState} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ScreenWithMultiSteps from 'src/v2/components/templates/screens/screenWithMultiSteps';
import AddParentNumber from './screens/addParentNumber';
import AddParentNationalId from './screens/addParentNationalId';
import EnterKidName from './screens/enterKidName';
import ParentRegistrationSuccess from './screens/success';
import {RegistrationThroughParentContext} from './context';
import {
  ParentRegistrationScreenNames,
  IParentRegistrationState,
  IParentRegistrationContextStates,
  INITIAL_PARENT_REGISTRATION_STATE,
} from './types';

const Stack = createNativeStackNavigator();

/**
 * Multi-step registration-through-parent flow (v2 scaffold).
 * Replaces legacy src/features/authentication/auth.registration.throughParent.
 *
 * Shared state is kept locally here and exposed to every step through
 * RegistrationThroughParentContext (see ./context) as the `states` object.
 */
const RegistrationThroughParent = () => {
  const [flowState, setFlowState] = useState<IParentRegistrationState>(
    INITIAL_PARENT_REGISTRATION_STATE,
  );

  const setState = useCallback(
    (partial: Partial<IParentRegistrationState>) => {
      setFlowState((prev) => ({...prev, ...partial}));
    },
    [],
  );

  const reset = useCallback(() => {
    setFlowState(INITIAL_PARENT_REGISTRATION_STATE);
  }, []);

  const states: IParentRegistrationContextStates = useMemo(
    () => ({...flowState, setState, reset}),
    [flowState, setState, reset],
  );

  return (
    <ScreenWithMultiSteps<
      typeof ParentRegistrationScreenNames,
      IParentRegistrationContextStates
    >
      states={states}
      screenNames={ParentRegistrationScreenNames}
      initialScreen={ParentRegistrationScreenNames.ADD_PARENT_NUMBER}
      context={RegistrationThroughParentContext}>
      <Stack.Screen
        name={ParentRegistrationScreenNames.ADD_PARENT_NUMBER}
        component={AddParentNumber}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={ParentRegistrationScreenNames.ADD_PARENT_NATIONAL_ID}
        component={AddParentNationalId}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={ParentRegistrationScreenNames.ENTER_KID_NAME}
        component={EnterKidName}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={ParentRegistrationScreenNames.SUCCESS}
        component={ParentRegistrationSuccess}
        options={{headerShown: false}}
      />
    </ScreenWithMultiSteps>
  );
};

export default RegistrationThroughParent;
