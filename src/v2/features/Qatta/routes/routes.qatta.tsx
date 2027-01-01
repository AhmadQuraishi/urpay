import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import QattaDashboard from '../screens/dashboard';
import QattaDetails from '../screens/details';
import GroupDetails from '../screens/groupDetails';
import ParticipantSelection from '../screens/participantSelection';
import EditGroup from '../screens/editGroup';
import IconSelection from '../screens/create/iconSelection';
import NameEntry from '../screens/create/nameEntry';
import ContactSelection from '../screens/create/contactSelection';
import EnterContactNumber from '../screens/create/enterContactNumber';
import EnterContactName from '../screens/create/enterContactName';
import Amount from '../screens/create/amount';
import SplitDetails from '../screens/create/splitDetails';
import Confirmation from '../screens/create/confirmation';
import Success from '../screens/create/success';
import PayConfirmation from '../screens/pay/confirmation';
import PayQattaOTP from '../screens/pay/otp';
import PayQattaIVR from '../screens/pay/ivr';
import PayQattaSuccess from '../screens/pay/success';
import PayMultipleSelection from '../screens/payMultiple/selection';
import PayMultipleConfirmation from '../screens/payMultiple/confirmation';
import PayMultipleOTP from '../screens/payMultiple/otp';
import PayMultipleIVR from '../screens/payMultiple/ivr';
import PayMultipleSuccess from '../screens/payMultiple/success';
import QattaHistory from '../screens/history';

//temporary
import {
    QattaDashboardScreen,
    GroupDetailsScreen,
    GroupsHistoryScreen,
    QattaHistoryScreen
} from 'src/features/Qatta/screens';

const Stack = createStackNavigator();

export const QattaRoutes = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
            }}
            initialRouteName={PrivateRoutes.QATTA}>
            <Stack.Screen
                name={PrivateRoutes.QATTA}
                component={QattaDashboard}
            />
            <Stack.Screen
                name="QattaDetails"
                component={QattaDetails}
            />
            <Stack.Screen
                name="ParticipantSelection"
                component={ParticipantSelection}
            />
            <Stack.Screen
                name="GroupDetails"
                component={GroupDetails}
            />
            <Stack.Screen
                name="EditGroup"
                component={EditGroup}
            />
            {/* Create Flow Screens */}
            <Stack.Screen
                name="CreateIconSelection"
                component={IconSelection}
            />
            <Stack.Screen
                name="CreateNameEntry"
                component={NameEntry}
            />
            <Stack.Screen
                name="CreateContactSelection"
                component={ContactSelection}
            />
            <Stack.Screen
                name="CreateEnterContactNumber"
                component={EnterContactNumber}
            />
            <Stack.Screen
                name="CreateEnterContactName"
                component={EnterContactName}
            />
            <Stack.Screen
                name="CreateAmount"
                component={Amount}
            />
            <Stack.Screen
                name="CreateSplitDetails"
                component={SplitDetails}
            />
            <Stack.Screen
                name="CreateConfirmation"
                component={Confirmation}
            />
            <Stack.Screen
                name="CreateSuccess"
                component={Success}
            />
            {/* Pay Flow Screens */}
            <Stack.Screen
                name="PayConfirmation"
                component={PayConfirmation}
            />
            <Stack.Screen
                name="PayQattaOTP"
                component={PayQattaOTP}
            />
            <Stack.Screen
                name="PayQattaIVR"
                component={PayQattaIVR}
            />
            <Stack.Screen
                name="PayQattaSuccess"
                component={PayQattaSuccess}
            />
            {/* Pay Multiple Flow Screens */}
            <Stack.Screen
                name="PayMultipleSelection"
                component={PayMultipleSelection}
            />
            <Stack.Screen
                name="PayMultipleConfirmation"
                component={PayMultipleConfirmation}
            />
            <Stack.Screen
                name="PayMultipleOTP"
                component={PayMultipleOTP}
            />
            <Stack.Screen
                name="PayMultipleIVR"
                component={PayMultipleIVR}
            />
            <Stack.Screen
                name="PayMultipleSuccess"
                component={PayMultipleSuccess}
            />

            {/* History Screen */}
            <Stack.Screen
                name="QattaHistory"
                component={QattaHistory}
            />

            {/* Legacy Dashboard for Verification */}
            <Stack.Screen
                name="QATTA_DASHBOARD"
                component={QattaDashboardScreen}
            />
            <Stack.Screen
                name="GROUP_DETAILS"
                component={GroupDetailsScreen}
            />
            {/* Additional Legacy Routes to prevent crashes */}
            <Stack.Screen
                name="GROPUPS_HISTORY"
                component={GroupsHistoryScreen}
            />
            <Stack.Screen
                name="QATTA_HISTROY"
                component={QattaHistoryScreen}
            />

        </Stack.Navigator>
    );
};


