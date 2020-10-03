import * as React from 'react';
import {Dashboard} from "../container/dashboard";
import {createStackNavigator} from "@react-navigation/stack";
import {Tour} from "../container/tour";
import {Registration} from "../container/auth.registeration";
import OTP from "../container/auth.otp";
import Passcode from "../container/auth.passcode";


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
        name:'Registration',
        component:Registration,
        visible: false
    },
    {
        name:'Otp',
        component:OTP,
        visible: false
    },
    {
        name:'Passcode',
        component:Passcode
    },
    {
        name:'PasscodeConfirm',
        component:Passcode
    }
]

type PublicNavigationType = {
    initialRouteName?: string,
}
const PublicNavigation = (props:PublicNavigationType) => {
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
