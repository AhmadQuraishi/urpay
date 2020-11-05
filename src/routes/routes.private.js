import * as React from 'react';
import {Dashboard} from "../container/dashboard";
import {createStackNavigator} from "@react-navigation/stack";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {createDrawerNavigator} from "@react-navigation/drawer";
import {DrawerContent} from "../components/DrawerNav/drawerContent";
import TabNavigationContent from "../components/tabNav/tabNav";
import {IsRajhiCustomer} from "../container/upgrade.isRajhiCustomer";

import Profile from "../container/profile";
import {TopupList} from "../container/topup.list";
import {Topup_EnterAmount} from "../container/topup.enterAmount";
import {MoreTabNav} from '../container/moreNav/index'
import {TopupSuccess} from "../container/topup.success";
import KYC from "../container/KYC";
import {Topup_CardManagement} from "../container/topup.cardManagement";


const Tabs = createBottomTabNavigator();
const StackNavigation = createStackNavigator();
const Drawer = createDrawerNavigator();





const DashboardRoutes = () => {
    return (
        <StackNavigation.Navigator headerMode={'none'}>
            <StackNavigation.Screen name={'dashboard'} component={Dashboard}/>
            <StackNavigation.Screen name={'IsRajhiCustomer'} component={IsRajhiCustomer}/>
            <StackNavigation.Screen name={'Profile'} component={Profile}/>
            <StackNavigation.Screen name={'TopupList'} component={TopupList}/>
            <StackNavigation.Screen name={'TopupEnterAmount'} component={Topup_EnterAmount}/>
            <StackNavigation.Screen name={'TopupCardManage'} component={Topup_CardManagement}/>
            <StackNavigation.Screen name={'CreditcardSuccess'} component={TopupSuccess}/>
            <StackNavigation.Screen name={'KYC'} component={KYC}/>
        </StackNavigation.Navigator>
    );
};


const PrivateRoutes = [
    {
        name: 'Dashboard',
        component: DashboardRoutes,
        iconName: 'Home',
        label: 'Home',
        visible: true
    },
    {
        name: 'SendMoney',
        component: DashboardRoutes,
        iconName: 'SendMoney2',
        label: 'Send Money',
        visible: true
    },
    {
        name: 'RequestMoney',
        component: DashboardRoutes,
        iconName: 'RequestMoney2',
        label: 'Request Money',
        visible: true
    },
    {
        name: 'BillPayment',
        component: DashboardRoutes,
        iconName: 'BillPayment2',
        label: 'Bill Payment',
        visible: true
    }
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
                            <Tabs.Screen key={route.name} name={route.name}  options={{tabBarIcon:route.iconName,tabBarLabel:route.label}} component={route.component}/>
                        )
                    })
                }
                      <Tabs.Screen key={'More'} name={'More'}  options={{tabBarIcon:'More',tabBarLabel:'More'}} component={MoreTabNav}/>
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
