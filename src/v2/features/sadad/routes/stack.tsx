import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import SadadAddBillBillers from 'src/v2/features/sadad/screens/addBill/billers';
import SadadAddBillCategories from 'src/v2/features/sadad/screens/addBill/categories';
import SadadAddBillConfirmation from 'src/v2/features/sadad/screens/addBill/confirmation';
import SadadAddBillForm from 'src/v2/features/sadad/screens/addBill/form';
import SadadAddBillSuccess from 'src/v2/features/sadad/screens/addBill/success';
import SadadPayBillConfirmation from 'src/v2/features/sadad/screens/confirmation';
import SadadBillDetails from 'src/v2/features/sadad/screens/details';
import SadadEditBill from 'src/v2/features/sadad/screens/editBill';
import SadadEnterAmount from 'src/v2/features/sadad/screens/enterAmount';
import SadadBillOTP from 'src/v2/features/sadad/screens/otp';
import SadadPayBulkBills from 'src/v2/features/sadad/screens/payBulkBills';
import SadadSelectAmount from 'src/v2/features/sadad/screens/selectAmount';
import SadadBillSuccess from 'src/v2/features/sadad/screens/success';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import {SadadBillsStackParamList} from './types';
import SadadBillScheduleConfig from 'src/v2/features/sadad/screens/schedule/configuration';
import SadadBillScheduleAmount from 'src/v2/features/sadad/screens/schedule/amount';
import SadadBillScheduleConfirmation from 'src/v2/features/sadad/screens/schedule/confirmation';
import SadadBillScheduleOTP from 'src/v2/features/sadad/screens/schedule/otp';
import SadadBillScheduleSuccess from 'src/v2/features/sadad/screens/schedule/success';
import SadadBillScheduleDetails from 'src/v2/features/sadad/screens/schedule/details';
import SadadBillScheduleDashboard from 'src/v2/features/sadad/screens/schedule/dashboard';
import SadadBillScheduleBills from 'src/v2/features/sadad/screens/schedule/bills';
import SadadScheduleTransactions from 'src/v2/features/sadad/screens/schedule/transactions';

const Stack = createNativeStackNavigator<SadadBillsStackParamList>();

export const SadadRoutes = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen
        name={PrivateRoutes.SADAD.ADD_BILL.CATEGORIES}
        component={SadadAddBillCategories}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD.ADD_BILL.BILLERS}
        component={SadadAddBillBillers}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD.ADD_BILL.FORM}
        component={SadadAddBillForm}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD.ADD_BILL.CONFIRMATION}
        component={SadadAddBillConfirmation}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD.ADD_BILL.SUCCESS}
        component={SadadAddBillSuccess}
        options={{gestureEnabled: false}}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD.BILL_DETAILS}
        component={SadadBillDetails}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD.EDIT_BILL}
        component={SadadEditBill}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD.SELECT_AMOUNT}
        component={SadadSelectAmount}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD.ENTER_AMOUNT}
        component={SadadEnterAmount}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD.PAY_BULK_BILLS}
        component={SadadPayBulkBills}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD.PAY_CONFIRMATION}
        component={SadadPayBillConfirmation}
      />
      <Stack.Screen name={PrivateRoutes.SADAD.OTP} component={SadadBillOTP} />
      <Stack.Screen
        name={PrivateRoutes.SADAD.SUCCESS}
        component={SadadBillSuccess}
        options={{gestureEnabled: false}}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD.SCHEDULE.CONFIG}
        component={SadadBillScheduleConfig}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD.SCHEDULE.AMOUNT}
        component={SadadBillScheduleAmount}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD.SCHEDULE.CONFIRMATION}
        component={SadadBillScheduleConfirmation}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD.SCHEDULE.OTP}
        component={SadadBillScheduleOTP}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD.SCHEDULE.DETAILS}
        component={SadadBillScheduleDetails}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD.SCHEDULE.DASHBOARD}
        component={SadadBillScheduleDashboard}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD.SCHEDULE.BILLS}
        component={SadadBillScheduleBills}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD.SCHEDULE.TRANSACTIONS}
        component={SadadScheduleTransactions}
      />
      <Stack.Screen
        name={PrivateRoutes.SADAD.SCHEDULE.SUCCESS}
        component={SadadBillScheduleSuccess}
        options={{gestureEnabled: false}}
      />
    </Stack.Navigator>
  );
};
