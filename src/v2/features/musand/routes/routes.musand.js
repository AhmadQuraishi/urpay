import {PrivateRoutes as PRV_Routes} from '../../../routes/RoutesList';
import * as React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import EmployeeDetails from 'src/v2/features/musand/screens/employeeDetails';
import PayAllSalaries from '../screens/payAllSalaries';
import PayEmployeeSalary from '../screens/payEmployeeSalary';
import AllEmployees from '../screens/allEmployees';
import BulkFullSalary from '../screens/bulkFullSalary';
import EmployeeSalaryHistory from '../screens/employeeSalaryHistory';
import ScheduledSalaryDetails from '../screens/scheduledSalaryDetails';
import UpdateScheduledPayment from '../screens/updateScheduledPayment';
import TransactionsDetails from '../../transactions/screens/transactionsDetails';
import { InviteProvider } from '../context/inviteContext';
import ScheduleEmployeeSalary from '../screens/scheduleSalary';
import ScheduleEmployeesList from '../screens/scheduleEmployeesList';
import CreateDelegation from '../screens/createDelegation';
import DelegationPendingRequests from '../screens/delegationPendingRequests';
import DelegationDetails from '../screens/delegationDetails';

const Stack = createNativeStackNavigator();

export const MusandRoutes = () => {
  return (
    <InviteProvider>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          gestureEnabled: false
        }}
      >
        <Stack.Screen
          name={PRV_Routes.MUSAND.EMPLOYEE_DETAILS}
          component={EmployeeDetails}
        />
        <Stack.Screen
          name={PRV_Routes.MUSAND.PAY_EMPLOYEE_SALARY}
          component={PayEmployeeSalary}
        />
        <Stack.Screen
          name={PRV_Routes.MUSAND.PAY_ALL_SALARIES}
          component={PayAllSalaries}
        />
        <Stack.Screen
          name={PRV_Routes.MUSAND.ALL_EMPLOYEES}
          component={AllEmployees}
        />
        <Stack.Screen
          name={PRV_Routes.MUSAND.BULK_FULL_SALARY}
          component={BulkFullSalary}
        />
        <Stack.Screen
          name={PRV_Routes.MUSAND.EMPLOYEE_SALARY_HISTORY}
          component={EmployeeSalaryHistory}
        />
        <Stack.Screen
          name={PRV_Routes.MUSAND.SCHEDULED_SALARY_DETAILS}
          component={ScheduledSalaryDetails}
        />
        <Stack.Screen
          name={PRV_Routes.MUSAND.UPDATE_SCHEDULED_PAYMENT}
          component={UpdateScheduledPayment}
        />
        <Stack.Screen
          name={PRV_Routes.TRANSACTIONS.TRANSACTIONS_DETAILS}
          component={TransactionsDetails}
        />
         <Stack.Screen
          name={PRV_Routes.MUSAND.SCHEDULE_EMPLOYEES_LIST}
          component={ScheduleEmployeesList}
        />
         <Stack.Screen
          name={PRV_Routes.MUSAND.SCHEDULED_EMPLOYEE_SALARY}
          component={ScheduleEmployeeSalary}
        />
        <Stack.Screen
          name={PRV_Routes.MUSAND.CREATE_DELEGATION}
          component={CreateDelegation}
        />
        <Stack.Screen
          name={PRV_Routes.MUSAND.DELEGATION_PENDING_REQUESTS}
          component={DelegationPendingRequests}
        />
        <Stack.Screen
          name={PRV_Routes.MUSAND.DELEGATION_DETAILS}
          component={DelegationDetails}
        />
      </Stack.Navigator>
    </InviteProvider>
  );
};
