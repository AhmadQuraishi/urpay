import * as React from 'react';
import {Dashboard} from "../container/dashboard";
import {createStackNavigator} from "@react-navigation/stack";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {createDrawerNavigator} from "@react-navigation/drawer";
import {DrawerContent} from "../components/DrawerNav/drawerContent";
import TabNavigationContent from "../components/tabNav/tabNav";
import {IsRajhiCustomer} from "../container/upgrade.isRajhiCustomer";
import OTP from "../container/auth.otp";
import Profile from "../container/profile";
import {TopupList} from "../container/topup.list";
import {CreditCard} from "../container/topup.creditcard";


const Tabs = createBottomTabNavigator();
const StackNavigation = createStackNavigator();
const Drawer = createDrawerNavigator();





const DashboardRoutes = () => {
    return (
        <StackNavigation.Navigator headerMode={'none'}>
            <StackNavigation.Screen name={'dashboard'} component={Dashboard}/>
            <StackNavigation.Screen name={'IsRajhiCustomer'} component={IsRajhiCustomer}/>
            <StackNavigation.Screen name={'UpgradeOTP'} component={OTP}/>
            <StackNavigation.Screen name={'Profile'} component={Profile}/>
            <StackNavigation.Screen name={'TopupList'} component={TopupList}/>
            <StackNavigation.Screen name={'Creditcard'} component={CreditCard}/>
        </StackNavigation.Navigator>
    );
};


const PrivateRoutes = [
    {
        name: 'Dashboard',
        component: DashboardRoutes,
        iconName: 'dashboard2',
        label: 'Dashboard',
        visible: true
    },
]

//===================== RENDER NAVIGATION COMPONENT ========================
const PrivateNavigation = (props: { type: 'tab' | 'drawer' | 'stack' }) => {
    const {type} = props;
    if (type === 'tab') {
        return (
            <Tabs.Navigator tabBar={props => <TabNavigationContent {...props}/>}>
                {
                    PrivateRoutes.map((route, index) => {
                        return (
                            <Tabs.Screen key={route.name} name={route.name} component={route.component}/>
                        )
                    })
                }
            </Tabs.Navigator>
        )
    } else {
        return (
            <Drawer.Navigator drawerContent={props => (<DrawerContent {...props}/>)}>
                {
                    PrivateRoutes.map((route, index) => {
                        return (
                            <Drawer.Screen key={route.name} name={route.name} component={route.component}/>
                        )
                    })
                }
            </Drawer.Navigator>
        )
    }
}




export default PrivateNavigation
