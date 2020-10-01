import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';

const Drawer = createDrawerNavigator();
export default function DrawerNavigation(props) {

    const {drawerPosition, RouteList, DrawerContent, ...restOfProps} = props;
    return (
        <Drawer.Navigator drawerContent={restOfProps => <DrawerContent {...restOfProps}/>}
                          initialRoute={props.initialRoute ? props.initialRoute : null}
                          drawerPosition={drawerPosition ? drawerPosition : null} {...restOfProps} >
            {
                RouteList.map(elm => {
                    return <Drawer.Screen
                        name={elm.name} component={elm.component} {...restOfProps}  />
                })
            }

        </Drawer.Navigator>

    )
}

