import * as React from 'react';
import {Dashboard} from '../container/dashboard';
import {createStackNavigator} from '@react-navigation/stack';
import {Tour} from '../container/tour';
import {Registration} from '../container/auth.registeration';
import {Login_OTP} from '../container/auth.login.otp';
import {EnableNotifications} from '../container/enableNotifications';
import {Login_WithCamera} from '../container/auth.login.withCamera';
import {Login} from '../container/auth.login';
import {Login_Passcode} from '../container/auth.login.passcode';
import Registration_IDVerification from '../container/auth.registration.idVerification';
import {Topup_CardManagement} from '../container/topup.cardManagement';
import {Registration_OTP} from '../container/auth.registration.otp';
import {Registration_Passcode} from '../container/auth.registration.passcode';
import {Registration_ConfirmPasscode} from '../container/auth.registration.passcode.confirm';
import {Registration_AbsherVerification_OTP} from '../container/auth.registration.absherVerification.otp';
import {EnableBiometrics, Auth_EnableBiometrics} from '../container/auth.enableBiometrics';
import {Auth_EnableNotifications} from '../container/auth.enableNotifications';
import ExpiryIDVerification from '../container/auth.login.forgetpasscode.ExpiryIDVerification';
import {ForgotPasscode_ConfirmPasscode} from '../container/auth.forgotPasscode.passcode.conform';
import {ForgotPasscode_Passcode} from '../container/auth.forgotPasscode.passcode';
import {ForgotPasscode_OTP} from '../container/auth.forgetPasscode.otp';
import {Registration_KYC} from '../container/auth.registration.kyc';
import Login_ChangeMobile_Verification from '../container/auth.login.changeMobile.verification';
import {Login_ChangeMobile_AbsherVerification} from '../container/auth.login.absherVerification';
import {Login_ChangeMobile_AbsherVerification_OTP} from '../container/auth.login.absherVerification.otp';

const StackNavigation = createStackNavigator();

const PublicRoutes = [
    {
        name: 'Dashboard',
        component: Dashboard,
        iconName: 'dashboard2',
        label: 'Dashboard',
        visible: true,
    },
    {
        name: 'Tour',
        component: Tour,
        visible: false,
    },
    {
        name: 'Login',
        component: Login,
    },
    {
        name: 'Login_OTP',
        component: Login_OTP,
        visible: false,
    },
    {
        name: 'Login_Passcode',
        component: Login_Passcode,
        visible: false,
    },
    {
        name: 'Registration',
        component: Registration,
        visible: false,
    },
    {
        name: 'Registration_OTP',
        component: Registration_OTP,
        visible: false,
    },
    {
        name: 'Registration_Passcode',
        component: Registration_Passcode,
        visible: false,
    },
    {
        name: 'Registration_ConfirmPasscode',
        component: Registration_ConfirmPasscode,
        visible: false,
    },
    {
        name: 'Registration_SelectVerificationType',
        component: Registration_IDVerification,
        visible: false,
    },
    {
        name: 'Registration_AbsherVerification_OTP',
        component: Registration_AbsherVerification_OTP,
        visible: false,
    },
    {
        name: 'Auth_EnableBio',
        component: Auth_EnableBiometrics,
    },
    {
        name: 'Auth_EnableNotification',
        component: Auth_EnableNotifications,
    },
    {
        name: 'LoginWithCamera',
        component: Login_WithCamera,
    },
    {
        name: 'TopupCardManage',
        component: Topup_CardManagement,
    },

    {
        name: 'ExpiryIDVerification',
        component: ExpiryIDVerification,
        iconName: 'dashboard2',
        label: 'ExpiryIDVerification',
        visible: true,
    },
    {
        name: 'ForgotPasscode_Passcode',
        component: ForgotPasscode_Passcode,
        iconName: 'dashboard2',
        label: 'ForgotPasscode_Passcode',
        visible: true,
    },

    {
        name: 'ForgotPasscode_ConfirmPasscode',
        component: ForgotPasscode_ConfirmPasscode,
        iconName: 'dashboard2',
        label: 'ForgotPasscode_ConfirmPasscode',
        visible: true,
    },
    {
        name: 'ForgotPasscode_OTP',
        component: ForgotPasscode_OTP,
        iconName: 'dashboard2',
        label: 'ForgotPasscode_OTP',
        visible: true,
    },
    {
        name: 'Registration_KYC',
        component: Registration_KYC,
        iconName: '',
        label: '',
        visible: false,
    },
    {
        name: 'Login_ChangeMobile_Verification',
        component: Login_ChangeMobile_Verification,
        iconName: '',
        label: '',
        visible: false,
    },
    {
        name: 'Login_ChangeMobile_AbsherVerification',
        component: Login_ChangeMobile_AbsherVerification,
        iconName: '',
        label: '',
        visible: false,
    },
    {
        name: 'Login_ChangeMobile_AbsherVerification_OTP',
        component: Login_ChangeMobile_AbsherVerification_OTP,
        iconName: '',
        label: '',
        visible: false,
    },
];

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
                    );
                })
            }
        </StackNavigation.Navigator>
    );
};


export default PublicNavigation;
