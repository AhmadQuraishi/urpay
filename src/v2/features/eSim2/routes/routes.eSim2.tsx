import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import ESim2Dashboard from '../screens/dashboard';
import ESim2OrderDetails from '../screens/orderDetails';
import RegionSelectorScreen from '../screens/regionSelector';
import PackageSelectorScreen from '../screens/packageSelector';
import ESim2Confirmation from '../screens/confirmation';
import ESim2OTP from '../screens/otp';
import ESim2Success from '../screens/success';

const Stack = createStackNavigator();

export const ESim2Routes = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
            }}
            initialRouteName={PrivateRoutes.ESIM2.DASHBOARD}>
            <Stack.Screen
                name={PrivateRoutes.ESIM2.DASHBOARD}
                component={ESim2Dashboard}
            />
            <Stack.Screen
                name={PrivateRoutes.ESIM2.ORDER_DETAILS}
                component={ESim2OrderDetails}
            />
            <Stack.Screen
                name={PrivateRoutes.ESIM2.REGION_SELECTOR}
                component={RegionSelectorScreen}
            />
            <Stack.Screen
                name={PrivateRoutes.ESIM2.PACKAGE_SELECTOR}
                component={PackageSelectorScreen}
            />
            <Stack.Screen
                name={PrivateRoutes.ESIM2.CONFIRMATION}
                component={ESim2Confirmation}
            />
            <Stack.Screen
                name={PrivateRoutes.ESIM2.OTP}
                component={ESim2OTP}
            />
            <Stack.Screen
                name={PrivateRoutes.ESIM2.SUCCESS}
                component={ESim2Success}
            />
        </Stack.Navigator>
    );
};

export default ESim2Routes;
