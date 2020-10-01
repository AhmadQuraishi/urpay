import React from 'react';
import DrawerNavigation from './DrawerNavigation'
import TabNavigation from './TabNavigation'
import {NavigationContainer} from '@react-navigation/native';
import {View} from 'react-native'

type navigationProps = {
    RouteList: Array<Object>, //an object that has the route configurations
    initialRoutName?: string, // this is the page that is showing first
    drawerPostion?: String,
    isNative: Boolean,
    NavigationType?: 'drawer' | 'tab',
    headerMode: null,
    navigationBackgroundColor?: string,
    navigationFont?: string,
    navigationOpacity?: String,
    navigationWidth?: Number,
    contentComponent?: React.ReactNode,
    contentOption: Object,
};


export default function Navigation(props: navigationProps) {

    return (
        <View style={{flex: 1}}>{
            (props.isNative) ? ((Platform.OS === 'ios') ? <TabNavigation {...props}/> :
                <DrawerNavigation {...props}/>) :
                ((props.NavigationType === 'drawer') ? <DrawerNavigation {...props}/> : <TabNavigation {...props}/>)}
        </View>
    );
};

