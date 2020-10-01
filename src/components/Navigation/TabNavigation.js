import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

export default TabNav = (props) => {
    const {TabContent} = props
    return (

        <Tab.Navigator tabBar={props => <TabNav {...props} />}>
            {
                props.RouteList.map(elm => <Tab.Screen name={elm.name} component={elm.component}  options={{
                    tabBarIcon: elm.iconName,
                    tabBarLabel: elm.label
                }}{...props}  />)
            }
        </Tab.Navigator>

    )
}
