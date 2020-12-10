import * as React from 'react';
import {Dashboard} from "../container/dashboard";
import {createStackNavigator} from "@react-navigation/stack";
import {Tour} from "../container/tour";
import {Registration} from "../container/auth.registeration";
import {Login_OTP} from "../container/auth.login.otp";
import {EnableNotifications} from "../container/enableNotifications";
import {Login_WithCamera} from "../container/auth.login.withCamera";
import {Login} from "../container/auth.login";
import {Login_Passcode} from "../container/auth.login.passcode";
import Registration_IDVerification from "../container/auth.registration.idVerification";
import {Topup_CardManagement} from "../container/topup.cardManagement";
import {Registration_OTP} from "../container/auth.registration.otp";
import {Registration_Passcode} from "../container/auth.registration.passcode";
import {Registration_ConfirmPasscode} from "../container/auth.registration.passcode.confirm";
import {Registration_AbsherVerification_OTP} from "../container/auth.registration.absherVerification.otp";
import {EnableBiometrics, Auth_EnableBiometrics} from "../container/auth.enableBiometrics";
import {Auth_EnableNotifications} from "../container/auth.enableNotifications";
import {Registration_ARBVerification_OTP} from "../container/auth.registration.arbVerification.confirm";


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
        name: 'Login',
        component: Login
    },
    {
        name: 'Login_OTP',
        component: Login_OTP,
        visible: false
    },
    {
        name: 'Login_Passcode',
        component: Login_Passcode,
        visible: false
    },
    {
        name: 'Registration',
        component: Registration,
        visible: false
    },
    {
        name: 'Registration_OTP',
        component: Registration_OTP,
        visible: false
    },
    {
        name: 'Registration_Passcode',
        component: Registration_Passcode,
        visible: false
    },
    {
        name: 'Registration_ConfirmPasscode',
        component: Registration_ConfirmPasscode,
        visible: false
    },
    {
        name: 'Registration_SelectVerificationType',
        component: Registration_IDVerification,
        visible: false
    },
    {
        name: 'Registration_AbsherVerification_OTP',
        component: Registration_AbsherVerification_OTP,
        visible: false
    },
    {
        name: 'Registration_ARBVerification_OTP',
        component: Registration_ARBVerification_OTP,
        visible: false
    },
    {
        name: 'Auth_EnableBio',
        component: Auth_EnableBiometrics
    },
    {
        name: 'Auth_EnableNotification',
        component: Auth_EnableNotifications
    },
    {
        name: 'LoginWithCamera',
        component: Login_WithCamera
    },
    {
        name: 'TopupCardManage',
        component: Topup_CardManagement
    },


]

type PublicNavigationType = {
    initialRouteName?: string,
}
const PublicNavigation = (props: PublicNavigationType) => {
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
