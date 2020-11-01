import * as React from 'react';
import {Dashboard} from "../container/dashboard";
import {createStackNavigator} from "@react-navigation/stack";
import {Tour} from "../container/tour";
import {Registration} from "../container/auth.registeration";
import OTP, {Login_OTP} from "../container/auth.otp";
import Passcode from "../container/auth.passcode";
import {EnableBiometrics} from "../container/enableBiometrics";
import {EnableNotifications} from "../container/enableNotifications";
import {Login_WithCamera} from "../container/auth.login.withCamera";
import {Login} from "../container/auth.login";


const StackNavigation = createStackNavigator();

const PublicRoutes = [
    {
        name: 'Dashboard',
        component: Dashboard,
        iconName: 'dashboard2',
        label: 'Dashboard',
        visible: true
    },
    {
        name: 'Tour',
        component: Tour,
        visible: false
    },
    {
        name: 'Registration',
        component: Registration,
        visible: false
    },
    {
        name: 'Login',
        component: Login
    },
    {
        name: 'Login_OTP',
        component: Login_OTP,
        visible: false
    },
    {
        name: 'Passcode',
        component: Passcode
    },
    {
        name: 'PasscodeConfirm',
        component: Passcode
    },
    {
        name: 'EnableBio',
        component: EnableBiometrics
    },
    {
        name: 'EnableNotification',
        component: EnableNotifications
    },
    {
        name: 'LoginWithCamera',
        component: Login_WithCamera
    },


]

type PublicNavigationType = {
    initialRouteName?: string,
}
const PublicNavigation = (props: PublicNavigationType) => {
    console.log('Inside');
    return (
        <StackNavigation.Navigator headerMode={'none'} initialRouteName={props.initialRouteName}>
            {
                PublicRoutes.map((route, index) => {
                    return (
                        <StackNavigation.Screen key={route.name} name={route.name} component={route.component}/>
                    )
                })
            }
        </StackNavigation.Navigator>
    )
}


export default PublicNavigation
