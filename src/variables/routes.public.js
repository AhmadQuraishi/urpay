import * as React from 'react';
import {Dashboard} from "../container/dashboard";
import {createStackNavigator} from "@react-navigation/stack";
import {Tour} from "../container/tour";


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
    }
]

type PublicNavigationType = {
    initialRouteName?: string,
}
const PublicNavigation = (props:PublicNavigationType) => {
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
