import React from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import style from './style';
import Icon from '../../components/Icons';
import {AppStyles} from '../../App.style'
import {Util} from '../../util'
import {AppHeader} from "../AppHeader";
import Text from "../Text";
import {MoreNav_MoreNavItem} from "./moreNav.moreNavItem";


type Props = {
    close: ()=>void,
    state: *,
    navigation: *,
    descriptors: *,
}
export const MoreTabNav = (props: Props) => {

    const onPress = React.useCallback((index) => {
        const isFocused = props.state.index === index + 4
        const route = props.state.routes[index + 5];

        const event = props.navigation.emit({
            type: 'tabPress',
            target: route.key,
        });
        console.log('xxxx', route.name)
        if (!isFocused && !event.defaultPrevented) {
            props.navigation.navigate(route.name);
        }
        //close modal
        props.close();

    }, [props.state, props.navigation])

    return (
        <View style={style.container}>
            {/* <StatusBar backgroundColor={'white'} barStyle={'light-content'} /> */}
            <AppHeader headerText={'More'} leftIcon={{icon: 'Cancel', action: props.close}}/>
            {
                props.state.routes.slice(5).map((route, index) => {
                    const {options} = props.descriptors[route.key];
                    const iconName = options.tabBarIcon
                    const isFocused = props.state.index === index + 4;
                    return (
                        <MoreNav_MoreNavItem key={route.name} index={index} onPress={onPress.bind(this, index)}
                                             options={options}
                                             route={route} isFocused={isFocused} iconName={iconName}/>
                    );
                })
            }
        </View>
    );
}


