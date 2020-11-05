import * as React from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import _ from 'lodash';
import {AppStyles} from '../../App.style'
import style from './style';
import Icon from '../Icons'
import {hasNotch} from "react-native-device-info";
import Text from "../Text";

const TabNavigationContent = ({state, descriptors, navigation, ...props}) => {

    const onMorePressed = React.useCallback(() => {
        console.log('Pressed');
    }, []);

    const showingNav = _.filter(state.routes, x => (x.visible === true));
    return (
        <View style={[style.mainContainer, style.shadow, {height: hasNotch() ? 80 : 60}]}>
            {
                state.routes.map((route, index) => {
                    const {options} = descriptors[route.key];
                    const label =
                        options.tabBarLabel !== undefined
                            ? options.tabBarLabel
                            : options.title !== undefined
                            ? options.title
                            : route.name;
                    const iconName = options.tabBarIcon
                    const isFocused = state.index === index;

                    const onPress = () => {
                        const event = navigation.emit({
                            type: 'tabPress',
                            target: route.key,
                        });

                        if (!isFocused && !event.defaultPrevented) {
                            navigation.navigate(route.name);
                        }
                    };

                    const onLongPress = () => {
                        navigation.emit({
                            type: 'tabLongPress',
                            target: route.key,
                        });
                    };

                    return (
                        <TouchableOpacity
                            accessibilityRole="button"
                            accessibilityStates={isFocused ? ['selected'] : []}
                            accessibilityLabel={options.tabBarAccessibilityLabel}
                            testID={options.tabBarTestID}
                            onPress={onPress}
                            onLongPress={onLongPress}
                            style={{flex: 1, alignItems: 'center'}}
                        >
                            <Icon name={iconName}
                                  fill={isFocused ? AppStyles.nav_link_color_2 : AppStyles.nav_link_color_1}
                                  width={iconName === 'More' ? 24 : 30} height={30}/>
                            <Text type={'nav-text'}
                                  style={[{
                                      color: isFocused ? AppStyles.nav_link_color_2 : AppStyles.nav_link_color_1,
                                      textAlign: 'center',
                                  }]}>
                                {label}
                            </Text>
                        </TouchableOpacity>
                    );
                })
            }
        </View>
    );
}

export default TabNavigationContent
