import {Dashboard} from "../container/dashboard";
import {createStackNavigator} from "@react-navigation/stack";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {createDrawerNavigator} from "@react-navigation/drawer";
import {DrawerContent} from "../components/DrawerNav/drawerContent";
import TabNavigationContent from "../components/tabNav/tabNav";


const Tabs = createBottomTabNavigator();
const StackNavigation = createStackNavigator();
const Drawer = createDrawerNavigator();

const PrivateRoutes = [
    {
        name: 'Dashboard',
        component: DashboardRoutes,
        iconName: 'dashboard2',
        label: 'Dashboard',
        visible: true
    }
]
const PrivateNavigation = (props: { type: 'tab' | 'drawer' | 'stack' }) => {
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


const DashboardRoutes = () => {
    return (
        <StackNavigation.Navigator headerMode={'none'}>
            <StackNavigation.Screen name={'categoriesList'} component={Dashboard}/>
        </StackNavigation.Navigator>
    );
};


export default PrivateNavigation
