import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import ScreenWithMultiSteps, {
  createFlowContext,
} from 'src/v2/components/templates/screens/screenWithMultiSteps';
import {CreateDelegationScreens} from '../../constants';
import SelectEmployees from './steps/selectEmployees';
import SelectContact from './steps/selectContact';
import SetDuration from './steps/setDuration';
import Confirmation from './confirmation';
import Success from './success';
import {
  DelegationEmployee,
  DelegationContact,
  DelegationDuration,
  CreateDelegationSharedState,
} from './types';

export type {DelegationEmployee, DelegationContact, DelegationDuration};

type CreateDelegationStep =
  (typeof CreateDelegationScreens)[keyof typeof CreateDelegationScreens];

export const CreateDelegationFlowContext =
  createFlowContext<CreateDelegationStep, CreateDelegationSharedState>();

const Stack = createStackNavigator();

export default function CreateDelegation() {
  const [selectedEmployees, setSelectedEmployees] = React.useState<DelegationEmployee[]>([]);
  const [selectedContact, setSelectedContact] = React.useState<DelegationContact | null>(null);
  const [duration, setDuration] = React.useState<DelegationDuration | null>(null);
  const [referenceNumber, setReferenceNumber] = React.useState<string | undefined>();

  const states = React.useMemo<CreateDelegationSharedState>(
    () => ({
      selectedEmployees,
      setSelectedEmployees,
      selectedContact,
      setSelectedContact,
      duration,
      setDuration,
      referenceNumber,
      setReferenceNumber,
    }),
    [selectedEmployees, selectedContact, duration, referenceNumber],
  );

  return (
    <ScreenWithMultiSteps
      states={states}
      initialScreen={CreateDelegationScreens.SELECT_EMPLOYEES}
      screenNames={[
        CreateDelegationScreens.SELECT_EMPLOYEES,
        CreateDelegationScreens.SELECT_CONTACT,
        CreateDelegationScreens.SET_DURATION,
        CreateDelegationScreens.CONFIRMATION,
        CreateDelegationScreens.SUCCESS,
      ]}
      context={CreateDelegationFlowContext}>
      <Stack.Screen
        name={CreateDelegationScreens.SELECT_EMPLOYEES}
        component={SelectEmployees}
      />
      <Stack.Screen
        name={CreateDelegationScreens.SELECT_CONTACT}
        component={SelectContact}
      />
      <Stack.Screen
        name={CreateDelegationScreens.SET_DURATION}
        component={SetDuration}
      />
      <Stack.Screen
        name={CreateDelegationScreens.CONFIRMATION}
        component={Confirmation}
      />
      <Stack.Screen
        name={CreateDelegationScreens.SUCCESS}
        component={Success}
      />
    </ScreenWithMultiSteps>
  );
}
